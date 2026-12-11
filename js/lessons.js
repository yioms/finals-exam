/* Read & Review: comprehensive and quick lesson reader with interactive blocks. */
(function () {
  'use strict';
  const SM = window.SM;
  const S = function () { return SM.store.state; };
  const esc = function (s) { return SM.ui.esc(s); };
  const fmt = function (s) { return SM.ui.fmt(s); };
  const I = function (n) { return SM.ui.icon(n); };
  let observer = null;

  function block(b, ctx) {
    const U = SM.ui;
    switch (b.t) {
      case 'p': return '<p class="orig">' + fmt(b.x) + '</p>';
      case 'def': {
        const key = 'def:' + ctx.les.id + ':' + SM.hash(b.term);
        const bm = !!S().bookmarks[key];
        return '<details class="def" open><summary><span class="term" tabindex="-1">' + esc(b.term) + '</span>' + (b.aka && b.aka.length ? '<span class="aka">also: ' + esc(b.aka.join(', ')) + '</span>' : '') + '<span class="lbl orig-l">Lecture definition</span></summary><div class="def-b"><p>' + fmt(b.def) + '</p>' + (b.simple ? '<div class="simple"><span class="lbl">Simplified explanation</span> ' + fmt(b.simple) + '</div>' : '') + '<div class="def-act"><button class="btn xs ghost' + (bm ? ' on' : '') + '" data-bm="' + key + '" data-bmt="Definition" data-bmtitle="' + esc(b.term) + '" data-bmtext="' + esc(b.def.slice(0, 200)) + '">' + I('bookmark') + (bm ? ' Bookmarked' : ' Bookmark') + '</button></div></div></details>';
      }
      case 'list': return '<div class="listblk">' + (b.title ? '<h4>' + esc(b.title) + (b.ord ? ' <span class="lbl">sequence</span>' : '') + '</h4>' : '') + '<' + (b.ord ? 'ol' : 'ul') + '>' + b.items.map(function (x) { const m = String(x).match(/^(.+?)\s[–—]\s(.+)$/); return '<li>' + (m ? '<strong>' + esc(m[1]) + '</strong> – ' + fmt(m[2]) : fmt(x)) + '</li>'; }).join('') + '</' + (b.ord ? 'ol' : 'ul') + '></div>';
      case 'table': return '<figure class="tbl">' + '<div class="table-scroll"><table class="data"><caption>' + esc(b.title || '') + '</caption>' + (b.head ? '<thead><tr>' + b.head.map(function (x) { return '<th scope="col">' + esc(x) + '</th>'; }).join('') + '</tr></thead>' : '') + '<tbody>' + b.rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return i === 0 ? '<th scope="row">' + fmt(c) + '</th>' : '<td>' + fmt(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div></figure>';
      case 'code': {
        let out = b.out;
        let extra = '';
        if (b.join) { const rows = SM.SqlSim.join(b.join); extra = SM.ui.dataTable(SM.SqlSim.joinCols, rows, 'QUERY RESULT (' + rows.length + ' rows)'); }
        const key = 'code:' + ctx.st.id + ':' + SM.hash(b.code);
        return '<div class="codewrap">' + U.codeBlock(b.code, b.lang, { title: b.title, explain: b.explain, out: out }) + extra + '<div class="row end"><button class="btn xs ghost' + (S().bookmarks[key] ? ' on' : '') + '" data-bm="' + key + '" data-bmt="Code example" data-bmtitle="' + esc(b.title || 'Code') + '" data-bmtext="' + esc(b.code.slice(0, 160)) + '">' + I('bookmark') + ' Bookmark code</button>' + (b.lang === 'vb' ? '<span class="muted small">Run in Visual Studio (Windows Forms / Console App) to verify — this page cannot compile VB.NET.</span>' : '<span class="muted small">Try queries in phpMyAdmin (XAMPP) or the SQL simulator in Learning Tools.</span>') + '</div></div>';
      }
      case 'ex': return '<div class="example"><span class="lbl">Lecture example</span><h4>' + esc(b.title || 'Example') + '</h4><p>' + fmt(b.x) + '</p></div>';
      case 'simple': return '<div class="simple blk"><span class="lbl">Simplified explanation</span> ' + fmt(b.x) + '</div>';
      case 'note': return '<div class="callout note">' + I('star') + '<div><span class="lbl">Must memorize / note</span> ' + fmt(b.x) + '</div></div>';
      case 'warn': return '<div class="callout warn">' + I('alert') + '<div><span class="lbl">Common misconception</span> ' + fmt(b.x) + '</div></div>';
      case 'src': return '<div class="callout src">' + I('info') + '<div><span class="lbl">Source note</span> ' + fmt(b.x) + '</div></div>';
      case 'formula': return '<div class="formula"><span class="lbl">Formula</span><div class="f">' + esc(b.f) + '</div><p>' + fmt(b.x || '') + '</p></div>';
      case 'steps': return '<div class="stepsblk" data-steps><h4>' + esc(b.title) + '</h4><ol>' + b.items.map(function (s, i) { return '<li' + (i ? ' hidden' : '') + '>' + fmt(s) + '</li>'; }).join('') + '</ol>' + (b.items.length > 1 ? '<div class="row"><button class="btn xs" data-step="next">Reveal next step</button><button class="btn xs ghost" data-step="all">Show all</button></div>' : '') + '</div>';
      case 'tt': return SM.ui.truthTable(b.expr, b.expr2, b.title, b.labels);
      case 'venn': return SM.ui.venn(b.op, b.labels, b.title);
      case 'sqltable': return SM.ui.sqlTable(b.table, b.title);
      case 'diagram': return b.kind === 'tree' ? SM.ui.tree(b.root, b.children, b.title) : SM.ui.flow(b.nodes, b.title);
      case 'grid': return SM.ui.grid(b.rows, b.cols, b.title);
    }
    return '';
  }
  SM.renderBlock = block;

  function lessonView(main, lid, params) {
    const les = SM.lessonMap[lid];
    if (!les) { main.innerHTML = '<div class="empty card"><h2>Lesson not found</h2><a class="btn" href="#/read">All lessons</a></div>'; return; }
    const subj = SM.subjectMap[les.subjectId];
    const st = S();
    const mode = params.mode || st.settings.readMode || 'full';
    SM.progress.touchLesson(lid);
    const idx = subj.lessons.indexOf(les);
    const prev = subj.lessons[idx - 1], next = subj.lessons[idx + 1];
    const rd = (st.read[lid] && st.read[lid].subs) || {};
    const m = SM.masteryOf('lesson', lid);
    let h = '<div class="reader" style="--fs:' + st.settings.font + '%;--lh:' + st.settings.line + '">';
    h += '<div class="read-progress" aria-hidden="true"><span id="readbar"></span></div>';
    h += '<header class="lesson-head card subj-' + subj.color + '"><div class="lh-top"><span class="chip subj-' + subj.color + '">' + esc(subj.code + ' · ' + subj.title) + '</span><span class="chip">' + esc(les.n) + '</span>' + SM.ui.levelBadge(m.level) + '<span class="muted small">' + les.qCount + ' questions · ' + les.cardCount + ' flashcards</span></div><h1>' + esc(les.title) + '</h1><p class="muted small">' + I('book') + ' Source: ' + esc(SM.ui.refText(subj.id, les.ref)) + '</p>';
    h += '<div class="row wrap lh-tools"><div class="seg" role="tablist" aria-label="Reading mode"><a role="tab" class="seg-b' + (mode === 'full' ? ' on' : '') + '" aria-selected="' + (mode === 'full') + '" href="#/lesson/' + lid + '?mode=full">Comprehensive Review</a><a role="tab" class="seg-b' + (mode === 'quick' ? ' on' : '') + '" aria-selected="' + (mode === 'quick') + '" href="#/lesson/' + lid + '?mode=quick">Quick Review</a></div><span class="spacer"></span><div class="row" role="group" aria-label="Text size"><button class="btn xs ghost" data-font="-10" aria-label="Smaller text">A−</button><button class="btn xs ghost" data-font="10" aria-label="Larger text">A+</button><button class="btn xs ghost" data-line="1" aria-label="Toggle line spacing">↕ Spacing</button></div>';
    h += '<a class="btn sm primary" href="#/practice?scope=lesson:' + lid + '">' + I('checksq') + ' Start Lesson Quiz</a><a class="btn sm" href="#/flashcards?scope=lesson:' + lid + '">' + I('cards') + ' Flashcards</a><button class="btn sm ghost' + (st.bookmarks['lesson:' + lid] ? ' on' : '') + '" data-bm="lesson:' + lid + '" data-bmt="Lesson" data-bmtitle="' + esc(les.title) + '">' + I('bookmark') + ' Bookmark</button><button class="btn sm ghost" data-note="">' + I('note') + ' Note</button><a class="btn sm ghost" href="#/print?scope=lesson:' + lid + '&what=lesson">' + I('printer') + ' Print</a></div></header>';
    h += '<div class="reader-body"><nav class="toc card" aria-label="Table of contents"><h2>Contents</h2><ol>' + les.subs.map(function (s) { const r = rd[s.id] || {}; return '<li><a href="#/lesson/' + lid + '?s=' + s.id + (mode === 'quick' ? '&mode=quick' : '') + '" data-toc="' + s.id + '">' + (r.understood ? '<span class="tick u" title="Understood">✔</span>' : r.read ? '<span class="tick" title="Read">✓</span>' : '<span class="tick o"></span>') + esc(s.title) + (r.difficult ? ' <span class="lbl warnl">difficult</span>' : '') + '</a></li>'; }).join('') + '</ol><div class="toc-foot">' + (prev ? '<a class="btn xs ghost" href="#/lesson/' + prev.id + '">' + I('left') + ' Previous lesson</a>' : '') + (next ? '<a class="btn xs ghost" href="#/lesson/' + next.id + '">Next lesson ' + I('chevron') + '</a>' : '') + '</div></nav><article class="lesson-main" id="lessonMain">';
    // objectives + summary
    h += '<section class="card obj"><h2>' + I('target') + ' Learning objectives</h2><ul>' + les.obj.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ul><h3>Lesson summary</h3><p>' + fmt(les.summary) + '</p></section>';
    if (mode === 'quick') {
      h += '<section class="card quick"><h2>' + I('zap') + ' Quick review — high-priority points</h2><ul class="qlist">' + les.quick.map(function (x) { return '<li>' + fmt(x) + '</li>'; }).join('') + '</ul></section>';
      h += '<section class="card"><h2>Essential definitions</h2><dl class="deflist">';
      les.subs.forEach(function (s) { s.blocks.forEach(function (b) { if (b.t === 'def') h += '<div><dt>' + esc(b.term) + '</dt><dd>' + fmt(b.simple || b.def) + ' <a class="small" href="#/lesson/' + lid + '?s=' + s.id + '&mode=full">full</a></dd></div>'; }); });
      h += '</dl></section>';
      const forms = []; les.subs.forEach(function (s) { s.blocks.forEach(function (b) { if (b.t === 'formula') forms.push(b); }); });
      if (forms.length) h += '<section class="card"><h2>Formulas & syntax</h2>' + forms.map(function (b) { return block(b, { les: les }); }).join('') + '</section>';
      h += '<section class="card"><h2>By subtopic</h2><ul class="sub-pri">' + les.subs.map(function (s) { return '<li><a href="#/lesson/' + lid + '?s=' + s.id + '&mode=full">' + esc(s.title) + '</a> ' + (s.pri || []).map(function (p) { return '<span class="pri pri-' + p + '">' + esc(SM.PRIORITY[p]) + '</span>'; }).join('') + ' <a class="small" href="#/practice?scope=sub:' + s.id + '">quiz</a></li>'; }).join('') + '</ul></section>';
    } else {
      les.subs.forEach(function (s, i) {
        const r = rd[s.id] || {};
        const ctx = { les: les, st: s };
        h += '<section class="card subtopic" id="st-' + s.id + '" data-st="' + s.id + '"><header class="st-h"><h2><span class="st-n">' + (i + 1) + '</span> ' + esc(s.title) + '</h2><div class="pri-row">' + (s.pri || []).map(function (p) { return '<span class="pri pri-' + p + '">' + esc(SM.PRIORITY[p]) + '</span>'; }).join('') + '</div><p class="muted small">' + I('book') + ' ' + esc(SM.ui.refText(subj.id, s.ref)) + '</p></header>';
        h += '<div class="st-body">' + s.blocks.map(function (b) { return block(b, ctx); }).join('') + '</div>';
        h += '<footer class="st-actions"><div class="row wrap">' +
          '<button class="btn xs' + (r.read ? ' on' : '') + '" data-mark="read" data-st="' + s.id + '" aria-pressed="' + !!r.read + '">' + I('check') + ' ' + (r.read ? 'Read' : 'Mark as Read') + '</button>' +
          '<button class="btn xs' + (r.understood ? ' on' : '') + '" data-mark="understood" data-st="' + s.id + '" aria-pressed="' + !!r.understood + '">' + I('star') + ' Understood</button>' +
          '<button class="btn xs' + (r.difficult ? ' on warnb' : '') + '" data-mark="difficult" data-st="' + s.id + '" aria-pressed="' + !!r.difficult + '">' + I('alert') + ' Difficult</button>' +
          '<button class="btn xs' + (r.review ? ' on' : '') + '" data-mark="review" data-st="' + s.id + '" aria-pressed="' + !!r.review + '">' + I('repeat') + ' Review Again</button>' +
          '<span class="spacer"></span><a class="btn xs primary" href="#/practice?scope=sub:' + s.id + '">' + I('checksq') + ' Subtopic Quiz (' + s.qCount + ')</a><a class="btn xs" href="#/flashcards?scope=sub:' + s.id + '">' + I('cards') + ' Flashcards (' + s.cardCount + ')</a><button class="btn xs ghost' + (S().bookmarks['sub:' + s.id] ? ' on' : '') + '" data-bm="sub:' + s.id + '" data-bmt="Subtopic" data-bmtitle="' + esc(s.title) + '">' + I('bookmark') + '</button><button class="btn xs ghost" data-note="' + s.id + '" aria-label="Add note for this subtopic">' + I('note') + '</button></div></footer></section>';
      });
    }
    if (les.misc && les.misc.length) h += '<section class="card misc"><h2>' + I('alert') + ' Common misconceptions</h2><ul>' + les.misc.map(function (x) { return '<li>' + fmt(x) + '</li>'; }).join('') + '</ul></section>';
    const myNotes = st.notes.filter(function (n) { return n.lid === lid; });
    if (myNotes.length) h += '<section class="card"><h2>' + I('note') + ' My notes for this lesson</h2>' + myNotes.map(function (n) { return '<div class="note-mini"><strong>' + esc(n.title) + '</strong><p>' + fmt(n.body) + '</p></div>'; }).join('') + '<a class="btn xs" href="#/notes">Manage notes</a></section>';
    h += '<nav class="card lesson-nav">' + (prev ? '<a class="btn" href="#/lesson/' + prev.id + '">' + I('left') + ' ' + esc(prev.title) + '</a>' : '<span></span>') + '<a class="btn primary" href="#/practice?scope=lesson:' + lid + '">' + I('checksq') + ' Lesson Quiz</a>' + (next ? '<a class="btn" href="#/lesson/' + next.id + '">' + esc(next.title) + ' ' + I('chevron') + '</a>' : '<a class="btn" href="#/subject/' + subj.id + '">Back to ' + esc(subj.short) + '</a>') + '</nav>';
    h += '</article></div></div>';
    main.innerHTML = h;

    // scroll target / resume
    const target = params.s || ((st.read[lid] && st.read[lid].pos && !params.mode) ? st.read[lid].pos : null);
    if (target) { const el = main.querySelector('#st-' + target); if (el) setTimeout(function () { el.scrollIntoView({ block: 'start' }); }, 30); }
    else window.scrollTo(0, 0);

    // reading progress bar & position memory
    const bar = main.querySelector('#readbar');
    const onScroll = function () {
      const art = main.querySelector('#lessonMain'); if (!art || !bar) { window.removeEventListener('scroll', onScroll); return; }
      const rect = art.getBoundingClientRect(); const total = art.offsetHeight - window.innerHeight;
      const p = total > 0 ? Math.min(100, Math.max(0, -rect.top / total * 100)) : 100;
      bar.style.width = p + '%';
    };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    if (observer) observer.disconnect();
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(function (ents) {
        ents.forEach(function (en) { if (en.isIntersecting) { const sid = en.target.getAttribute('data-st'); const r = S().read[lid] || { subs: {} }; r.pos = sid; S().read[lid] = r; SM.store.save(); main.querySelectorAll('[data-toc]').forEach(function (a) { a.classList.toggle('active', a.getAttribute('data-toc') === sid); }); } });
      }, { rootMargin: '-30% 0px -60% 0px' });
      main.querySelectorAll('.subtopic').forEach(function (s) { observer.observe(s); });
    }

    main.addEventListener('click', function (e) {
      const t = e.target.closest('[data-mark],[data-font],[data-line],[data-step],[data-note],[data-toc]');
      if (!t) return;
      if (t.hasAttribute('data-toc')) { e.preventDefault(); const el = main.querySelector('#st-' + t.getAttribute('data-toc')); if (el) el.scrollIntoView({ behavior: S().settings.reduceMotion ? 'auto' : 'smooth', block: 'start' }); else location.hash = t.getAttribute('href'); return; }
      if (t.hasAttribute('data-mark')) {
        const f = t.getAttribute('data-mark'), sid = t.getAttribute('data-st');
        const cur = ((S().read[lid] || {}).subs || {})[sid] || {};
        const val = !cur[f];
        SM.progress.markRead(lid, sid, f, val);
        if (f === 'understood' && val) SM.progress.markRead(lid, sid, 'read', true);
        lessonViewRefreshMarks(main, lid);
        return;
      }
      if (t.hasAttribute('data-font')) { S().settings.font = Math.max(80, Math.min(150, S().settings.font + Number(t.getAttribute('data-font')))); SM.store.save(); main.querySelector('.reader').style.setProperty('--fs', S().settings.font + '%'); return; }
      if (t.hasAttribute('data-line')) { S().settings.line = S().settings.line >= 1.9 ? 1.5 : Math.round((S().settings.line + 0.2) * 10) / 10; SM.store.save(); main.querySelector('.reader').style.setProperty('--lh', S().settings.line); return; }
      if (t.hasAttribute('data-step')) { const box = t.closest('[data-steps]'); const hidden = box.querySelectorAll('li[hidden]'); if (t.getAttribute('data-step') === 'all') hidden.forEach(function (x) { x.hidden = false; }); else if (hidden[0]) hidden[0].hidden = false; if (!box.querySelector('li[hidden]')) box.querySelector('.row').remove(); return; }
      if (t.hasAttribute('data-note')) { SM.notes.edit(null, { sid: subj.id, lid: lid, stid: t.getAttribute('data-note') || '' }); }
    });
  }
  function lessonViewRefreshMarks(main, lid) {
    const rd = (S().read[lid] && S().read[lid].subs) || {};
    main.querySelectorAll('[data-mark]').forEach(function (b) { const r = rd[b.getAttribute('data-st')] || {}; const f = b.getAttribute('data-mark'); b.classList.toggle('on', !!r[f]); b.setAttribute('aria-pressed', String(!!r[f])); if (f === 'read') b.innerHTML = I('check') + ' ' + (r.read ? 'Read' : 'Mark as Read'); if (f === 'difficult') b.classList.toggle('warnb', !!r[f]); });
    main.querySelectorAll('[data-toc]').forEach(function (a) { const r = rd[a.getAttribute('data-toc')] || {}; const tk = a.querySelector('.tick'); tk.className = 'tick' + (r.understood ? ' u' : r.read ? '' : ' o'); tk.textContent = r.understood ? '✔' : r.read ? '✓' : ''; });
  }

  // list of all lessons (Read & Review / Quick Review index)
  function readIndex(main, quick) {
    let h = '<div class="page-head"><h1>' + (quick ? I('zap') + ' Quick Review' : I('book') + ' Read and Review') + '</h1><p class="muted">' + (quick ? 'Concise summaries, essential definitions, formulas and high-priority points for each lesson.' : 'Comprehensive lesson reviewers built from your lecture files. Mark subtopics as read/understood to track progress.') + '</p></div>';
    SM.subjects.forEach(function (s) {
      h += '<section class="card subj-sec subj-' + s.color + '"><h2><span class="dot c-' + s.color + '"></span>' + esc(s.title) + ' <span class="muted small">' + esc(s.code) + '</span></h2><div class="lesson-grid">';
      s.lessons.forEach(function (l) {
        const m = SM.masteryOf('lesson', l.id); const rd = (S().read[l.id] && S().read[l.id].subs) || {};
        const nr = l.subs.filter(function (x) { return rd[x.id] && rd[x.id].read; }).length;
        h += '<a class="lesson-card" href="#/lesson/' + l.id + (quick ? '?mode=quick' : '') + '"><span class="ln">' + esc(l.n) + '</span><strong>' + esc(l.title) + '</strong><span class="muted small">' + l.subs.length + ' subtopics · ' + nr + ' read · ' + l.qCount + ' questions</span><span class="mini-bar"><i style="width:' + (l.subs.length ? 100 * nr / l.subs.length : 0) + '%"></i></span>' + SM.ui.levelBadge(m.level) + '</a>';
      });
      h += '</div></section>';
    });
    main.innerHTML = h;
  }

  SM.lessons = { view: lessonView, index: readIndex };
})();
