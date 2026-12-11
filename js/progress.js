/* Progress tracking: answer recording, spaced repetition, mastery, analytics helpers, adaptive recommendations. */
(function () {
  'use strict';
  const SM = window.SM;
  const DAY = 86400000;
  const S = function () { return SM.store.state; };

  // ---------- spaced repetition ----------
  // wrong -> review in this session (due now); difficult -> 1 day; correct streak 1 -> 3d, 2 -> 7d, 3+ -> 14d then doubles (max 60d)
  function nextInterval(streak, ok, difficult) {
    if (!ok) return 0;
    if (difficult) return 1;
    if (streak <= 1) return 3;
    if (streak === 2) return 7;
    if (streak === 3) return 14;
    return Math.min(60, 14 * Math.pow(2, streak - 3));
  }
  SM.nextInterval = nextInterval;

  SM.progress = {
    recordAnswer: function (q, ok, resp, attemptId, opts) {
      const st = S();
      const now = Date.now();
      const s = st.qstats[q.id] || { n: 0, c: 0, streak: 0 };
      s.n++; if (ok) s.c++;
      s.last = now; s.lastOk = ok;
      s.streak = ok ? (s.streak || 0) + 1 : 0;
      s.ivl = nextInterval(s.streak, ok, opts && opts.difficult);
      s.due = now + s.ivl * DAY;
      st.qstats[q.id] = s;
      const day = SM.today();
      const a = st.activity[day] || { q: 0, c: 0, cards: 0 };
      a.q++; if (ok) a.c++;
      st.activity[day] = a;
      if (!ok) {
        const m = st.mistakes[q.id] || { count: 0, first: now, history: [] };
        m.count++; m.last = now; m.resolved = false;
        m.history.push({ ts: now, resp: SM.qr ? SM.qr.describeResponse(q, resp) : String(resp), attemptId: attemptId || null });
        if (m.history.length > 20) m.history = m.history.slice(-20);
        st.mistakes[q.id] = m;
      } else if (st.mistakes[q.id] && !st.mistakes[q.id].resolved) {
        st.mistakes[q.id].resolved = true; st.mistakes[q.id].resolvedAt = now;
      }
      SM.store.save();
    },
    recordCard: function (card, rating) {
      // rating: 'know' | 'learning' | 'difficult' | 'again'
      const st = S();
      const now = Date.now();
      const c = st.cards[card.id] || { seen: 0, ok: 0, fail: 0, streak: 0 };
      c.seen++; c.last = now;
      if (rating === 'know') { c.ok++; c.streak = (c.streak || 0) + 1; }
      else { c.fail++; c.streak = 0; }
      c.state = rating;
      c.ivl = rating === 'know' ? nextInterval(c.streak, true) : rating === 'difficult' ? 1 : 0;
      c.due = now + c.ivl * DAY;
      st.cards[card.id] = c;
      const day = SM.today();
      const a = st.activity[day] || { q: 0, c: 0, cards: 0 };
      a.cards++;
      st.activity[day] = a;
      if (rating !== 'know') {
        const key = 'card:' + card.id;
        const m = st.mistakes[key] || { count: 0, first: now, history: [], card: true };
        m.count++; m.last = now; m.resolved = false; m.history.push({ ts: now, resp: 'Marked "' + rating + '"' });
        if (m.history.length > 20) m.history = m.history.slice(-20);
        st.mistakes[key] = m;
      } else if (st.mistakes['card:' + card.id]) { st.mistakes['card:' + card.id].resolved = true; }
      SM.store.save();
    },
    markRead: function (lid, stid, field, val) {
      const st = S();
      const r = st.read[lid] || { subs: {} };
      r.subs = r.subs || {};
      const s = r.subs[stid] || {};
      s[field] = val; s.ts = Date.now();
      r.subs[stid] = s; r.last = Date.now();
      st.read[lid] = r;
      SM.store.save();
    },
    touchLesson: function (lid) {
      const st = S();
      st.recent = [lid].concat(st.recent.filter(function (x) { return x !== lid; })).slice(0, 8);
      const r = st.read[lid] || { subs: {} }; r.last = Date.now(); st.read[lid] = r;
      SM.store.save();
    }
  };

  // ---------- statistics ----------
  function qsFor(filter) { return SM.questions.filter(filter); }
  function statOf(list) {
    const st = S();
    let attempted = 0, lastOk = 0, n = 0, c = 0;
    list.forEach(function (q) { const s = st.qstats[q.id]; if (s) { attempted++; n += s.n; c += s.c; if (s.lastOk) lastOk++; } });
    return { total: list.length, attempted: attempted, lastOk: lastOk, n: n, c: c, acc: n ? c / n : null, coverage: list.length ? attempted / list.length : 0 };
  }
  SM.statOf = statOf;

  function cardStat(list) {
    const st = S(); let known = 0, seen = 0;
    list.forEach(function (c) { const x = st.cards[c.id]; if (x) { seen++; if (x.state === 'know') known++; } });
    return { total: list.length, seen: seen, known: known };
  }

  function readStat(subs) {
    const st = S(); let read = 0, und = 0;
    subs.forEach(function (s) { const r = st.read[s.lessonId]; const x = r && r.subs && r.subs[s.id]; if (x && x.read) read++; if (x && x.understood) und++; });
    return { total: subs.length, read: read, understood: und };
  }

  SM.LEVELS = ['Not Started', 'Learning', 'Practicing', 'Improving', 'Nearly Mastered', 'Mastered'];
  // Mastery 0..100 using distinct-question correctness (not raw repetitions), coverage, reading and flashcards
  function mastery(qlist, cards, subs) {
    const q = statOf(qlist), c = cardStat(cards), r = readStat(subs);
    if (!q.attempted && !c.seen && !r.read) return { score: 0, level: 0, q: q, c: c, r: r };
    const qScore = q.total ? q.lastOk / q.total : 0;                // distinct questions currently answered correctly
    const cScore = c.total ? c.known / c.total : 0;
    const rScore = r.total ? (r.read + r.understood) / (2 * r.total) : 0;
    let score = Math.round(100 * (0.6 * qScore + 0.2 * cScore + 0.2 * rScore));
    if (q.coverage < 0.7 && score > 84) score = 84;                   // cannot be Mastered without broad coverage
    let level = score === 0 ? 1 : score < 25 ? 1 : score < 45 ? 2 : score < 65 ? 3 : score < 85 ? 4 : 5;
    return { score: score, level: level, q: q, c: c, r: r };
  }
  SM.masteryOf = function (kind, id) {
    if (kind === 'subject') { const s = SM.subjectMap[id]; const subs = []; s.lessons.forEach(function (l) { subs.push.apply(subs, l.subs); }); return mastery(qsFor(function (q) { return q.subjectId === id; }), SM.cards.filter(function (c) { return c.subjectId === id; }), subs); }
    if (kind === 'lesson') { const l = SM.lessonMap[id]; return mastery(qsFor(function (q) { return q.lessonId === id; }), SM.cards.filter(function (c) { return c.lessonId === id; }), l.subs); }
    const st = SM.subMap[id]; return mastery(qsFor(function (q) { return q.s === id; }), SM.cards.filter(function (c) { return c.s === id; }), [st]);
  };

  SM.overall = function () {
    const st = S();
    const q = statOf(SM.questions);
    const exams = st.attempts.filter(function (a) { return a.n > 0; });
    const avg = exams.length ? exams.reduce(function (t, a) { return t + a.pct; }, 0) / exams.length : null;
    const time = Object.keys(st.time).reduce(function (t, k) { return t + st.time[k]; }, 0);
    let mastered = 0;
    SM.subjects.forEach(function (s) { s.lessons.forEach(function (l) { if (SM.masteryOf('lesson', l.id).level === 5) mastered++; }); });
    const allSubs = []; SM.subjects.forEach(function (s) { s.lessons.forEach(function (l) { allSubs.push.apply(allSubs, l.subs); }); });
    const rs = readStat(allSubs);
    const progress = Math.round(100 * (0.5 * (q.total ? q.attempted / q.total : 0) + 0.3 * (rs.total ? rs.read / rs.total : 0) + 0.2 * (SM.cards.length ? cardStat(SM.cards).seen / SM.cards.length : 0)));
    return { q: q, avg: avg, time: time, streak: SM.streak(), mastered: mastered, progress: progress, attempts: exams.length };
  };

  SM.streak = function () {
    const st = S(); let n = 0; const d = new Date();
    const active = function (k) { const a = st.activity[k]; return (a && (a.q || a.cards)) || (st.time[k] || 0) >= 60; };
    if (!active(SM.today(d))) d.setDate(d.getDate() - 1);
    while (active(SM.today(d))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  };

  // ---------- due / weak / recommendations ----------
  SM.dueQuestions = function () {
    const st = S(); const now = Date.now();
    return SM.questions.filter(function (q) { const s = st.qstats[q.id]; return s && s.due !== undefined && s.due <= now; });
  };
  SM.dueCards = function () {
    const st = S(); const now = Date.now();
    return SM.cards.filter(function (c) { const s = st.cards[c.id]; return s && s.due !== undefined && s.due <= now; });
  };
  SM.openMistakes = function () {
    const st = S();
    return Object.keys(st.mistakes).filter(function (k) { return !st.mistakes[k].resolved; });
  };

  SM.weakAreas = function (limit) {
    const out = [];
    SM.subjects.forEach(function (s) { s.lessons.forEach(function (l) { l.subs.forEach(function (st) {
      const q = statOf(SM.questions.filter(function (x) { return x.s === st.id; }));
      if (q.n >= 3 && q.acc !== null && q.acc < 0.7) out.push({ kind: 'sub', st: st, les: l, subj: s, acc: q.acc, n: q.n });
    }); }); });
    out.sort(function (a, b) { return a.acc - b.acc; });
    return out.slice(0, limit || 6);
  };

  SM.typeAccuracy = function () {
    const res = {};
    SM.questions.forEach(function (q) { const s = S().qstats[q.id]; if (!s) return; const r = res[q.type] || { n: 0, c: 0 }; r.n += s.n; r.c += s.c; res[q.type] = r; });
    return res;
  };

  SM.recommendations = function () {
    const st = S();
    const recs = [];
    const dueQ = SM.dueQuestions().length, dueC = SM.dueCards().length, mist = SM.openMistakes().filter(function (k) { return k.indexOf('card:') !== 0; }).length;
    if (dueQ) recs.push({ icon: 'repeat', title: dueQ + ' question' + (dueQ > 1 ? 's' : '') + ' due for review', text: 'Spaced repetition says these are ready to be reviewed again.', route: '#/practice?preset=due', cta: 'Review now' });
    if (mist) recs.push({ icon: 'x-circle', title: 'Retry ' + mist + ' unresolved mistake' + (mist > 1 ? 's' : ''), text: 'Answer them correctly to mark them resolved (history is kept).', route: '#/practice?preset=mistakes', cta: 'Retry mistakes' });
    if (dueC) recs.push({ icon: 'cards', title: dueC + ' flashcard' + (dueC > 1 ? 's' : '') + ' due', text: 'Keep your memory fresh with a short card review.', route: '#/flashcards?due=1', cta: 'Study cards' });
    if (st.settings.adaptive) {
      SM.weakAreas(3).forEach(function (w) {
        recs.push({ icon: 'target', title: 'Weak topic: ' + w.st.title, text: w.subj.short + ' › ' + w.les.title + ' — accuracy ' + Math.round(w.acc * 100) + '% over ' + w.n + ' answers. Re-read, then practice.', route: '#/lesson/' + w.les.id + '?s=' + w.st.id, cta: 'Review lesson', route2: '#/practice?scope=sub:' + w.st.id, cta2: 'Practice' });
      });
      // unstarted lessons
      const unstarted = [];
      SM.subjects.forEach(function (s) { s.lessons.forEach(function (l) { const r = st.read[l.id]; const q = statOf(SM.questions.filter(function (x) { return x.lessonId === l.id; })); if (!r && !q.attempted) unstarted.push({ l: l, s: s }); }); });
      // prioritise subjects with the nearest exam
      const examSoon = (st.planner.exams || []).filter(function (e) { return new Date(e.date) >= new Date(SM.today()); }).sort(function (a, b) { return a.date < b.date ? -1 : 1; });
      if (examSoon.length) unstarted.sort(function (a, b) { const ia = examSoon.findIndex(function (e) { return e.sid === a.s.id; }), ib = examSoon.findIndex(function (e) { return e.sid === b.s.id; }); return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib); });
      unstarted.slice(0, 2).forEach(function (u) { recs.push({ icon: 'book', title: 'Start: ' + u.l.title, text: u.s.short + ' · ' + u.l.n + ' · not yet studied.', route: '#/lesson/' + u.l.id, cta: 'Start reading' }); });
    }
    return recs;
  };
})();
