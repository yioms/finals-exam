/* Views: dashboard, subjects, subject dashboard, question bank, mistakes, bookmarks, notes, search, daily review. */
(function () {
  'use strict';
  const SM = window.SM;
  const S = function () { return SM.store.state; };
  const esc = function (s) { return SM.ui.esc(s); };
  const fmt = function (s) { return SM.ui.fmt(s); };
  const I = function (n) { return SM.ui.icon(n); };
  const V = SM.views = SM.views || {};

  // ---------- bookmarks module ----------
  SM.bookmarks = {
    toggle: function (key, data) {
      const b = S().bookmarks;
      if (b[key]) { delete b[key]; SM.ui.toast('Bookmark removed', 'info', 1500); }
      else { b[key] = Object.assign({ ts: Date.now() }, data); SM.ui.toast('Bookmarked', 'success', 1500); }
      SM.store.save();
      return !!b[key];
    }
  };

  // ---------- notes module ----------
  SM.notes = {
    edit: function (id, ctx) {
      const st = S();
      const n = id ? st.notes.find(function (x) { return x.id === id; }) : null;
      ctx = ctx || {};
      const sid = n ? n.sid : ctx.sid || '', lid = n ? n.lid : ctx.lid || '', stid = n ? n.stid : ctx.stid || '';
      const opts = '<option value="">— none —</option>' + SM.subjects.map(function (s) { return '<optgroup label="' + esc(s.title) + '">' + s.lessons.map(function (l) { return '<option value="' + l.id + '"' + (l.id === lid ? ' selected' : '') + '>' + esc(l.n + ' — ' + l.title) + '</option>'; }).join('') + '</optgroup>'; }).join('');
      const subOpts = function (l) { const les = SM.lessonMap[l]; return '<option value="">— whole lesson —</option>' + (les ? les.subs.map(function (x) { return '<option value="' + x.id + '"' + (x.id === stid ? ' selected' : '') + '>' + esc(x.title) + '</option>'; }).join('') : ''); };
      const ov = SM.ui.modal({
        title: n ? 'Edit note' : 'Create note',
        body: '<label class="field"><span>Title</span><input class="inp" id="nt" value="' + esc(n ? n.title : (stid && SM.subMap[stid] ? SM.subMap[stid].title : lid && SM.lessonMap[lid] ? SM.lessonMap[lid].title : '')) + '" maxlength="140"></label><label class="field"><span>Related lesson</span><select class="inp" id="nl">' + opts + '</select></label><label class="field"><span>Related subtopic</span><select class="inp" id="ns">' + subOpts(lid) + '</select></label><label class="field"><span>Note</span><textarea class="inp" id="nb" rows="8" placeholder="Write your note… (**bold** and `code` supported)">' + esc(n ? n.body : '') + '</textarea></label>',
        actions: [{ label: 'Cancel', value: 'cancel' }, { label: 'Save note', cls: 'primary', value: 'save' }],
        onClose: function (v) {
          if (v !== 'save') return;
          const title = val('nt').trim() || 'Untitled note', body = val('nb'), l = val('nl'), s2 = val('ns');
          const now = Date.now();
          if (n) { n.title = title; n.body = body; n.lid = l; n.stid = s2; n.sid = l ? SM.lessonMap[l].subjectId : ''; n.updated = now; }
          else st.notes.unshift({ id: SM.uid(), title: title, body: body, lid: l, stid: s2, sid: l ? SM.lessonMap[l].subjectId : '', created: now, updated: now });
          SM.store.saveNow(); SM.ui.toast('Note saved', 'success');
          if (location.hash.indexOf('#/notes') === 0 || location.hash.indexOf('#/lesson') === 0) SM.router();
        }
      });
      let cache = {};
      const val = function (id) { return cache[id] !== undefined ? cache[id] : ''; };
      const sync = function () { ['nt', 'nb', 'nl', 'ns'].forEach(function (k) { const e = ov.querySelector('#' + k); if (e) cache[k] = e.value; }); };
      ov.addEventListener('input', sync); ov.addEventListener('change', function (e) { if (e.target.id === 'nl') ov.querySelector('#ns').innerHTML = subOpts(e.target.value); sync(); });
      sync();
    }
  };

  // ---------- dashboard ----------
  V.dashboard = function (el) {
    const st = S();
    const o = SM.overall();
    const totalLessons = SM.subjects.reduce(function (t, s) { return t + s.lessons.length; }, 0);
    const totalSubs = SM.subjects.reduce(function (t, s) { return t + s.subCount; }, 0);
    const recent = st.recent.map(function (id) { return SM.lessonMap[id]; }).filter(Boolean);
    const cont = st.session ? { href: '#/quiz', label: 'Resume ' + (st.session.mode === 'exam' ? 'examination' : 'quiz') } : recent[0] ? { href: '#/lesson/' + recent[0].id, label: 'Continue: ' + recent[0].title } : { href: '#/lesson/' + SM.subjects[0].lessons[0].id, label: 'Start with ' + SM.subjects[0].lessons[0].title };
    const subjM = SM.subjects.map(function (s) { return { s: s, m: SM.masteryOf('subject', s.id), q: SM.statOf(SM.questions.filter(function (q) { return q.subjectId === s.id; })) }; });
    const ranked = subjM.filter(function (x) { return x.q.n >= 5; }).sort(function (a, b) { return a.q.acc - b.q.acc; });
    let h = '<div class="dash-hero card"><div><h1>Welcome to StudyMaster</h1><p class="muted">Your interactive examination reviewer for ' + SM.subjects.map(function (s) { return esc(s.short); }).join(', ') + '.</p><div class="row wrap"><a class="btn primary lg" href="' + cont.href + '">' + I('play') + ' ' + esc(cont.label) + '</a><a class="btn" href="#/daily">' + I('repeat') + ' Daily review</a><a class="btn" href="#/exam">' + I('clock') + ' Mock exam</a></div></div><div class="hero-ring">' + SM.ui.ring(o.progress, 120, 'Overall study progress ' + o.progress + '%') + '<span class="muted small">Overall progress</span></div></div>';
    const stat = function (label, val, sub, icon) { return '<div class="stat card"><span class="st-i">' + I(icon) + '</span><span class="st-v">' + val + '</span><span class="st-l">' + label + '</span>' + (sub ? '<span class="st-s">' + sub + '</span>' : '') + '</div>'; };
    h += '<div class="stats">' + stat('Subjects', SM.subjects.length, totalLessons + ' lessons · ' + totalSubs + ' subtopics', 'layers') + stat('Questions available', SM.questions.length.toLocaleString(), SM.cards.length.toLocaleString() + ' flashcards', 'database') + stat('Questions answered', o.q.n, o.q.attempted + ' distinct', 'checksq') + stat('Correct / Incorrect', '<span class="ok-text">' + o.q.c + '</span> / <span class="bad-text">' + (o.q.n - o.q.c) + '</span>', o.q.acc === null ? 'no answers yet' : Math.round(o.q.acc * 100) + '% accuracy', 'target') + stat('Average exam score', o.avg === null ? '—' : Math.round(o.avg) + '%', o.attempts + ' quiz/exam attempts', 'chart') + stat('Study time', SM.ui.fmtTime(o.time), 'active time only', 'clock') + stat('Study streak', o.streak + ' day' + (o.streak === 1 ? '' : 's'), 'consecutive active days', 'zap') + stat('Lessons mastered', o.mastered + ' / ' + totalLessons, '', 'star') + '</div>';
    // subject cards
    h += '<h2 class="sec-h">Subjects</h2><div class="subj-cards">' + subjM.map(function (x) {
      const s = x.s; const rdSubs = s.lessons.reduce(function (t, l) { const rd = (st.read[l.id] && st.read[l.id].subs) || {}; return t + l.subs.filter(function (z) { return rd[z.id] && rd[z.id].read; }).length; }, 0);
      const comp = Math.round(100 * (0.5 * x.q.coverage + 0.5 * (s.subCount ? rdSubs / s.subCount : 0)));
      return '<article class="subj-card card subj-' + s.color + '"><div class="sc-h"><span class="sc-ico c-' + s.color + '">' + I(SM.ui.subjIcon[s.icon]) + '</span><div><h3>' + esc(s.title) + '</h3><span class="muted small">' + esc(s.code) + ' · ' + esc(s.folder) + '</span></div></div><dl class="kv sm"><div><dt>Lessons</dt><dd>' + s.lessons.length + '</dd></div><div><dt>Questions</dt><dd>' + s.qCount + '</dd></div><div><dt>Flashcards</dt><dd>' + s.cardCount + '</dd></div><div><dt>Average score</dt><dd>' + (x.q.acc === null ? '—' : Math.round(x.q.acc * 100) + '%') + '</dd></div></dl><div class="sc-prog"><span>Completion ' + comp + '%</span><span class="mini-bar"><i style="width:' + comp + '%"></i></span></div><div class="row">' + SM.ui.levelBadge(x.m.level) + '<span class="muted small">Mastery ' + x.m.score + '%</span></div><div class="row wrap"><a class="btn sm primary" href="#/subject/' + s.id + '">Continue Reviewing</a><a class="btn sm" href="#/practice?scope=subject:' + s.id + '">Start Quiz</a></div></article>';
    }).join('') + '</div>';
    // recommendations & daily
    const recs = SM.recommendations();
    h += '<div class="grid2"><section class="card"><h2>' + I('target') + ' Recommended next steps</h2>' + (recs.length ? '<ul class="recs">' + recs.map(function (r) { return '<li><span class="r-i">' + I(r.icon === 'x-circle' ? 'xcircle' : r.icon) + '</span><div><strong>' + esc(r.title) + '</strong><p class="muted small">' + esc(r.text) + '</p><div class="row"><a class="btn xs primary" href="' + r.route + '">' + esc(r.cta) + '</a>' + (r.route2 ? '<a class="btn xs" href="' + r.route2 + '">' + esc(r.cta2) + '</a>' : '') + '</div></div></li>'; }).join('') + '</ul>' : '<p class="muted">You are all caught up. Read a new lesson or take a mixed-subject challenge.</p>') + (st.settings.adaptive ? '' : '<p class="small muted">Adaptive recommendations are off (Settings).</p>') + '</section>';
    h += '<section class="card"><h2>' + I('book') + ' Recently studied</h2>' + (recent.length ? '<ul class="plain">' + recent.slice(0, 6).map(function (l) { const s = SM.subjectMap[l.subjectId]; return '<li><a href="#/lesson/' + l.id + '"><span class="dot c-' + s.color + '"></span>' + esc(l.title) + '</a> <span class="muted small">' + esc(s.short) + '</span></li>'; }).join('') + '</ul>' : '<p class="muted">No lessons opened yet. Start reading from <a href="#/read">Read and Review</a>.</p>');
    // strongest / weakest
    h += '<h3>Strongest & weakest subjects</h3>' + (ranked.length ? '<p><span class="ok-text">' + I('check') + ' Strongest:</span> ' + esc(ranked[ranked.length - 1].s.title) + ' (' + Math.round(ranked[ranked.length - 1].q.acc * 100) + '%)<br><span class="bad-text">' + I('alert') + ' Weakest:</span> ' + esc(ranked[0].s.title) + ' (' + Math.round(ranked[0].q.acc * 100) + '%)</p>' : '<p class="muted small">Answer at least 5 questions in a subject to see this.</p>');
    // upcoming
    const ex = (st.planner.exams || []).filter(function (e) { return e.date >= SM.today(); }).sort(function (a, b) { return a.date < b.date ? -1 : 1; });
    const tasks = (st.planner.tasks || []).filter(function (t) { return !t.done && t.date >= SM.today(); }).sort(function (a, b) { return a.date < b.date ? -1 : 1; }).slice(0, 4);
    h += '<h3>Upcoming</h3>' + (ex.length || tasks.length ? '<ul class="plain">' + ex.map(function (e) { const d = Math.round((new Date(e.date) - new Date(SM.today())) / 86400000); return '<li>' + I('calendar') + ' <strong>' + esc(e.title || SM.subjectMap[e.sid].title + ' exam') + '</strong> — ' + esc(e.date) + ' (' + (d === 0 ? 'today' : 'in ' + d + ' day' + (d > 1 ? 's' : '')) + ')</li>'; }).join('') + tasks.map(function (t) { return '<li>' + I('checksq') + ' ' + esc(t.title) + ' — ' + esc(t.date) + '</li>'; }).join('') + '</ul>' : '<p class="muted small">No exams or study sessions scheduled. <a href="#/planner">Open the study planner</a>.</p>') + '</section></div>';
    el.innerHTML = h;
  };

  // ---------- subjects ----------
  V.subjects = function (el) {
    let h = '<div class="page-head"><h1>' + I('layers') + ' All Subjects</h1><p class="muted">Subject titles were verified from the lecture files in each folder.</p></div><div class="subj-cards">';
    SM.subjects.forEach(function (s) {
      const m = SM.masteryOf('subject', s.id);
      h += '<a class="subj-card card subj-' + s.color + ' linkcard" href="#/subject/' + s.id + '"><div class="sc-h"><span class="sc-ico c-' + s.color + '">' + I(SM.ui.subjIcon[s.icon]) + '</span><div><h3>' + esc(s.title) + '</h3><span class="muted small">' + esc(s.code) + ' · folder "' + esc(s.folder) + '"</span></div></div><p class="small">' + esc(s.description) + '</p><div class="row wrap"><span class="chip">' + s.lessons.length + ' lessons</span><span class="chip">' + s.subCount + ' subtopics</span><span class="chip">' + s.qCount + ' questions</span><span class="chip">' + s.cardCount + ' cards</span>' + SM.ui.levelBadge(m.level) + '</div></a>';
    });
    el.innerHTML = h + '</div>';
  };

  V.subject = function (el, sid, params) {
    const s = SM.subjectMap[sid];
    if (!s) { el.innerHTML = '<div class="empty card"><h2>Subject not found</h2></div>'; return; }
    const st = S();
    const tab = params.tab || 'lessons';
    const m = SM.masteryOf('subject', sid);
    const qs = SM.questions.filter(function (q) { return q.subjectId === sid; });
    const stat = SM.statOf(qs);
    let h = '<header class="card subj-head subj-' + s.color + '"><div class="sc-h"><span class="sc-ico lg c-' + s.color + '">' + I(SM.ui.subjIcon[s.icon]) + '</span><div><h1>' + esc(s.title) + '</h1><p class="muted">' + esc(s.code) + ' · ' + esc(s.description) + '</p></div><span class="spacer"></span>' + SM.ui.ring(m.score, 84, 'Mastery ' + m.score + '%') + '</div>';
    h += '<div class="row wrap"><span class="chip">' + s.lessons.length + ' lessons</span><span class="chip">' + s.subCount + ' subtopics</span><span class="chip">' + s.qCount + ' questions</span><span class="chip">' + s.cardCount + ' flashcards</span>' + SM.ui.levelBadge(m.level) + '<span class="chip">' + stat.attempted + ' distinct questions attempted</span><span class="chip">Accuracy ' + (stat.acc === null ? '—' : Math.round(stat.acc * 100) + '%') + '</span></div>';
    h += '<div class="row wrap"><a class="btn primary" href="#/lesson/' + s.lessons[0].id + '">' + I('book') + ' Comprehensive Review</a><a class="btn" href="#/lesson/' + s.lessons[0].id + '?mode=quick">' + I('zap') + ' Quick Review</a><a class="btn" href="#/practice?scope=subject:' + sid + '">' + I('checksq') + ' Practice Quiz</a><a class="btn" href="#/exam?scope=subject:' + sid + '">' + I('clock') + ' Mock Exam</a><a class="btn" href="#/flashcards?scope=subject:' + sid + '">' + I('cards') + ' Flashcards</a><a class="btn" href="#/practice?scope=subject:' + sid + '&preset=mistakes">' + I('xcircle') + ' Wrong answers</a>' + (sid === 'dm' || sid === 'im' ? '<a class="btn" href="#/tools?t=' + (sid === 'dm' ? 'truth' : 'sql') + '">' + I('tool') + ' Learning tools</a>' : '') + '<button class="btn ghost' + (st.bookmarks['subject:' + sid] ? ' on' : '') + '" data-bm="subject:' + sid + '" data-bmt="Subject" data-bmtitle="' + esc(s.title) + '">' + I('bookmark') + '</button></div></header>';
    const tabs = [['lessons', 'Lessons'], ['terms', 'Important terms'], ['formulas', sid === 'oop' || sid === 'im' ? 'Syntax & code' : 'Formulas'], ['progress', 'Progress'], ['sources', 'Source references']];
    h += '<div class="seg tabs" role="tablist">' + tabs.map(function (t) { return '<a role="tab" class="seg-b' + (tab === t[0] ? ' on' : '') + '" aria-selected="' + (tab === t[0]) + '" href="#/subject/' + sid + '?tab=' + t[0] + '">' + t[1] + '</a>'; }).join('') + '</div>';
    if (tab === 'lessons') {
      h += '<div class="lesson-list">' + s.lessons.map(function (l) {
        const lm = SM.masteryOf('lesson', l.id); const rd = (st.read[l.id] && st.read[l.id].subs) || {};
        return '<section class="card lesson-row"><div class="lr-h"><div><span class="ln">' + esc(l.n) + '</span><h2><a href="#/lesson/' + l.id + '">' + esc(l.title) + '</a></h2><p class="muted small">' + esc(SM.ui.refText(sid, l.ref)) + '</p></div><span class="spacer"></span>' + SM.ui.levelBadge(lm.level) + '<span class="muted small">' + lm.score + '%</span></div><details><summary>' + l.subs.length + ' subtopics · ' + l.qCount + ' questions · ' + l.cardCount + ' flashcards</summary><ul class="sub-list">' + l.subs.map(function (x) { const r = rd[x.id] || {}; const sm = SM.masteryOf('sub', x.id); return '<li><a href="#/lesson/' + l.id + '?s=' + x.id + '">' + (r.read ? '✓ ' : '') + esc(x.title) + '</a><span class="muted small">' + x.qCount + ' q · ' + SM.LEVELS[sm.level] + (sm.q.attempted ? ' · ' + sm.q.attempted + '/' + sm.q.total + ' tried' : '') + '</span><a class="btn xs ghost" href="#/practice?scope=sub:' + x.id + '">Quiz</a></li>'; }).join('') + '</ul></details><div class="row wrap"><a class="btn sm primary" href="#/lesson/' + l.id + '">Read lesson</a><a class="btn sm" href="#/lesson/' + l.id + '?mode=quick">Quick review</a><a class="btn sm" href="#/practice?scope=lesson:' + l.id + '">Lesson quiz</a><a class="btn sm" href="#/flashcards?scope=lesson:' + l.id + '">Flashcards</a></div></section>';
      }).join('') + '</div>';
    } else if (tab === 'terms') {
      h += '<section class="card"><input class="inp" type="search" id="termf" placeholder="Filter terms…" aria-label="Filter terms"><dl class="deflist" id="terms">';
      s.lessons.forEach(function (l) { l.subs.forEach(function (x) { x.blocks.forEach(function (b) { if (b.t === 'def') h += '<div data-t="' + esc(SM.norm(b.term + ' ' + b.def)) + '"><dt><a href="#/lesson/' + l.id + '?s=' + x.id + '">' + esc(b.term) + '</a> <span class="muted small">' + esc(l.n) + '</span></dt><dd>' + fmt(b.def) + (b.simple ? '<div class="simple"><span class="lbl">Simplified</span> ' + fmt(b.simple) + '</div>' : '') + '</dd></div>'; }); }); });
      h += '</dl></section>';
    } else if (tab === 'formulas') {
      h += '<section class="card">';
      let anyF = false;
      s.lessons.forEach(function (l) { const items = []; l.subs.forEach(function (x) { x.blocks.forEach(function (b) { if (b.t === 'formula' || (b.t === 'code' && (sid === 'oop' || sid === 'im'))) items.push({ b: b, x: x }); }); }); if (items.length) { anyF = true; h += '<h2>' + esc(l.n + ' — ' + l.title) + '</h2>' + items.map(function (it) { return SM.renderBlock(it.b, { les: l, st: it.x }); }).join(''); } });
      if (!anyF) h += '<p class="muted">The lectures for this subject contain no formulas or code. See <a href="#/subject/' + sid + '?tab=terms">Important terms</a> instead.</p>';
      h += '</section>';
    } else if (tab === 'progress') {
      h += '<section class="card"><h2>Mastery by subtopic</h2><div class="table-scroll"><table class="data"><thead><tr><th>Lesson / subtopic</th><th>Mastery</th><th>Questions tried</th><th>Accuracy</th><th>Cards known</th><th>Read</th></tr></thead><tbody>';
      s.lessons.forEach(function (l) { l.subs.forEach(function (x) { const sm = SM.masteryOf('sub', x.id); h += '<tr><td><a href="#/lesson/' + l.id + '?s=' + x.id + '">' + esc(x.title) + '</a><div class="muted small">' + esc(l.title) + '</div></td><td>' + SM.ui.levelBadge(sm.level) + ' ' + sm.score + '%</td><td>' + sm.q.attempted + ' / ' + sm.q.total + '</td><td>' + (sm.q.acc === null ? '—' : Math.round(sm.q.acc * 100) + '%') + '</td><td>' + sm.c.known + ' / ' + sm.c.total + '</td><td>' + (sm.r.read ? '✓' : '—') + '</td></tr>'; }); });
      h += '</tbody></table></div></section>';
    } else if (tab === 'sources') {
      h += '<section class="card"><h2>Source files (folder "' + esc(s.folder) + '")</h2><div class="table-scroll"><table class="data"><thead><tr><th>Key</th><th>File</th><th>' + 'Pages/slides' + '</th><th>Used by lessons</th></tr></thead><tbody>' + Object.keys(s.files).map(function (k) { const f = s.files[k]; const used = s.lessons.filter(function (l) { return l.ref.f === k || l.subs.some(function (x) { return x.ref.f === k; }); }).map(function (l) { return l.title; }); return '<tr><td>' + k + '</td><td>' + esc(f.name) + '</td><td>' + f.pages + ' ' + (f.kind === 'slide' ? 'slides' : 'pages') + '</td><td>' + esc(used.join('; ')) + '</td></tr>'; }).join('') + '</tbody></table></div><p class="small muted">See documentation/SOURCE_INVENTORY.md and COVERAGE_REPORT.md for page-level details and unreadable/omitted content.</p></section>';
    }
    el.innerHTML = h;
    const tf = el.querySelector('#termf');
    if (tf) tf.addEventListener('input', function () { const v = SM.norm(tf.value); el.querySelectorAll('#terms > div').forEach(function (d) { d.hidden = v && d.getAttribute('data-t').indexOf(v) < 0; }); });
  };

  // ---------- question bank ----------
  V.bank = function (el, params) {
    const st = S();
    const f = { scope: params.scope || '', type: params.type || '', d: params.d || '', status: params.st || '', text: params.text || '', src: params.src || '' };
    const page = Number(params.p || 1);
    let list = SM.questions.filter(SM.scopeFilter(f.scope)).filter(function (q) {
      if (f.type && q.type !== f.type) return false;
      if (f.d && String(q.d) !== f.d) return false;
      if (f.src && q.src !== f.src) return false;
      const s = st.qstats[q.id];
      if (f.status === 'new' && s) return false; if (f.status === 'ok' && !(s && s.lastOk)) return false; if (f.status === 'bad' && !(s && !s.lastOk)) return false; if (f.status === 'bm' && !st.bookmarks['q:' + q.id]) return false;
      if (f.text && SM.norm(q.q + ' ' + (q.choices || []).join(' ')).indexOf(SM.norm(f.text)) < 0) return false;
      return true;
    });
    if (params.q) list = list.filter(function (q) { return q.id === params.q; });
    const per = 15, pages = Math.max(1, Math.ceil(list.length / per));
    const qs = function (o) { const m = Object.assign({}, { scope: f.scope, type: f.type, d: f.d, st: f.status, text: f.text, src: f.src }, o); return '#/bank?' + Object.keys(m).filter(function (k) { return m[k]; }).map(function (k) { return k + '=' + encodeURIComponent(m[k]); }).join('&'); };
    let h = '<div class="page-head"><h1>' + I('database') + ' Question Bank</h1><p class="muted">' + SM.questions.length.toLocaleString() + ' questions in total. Browse, preview answers, bookmark, or start a quiz from the current filter.</p></div>';
    if (SM.examActive) { el.innerHTML = h + '<div class="card empty">' + I('clock') + '<h2>Hidden during Exam Mode</h2><p>The question bank shows answers, so it is unavailable while an examination is in progress.</p><a class="btn primary" href="#/quiz">Return to exam</a></div>'; return; }
    h += '<form class="card filters" id="bankf"><label>Scope<select class="inp" name="scope"><option value="">All subjects</option>' + SM.subjects.map(function (s) { return '<option value="subject:' + s.id + '"' + (f.scope === 'subject:' + s.id ? ' selected' : '') + '>' + esc(s.title) + '</option>' + s.lessons.map(function (l) { return '<option value="lesson:' + l.id + '"' + (f.scope === 'lesson:' + l.id ? ' selected' : '') + '>&nbsp;&nbsp;' + esc(l.n + ' — ' + l.title) + '</option>'; }).join(''); }).join('') + '</select></label><label>Type<select class="inp" name="type"><option value="">All types</option>' + Object.keys(SM.TYPE_LABELS).map(function (t) { return '<option value="' + t + '"' + (f.type === t ? ' selected' : '') + '>' + SM.TYPE_LABELS[t] + '</option>'; }).join('') + '</select></label><label>Difficulty<select class="inp" name="d"><option value="">Any</option>' + [1, 2, 3].map(function (d) { return '<option value="' + d + '"' + (f.d === String(d) ? ' selected' : '') + '>' + SM.DIFF_LABELS[d] + '</option>'; }).join('') + '</select></label><label>Status<select class="inp" name="st">' + [['', 'Any'], ['new', 'Never answered'], ['ok', 'Last answer correct'], ['bad', 'Last answer wrong'], ['bm', 'Bookmarked']].map(function (o) { return '<option value="' + o[0] + '"' + (f.status === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></label><label>Origin<select class="inp" name="src"><option value="">Any</option>' + Object.keys(SM.SRC_LABELS).map(function (k) { return '<option value="' + k + '"' + (f.src === k ? ' selected' : '') + '>' + SM.SRC_LABELS[k] + '</option>'; }).join('') + '</select></label><label class="grow">Search<input class="inp" type="search" name="text" value="' + esc(f.text) + '" placeholder="Words in the question…"></label></form>';
    h += '<div class="row wrap"><strong>' + list.length + '</strong> matching questions<span class="spacer"></span><a class="btn sm primary" href="#/practice?scope=' + encodeURIComponent(f.scope) + (f.type ? '&type=' + f.type : '') + '">' + I('play') + ' Practice these</a><a class="btn sm" href="#/print?what=bank&scope=' + encodeURIComponent(f.scope) + '">' + I('printer') + ' Print</a></div>';
    list.slice((page - 1) * per, page * per).forEach(function (q, k) {
      const s = st.qstats[q.id];
      h += '<article class="card bank-q"><div class="bq-h"><span class="muted small">#' + ((page - 1) * per + k + 1) + '</span>' + (s ? '<span class="chip ' + (s.lastOk ? 'okc' : 'badc') + '">' + (s.lastOk ? 'Last: correct' : 'Last: wrong') + ' · ' + s.c + '/' + s.n + '</span>' : '<span class="chip ghost">New</span>') + '<span class="spacer"></span><button class="btn xs ghost' + (st.bookmarks['q:' + q.id] ? ' on' : '') + '" data-bm="q:' + q.id + '" data-bmt="Question" data-bmtitle="' + esc(q.q.slice(0, 120)) + '" data-route="#/bank?q=' + q.id + '" data-sid="' + q.subjectId + '">' + I('bookmark') + '</button></div><div class="bq-body" data-qid="' + q.id + '"></div><details class="bq-ans"><summary>Show answer & explanation</summary>' + SM.qr.feedback(q, null, { ok: true, score: 1 }, { always: true, allWhy: true, openSteps: true }).replace('fb-status ok', 'fb-status info').replace('Correct</div>', 'Answer</div>') + '</details></article>';
    });
    if (pages > 1) { h += '<nav class="pager" aria-label="Pages">'; const from = Math.max(1, page - 4), to = Math.min(pages, from + 9); if (page > 1) h += '<a class="btn xs ghost" href="' + qs({ p: page - 1 }) + '">‹ Prev</a>'; for (let p = from; p <= to; p++) h += '<a class="btn xs' + (p === page ? ' primary' : ' ghost') + '" href="' + qs({ p: p }) + '">' + p + '</a>'; if (page < pages) h += '<a class="btn xs ghost" href="' + qs({ p: page + 1 }) + '">Next ›</a>'; h += '<span class="muted small">Page ' + page + ' of ' + pages + '</span></nav>'; }
    el.innerHTML = h;
    el.querySelectorAll('.bq-body').forEach(function (b) { SM.qr.mount(b, SM.qMap[b.getAttribute('data-qid')], { locked: true }); });
    const form = el.querySelector('#bankf');
    let t = null;
    form.addEventListener('input', function (e) { clearTimeout(t); t = setTimeout(go, e.target.name === 'text' ? 400 : 0); });
    form.addEventListener('submit', function (e) { e.preventDefault(); go(); });
    function go() { const fd = new FormData(form); location.hash = qs({ scope: fd.get('scope'), type: fd.get('type'), d: fd.get('d'), st: fd.get('st'), text: fd.get('text'), src: fd.get('src'), p: '' }); }
  };

  // ---------- mistakes ----------
  V.mistakes = function (el, params) {
    const st = S();
    const f = { sid: params.sid || '', lid: params.lid || '', type: params.type || '', d: params.d || '', status: params.status || 'open', attempt: params.attempt || '', days: params.days || '' };
    let keys = Object.keys(st.mistakes).filter(function (k) { return k.indexOf('card:') !== 0; });
    let items = keys.map(function (k) { return { q: SM.qMap[k], m: st.mistakes[k] }; }).filter(function (x) { return x.q; });
    const cardMist = Object.keys(st.mistakes).filter(function (k) { return k.indexOf('card:') === 0 && !st.mistakes[k].resolved; }).length;
    items = items.filter(function (x) {
      if (f.sid && x.q.subjectId !== f.sid) return false; if (f.lid && x.q.lessonId !== f.lid) return false; if (f.type && x.q.type !== f.type) return false; if (f.d && String(x.q.d) !== f.d) return false;
      if (f.status === 'open' && x.m.resolved) return false; if (f.status === 'resolved' && !x.m.resolved) return false;
      if (f.attempt && !x.m.history.some(function (h) { return h.attemptId === f.attempt; })) return false;
      if (f.days && x.m.last < Date.now() - Number(f.days) * 86400000) return false;
      return true;
    }).sort(function (a, b) { return b.m.last - a.m.last; });
    const page = Number(params.p || 1), per = 15, pages = Math.max(1, Math.ceil(items.length / per));
    let h = '<div class="page-head"><h1>' + I('xcircle') + ' Review Mistakes</h1><p class="muted">Every incorrect answer is recorded here. Answering a question correctly later marks it <em>resolved</em>, but its history is kept.' + (cardMist ? ' You also have ' + cardMist + ' flashcard(s) marked as not known — <a href="#/flashcards?m=learning">review them</a>.' : '') + '</p></div>';
    if (SM.examActive) { el.innerHTML = h + '<div class="card empty"><h2>Hidden during Exam Mode</h2><a class="btn primary" href="#/quiz">Return to exam</a></div>'; return; }
    h += '<form class="card filters" id="mf"><label>Subject<select class="inp" name="sid"><option value="">All</option>' + SM.subjects.map(function (s) { return '<option value="' + s.id + '"' + (f.sid === s.id ? ' selected' : '') + '>' + esc(s.title) + '</option>'; }).join('') + '</select></label><label>Lesson<select class="inp" name="lid"><option value="">All</option>' + SM.subjects.filter(function (s) { return !f.sid || s.id === f.sid; }).map(function (s) { return s.lessons.map(function (l) { return '<option value="' + l.id + '"' + (f.lid === l.id ? ' selected' : '') + '>' + esc(l.title) + '</option>'; }).join(''); }).join('') + '</select></label><label>Type<select class="inp" name="type"><option value="">All</option>' + Object.keys(SM.TYPE_LABELS).map(function (t) { return '<option value="' + t + '"' + (f.type === t ? ' selected' : '') + '>' + SM.TYPE_LABELS[t] + '</option>'; }).join('') + '</select></label><label>Difficulty<select class="inp" name="d"><option value="">Any</option>' + [1, 2, 3].map(function (d) { return '<option value="' + d + '"' + (f.d === String(d) ? ' selected' : '') + '>' + SM.DIFF_LABELS[d] + '</option>'; }).join('') + '</select></label><label>Status<select class="inp" name="status">' + [['open', 'Unresolved'], ['resolved', 'Resolved'], ['all', 'All']].map(function (o) { return '<option value="' + o[0] + '"' + (f.status === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></label><label>Date<select class="inp" name="days"><option value="">Any time</option><option value="1"' + (f.days === '1' ? ' selected' : '') + '>Last 24 hours</option><option value="7"' + (f.days === '7' ? ' selected' : '') + '>Last 7 days</option><option value="30"' + (f.days === '30' ? ' selected' : '') + '>Last 30 days</option></select></label>' + (f.attempt ? '<input type="hidden" name="attempt" value="' + esc(f.attempt) + '"><span class="chip">From one attempt <a href="#/mistakes">✕</a></span>' : '') + '</form>';
    h += '<div class="row wrap"><strong>' + items.length + '</strong> mistake' + (items.length === 1 ? '' : 's') + '<span class="spacer"></span>' + (items.length ? '<button class="btn sm primary" id="mquiz">' + I('play') + ' Quiz on these mistakes</button><a class="btn sm" href="#/print?what=mistakes">' + I('printer') + ' Print</a>' : '') + '</div>';
    if (!items.length) h += '<div class="empty card">' + I('check') + '<h2>No mistakes here</h2><p>' + (Object.keys(st.mistakes).length ? 'Try another filter.' : 'Incorrect answers from quizzes, exams and exercises will appear here.') + '</p></div>';
    items.slice((page - 1) * per, page * per).forEach(function (x) {
      const q = x.q, m = x.m; const les = SM.lessonMap[q.lessonId]; const stt = SM.subMap[q.s];
      const last = m.history[m.history.length - 1] || {};
      const ex = stt.blocks.filter(function (b) { return b.t === 'def' || b.t === 'p'; })[0];
      h += '<article class="card mist ' + (m.resolved ? 'resolved' : '') + '"><div class="mist-h">' + (m.resolved ? '<span class="tagc">' + I('check') + ' Resolved</span>' : '<span class="tagw">' + I('x') + ' Unresolved</span>') + '<span class="chip subj-' + SM.subjectMap[q.subjectId].color + '">' + esc(SM.subjectMap[q.subjectId].short) + '</span><span class="chip">' + esc(les.title) + '</span><span class="chip ghost">' + esc(stt.title) + '</span><span class="chip type">' + SM.TYPE_LABELS[q.type] + '</span><span class="chip diff d' + q.d + '">' + SM.DIFF_LABELS[q.d] + '</span></div>';
      h += '<p class="q-text">' + fmt(q.q) + '</p>' + (q.code ? SM.ui.codeBlock(q.code, q.codeLang, {}) : '');
      h += '<dl class="kv mist-kv"><div><dt>Your last answer</dt><dd class="bad-text">' + fmt(last.resp || '—') + '</dd></div><div><dt>Correct answer</dt><dd class="ok-text">' + fmt(SM.qr.correctText(q)) + '</dd></div><div><dt>Incorrect attempts</dt><dd>' + m.count + '</dd></div><div><dt>Last missed</dt><dd>' + SM.ui.fmtDate(m.last) + '</dd></div></dl>';
      h += '<p><strong>Explanation:</strong> ' + fmt(q.why) + '</p>' + (q.fix ? '<p><strong>Corrected statement:</strong> ' + fmt(q.fix) + '</p>' : '');
      h += '<p class="small"><strong>Why your answer was wrong:</strong> ' + fmt(mistakeReason(q, last.resp)) + '</p>';
      if (ex) h += '<details><summary>Relevant lesson excerpt</summary><div class="excerpt">' + (ex.t === 'def' ? '<strong>' + esc(ex.term) + ':</strong> ' + fmt(ex.def) : fmt(ex.x)) + '</div></details>';
      h += '<details><summary>Attempt history (' + m.history.length + ')</summary><ul class="small">' + m.history.slice().reverse().map(function (hh) { return '<li>' + SM.ui.fmtDate(hh.ts) + ' — ' + esc(hh.resp) + (hh.attemptId ? ' <a href="#/results/' + hh.attemptId + '">view attempt</a>' : '') + '</li>'; }).join('') + '</ul></details>';
      h += '<p class="src-ref">' + I('book') + ' ' + esc(SM.ui.refText(q.subjectId, q.ref)) + '</p><div class="row wrap"><button class="btn xs primary" data-retry="' + q.id + '">' + I('repeat') + ' Retry Question</button><a class="btn xs" href="#/lesson/' + q.lessonId + '?s=' + q.s + '">' + I('book') + ' Review Related Lesson</a><button class="btn xs ghost' + (st.bookmarks['q:' + q.id] ? ' on' : '') + '" data-bm="q:' + q.id + '" data-bmt="Incorrect answer" data-bmtitle="' + esc(q.q.slice(0, 120)) + '" data-route="#/bank?q=' + q.id + '" data-sid="' + q.subjectId + '">' + I('bookmark') + ' Bookmark</button></div></article>';
    });
    if (pages > 1) h += '<nav class="pager">' + Array.from({ length: pages }, function (_, i) { return '<a class="btn xs ' + (i + 1 === page ? 'primary' : 'ghost') + '" href="#/mistakes?' + Object.keys(f).filter(function (k) { return f[k]; }).map(function (k) { return k + '=' + encodeURIComponent(f[k]); }).concat(['p=' + (i + 1)]).join('&') + '">' + (i + 1) + '</a>'; }).join('') + '</nav>';
    el.innerHTML = h;
    el.querySelector('#mf').addEventListener('change', function () { const fd = new FormData(el.querySelector('#mf')); const q = []; fd.forEach(function (v, k) { if (v) q.push(k + '=' + encodeURIComponent(v)); }); location.hash = '#/mistakes?' + q.join('&'); });
    const mq = el.querySelector('#mquiz'); if (mq) mq.addEventListener('click', function () { SM.quiz.start({ source: 'attempt', qids: items.map(function (x) { return x.q.id; }), count: 'all', mode: 'practice', title: 'Wrong answers only', types: [], diff: [] }); });
    el.addEventListener('click', function (e) { const b = e.target.closest('[data-retry]'); if (b) SM.quiz.start({ source: 'attempt', qids: [b.getAttribute('data-retry')], count: 'all', mode: 'practice', title: 'Retry question', types: [], diff: [] }); });
  };
  function mistakeReason(q, resp) {
    if (!resp || resp === '(no answer)') return 'The question was not answered.';
    if (q.type === 'mcq') { const i = q.choices.indexOf(resp); if (i > 0 && q.wrong && q.wrong[i - 1]) return '"' + resp + '" — ' + q.wrong[i - 1]; }
    if (q.type === 'tf') return q.answer ? 'The statement is actually true; it matches the lecture.' : 'The statement is false — compare it with the corrected statement.';
    if (q.type === 'enum') return 'Some items were missing or did not match the lecture wording.';
    if (q.type === 'match') return 'One or more pairs were matched incorrectly; compare each pair with the correct answer.';
    if (q.type === 'order') return 'The sequence was out of order.';
    if (q.type === 'prob') return 'The final answer differs; follow the step-by-step solution in the question bank.';
    return 'Your answer does not match the term/value used in the lecture. Compare it with the correct answer and explanation.';
  }

  // ---------- bookmarks ----------
  V.bookmarks = function (el, params) {
    const st = S();
    const fs = params.sid || '', ft = params.type || '';
    const all = Object.keys(st.bookmarks).map(function (k) { return Object.assign({ key: k }, st.bookmarks[k]); });
    const types = Array.from(new Set(all.map(function (b) { return b.type; })));
    const list = all.filter(function (b) { return (!fs || b.sid === fs || (b.key.indexOf('subject:' + fs) === 0)) && (!ft || b.type === ft); }).sort(function (a, b) { return b.ts - a.ts; });
    let h = '<div class="page-head"><h1>' + I('bookmark') + ' Bookmarks</h1><p class="muted">Subjects, lessons, subtopics, definitions, code examples, flashcards and questions you saved.</p></div>';
    h += '<form class="card filters" id="bf"><label>Subject<select class="inp" name="sid"><option value="">All</option>' + SM.subjects.map(function (s) { return '<option value="' + s.id + '"' + (fs === s.id ? ' selected' : '') + '>' + esc(s.title) + '</option>'; }).join('') + '</select></label><label>Content type<select class="inp" name="type"><option value="">All</option>' + types.map(function (t) { return '<option' + (ft === t ? ' selected' : '') + '>' + esc(t) + '</option>'; }).join('') + '</select></label></form>';
    if (!list.length) h += '<div class="empty card">' + I('bookmark') + '<h2>No bookmarks yet</h2><p>Use the ' + I('bookmark') + ' buttons in lessons, quizzes, flashcards and the question bank.</p></div>';
    else h += '<ul class="bm-list">' + list.map(function (b) { return '<li class="card"><span class="chip">' + esc(b.type) + '</span><a href="' + esc(b.route || routeFor(b.key)) + '">' + esc(b.title) + '</a>' + (b.text ? '<p class="muted small">' + esc(b.text) + '</p>' : '') + '<span class="muted small">' + SM.ui.fmtDate(b.ts) + '</span><button class="btn xs ghost" data-del="' + esc(b.key) + '" aria-label="Remove bookmark">' + I('trash') + '</button></li>'; }).join('') + '</ul>';
    el.innerHTML = h;
    el.querySelector('#bf').addEventListener('change', function () { const fd = new FormData(el.querySelector('#bf')); location.hash = '#/bookmarks?sid=' + (fd.get('sid') || '') + '&type=' + encodeURIComponent(fd.get('type') || ''); });
    el.addEventListener('click', function (e) { const b = e.target.closest('[data-del]'); if (b) { delete st.bookmarks[b.getAttribute('data-del')]; SM.store.save(); SM.router(); } });
  };
  function routeFor(key) {
    const p = key.split(':');
    if (p[0] === 'subject') return '#/subject/' + p[1];
    if (p[0] === 'lesson') return '#/lesson/' + p[1];
    if (p[0] === 'sub') return '#/lesson/' + (SM.subMap[p[1]] ? SM.subMap[p[1]].lessonId : '') + '?s=' + p[1];
    if (p[0] === 'def') return '#/lesson/' + p[1];
    if (p[0] === 'code') return '#/lesson/' + (SM.subMap[p[1]] ? SM.subMap[p[1]].lessonId : '') + '?s=' + p[1];
    if (p[0] === 'q') return '#/bank?q=' + p[1];
    if (p[0] === 'card') return '#/flashcards?card=' + p[1];
    return '#/dashboard';
  }
  SM.bookmarkRoute = routeFor;

  // ---------- notes ----------
  V.notes = function (el, params) {
    const st = S(); const q = SM.norm(params.q || '');
    const list = st.notes.filter(function (n) { return !q || SM.norm(n.title + ' ' + n.body).indexOf(q) >= 0; }).sort(function (a, b) { return b.updated - a.updated; });
    let h = '<div class="page-head"><h1>' + I('note') + ' Study Notes</h1><p class="muted">Personal notes are stored only in this browser. Export them regularly.</p></div><div class="row wrap"><button class="btn primary" id="newnote">' + I('plus') + ' Create Note</button><input class="inp grow" type="search" id="ns" placeholder="Search notes…" value="' + esc(params.q || '') + '" aria-label="Search notes"><button class="btn" id="expn">' + I('download') + ' Export Notes</button></div>';
    if (!list.length) h += '<div class="empty card">' + I('note') + '<h2>' + (st.notes.length ? 'No notes match' : 'No notes yet') + '</h2><p>Create notes here or from any lesson with the Note button.</p></div>';
    h += '<div class="notes-grid">' + list.map(function (n) { const l = SM.lessonMap[n.lid], s2 = SM.subMap[n.stid]; return '<article class="card note"><h3>' + esc(n.title) + '</h3><p class="muted small">' + (l ? '<a href="#/lesson/' + l.id + (s2 ? '?s=' + s2.id : '') + '">' + esc(SM.subjectMap[l.subjectId].short + ' › ' + l.title + (s2 ? ' › ' + s2.title : '')) + '</a>' : 'General') + '</p><div class="note-body">' + fmt(n.body) + '</div><p class="muted small">Created ' + SM.ui.fmtDate(n.created) + ' · Edited ' + SM.ui.fmtDate(n.updated) + '</p><div class="row"><button class="btn xs" data-edit="' + n.id + '">' + I('edit') + ' Edit</button><button class="btn xs ghost danger-t" data-delnote="' + n.id + '">' + I('trash') + ' Delete</button></div></article>'; }).join('') + '</div>';
    el.innerHTML = h;
    el.querySelector('#newnote').addEventListener('click', function () { SM.notes.edit(null, {}); });
    let t; el.querySelector('#ns').addEventListener('input', function (e) { clearTimeout(t); t = setTimeout(function () { location.hash = '#/notes?q=' + encodeURIComponent(e.target.value); }, 350); });
    el.querySelector('#expn').addEventListener('click', function () {
      if (!st.notes.length) { SM.ui.toast('No notes to export.', 'info'); return; }
      const md = '# StudyMaster notes (exported ' + new Date().toLocaleString() + ')\n\n' + st.notes.map(function (n) { const l = SM.lessonMap[n.lid]; return '## ' + n.title + '\n' + (l ? '_' + SM.subjectMap[l.subjectId].title + ' › ' + l.title + '_\n' : '') + '\n' + n.body + '\n\n_Created ' + new Date(n.created).toLocaleString() + ', edited ' + new Date(n.updated).toLocaleString() + '_\n'; }).join('\n');
      SM.ui.download('StudyMaster-notes-' + SM.today() + '.md', md, 'text/markdown');
    });
    el.addEventListener('click', function (e) {
      const ed = e.target.closest('[data-edit]'); if (ed) SM.notes.edit(ed.getAttribute('data-edit'));
      const dl = e.target.closest('[data-delnote]'); if (dl) SM.ui.confirm('Delete note?', 'This note will be permanently deleted. This cannot be undone.', 'Delete', true).then(function (ok) { if (ok) { st.notes = st.notes.filter(function (n) { return n.id !== dl.getAttribute('data-delnote'); }); SM.store.saveNow(); SM.router(); } });
    });
  };

  // ---------- global search ----------
  V.searchPanel = function () {
    const ov = SM.ui.modal({ title: 'Search StudyMaster', body: '<input class="inp" type="search" id="gsq" placeholder="Search lessons, definitions, formulas, code, questions, flashcards, notes…" aria-label="Search" autocomplete="off"><div class="row wrap small" id="gsf"><label class="chk pill"><input type="radio" name="gss" value="" checked> All subjects</label>' + SM.subjects.map(function (s) { return '<label class="chk pill"><input type="radio" name="gss" value="' + s.id + '"> ' + esc(s.short) + '</label>'; }).join('') + '</div><div id="gsr" class="search-results" aria-live="polite"></div>' + (SM.examActive ? '<p class="small muted">' + I('info') + ' Exam Mode is active: questions, answers and flashcards are hidden from search.</p>' : ''), actions: [{ label: 'Close', value: null }] });
    ov.querySelector('.modal').classList.add('wide');
    const inp = ov.querySelector('#gsq'); inp.focus();
    let t;
    const run = function () {
      const q = SM.norm(inp.value); const sid = (ov.querySelector('input[name=gss]:checked') || {}).value || '';
      const out = ov.querySelector('#gsr');
      if (q.length < 2) { out.innerHTML = '<p class="muted small">Type at least 2 characters. Tip: press Ctrl + K anywhere to open search.</p>'; return; }
      const terms = q.split(' ').filter(Boolean);
      const notes = S().notes.map(function (n) { return { k: 'Note', t: n.title, sub: n.body.slice(0, 120), x: SM.norm(n.title + ' ' + n.body), sid: n.sid, r: '#/notes?q=' + encodeURIComponent(n.title) }; });
      const bms = Object.keys(S().bookmarks).map(function (k) { const b = S().bookmarks[k]; return { k: 'Bookmark', t: b.title, x: SM.norm(b.title + ' ' + (b.text || '')), sid: b.sid, r: b.route || routeFor(k) }; });
      const res = {}; let total = 0;
      SM.searchIndex.concat(notes, bms).forEach(function (e) {
        if (SM.examActive && ['Subject', 'Lesson', 'Subtopic'].indexOf(e.k) < 0) return;
        if (sid && e.sid && e.sid !== sid) return;
        if (!terms.every(function (w) { return e.x.indexOf(w) >= 0; })) return;
        const score = (SM.norm(e.t).indexOf(q) >= 0 ? 10 : 0) + (SM.norm(e.t).indexOf(terms[0]) === 0 ? 5 : 0);
        (res[e.k] = res[e.k] || []).push({ e: e, s: score }); total++;
      });
      const hl = function (s) { let h = esc(s); terms.forEach(function (w) { if (w.length < 2) return; h = h.replace(new RegExp('(' + esc(w).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi'), '<mark>$1</mark>'); }); return h; };
      const order = ['Subject', 'Lesson', 'Subtopic', 'Definition', 'Important term', 'Formula', 'Table', 'Code', 'Note', 'Bookmark', 'Flashcard', 'Question'];
      out.innerHTML = total ? order.filter(function (k) { return res[k]; }).map(function (k) { const arr = res[k].sort(function (a, b) { return b.s - a.s; }); return '<section><h3>' + k + ' <span class="muted small">(' + arr.length + ')</span></h3><ul>' + arr.slice(0, 8).map(function (x) { const sj = SM.subjectMap[x.e.sid]; return '<li><a href="' + x.e.r + '" data-close>' + (sj ? '<span class="dot c-' + sj.color + '"></span>' : '') + hl(x.e.t) + '</a>' + (x.e.sub ? '<span class="muted small">' + hl(String(x.e.sub).slice(0, 140)) + '</span>' : '') + '</li>'; }).join('') + '</ul>' + (arr.length > 8 ? '<p class="small muted">+' + (arr.length - 8) + ' more — refine your search.</p>' : '') + '</section>'; }).join('') : '<p class="muted">No results for "' + esc(inp.value) + '".</p>';
    };
    inp.addEventListener('input', function () { clearTimeout(t); t = setTimeout(run, 120); });
    ov.querySelector('#gsf').addEventListener('change', run);
    ov.addEventListener('click', function (e) { if (e.target.closest('[data-close]')) SM.ui.closeModal(); });
    run();
  };
  V.search = function (el) { el.innerHTML = '<div class="page-head"><h1>' + I('search') + ' Search</h1></div><button class="btn primary" id="os">Open search</button>'; el.querySelector('#os').addEventListener('click', V.searchPanel); V.searchPanel(); };

  // ---------- daily review ----------
  V.daily = function (el) {
    const st = S();
    const dq = SM.dueQuestions(), dc = SM.dueCards(), mist = SM.openMistakes().filter(function (k) { return k.indexOf('card:') !== 0; });
    const diff = []; Object.keys(st.read).forEach(function (lid) { const r = st.read[lid].subs || {}; Object.keys(r).forEach(function (sid) { if (r[sid].difficult && SM.subMap[sid]) diff.push(SM.subMap[sid]); }); });
    const goal = st.planner.goals || {}; const today = st.activity[SM.today()] || { q: 0, c: 0, cards: 0 };
    let h = '<div class="page-head"><h1>' + I('repeat') + ' Daily Review</h1><p class="muted">Built from your spaced-repetition schedule: wrong answers return in the same session, difficult items tomorrow, then after 3, 7 and 14 days.</p></div>';
    h += '<div class="stats">' + [['Questions due today', dq.length, 'checksq'], ['Flashcards due today', dc.length, 'cards'], ['Unresolved mistakes', mist.length, 'xcircle'], ['Difficult subtopics', diff.length, 'alert']].map(function (x) { return '<div class="stat card"><span class="st-i">' + I(x[2]) + '</span><span class="st-v">' + x[1] + '</span><span class="st-l">' + x[0] + '</span></div>'; }).join('') + '</div>';
    h += '<section class="card"><h2>Today\'s goal</h2><p>' + today.q + ' / ' + (goal.questions || 30) + ' questions answered · ' + SM.ui.fmtTime(st.time[SM.today()] || 0) + ' / ' + (goal.minutes || 60) + ' min studied</p><div class="progress"><span style="width:' + Math.min(100, 100 * today.q / (goal.questions || 30)) + '%"></span></div></section>';
    h += '<div class="grid2"><section class="card"><h2>Review tasks</h2><div class="row wrap">' + (dq.length ? '<a class="btn primary" href="#/practice?preset=due">Review ' + dq.length + ' due questions</a>' : '<span class="muted">No questions due.</span>') + (dc.length ? '<a class="btn" href="#/flashcards?m=due">Study ' + dc.length + ' due cards</a>' : '') + (mist.length ? '<a class="btn" href="#/practice?preset=mistakes">Retry ' + mist.length + ' mistakes</a>' : '') + '</div>';
    h += '<h3>Difficult concepts</h3>' + (diff.length ? '<ul class="plain">' + diff.map(function (s) { return '<li><a href="#/lesson/' + s.lessonId + '?s=' + s.id + '">' + esc(s.title) + '</a> <a class="small" href="#/practice?scope=sub:' + s.id + '">practice</a></li>'; }).join('') + '</ul>' : '<p class="muted small">Mark subtopics as "Difficult" while reading to list them here.</p>') + '</section>';
    h += '<section class="card"><h2>Recommended study tasks</h2><ul class="recs">' + SM.recommendations().map(function (r) { return '<li><div><strong>' + esc(r.title) + '</strong><p class="muted small">' + esc(r.text) + '</p><a class="btn xs" href="' + r.route + '">' + esc(r.cta) + '</a></div></li>'; }).join('') + '</ul></section></div>';
    el.innerHTML = h;
  };
})();
