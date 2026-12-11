/* Shared UI helpers: escaping, icons, toasts, dialogs, code highlighting, diagrams. */
(function () {
  'use strict';
  const SM = window.SM;

  const esc = function (s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); };
  // light inline formatting: **bold**, `code`, newlines
  const fmt = function (s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/`([^`]+)`/g, '<code class="ic">$1</code>').replace(/\n/g, '<br>'); };

  const P = {
    home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/>',
    book: '<path d="M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z"/><path d="M20 4h-4a2 2 0 0 0-2 2"/><path d="M20 4v14h-6"/>',
    zap: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
    cards: '<rect x="3" y="6" width="14" height="14" rx="2"/><path d="M7 2h12a2 2 0 0 1 2 2v12"/>',
    check: '<path d="M4 12l5 5L20 6"/>',
    checksq: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7 12l3 3 7-7"/>',
    database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5"/>',
    tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
    toggle: '<rect x="2" y="6" width="20" height="12" rx="6"/><circle cx="16" cy="12" r="3"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/>',
    link: '<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1"/><path d="M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/>',
    list: '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>',
    calc: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8M8 11h2M12 11h2M16 11h0M8 15h2M12 15h2M8 19h2M12 19h4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>',
    xcircle: '<circle cx="12" cy="12" r="9"/><path d="M15 9l-6 6M9 9l6 6"/>',
    bookmark: '<path d="M6 3h12v18l-6-4-6 4z"/>',
    note: '<path d="M5 3h10l4 4v14H5z"/><path d="M14 3v5h5M8 12h8M8 16h6"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
    chevron: '<path d="M9 6l6 6-6 6"/>',
    chevdown: '<path d="M6 9l6 6 6-6"/>',
    left: '<path d="M15 6l-6 6 6 6"/>',
    sigma: '<path d="M18 4H6l6 8-6 8h12"/>',
    rocket: '<path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2"/><path d="M9 15l-3-3c2-6 7-9 13-9 0 6-3 11-9 13z"/><circle cx="15" cy="9" r="1.5"/>',
    code: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    play: '<path d="M7 4l13 8-13 8z"/>',
    pause: '<path d="M7 4h4v16H7zM14 4h4v16h-4z"/>',
    reset: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    printer: '<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M6 14h12v7H6z"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',
    upload: '<path d="M12 21V9M7 14l5-5 5 5M4 3h16"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    repeat: '<path d="M17 2l4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/>',
    tool: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-2.5z"/>',
    star: '<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
    alert: '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.5"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
    shuffle: '<path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',
    bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/>'
  };
  const icon = function (name, cls) { return '<svg class="ico ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + (P[name] || P.info) + '</svg>'; };
  const subjIcon = { sigma: 'sigma', database: 'database', rocket: 'rocket', code: 'code', calendar: 'calendar' };

  // ---------- toast & dialogs ----------
  function toast(msg, type, ms) {
    const wrap = document.getElementById('toasts');
    if (!wrap) return;
    const t = document.createElement('div');
    t.className = 'toast ' + (type || 'info');
    t.setAttribute('role', type === 'error' ? 'alert' : 'status');
    t.innerHTML = icon(type === 'error' ? 'alert' : type === 'success' ? 'check' : 'info') + '<span>' + esc(msg) + '</span>';
    wrap.appendChild(t);
    setTimeout(function () { t.classList.add('out'); setTimeout(function () { t.remove(); }, 300); }, ms || 3000);
  }

  let lastFocus = null;
  function modal(opts) {
    // opts: {title, body (html), actions:[{label, cls, value}], onClose(value)}
    closeModal();
    lastFocus = document.activeElement;
    const ov = document.createElement('div');
    ov.className = 'modal-ov'; ov.id = 'modal';
    ov.innerHTML = '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-h"><h2 id="modal-title">' + esc(opts.title || '') + '</h2><button class="btn icon ghost" data-v="__close" aria-label="Close dialog">' + icon('x') + '</button></div><div class="modal-b">' + (opts.body || '') + '</div><div class="modal-f">' + (opts.actions || [{ label: 'Close', value: null }]).map(function (a) { return '<button class="btn ' + (a.cls || '') + '" data-v="' + esc(a.value) + '">' + esc(a.label) + '</button>'; }).join('') + '</div></div>';
    document.body.appendChild(ov);
    const done = function (v) { closeModal(); if (opts.onClose) opts.onClose(v === '__close' ? null : v); };
    ov.addEventListener('click', function (e) {
      if (e.target === ov) return done(null);
      const b = e.target.closest('[data-v]'); if (b) done(b.getAttribute('data-v'));
    });
    ov.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.stopPropagation(); done(null); }
      if (e.key === 'Tab') { // focus trap
        const f = ov.querySelectorAll('button, input, textarea, select, a[href]'); if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
    const first = ov.querySelector('.modal-b input, .modal-b textarea, .modal-f .btn.primary, .modal-f .btn.danger, .modal-f .btn');
    if (first) first.focus();
    return ov;
  }
  function closeModal() { const m = document.getElementById('modal'); if (m) { m.remove(); if (lastFocus && lastFocus.focus) try { lastFocus.focus(); } catch (e) { } } }
  function confirmBox(title, text, okLabel, danger) {
    return new Promise(function (res) {
      modal({ title: title, body: '<p>' + esc(text) + '</p>', actions: [{ label: 'Cancel', value: 'no' }, { label: okLabel || 'Confirm', cls: danger ? 'danger' : 'primary', value: 'yes' }], onClose: function (v) { res(v === 'yes'); } });
    });
  }

  // ---------- code highlighting (lexer, no eval) ----------
  const VBK = 'AddHandler AddressOf And AndAlso As Boolean ByRef ByVal Byte Call Case Catch CDbl CDec Char CInt Class Const Continue CStr Date Decimal Declare Dim Do Double Each Else ElseIf End Enum Event Exit False Finally For Friend Function Get Handles If Implements Imports In Inherits Integer Interface Is Long Loop Me Mod Module MustInherit MustOverride MyBase New Next Not Nothing Object Of Optional Or OrElse Overloads Overridable Overrides Private Property Protected Public RaiseEvent ReadOnly Return Select Set Shared Short Single Static Step String Structure Sub Then Throw To True Try Until Using Variant When While With WithEvents Xor'.split(' ');
  const SQLK = 'SELECT FROM WHERE AND OR NOT IN BETWEEN LIKE IS NULL INSERT INTO VALUES UPDATE SET DELETE CREATE TABLE DATABASE DROP ALTER ADD CHANGE USE VIEW AS ON JOIN INNER LEFT RIGHT FULL OUTER UNION GROUP BY HAVING ORDER ASC DESC PRIMARY KEY FOREIGN IDENTITY AUTO_INCREMENT DEFAULT SUM COUNT INT VARCHAR DECIMAL CHAR'.split(' ');
  function highlight(code, lang) {
    const src = String(code);
    const out = [];
    const kw = lang === 'sql' ? SQLK : VBK;
    const kwSet = {}; kw.forEach(function (k) { kwSet[k.toLowerCase()] = 1; });
    let i = 0;
    while (i < src.length) {
      const rest = src.slice(i);
      let m;
      if (lang === 'sql' && (m = rest.match(/^--[^\n]*/))) { out.push('<span class="tk-c">' + esc(m[0]) + '</span>'); i += m[0].length; continue; }
      if (lang !== 'sql' && (m = rest.match(/^'[^\n]*/))) { out.push('<span class="tk-c">' + esc(m[0]) + '</span>'); i += m[0].length; continue; }
      if ((m = rest.match(/^"(?:[^"\n]|"")*"c?/))) { out.push('<span class="tk-s">' + esc(m[0]) + '</span>'); i += m[0].length; continue; }
      if (lang === 'sql' && (m = rest.match(/^['‘’][^'‘’\n]*['‘’]/))) { out.push('<span class="tk-s">' + esc(m[0]) + '</span>'); i += m[0].length; continue; }
      if ((m = rest.match(/^\$"[^"\n]*"/))) { out.push('<span class="tk-s">' + esc(m[0]) + '</span>'); i += m[0].length; continue; }
      if ((m = rest.match(/^\d+(\.\d+)?[DFRILS]?\b/))) { out.push('<span class="tk-n">' + esc(m[0]) + '</span>'); i += m[0].length; continue; }
      if ((m = rest.match(/^[A-Za-z_][A-Za-z0-9_]*/))) { const w = m[0]; out.push(kwSet[w.toLowerCase()] ? '<span class="tk-k">' + esc(w) + '</span>' : (/^[A-Z]/.test(w) && lang !== 'sql' ? '<span class="tk-t">' + esc(w) + '</span>' : esc(w))); i += w.length; continue; }
      out.push(esc(src[i])); i++;
    }
    return out.join('');
  }
  function codeBlock(code, lang, opts) {
    opts = opts || {};
    const lines = highlight(code, lang).split('\n');
    const id = 'cb' + SM.hash(code + Math.random());
    const ex = {}; (opts.explain || []).forEach(function (e) { ex[e[0]] = e[1]; });
    let html = '<div class="codeblock" id="' + id + '"><div class="code-h"><span class="lang">' + (lang === 'sql' ? 'SQL' : 'VB.NET') + '</span>' + (opts.title ? '<span class="code-title">' + esc(opts.title) + '</span>' : '') + '<span class="spacer"></span>' +
      (opts.explain && opts.explain.length ? '<button class="btn xs ghost" data-act="toggle-explain" aria-pressed="false">' + icon('bulb') + ' Explain</button>' : '') +
      '<button class="btn xs ghost" data-act="toggle-code" aria-pressed="false">' + icon('eye') + ' Hide</button><button class="btn xs ghost" data-act="copy-code">' + icon('copy') + ' Copy</button></div><pre class="code" tabindex="0"><code>';
    html += lines.map(function (l, i) { return '<span class="ln" data-n="' + (i + 1) + '">' + (l || ' ') + '</span>' + (ex[i + 1] ? '<span class="lx" hidden>↳ Line ' + (i + 1) + ': ' + esc(ex[i + 1]) + '</span>' : ''); }).join('\n');
    html += '</code></pre><textarea class="code-src" hidden>' + esc(code) + '</textarea>';
    if (opts.out) html += '<div class="code-out"><div class="out-h">Output</div><pre>' + esc(opts.out) + '</pre></div>';
    html += '</div>';
    return html;
  }

  // ---------- diagrams ----------
  function venn(op, labels, title) {
    labels = labels || ['A', 'B'];
    const fill = 'var(--venn-fill)';
    const id = 'v' + Math.random().toString(36).slice(2, 7);
    const shadeA = op === 'union' || op === 'diffAB' || op === 'symdiff' || op === 'diffAB-full';
    const shadeB = op === 'union' || op === 'diffBA' || op === 'symdiff';
    const shadeI = op === 'union' || op === 'intersection' || op === 'diffAB-full';
    let svg = '<svg viewBox="0 0 320 190" class="venn" role="img" aria-label="' + esc(title || op) + '"><defs><clipPath id="' + id + 'a"><circle cx="125" cy="98" r="62"/></clipPath><clipPath id="' + id + 'b"><circle cx="195" cy="98" r="62"/></clipPath><mask id="' + id + 'mA"><rect width="320" height="190" fill="white"/><circle cx="195" cy="98" r="62" fill="black"/></mask><mask id="' + id + 'mB"><rect width="320" height="190" fill="white"/><circle cx="125" cy="98" r="62" fill="black"/></mask></defs>';
    svg += '<rect x="6" y="10" width="308" height="172" rx="10" class="venn-u" ' + (op === 'complement' ? 'style="fill:' + fill + '"' : '') + '/>';
    if (op === 'complement') svg += '<circle cx="125" cy="98" r="62" class="venn-bg"/>';
    if (shadeA) svg += '<circle cx="125" cy="98" r="62" style="fill:' + fill + '" mask="url(#' + id + 'mA)"/>';
    if (shadeB) svg += '<circle cx="195" cy="98" r="62" style="fill:' + fill + '" mask="url(#' + id + 'mB)"/>';
    if (shadeI) svg += '<circle cx="195" cy="98" r="62" style="fill:' + fill + '" clip-path="url(#' + id + 'a)"/>';
    svg += '<circle cx="125" cy="98" r="62" class="venn-c"/><circle cx="195" cy="98" r="62" class="venn-c"/>';
    svg += '<text x="95" y="102" class="venn-t">' + esc(labels[0]) + '</text><text x="225" y="102" class="venn-t" text-anchor="middle">' + esc(labels[1]) + '</text><text x="296" y="30" class="venn-t sm" text-anchor="end">U</text></svg>';
    return '<figure class="diagram">' + svg + (title ? '<figcaption>' + esc(title) + '</figcaption>' : '') + '</figure>';
  }

  function truthTable(expr, expr2, title, labels) {
    try {
      const L = SM.Logic;
      const a = L.parse(expr); const b = expr2 ? L.parse(expr2) : null;
      const rows = L.table(a, b ? [b] : []);
      const vs = rows.vars;
      const head = vs.map(function (v, i) { return '<th scope="col">' + esc(labels && labels[i] ? labels[i] : v) + '</th>'; }).join('') + '<th scope="col" class="res">' + esc(L.pretty(a)) + '</th>' + (b ? '<th scope="col" class="res">' + esc(L.pretty(b)) + '</th>' : '');
      const body = rows.map(function (r) { return '<tr>' + vs.map(function (v) { return '<td>' + (r.env[v] ? 'T' : 'F') + '</td>'; }).join('') + '<td class="res ' + (r.value ? 't' : 'f') + '">' + (r.value ? 'T' : 'F') + '</td>' + (b ? '<td class="res ' + (r.extra[0] ? 't' : 'f') + '">' + (r.extra[0] ? 'T' : 'F') + '</td>' : '') + '</tr>'; }).join('');
      return '<figure class="tt-wrap">' + (title ? '<figcaption>' + esc(title) + '</figcaption>' : '') + '<div class="table-scroll"><table class="tt"><thead><tr>' + head + '</tr></thead><tbody>' + body + '</tbody></table></div>' + (b ? '<p class="muted small">Both result columns match in every row, so the two sentences are logically equivalent.</p>' : '') + '</figure>';
    } catch (e) { return '<p class="error">Could not build truth table: ' + esc(e.message) + '</p>'; }
  }

  function tree(root, children, title) {
    const items = children.map(function (c) { return '<li><span class="node">' + esc(c[0]) + '</span>' + (c[1] ? '<ul>' + c[1].map(function (x) { return '<li><span class="node">' + esc(x) + '</span></li>'; }).join('') + '</ul>' : '') + '</li>'; }).join('');
    return '<figure class="diagram"><div class="tree" role="img" aria-label="' + esc(title) + '"><ul><li><span class="node root">' + esc(root) + '</span><ul>' + items + '</ul></li></ul></div><figcaption>' + esc(title) + '</figcaption></figure>';
  }
  function flow(nodes, title) {
    return '<figure class="diagram"><div class="flow">' + nodes.map(function (n, i) { const p = n.split('\n'); return (i ? '<div class="flow-arrow" aria-hidden="true">→</div>' : '') + '<div class="flow-node"><strong>' + esc(p[0]) + '</strong>' + (p[1] ? '<span>' + esc(p[1]) + '</span>' : '') + '</div>'; }).join('') + '</div><figcaption>' + esc(title) + '</figcaption></figure>';
  }
  function grid(rows, cols, title) {
    let h = '<figure class="diagram"><div class="table-scroll"><table class="arr-grid"><thead><tr><th></th>';
    for (let c = 0; c < cols; c++) h += '<th scope="col">Column ' + c + '</th>';
    h += '</tr></thead><tbody>';
    for (let r = 0; r < rows; r++) { h += '<tr><th scope="row">Row ' + r + '</th>'; for (let c = 0; c < cols; c++) h += '<td>(' + r + ', ' + c + ')</td>'; h += '</tr>'; }
    return h + '</tbody></table></div><figcaption>' + esc(title) + '</figcaption></figure>';
  }
  function sqlTable(name, title) {
    const t = SM.sqlTables[name]; if (!t) return '';
    return dataTable(t.cols, t.rows, title || name);
  }
  function dataTable(cols, rows, title) {
    return '<figure class="tbl"><div class="table-scroll"><table class="data"><caption>' + esc(title || '') + '</caption><thead><tr>' + cols.map(function (c) { return '<th scope="col">' + esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>' + rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + (c === null || c === undefined ? '<span class="null">NULL</span>' : fmt(c)) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div></figure>';
  }

  function ring(pct, size, label) {
    const r = 15.9; const c = 2 * Math.PI * r; const v = Math.max(0, Math.min(100, pct || 0));
    return '<svg class="ring" viewBox="0 0 36 36" width="' + (size || 56) + '" height="' + (size || 56) + '" role="img" aria-label="' + esc(label || (Math.round(v) + '%')) + '"><circle cx="18" cy="18" r="' + r + '" class="ring-bg"/><circle cx="18" cy="18" r="' + r + '" class="ring-fg" stroke-dasharray="' + (c * v / 100).toFixed(2) + ' ' + c.toFixed(2) + '" transform="rotate(-90 18 18)"/><text x="18" y="21" text-anchor="middle" class="ring-t">' + Math.round(v) + '%</text></svg>';
  }

  function levelBadge(level) { return '<span class="lvl lvl' + level + '">' + SM.LEVELS[level] + '</span>'; }
  function refText(subjId, ref) {
    const s = SM.subjectMap[subjId]; if (!s || !ref) return '';
    const f = s.files[ref.f]; if (!f) return '';
    return s.folder + ' / ' + f.name + (ref.p ? ' — ' + (f.kind === 'slide' ? 'slide' : 'page') + (/[-,]/.test(ref.p) ? 's ' : ' ') + ref.p : '');
  }
  function fmtTime(sec) { sec = Math.round(sec || 0); const h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60; return h ? h + 'h ' + m + 'm' : m ? m + 'm ' + s + 's' : s + 's'; }
  function fmtDate(ts) { if (!ts) return '—'; const d = new Date(ts); return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) + ' ' + d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' }); }
  function download(name, text, type) {
    const blob = new Blob([text], { type: type || 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  function shuffle(a, seed) { const r = seed ? (function () { let s = parseInt(SM.hash(String(seed)), 36) || 7; return function () { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; }; })() : Math.random; const o = a.slice(); for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); const t = o[i]; o[i] = o[j]; o[j] = t; } return o; }

  // global delegated handlers for code blocks
  document.addEventListener('click', function (e) {
    const b = e.target.closest('[data-act]'); if (!b) return;
    const act = b.getAttribute('data-act');
    const cb = b.closest('.codeblock');
    if (act === 'copy-code' && cb) {
      const txt = cb.querySelector('.code-src').value;
      const ok = function () { toast('Code copied', 'success'); };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(txt).then(ok, function () { fallbackCopy(txt); ok(); });
      else { fallbackCopy(txt); ok(); }
    } else if (act === 'toggle-code' && cb) {
      const pre = cb.querySelector('pre.code'); const hid = pre.hidden = !pre.hidden; b.setAttribute('aria-pressed', String(hid)); b.innerHTML = icon('eye') + (hid ? ' Show' : ' Hide');
    } else if (act === 'toggle-explain' && cb) {
      const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', String(on));
      cb.querySelectorAll('.lx').forEach(function (x) { x.hidden = !on; });
    }
  });
  function fallbackCopy(t) { const ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) { } ta.remove(); }

  SM.ui = { esc: esc, fmt: fmt, icon: icon, subjIcon: subjIcon, toast: toast, modal: modal, closeModal: closeModal, confirm: confirmBox, highlight: highlight, codeBlock: codeBlock, venn: venn, truthTable: truthTable, tree: tree, flow: flow, grid: grid, sqlTable: sqlTable, dataTable: dataTable, ring: ring, levelBadge: levelBadge, refText: refText, fmtTime: fmtTime, fmtDate: fmtDate, download: download, shuffle: shuffle };
})();
