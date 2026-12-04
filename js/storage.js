/* LocalStorage persistence with graceful failure, export/import validation. */
(function () {
  'use strict';
  const SM = window.SM;
  const KEY = 'studymaster_v1';
  const VERSION = 1;

  function blank() {
    return {
      version: VERSION, created: Date.now(),
      settings: { theme: 'dark', font: 100, line: 1.7, shortcuts: true, adaptive: true, sound: false, reduceMotion: false, defaultCount: 20, sidebarCollapsed: false, readMode: 'full' },
      qstats: {},      // qid -> {n, c, last, lastOk, streak, due, ivl, firstWrong}
      mistakes: {},    // qid -> {count, first, last, resolved, history:[{ts, resp, attemptId}]}
      attempts: [],    // quiz/exam results
      cards: {},       // cardId -> {state, seen, ok, fail, due, ivl, last}
      read: {},        // lessonId -> {subs:{stid:{read,understood,difficult,review}}, pos, last}
      bookmarks: {},   // key -> {type, title, route, sid, ts, text}
      notes: [],
      planner: { exams: [], tasks: [], goals: { questions: 30, minutes: 60 }, priority: [], schedule: [] },
      time: {},        // 'YYYY-MM-DD' -> seconds of active study
      activity: {},    // date -> {q, c, cards}
      pomodoro: { done: {}, focus: 25, short: 5, long: 15 },
      recent: [],
      session: null
    };
  }

  let state = null;
  let saveTimer = null;
  SM.storageOk = true;

  function load() {
    let raw = null;
    try { raw = window.localStorage.getItem(KEY); } catch (e) { SM.storageOk = false; }
    if (raw) {
      try { state = merge(blank(), JSON.parse(raw)); } catch (e) { console.error('Corrupt data, starting fresh', e); state = blank(); }
    } else state = blank();
    return state;
  }

  function merge(base, data) {
    if (!data || typeof data !== 'object') return base;
    Object.keys(base).forEach(function (k) {
      if (data[k] === undefined) return;
      if (base[k] && typeof base[k] === 'object' && !Array.isArray(base[k]) && data[k] && typeof data[k] === 'object' && !Array.isArray(data[k]) && (k === 'settings' || k === 'planner' || k === 'pomodoro')) base[k] = Object.assign(base[k], data[k]);
      else base[k] = data[k];
    });
    return base;
  }

  function saveNow() {
    clearTimeout(saveTimer); saveTimer = null;
    try {
      window.localStorage.setItem(KEY, JSON.stringify(state));
      SM.storageOk = true;
    } catch (e) {
      SM.storageOk = false;
      if (SM.ui && SM.ui.toast) SM.ui.toast('Could not save progress: browser storage is unavailable or full. Export a backup from Settings.', 'error', 6000);
      // try trimming old attempt details to free space
      if (state.attempts.length > 30) { state.attempts = state.attempts.slice(-30); try { window.localStorage.setItem(KEY, JSON.stringify(state)); SM.storageOk = true; } catch (e2) { /* still failing */ } }
    }
  }
  function save() { if (!saveTimer) saveTimer = setTimeout(saveNow, 300); }

  function validate(obj) {
    if (!obj || typeof obj !== 'object') return 'File is not a StudyMaster backup.';
    if (obj.app !== 'StudyMaster' || !obj.data) return 'This file was not exported by StudyMaster.';
    const d = obj.data;
    const req = { qstats: 'object', mistakes: 'object', attempts: 'array', cards: 'object', read: 'object', bookmarks: 'object', notes: 'array' };
    for (const k in req) {
      if (d[k] === undefined) continue;
      if (req[k] === 'array' && !Array.isArray(d[k])) return 'Invalid field "' + k + '".';
      if (req[k] === 'object' && (typeof d[k] !== 'object' || Array.isArray(d[k]))) return 'Invalid field "' + k + '".';
    }
    if (d.notes && d.notes.some(function (n) { return !n || typeof n.id !== 'string'; })) return 'Notes in the file are malformed.';
    return null;
  }

  SM.store = {
    get state() { return state; },
    load: load,
    save: save,
    saveNow: saveNow,
    blank: blank,
    exportAll: function () { return { app: 'StudyMaster', version: VERSION, exported: new Date().toISOString(), data: state }; },
    importAll: function (obj, mode) {
      const err = validate(obj);
      if (err) return err;
      if (mode === 'replace') state = merge(blank(), obj.data);
      else {
        // merge: keep the higher-attempt stats, union notes/bookmarks/attempts
        const d = obj.data;
        Object.keys(d.qstats || {}).forEach(function (k) { if (!state.qstats[k] || (d.qstats[k].n || 0) > (state.qstats[k].n || 0)) state.qstats[k] = d.qstats[k]; });
        Object.keys(d.mistakes || {}).forEach(function (k) { if (!state.mistakes[k] || (d.mistakes[k].count || 0) > (state.mistakes[k].count || 0)) state.mistakes[k] = d.mistakes[k]; });
        Object.keys(d.cards || {}).forEach(function (k) { if (!state.cards[k] || (d.cards[k].seen || 0) > (state.cards[k].seen || 0)) state.cards[k] = d.cards[k]; });
        Object.keys(d.read || {}).forEach(function (k) { state.read[k] = Object.assign({}, d.read[k], state.read[k] || {}); });
        Object.assign(state.bookmarks, d.bookmarks || {});
        const ids = {}; state.notes.forEach(function (n) { ids[n.id] = 1; });
        (d.notes || []).forEach(function (n) { if (!ids[n.id]) state.notes.push(n); });
        const aids = {}; state.attempts.forEach(function (a) { aids[a.id] = 1; });
        (d.attempts || []).forEach(function (a) { if (!aids[a.id]) state.attempts.push(a); });
        state.attempts.sort(function (a, b) { return a.ts - b.ts; });
        Object.keys(d.time || {}).forEach(function (k) { state.time[k] = Math.max(state.time[k] || 0, d.time[k]); });
        Object.keys(d.activity || {}).forEach(function (k) { if (!state.activity[k]) state.activity[k] = d.activity[k]; });
      }
      saveNow();
      return null;
    },
    reset: function (keepNotes) {
      const notes = state.notes, settings = state.settings;
      state = blank();
      state.settings = settings;
      if (keepNotes) state.notes = notes;
      saveNow();
    }
  };

  SM.today = function (d) { const x = d ? new Date(d) : new Date(); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); };
  SM.uid = function () { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); };

  window.addEventListener('beforeunload', function () { if (saveTimer) saveNow(); });
})();
