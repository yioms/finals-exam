/* Interactive flashcards with filters, mastery tracking and spaced repetition. */
(function () {
  'use strict';
  const SM = window.SM;
  const S = function () { return SM.store.state; };
  const esc = function (s) { return SM.ui.esc(s); };
  const I = function (n) { return SM.ui.icon(n); };
  const KINDS = { definition: 'Definitions', reverse: 'Definition → Term', acronym: 'Acronyms & law numbers', enumeration: 'Enumerations / processes', comparison: 'Tables & comparisons', formula: 'Formulas & syntax', code: 'Code examples' };
  SM.CARD_KINDS = KINDS;

  function view(el, params) {
    const st = S();
    const f = {
      scope: params.scope || '', kind: params.kind || '', mastery: params.m || (params.due ? 'due' : ''), shuffle: params.sh === '1'
    };
    let deck = SM.cards.filter(SM.scopeFilter(f.scope)).filter(function (c) {
      if (f.kind && c.kind !== f.kind) return false;
      const s = st.cards[c.id];
      if (f.mastery === 'new') return !s;
      if (f.mastery === 'learning') return s && s.state !== 'know';
      if (f.mastery === 'known') return s && s.state === 'know';
      if (f.mastery === 'difficult') return s && s.state === 'difficult';
      if (f.mastery === 'due') return s && s.due <= Date.now();
      if (f.mastery === 'bookmarked') return !!st.bookmarks['card:' + c.id];
      return true;
    });
    if (params.card) { const one = SM.cardMap[params.card]; if (one) deck = [one].concat(deck.filter(function (c) { return c.id !== one.id; })); }
    if (f.shuffle) deck = SM.ui.shuffle(deck);
    let i = 0, flipped = false;
    const known = deck.filter(function (c) { return st.cards[c.id] && st.cards[c.id].state === 'know'; }).length;

    let h = '<div class="page-head"><h1>' + I('cards') + ' Flashcards</h1><p class="muted">Flip with <kbd>Space</kbd>, move with <kbd>←</kbd> <kbd>→</kbd>, rate with <kbd>1</kbd> Know · <kbd>2</kbd> Still learning · <kbd>3</kbd> Difficult · <kbd>4</kbd> Review again.</p></div>';
    h += '<form class="card filters" id="fcf"><label>Scope<select class="inp" name="scope"><option value="">All subjects</option>' + SM.subjects.map(function (s) { return '<option value="subject:' + s.id + '"' + (f.scope === 'subject:' + s.id ? ' selected' : '') + '>' + esc(s.title) + '</option>' + s.lessons.map(function (l) { return '<option value="lesson:' + l.id + '"' + (f.scope === 'lesson:' + l.id ? ' selected' : '') + '>&nbsp;&nbsp;' + esc(l.n + ' — ' + l.title) + '</option>' + l.subs.map(function (x) { return '<option value="sub:' + x.id + '"' + (f.scope === 'sub:' + x.id ? ' selected' : '') + '>&nbsp;&nbsp;&nbsp;&nbsp;· ' + esc(x.title) + '</option>'; }).join(''); }).join(''); }).join('') + '</select></label>';
    h += '<label>Category<select class="inp" name="kind"><option value="">All categories</option>' + Object.keys(KINDS).map(function (k) { return '<option value="' + k + '"' + (f.kind === k ? ' selected' : '') + '>' + KINDS[k] + '</option>'; }).join('') + '</select></label>';
    h += '<label>Mastery<select class="inp" name="m">' + [['', 'All cards'], ['new', 'Not yet studied'], ['learning', 'Still learning'], ['difficult', 'Difficult'], ['known', 'I know these'], ['due', 'Due for review'], ['bookmarked', 'Bookmarked']].map(function (o) { return '<option value="' + o[0] + '"' + (f.mastery === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></label>';
    h += '<label class="chk"><input type="checkbox" name="sh"' + (f.shuffle ? ' checked' : '') + '> Shuffle</label></form>';
    if (!deck.length) { el.innerHTML = h + '<div class="empty card">' + I('cards') + '<h2>No flashcards here</h2><p>Change the filters above, or study some cards first if you chose a mastery filter.</p></div>'; bindFilters(); return; }
    h += '<div class="fc-wrap"><div class="fc-top"><span id="fcpos"></span><span class="muted small">' + known + ' of ' + deck.length + ' marked "I know this"</span></div><div class="progress"><span id="fcbar"></span></div>';
    h += '<button class="flashcard" id="card" aria-live="polite"><div class="fc-inner"><div class="fc-face front"></div><div class="fc-face back"></div></div></button>';
    h += '<div class="fc-ctrl"><button class="btn" data-c="prev">' + I('left') + ' Previous</button><button class="btn primary" data-c="flip">' + I('repeat') + ' Flip Card</button><button class="btn" data-c="next">Next ' + I('chevron') + '</button><button class="btn ghost" data-c="shuffle">' + I('shuffle') + ' Shuffle</button><button class="btn ghost" data-c="bm">' + I('bookmark') + ' <span>Bookmark</span></button></div>';
    h += '<div class="fc-rate" role="group" aria-label="Rate this card"><button class="btn ok" data-r="know">1 · I Know This</button><button class="btn" data-r="learning">2 · Still Learning</button><button class="btn warnb" data-r="difficult">3 · Difficult</button><button class="btn ghost" data-r="again">4 · Review Again</button></div></div>';
    el.innerHTML = h;
    bindFilters();
    const cardEl = el.querySelector('#card');
    function show() {
      const c = deck[i];
      const s = st.cards[c.id];
      const subj = SM.subjectMap[c.subjectId], les = SM.lessonMap[c.lessonId];
      const meta = '<div class="fc-meta"><span class="chip subj-' + subj.color + '">' + esc(subj.short) + '</span><span class="chip ghost">' + esc(KINDS[c.kind] || c.kind) + '</span>' + (s ? '<span class="chip">' + esc(s.state === 'know' ? 'Known' : s.state === 'difficult' ? 'Difficult' : 'Learning') + '</span>' : '<span class="chip">New</span>') + '</div>';
      cardEl.querySelector('.front').innerHTML = meta + '<div class="fc-text">' + (c.kind === 'reverse' ? '<span class="lbl">Which term is this?</span>' : '') + SM.ui.fmt(c.front) + '</div><span class="fc-hint">Click or press Space to flip</span>';
      cardEl.querySelector('.back').innerHTML = meta + '<div class="fc-text">' + (c.code ? '<pre class="code mini"><code>' + SM.ui.highlight(c.back, c.lang) + '</code></pre>' : SM.ui.fmt(c.back)) + (c.simple ? '<div class="simple"><span class="lbl">Simplified</span> ' + SM.ui.fmt(c.simple) + '</div>' : '') + '</div><span class="fc-src">' + esc(les.n + ' · ' + les.title) + ' — ' + esc(SM.ui.refText(c.subjectId, c.ref)) + '</span>';
      cardEl.classList.toggle('flipped', flipped);
      cardEl.setAttribute('aria-label', flipped ? 'Card back' : 'Card front. Press to flip.');
      el.querySelector('#fcpos').textContent = 'Card ' + (i + 1) + ' of ' + deck.length;
      el.querySelector('#fcbar').style.width = (100 * (i + 1) / deck.length) + '%';
      const bm = !!st.bookmarks['card:' + c.id];
      const bb = el.querySelector('[data-c=bm]'); bb.classList.toggle('on', bm); bb.querySelector('span').textContent = bm ? 'Bookmarked' : 'Bookmark';
    }
    function move(d) { i = (i + d + deck.length) % deck.length; flipped = false; show(); }
    function rate(r) {
      const c = deck[i];
      SM.progress.recordCard(c, r);
      if (r === 'again' && deck.length > 1) { const pos = Math.min(deck.length, i + 3); deck.splice(pos, 0, c); }
      SM.ui.toast(r === 'know' ? 'Marked as known — next review in ' + st.cards[c.id].ivl + ' day(s).' : r === 'difficult' ? 'Marked difficult — review tomorrow.' : r === 'again' ? 'Will show again shortly.' : 'Keep practicing this one.', 'success', 1500);
      move(1);
    }
    cardEl.addEventListener('click', function () { flipped = !flipped; show(); });
    el.querySelector('.fc-ctrl').addEventListener('click', function (e) {
      const b = e.target.closest('[data-c]'); if (!b) return; const a = b.getAttribute('data-c');
      if (a === 'prev') move(-1); else if (a === 'next') move(1); else if (a === 'flip') { flipped = !flipped; show(); }
      else if (a === 'shuffle') { deck = SM.ui.shuffle(deck); i = 0; flipped = false; show(); }
      else if (a === 'bm') { const c = deck[i]; SM.bookmarks.toggle('card:' + c.id, { type: 'Flashcard', title: String(c.front).slice(0, 120), route: '#/flashcards?card=' + c.id, sid: c.subjectId }); show(); }
    });
    el.querySelector('.fc-rate').addEventListener('click', function (e) { const b = e.target.closest('[data-r]'); if (b) rate(b.getAttribute('data-r')); });
    SM.keyHandler = function (e) {
      if (!document.getElementById('card')) return false;
      if (e.key === ' ' || e.key === 'Spacebar') { flipped = !flipped; show(); return true; }
      if (e.key === 'ArrowRight') { move(1); return true; }
      if (e.key === 'ArrowLeft') { move(-1); return true; }
      if (e.key === '1') { rate('know'); return true; } if (e.key === '2') { rate('learning'); return true; } if (e.key === '3') { rate('difficult'); return true; } if (e.key === '4') { rate('again'); return true; }
      if (e.key === 'b' || e.key === 'B') { el.querySelector('[data-c=bm]').click(); return true; }
      return false;
    };
    show();

    function bindFilters() {
      const form = el.querySelector('#fcf');
      form.addEventListener('change', function () {
        const fd = new FormData(form); const q = [];
        ['scope', 'kind', 'm'].forEach(function (k) { if (fd.get(k)) q.push(k + '=' + encodeURIComponent(fd.get(k))); });
        if (fd.get('sh')) q.push('sh=1');
        location.hash = '#/flashcards' + (q.length ? '?' + q.join('&') : '');
      });
    }
  }
  SM.flashcards = { view: view };
})();
