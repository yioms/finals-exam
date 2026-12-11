/* Mini SQL SELECT simulator for the lecture tables (learning aid only — NOT a real DBMS).
   Supports: SELECT * | col[, col] FROM table [WHERE condition] [ORDER BY col [ASC|DESC]]
   Conditions: = <> != > < >= <=, AND, OR, NOT, BETWEEN x AND y, IN (…), LIKE 'pattern' (% and _), IS [NOT] NULL, parentheses. */
(function () {
  'use strict';
  const SM = window.SM;

  function tokenize(s) {
    const out = [];
    let i = 0;
    while (i < s.length) {
      const c = s[i];
      if (/\s/.test(c)) { i++; continue; }
      if (c === ';') { i++; continue; }
      if (c === "'" || c === '"' || c === '“' || c === '”' || c === '‘' || c === '’') {
        const close = (c === '“' || c === '”') ? /[”“"]/ : (c === '‘' || c === '’') ? /[’‘']/ : new RegExp(c === '"' ? '"' : "'");
        let j = i + 1; let v = '';
        while (j < s.length && !close.test(s[j])) { v += s[j]; j++; }
        if (j >= s.length) throw new Error('Unclosed string literal');
        out.push({ t: 'str', v: v }); i = j + 1; continue;
      }
      let m = s.slice(i).match(/^(<>|!=|>=|<=|=|>|<)/);
      if (m) { out.push({ t: 'op', v: m[0] === '!=' ? '<>' : m[0] }); i += m[0].length; continue; }
      if (c === '(' || c === ')' || c === ',' || c === '*') { out.push({ t: c }); i++; continue; }
      m = s.slice(i).match(/^-?\d+(\.\d+)?/);
      if (m) { out.push({ t: 'num', v: Number(m[0]) }); i += m[0].length; continue; }
      m = s.slice(i).match(/^[A-Za-z_][A-Za-z0-9_.]*/);
      if (m) {
        const w = m[0]; const u = w.toUpperCase();
        if (['SELECT', 'FROM', 'WHERE', 'AND', 'OR', 'NOT', 'BETWEEN', 'IN', 'LIKE', 'IS', 'NULL', 'ORDER', 'BY', 'ASC', 'DESC'].indexOf(u) >= 0) out.push({ t: 'kw', v: u });
        else out.push({ t: 'id', v: w });
        i += w.length; continue;
      }
      throw new Error('Unexpected character "' + c + '"');
    }
    return out;
  }

  function likeToRegex(p) {
    let r = '^';
    for (const ch of p) {
      if (ch === '%') r += '.*';
      else if (ch === '_') r += '.';
      else r += ch.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }
    return new RegExp(r + '$', 'i');
  }

  function run(sql) {
    let toks;
    try { toks = tokenize(String(sql)); } catch (e) { return { error: e.message }; }
    let p = 0;
    const peek = function () { return toks[p]; };
    const isKw = function (v) { return toks[p] && toks[p].t === 'kw' && toks[p].v === v; };
    const expect = function (v) { if (!isKw(v)) throw new Error('Expected ' + v); p++; };
    try {
      expect('SELECT');
      const cols = [];
      if (peek() && peek().t === '*') { cols.push('*'); p++; }
      else {
        do { const t = peek(); if (!t || t.t !== 'id') throw new Error('Expected a column name'); cols.push(t.v.split('.').pop()); p++; } while (peek() && peek().t === ',' && ++p);
      }
      expect('FROM');
      const tt = peek(); if (!tt || tt.t !== 'id') throw new Error('Expected a table name');
      p++;
      const tname = Object.keys(SM.sqlTables).find(function (k) { return k.toLowerCase() === tt.v.toLowerCase(); });
      if (!tname) throw new Error('Unknown table "' + tt.v + '". Available: ' + Object.keys(SM.sqlTables).join(', '));
      const table = SM.sqlTables[tname];
      const colIndex = function (name) {
        const i = table.cols.findIndex(function (c) { return c.toLowerCase() === String(name).split('.').pop().toLowerCase(); });
        if (i < 0) throw new Error('Unknown column "' + name + '" in ' + tname + ' (columns: ' + table.cols.join(', ') + ')');
        return i;
      };
      let cond = null;
      if (isKw('WHERE')) { p++; cond = parseOr(); }
      let order = null;
      if (isKw('ORDER')) { p++; expect('BY'); const c = peek(); if (!c || c.t !== 'id') throw new Error('Expected column after ORDER BY'); p++; order = { i: colIndex(c.v), desc: false }; if (isKw('DESC')) { order.desc = true; p++; } else if (isKw('ASC')) p++; }
      if (p < toks.length) throw new Error('Unexpected text near "' + (toks[p].v || toks[p].t) + '"');

      function value() {
        const t = peek(); if (!t) throw new Error('Expected a value');
        if (t.t === 'num' || t.t === 'str') { p++; return { lit: t.v }; }
        if (t.t === 'id') { p++; return { col: colIndex(t.v) }; }
        if (isKw('NULL')) { p++; return { lit: null }; }
        throw new Error('Expected a value');
      }
      function parseOr() { let l = parseAnd(); while (isKw('OR')) { p++; const r = parseAnd(); const a = l; l = function (row) { return a(row) || r(row); }; } return l; }
      function parseAnd() { let l = parseNot(); while (isKw('AND')) { p++; const r = parseNot(); const a = l; l = function (row) { return a(row) && r(row); }; } return l; }
      function parseNot() { if (isKw('NOT')) { p++; const e = parseNot(); return function (row) { return !e(row); }; } return parsePred(); }
      function parsePred() {
        if (peek() && peek().t === '(') { p++; const e = parseOr(); if (!peek() || peek().t !== ')') throw new Error('Missing )'); p++; return e; }
        const left = value();
        const get = function (v, row) { return v.col !== undefined ? row[v.col] : v.lit; };
        const cmp = function (a, b) { if (a === null || b === null) return null; const na = Number(a), nb = Number(b); if (!isNaN(na) && !isNaN(nb) && String(a).trim() !== '' && String(b).trim() !== '') return na - nb; return String(a).toLowerCase().localeCompare(String(b).toLowerCase()); };
        let neg = false;
        if (isKw('IS')) { p++; if (isKw('NOT')) { neg = true; p++; } expect('NULL'); return function (row) { const v = get(left, row); return neg ? v !== null && v !== undefined : v === null || v === undefined; }; }
        if (isKw('NOT')) { neg = true; p++; }
        if (isKw('BETWEEN')) { p++; const lo = value(); expect('AND'); const hi = value(); return function (row) { const v = get(left, row); const r = cmp(v, get(lo, row)) >= 0 && cmp(v, get(hi, row)) <= 0; return neg ? !r : r; }; }
        if (isKw('IN')) { p++; if (!peek() || peek().t !== '(') throw new Error('Expected ( after IN'); p++; const list = []; do { list.push(value()); } while (peek() && peek().t === ',' && ++p); if (!peek() || peek().t !== ')') throw new Error('Expected ) to close IN list'); p++; return function (row) { const v = get(left, row); const r = list.some(function (x) { return cmp(v, get(x, row)) === 0; }); return neg ? !r : r; }; }
        if (isKw('LIKE')) { p++; const pat = value(); return function (row) { const v = get(left, row); const r = likeToRegex(String(get(pat, row))).test(String(v)); return neg ? !r : r; }; }
        if (neg) throw new Error('Expected BETWEEN, IN or LIKE after NOT');
        const op = peek(); if (!op || op.t !== 'op') throw new Error('Expected a comparison operator (=, <>, >, <, >=, <=)');
        p++;
        const right = value();
        return function (row) {
          const c = cmp(get(left, row), get(right, row)); if (c === null) return false;
          switch (op.v) { case '=': return c === 0; case '<>': return c !== 0; case '>': return c > 0; case '<': return c < 0; case '>=': return c >= 0; case '<=': return c <= 0; }
          return false;
        };
      }

      let rows = table.rows.filter(function (r) { return cond ? cond(r) : true; });
      if (order) rows = rows.slice().sort(function (a, b) { const x = a[order.i], y = b[order.i]; const c = (typeof x === 'number' && typeof y === 'number') ? x - y : String(x).localeCompare(String(y)); return order.desc ? -c : c; });
      const outCols = cols[0] === '*' ? table.cols.slice() : cols.map(function (c) { return table.cols[colIndex(c)]; });
      const idx = outCols.map(colIndex);
      return { table: tname, cols: outCols, rows: rows.map(function (r) { return idx.map(function (i) { return r[i]; }); }) };
    } catch (e) {
      return { error: e.message };
    }
  }

  // JOIN results for candidates c / employees e ON e.fullname = c.fullname
  function join(kind) {
    const C = SM.sqlTables.candidates.rows, E = SM.sqlTables.employees.rows;
    const out = [];
    const matchE = function (c) { return E.filter(function (e) { return e[1] === c[1]; }); };
    if (kind === 'inner' || kind === 'left' || kind === 'full' || kind === 'left-only' || kind === 'full-only') {
      C.forEach(function (c) {
        const m = matchE(c);
        if (m.length) { if (kind === 'inner' || kind === 'left' || kind === 'full') m.forEach(function (e) { out.push([c[0], c[1], e[0], e[1]]); }); }
        else if (kind !== 'inner') out.push([c[0], c[1], null, null]);
      });
    }
    if (kind === 'right' || kind === 'right-only') {
      E.forEach(function (e) {
        const m = C.filter(function (c) { return c[1] === e[1]; });
        if (m.length) { if (kind === 'right') m.forEach(function (c) { out.push([c[0], c[1], e[0], e[1]]); }); }
        else out.push([null, null, e[0], e[1]]);
      });
    }
    if (kind === 'full' || kind === 'full-only') {
      E.forEach(function (e) { if (!C.some(function (c) { return c[1] === e[1]; })) out.push([null, null, e[0], e[1]]); });
    }
    return out;
  }

  SM.SqlSim = { run: run, join: join, likeToRegex: likeToRegex, joinCols: ['candidate_id', 'candidate_name', 'employee_id', 'employee_name'] };
})();
