/* Safe propositional-logic parser/evaluator and set helpers (no eval). Used by the truth-table tool,
   lesson truth tables and computed practice questions. */
(function () {
  'use strict';
  const SM = window.SM;

  // Tokens: variables (single lowercase letters or words), ~ ¬ ! not, & ∧ ^ and, | ∨ v or, -> → =>, <-> ↔ <=> iff, xor ⊕, T/F constants, parentheses
  function tokenize(src) {
    const s = String(src).trim();
    const out = [];
    let i = 0;
    while (i < s.length) {
      const c = s[i];
      if (/\s/.test(c)) { i++; continue; }
      const rest = s.slice(i);
      let m;
      if ((m = rest.match(/^(<->|<=>|↔|⇔)/))) { out.push({ t: 'iff' }); i += m[0].length; continue; }
      if ((m = rest.match(/^(->|=>|→|⇒)/))) { out.push({ t: 'imp' }); i += m[0].length; continue; }
      if ((m = rest.match(/^(~|¬|!|-(?!>))/))) { out.push({ t: 'not' }); i += m[0].length; continue; }
      if ((m = rest.match(/^(&&|&|∧|\^|\*)/))) { out.push({ t: 'and' }); i += m[0].length; continue; }
      if ((m = rest.match(/^(\|\||\||∨|\+)/))) { out.push({ t: 'or' }); i += m[0].length; continue; }
      if ((m = rest.match(/^⊕/))) { out.push({ t: 'xor' }); i += 1; continue; }
      if (c === '(' || c === ')') { out.push({ t: c }); i++; continue; }
      if ((m = rest.match(/^[A-Za-z_][A-Za-z0-9_]*/))) {
        const w = m[0];
        const lw = w.toLowerCase();
        if (lw === 'not') out.push({ t: 'not' });
        else if (lw === 'and') out.push({ t: 'and' });
        else if (lw === 'or' || lw === 'v') out.push({ t: 'or' });
        else if (lw === 'xor') out.push({ t: 'xor' });
        else if (lw === 'iff') out.push({ t: 'iff' });
        else if (lw === 'implies' || lw === 'then') out.push({ t: 'imp' });
        else if (w === 'T' || lw === 'true') out.push({ t: 'const', v: true });
        else if (w === 'F' || lw === 'false') out.push({ t: 'const', v: false });
        else out.push({ t: 'var', name: lw });
        i += w.length; continue;
      }
      throw new Error('Unexpected character "' + c + '" at position ' + (i + 1));
    }
    return out;
  }

  // Precedence (lecture): not > and > or > if-then > iff. xor treated just below or (VB order Not, And, Or, Xor).
  function parse(src) {
    const toks = tokenize(src);
    let p = 0;
    const peek = function () { return toks[p]; };
    const eat = function (t) { if (toks[p] && toks[p].t === t) { p++; return true; } return false; };
    function parseIff() { let l = parseImp(); while (eat('iff')) { l = { op: 'iff', a: l, b: parseImp() }; } return l; }
    function parseImp() { const l = parseXor(); if (eat('imp')) { return { op: 'imp', a: l, b: parseImp() }; } return l; } // right assoc
    function parseXor() { let l = parseOr(); while (eat('xor')) { l = { op: 'xor', a: l, b: parseOr() }; } return l; }
    function parseOr() { let l = parseAnd(); while (eat('or')) { l = { op: 'or', a: l, b: parseAnd() }; } return l; }
    function parseAnd() { let l = parseNot(); while (eat('and')) { l = { op: 'and', a: l, b: parseNot() }; } return l; }
    function parseNot() { if (eat('not')) return { op: 'not', a: parseNot() }; return parseAtom(); }
    function parseAtom() {
      const t = peek();
      if (!t) throw new Error('Expression ended unexpectedly');
      if (t.t === '(') { p++; const e = parseIff(); if (!eat(')')) throw new Error('Missing closing parenthesis'); return e; }
      if (t.t === 'var') { p++; return { op: 'var', name: t.name }; }
      if (t.t === 'const') { p++; return { op: 'const', v: t.v }; }
      throw new Error('Unexpected "' + (t.t) + '"');
    }
    if (!toks.length) throw new Error('Empty expression');
    const ast = parseIff();
    if (p < toks.length) throw new Error('Unexpected token near position ' + (p + 1));
    return ast;
  }

  function evaluate(n, env) {
    switch (n.op) {
      case 'var': if (!(n.name in env)) throw new Error('No value for ' + n.name); return !!env[n.name];
      case 'const': return n.v;
      case 'not': return !evaluate(n.a, env);
      case 'and': return evaluate(n.a, env) && evaluate(n.b, env);
      case 'or': return evaluate(n.a, env) || evaluate(n.b, env);
      case 'xor': return evaluate(n.a, env) !== evaluate(n.b, env);
      case 'imp': return !evaluate(n.a, env) || evaluate(n.b, env);
      case 'iff': return evaluate(n.a, env) === evaluate(n.b, env);
    }
    throw new Error('Bad node');
  }

  function vars(n, acc) {
    acc = acc || [];
    if (n.op === 'var') { if (acc.indexOf(n.name) < 0) acc.push(n.name); }
    else { if (n.a) vars(n.a, acc); if (n.b) vars(n.b, acc); }
    return acc.slice().sort();
  }

  const SYM = { and: ' ∧ ', or: ' ∨ ', xor: ' ⊕ ', imp: ' → ', iff: ' ↔ ' };
  const PREC = { iff: 1, imp: 2, xor: 3, or: 4, and: 5, not: 6, var: 7, const: 7 };
  function pretty(n, parent) {
    let s;
    if (n.op === 'var') s = n.name;
    else if (n.op === 'const') s = n.v ? 'T' : 'F';
    else if (n.op === 'not') s = '¬' + pretty(n.a, n);
    else s = pretty(n.a, n) + SYM[n.op] + pretty(n.b, n);
    if (parent && PREC[n.op] < 7) {
      if (parent.op === 'not' && n.op !== 'not') return '(' + s + ')';
      // parenthesize any binary sub-expression inside a different binary operator, for readability
      if (parent.op !== 'not' && n.op !== 'not' && (PREC[n.op] <= PREC[parent.op] || n.op !== parent.op)) return '(' + s + ')';
    }
    return s;
  }

  // Sub-expressions in evaluation order (for step columns)
  function subexprs(n, acc) {
    acc = acc || [];
    if (n.op === 'var' || n.op === 'const') return acc;
    if (n.a) subexprs(n.a, acc);
    if (n.b) subexprs(n.b, acc);
    const key = pretty(n);
    if (!acc.some(function (x) { return x.key === key; })) acc.push({ key: key, node: n });
    return acc;
  }

  // Rows: rightmost variable alternates fastest (as in the lecture's step 3)
  function table(ast, extraAsts) {
    let vs = vars(ast);
    (extraAsts || []).forEach(function (e) { vars(e).forEach(function (v) { if (vs.indexOf(v) < 0) vs.push(v); }); });
    vs = vs.sort();
    const n = vs.length;
    const rows = [];
    for (let i = 0; i < Math.pow(2, n); i++) {
      const env = {};
      vs.forEach(function (v, k) { env[v] = !((i >> (n - 1 - k)) & 1); });
      rows.push({ env: env, value: evaluate(ast, env), extra: (extraAsts || []).map(function (e) { return evaluate(e, env); }) });
    }
    rows.vars = vs;
    return rows;
  }

  function classify(ast) {
    const rows = table(ast);
    const t = rows.filter(function (r) { return r.value; }).length;
    if (t === rows.length) return 'tautology';
    if (t === 0) return 'contradiction';
    return 'contingency';
  }

  function columnText(ast) { return table(ast).map(function (r) { return r.value ? 'T' : 'F'; }).join(', '); }

  function steps(ast, env) {
    return subexprs(ast).map(function (s) { return s.key + ' = ' + (evaluate(s.node, env) ? 'T' : 'F'); });
  }

  SM.Logic = { tokenize: tokenize, parse: parse, evaluate: evaluate, vars: vars, pretty: pretty, table: table, classify: classify, columnText: columnText, steps: steps, subexprs: subexprs };

  // ---------- Sets ----------
  function uniq(a) { const o = []; a.forEach(function (x) { if (o.indexOf(x) < 0) o.push(x); }); return o; }
  function sortVals(a) { return a.slice().sort(function (x, y) { const nx = Number(x), ny = Number(y); if (!isNaN(nx) && !isNaN(ny)) return nx - ny; return String(x).localeCompare(String(y)); }); }
  const Sets = {
    union: function (A, B) { return sortVals(uniq(A.concat(B))); },
    inter: function (A, B) { return sortVals(uniq(A.filter(function (x) { return B.indexOf(x) >= 0; }))); },
    diff: function (A, B) { return sortVals(uniq(A.filter(function (x) { return B.indexOf(x) < 0; }))); },
    sym: function (A, B) { return Sets.union(Sets.diff(A, B), Sets.diff(B, A)); },
    product: function (A, B) { const o = []; A.forEach(function (a) { B.forEach(function (b) { o.push('(' + a + ', ' + b + ')'); }); }); return o; },
    power: function (A) { const o = [[]]; A.forEach(function (x) { const n = o.length; for (let i = 0; i < n; i++) o.push(o[i].concat([x])); }); return o.sort(function (a, b) { return a.length - b.length; }); },
    fmt: function (A) { return '{' + A.join(',') + '}'; },
    pretty: function (A) { return A.length ? '{' + A.join(', ') + '}' : '∅'; },
    bits: function (U, A) { return U.map(function (x) { return A.indexOf(x) >= 0 ? '1' : '0'; }).join(''); },
    parse: function (str) {
      // "{1, 2, 3}" or "1 2 3" or "a,b" -> array (numbers kept as numbers). "{}" / "∅" -> []
      let s = String(str || '').trim();
      if (s === '∅' || s === '{}' || s === '' || s.toLowerCase() === 'empty') return [];
      s = s.replace(/^\{|\}$/g, '');
      return sortVals(uniq(s.split(/[\s,;]+/).filter(Boolean).map(function (x) { return /^-?\d+(\.\d+)?$/.test(x) ? Number(x) : x; })));
    },
    equal: function (a, b) { const A = Sets.parse(a), B = Sets.parse(b); return A.length === B.length && A.every(function (x) { return B.some(function (y) { return String(y) === String(x); }); }); },
    explain: function (kind, A, B) {
      const f = Sets.pretty;
      if (kind === 'union') return ['Start with every element of A: ' + f(A), 'Add elements of B not already listed', 'A ∪ B = ' + f(Sets.union(A, B))];
      if (kind === 'intersection') return ['Keep only elements found in BOTH A and B', 'A ∩ B = ' + f(Sets.inter(A, B))];
      if (kind === 'difference') return ['Start with A: ' + f(A), 'Remove every element that is also in B', 'A − B = ' + f(Sets.diff(A, B))];
      return ['A − B = ' + f(Sets.diff(A, B)), 'B − A = ' + f(Sets.diff(B, A)), 'A ⊕ B = (A − B) ∪ (B − A) = ' + f(Sets.sym(A, B))];
    }
  };
  SM.Sets = Sets;
})();
