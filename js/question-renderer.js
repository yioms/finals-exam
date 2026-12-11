/* Renders every question type, collects responses, grades them and builds feedback. */
(function () {
  'use strict';
  const SM = window.SM;
  const U = function () { return SM.ui; };
  const esc = function (s) { return SM.ui.esc(s); };
  const STOP = { the: 1, a: 1, an: 1, of: 1, and: 1, to: 1, in: 1, for: 1, is: 1, are: 1, be: 1, by: 1, with: 1, on: 1, or: 1, its: 1, it: 1, that: 1, this: 1 };

  function loose(s) {
    return String(s == null ? '' : s).toLowerCase().replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/…/g, '...')
      .replace(/&/g, ' and ').replace(/[–—]/g, '-').replace(/[^a-z0-9À-ɏ.^∧∨→↔¬~%_=<>!+*/\\'"(){}#@$\- ]/g, ' ')
      .replace(/^(the|a|an)\s+/, '').replace(/\s+/g, ' ').trim();
  }
  function bare(s) { return loose(s).replace(/[.,;:'"()!?\-]/g, ' ').replace(/\s+/g, ' ').trim(); }
  function singular(w) { return w.length > 3 && /s$/.test(w) && !/ss$/.test(w) ? w.replace(/(ies)$/, 'y').replace(/s$/, '') : w; }
  function words(s) { return bare(s).split(' ').filter(function (w) { return w && !STOP[w]; }).map(singular); }

  function exactish(ans, target) {
    const a = bare(ans), t = bare(target);
    if (!a) return false;
    if (a === t) return true;
    if (a.replace(/ /g, '') === t.replace(/ /g, '')) return true;
    const wa = words(ans).join(' '), wt = words(target).join(' ');
    return wa && wa === wt;
  }
  // tolerant phrase match used for enumeration items and modified-true-false phrases
  function phraseMatch(ans, target) {
    if (exactish(ans, target)) return true;
    const wa = words(ans), wt = words(target);
    if (!wa.length || !wt.length) return false;
    const extra = wa.filter(function (w) { return wt.indexOf(w) < 0; });
    if (extra.length) return false;
    const hit = wt.filter(function (w) { return wa.indexOf(w) >= 0; }).length;
    return hit / wt.length >= 0.6;
  }
  function parseNum(s) {
    let t = String(s || '').trim().replace(/,/g, '').replace(/\s+/g, '').replace(/^\$|₱/, '');
    if (/%$/.test(t)) return parseFloat(t) / 100;
    const fr = t.match(/^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/);
    if (fr) return parseFloat(fr[1]) / parseFloat(fr[2]);
    if (!/^-?\d*\.?\d+(e-?\d+)?$/i.test(t)) return NaN;
    return parseFloat(t);
  }

  // ---------- grading ----------
  function grade(q, r) {
    if (r === undefined || r === null || (Array.isArray(r) && !r.length) || r === '') return { ok: false, score: 0, empty: true };
    switch (q.type) {
      case 'mcq': return { ok: r === q.answer, score: r === q.answer ? 1 : 0 };
      case 'multi': {
        const sel = r.slice().sort(), ans = q.answer.slice().sort();
        const ok = sel.length === ans.length && sel.every(function (x, i) { return x === ans[i]; });
        const right = sel.filter(function (x) { return ans.indexOf(x) >= 0; }).length, wrongSel = sel.length - right;
        return { ok: ok, score: Math.max(0, (right - wrongSel) / ans.length) };
      }
      case 'tf': return { ok: r === q.answer, score: r === q.answer ? 1 : 0 };
      case 'mtf': {
        if (typeof r !== 'object' || r.tf === undefined) return { ok: false, score: 0, empty: true };
        if (q.answer) return { ok: r.tf === true, score: r.tf === true ? 1 : 0 };
        if (r.tf !== false) return { ok: false, score: 0 };
        const badOk = phraseMatch(r.bad || '', q.bad) || (bare(r.bad).length > 1 && bare(q.bad).indexOf(bare(r.bad)) >= 0);
        const goodOk = phraseMatch(r.good || '', q.good) || q.good.split(/\s*\(|\)\s*|\s+or\s+/).some(function (g) { return g && phraseMatch(r.good || '', g); });
        const sc = (1 + (badOk ? 1 : 0) + (goodOk ? 1 : 0)) / 3;
        return { ok: badOk && goodOk, score: sc, parts: { tf: true, bad: badOk, good: goodOk } };
      }
      case 'id': {
        const cands = [q.answer].concat(q.alt || []).concat(SM.termParts(q.answer));
        const ok = cands.some(function (c) { return exactish(r, c); });
        return { ok: ok, score: ok ? 1 : 0 };
      }
      case 'fill': {
        const res = q.answer.map(function (alts, i) { const v = r[i] || ''; return alts.some(function (a) { return exactish(v, a) || loose(v) === loose(a); }); });
        const n = res.filter(Boolean).length;
        return { ok: n === q.answer.length, score: n / q.answer.length, parts: res };
      }
      case 'match': {
        const res = q.pairs.map(function (p, i) { return r[i] !== undefined && r[i] !== null && q.pairs[r[i]] !== undefined && q.pairs[r[i]][1] === p[1]; });
        const n = res.filter(Boolean).length;
        return { ok: n === q.pairs.length, score: n / q.pairs.length, parts: res };
      }
      case 'enum': {
        const used = {}; const per = [];
        (r || []).forEach(function (ans) {
          if (!String(ans || '').trim()) { per.push(null); return; }
          let hit = -1;
          q.items.forEach(function (alts, i) { if (hit >= 0 || used[i]) return; if (alts.some(function (a) { return phraseMatch(ans, a); })) hit = i; });
          if (hit >= 0) used[hit] = true;
          per.push(hit);
        });
        const n = Object.keys(used).length;
        const need = Math.min(q.n || q.items.length, q.items.length);
        return { ok: n >= need, score: Math.min(1, n / need), parts: per, found: used };
      }
      case 'order': {
        const res = r.map(function (v, i) { return v === i; });
        const n = res.filter(Boolean).length;
        return { ok: n === q.items.length, score: n / q.items.length, parts: res };
      }
      case 'prob': {
        if (q.mode === 'num') {
          const v = parseNum(r), a = parseNum(q.answer);
          const tol = q.tol || Math.max(1e-9, Math.abs(a) * 1e-6);
          const ok = !isNaN(v) && Math.abs(v - a) <= tol;
          return { ok: ok, score: ok ? 1 : 0, invalid: isNaN(v) };
        }
        if (q.mode === 'set') { const ok = SM.Sets.equal(r, q.answer); return { ok: ok, score: ok ? 1 : 0 }; }
        const ok = [q.answer].concat(q.alt || []).some(function (a) { return exactish(r, a) || loose(r) === loose(a) || bare(r).replace(/ /g, '') === bare(a).replace(/ /g, ''); });
        return { ok: ok, score: ok ? 1 : 0 };
      }
    }
    return { ok: false, score: 0 };
  }

  function correctText(q) {
    switch (q.type) {
      case 'mcq': return q.choices[q.answer];
      case 'multi': return q.answer.map(function (i) { return q.choices[i]; }).join(' • ');
      case 'tf': return q.answer ? 'True' : 'False';
      case 'mtf': return q.answer ? 'True' : 'False — replace "' + q.bad + '" with "' + q.good + '"';
      case 'id': return q.answer + (q.alt && q.alt.length ? ' (also accepted: ' + q.alt.join(', ') + ')' : '');
      case 'fill': return q.answer.map(function (a, i) { return '(' + (i + 1) + ') ' + a[0]; }).join('  ');
      case 'match': return q.pairs.map(function (p) { return p[0] + ' → ' + p[1]; }).join(' | ');
      case 'enum': return q.items.map(function (a) { return a[0]; }).join(' • ');
      case 'order': return q.items.map(function (x, i) { return (i + 1) + '. ' + x; }).join('  ');
      case 'prob': return String(q.answer) + (q.unit ? ' ' + q.unit : '');
    }
    return '';
  }
  function describeResponse(q, r) {
    if (r === undefined || r === null || r === '') return '(no answer)';
    switch (q.type) {
      case 'mcq': return q.choices[r] !== undefined ? q.choices[r] : '(no answer)';
      case 'multi': return (r || []).map(function (i) { return q.choices[i]; }).join(' • ') || '(none selected)';
      case 'tf': return r ? 'True' : 'False';
      case 'mtf': return r.tf === undefined ? '(no answer)' : (r.tf ? 'True' : 'False') + (r.tf === false ? ' — incorrect: "' + (r.bad || '') + '", replacement: "' + (r.good || '') + '"' : '');
      case 'fill': return (r || []).map(function (x, i) { return '(' + (i + 1) + ') ' + (x || '—'); }).join('  ');
      case 'match': return q.pairs.map(function (p, i) { return p[0] + ' → ' + (r[i] !== undefined && r[i] !== null && q.pairs[r[i]] ? q.pairs[r[i]][1] : '—'); }).join(' | ');
      case 'enum': return (r || []).filter(function (x) { return String(x || '').trim(); }).join(' • ') || '(no answer)';
      case 'order': return (r || []).map(function (i, k) { return (k + 1) + '. ' + q.items[i]; }).join('  ');
      default: return String(r);
    }
  }

  // ---------- rendering ----------
  function header(q, opts) {
    const subj = SM.subjectMap[q.subjectId], les = SM.lessonMap[q.lessonId], st = SM.subMap[q.s];
    return '<div class="q-meta"><span class="chip subj-' + subj.color + '">' + esc(subj.short) + '</span><span class="chip">' + esc(les.n) + ': ' + esc(les.title) + '</span><span class="chip ghost">' + esc(st ? st.title : '') + '</span><span class="chip diff d' + q.d + '">' + SM.DIFF_LABELS[q.d] + '</span><span class="chip type">' + SM.TYPE_LABELS[q.type] + '</span></div>';
  }

  function mount(el, q, ctx) {
    // ctx: {resp, locked, reveal, onChange, seed, showMeta}
    ctx = ctx || {};
    const r = ctx.resp;
    let html = (ctx.showMeta !== false ? header(q) : '');
    const instr = { multi: 'Select ALL correct answers — more than one answer is required.', id: 'Type the correct term.', fill: 'Type the missing word(s) in each blank.', match: 'Match each item on the left with the correct item on the right (use the drop-downs, or drag a chip onto a row).', enum: 'List ' + (q.n || (q.items && q.items.length)) + ' item(s). Order does not matter.', order: 'Arrange the items in the correct order (drag them, or use the ▲ ▼ buttons).', mtf: 'Decide if the statement is True. If False, type the incorrect word/phrase and its correct replacement.', prob: q.mode === 'set' ? 'Answer as a set, e.g. {1,2,3}. Use {} for the empty set.' : q.mode === 'num' ? 'Enter a number.' + (q.tol ? ' Round to the nearest whole number.' : '') : 'Type your answer.' };
    html += '<div class="q-text" id="qtext">' + (q.type === 'fill' ? '' : SM.ui.fmt(q.q)) + '</div>';
    if (q.code) html += SM.ui.codeBlock(q.code, q.codeLang || 'vb', {});
    if (q.given) html += '<p class="given"><strong>Given:</strong> ' + esc(q.given) + '</p>';
    if (instr[q.type]) html += '<p class="instr">' + SM.ui.icon('info') + ' ' + esc(instr[q.type]) + '</p>';
    const dis = ctx.locked ? ' disabled' : '';
    const g = ctx.reveal ? grade(q, r) : null;
    switch (q.type) {
      case 'mcq': case 'multi': {
        const order = SM.ui.shuffle(q.choices.map(function (_, i) { return i; }), ctx.seed || q.id);
        const multi = q.type === 'multi';
        html += '<div class="choices" role="' + (multi ? 'group' : 'radiogroup') + '" aria-labelledby="qtext">' + order.map(function (ci, k) {
          const sel = multi ? (r || []).indexOf(ci) >= 0 : r === ci;
          let st = '';
          if (ctx.reveal) { const isAns = multi ? q.answer.indexOf(ci) >= 0 : ci === q.answer; st = isAns ? ' correct' : sel ? ' wrong' : ''; }
          const tag = ctx.reveal ? ((multi ? q.answer.indexOf(ci) >= 0 : ci === q.answer) ? '<span class="tagc">' + SM.ui.icon('check') + ' Correct answer</span>' : sel ? '<span class="tagw">' + SM.ui.icon('x') + ' Your answer</span>' : '') : '';
          return '<label class="choice' + (sel ? ' sel' : '') + st + '"><input type="' + (multi ? 'checkbox' : 'radio') + '" name="ch-' + q.id + '" value="' + ci + '"' + (sel ? ' checked' : '') + dis + '><span class="key">' + (k + 1) + '</span><span class="ctext">' + SM.ui.fmt(q.choices[ci]) + '</span>' + tag + '</label>';
        }).join('') + '</div>';
        break;
      }
      case 'tf':
        html += '<div class="choices tf" role="radiogroup" aria-labelledby="qtext">' + [true, false].map(function (v, k) {
          const sel = r === v; let st = ''; if (ctx.reveal) st = v === q.answer ? ' correct' : sel ? ' wrong' : '';
          return '<label class="choice' + (sel ? ' sel' : '') + st + '"><input type="radio" name="tf-' + q.id + '" value="' + v + '"' + (sel ? ' checked' : '') + dis + '><span class="key">' + (k + 1) + '</span><span class="ctext">' + (v ? 'True' : 'False') + '</span>' + (ctx.reveal && v === q.answer ? '<span class="tagc">' + SM.ui.icon('check') + ' Correct</span>' : ctx.reveal && sel ? '<span class="tagw">' + SM.ui.icon('x') + ' Your answer</span>' : '') + '</label>';
        }).join('') + '</div>';
        break;
      case 'mtf': {
        const rv = r || {};
        html += '<div class="choices tf" role="radiogroup" aria-labelledby="qtext">' + [true, false].map(function (v, k) { const sel = rv.tf === v; return '<label class="choice' + (sel ? ' sel' : '') + (ctx.reveal ? (v === q.answer ? ' correct' : sel ? ' wrong' : '') : '') + '"><input type="radio" name="mtf-' + q.id + '" value="' + v + '"' + (sel ? ' checked' : '') + dis + '><span class="key">' + (k + 1) + '</span><span class="ctext">' + (v ? 'True' : 'False') + '</span></label>'; }).join('') + '</div>';
        html += '<div class="mtf-fields"' + (rv.tf === false ? '' : ' hidden') + '><label class="field"><span>Incorrect word/phrase in the statement</span><input type="text" class="inp" data-f="bad" value="' + esc(rv.bad || '') + '"' + dis + ' autocomplete="off"></label><label class="field"><span>Correct replacement</span><input type="text" class="inp" data-f="good" value="' + esc(rv.good || '') + '"' + dis + ' autocomplete="off"></label></div>';
        break;
      }
      case 'id':
        html += '<label class="field big"><span class="sr-only">Your answer</span><input type="text" class="inp answer-input' + (g ? (g.ok ? ' ok' : ' bad') : '') + '" value="' + esc(r || '') + '" placeholder="Type the term…"' + dis + ' autocomplete="off" spellcheck="false"></label>';
        break;
      case 'prob':
        html += '<label class="field big"><span class="sr-only">Your answer</span><input type="text" inputmode="' + (q.mode === 'num' ? 'decimal' : 'text') + '" class="inp answer-input' + (g ? (g.ok ? ' ok' : ' bad') : '') + '" value="' + esc(r || '') + '" placeholder="' + (q.mode === 'set' ? '{1,2,3}' : q.mode === 'num' ? 'Number' : 'Answer') + '"' + dis + ' autocomplete="off" spellcheck="false"></label>';
        break;
      case 'fill': {
        const parts = q.q.split('____');
        let k = 0; const rv = r || [];
        html = html.replace('<div class="q-text" id="qtext"></div>', '<div class="q-text fill-text" id="qtext">' + parts.map(function (p, i) {
          let s = SM.ui.fmt(p);
          if (i < parts.length - 1) { const ok = g && g.parts ? g.parts[k] : null; s += '<input type="text" class="inp blank' + (ok === true ? ' ok' : ok === false ? ' bad' : '') + '" data-i="' + k + '" aria-label="Blank ' + (k + 1) + '" value="' + esc(rv[k] || '') + '"' + dis + ' autocomplete="off" spellcheck="false" size="' + Math.max(6, (q.answer[k] && q.answer[k][0] ? q.answer[k][0].length + 2 : 8)) + '">'; k++; }
          return s;
        }).join('') + '</div>');
        break;
      }
      case 'match': {
        const rightOrder = SM.ui.shuffle(q.pairs.map(function (_, i) { return i; }), (ctx.seed || q.id) + 'm');
        const rv = r || {};
        html += '<div class="match"><div class="match-pool" aria-label="Choices">' + rightOrder.map(function (ri) { const used = Object.keys(rv).some(function (k) { return rv[k] === ri; }); return '<span class="chip drag' + (used ? ' used' : '') + '" draggable="' + (!ctx.locked) + '" data-ri="' + ri + '">' + esc(q.pairs[ri][1]) + '</span>'; }).join('') + '</div>';
        html += '<ol class="match-rows">' + q.pairs.map(function (p, li) {
          const ok = g && g.parts ? g.parts[li] : null;
          return '<li class="match-row' + (ok === true ? ' ok' : ok === false ? ' bad' : '') + '" data-li="' + li + '"><span class="ml">' + esc(p[0]) + '</span><select class="inp" data-li="' + li + '" aria-label="Match for ' + esc(p[0]) + '"' + dis + '><option value="">— choose —</option>' + rightOrder.map(function (ri) { return '<option value="' + ri + '"' + (rv[li] === ri ? ' selected' : '') + '>' + esc(q.pairs[ri][1]) + '</option>'; }).join('') + '</select>' + (ok === false ? '<span class="fixhint">Correct: ' + esc(p[1]) + '</span>' : ok === true ? '<span class="tagc">' + SM.ui.icon('check') + '</span>' : '') + '</li>';
        }).join('') + '</ol></div>';
        break;
      }
      case 'enum': {
        const rv = (r && r.length ? r : []).slice();
        const n = Math.max(rv.length, q.n || q.items.length);
        while (rv.length < n) rv.push('');
        html += '<ol class="enum-list">' + rv.map(function (v, i) { const hit = g && g.parts ? g.parts[i] : undefined; return '<li><input type="text" class="inp' + (g && v ? (hit !== null && hit >= 0 ? ' ok' : ' bad') : '') + '" data-i="' + i + '" value="' + esc(v) + '" aria-label="Item ' + (i + 1) + '"' + dis + ' autocomplete="off" spellcheck="false"></li>'; }).join('') + '</ol>' + (ctx.locked ? '' : '<button type="button" class="btn sm ghost" data-q="add-field">' + SM.ui.icon('plus') + ' Add answer field</button>');
        break;
      }
      case 'order': {
        let rv = r && r.length === q.items.length ? r : SM.ui.shuffle(q.items.map(function (_, i) { return i; }), (ctx.seed || q.id) + 'o');
        if (!r || r.length !== q.items.length) { if (ctx.onChange && !ctx.locked) ctx.onChange(rv.slice(), true); }
        html += '<ol class="order-list">' + rv.map(function (ii, pos) { const ok = g && g.parts ? g.parts[pos] : null; return '<li class="order-item' + (ok === true ? ' ok' : ok === false ? ' bad' : '') + '" draggable="' + (!ctx.locked) + '" data-pos="' + pos + '"><span class="grip" aria-hidden="true">⋮⋮</span><span class="otext">' + esc(q.items[ii]) + '</span>' + (ctx.locked ? '' : '<span class="obtns"><button type="button" class="btn xs ghost" data-q="up" aria-label="Move up">▲</button><button type="button" class="btn xs ghost" data-q="down" aria-label="Move down">▼</button></span>') + '</li>'; }).join('') + '</ol>';
        break;
      }
    }
    el.innerHTML = html;
    if (!ctx.locked) bind(el, q, ctx);
  }

  function bind(el, q, ctx) {
    const emit = function (v) { ctx.resp = v; if (ctx.onChange) ctx.onChange(v); };
    if (q.type === 'mcq' || q.type === 'tf') {
      el.querySelectorAll('input[type=radio]').forEach(function (inp) { inp.addEventListener('change', function () { const v = q.type === 'tf' ? inp.value === 'true' : Number(inp.value); el.querySelectorAll('.choice').forEach(function (c) { c.classList.remove('sel'); }); inp.closest('.choice').classList.add('sel'); emit(v); }); });
    } else if (q.type === 'multi') {
      el.querySelectorAll('input[type=checkbox]').forEach(function (inp) { inp.addEventListener('change', function () { inp.closest('.choice').classList.toggle('sel', inp.checked); const v = []; el.querySelectorAll('input[type=checkbox]:checked').forEach(function (c) { v.push(Number(c.value)); }); emit(v); }); });
    } else if (q.type === 'mtf') {
      const cur = Object.assign({}, ctx.resp || {});
      el.querySelectorAll('input[type=radio]').forEach(function (inp) { inp.addEventListener('change', function () { cur.tf = inp.value === 'true'; el.querySelectorAll('.choice').forEach(function (c) { c.classList.remove('sel'); }); inp.closest('.choice').classList.add('sel'); el.querySelector('.mtf-fields').hidden = cur.tf !== false; emit(Object.assign({}, cur)); }); });
      el.querySelectorAll('.mtf-fields input').forEach(function (inp) { inp.addEventListener('input', function () { cur[inp.getAttribute('data-f')] = inp.value; emit(Object.assign({}, cur)); }); });
    } else if (q.type === 'id' || q.type === 'prob') {
      const inp = el.querySelector('.answer-input'); inp.addEventListener('input', function () { emit(inp.value); });
    } else if (q.type === 'fill') {
      const v = (ctx.resp || []).slice();
      el.querySelectorAll('input.blank').forEach(function (inp) { inp.addEventListener('input', function () { v[Number(inp.getAttribute('data-i'))] = inp.value; emit(v.slice()); }); });
    } else if (q.type === 'enum') {
      const collect = function () { const v = []; el.querySelectorAll('.enum-list input').forEach(function (i) { v.push(i.value); }); emit(v); };
      el.querySelector('.enum-list').addEventListener('input', collect);
      const add = el.querySelector('[data-q=add-field]');
      if (add) add.addEventListener('click', function () { const li = document.createElement('li'); const n = el.querySelectorAll('.enum-list input').length; li.innerHTML = '<input type="text" class="inp" data-i="' + n + '" aria-label="Item ' + (n + 1) + '" autocomplete="off" spellcheck="false">'; el.querySelector('.enum-list').appendChild(li); li.querySelector('input').focus(); collect(); });
    } else if (q.type === 'match') {
      const map = Object.assign({}, ctx.resp || {});
      const sync = function () { el.querySelectorAll('.match-pool .chip').forEach(function (c) { const ri = Number(c.getAttribute('data-ri')); c.classList.toggle('used', Object.keys(map).some(function (k) { return map[k] === ri; })); }); emit(Object.assign({}, map)); };
      el.querySelectorAll('select[data-li]').forEach(function (s) { s.addEventListener('change', function () { const li = Number(s.getAttribute('data-li')); if (s.value === '') delete map[li]; else map[li] = Number(s.value); sync(); }); });
      el.querySelectorAll('.match-pool .chip').forEach(function (c) { c.addEventListener('dragstart', function (e) { e.dataTransfer.setData('text/plain', c.getAttribute('data-ri')); }); });
      el.querySelectorAll('.match-row').forEach(function (row) {
        row.addEventListener('dragover', function (e) { e.preventDefault(); row.classList.add('over'); });
        row.addEventListener('dragleave', function () { row.classList.remove('over'); });
        row.addEventListener('drop', function (e) { e.preventDefault(); row.classList.remove('over'); const ri = Number(e.dataTransfer.getData('text/plain')); const li = Number(row.getAttribute('data-li')); map[li] = ri; row.querySelector('select').value = String(ri); sync(); });
      });
    } else if (q.type === 'order') {
      const list = el.querySelector('.order-list');
      let cur = (ctx.resp && ctx.resp.length === q.items.length) ? ctx.resp.slice() : null;
      if (!cur) { cur = []; list.querySelectorAll('.order-item').forEach(function (li) { cur.push(q.items.indexOf(li.querySelector('.otext').textContent)); }); }
      const rerender = function (focusPos) { emit(cur.slice()); mount(el, q, Object.assign({}, ctx, { resp: cur.slice() })); if (focusPos !== undefined) { const b = el.querySelectorAll('.order-item')[focusPos]; if (b) { const btn = b.querySelector('[data-q=up]') || b; btn.focus(); } } };
      list.addEventListener('click', function (e) { const b = e.target.closest('[data-q]'); if (!b) return; const pos = Number(b.closest('.order-item').getAttribute('data-pos')); const to = b.getAttribute('data-q') === 'up' ? pos - 1 : pos + 1; if (to < 0 || to >= cur.length) return; const t = cur[pos]; cur[pos] = cur[to]; cur[to] = t; rerender(to); });
      let dragFrom = null;
      list.querySelectorAll('.order-item').forEach(function (it) {
        it.addEventListener('dragstart', function () { dragFrom = Number(it.getAttribute('data-pos')); it.classList.add('dragging'); });
        it.addEventListener('dragend', function () { it.classList.remove('dragging'); });
        it.addEventListener('dragover', function (e) { e.preventDefault(); });
        it.addEventListener('drop', function (e) { e.preventDefault(); const to = Number(it.getAttribute('data-pos')); if (dragFrom === null || dragFrom === to) return; const v = cur.splice(dragFrom, 1)[0]; cur.splice(to, 0, v); dragFrom = null; rerender(); });
      });
    }
  }

  function feedback(q, r, result, opts) {
    opts = opts || {};
    const g = result || grade(q, r);
    const subj = SM.subjectMap[q.subjectId];
    const status = g.empty ? '<div class="fb-status skip">' + SM.ui.icon('info') + ' Not answered</div>' : g.ok ? '<div class="fb-status ok">' + SM.ui.icon('check') + ' Correct' + (g.score < 1 ? '' : '') + '</div>' : '<div class="fb-status bad">' + SM.ui.icon('x') + ' Incorrect' + (g.score > 0 ? ' — partial credit ' + Math.round(g.score * 100) + '%' : '') + '</div>';
    let h = '<div class="feedback ' + (g.ok ? 'ok' : g.empty ? 'skip' : 'bad') + '" role="status">' + status;
    if (!g.ok || opts.always) h += '<p><strong>Correct answer:</strong> ' + SM.ui.fmt(correctText(q)) + '</p>';
    if (!g.empty && !g.ok && q.type !== 'mcq' && q.type !== 'tf') h += '<p><strong>Your answer:</strong> ' + SM.ui.fmt(describeResponse(q, r)) + '</p>';
    if (q.type === 'mcq' && !g.ok && !g.empty && q.wrong && q.wrong[r - 1]) h += '<p class="why-wrong"><strong>Why your choice is incorrect:</strong> ' + SM.ui.fmt(q.wrong[r - 1]) + '</p>';
    if (q.type === 'mtf' && g.parts && !g.ok) h += '<p class="small">True/False selection: ✔ · Incorrect phrase: ' + (g.parts.bad ? '✔' : '✘') + ' · Replacement: ' + (g.parts.good ? '✔' : '✘') + '</p>';
    if (q.type === 'enum' && g.found) { const miss = q.items.filter(function (_, i) { return !g.found[i]; }).map(function (a) { return a[0]; }); if (miss.length && !g.ok) h += '<p><strong>Items you missed:</strong> ' + esc(miss.join(' • ')) + '</p>'; }
    if (q.why) h += '<p><strong>Explanation:</strong> ' + SM.ui.fmt(q.why) + '</p>';
    if (q.fix && (q.type === 'tf' || q.type === 'mtf') && q.answer === false) h += '<p><strong>Corrected statement:</strong> ' + SM.ui.fmt(q.fix) + '</p>';
    if (q.steps) h += '<details class="steps"' + (opts.openSteps ? ' open' : '') + '><summary>Step-by-step solution</summary><ol>' + q.steps.map(function (s) { return '<li>' + SM.ui.fmt(s) + '</li>'; }).join('') + '</ol></details>';
    if (q.type === 'mcq' && opts.allWhy && q.wrong && q.wrong.length) h += '<details class="steps"><summary>Why the other choices are incorrect</summary><ul>' + q.choices.slice(1).map(function (c, i) { return q.wrong[i] ? '<li><em>' + esc(c) + '</em> — ' + esc(q.wrong[i]) + '</li>' : ''; }).join('') + '</ul></details>';
    h += '<p class="src-ref">' + SM.ui.icon('book') + ' <span>Source: ' + esc(SM.ui.refText(q.subjectId, q.ref)) + '</span> · <span class="srclabel">' + esc(SM.SRC_LABELS[q.src] || q.src) + '</span></p>';
    h += '</div>';
    return h;
  }

  function hint(q) {
    if (q.hint) return q.hint;
    const st = SM.subMap[q.s];
    if (q.type === 'id') return 'The answer starts with "' + String(q.answer).charAt(0) + '" and has ' + String(q.answer).length + ' characters.';
    if (q.type === 'fill') return 'First letter(s): ' + q.answer.map(function (a) { return '"' + a[0].charAt(0) + '…"'; }).join(', ');
    if (q.type === 'enum') return 'There are ' + q.items.length + ' items; the first one starts with "' + q.items[0][0].charAt(0) + '".';
    if (q.type === 'mcq') { const wrongs = q.choices.map(function (_, i) { return i; }).filter(function (i) { return i !== q.answer; }); return 'Eliminate: "' + q.choices[wrongs[0]] + '" is not correct.'; }
    if (q.type === 'prob' && q.steps) return 'First step: ' + q.steps[0];
    if (q.type === 'order') return 'The first item is: "' + q.items[0] + '"';
    return 'Review the subtopic "' + (st ? st.title : '') + '" (' + SM.ui.refText(q.subjectId, q.ref) + ').';
  }

  SM.qr = { mount: mount, grade: grade, feedback: feedback, correctText: correctText, describeResponse: describeResponse, hint: hint, phraseMatch: phraseMatch, exactish: exactish, parseNum: parseNum };
})();
