/* Views: planner, analytics, settings, learning tools, printable reviewer; Pomodoro timer and active study time. */
(function () {
  'use strict';
  const SM = window.SM;
  const S = function () { return SM.store.state; };
  const esc = function (s) { return SM.ui.esc(s); };
  const fmt = function (s) { return SM.ui.fmt(s); };
  const I = function (n) { return SM.ui.icon(n); };
  const V = SM.views = SM.views || {};
  const DAY = 86400000;

  // ---------- charts (SVG, single-axis, thin marks, per-mark tooltips via <title>, table fallback) ----------
  function barChart(rows, opts) {
    // rows: [{label, value (0-100 or count), note, color}] — horizontal bars, values labeled
    opts = opts || {};
    if (!rows.length) return '<p class="muted small">' + (opts.empty || 'No data yet.') + '</p>';
    const max = opts.max || Math.max.apply(null, rows.map(function (r) { return r.value; }).concat([1]));
    return '<div class="hbars" role="list">' + rows.map(function (r) { const w = Math.max(0, 100 * r.value / max); return '<div class="hb" role="listitem" title="' + esc(r.label + ': ' + (r.text || r.value)) + '"><span class="hb-l">' + (r.color ? '<span class="dot c-' + r.color + '"></span>' : '') + esc(r.label) + '</span><span class="hb-t"><i style="width:' + w + '%" class="' + (r.color ? 'bg-' + r.color : 'bg-accent') + '"></i></span><span class="hb-v">' + esc(r.text || String(r.value)) + '</span></div>'; }).join('') + '</div>';
  }
  function lineChart(points, opts) {
    // points: [{x label, y 0-100}] single series
    opts = opts || {};
    if (points.length < 2) return '<p class="muted small">' + (opts.empty || 'Complete at least two quizzes to see a trend.') + '</p>';
    const W = 640, H = 220, L = 36, R = 12, T = 14, B = 28;
    const xs = function (i) { return L + i * (W - L - R) / (points.length - 1); };
    const ys = function (v) { return T + (H - T - B) * (1 - v / 100); };
    let g = '';
    [0, 25, 50, 75, 100].forEach(function (v) { g += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + ys(v) + '" y2="' + ys(v) + '" class="grid"/><text x="' + (L - 6) + '" y="' + (ys(v) + 4) + '" class="axis" text-anchor="end">' + v + '%</text>'; });
    const d = points.map(function (p, i) { return (i ? 'L' : 'M') + xs(i).toFixed(1) + ' ' + ys(p.y).toFixed(1); }).join(' ');
    let marks = '';
    points.forEach(function (p, i) { marks += '<g class="pt"><circle cx="' + xs(i) + '" cy="' + ys(p.y) + '" r="4" class="mk"/><circle cx="' + xs(i) + '" cy="' + ys(p.y) + '" r="12" class="hit"><title>' + esc(p.x + ': ' + p.y + '%' + (p.note ? ' — ' + p.note : '')) + '</title></circle></g>'; });
    const step = Math.ceil(points.length / 8);
    points.forEach(function (p, i) { if (i % step === 0 || i === points.length - 1) marks += '<text x="' + xs(i) + '" y="' + (H - 8) + '" class="axis" text-anchor="middle">' + esc(p.x) + '</text>'; });
    if (opts.ref) g += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + ys(opts.ref) + '" y2="' + ys(opts.ref) + '" class="refl"/><text x="' + (W - R) + '" y="' + (ys(opts.ref) - 4) + '" class="axis" text-anchor="end">passing ' + opts.ref + '%</text>';
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" class="chart" role="img" aria-label="' + esc(opts.label || 'Score history') + '">' + g + '<path d="' + d + '" class="ln"/>' + marks + '</svg>';
  }
  function heatmap(days) {
    const st = S(); const end = new Date(); end.setHours(0, 0, 0, 0);
    const start = new Date(end); start.setDate(start.getDate() - (days - 1) - start.getDay());
    const cells = []; let max = 1;
    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) { const k = SM.today(d); const a = st.activity[k] || {}; const v = (a.q || 0) + (a.cards || 0) + Math.round((st.time[k] || 0) / 60); max = Math.max(max, v); cells.push({ k: k, v: v, dow: d.getDay(), a: a, t: st.time[k] || 0 }); }
    const weeks = Math.ceil(cells.length / 7); const cw = 14;
    let s = '<svg viewBox="0 0 ' + (weeks * cw + 30) + ' ' + (7 * cw + 4) + '" class="heat" role="img" aria-label="Daily study activity for the last ' + days + ' days">';
    ['S', 'M', 'T', 'W', 'T', 'F', 'S'].forEach(function (l, i) { if (i % 2) s += '<text x="0" y="' + (i * cw + 11) + '" class="axis">' + l + '</text>'; });
    cells.forEach(function (c, i) { const w = Math.floor(i / 7); const lvl = c.v === 0 ? 0 : Math.min(4, 1 + Math.floor(3 * c.v / max)); s += '<rect x="' + (20 + w * cw) + '" y="' + (c.dow * cw) + '" width="' + (cw - 3) + '" height="' + (cw - 3) + '" rx="2" class="h' + lvl + '"><title>' + c.k + ': ' + (c.a.q || 0) + ' questions, ' + (c.a.cards || 0) + ' cards, ' + SM.ui.fmtTime(c.t) + ' studied</title></rect>'; });
    return s + '</svg><div class="heat-legend small muted">Less <i class="h0"></i><i class="h1"></i><i class="h2"></i><i class="h3"></i><i class="h4"></i> More</div>';
  }
  SM.charts = { bar: barChart, line: lineChart, heat: heatmap };

  // ---------- analytics ----------
  V.analytics = function (el) {
    const st = S();
    const o = SM.overall();
    const atts = st.attempts.slice();
    let h = '<div class="page-head"><h1>' + I('chart') + ' Progress and Analytics</h1><p class="muted">All figures are computed from your own stored activity in this browser.</p></div>';
    if (!o.q.n && !atts.length && !Object.keys(st.cards).length) {
      el.innerHTML = h + '<div class="empty card">' + I('chart') + '<h2>No study activity yet</h2><p>Answer some questions, take a quiz or study flashcards — your accuracy, score history, activity heatmap and mastery will appear here.</p><div class="row center"><a class="btn primary" href="#/practice">Start a practice quiz</a><a class="btn" href="#/flashcards">Study flashcards</a></div></div>';
      return;
    }
    h += '<div class="stats">' + [['Overall accuracy', o.q.acc === null ? '—' : Math.round(o.q.acc * 100) + '%', o.q.c + ' of ' + o.q.n + ' answers'], ['Distinct questions tried', o.q.attempted, 'of ' + SM.questions.length], ['Study time', SM.ui.fmtTime(o.time), 'active time'], ['Quizzes & exams', atts.length, o.avg === null ? '' : 'average ' + Math.round(o.avg) + '%'], ['Flashcards remembered', Object.keys(st.cards).filter(function (k) { return st.cards[k].state === 'know'; }).length, Object.keys(st.cards).length + ' studied'], ['Streak', o.streak + (o.streak === 1 ? ' day' : ' days'), '']].map(function (x) { return '<div class="stat card"><span class="st-v">' + x[1] + '</span><span class="st-l">' + x[0] + '</span><span class="st-s">' + x[2] + '</span></div>'; }).join('') + '</div>';
    // by subject
    const subjRows = SM.subjects.map(function (s) { const q = SM.statOf(SM.questions.filter(function (x) { return x.subjectId === s.id; })); return { label: s.short, value: q.acc === null ? 0 : Math.round(q.acc * 100), text: q.acc === null ? 'no answers' : Math.round(q.acc * 100) + '% (' + q.c + '/' + q.n + ')', color: s.color }; });
    h += '<div class="grid2"><section class="card"><h2>Accuracy by subject</h2>' + barChart(subjRows, { max: 100 }) + '</section>';
    const typeAcc = SM.typeAccuracy();
    h += '<section class="card"><h2>Accuracy by question type</h2>' + barChart(Object.keys(typeAcc).map(function (t) { const r = typeAcc[t]; return { label: SM.TYPE_LABELS[t], value: Math.round(100 * r.c / r.n), text: Math.round(100 * r.c / r.n) + '% (' + r.c + '/' + r.n + ')' }; }), { max: 100 }) + '</section>';
    const dAcc = {}; SM.questions.forEach(function (q) { const s = st.qstats[q.id]; if (!s) return; const r = dAcc[q.d] || { n: 0, c: 0 }; r.n += s.n; r.c += s.c; dAcc[q.d] = r; });
    h += '<section class="card"><h2>Accuracy by difficulty</h2>' + barChart(Object.keys(dAcc).map(function (d) { const r = dAcc[d]; return { label: SM.DIFF_LABELS[d], value: Math.round(100 * r.c / r.n), text: Math.round(100 * r.c / r.n) + '% (' + r.c + '/' + r.n + ')' }; }), { max: 100 }) + '</section>';
    // mastery distribution
    const dist = [0, 0, 0, 0, 0, 0]; SM.subjects.forEach(function (s) { s.lessons.forEach(function (l) { l.subs.forEach(function (x) { dist[SM.masteryOf('sub', x.id).level]++; }); }); });
    h += '<section class="card"><h2>Mastery distribution (subtopics)</h2>' + barChart(SM.LEVELS.map(function (l, i) { return { label: l, value: dist[i], text: dist[i] + ' subtopics' }; })) + '</section></div>';
    // history
    const exams = atts.filter(function (a) { return a.mode === 'exam'; });
    h += '<section class="card"><h2>Quiz score history</h2>' + lineChart(atts.slice(-30).map(function (a) { return { x: new Date(a.ts).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }), y: a.pct, note: a.title }; }), { label: 'Quiz and exam scores over time' }) + '</section>';
    h += '<section class="card"><h2>Examination score history</h2>' + lineChart(exams.slice(-30).map(function (a) { return { x: new Date(a.ts).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }), y: a.pct, note: a.title }; }), { label: 'Mock exam scores', ref: exams.length ? exams[exams.length - 1].passing : null, empty: 'Take at least two mock examinations to see a trend.' }) + '</section>';
    h += '<section class="card"><h2>Daily study activity (last 12 weeks)</h2>' + heatmap(84) + '</section>';
    // weekly & questions over time
    const weeks = []; for (let w = 7; w >= 0; w--) { let q = 0, t = 0; for (let d = 0; d < 7; d++) { const day = new Date(Date.now() - (w * 7 + d) * DAY); const k = SM.today(day); q += (st.activity[k] || {}).q || 0; t += st.time[k] || 0; } weeks.push({ label: w === 0 ? 'This week' : w + ' wk ago', value: q, text: q + ' questions · ' + SM.ui.fmtTime(t) }); }
    h += '<div class="grid2"><section class="card"><h2>Weekly activity (questions answered)</h2>' + barChart(weeks.reverse()) + '</section>';
    // by lesson
    const lessonRows = []; SM.subjects.forEach(function (s) { s.lessons.forEach(function (l) { const q = SM.statOf(SM.questions.filter(function (x) { return x.lessonId === l.id; })); if (q.n) lessonRows.push({ label: s.short + ' · ' + l.title, value: Math.round(q.acc * 100), text: Math.round(q.acc * 100) + '% (' + q.c + '/' + q.n + ')', color: s.color }); }); });
    h += '<section class="card"><h2>Accuracy by lesson</h2>' + barChart(lessonRows, { max: 100, empty: 'No lesson answers yet.' }) + '</section></div>';
    // weak subtopics & frequently missed
    const weak = SM.weakAreas(10);
    h += '<div class="grid2"><section class="card"><h2>Accuracy by subtopic — weakest first</h2>' + (weak.length ? barChart(weak.map(function (w) { return { label: w.st.title, value: Math.round(w.acc * 100), text: Math.round(w.acc * 100) + '% of ' + w.n }; }), { max: 100 }) : '<p class="muted small">No weak subtopics (needs at least 3 answers per subtopic with accuracy below 70%).</p>') + '</section>';
    const missed = Object.keys(st.mistakes).filter(function (k) { return SM.qMap[k]; }).sort(function (a, b) { return st.mistakes[b].count - st.mistakes[a].count; }).slice(0, 8);
    h += '<section class="card"><h2>Frequently missed concepts</h2>' + (missed.length ? '<ol class="small">' + missed.map(function (k) { const q = SM.qMap[k]; return '<li><a href="#/lesson/' + q.lessonId + '?s=' + q.s + '">' + esc(SM.subMap[q.s].title) + '</a> — ' + esc(q.q.slice(0, 90)) + ' <span class="bad-text">×' + st.mistakes[k].count + '</span></li>'; }).join('') + '</ol>' : '<p class="muted small">No mistakes recorded.</p>') + '</section></div>';
    // attempts table
    h += '<section class="card"><h2>Attempt history</h2><div class="table-scroll"><table class="data"><thead><tr><th>Date</th><th>Title</th><th>Mode</th><th>Score</th><th>Result</th><th>Time</th><th></th></tr></thead><tbody>' + atts.slice().reverse().slice(0, 50).map(function (a) { return '<tr><td>' + SM.ui.fmtDate(a.ts) + '</td><td>' + esc(a.title) + '</td><td>' + esc(a.mode) + '</td><td>' + a.correct + '/' + a.n + ' (' + a.pct + '%)</td><td>' + (a.passed ? '<span class="ok-text">Passed</span>' : '<span class="bad-text">Not passed</span>') + '</td><td>' + SM.ui.fmtTime(a.time) + '</td><td><a class="btn xs" href="#/results/' + a.id + '">Review</a></td></tr>'; }).join('') + '</tbody></table></div></section>';
    el.innerHTML = h;
  };

  // ---------- planner ----------
  V.planner = function (el) {
    const st = S(); const P = st.planner;
    P.exams = P.exams || []; P.tasks = P.tasks || []; P.goals = P.goals || { questions: 30, minutes: 60 }; P.priority = P.priority || [];
    const today = SM.today();
    let h = '<div class="page-head"><h1>' + I('calendar') + ' Study Planner</h1><p class="muted">Set exam dates and goals, then generate an editable schedule based on remaining material and weak topics.</p></div>';
    h += '<div class="grid2"><section class="card"><h2>Examination dates</h2><form id="exf" class="row wrap"><select class="inp" name="sid" aria-label="Subject">' + SM.subjects.map(function (s) { return '<option value="' + s.id + '">' + esc(s.title) + '</option>'; }).join('') + '</select><input class="inp" type="date" name="date" required aria-label="Exam date" min="' + today + '"><input class="inp" name="title" placeholder="Label (optional)" aria-label="Exam label"><button class="btn primary">' + I('plus') + ' Add</button></form><ul class="plain">' + P.exams.slice().sort(function (a, b) { return a.date < b.date ? -1 : 1; }).map(function (e) { const d = Math.round((new Date(e.date) - new Date(today)) / DAY); return '<li>' + I('calendar') + ' <strong>' + esc(e.title || SM.subjectMap[e.sid].title) + '</strong> — ' + esc(e.date) + ' <span class="muted small">(' + (d < 0 ? 'past' : d === 0 ? 'today' : d + ' days left') + ')</span> <button class="btn xs ghost" data-delex="' + e.id + '" aria-label="Remove exam">' + I('trash') + '</button></li>'; }).join('') + '</ul></section>';
    h += '<section class="card"><h2>Daily goals & priorities</h2><form id="gf" class="row wrap"><label>Questions / day <input class="inp sm" type="number" min="1" name="questions" value="' + (P.goals.questions || 30) + '"></label><label>Minutes / day <input class="inp sm" type="number" min="5" name="minutes" value="' + (P.goals.minutes || 60) + '"></label></form><p class="small">Prioritize subjects:</p><div class="chips-sel" id="prio">' + SM.subjects.map(function (s) { return '<label class="chk pill"><input type="checkbox" value="' + s.id + '"' + (P.priority.indexOf(s.id) >= 0 ? ' checked' : '') + '> ' + esc(s.short) + '</label>'; }).join('') + '</div><div class="row wrap"><button class="btn primary" id="gen">' + I('zap') + ' Generate suggested schedule</button><span class="muted small">Generating replaces only unfinished auto-generated tasks.</span></div></section></div>';
    h += '<section class="card"><h2>Study tasks</h2><form id="tf" class="row wrap"><input class="inp grow" name="title" placeholder="New task, e.g. Review JOIN clauses" required aria-label="Task title"><input class="inp" type="date" name="date" value="' + today + '" aria-label="Task date"><select class="inp" name="lid" aria-label="Related lesson"><option value="">— lesson (optional) —</option>' + SM.subjects.map(function (s) { return '<optgroup label="' + esc(s.title) + '">' + s.lessons.map(function (l) { return '<option value="' + l.id + '">' + esc(l.title) + '</option>'; }).join('') + '</optgroup>'; }).join('') + '</select><button class="btn primary">' + I('plus') + ' Add task</button></form>';
    const tasks = P.tasks.slice().sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; });
    if (!tasks.length) h += '<p class="muted">No tasks yet. Add one or generate a schedule.</p>';
    let lastDate = '';
    h += '<ul class="tasks">' + tasks.map(function (t) { const head = t.date !== lastDate ? '<li class="t-date">' + esc(t.date === today ? 'Today (' + t.date + ')' : t.date) + '</li>' : ''; lastDate = t.date; const l = SM.lessonMap[t.lid]; return head + '<li class="task' + (t.done ? ' done' : '') + (t.date < today && !t.done ? ' overdue' : '') + '"><label class="chk"><input type="checkbox" data-done="' + t.id + '"' + (t.done ? ' checked' : '') + '> <span contenteditable="true" data-ttl="' + t.id + '" spellcheck="false">' + esc(t.title) + '</span></label>' + (l ? '<a class="small" href="#/lesson/' + l.id + '">open lesson</a>' : '') + (t.auto ? '<span class="chip ghost">suggested</span>' : '') + '<input class="inp xs" type="date" value="' + t.date + '" data-date="' + t.id + '" aria-label="Change date"><button class="btn xs ghost" data-deltask="' + t.id + '" aria-label="Delete task">' + I('trash') + '</button></li>'; }).join('') + '</ul></section>';
    el.innerHTML = h;
    const save = function () { SM.store.saveNow(); SM.router(); };
    el.querySelector('#exf').addEventListener('submit', function (e) { e.preventDefault(); const fd = new FormData(e.target); P.exams.push({ id: SM.uid(), sid: fd.get('sid'), date: fd.get('date'), title: fd.get('title') }); save(); });
    el.querySelector('#tf').addEventListener('submit', function (e) { e.preventDefault(); const fd = new FormData(e.target); P.tasks.push({ id: SM.uid(), title: fd.get('title'), date: fd.get('date') || today, lid: fd.get('lid'), done: false }); save(); });
    el.querySelector('#gf').addEventListener('change', function (e) { P.goals[e.target.name] = Number(e.target.value); SM.store.save(); });
    el.querySelector('#prio').addEventListener('change', function () { P.priority = Array.from(el.querySelectorAll('#prio input:checked')).map(function (i) { return i.value; }); SM.store.save(); });
    el.querySelector('#gen').addEventListener('click', function () { generate(P); save(); SM.ui.toast('Suggested schedule generated. Edit or delete any task.', 'success'); });
    el.addEventListener('change', function (e) {
      const d = e.target.getAttribute('data-done'); if (d) { const t = P.tasks.find(function (x) { return x.id === d; }); t.done = e.target.checked; save(); }
      const dt = e.target.getAttribute('data-date'); if (dt) { const t = P.tasks.find(function (x) { return x.id === dt; }); t.date = e.target.value; save(); }
    });
    el.addEventListener('focusout', function (e) { const id = e.target.getAttribute && e.target.getAttribute('data-ttl'); if (id) { const t = P.tasks.find(function (x) { return x.id === id; }); t.title = e.target.textContent.trim() || t.title; SM.store.save(); } });
    el.addEventListener('click', function (e) {
      const a = e.target.closest('[data-delex]'); if (a) { P.exams = P.exams.filter(function (x) { return x.id !== a.getAttribute('data-delex'); }); save(); }
      const b = e.target.closest('[data-deltask]'); if (b) SM.ui.confirm('Delete task?', 'Remove this study task?', 'Delete', true).then(function (ok) { if (ok) { P.tasks = P.tasks.filter(function (x) { return x.id !== b.getAttribute('data-deltask'); }); save(); } });
    });
  };
  function generate(P) {
    const st = S(); const today = new Date(SM.today());
    P.tasks = P.tasks.filter(function (t) { return !t.auto || t.done; });
    const upcoming = P.exams.filter(function (e) { return new Date(e.date) >= today; }).sort(function (a, b) { return a.date < b.date ? -1 : 1; });
    const subjects = upcoming.length ? upcoming.map(function (e) { return { s: SM.subjectMap[e.sid], until: new Date(e.date) }; }) : (P.priority.length ? P.priority : SM.subjects.map(function (s) { return s.id; })).map(function (id) { return { s: SM.subjectMap[id], until: new Date(today.getTime() + 14 * DAY) }; });
    subjects.forEach(function (x) {
      const days = Math.max(1, Math.round((x.until - today) / DAY));
      const study = days > 1 ? days - 1 : 1; // keep the final day for a mock exam
      const remaining = x.s.lessons.filter(function (l) { const m = SM.masteryOf('lesson', l.id); return m.level < 4; });
      const weakIds = SM.weakAreas(20).filter(function (w) { return w.subj.id === x.s.id; }).map(function (w) { return w.les.id; });
      remaining.sort(function (a, b) { return (weakIds.indexOf(b.id) >= 0) - (weakIds.indexOf(a.id) >= 0); });
      remaining.forEach(function (l, i) {
        const dayOff = Math.min(study - 1, Math.floor(i * study / Math.max(1, remaining.length)));
        const d = SM.today(new Date(today.getTime() + dayOff * DAY));
        const weak = weakIds.indexOf(l.id) >= 0;
        P.tasks.push({ id: SM.uid(), auto: true, date: d, lid: l.id, title: (weak ? 'Re-review weak lesson: ' : 'Read & quiz: ') + x.s.short + ' — ' + l.title, done: false });
      });
      P.tasks.push({ id: SM.uid(), auto: true, date: SM.today(new Date(x.until.getTime() - (days > 1 ? DAY : 0))), title: 'Mock examination: ' + x.s.title + ' (all lessons, 60 min)', done: false });
    });
    if (st.planner.goals) P.tasks.push({ id: SM.uid(), auto: true, date: SM.today(), title: 'Daily review: due questions, due flashcards and mistakes', done: false });
  }

  // ---------- settings ----------
  V.settings = function (el) {
    const st = S(); const s = st.settings;
    const used = (function () { try { return Math.round((localStorage.getItem('studymaster_v1') || '').length / 1024); } catch (e) { return '?'; } })();
    let h = '<div class="page-head"><h1>' + I('settings') + ' Settings</h1></div>';
    h += '<section class="card"><h2>Appearance</h2><div class="row wrap"><span>Theme</span><div class="seg" role="radiogroup" aria-label="Theme">' + [['dark', 'Dark'], ['light', 'Light'], ['contrast', 'High contrast']].map(function (t) { return '<label class="seg-b' + (s.theme === t[0] ? ' on' : '') + '"><input type="radio" name="theme" value="' + t[0] + '"' + (s.theme === t[0] ? ' checked' : '') + ' class="sr-only">' + t[1] + '</label>'; }).join('') + '</div></div><div class="row wrap"><label>Reading text size <input type="range" name="font" min="80" max="150" step="5" value="' + s.font + '"> <output>' + s.font + '%</output></label><label>Line spacing <input type="range" name="line" min="1.4" max="2.1" step="0.1" value="' + s.line + '"> <output>' + s.line + '</output></label></div><label class="chk"><input type="checkbox" name="reduceMotion"' + (s.reduceMotion ? ' checked' : '') + '> Reduce motion</label></section>';
    h += '<section class="card"><h2>Study behaviour</h2><label class="chk"><input type="checkbox" name="adaptive"' + (s.adaptive ? ' checked' : '') + '> Adaptive recommendations (weak topics, unstarted lessons)</label><label class="chk"><input type="checkbox" name="shortcuts"' + (s.shortcuts ? ' checked' : '') + '> Keyboard shortcuts</label><label class="chk"><input type="checkbox" name="sound"' + (s.sound ? ' checked' : '') + '> Sounds (answer feedback and timer)</label><label>Default quiz length <select class="inp" name="defaultCount">' + [10, 20, 30, 50, 100].map(function (n) { return '<option' + (s.defaultCount === n ? ' selected' : '') + '>' + n + '</option>'; }).join('') + '</select></label><label>Default reading mode <select class="inp" name="readMode"><option value="full"' + (s.readMode !== 'quick' ? ' selected' : '') + '>Comprehensive</option><option value="quick"' + (s.readMode === 'quick' ? ' selected' : '') + '>Quick review</option></select></label></section>';
    h += '<section class="card"><h2>Keyboard shortcuts</h2><table class="data small"><tbody><tr><th>Ctrl + K</th><td>Open global search</td></tr><tr><th>1 – 9</th><td>Select a multiple-choice answer</td></tr><tr><th>Enter</th><td>Submit answer / next</td></tr><tr><th>← →</th><td>Previous / next question or flashcard</td></tr><tr><th>Space</th><td>Flip flashcard</td></tr><tr><th>F</th><td>Flag question</td></tr><tr><th>B</th><td>Bookmark</td></tr><tr><th>H</th><td>Hint (practice mode)</td></tr><tr><th>Esc</th><td>Close dialog</td></tr></tbody></table><p class="small muted">Shortcuts never fire while you are typing in a text field.</p></section>';
    h += '<section class="card"><h2>Data, backup & portability</h2><p class="small">Progress is stored in this browser (' + used + ' KB used). LocalStorage does not move with the folder — export a backup to transfer progress to another computer or browser.' + (SM.storageOk ? '' : ' <strong class="bad-text">Storage is currently unavailable — changes will not persist.</strong>') + '</p><div class="row wrap"><button class="btn primary" data-d="export">' + I('download') + ' Export All Study Data</button><label class="btn">' + I('upload') + ' Import Study Data<input type="file" accept=".json,application/json" id="imp" hidden></label><button class="btn" data-d="notes">' + I('note') + ' Export Notes</button><button class="btn" data-d="results">' + I('chart') + ' Export Examination Results</button><button class="btn danger" data-d="reset">' + I('trash') + ' Reset Study Progress</button></div></section>';
    h += '<section class="card"><h2>About</h2><p class="small">StudyMaster contains ' + SM.questions.length + ' questions and ' + SM.cards.length + ' flashcards generated from ' + SM.subjects.reduce(function (t, x) { return t + Object.keys(x.files).length; }, 0) + ' lecture files. Questions are labelled by origin: lecture quiz items, practice questions written from the slides, auto-generated questions from lesson definitions, and computed problems whose answers are calculated by the app.</p></section>';
    el.innerHTML = h;
    el.addEventListener('input', function (e) { const t = e.target; if (t.type === 'range') { t.nextElementSibling.textContent = t.value + (t.name === 'font' ? '%' : ''); s[t.name] = Number(t.value); SM.store.save(); } });
    el.addEventListener('change', function (e) {
      const t = e.target;
      if (t.name === 'theme') { s.theme = t.value; SM.applySettings(); el.querySelectorAll('.seg-b').forEach(function (b) { b.classList.toggle('on', b.querySelector('input').checked); }); }
      else if (t.type === 'checkbox' && t.name) { s[t.name] = t.checked; SM.applySettings(); }
      else if (t.name === 'defaultCount') s.defaultCount = Number(t.value);
      else if (t.name === 'readMode') s.readMode = t.value;
      else if (t.id === 'imp' && t.files[0]) {
        const fr = new FileReader();
        fr.onload = function () {
          let obj; try { obj = JSON.parse(fr.result); } catch (err) { SM.ui.toast('That file is not valid JSON.', 'error'); return; }
          SM.ui.modal({ title: 'Import study data', body: '<p>How should the backup be applied?</p><ul class="small"><li><strong>Merge</strong> keeps your current data and adds anything new from the file.</li><li><strong>Replace</strong> overwrites ALL current progress, notes and settings with the file.</li></ul>', actions: [{ label: 'Cancel', value: 'c' }, { label: 'Merge', cls: 'primary', value: 'merge' }, { label: 'Replace all', cls: 'danger', value: 'replace' }], onClose: function (v) {
            if (v !== 'merge' && v !== 'replace') return;
            const err = SM.store.importAll(obj, v);
            if (err) SM.ui.toast('Import failed: ' + err, 'error', 6000); else { SM.ui.toast('Study data imported.', 'success'); SM.applySettings(); SM.router(); }
          } });
        };
        fr.readAsText(t.files[0]); t.value = '';
      }
      SM.store.save();
    });
    el.addEventListener('click', function (e) {
      const b = e.target.closest('[data-d]'); if (!b) return;
      const a = b.getAttribute('data-d');
      if (a === 'export') SM.ui.download('StudyMaster-backup-' + SM.today() + '.json', JSON.stringify(SM.store.exportAll(), null, 1));
      if (a === 'notes') { location.hash = '#/notes'; setTimeout(function () { const x = document.getElementById('expn'); if (x) x.click(); }, 50); }
      if (a === 'results') SM.ui.download('StudyMaster-results-' + SM.today() + '.json', JSON.stringify(st.attempts.map(function (x) { return { date: new Date(x.ts).toISOString(), title: x.title, mode: x.mode, score: x.correct + '/' + x.n, percent: x.pct, passed: x.passed, seconds: x.time }; }), null, 1));
      if (a === 'reset') SM.ui.modal({ title: 'Reset study progress?', body: '<p>This permanently deletes quiz history, mistakes, flashcard progress, reading progress, bookmarks, planner data and study time. <strong>This cannot be undone.</strong> Consider exporting a backup first.</p><label class="chk"><input type="checkbox" id="keepn" checked> Keep my personal notes</label>', actions: [{ label: 'Cancel', value: 'c' }, { label: 'Reset everything', cls: 'danger', value: 'r' }], onClose: function (v) { if (v === 'r') { const keep = SM._keepNotes !== false; SM.store.reset(keep); SM.ui.toast('Study progress reset.', 'success'); SM.router(); } } });
      const kn = document.getElementById('keepn'); if (kn) { SM._keepNotes = true; kn.addEventListener('change', function () { SM._keepNotes = kn.checked; }); }
    });
  };

  // ---------- learning tools ----------
  V.tools = function (el, params) {
    const t = params.t || 'truth';
    let h = '<div class="page-head"><h1>' + I('tool') + ' Learning Tools</h1><p class="muted">Learning aids to explore the lecture concepts. They do not replace solving problems on your own.</p></div><div class="seg tabs" role="tablist">' + [['truth', 'Truth table generator'], ['sets', 'Set operations & Venn'], ['bits', 'Bit-string sets'], ['sql', 'SQL query simulator'], ['join', 'JOIN visualizer']].map(function (x) { return '<a role="tab" class="seg-b' + (t === x[0] ? ' on' : '') + '" aria-selected="' + (t === x[0]) + '" href="#/tools?t=' + x[0] + '">' + x[1] + '</a>'; }).join('') + '</div><section class="card tool" id="tool"></section>';
    el.innerHTML = h;
    const box = el.querySelector('#tool');
    if (t === 'truth') {
      box.innerHTML = '<h2>Truth table generator & logical expression evaluator</h2><p class="small">Operators: <code class="ic">~</code> or <code class="ic">not</code> (negation), <code class="ic">&amp;</code> <code class="ic">^</code> <code class="ic">and</code> (conjunction), <code class="ic">|</code> <code class="ic">or</code> (disjunction), <code class="ic">-&gt;</code> (implication), <code class="ic">&lt;-&gt;</code> (biconditional), <code class="ic">xor</code>. Precedence follows the lecture: not, and, or, if-then, if and only if. The expression is parsed safely (no eval).</p><div class="row wrap"><input class="inp grow mono" id="ex1" value="(p -> q) & (q -> p)" aria-label="Expression"><input class="inp grow mono" id="ex2" value="p <-> q" aria-label="Second expression to compare (optional)"><button class="btn primary" id="go">Build</button></div><div class="row wrap small">Examples: ' + ['~(p -> q)', 'p & ~q', 'p | ~p', 'p & ~p', '(p | q) -> r', 'p -> (q -> r)'].map(function (x) { return '<button class="btn xs ghost" data-ex="' + esc(x) + '">' + esc(x) + '</button>'; }).join('') + '</div><div id="out"></div>';
      const run = function () {
        const a = box.querySelector('#ex1').value, b = box.querySelector('#ex2').value.trim();
        const out = box.querySelector('#out');
        try {
          const L = SM.Logic; const ast = L.parse(a); const ast2 = b ? L.parse(b) : null;
          const vs = L.vars(ast); const rows = L.table(ast, ast2 ? [ast2] : []);
          const subs = L.subexprs(ast);
          let html = '<p>Variables: <strong>' + esc(rows.vars.join(', ')) + '</strong> → R = 2<sup>' + rows.vars.length + '</sup> = <strong>' + rows.length + '</strong> rows. Classification: <strong>' + ({ tautology: 'Valid (tautology)', contradiction: 'Contradictory (absurdity)', contingency: 'Satisfiable (contingency)' })[L.classify(ast)] + '</strong>' + (ast2 ? (rows.every(function (r) { return r.value === r.extra[0]; }) ? ' · <span class="ok-text">The two expressions are logically equivalent.</span>' : ' · <span class="bad-text">Not equivalent</span> (they differ in at least one row).') : '') + '</p>';
          html += '<div class="table-scroll"><table class="tt"><thead><tr>' + rows.vars.map(function (v) { return '<th>' + esc(v) + '</th>'; }).join('') + subs.map(function (s) { return '<th class="' + (s.node === ast ? 'res' : '') + '">' + esc(s.key) + '</th>'; }).join('') + (ast2 ? '<th class="res">' + esc(L.pretty(ast2)) + '</th>' : '') + '</tr></thead><tbody>' + rows.map(function (r) { return '<tr>' + rows.vars.map(function (v) { return '<td>' + (r.env[v] ? 'T' : 'F') + '</td>'; }).join('') + subs.map(function (s) { const v = L.evaluate(s.node, r.env); return '<td class="' + (s.node === ast ? 'res ' : '') + (v ? 't' : 'f') + '">' + (v ? 'T' : 'F') + '</td>'; }).join('') + (ast2 ? '<td class="res ' + (r.extra[0] ? 't' : 'f') + '">' + (r.extra[0] ? 'T' : 'F') + '</td>' : '') + '</tr>'; }).join('') + '</tbody></table></div><p class="small muted">Columns show each sub-expression in the order it is evaluated, so you can follow how the result is obtained.</p>';
          out.innerHTML = html;
          void vs;
        } catch (err) { out.innerHTML = '<p class="bad-text">' + esc(err.message) + '</p>'; }
      };
      box.querySelector('#go').addEventListener('click', run);
      box.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.matches('input')) run(); });
      box.addEventListener('click', function (e) { const b = e.target.closest('[data-ex]'); if (b) { box.querySelector('#ex1').value = b.getAttribute('data-ex'); box.querySelector('#ex2').value = ''; run(); } });
      run();
    } else if (t === 'sets') {
      box.innerHTML = '<h2>Set operations & Venn diagram visualizer</h2><div class="row wrap"><label>Universe U <input class="inp mono" id="su" value="1,2,3,4,5,6,7,8,9,10"></label><label>Set A <input class="inp mono" id="sa" value="1,2,3,4,5"></label><label>Set B <input class="inp mono" id="sb" value="2,4,6,8,10"></label><label>Operation <select class="inp" id="so"><option value="union">A ∪ B (union)</option><option value="intersection">A ∩ B (intersection)</option><option value="diffAB">A − B (difference)</option><option value="diffBA">B − A (difference)</option><option value="symdiff">A ⊕ B (symmetric difference)</option><option value="complement">Aᶜ (complement)</option><option value="product">A × B (Cartesian product)</option><option value="power">P(A) (power set)</option></select></label></div><div id="sout"></div>';
      const run = function () {
        const P = SM.Sets; const U = P.parse(box.querySelector('#su').value), A = P.parse(box.querySelector('#sa').value), B = P.parse(box.querySelector('#sb').value); const op = box.querySelector('#so').value;
        let res, steps;
        if (op === 'union') { res = P.union(A, B); steps = P.explain('union', A, B); }
        else if (op === 'intersection') { res = P.inter(A, B); steps = P.explain('intersection', A, B); }
        else if (op === 'diffAB') { res = P.diff(A, B); steps = P.explain('difference', A, B); }
        else if (op === 'diffBA') { res = P.diff(B, A); steps = P.explain('difference', B, A); }
        else if (op === 'symdiff') { res = P.sym(A, B); steps = P.explain('sym', A, B); }
        else if (op === 'complement') { res = P.diff(U, A); steps = ['Start with U = ' + P.pretty(U), 'Remove the elements of A', 'Aᶜ = ' + P.pretty(res)]; }
        else if (op === 'product') { res = P.product(A, B); steps = ['Pair each a ∈ A with each b ∈ B', '|A × B| = |A|·|B| = ' + A.length + ' × ' + B.length + ' = ' + res.length]; }
        else { const pw = P.power(A); res = pw.map(function (s) { return P.pretty(s); }); steps = ['A has ' + A.length + ' elements → 2^' + A.length + ' = ' + pw.length + ' subsets']; if (A.length > 6) { res = res.slice(0, 64); steps.push('Showing the first 64 subsets.'); } }
        const outside = A.concat(B).filter(function (x) { return U.length && U.indexOf(x) < 0; });
        box.querySelector('#sout').innerHTML = (op !== 'product' && op !== 'power' ? SM.ui.venn(op, ['A', 'B'], '') : '') + '<p><strong>Result:</strong> <span class="mono">' + esc(op === 'product' || op === 'power' ? '{' + res.join(', ') + '}' : P.pretty(res)) + '</span> — cardinality ' + res.length + '</p><ol class="small">' + steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>' + (outside.length ? '<p class="small bad-text">Note: ' + esc(outside.join(', ')) + ' is not in U.</p>' : '') + '<p class="small muted">' + 'A ' + (P.inter(A, B).length ? 'and B are joint sets (they share elements).' : 'and B are disjoint sets.') + (A.every(function (x) { return B.indexOf(x) >= 0; }) ? ' A ⊆ B.' : '') + (A.length === B.length ? ' A and B are equivalent (same number of elements)' + (P.diff(A, B).length === 0 ? ' and equal.' : '.') : '') + '</p>';
      };
      box.addEventListener('input', run); run();
    } else if (t === 'bits') {
      box.innerHTML = '<h2>Computer representation of sets (bit strings)</h2><p class="small">Bit is 1 if the element belongs to the set, otherwise 0 (lecture page 53).</p><div class="row wrap"><label>Universe <input class="inp mono" id="bu" value="1,2,3,4,5,6,7,8,9,10"></label><label>Set <input class="inp mono" id="bs" value="1,3,5,7,9"></label></div><div id="bout"></div><h3>Bit string → set</h3><div class="row wrap"><input class="inp mono" id="bb" value="0000011110" aria-label="Bit string"></div><div id="bout2"></div>';
      const run = function () {
        const P = SM.Sets; const U = P.parse(box.querySelector('#bu').value), A = P.parse(box.querySelector('#bs').value);
        box.querySelector('#bout').innerHTML = '<div class="bits">' + U.map(function (x) { const on = A.indexOf(x) >= 0; return '<span class="bit ' + (on ? 'on' : '') + '"><small>' + esc(x) + '</small>' + (on ? 1 : 0) + '</span>'; }).join('') + '</div><p>Bit string: <strong class="mono">' + P.bits(U, A) + '</strong></p>';
        const bs = box.querySelector('#bb').value.replace(/[^01]/g, '');
        const set = U.filter(function (x, i) { return bs[i] === '1'; });
        box.querySelector('#bout2').innerHTML = '<p>' + (bs.length !== U.length ? '<span class="bad-text">The bit string should have ' + U.length + ' bits (one per element of U).</span> ' : '') + 'Set: <strong class="mono">' + esc(P.pretty(set)) + '</strong></p>';
      };
      box.addEventListener('input', run); run();
    } else if (t === 'sql') {
      box.innerHTML = '<h2>SQL query simulator <span class="lbl">simulation</span></h2><p class="small">A learning simulation of <code class="ic">SELECT … FROM … WHERE … [ORDER BY]</code> on the lecture tables. It supports =, &lt;&gt;, &gt;, &lt;, &gt;=, &lt;=, AND, OR, NOT, BETWEEN, IN, LIKE (% and _), IS NULL. It is <strong>not</strong> MySQL — verify real queries in phpMyAdmin (XAMPP).</p><div class="row wrap"><select class="inp" id="tbl" aria-label="Show table">' + Object.keys(SM.sqlTables).map(function (k) { return '<option>' + k + '</option>'; }).join('') + '</select></div><div id="tview"></div><textarea class="inp mono" id="sq" rows="4" aria-label="SQL query">SELECT BOOK_NAME, AUTHOR, SECTION\nFROM Book_tbl\nWHERE AUTHOR LIKE \'C%\';</textarea><div class="row wrap"><button class="btn primary" id="run">' + I('play') + ' Run query</button>' + ["SELECT * FROM Book_tbl WHERE SECTION = 'Romance';", 'SELECT BOOK_NAME FROM Book_tbl WHERE BOOK_ID BETWEEN 1 AND 4;', 'SELECT BOOK_NAME FROM Book_tbl WHERE BOOK_ID IN (1,3);', "SELECT BOOK_NAME FROM Book_tbl WHERE SECTION = 'Action' AND SECTION = 'Fiction';", 'SELECT StudentName FROM tblStudents ORDER BY StudentName;'].map(function (x) { return '<button class="btn xs ghost mono" data-sql="' + esc(x) + '">' + esc(x.length > 50 ? x.slice(0, 48) + '…' : x) + '</button>'; }).join('') + '</div><div id="sres" aria-live="polite"></div>';
      const showT = function () { box.querySelector('#tview').innerHTML = SM.ui.sqlTable(box.querySelector('#tbl').value); };
      const run = function () { const r = SM.SqlSim.run(box.querySelector('#sq').value); box.querySelector('#sres').innerHTML = r.error ? '<p class="bad-text">Error: ' + esc(r.error) + '</p>' : SM.ui.dataTable(r.cols, r.rows, r.rows.length + ' row(s) returned from ' + r.table) + (r.rows.length ? '' : '<p class="small muted">Empty result set.</p>'); };
      box.querySelector('#tbl').addEventListener('change', showT); box.querySelector('#run').addEventListener('click', run);
      box.addEventListener('click', function (e) { const b = e.target.closest('[data-sql]'); if (b) { box.querySelector('#sq').value = b.getAttribute('data-sql'); run(); } });
      showT(); run();
    } else if (t === 'join') {
      box.innerHTML = '<h2>JOIN visualizer <span class="lbl">simulation</span></h2><p class="small">Tables from Week 12: candidates c and employees e, joined ON e.fullname = c.fullname.</p><div class="grid2">' + SM.ui.sqlTable('candidates', 'candidates (left table)') + SM.ui.sqlTable('employees', 'employees (right table)') + '</div><div class="seg" role="radiogroup">' + [['inner', 'INNER JOIN'], ['left', 'LEFT JOIN'], ['right', 'RIGHT JOIN'], ['full', 'FULL JOIN'], ['left-only', 'LEFT … e.id IS NULL'], ['right-only', 'RIGHT … c.id IS NULL'], ['full-only', 'FULL … either IS NULL']].map(function (x, i) { return '<label class="seg-b' + (i ? '' : ' on') + '"><input class="sr-only" type="radio" name="jk" value="' + x[0] + '"' + (i ? '' : ' checked') + '>' + x[1] + '</label>'; }).join('') + '</div><div id="jout"></div>';
      const desc = { inner: 'Only rows with a match in both tables.', left: 'All rows of the left (first) table; unmatched right columns are NULL.', right: 'All rows of the right (second) table; unmatched left columns are NULL.', full: 'All rows of both tables (MySQL: simulate with LEFT JOIN UNION RIGHT JOIN).', 'left-only': 'Candidates who are not employees.', 'right-only': 'Employees who are not candidates.', 'full-only': 'Rows without a partner in the other table.' };
      const vop = { inner: 'intersection', left: 'diffAB-full', right: 'union', full: 'union', 'left-only': 'diffAB', 'right-only': 'diffBA', 'full-only': 'symdiff' };
      const run = function () { const k = box.querySelector('input[name=jk]:checked').value; box.querySelectorAll('.seg-b').forEach(function (b) { b.classList.toggle('on', b.querySelector('input').checked); }); const rows = SM.SqlSim.join(k); box.querySelector('#jout').innerHTML = '<div class="grid2"><div>' + SM.ui.venn(k === 'right' ? 'diffBA' : vop[k], ['candidates', 'employees'], desc[k]) + (k === 'right' ? '<p class="small muted">(RIGHT JOIN keeps all of employees plus the overlap.)</p>' : '') + '</div><div>' + SM.ui.dataTable(SM.SqlSim.joinCols, rows, rows.length + ' rows') + '</div></div>'; };
      box.addEventListener('change', run); run();
    }
  };

  // ---------- printable reviewer ----------
  V.print = function (el, params) {
    const what = params.what || 'lesson'; const scope = params.scope || '';
    const answers = params.ans !== '0';
    let h = '<div class="page-head no-print"><h1>' + I('printer') + ' Printable Reviewer</h1><p class="muted">Choose what to print, then use Print / Save as PDF. Printouts always use a white background with dark text.</p></div>';
    h += '<form class="card filters no-print" id="pf"><label>Content<select class="inp" name="what">' + [['lesson', 'Comprehensive reviewer'], ['quick', 'Quick review'], ['defs', 'Important definitions'], ['formulas', 'Formula & syntax sheet'], ['cards', 'Flashcards'], ['bank', 'Question bank'], ['key', 'Answer key only'], ['mistakes', 'Incorrect answers'], ['results', 'Examination results']].map(function (o) { return '<option value="' + o[0] + '"' + (what === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></label><label>Scope<select class="inp" name="scope"><option value="">All subjects</option>' + SM.subjects.map(function (s) { return '<option value="subject:' + s.id + '"' + (scope === 'subject:' + s.id ? ' selected' : '') + '>' + esc(s.title) + '</option>' + s.lessons.map(function (l) { return '<option value="lesson:' + l.id + '"' + (scope === 'lesson:' + l.id ? ' selected' : '') + '>&nbsp;&nbsp;' + esc(l.title) + '</option>' + l.subs.map(function (x) { return '<option value="sub:' + x.id + '"' + (scope === 'sub:' + x.id ? ' selected' : '') + '>&nbsp;&nbsp;&nbsp;&nbsp;· ' + esc(x.title) + '</option>'; }).join(''); }).join(''); }).join('') + '</select></label><label class="chk"><input type="checkbox" name="ans"' + (answers ? ' checked' : '') + '> Include answers</label><button type="button" class="btn primary" id="doprint">' + I('printer') + ' Print / Save as PDF</button></form>';
    const sf = SM.scopeFilter(scope);
    const inScope = function (lid, stid) { return !scope || sf({ subjectId: SM.lessonMap[lid].subjectId, lessonId: lid, s: stid }); };
    let body = '<div class="printable">';
    const lessons = []; SM.subjects.forEach(function (s) { s.lessons.forEach(function (l) { const subs = l.subs.filter(function (x) { return inScope(l.id, x.id); }); if (subs.length) lessons.push({ s: s, l: l, subs: subs }); }); });
    const qlist = function () { return SM.questions.filter(function (q) { return !scope || sf(q); }); };
    if (what === 'lesson' || what === 'quick') lessons.forEach(function (x) { body += '<section class="p-lesson"><h2>' + esc(x.s.title + ' — ' + x.l.n + ': ' + x.l.title) + '</h2><p><em>' + esc(SM.ui.refText(x.s.id, x.l.ref)) + '</em></p><p>' + fmt(x.l.summary) + '</p>'; if (what === 'quick') body += '<ul>' + x.l.quick.map(function (q) { return '<li>' + fmt(q) + '</li>'; }).join('') + '</ul>'; else x.subs.forEach(function (st) { body += '<h3>' + esc(st.title) + '</h3>' + st.blocks.map(function (b) { return SM.renderBlock(b, { les: x.l, st: st }); }).join(''); }); body += '</section>'; });
    else if (what === 'defs') lessons.forEach(function (x) { body += '<h2>' + esc(x.l.title) + '</h2><dl class="deflist">'; x.subs.forEach(function (st) { st.blocks.forEach(function (b) { if (b.t === 'def') body += '<div><dt>' + esc(b.term) + '</dt><dd>' + fmt(b.def) + '</dd></div>'; }); }); body += '</dl>'; });
    else if (what === 'formulas') lessons.forEach(function (x) { let part = ''; x.subs.forEach(function (st) { st.blocks.forEach(function (b) { if (b.t === 'formula' || b.t === 'code') part += SM.renderBlock(b, { les: x.l, st: st }); }); }); if (part) body += '<h2>' + esc(x.l.title) + '</h2>' + part; });
    else if (what === 'cards') { body += '<div class="p-cards">' + SM.cards.filter(function (c) { return !scope || sf(c); }).filter(function (c) { return c.kind !== 'reverse'; }).map(function (c) { return '<div class="p-card"><strong>' + fmt(c.front) + '</strong>' + (answers ? '<p>' + fmt(c.back) + '</p>' : '') + '</div>'; }).join('') + '</div>'; }
    else if (what === 'bank' || what === 'key') {
      const qs = qlist(); body += '<p><em>' + qs.length + ' questions' + (what === 'key' ? ' — answer key' : '') + '</em></p><ol class="p-qs">';
      qs.forEach(function (q) { if (what === 'key') { body += '<li>' + fmt(SM.qr.correctText(q)) + '</li>'; return; } body += '<li><p>' + fmt(q.type === 'fill' ? q.q.replace(/____/g, '________') : q.q) + '</p>' + (q.code ? '<pre>' + esc(q.code) + '</pre>' : '') + (q.choices ? '<ol type="A">' + q.choices.map(function (c) { return '<li>' + fmt(c) + '</li>'; }).join('') + '</ol>' : '') + (q.type === 'match' ? '<p>' + q.pairs.map(function (p) { return esc(p[0]); }).join(' · ') + '<br>Choices: ' + SM.ui.shuffle(q.pairs.map(function (p) { return p[1]; }), q.id).map(esc).join(' · ') + '</p>' : '') + (q.type === 'order' ? '<p>' + SM.ui.shuffle(q.items, q.id).map(esc).join(' · ') + '</p>' : '') + (answers ? '<p class="p-ans"><strong>Answer:</strong> ' + fmt(SM.qr.correctText(q)) + '<br><em>' + fmt(q.why) + '</em></p>' : '') + '</li>'; });
      body += '</ol>';
    }
    else if (what === 'mistakes') { const st = S(); body += '<ol>' + Object.keys(st.mistakes).filter(function (k) { return SM.qMap[k] && (!scope || sf(SM.qMap[k])); }).map(function (k) { const q = SM.qMap[k]; return '<li><p>' + fmt(q.q) + '</p><p>Your answer: ' + esc((st.mistakes[k].history.slice(-1)[0] || {}).resp || '') + '</p>' + (answers ? '<p><strong>Correct:</strong> ' + fmt(SM.qr.correctText(q)) + ' — ' + fmt(q.why) + '</p>' : '') + '</li>'; }).join('') + '</ol>'; }
    else if (what === 'results') { body += '<table class="data"><thead><tr><th>Date</th><th>Title</th><th>Score</th><th>Result</th></tr></thead><tbody>' + S().attempts.slice().reverse().map(function (a) { return '<tr><td>' + SM.ui.fmtDate(a.ts) + '</td><td>' + esc(a.title) + '</td><td>' + a.correct + '/' + a.n + ' (' + a.pct + '%)</td><td>' + (a.passed ? 'Passed' : 'Not passed') + '</td></tr>'; }).join('') + '</tbody></table>'; }
    body += '</div>';
    el.innerHTML = h + '<div class="card print-preview"><h1 class="print-title">StudyMaster — ' + esc(SM.describeScope(scope)) + '</h1>' + body + '</div>';
    el.querySelector('#pf').addEventListener('change', function () { const fd = new FormData(el.querySelector('#pf')); location.hash = '#/print?what=' + fd.get('what') + '&scope=' + encodeURIComponent(fd.get('scope')) + '&ans=' + (fd.get('ans') ? '1' : '0'); });
    el.querySelector('#doprint').addEventListener('click', function () { window.print(); });
  };

  // ---------- active study time + Pomodoro ----------
  let lastInput = Date.now();
  ['mousemove', 'keydown', 'click', 'scroll', 'touchstart'].forEach(function (ev) { window.addEventListener(ev, function () { lastInput = Date.now(); }, { passive: true }); });
  setInterval(function () {
    if (!SM.store || !SM.store.state) return;
    if (document.visibilityState !== 'visible') return;
    if (Date.now() - lastInput > 120000 && !(SM.pomo && SM.pomo.running && SM.pomo.phase === 'focus')) return; // idle
    const k = SM.today(); const st = S();
    st.time[k] = (st.time[k] || 0) + 15; SM.store.save();
  }, 15000);

  SM.pomo = { running: false, phase: 'focus', left: 25 * 60, count: 0, handle: null };
  V.pomoWidget = function () {
    const st = S(); const p = SM.pomo; const cfg = st.pomodoro;
    const done = (cfg.done || {})[SM.today()] || 0;
    SM.ui.modal({
      title: 'Focus timer (Pomodoro)',
      body: '<div class="pomo"><div class="pomo-phase" id="pph">' + phaseLabel() + '</div><div class="pomo-time" id="ptime" aria-live="polite">' + mmss(p.left) + '</div><div class="row center"><button class="btn primary" id="pstart">' + (p.running ? I('pause') + ' Pause' : I('play') + (p.left < duration(p.phase) ? ' Resume' : ' Start')) + '</button><button class="btn" id="preset">' + I('reset') + ' Reset</button></div><div class="seg center" role="radiogroup" aria-label="Session type">' + [['focus', 'Focus'], ['short', 'Short break'], ['long', 'Long break']].map(function (x) { return '<button class="seg-b' + (p.phase === x[0] ? ' on' : '') + '" data-ph="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div><div class="row wrap center small"><label>Focus <input class="inp xs" type="number" min="1" max="120" id="pf" value="' + cfg.focus + '"> min</label><label>Short <input class="inp xs" type="number" min="1" max="60" id="ps" value="' + cfg.short + '"> min</label><label>Long <input class="inp xs" type="number" min="1" max="60" id="pl" value="' + cfg.long + '"> min</label></div><p class="center small">Completed focus sessions today: <strong id="pdone">' + done + '</strong>. Sounds: ' + (st.settings.sound ? 'on' : 'off (enable in Settings)') + '.</p></div>',
      actions: [{ label: 'Close', value: null }]
    });
    const m = document.getElementById('modal');
    m.querySelector('#pstart').addEventListener('click', function () { if (p.running) pause(); else startT(); V.pomoWidget(); });
    m.querySelector('#preset').addEventListener('click', function () { pause(); p.left = duration(p.phase); V.pomoWidget(); });
    m.querySelectorAll('[data-ph]').forEach(function (b) { b.addEventListener('click', function () { pause(); p.phase = b.getAttribute('data-ph'); p.left = duration(p.phase); V.pomoWidget(); }); });
    ['pf', 'ps', 'pl'].forEach(function (id) { m.querySelector('#' + id).addEventListener('change', function (e) { const k = { pf: 'focus', ps: 'short', pl: 'long' }[id]; cfg[k] = Math.max(1, Number(e.target.value) || cfg[k]); SM.store.save(); if (!p.running && p.phase === k) { p.left = duration(k); m.querySelector('#ptime').textContent = mmss(p.left); } }); });
  };
  function duration(ph) { const c = S().pomodoro; return (ph === 'focus' ? c.focus : ph === 'short' ? c.short : c.long) * 60; }
  function phaseLabel() { return SM.pomo.phase === 'focus' ? 'Focus session' : SM.pomo.phase === 'short' ? 'Short break' : 'Long break'; }
  function mmss(s) { return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); }
  function startT() {
    const p = SM.pomo; p.running = true; clearInterval(p.handle);
    p.handle = setInterval(function () {
      p.left--;
      const t = document.getElementById('ptime'); if (t) t.textContent = mmss(p.left);
      const badge = document.getElementById('pomoBadge'); if (badge) { badge.hidden = false; badge.textContent = mmss(p.left); }
      if (p.left <= 0) {
        clearInterval(p.handle); p.running = false;
        if (S().settings.sound) { SM.beep(true); setTimeout(function () { SM.beep(true); }, 250); }
        if (p.phase === 'focus') { const cfg = S().pomodoro; cfg.done = cfg.done || {}; cfg.done[SM.today()] = (cfg.done[SM.today()] || 0) + 1; p.count++; SM.store.save(); p.phase = p.count % 4 === 0 ? 'long' : 'short'; SM.ui.toast('Focus session complete — time for a break.', 'success', 5000); }
        else { p.phase = 'focus'; SM.ui.toast('Break over — ready to focus?', 'info', 5000); }
        p.left = duration(p.phase);
        if (badge) badge.hidden = true;
        if (document.getElementById('ptime')) V.pomoWidget();
      }
    }, 1000);
  }
  function pause() { const p = SM.pomo; p.running = false; clearInterval(p.handle); }
})();
