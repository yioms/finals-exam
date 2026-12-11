/* App shell: boot, hash router, sidebar with expandable subject tree, breadcrumbs, global shortcuts. */
(function () {
  'use strict';
  const SM = window.SM;
  const S = function () { return SM.store.state; };
  const esc = function (s) { return SM.ui.esc(s); };
  const I = function (n) { return SM.ui.icon(n); };

  const NAV = [
    ['dashboard', 'Dashboard', 'home'], ['subjects', 'All Subjects', 'layers'], ['read', 'Read and Review', 'book'], ['quick', 'Quick Review', 'zap'],
    ['flashcards', 'Flashcards', 'cards'], ['practice', 'Practice Quizzes', 'checksq'], ['bank', 'Question Bank', 'database'],
    ['type/mcq', 'Multiple Choice', 'checksq'], ['type/id', 'Identification', 'tag'], ['type/tf', 'True or False', 'toggle'], ['type/fill', 'Fill in the Blanks', 'edit'], ['type/match', 'Matching Type', 'link'], ['type/enum', 'Enumeration', 'list'], ['type/prob', 'Problem Solving', 'calc'],
    ['exam', 'Mock Examination', 'clock'], ['mistakes', 'Review Mistakes', 'xcircle'], ['daily', 'Daily Review', 'repeat'], ['bookmarks', 'Bookmarks', 'bookmark'], ['notes', 'Study Notes', 'note'],
    ['planner', 'Study Planner', 'calendar'], ['analytics', 'Progress and Analytics', 'chart'], ['tools', 'Learning Tools', 'tool'], ['print', 'Printable Reviewer', 'printer'], ['settings', 'Settings', 'settings']
  ];
  const TYPE_ROUTE = { mcq: 'mcq', id: 'id', tf: 'tf', fill: 'fill', match: 'match', enum: 'enum', prob: 'prob' };

  function parseHash() {
    const h = location.hash.replace(/^#\/?/, '') || 'dashboard';
    const qi = h.indexOf('?');
    const path = (qi >= 0 ? h.slice(0, qi) : h).split('/').filter(Boolean);
    const params = {};
    if (qi >= 0) h.slice(qi + 1).split('&').forEach(function (kv) { if (!kv) return; const p = kv.split('='); params[decodeURIComponent(p[0])] = decodeURIComponent((p[1] || '').replace(/\+/g, ' ')); });
    return { path: path, params: params };
  }

  function sidebar() {
    const r = parseHash(); const cur = r.path.join('/');
    const curLesson = r.path[0] === 'lesson' ? SM.lessonMap[r.path[1]] : null;
    const curSubj = r.path[0] === 'subject' ? r.path[1] : curLesson ? curLesson.subjectId : null;
    let h = '<nav aria-label="Main"><ul class="nav">';
    NAV.forEach(function (n, i) {
      if (i === 7) h += '<li class="nav-sec">Question types</li>';
      if (i === 14) h += '<li class="nav-sec">Exams & review</li>';
      if (i === 19) h += '<li class="nav-sec">Plan & track</li>';
      const on = cur === n[0] || (n[0] === 'practice' && cur === 'quiz') || cur.indexOf(n[0] + '/') === 0 && n[0] !== 'type';
      h += '<li><a href="#/' + n[0] + '" class="' + (on ? 'on' : '') + '"' + (on ? ' aria-current="page"' : '') + '>' + I(n[2]) + '<span>' + n[1] + '</span>' + (n[0] === 'mistakes' ? badge(SM.openMistakes().filter(function (k) { return k.indexOf('card:') !== 0; }).length) : n[0] === 'daily' ? badge(SM.dueQuestions().length + SM.dueCards().length) : '') + '</a></li>';
    });
    h += '</ul><div class="nav-sec">Subjects</div><ul class="tree">';
    SM.subjects.forEach(function (s) {
      const open = curSubj === s.id;
      h += '<li><details' + (open ? ' open' : '') + '><summary><a href="#/subject/' + s.id + '" class="' + (r.path[0] === 'subject' && r.path[1] === s.id ? 'on' : '') + '"><span class="dot c-' + s.color + '"></span><span>' + esc(s.short) + '</span></a></summary><ul>';
      s.lessons.forEach(function (l) {
        const lOpen = curLesson && curLesson.id === l.id;
        h += '<li><details' + (lOpen ? ' open' : '') + '><summary><a href="#/lesson/' + l.id + '" class="' + (lOpen ? 'on' : '') + '"><span class="tl">' + esc(l.n) + '</span> ' + esc(l.title) + '</a></summary><ul>' + l.subs.map(function (x) { return '<li><a href="#/lesson/' + l.id + '?s=' + x.id + '" class="' + (r.params.s === x.id ? 'on' : '') + '">' + esc(x.title) + '</a></li>'; }).join('') + '</ul></details></li>';
      });
      h += '</ul></details></li>';
    });
    h += '</ul></nav>';
    document.getElementById('sidenav').innerHTML = h;
  }
  function badge(n) { return n ? '<span class="nbadge" aria-label="' + n + ' items">' + (n > 99 ? '99+' : n) + '</span>' : ''; }

  function crumbs(r) {
    const c = [['#/dashboard', 'Home']];
    const p = r.path, pr = r.params;
    const addScope = function (scope) { if (!scope) return; const s = scope.split(',')[0].split(':'); if (s[0] === 'subject') c.push(['#/subject/' + s[1], SM.subjectMap[s[1]].title]); else if (s[0] === 'lesson') { const l = SM.lessonMap[s[1]]; c.push(['#/subject/' + l.subjectId, SM.subjectMap[l.subjectId].title], ['#/lesson/' + l.id, l.n]); } else if (s[0] === 'sub') { const x = SM.subMap[s[1]]; const l = SM.lessonMap[x.lessonId]; c.push(['#/subject/' + l.subjectId, SM.subjectMap[l.subjectId].title], ['#/lesson/' + l.id, l.n], ['#/lesson/' + l.id + '?s=' + x.id, x.title]); } };
    switch (p[0]) {
      case 'subject': if (SM.subjectMap[p[1]]) c.push(['#/subjects', 'Subjects'], [null, SM.subjectMap[p[1]].title]); break;
      case 'lesson': { const l = SM.lessonMap[p[1]]; if (l) { c.push(['#/subject/' + l.subjectId, SM.subjectMap[l.subjectId].title], ['#/lesson/' + l.id, l.n + ' — ' + l.title]); if (pr.s && SM.subMap[pr.s]) c.push([null, SM.subMap[pr.s].title]); c.push([null, pr.mode === 'quick' ? 'Quick Review' : 'Comprehensive Review']); } break; }
      case 'practice': case 'exam': addScope(pr.scope); c.push([null, p[0] === 'exam' ? 'Mock Examination' : 'Practice Quiz']); break;
      case 'flashcards': addScope(pr.scope); c.push([null, 'Flashcards']); break;
      case 'type': c.push(['#/practice', 'Practice'], [null, SM.TYPE_LABELS[p[1]] || '']); break;
      case 'quiz': { const s = S().session; if (s) { addScope(s.opts.scope); } c.push([null, s ? (s.mode === 'exam' ? 'Examination' : 'Practice Quiz') : 'Quiz']); break; }
      case 'results': c.push(['#/analytics', 'Analytics'], [null, 'Results']); break;
      default: { const n = NAV.find(function (x) { return x[0] === p[0]; }); if (n && p[0] !== 'dashboard') c.push([null, n[1]]); }
    }
    return '<ol>' + c.map(function (x, i) { return '<li>' + (x[0] && i < c.length - 1 ? '<a href="' + x[0] + '">' + esc(x[1]) + '</a>' : '<span aria-current="' + (i === c.length - 1 ? 'page' : 'false') + '">' + esc(x[1]) + '</span>') + '</li>'; }).join('') + '</ol>';
  }

  function router() {
    const r = parseHash();
    const main = document.getElementById('main');
    SM.keyHandler = null;
    const st = S();
    // leaving an active exam → keep it running but restore flag only on quiz page
    SM.examActive = !!(st.session && st.session.mode === 'exam' && (r.path[0] === 'quiz'));
    if (st.session && st.session.mode === 'exam' && r.path[0] !== 'quiz' && r.path[0] !== 'results') {
      // exams hide lesson content/hints: send the user back unless they discard it
      SM.examActive = true;
    }
    const view = document.createElement('div');
    view.className = 'view';
    main.innerHTML = ''; main.appendChild(view);
    document.getElementById('crumbs').innerHTML = crumbs(r);
    const V = SM.views; const p = r.path;
    try {
      if (SM.examActive && ['lesson', 'flashcards', 'bank', 'mistakes', 'quick', 'read', 'tools', 'print', 'notes'].indexOf(p[0]) >= 0) {
        view.innerHTML = '<div class="empty card">' + I('clock') + '<h2>Exam in progress</h2><p>Lessons, hints, answers and notes are hidden while a timed examination is running. The timer keeps counting.</p><div class="row center"><a class="btn primary" href="#/quiz">Return to the examination</a></div></div>';
      } else switch (p[0]) {
        case 'dashboard': V.dashboard(view); break;
        case 'subjects': V.subjects(view); break;
        case 'subject': V.subject(view, p[1], r.params); break;
        case 'read': SM.lessons.index(view, false); break;
        case 'quick': SM.lessons.index(view, true); break;
        case 'lesson': SM.lessons.view(view, p[1], r.params); break;
        case 'flashcards': SM.flashcards.view(view, r.params); break;
        case 'practice': SM.quiz.setupView(view, r.params, 'practice'); break;
        case 'type': SM.quiz.setupView(view, Object.assign({}, r.params, { type: TYPE_ROUTE[p[1]] || p[1] }), 'practice'); break;
        case 'exam': SM.quiz.setupView(view, r.params, 'exam'); break;
        case 'quiz': SM.quiz.quizView(view); break;
        case 'results': SM.quiz.resultsView(view, p[1], r.params); break;
        case 'bank': V.bank(view, r.params); break;
        case 'mistakes': V.mistakes(view, r.params); break;
        case 'bookmarks': V.bookmarks(view, r.params); break;
        case 'notes': V.notes(view, r.params); break;
        case 'planner': V.planner(view); break;
        case 'analytics': V.analytics(view); break;
        case 'settings': V.settings(view); break;
        case 'tools': V.tools(view, r.params); break;
        case 'print': V.print(view, r.params); break;
        case 'daily': V.daily(view); break;
        case 'search': V.search(view); break;
        default: view.innerHTML = '<div class="empty card"><h2>Page not found</h2><a class="btn" href="#/dashboard">Go to dashboard</a></div>';
      }
    } catch (e) {
      console.error(e);
      view.innerHTML = '<div class="empty card"><h2>Something went wrong</h2><p class="small">' + esc(e.message) + '</p><a class="btn" href="#/dashboard">Dashboard</a></div>';
    }
    sidebar();
    const sessBar = document.getElementById('sessbar');
    document.body.classList.toggle('has-sess', !!(st.session && p[0] !== 'quiz'));
    if (st.session && p[0] !== 'quiz') { sessBar.hidden = false; sessBar.innerHTML = I('clock') + ' You have an unfinished ' + (st.session.mode === 'exam' ? 'examination' : 'quiz') + '. <a href="#/quiz">Resume</a>'; } else sessBar.hidden = true;
    if (window.innerWidth < 1024) document.body.classList.remove('nav-open');
    if (p[0] !== 'lesson' || !r.params.s) window.scrollTo(0, 0);
    const h1 = view.querySelector('h1'); document.title = (h1 ? h1.textContent.trim() + ' · ' : '') + 'StudyMaster';
  }
  SM.router = router;

  SM.applySettings = function () {
    const s = S().settings;
    const root = document.documentElement;
    root.setAttribute('data-theme', s.theme === 'light' ? 'light' : s.theme === 'contrast' ? 'contrast' : 'dark');
    root.classList.toggle('reduce-motion', !!s.reduceMotion);
    const tb = document.getElementById('themeBtn'); if (tb) tb.innerHTML = I(s.theme === 'light' ? 'moon' : 'sun') + '<span class="sr-only">Toggle theme</span>';
  };

  function boot() {
    SM.store.load();
    SM.buildIndex();
    SM.applySettings();
    const st = S();
    document.getElementById('topActions').innerHTML = '<button class="btn ghost icon" id="searchBtn" aria-label="Search (Ctrl+K)" title="Search (Ctrl+K)">' + I('search') + '</button><button class="btn ghost icon" id="pomoBtn" aria-label="Focus timer" title="Focus timer">' + I('clock') + '<span id="pomoBadge" class="pbadge" hidden></span></button><button class="btn ghost icon" id="themeBtn" aria-label="Toggle theme"></button>';
    SM.applySettings();
    document.getElementById('menuBtn').innerHTML = I('menu') + '<span class="sr-only">Toggle navigation</span>';
    document.getElementById('menuBtn').addEventListener('click', function () {
      if (window.innerWidth >= 1024) { document.body.classList.toggle('nav-collapsed'); st.settings.sidebarCollapsed = document.body.classList.contains('nav-collapsed'); SM.store.save(); }
      else document.body.classList.toggle('nav-open');
      this.setAttribute('aria-expanded', String(document.body.classList.contains('nav-open') || !document.body.classList.contains('nav-collapsed')));
    });
    if (st.settings.sidebarCollapsed) document.body.classList.add('nav-collapsed');
    document.getElementById('scrim').addEventListener('click', function () { document.body.classList.remove('nav-open'); });
    document.getElementById('searchBtn').addEventListener('click', SM.views.searchPanel);
    document.getElementById('pomoBtn').addEventListener('click', SM.views.pomoWidget);
    document.getElementById('themeBtn').addEventListener('click', function () { st.settings.theme = st.settings.theme === 'light' ? 'dark' : 'light'; SM.applySettings(); SM.store.save(); });
    // global bookmark buttons
    document.addEventListener('click', function (e) {
      const b = e.target.closest('[data-bm]'); if (!b) return;
      const key = b.getAttribute('data-bm');
      const les = location.hash.match(/lesson\/([^?]+)/);
      const sid = b.getAttribute('data-sid') || (les && SM.lessonMap[les[1]] ? SM.lessonMap[les[1]].subjectId : key.indexOf('subject:') === 0 ? key.slice(8) : '');
      const route = b.getAttribute('data-route') || (key.indexOf('def:') === 0 || key.indexOf('code:') === 0 ? location.hash : SM.bookmarkRoute(key));
      const on = SM.bookmarks.toggle(key, { type: b.getAttribute('data-bmt') || 'Item', title: b.getAttribute('data-bmtitle') || key, text: b.getAttribute('data-bmtext') || '', route: route, sid: sid });
      b.classList.toggle('on', on);
      const lbl = b.childNodes[b.childNodes.length - 1];
      if (lbl && lbl.nodeType === 3 && /Bookmark/.test(lbl.textContent)) lbl.textContent = on ? ' Bookmarked' : ' Bookmark';
    });
    // keyboard
    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) { e.preventDefault(); SM.views.searchPanel(); return; }
      if (e.key === 'Escape') { if (document.getElementById('modal')) { SM.ui.closeModal(); return; } if (document.body.classList.contains('nav-open')) document.body.classList.remove('nav-open'); return; }
      if (!S().settings.shortcuts) return;
      const t = e.target;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) { if (!(t.type === 'radio' || t.type === 'checkbox')) return; }
      if (document.getElementById('modal')) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (SM.keyHandler && SM.keyHandler(e)) e.preventDefault();
    });
    window.addEventListener('hashchange', router);
    window.addEventListener('storage', function () { /* another tab changed data */ });
    if (!SM.storageOk) SM.ui.toast('Browser storage is unavailable (private mode or blocked). Progress will not be saved; use Export in Settings.', 'error', 8000);
    router();
    const ld = document.getElementById('loading'); if (ld) ld.remove();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
