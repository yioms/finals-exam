/* Quiz / examination engine: setup, practice, exam, endless modes, navigator, timer, results. */
(function () {
  'use strict';
  const SM = window.SM;
  const S = function () { return SM.store.state; };
  const esc = function (s) { return SM.ui.esc(s); };
  const I = function (n) { return SM.ui.icon(n); };
  let timerHandle = null;

  // ---------- question selection ----------
  function scopeFilter(scope) {
    // scope strings: subject:dm | lesson:dm1 | sub:dm1-2 (comma separated allowed)
    if (!scope) return function () { return true; };
    const parts = String(scope).split(',').map(function (x) { return x.split(':'); });
    return function (q) { return parts.some(function (p) { return (p[0] === 'subject' && q.subjectId === p[1]) || (p[0] === 'lesson' && q.lessonId === p[1]) || (p[0] === 'sub' && q.s === p[1]); }); };
  }
  SM.scopeFilter = scopeFilter;

  function pool(opts) {
    const st = S();
    const sf = scopeFilter(opts.scope);
    const now = Date.now();
    const weakSubs = {}; if (opts.source === 'weak') SM.weakAreas(50).forEach(function (w) { weakSubs[w.st.id] = 1; });
    return SM.questions.filter(function (q) {
      if (!sf(q)) return false;
      if (opts.types && opts.types.length && opts.types.indexOf(q.type) < 0) return false;
      if (opts.diff && opts.diff.length && opts.diff.indexOf(q.d) < 0) return false;
      const s = st.qstats[q.id];
      switch (opts.source) {
        case 'unanswered': return !s;
        case 'mistakes': return st.mistakes[q.id] && !st.mistakes[q.id].resolved;
        case 'allmistakes': return !!st.mistakes[q.id];
        case 'due': return s && s.due !== undefined && s.due <= now;
        case 'bookmarked': return !!st.bookmarks['q:' + q.id];
        case 'weak': return !!weakSubs[q.s] || (s && !s.lastOk);
        case 'attempt': return opts.qids && opts.qids.indexOf(q.id) >= 0;
      }
      return true;
    });
  }
  SM.quizPool = pool;

  function choose(list, n, opts) {
    const st = S(); const now = Date.now();
    const scored = list.map(function (q) {
      const s = st.qstats[q.id];
      let p = Math.random();
      if (opts.mode !== 'exam') { if (!s) p += 0.6; else { if (!s.lastOk) p += 0.8; if (s.due <= now) p += 0.5; } }
      return { q: q, p: p };
    });
    scored.sort(function (a, b) { return b.p - a.p; });
    return SM.ui.shuffle(scored.slice(0, n).map(function (x) { return x.q; }));
  }

  // ---------- session lifecycle ----------
  function start(opts) {
    const list = pool(opts);
    if (!list.length) { SM.ui.toast('No questions match these settings. Try a wider selection.', 'error', 4500); return false; }
    const n = opts.count === 'all' ? list.length : Math.min(list.length, Number(opts.count) || 20);
    const qids = opts.mode === 'endless' ? [] : choose(list, n, opts).map(function (q) { return q.id; });
    const sess = {
      id: SM.uid(), mode: opts.mode || 'practice', title: opts.title || 'Practice Quiz', opts: opts, qids: qids, idx: 0, resp: {}, done: {}, flags: {}, hints: {},
      start: Date.now(), deadline: opts.minutes ? Date.now() + opts.minutes * 60000 : null, minutes: opts.minutes || 0, passing: opts.passing || 75,
      timeSpent: {}, lastTick: Date.now(), poolSize: list.length, endlessSeen: []
    };
    if (sess.mode === 'endless') { nextEndless(sess); if (!sess.qids.length) return false; }
    S().session = sess; SM.store.saveNow();
    if (location.hash === '#/quiz') SM.router(); else location.hash = '#/quiz';
    return true;
  }

  function nextEndless(sess) {
    const list = pool(sess.opts).filter(function (q) { return sess.qids.indexOf(q.id) < 0; });
    if (!list.length) { sess.exhausted = true; return false; }
    const q = choose(list, 1, sess.opts)[0];
    sess.qids.push(q.id);
    return true;
  }

  function tick(sess) {
    const now = Date.now();
    const qid = sess.qids[sess.idx];
    if (qid) sess.timeSpent[qid] = (sess.timeSpent[qid] || 0) + Math.min(600, (now - sess.lastTick) / 1000);
    sess.lastTick = now;
  }

  function finish(sess, auto) {
    tick(sess);
    clearInterval(timerHandle); timerHandle = null;
    const items = sess.qids.map(function (qid) {
      const q = SM.qMap[qid]; if (!q) return null;
      const r = sess.resp[qid];
      const g = sess.done[qid] || SM.qr.grade(q, r);
      return { qid: qid, resp: r === undefined ? null : r, ok: !!g.ok, score: g.empty ? 0 : g.score, empty: !!g.empty, flagged: !!sess.flags[qid], t: Math.round(sess.timeSpent[qid] || 0), hint: !!sess.hints[qid] };
    }).filter(Boolean);
    const attemptId = sess.id;
    // exam answers are recorded at submission; practice answers were recorded when submitted
    items.forEach(function (it) {
      const q = SM.qMap[it.qid];
      if (sess.mode === 'exam' || !sess.done[it.qid]) { if (!it.empty || sess.mode === 'exam') SM.progress.recordAnswer(q, it.ok, it.resp, attemptId); }
      else if (!it.ok) { const m = S().mistakes[it.qid]; if (m && m.history.length) m.history[m.history.length - 1].attemptId = attemptId; }
    });
    const scoreSum = items.reduce(function (t, it) { return t + it.score; }, 0);
    const correct = items.filter(function (i) { return i.ok; }).length;
    const skipped = items.filter(function (i) { return i.empty; }).length;
    const time = Math.round((Date.now() - sess.start) / 1000);
    const pct = items.length ? Math.round(1000 * correct / items.length) / 10 : 0;
    const att = { id: attemptId, ts: Date.now(), mode: sess.mode, title: sess.title, n: items.length, correct: correct, wrong: items.length - correct - skipped, skipped: skipped, score: Math.round(scoreSum * 10) / 10, pct: pct, partialPct: items.length ? Math.round(1000 * scoreSum / items.length) / 10 : 0, time: time, passing: sess.passing, passed: pct >= sess.passing, autoSubmitted: !!auto, items: items, opts: sess.opts, subjects: Array.from(new Set(items.map(function (i) { return SM.qMap[i.qid].subjectId; }))) };
    S().attempts.push(att);
    if (S().attempts.length > 150) S().attempts = S().attempts.slice(-150);
    S().session = null;
    SM.examActive = false;
    SM.store.saveNow();
    if (auto) SM.ui.toast('Time is up — your examination was submitted automatically.', 'info', 5000);
    location.hash = '#/results/' + attemptId;
  }

  // ---------- setup view ----------
  function setupView(main, params, kind) {
    const st = S();
    const isExam = kind === 'exam';
    const presetType = params.type || '';
    const preset = params.preset || '';
    const scope = params.scope || '';
    const subj = SM.subjects;
    const types = Object.keys(SM.TYPE_LABELS);
    const counts = [10, 20, 30, 50, 100, 150, 200];
    const scopeSet = {}; scope.split(',').filter(Boolean).forEach(function (s) { scopeSet[s] = 1; });
    const anyScope = Object.keys(scopeSet).length > 0;
    let h = '<div class="page-head"><h1>' + (isExam ? I('clock') + ' Mock Examination' : presetType ? I('checksq') + ' ' + esc(SM.TYPE_LABELS[presetType]) + ' Practice' : I('checksq') + ' Practice Quiz') + '</h1><p class="muted">' + (isExam ? 'Build a timed, randomized exam. Answers and hints stay hidden until you submit.' : 'Choose what to practice. Practice Mode shows the answer and explanation right after each question.') + '</p></div>';
    h += '<form class="card setup" id="setup"><div class="setup-grid">';
    // scope tree
    h += '<fieldset class="scope"><legend>1. What to include</legend><div class="row-btns"><button type="button" class="btn xs ghost" data-s="all">Select all subjects</button><button type="button" class="btn xs ghost" data-s="none">Clear</button></div><div class="tree-sel">';
    subj.forEach(function (s) {
      const sOn = !anyScope || scopeSet['subject:' + s.id];
      h += '<details class="ts"' + (anyScope && !scopeSet['subject:' + s.id] && s.lessons.some(function (l) { return scopeSet['lesson:' + l.id] || l.subs.some(function (x) { return scopeSet['sub:' + x.id]; }); }) ? ' open' : '') + '><summary><label class="chk"><input type="checkbox" data-lvl="subject" value="' + s.id + '"' + (sOn ? ' checked' : '') + '> <span class="dot c-' + s.color + '"></span>' + esc(s.title) + ' <span class="muted">(' + s.qCount + ')</span></label></summary><div class="ts-in">';
      s.lessons.forEach(function (l) {
        const lOn = sOn || scopeSet['lesson:' + l.id];
        h += '<details class="ts"><summary><label class="chk"><input type="checkbox" data-lvl="lesson" data-parent="' + s.id + '" value="' + l.id + '"' + (lOn ? ' checked' : '') + '> ' + esc(l.n + ' — ' + l.title) + ' <span class="muted">(' + l.qCount + ')</span></label></summary><div class="ts-in">';
        l.subs.forEach(function (x) { h += '<label class="chk"><input type="checkbox" data-lvl="sub" data-parent="' + l.id + '" value="' + x.id + '"' + (lOn || scopeSet['sub:' + x.id] ? ' checked' : '') + '> ' + esc(x.title) + ' <span class="muted">(' + x.qCount + ')</span></label>'; });
        h += '</div></details>';
      });
      h += '</div></details>';
    });
    h += '</div></fieldset>';
    // options
    h += '<div class="opts"><fieldset><legend>2. Question types</legend><div class="chips-sel">' + types.map(function (t) { return '<label class="chk pill"><input type="checkbox" name="type" value="' + t + '"' + (!presetType || presetType === t || (presetType === 'tf' && t === 'mtf') || (presetType === 'mcq' && t === 'multi') ? ' checked' : '') + '> ' + SM.TYPE_LABELS[t] + '</label>'; }).join('') + '</div></fieldset>';
    h += '<fieldset><legend>3. Difficulty</legend><div class="chips-sel">' + [1, 2, 3].map(function (d) { return '<label class="chk pill"><input type="checkbox" name="diff" value="' + d + '" checked> ' + SM.DIFF_LABELS[d] + '</label>'; }).join('') + '</div></fieldset>';
    h += '<fieldset><legend>4. Question source</legend><select class="inp" name="source"><option value="all">All available questions</option><option value="unanswered"' + (preset === 'unanswered' ? ' selected' : '') + '>Unanswered questions only</option><option value="mistakes"' + (preset === 'mistakes' ? ' selected' : '') + '>Wrong answers only (unresolved)</option><option value="allmistakes">All questions I have ever missed</option><option value="due"' + (preset === 'due' ? ' selected' : '') + '>Due for spaced review</option><option value="weak"' + (preset === 'weak' ? ' selected' : '') + '>Weak topics</option><option value="bookmarked"' + (preset === 'bookmarked' ? ' selected' : '') + '>Bookmarked questions</option></select></fieldset>';
    h += '<fieldset><legend>5. Number of questions</legend><div class="row"><select class="inp" name="count">' + counts.map(function (c) { return '<option value="' + c + '"' + ((isExam ? 50 : (st.settings.defaultCount || 20)) === c ? ' selected' : '') + '>' + c + ' questions</option>'; }).join('') + '<option value="custom">Custom…</option><option value="all">All available</option></select><input class="inp" type="number" name="custom" min="1" placeholder="e.g. 75" hidden aria-label="Custom number of questions"></div></fieldset>';
    h += '<fieldset><legend>6. Mode</legend><div class="chips-sel">' + [['practice', 'Practice Mode', 'Immediate feedback, hints, lesson links'], ['exam', 'Exam Mode', 'No hints; answers shown after submitting'], ['endless', 'Endless Practice', 'Keeps going until you stop']].map(function (m) { return '<label class="chk pill radio"><input type="radio" name="mode" value="' + m[0] + '"' + ((isExam ? 'exam' : 'practice') === m[0] ? ' checked' : '') + '> <span><strong>' + m[1] + '</strong><small>' + m[2] + '</small></span></label>'; }).join('') + '</div></fieldset>';
    h += '<fieldset class="exam-only"><legend>7. Time limit & passing score</legend><div class="row"><select class="inp" name="minutes">' + [['0', 'Untimed'], ['15', '15 minutes'], ['30', '30 minutes'], ['45', '45 minutes'], ['60', '60 minutes'], ['90', '90 minutes'], ['120', '120 minutes'], ['custom', 'Custom…']].map(function (o) { return '<option value="' + o[0] + '"' + ((isExam ? '60' : '0') === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select><input class="inp" type="number" name="customMin" min="1" placeholder="minutes" hidden aria-label="Custom minutes"><label class="inline">Passing % <input class="inp sm" type="number" name="passing" min="1" max="100" value="75"></label></div></fieldset>';
    h += '<div class="pool-info" id="poolInfo" aria-live="polite"></div><div class="row end"><button type="submit" class="btn primary lg">' + I('play') + ' Start ' + (isExam ? 'Examination' : 'Quiz') + '</button></div></div></div></form>';
    main.innerHTML = h;
    const form = main.querySelector('#setup');
    const read = function () {
      const fd = new FormData(form);
      const subs = Array.from(form.querySelectorAll('input[data-lvl=sub]:checked')).map(function (i) { return i.value; });
      // compress scope: full lessons/subjects
      const sc = [];
      SM.subjects.forEach(function (s) {
        const allS = s.lessons.every(function (l) { return l.subs.every(function (x) { return subs.indexOf(x.id) >= 0; }); });
        if (allS) { sc.push('subject:' + s.id); return; }
        s.lessons.forEach(function (l) { if (l.subs.every(function (x) { return subs.indexOf(x.id) >= 0; })) sc.push('lesson:' + l.id); else l.subs.forEach(function (x) { if (subs.indexOf(x.id) >= 0) sc.push('sub:' + x.id); }); });
      });
      let count = fd.get('count'); if (count === 'custom') count = Number(fd.get('custom')) || 20;
      let minutes = fd.get('minutes'); minutes = minutes === 'custom' ? Number(fd.get('customMin')) || 0 : Number(minutes);
      const mode = fd.get('mode');
      return { scope: sc.join(','), types: fd.getAll('type'), diff: fd.getAll('diff').map(Number), source: fd.get('source'), count: count, mode: mode, minutes: mode === 'exam' ? minutes : (mode === 'practice' ? minutes : 0), passing: Number(fd.get('passing')) || 75, empty: !subs.length };
    };
    const refresh = function () {
      const o = read();
      form.querySelector('[name=custom]').hidden = form.querySelector('[name=count]').value !== 'custom';
      form.querySelector('[name=customMin]').hidden = form.querySelector('[name=minutes]').value !== 'custom';
      const mode = o.mode;
      form.querySelector('.exam-only legend').textContent = mode === 'exam' ? '7. Time limit & passing score' : '7. Optional timer & passing score';
      const n = o.empty ? 0 : pool(o).length;
      main.querySelector('#poolInfo').innerHTML = '<strong>' + n + '</strong> question' + (n === 1 ? '' : 's') + ' match your selection.' + (o.count !== 'all' && n && Number(o.count) > n ? ' The quiz will use all ' + n + ' (no repeats).' : '') + (mode === 'endless' ? ' Endless mode shows unseen and previously missed questions first.' : '');
    };
    form.addEventListener('change', function (e) {
      const t = e.target;
      if (t.matches('input[data-lvl]')) {
        const lvl = t.getAttribute('data-lvl');
        if (lvl === 'subject') form.querySelectorAll('input[data-parent="' + t.value + '"]').forEach(function (l) { l.checked = t.checked; form.querySelectorAll('input[data-parent="' + l.value + '"]').forEach(function (x) { x.checked = t.checked; }); });
        if (lvl === 'lesson') form.querySelectorAll('input[data-parent="' + t.value + '"]').forEach(function (x) { x.checked = t.checked; });
        // update parents' checked/indeterminate state
        form.querySelectorAll('input[data-lvl=lesson]').forEach(function (l) { const ch = form.querySelectorAll('input[data-parent="' + l.value + '"]'); const on = Array.from(ch).filter(function (c) { return c.checked; }).length; l.checked = on === ch.length; l.indeterminate = on > 0 && on < ch.length; });
        form.querySelectorAll('input[data-lvl=subject]').forEach(function (s) { const ch = form.querySelectorAll('input[data-parent="' + s.value + '"]'); const on = Array.from(ch).filter(function (c) { return c.checked || c.indeterminate; }).length; const full = Array.from(ch).filter(function (c) { return c.checked; }).length; s.checked = full === ch.length; s.indeterminate = on > 0 && full < ch.length; });
      }
      refresh();
    });
    form.addEventListener('input', refresh);
    main.querySelectorAll('[data-s]').forEach(function (b) { b.addEventListener('click', function () { const on = b.getAttribute('data-s') === 'all'; form.querySelectorAll('input[data-lvl]').forEach(function (i) { i.checked = on; i.indeterminate = false; }); refresh(); }); });
    // sync initial parent state
    form.dispatchEvent(new Event('change'));
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const o = read();
      if (o.empty) { SM.ui.toast('Select at least one subject, lesson or subtopic.', 'error'); return; }
      if (!o.types.length || !o.diff.length) { SM.ui.toast('Select at least one question type and difficulty.', 'error'); return; }
      o.title = (o.mode === 'exam' ? 'Mock Examination' : o.mode === 'endless' ? 'Endless Practice' : 'Practice Quiz') + ' — ' + describeScope(o.scope);
      if (S().session) {
        SM.ui.confirm('Replace unfinished quiz?', 'You have an unfinished quiz or exam. Starting a new one will discard it.', 'Start new', true).then(function (ok) { if (ok) { S().session = null; start(o); } });
      } else start(o);
    });
  }

  function describeScope(scope) {
    const parts = String(scope || '').split(',').filter(Boolean);
    if (!parts.length) return 'All subjects';
    const subjects = parts.filter(function (p) { return p.indexOf('subject:') === 0; });
    if (subjects.length === SM.subjects.length) return 'All subjects';
    if (parts.length === 1) { const p = parts[0].split(':'); if (p[0] === 'subject') return SM.subjectMap[p[1]].title; if (p[0] === 'lesson') return SM.lessonMap[p[1]].title; return SM.subMap[p[1]].title; }
    const subjSet = {}; parts.forEach(function (p) { const k = p.split(':'); const sid = k[0] === 'subject' ? k[1] : k[0] === 'lesson' ? SM.lessonMap[k[1]].subjectId : SM.subMap[k[1]].subjectId; subjSet[sid] = 1; });
    const ids = Object.keys(subjSet);
    return ids.length > 1 ? 'Mixed subjects (' + ids.map(function (i) { return SM.subjectMap[i].short; }).join(', ') + ')' : SM.subjectMap[ids[0]].title + ' (selected topics)';
  }
  SM.describeScope = describeScope;

  // ---------- quiz view ----------
  function quizView(main) {
    const sess = S().session;
    if (!sess) { main.innerHTML = '<div class="empty card">' + I('checksq') + '<h2>No quiz in progress</h2><p>Start a practice quiz or a mock examination.</p><div class="row center"><a class="btn primary" href="#/practice">Practice Quiz</a><a class="btn" href="#/exam">Mock Exam</a></div></div>'; return; }
    SM.examActive = sess.mode === 'exam';
    sess.lastTick = Date.now();
    render();
    clearInterval(timerHandle);
    timerHandle = setInterval(function () {
      if (!document.getElementById('quiz')) { clearInterval(timerHandle); timerHandle = null; return; }
      updateTimer();
    }, 1000);

    function cur() { return SM.qMap[sess.qids[sess.idx]]; }
    function answeredCount() { return sess.qids.filter(function (id) { const q = SM.qMap[id]; return q && !SM.qr.grade(q, sess.resp[id]).empty; }).length; }
    function updateTimer() {
      const t = main.querySelector('#qtimer'); if (!t) return;
      if (sess.deadline) {
        const left = Math.max(0, Math.round((sess.deadline - Date.now()) / 1000));
        t.textContent = SM.ui.fmtTime(left).replace(/^(\d+)s$/, '0m $1s');
        t.classList.toggle('warn', left <= 300); t.classList.toggle('crit', left <= 60);
        if (left <= 0) { finish(sess, true); }
      } else t.textContent = SM.ui.fmtTime((Date.now() - sess.start) / 1000);
    }
    function save() { SM.store.save(); }
    function go(i) { tick(sess); sess.idx = Math.max(0, Math.min(sess.qids.length - 1, i)); save(); render(); const m = main.querySelector('.q-card'); if (m) m.focus({ preventScroll: false }); }

    function render() {
      const q = cur();
      if (!q) { finish(sess); return; }
      const isPractice = sess.mode !== 'exam';
      const done = sess.done[q.id];
      const total = sess.mode === 'endless' ? sess.qids.length : sess.qids.length;
      const answered = answeredCount();
      const bm = !!S().bookmarks['q:' + q.id];
      const flagged = !!sess.flags[q.id];
      let h = '<div id="quiz" class="quiz ' + sess.mode + '">';
      h += '<div class="quiz-top card"><div class="qt-l"><h1 class="qt-title">' + esc(sess.title) + '</h1><span class="badge mode-' + sess.mode + '">' + (sess.mode === 'exam' ? 'Exam Mode' : sess.mode === 'endless' ? 'Endless Practice' : 'Practice Mode') + '</span></div>';
      h += '<div class="qt-r"><span class="qcount">Question <strong>' + (sess.idx + 1) + '</strong> of ' + (sess.mode === 'endless' ? total + ' so far (' + sess.poolSize + ' available)' : total) + '</span><span class="qanswered">' + answered + ' answered · ' + (total - answered) + ' unanswered</span><span class="timer" aria-live="off">' + I('clock') + ' <span id="qtimer">—</span>' + (sess.deadline ? ' left' : '') + '</span></div>';
      h += '<div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + answered + '" aria-label="Answered questions"><span style="width:' + (total ? 100 * answered / total : 0) + '%"></span></div></div>';
      h += '<div class="quiz-body"><section class="q-card card" tabindex="-1" aria-label="Question ' + (sess.idx + 1) + '"><div id="qmount"></div><div id="qfb">' + (done && isPractice ? SM.qr.feedback(q, sess.resp[q.id], done, { allWhy: true }) : '') + '</div>';
      if (sess.hints[q.id] && isPractice && !done) h += '<div class="hint-box">' + I('bulb') + ' <strong>Hint:</strong> ' + esc(SM.qr.hint(q)) + '</div>';
      h += '<div class="q-actions">';
      h += '<button class="btn" data-a="prev"' + (sess.idx === 0 ? ' disabled' : '') + '>' + I('left') + ' Previous</button>';
      if (isPractice && !done) h += '<button class="btn primary" data-a="submit">' + I('check') + ' Submit Answer</button>';
      if (!(isPractice && done)) h += '<button class="btn ghost" data-a="skip">Skip</button>';
      h += '<button class="btn" data-a="next">' + (sess.mode === 'endless' && sess.idx === sess.qids.length - 1 ? 'Next question' : 'Next') + ' ' + I('chevron') + '</button>';
      h += '<span class="spacer"></span>';
      h += '<button class="btn ghost' + (flagged ? ' on' : '') + '" data-a="flag" aria-pressed="' + flagged + '">' + I('flag') + ' ' + (flagged ? 'Flagged' : 'Flag') + '</button>';
      h += '<button class="btn ghost' + (bm ? ' on' : '') + '" data-a="bm" aria-pressed="' + bm + '">' + I('bookmark') + ' ' + (bm ? 'Bookmarked' : 'Bookmark') + '</button>';
      if (isPractice) { h += '<button class="btn ghost" data-a="hint"' + (done ? ' disabled' : '') + '>' + I('bulb') + ' Hint</button><a class="btn ghost" href="#/lesson/' + q.lessonId + '?s=' + q.s + '" target="_self" data-a="lesson">' + I('book') + ' Related lesson</a>'; }
      h += '</div><div class="q-actions final">' + (sess.mode === 'endless' ? '<button class="btn danger" data-a="finish">Stop & see results</button>' : '<button class="btn ' + (sess.mode === 'exam' ? 'primary' : '') + '" data-a="finish">' + (sess.mode === 'exam' ? 'Submit Examination' : 'Finish Quiz') + '</button>') + '<button class="btn ghost" data-a="quit">Discard</button></div></section>';
      // navigator
      h += '<aside class="navigator card" aria-label="Question navigator"><h2>Navigator</h2><div class="nav-legend"><span><i class="n-ans"></i>Answered</span><span><i class="n-flag"></i>Flagged</span>' + (isPractice ? '<span><i class="n-ok"></i>Correct</span><span><i class="n-bad"></i>Wrong</span>' : '') + '</div><div class="nav-grid">';
      sess.qids.forEach(function (id, i) {
        const qq = SM.qMap[id]; const ans = qq && !SM.qr.grade(qq, sess.resp[id]).empty; const d = sess.done[id];
        const cls = [i === sess.idx ? 'cur' : '', ans ? 'ans' : '', sess.flags[id] ? 'flag' : '', isPractice && d ? (d.ok ? 'ok' : 'bad') : ''].join(' ');
        h += '<button class="nav-b ' + cls + '" data-go="' + i + '" aria-label="Question ' + (i + 1) + (ans ? ', answered' : ', unanswered') + (sess.flags[id] ? ', flagged' : '') + (isPractice && d ? (d.ok ? ', correct' : ', incorrect') : '') + '"' + (i === sess.idx ? ' aria-current="true"' : '') + '>' + (i + 1) + '</button>';
      });
      h += '</div><div class="nav-jump"><button class="btn xs ghost" data-a="nextUn">Next unanswered</button><button class="btn xs ghost" data-a="nextFlag">Next flagged</button></div>' + (sess.exhausted ? '<p class="small ok-text">All available questions in this selection have been shown.</p>' : '') + '</aside></div></div>';
      main.innerHTML = h;
      SM.qr.mount(main.querySelector('#qmount'), q, { resp: sess.resp[q.id], locked: isPractice && !!done, reveal: isPractice && !!done, seed: sess.id + q.id, onChange: function (v, silent) { sess.resp[q.id] = v; save(); if (!silent) updateNav(); } });
      updateTimer();
      bindActions();
    }
    function updateNav() {
      const ans = answeredCount(); const total = sess.qids.length;
      const a = main.querySelector('.qanswered'); if (a) a.textContent = ans + ' answered · ' + (total - ans) + ' unanswered';
      const p = main.querySelector('.progress span'); if (p) p.style.width = (100 * ans / total) + '%';
      const b = main.querySelector('.nav-b.cur'); const q = cur(); if (b && q) b.classList.toggle('ans', !SM.qr.grade(q, sess.resp[q.id]).empty);
    }
    function submitCurrent() {
      const q = cur(); if (sess.done[q.id]) return;
      const r = sess.resp[q.id];
      const g = SM.qr.grade(q, r);
      if (g.empty) { SM.ui.toast('Enter or choose an answer first (or use Skip).', 'info'); return; }
      if (g.invalid) { SM.ui.toast('Please enter a valid number.', 'error'); return; }
      sess.done[q.id] = g;
      SM.progress.recordAnswer(q, g.ok, r, sess.id);
      if (S().settings.sound) beep(g.ok);
      save(); render();
      const fb = main.querySelector('#qfb'); if (fb) fb.scrollIntoView({ block: 'nearest', behavior: S().settings.reduceMotion ? 'auto' : 'smooth' });
    }
    function next() {
      if (sess.mode === 'endless' && sess.idx === sess.qids.length - 1) {
        if (!sess.done[cur().id] && !SM.qr.grade(cur(), sess.resp[cur().id]).empty) { submitCurrent(); return; }
        if (!nextEndless(sess)) { save(); render(); SM.ui.toast('You have answered every available question in this selection.', 'success', 4000); return; }
      }
      if (sess.idx < sess.qids.length - 1) go(sess.idx + 1);
      else SM.ui.toast('This is the last question. Use "' + (sess.mode === 'exam' ? 'Submit Examination' : 'Finish Quiz') + '" when you are done.', 'info');
    }
    function bindActions() {
      main.querySelector('.q-card').addEventListener('click', onAction);
      main.querySelector('.navigator').addEventListener('click', onAction);
    }
    function onAction(e) {
      const b = e.target.closest('[data-a],[data-go]'); if (!b) return;
      if (b.hasAttribute('data-go')) { go(Number(b.getAttribute('data-go'))); return; }
      const a = b.getAttribute('data-a'); const q = cur();
      if (a === 'prev') go(sess.idx - 1);
      else if (a === 'next') next();
      else if (a === 'skip') { delete sess.resp[q.id]; next(); }
      else if (a === 'submit') submitCurrent();
      else if (a === 'flag') { sess.flags[q.id] = !sess.flags[q.id]; if (!sess.flags[q.id]) delete sess.flags[q.id]; save(); render(); }
      else if (a === 'bm') { SM.bookmarks.toggle('q:' + q.id, { type: 'Question', title: q.q.slice(0, 120), route: '#/bank?q=' + q.id, sid: q.subjectId }); render(); }
      else if (a === 'hint') { sess.hints[q.id] = true; save(); render(); }
      else if (a === 'lesson') { tick(sess); save(); }
      else if (a === 'nextUn' || a === 'nextFlag') {
        const n = sess.qids.length;
        for (let k = 1; k <= n; k++) { const i = (sess.idx + k) % n; const id = sess.qids[i]; const qq = SM.qMap[id]; if (a === 'nextFlag' ? sess.flags[id] : SM.qr.grade(qq, sess.resp[id]).empty) { go(i); return; } }
        SM.ui.toast(a === 'nextFlag' ? 'No flagged questions.' : 'All questions are answered.', 'info');
      }
      else if (a === 'finish') {
        const un = sess.qids.length - answeredCount();
        const fl = Object.keys(sess.flags).length;
        if (sess.mode === 'endless') { finish(sess); return; }
        const pendingPractice = sess.mode === 'practice' ? sess.qids.filter(function (id) { return !sess.done[id] && !SM.qr.grade(SM.qMap[id], sess.resp[id]).empty; }).length : 0;
        const msg = (un ? un + ' question' + (un > 1 ? 's are' : ' is') + ' unanswered and will be marked incorrect. ' : '') + (fl ? fl + ' question' + (fl > 1 ? 's are' : ' is') + ' flagged for review. ' : '') + (pendingPractice ? pendingPractice + ' answered question(s) were not submitted yet; they will be graded now. ' : '') + 'Submit now?';
        if (un || fl || pendingPractice) SM.ui.confirm(sess.mode === 'exam' ? 'Submit examination?' : 'Finish quiz?', msg, 'Submit', !!un).then(function (ok) { if (ok) finish(sess); });
        else finish(sess);
      }
      else if (a === 'quit') SM.ui.confirm('Discard this ' + (sess.mode === 'exam' ? 'examination' : 'quiz') + '?', 'Your answers in this session will not be saved as an attempt. Answers already submitted in practice mode stay in your history.', 'Discard', true).then(function (ok) { if (ok) { S().session = null; SM.examActive = false; clearInterval(timerHandle); SM.store.saveNow(); location.hash = '#/dashboard'; } });
    }
    // keyboard
    SM.keyHandler = function (e) {
      if (!document.getElementById('quiz')) return false;
      const k = e.key;
      const q = cur(); if (!q) return false;
      if (/^[1-9]$/.test(k)) { const inputs = main.querySelectorAll('#qmount input[type=radio], #qmount input[type=checkbox]'); const inp = inputs[Number(k) - 1]; if (inp && !inp.disabled) { inp.click(); return true; } return false; }
      if (k === 'Enter') { if (sess.mode !== 'exam' && !sess.done[q.id]) submitCurrent(); else next(); return true; }
      if (k === 'ArrowRight') { next(); return true; }
      if (k === 'ArrowLeft') { if (sess.idx > 0) go(sess.idx - 1); return true; }
      if (k === 'f' || k === 'F') { main.querySelector('[data-a=flag]').click(); return true; }
      if (k === 'b' || k === 'B') { main.querySelector('[data-a=bm]').click(); return true; }
      if ((k === 'h' || k === 'H') && sess.mode !== 'exam') { const hb = main.querySelector('[data-a=hint]'); if (hb && !hb.disabled) hb.click(); return true; }
      return false;
    };
  }

  function beep(ok) {
    try { const C = window.AudioContext || window.webkitAudioContext; const ctx = new C(); const o = ctx.createOscillator(); const g = ctx.createGain(); o.frequency.value = ok ? 880 : 220; g.gain.value = 0.06; o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + 0.15); } catch (e) { }
  }
  SM.beep = beep;

  // ---------- results ----------
  function resultsView(main, attemptId, params) {
    const att = S().attempts.find(function (a) { return a.id === attemptId; });
    if (!att) { main.innerHTML = '<div class="empty card"><h2>Result not found</h2><p>This attempt may have been removed.</p><a class="btn" href="#/analytics">View history</a></div>'; return; }
    const filter = params.f || 'all';
    const page = Number(params.p || 1);
    const groupBy = function (keyFn, labelFn) {
      const m = {};
      att.items.forEach(function (it) { const q = SM.qMap[it.qid]; if (!q) return; const k = keyFn(q); const g = m[k] || { label: labelFn(q), n: 0, c: 0 }; g.n++; if (it.ok) g.c++; m[k] = g; });
      return Object.keys(m).map(function (k) { return m[k]; });
    };
    const bar = function (g) { const p = g.n ? Math.round(100 * g.c / g.n) : 0; return '<div class="brow"><span class="bl">' + esc(g.label) + '</span><span class="bbar" role="img" aria-label="' + p + ' percent"><i style="width:' + p + '%" class="' + (p >= 75 ? 'good' : p >= 50 ? 'mid' : 'low') + '"></i></span><span class="bv">' + g.c + '/' + g.n + ' · ' + p + '%</span></div>'; };
    let h = '<div class="page-head"><h1>' + I('chart') + ' Results</h1><p class="muted">' + esc(att.title) + ' · ' + SM.ui.fmtDate(att.ts) + (att.autoSubmitted ? ' · auto-submitted when time expired' : '') + '</p></div>';
    h += '<div class="card result-sum ' + (att.passed ? 'pass' : 'fail') + '"><div class="rs-ring">' + SM.ui.ring(att.pct, 110, 'Score ' + att.pct + '%') + '</div><div class="rs-stats">';
    h += '<div class="big-score">' + att.correct + ' / ' + att.n + ' <span>(' + att.pct + '%)</span></div><div class="pf">' + (att.passed ? I('check') + ' PASSED' : I('x') + ' NOT PASSED') + ' — passing score ' + att.passing + '%</div>';
    h += '<dl class="kv"><div><dt>Correct</dt><dd class="ok-text">' + att.correct + '</dd></div><div><dt>Incorrect</dt><dd class="bad-text">' + att.wrong + '</dd></div><div><dt>Unanswered</dt><dd>' + att.skipped + '</dd></div><div><dt>Partial-credit score</dt><dd>' + att.score + ' (' + att.partialPct + '%)</dd></div><div><dt>Time spent</dt><dd>' + SM.ui.fmtTime(att.time) + '</dd></div><div><dt>Avg. time / question</dt><dd>' + SM.ui.fmtTime(att.n ? att.time / att.n : 0) + '</dd></div></dl></div></div>';
    h += '<div class="row wrap actions-bar no-print"><button class="btn primary" data-r="retake">' + I('repeat') + ' Retake (new version)</button><button class="btn" data-r="retry"' + (att.correct === att.n ? ' disabled' : '') + '>' + I('xcircle') + ' Retry incorrect</button><a class="btn" href="#/mistakes?attempt=' + att.id + '">' + I('xcircle') + ' Mistakes from this attempt</a><button class="btn" data-r="weak">' + I('target') + ' Review weak topics</button><button class="btn" data-r="save">' + I('download') + ' Save results</button><button class="btn" data-r="print">' + I('printer') + ' Print</button><a class="btn ghost" href="#/dashboard">' + I('home') + ' Dashboard</a></div>';
    h += '<div class="grid2"><section class="card"><h2>Performance by lesson</h2>' + groupBy(function (q) { return q.lessonId; }, function (q) { const l = SM.lessonMap[q.lessonId]; return SM.subjectMap[q.subjectId].short + ' · ' + l.title; }).map(bar).join('') + '</section><section class="card"><h2>Performance by subtopic</h2>' + groupBy(function (q) { return q.s; }, function (q) { return SM.subMap[q.s].title; }).map(bar).join('') + '</section><section class="card"><h2>By difficulty</h2>' + groupBy(function (q) { return q.d; }, function (q) { return SM.DIFF_LABELS[q.d]; }).map(bar).join('') + '</section><section class="card"><h2>By question type</h2>' + groupBy(function (q) { return q.type; }, function (q) { return SM.TYPE_LABELS[q.type]; }).map(bar).join('') + '</section></div>';
    // answer review
    const fl = { all: function () { return true; }, correct: function (i) { return i.ok; }, incorrect: function (i) { return !i.ok && !i.empty; }, unanswered: function (i) { return i.empty; }, flagged: function (i) { return i.flagged; } };
    const list = att.items.map(function (it, i) { return { it: it, i: i }; }).filter(function (x) { return fl[filter](x.it); });
    const per = 20; const pages = Math.max(1, Math.ceil(list.length / per));
    h += '<section class="card review"><div class="row wrap"><h2>Answer review</h2><span class="spacer"></span><div class="seg" role="tablist" aria-label="Filter answers">' + [['all', 'All'], ['correct', 'Correct'], ['incorrect', 'Incorrect'], ['unanswered', 'Unanswered'], ['flagged', 'Flagged']].map(function (f) { return '<a role="tab" aria-selected="' + (filter === f[0]) + '" class="seg-b' + (filter === f[0] ? ' on' : '') + '" href="#/results/' + att.id + '?f=' + f[0] + '">' + f[1] + ' (' + att.items.filter(fl[f[0]]).length + ')</a>'; }).join('') + '</div></div>';
    if (!list.length) h += '<p class="muted">No questions in this filter.</p>';
    list.slice((page - 1) * per, page * per).forEach(function (x) {
      const it = x.it; const q = SM.qMap[it.qid]; if (!q) return;
      h += '<article class="rev-item ' + (it.ok ? 'ok' : it.empty ? 'skip' : 'bad') + '"><div class="rev-h"><span class="rev-n">#' + (x.i + 1) + '</span>' + (it.ok ? '<span class="tagc">' + I('check') + ' Correct</span>' : it.empty ? '<span class="tagn">' + I('info') + ' Unanswered</span>' : '<span class="tagw">' + I('x') + ' Incorrect</span>') + (it.flagged ? '<span class="tagn">' + I('flag') + ' Flagged</span>' : '') + '<span class="muted small">' + SM.ui.fmtTime(it.t) + '</span></div><div class="rev-q" data-qid="' + q.id + '" data-resp="' + esc(JSON.stringify(it.resp)) + '"></div>' + SM.qr.feedback(q, it.resp, null, { always: true, allWhy: true }) + '</article>';
    });
    if (pages > 1) h += '<nav class="pager" aria-label="Review pages">' + Array.from({ length: pages }, function (_, i) { return '<a class="btn xs' + (i + 1 === page ? ' primary' : ' ghost') + '" href="#/results/' + att.id + '?f=' + filter + '&p=' + (i + 1) + '">' + (i + 1) + '</a>'; }).join('') + '</nav>';
    h += '</section>';
    main.innerHTML = h;
    main.querySelectorAll('.rev-q').forEach(function (el) { const q = SM.qMap[el.getAttribute('data-qid')]; let r = null; try { r = JSON.parse(el.getAttribute('data-resp')); } catch (e) { } SM.qr.mount(el, q, { resp: r, locked: true, reveal: true, seed: att.id + q.id }); });
    main.querySelector('.actions-bar').addEventListener('click', function (e) {
      const b = e.target.closest('[data-r]'); if (!b) return;
      const a = b.getAttribute('data-r');
      const o = Object.assign({}, att.opts || {});
      if (a === 'retake') { o.title = att.title; start(o); }
      else if (a === 'retry') { const ids = att.items.filter(function (i) { return !i.ok; }).map(function (i) { return i.qid; }); start({ source: 'attempt', qids: ids, count: 'all', mode: 'practice', title: 'Retry incorrect — ' + att.title, types: [], diff: [] }); }
      else if (a === 'weak') { const w = att.items.filter(function (i) { return !i.ok; }).map(function (i) { return SM.qMap[i.qid]; }).filter(Boolean); if (!w.length) { SM.ui.toast('No weak topics in this attempt — well done!', 'success'); return; } const counts = {}; w.forEach(function (q) { counts[q.s] = (counts[q.s] || 0) + 1; }); const top = Object.keys(counts).sort(function (x, y) { return counts[y] - counts[x]; })[0]; location.hash = '#/lesson/' + SM.subMap[top].lessonId + '?s=' + top; }
      else if (a === 'save') {
        const lines = ['StudyMaster — ' + att.title, 'Date: ' + new Date(att.ts).toLocaleString(), 'Score: ' + att.correct + '/' + att.n + ' (' + att.pct + '%) — ' + (att.passed ? 'PASSED' : 'NOT PASSED') + ' (passing ' + att.passing + '%)', 'Time: ' + SM.ui.fmtTime(att.time), ''];
        att.items.forEach(function (it, i) { const q = SM.qMap[it.qid]; if (!q) return; lines.push((i + 1) + '. [' + (it.ok ? 'CORRECT' : it.empty ? 'UNANSWERED' : 'INCORRECT') + '] ' + q.q.replace(/\n/g, ' ')); lines.push('   Your answer: ' + SM.qr.describeResponse(q, it.resp)); lines.push('   Correct answer: ' + SM.qr.correctText(q)); lines.push('   Explanation: ' + q.why); lines.push('   Source: ' + SM.ui.refText(q.subjectId, q.ref)); lines.push(''); });
        SM.ui.download('StudyMaster-results-' + SM.today(att.ts) + '.txt', lines.join('\n'), 'text/plain');
      }
      else if (a === 'print') window.print();
    });
  }

  SM.quiz = { setupView: setupView, quizView: quizView, resultsView: resultsView, start: start, finish: finish, pool: pool };
})();
