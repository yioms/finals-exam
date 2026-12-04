/* Builds the normalized question bank, flashcards and search index from the registered data files. */
(function () {
  'use strict';
  const SM = window.SM;

  const TYPE_KEYS = [['mc', 'mcq'], ['multi', 'multi'], ['tf', 'tf'], ['mtf', 'mtf'], ['idq', 'id'], ['fill', 'fill'], ['match', 'match'], ['en', 'enum'], ['ord', 'order'], ['pr', 'prob']];
  SM.TYPE_LABELS = { mcq: 'Multiple Choice', multi: 'Multiple Answer', tf: 'True or False', mtf: 'Modified True or False', id: 'Identification', fill: 'Fill in the Blanks', match: 'Matching Type', enum: 'Enumeration', order: 'Arrange in Order', prob: 'Problem Solving' };
  SM.TYPE_SHORT = { mcq: 'MCQ', multi: 'Multi', tf: 'T/F', mtf: 'Mod T/F', id: 'Identify', fill: 'Fill', match: 'Match', enum: 'Enum', order: 'Order', prob: 'Problem' };
  SM.DIFF_LABELS = { 1: 'Easy', 2: 'Medium', 3: 'Hard' };
  SM.SRC_LABELS = { orig: 'Lecture quiz item', gen: 'Practice question (from slides)', computed: 'Generated (computed answer)', auto: 'Auto-generated from lesson definition' };
  SM.PRIORITY = {
    memorize: 'Must Memorize', understand: 'Must Understand', definition: 'Important Definition', formula: 'Important Formula',
    comparison: 'Important Comparison', process: 'Important Process', enumeration: 'Important Enumeration', application: 'Practical Application',
    exam: 'Potential examination topic', reference: 'Additional Reference'
  };

  const norm = function (s) { return String(s == null ? '' : s).toLowerCase().replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, ' ').trim(); };
  SM.norm = norm;

  // Splits "Negation (NOT, ~)" into ["Negation", "NOT", "~"]
  function termParts(term) {
    const main = term.replace(/\s*\(.*\)\s*$/, '').trim();
    const inner = (term.match(/\(([^)]*)\)/) || [])[1];
    const out = [main];
    if (inner) inner.split(/[,;/]/).map(function (x) { return x.trim(); }).filter(function (x) { return x && x.length > 1 && !/^(strategy|legal right|members|week \d+|data type)$/i.test(x); }).forEach(function (x) { out.push(x); });
    return out;
  }
  SM.termParts = termParts;
  function mainTerm(term) { return termParts(term)[0]; }

  function maskTerm(text, names) {
    let t = text;
    names.forEach(function (n) {
      if (!n || n.length < 3) return;
      const re = new RegExp('\\b' + n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(s|es)?\\b', 'gi');
      t = t.replace(re, '_____');
    });
    return t;
  }

  // deterministic PRNG for stable auto-generation
  function rng(seedStr) { let s = parseInt(SM.hash(seedStr), 36) || 1; return function () { s = (Math.imul(s ^ (s >>> 15), 2246822507) + 0x6D2B79F5) >>> 0; return (s % 100000) / 100000; }; }
  function pickN(arr, n, r) { const a = arr.slice(); const o = []; while (a.length && o.length < n) { o.push(a.splice(Math.floor(r() * a.length), 1)[0]); } return o; }

  function refOf(subj, lessonId, stId, q) {
    const st = SM.subMap[stId] || {};
    const les = SM.lessonMap[lessonId] || {};
    const f = (q && q.f) || (st.ref && st.ref.f) || (les.ref && les.ref.f);
    const p = (q && q.r) || (st.ref && st.ref.p) || (les.ref && les.ref.p) || '';
    return { f: f, p: String(p) };
  }

  function finalize(raw, extra) {
    let type = null; let text = '';
    for (let i = 0; i < TYPE_KEYS.length; i++) { if (raw[TYPE_KEYS[i][0]] !== undefined && typeof raw[TYPE_KEYS[i][0]] === 'string') { type = TYPE_KEYS[i][1]; text = raw[TYPE_KEYS[i][0]]; break; } }
    if (!type) return null;
    const subjectId = raw.subjectId, lessonId = raw.lessonId;
    let s = raw.s;
    if (!SM.subMap[s]) { const les = SM.lessonMap[lessonId]; s = les && les.subs[0] ? les.subs[0].id : s; }
    const q = {
      type: type, subjectId: subjectId, lessonId: lessonId, s: s, d: raw.d || 2, q: text,
      code: raw.code || null, codeLang: raw.codeLang || 'vb', why: raw.why || '', hint: raw.h || null,
      ref: refOf(subjectId, lessonId, s, raw), src: raw.src || raw.gen || (extra && extra.src) || 'gen', steps: raw.steps || null, given: raw.given || null
    };
    if (type === 'mcq') { q.choices = raw.c.slice(); q.answer = 0; q.wrong = raw.w || []; }
    else if (type === 'multi') { q.choices = raw.c.slice(); q.answer = raw.a.slice(); }
    else if (type === 'tf') { q.answer = !!raw.a; q.fix = raw.fix || null; }
    else if (type === 'mtf') { q.answer = !!raw.a; q.bad = raw.bad || ''; q.good = raw.good || ''; q.fix = raw.fix || null; }
    else if (type === 'id') { q.answer = raw.a; q.alt = raw.alt || []; }
    else if (type === 'fill') { q.answer = raw.a; }
    else if (type === 'match') { q.pairs = raw.p; }
    else if (type === 'enum') { q.items = raw.items; q.n = raw.n || raw.items.length; q.ordered = !!raw.ordered; }
    else if (type === 'order') { q.items = raw.items; }
    else if (type === 'prob') { q.answer = raw.a; q.alt = raw.alt || []; q.mode = raw.set ? 'set' : raw.num ? 'num' : 'text'; q.tol = raw.tol || 0; q.unit = raw.unit || ''; }
    q.id = (extra && extra.id) || (subjectId + '-' + SM.hash(type + '|' + s + '|' + text + '|' + (q.code || '')));
    // move code written inside the question text (after a blank line) into a highlighted code block
    if (!q.code && type !== 'fill') {
      const cut = text.indexOf('\n\n');
      if (cut > 0) {
        const tail = text.slice(cut + 2);
        if (/^\s*(Dim|For|If|Select|Do|Using|Public|Private|SELECT|Function|Sub)\b/m.test(tail)) { q.q = text.slice(0, cut); q.code = tail; q.codeLang = /^\s*SELECT\b/i.test(tail) ? 'sql' : 'vb'; }
      }
    }
    return q;
  }

  function addQ(q) {
    if (!q) return;
    if (SM.qMap[q.id]) return; // duplicate id: keep first
    SM.qMap[q.id] = q;
    SM.questions.push(q);
  }

  function addCard(c) {
    c.id = c.id || ('c-' + c.subjectId + '-' + SM.hash(c.kind + '|' + c.front + '|' + c.lessonId));
    if (SM.cardMap[c.id]) return;
    SM.cardMap[c.id] = c;
    SM.cards.push(c);
  }

  function enumAlts(item) {
    const parts = String(item).split(/\s[–—-]\s|:\s/);
    const key = parts[0].trim();
    return key === item ? [item] : [key, item];
  }

  SM.buildIndex = function () {
    SM.questions = []; SM.qMap = {}; SM.cards = []; SM.cardMap = {};
    // 1) hand-authored questions
    SM.rawQ.forEach(function (raw) { addQ(finalize(raw)); });
    // 2) computed generators
    const genOut = [];
    SM.generators.forEach(function (g) { try { g(genOut); } catch (e) { console.error('Generator failed', e); } });
    genOut.forEach(function (raw) { addQ(finalize(raw, { src: 'computed' })); });

    // 3) auto-generation from lesson content
    SM.subjects.forEach(function (subj) {
      const allDefs = [];
      subj.lessons.forEach(function (les) {
        les.subs.forEach(function (st) {
          st.blocks.forEach(function (b, bi) {
            b._ref = st.ref;
            if (b.t === 'def') allDefs.push({ b: b, les: les, st: st });
          });
        });
      });
      const handBySub = {};
      SM.questions.forEach(function (q) { if (q.subjectId === subj.id) { (handBySub[q.s] = handBySub[q.s] || []).push(q); } });

      allDefs.forEach(function (D) {
        const b = D.b, les = D.les, st = D.st;
        const names = termParts(b.term).concat(b.aka || []);
        const main = mainTerm(b.term);
        // flashcards (always)
        addCard({ subjectId: subj.id, lessonId: les.id, s: st.id, kind: 'definition', front: b.term, back: b.def, simple: b.simple || '', ref: st.ref });
        addCard({ subjectId: subj.id, lessonId: les.id, s: st.id, kind: 'reverse', front: maskTerm(b.def, names), back: b.term, simple: b.simple || '', ref: st.ref });
        (b.aka || []).forEach(function (a) { if (/^[A-Z0-9 .]{2,12}$/.test(a) || /^RA \d+/.test(a)) addCard({ subjectId: subj.id, lessonId: les.id, s: st.id, kind: 'acronym', front: a, back: b.term + ' — ' + (b.simple || b.def), ref: st.ref }); });
        if (b.noAuto) return;
        const r = rng(subj.id + b.term + les.id);
        // distractor pool: prefer same group, then same lesson, then subject — excluding same main term
        const isRelated = function (o) { return (b.related || []).some(function (r) { return norm(r) === norm(mainTerm(o.b.term)); }) || (o.b.related || []).some(function (r) { return norm(r) === norm(main); }); };
        const pool = allDefs.filter(function (o) { return o.b !== D.b && norm(mainTerm(o.b.term)) !== norm(main) && !(o.b.aka || []).some(function (a) { return norm(a) === norm(main); }) && !isRelated(o); });
        const sameGrp = b.grp ? pool.filter(function (o) { return o.b.grp === b.grp && o.les.id === les.id; }) : [];
        const sameLes = pool.filter(function (o) { return o.les.id === les.id && sameGrp.indexOf(o) < 0; });
        const rest = pool.filter(function (o) { return o.les.id !== les.id; });
        const distract = pickN(sameGrp, 3, r).concat(pickN(sameLes, 3, r)).concat(pickN(rest, 3, r)).slice(0, 3);
        const baseId = 'a-' + subj.id + '-' + SM.hash(b.term + '|' + les.id);
        const masked = maskTerm(b.def, names);
        const ref = { f: st.ref.f, p: String(st.ref.p) };
        // identification
        addQ({ id: baseId + '-id', type: 'id', subjectId: subj.id, lessonId: les.id, s: st.id, d: 2, q: 'Identify the term: ' + masked, answer: main, alt: names.slice(1), why: b.term + ': ' + b.def + (b.simple ? ' (Simplified: ' + b.simple + ')' : ''), ref: ref, src: 'auto', hint: 'Starts with "' + main.charAt(0) + '" — ' + main.replace(/\s+/g, ' ').length + ' characters.' });
        if (distract.length === 3) {
          addQ({ id: baseId + '-mt', type: 'mcq', subjectId: subj.id, lessonId: les.id, s: st.id, d: sameGrp.length ? 2 : 1, q: 'Which term is described by the following? "' + masked + '"', choices: [b.term].concat(distract.map(function (o) { return o.b.term; })), answer: 0, wrong: distract.map(function (o) { return o.b.term + ' means: ' + (o.b.simple || o.b.def); }), why: b.term + ': ' + b.def, ref: ref, src: 'auto' });
          addQ({ id: baseId + '-md', type: 'mcq', subjectId: subj.id, lessonId: les.id, s: st.id, d: 2, q: 'Which statement correctly describes "' + b.term + '"?', choices: [masked].concat(distract.map(function (o) { return maskTerm(o.b.def, termParts(o.b.term).concat(o.b.aka || [])); })), answer: 0, wrong: distract.map(function (o) { return 'This describes ' + o.b.term + '.'; }), why: b.term + ': ' + b.def, ref: ref, src: 'auto' });
        }
        // true/false
        addQ({ id: baseId + '-tt', type: 'tf', subjectId: subj.id, lessonId: les.id, s: st.id, d: 1, q: b.term + ' — ' + b.def, answer: true, why: 'This is the lesson\'s description of ' + b.term + '.', ref: ref, src: 'auto' });
        const selfFree = function (o) { return maskTerm(o.b.def, termParts(o.b.term).concat(o.b.aka || [])) === o.b.def && !names.some(function (n) { return n.length > 2 && norm(o.b.def).indexOf(norm(n)) >= 0; }); };
        const fd = sameGrp.filter(selfFree)[0] || sameLes.filter(selfFree)[0] || distract.filter(selfFree)[0];
        if (fd) {
          addQ({ id: baseId + '-tf', type: 'tf', subjectId: subj.id, lessonId: les.id, s: st.id, d: 2, q: b.term + ' — ' + fd.b.def, answer: false, why: 'That description belongs to ' + fd.b.term + ', not ' + b.term + '.', fix: b.term + ' — ' + b.def, ref: ref, src: 'auto' });
        }
      });

      // lists -> enumeration / ordering; tables -> matching; formulas/code -> cards
      subj.lessons.forEach(function (les) {
        les.subs.forEach(function (st) {
          const hands = handBySub[st.id] || [];
          st.blocks.forEach(function (b, bi) {
            const ref = { f: st.ref.f, p: String(st.ref.p) };
            if (b.t === 'list' && b.title && b.items && b.items.length >= 2) {
              const items = b.keys || b.items.map(function (x) { return enumAlts(x)[0]; });
              addCard({ subjectId: subj.id, lessonId: les.id, s: st.id, kind: 'enumeration', front: b.title + (b.ord ? ' (in order)' : '') + ' — ' + b.items.length + ' items', back: b.items.map(function (x, i) { return (i + 1) + '. ' + x; }).join('\n'), ref: st.ref });
              if (b.enumQ === false || b.items.length > 12) return;
              const avgLen = b.items.reduce(function (t, x) { return t + x.length; }, 0) / b.items.length;
              if (!b.keys && avgLen > 60 && !b.items.every(function (x) { return / [–—-] |: /.test(x); })) return;
              const dupEnum = hands.some(function (q) { return q.type === 'enum' && Math.abs(q.items.length - b.items.length) <= 1; });
              if (!dupEnum) {
                addQ({ id: 'a-' + subj.id + '-' + SM.hash('en|' + st.id + '|' + b.title), type: 'enum', subjectId: subj.id, lessonId: les.id, s: st.id, d: 2, q: 'Enumerate: ' + b.title.replace(/\s*\(.*?\)\s*$/, '') + (b.ord ? ' (in order)' : ''), items: b.items.map(function (x, i) { const a = enumAlts(x); if (b.keys) a.unshift(b.keys[i]); return a; }), n: b.items.length, ordered: false, why: b.items.join(' • '), ref: ref, src: 'auto' });
              }
              if (b.ord && b.items.length >= 3) {
                const dupOrd = hands.some(function (q) { return q.type === 'order' && q.items.length === b.items.length; });
                if (!dupOrd) addQ({ id: 'a-' + subj.id + '-' + SM.hash('ord|' + st.id + '|' + b.title), type: 'order', subjectId: subj.id, lessonId: les.id, s: st.id, d: 2, q: 'Arrange in the correct order: ' + b.title.replace(/\s*\(.*?\)\s*$/, ''), items: b.items.slice(), why: 'Correct order: ' + b.items.map(function (x, i) { return (i + 1) + '. ' + x; }).join('  '), ref: ref, src: 'auto' });
              }
            }
            if (b.t === 'table' && b.rows && b.rows.length >= 2) {
              b.rows.forEach(function (row) { addCard({ subjectId: subj.id, lessonId: les.id, s: st.id, kind: 'comparison', front: (b.head ? b.head[0] + ': ' : '') + row[0], back: row.slice(1).map(function (c, i) { return (b.head && b.head[i + 1] ? b.head[i + 1] + ': ' : '') + c; }).join('\n'), ref: st.ref }); });
              if (b.match && b.rows.length >= 3) {
                const lefts = b.rows.map(function (r) { return norm(r[0]); });
                const dup = hands.some(function (q) { return q.type === 'match' && q.pairs.filter(function (p) { return lefts.indexOf(norm(p[0])) >= 0; }).length >= Math.min(3, q.pairs.length); });
                const pickCol = function (rows) { const cands = [1, rows[0].length - 1]; for (let k = 0; k < cands.length; k++) { const c = cands[k]; const v = rows.map(function (r) { return norm(r[c]); }); if (!v.some(function (x, i) { return v.indexOf(x) !== i; })) return c; } return -1; };
                if (!dup) {
                  const chunks = [];
                  for (let i = 0; i < b.rows.length; i += 6) chunks.push(b.rows.slice(i, i + 6));
                  if (chunks.length > 1 && chunks[chunks.length - 1].length < 3) { const last = chunks.pop(); chunks[chunks.length - 1] = chunks[chunks.length - 1].concat(last); }
                  chunks.forEach(function (ch, ci) {
                    const rightCol = pickCol(ch); if (rightCol < 1) return;
                    const pairs = ch.map(function (r) { return [String(r[0]), String(r[rightCol])]; });
                    const rights = pairs.map(function (p) { return norm(p[1]); });
                    if (rights.some(function (x, i) { return rights.indexOf(x) !== i; })) return; // ambiguous
                    addQ({ id: 'a-' + subj.id + '-' + SM.hash('mt|' + st.id + '|' + (b.title || bi) + '|' + ci), type: 'match', subjectId: subj.id, lessonId: les.id, s: st.id, d: 2, q: 'Match: ' + (b.title || 'table') + (chunks.length > 1 ? ' (part ' + (ci + 1) + ')' : '') + ' — ' + (b.head ? b.head[0] + ' → ' + b.head[rightCol] : ''), pairs: pairs, why: pairs.map(function (p) { return p[0] + ' → ' + p[1]; }).join('; '), ref: ref, src: 'auto' });
                  });
                }
              }
            }
            if (b.t === 'formula') addCard({ subjectId: subj.id, lessonId: les.id, s: st.id, kind: 'formula', front: b.f, back: b.x || '', ref: st.ref });
            if (b.t === 'code' && b.title) addCard({ subjectId: subj.id, lessonId: les.id, s: st.id, kind: 'code', front: b.title, back: b.code, code: true, lang: b.lang, ref: st.ref });
          });
        });
      });
    });
    SM.extraCards.forEach(function (c) { addCard(c); });

    // enrich explanations that only cite a slide (e.g. "Slide 25.") with the matching lecture definition
    SM.questions.forEach(function (q) {
      if (q.src === 'auto' || (q.why && q.why.replace(/^(slides?|pages?)\s[\d\s,–-]+\.?\s*/i, '').length > 25)) return;
      const st = SM.subMap[q.s]; const les = SM.lessonMap[q.lessonId];
      if (!st || !les) return;
      let correct = '';
      try { correct = norm(q.type === 'mcq' ? q.choices[0] : q.type === 'id' || q.type === 'prob' ? q.answer : q.type === 'enum' ? q.items.map(function (a) { return a[0]; }).join(' ') : ''); } catch (e) { correct = ''; }
      const text = norm(q.q + ' ' + correct);
      const defs = [];
      [st].concat(les.subs).forEach(function (s) { s.blocks.forEach(function (b) { if (b.t === 'def' && defs.indexOf(b) < 0) defs.push(b); }); });
      let hit = null, best = 0;
      defs.forEach(function (b) {
        termParts(b.term).concat(b.aka || []).forEach(function (n) {
          const nn = norm(n); if (nn.length < 3) return;
          let sc = 0;
          if (correct === nn) sc = 3000; else if (correct.indexOf(nn) >= 0) sc = 2000; else if (text.indexOf(nn) >= 0) sc = 1000;
          if (!sc) return;
          sc += nn.length + (st.blocks.indexOf(b) >= 0 ? 500 : 0);
          if (sc > best) { best = sc; hit = b; }
        });
      });
      const cite = q.why ? ' (' + q.why.replace(/\.$/, '') + ')' : '';
      if (hit) q.why = 'From the lecture' + cite + ': ' + hit.term + ' — ' + hit.def + (hit.simple ? ' In simple terms: ' + hit.simple : '');
      else {
        const lst = st.blocks.filter(function (b) { return b.t === 'list' || b.t === 'table'; })[0];
        if (lst && lst.t === 'list') q.why = 'From the lecture' + cite + ' — ' + (lst.title ? lst.title + ': ' : '') + lst.items.join('; ') + '.';
        else if (lst && lst.t === 'table') q.why = 'From the lecture' + cite + ' — see the table "' + (lst.title || st.title) + '": ' + lst.rows.slice(0, 8).map(function (r) { return r.join(' – '); }).join('; ') + '.';
        else q.why = 'From the lecture' + cite + ' — subtopic "' + st.title + '".';
      }
    });

    // counts
    SM.subjects.forEach(function (subj) {
      subj.qCount = 0; subj.cardCount = 0; subj.subCount = 0;
      subj.lessons.forEach(function (l) { l.qCount = 0; l.cardCount = 0; subj.subCount += l.subs.length; l.subs.forEach(function (s) { s.qCount = 0; s.cardCount = 0; }); });
    });
    SM.questions.forEach(function (q) { const s = SM.subjectMap[q.subjectId]; const l = SM.lessonMap[q.lessonId]; const st = SM.subMap[q.s]; if (s) s.qCount++; if (l) l.qCount++; if (st) st.qCount++; });
    SM.cards.forEach(function (c) { const s = SM.subjectMap[c.subjectId]; const l = SM.lessonMap[c.lessonId]; const st = SM.subMap[c.s]; if (s) s.cardCount++; if (l) l.cardCount++; if (st) st.cardCount++; });
    SM.buildSearch();
  };

  // ---------- search index ----------
  function strip(s) { return String(s || '').replace(/\s+/g, ' '); }
  SM.buildSearch = function () {
    const idx = [];
    SM.subjects.forEach(function (subj) {
      idx.push({ k: 'Subject', t: subj.title, x: norm(subj.title + ' ' + subj.code + ' ' + subj.description), sid: subj.id, r: '#/subject/' + subj.id });
      subj.lessons.forEach(function (les) {
        idx.push({ k: 'Lesson', t: les.n + ' — ' + les.title, x: norm(les.title + ' ' + les.summary), sid: subj.id, r: '#/lesson/' + les.id });
        les.subs.forEach(function (st) {
          idx.push({ k: 'Subtopic', t: st.title, sub: les.title, x: norm(st.title), sid: subj.id, r: '#/lesson/' + les.id + '?s=' + st.id });
          st.blocks.forEach(function (b) {
            if (b.t === 'def') idx.push({ k: 'Definition', t: b.term, sub: b.def, x: norm(b.term + ' ' + (b.aka || []).join(' ') + ' ' + b.def + ' ' + (b.simple || '')), sid: subj.id, r: '#/lesson/' + les.id + '?s=' + st.id });
            else if (b.t === 'formula') idx.push({ k: 'Formula', t: b.f, sub: b.x, x: norm(b.f + ' ' + b.x), sid: subj.id, r: '#/lesson/' + les.id + '?s=' + st.id });
            else if (b.t === 'code') idx.push({ k: 'Code', t: b.title || 'Code example', sub: strip(b.code).slice(0, 120), x: norm((b.title || '') + ' ' + b.code), sid: subj.id, r: '#/lesson/' + les.id + '?s=' + st.id });
            else if (b.t === 'list' && b.title) idx.push({ k: 'Important term', t: b.title, sub: b.items.slice(0, 4).join(' • '), x: norm(b.title + ' ' + b.items.join(' ')), sid: subj.id, r: '#/lesson/' + les.id + '?s=' + st.id });
            else if (b.t === 'table' && b.title) idx.push({ k: 'Table', t: b.title, sub: (b.head || []).join(' | '), x: norm(b.title + ' ' + b.rows.map(function (r) { return r.join(' '); }).join(' ')), sid: subj.id, r: '#/lesson/' + les.id + '?s=' + st.id });
          });
        });
      });
    });
    SM.questions.forEach(function (q) {
      idx.push({ k: 'Question', t: q.q.slice(0, 140), sub: SM.TYPE_LABELS[q.type], x: norm(q.q + ' ' + (q.choices || []).join(' ') + ' ' + (q.code || '')), sid: q.subjectId, r: '#/bank?q=' + q.id, qid: q.id, isQ: true });
    });
    SM.cards.forEach(function (c) { if (c.kind === 'definition' || c.kind === 'formula') return; idx.push({ k: 'Flashcard', t: String(c.front).slice(0, 120), sub: c.kind, x: norm(c.front + ' ' + c.back), sid: c.subjectId, r: '#/flashcards?card=' + c.id, isAns: true }); });
    SM.searchIndex = idx;
  };
})();
