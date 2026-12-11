/* Discrete Mathematics: formula library + computed practice generators.
   Generated questions are calculated by the app's logic/set engine (js/logic.js), so every answer is
   computed rather than typed by hand. They are labelled "Generated (computed)" in the interface. */
SM.formulas = SM.formulas || [];
SM.formulas.push(
  { sid: 'dm', lid: 'dm1', stid: 'dm1-6', name: 'Rows of a truth table', f: 'R = 2ⁿ', x: 'R = number of rows, n = number of propositional variables.', ref: { f: 'f1', p: '21' } },
  { sid: 'dm', lid: 'dm1', stid: 'dm1-8', name: 'Negation of an implication', f: '¬(p → q) ≡ p ∧ ¬q', x: 'Proved by truth table on page 26.', ref: { f: 'f1', p: '26' } },
  { sid: 'dm', lid: 'dm1', stid: 'dm1-8', name: 'Biconditional as two implications', f: 'p ↔ q ≡ (p → q) ∧ (q → p)', x: 'Proved by truth table on page 26.', ref: { f: 'f1', p: '26' } },
  { sid: 'dm', lid: 'dm1', stid: 'dm1-1', name: 'Argument', f: 'premises + conclusion = argument', x: 'Page 5.', ref: { f: 'f1', p: '5' } },
  { sid: 'dm', lid: 'dm3', stid: 'dm3-2', name: 'Cardinality of consecutive integers', f: '|{a, …, b}| = b − a + 1', x: 'From the page-36 example: 38 − 23 + 1 = 16.', ref: { f: 'f1', p: '36' } },
  { sid: 'dm', lid: 'dm3', stid: 'dm3-2', name: 'Number of subsets (power set size)', f: '|P(A)| = 2^|A|', x: 'Supplementary; matches the page-38 example (3 elements → 8 subsets).', ref: { f: 'f1', p: '38' } },
  { sid: 'dm', lid: 'dm3', stid: 'dm3-3', name: 'Union', f: 'A ∪ B', x: 'Elements in A or B.', ref: { f: 'f1', p: '44' } },
  { sid: 'dm', lid: 'dm3', stid: 'dm3-3', name: 'Intersection', f: 'A ∩ B', x: 'Elements in both A and B.', ref: { f: 'f1', p: '45' } },
  { sid: 'dm', lid: 'dm3', stid: 'dm3-3', name: 'Complement', f: 'Aᶜ = U − A', x: 'Elements of the universe not in A.', ref: { f: 'f1', p: '46' } },
  { sid: 'dm', lid: 'dm3', stid: 'dm3-3', name: 'Difference', f: 'A − B = {x | x ∈ A and x ∉ B}', x: 'Start with A and remove elements of B.', ref: { f: 'f1', p: '47' } },
  { sid: 'dm', lid: 'dm3', stid: 'dm3-3', name: 'Symmetric difference', f: 'A ⊕ B = {x | (x ∈ A and x ∉ B) or (x ∉ A and x ∈ B)}', x: 'In exactly one of the sets.', ref: { f: 'f1', p: '48' } },
  { sid: 'dm', lid: 'dm3', stid: 'dm3-3', name: 'Cartesian product', f: 'A × B = {(a, b) | a ∈ A and b ∈ B}', x: '|A × B| = |A|·|B| (supplementary).', ref: { f: 'f1', p: '49' } }
);

SM.addGenerator(function (out) {
  const L = SM.Logic;
  const TF = function (v) { return v ? 'True' : 'False'; };
  // 1) Evaluate compound propositions for given truth values
  const exprs = [
    ['~p & q', 1], ['p | ~q', 1], ['~(p & q)', 2], ['~p | ~q', 2], ['(p -> q) & q', 2], ['p <-> ~q', 2],
    ['(p | q) -> r', 2], ['p & (q | r)', 2], ['~p -> (q & r)', 3], ['(p & q) | (~p & r)', 3],
    ['(p -> q) <-> (~q -> ~p)', 3], ['~(p | q) <-> (~p & ~q)', 3], ['(p -> r) & (q -> r)', 3], ['p -> (q -> r)', 3]
  ];
  const assigns2 = [{ p: true, q: false }, { p: false, q: true }, { p: false, q: false }, { p: true, q: true }];
  const assigns3 = [{ p: true, q: false, r: false }, { p: false, q: true, r: true }, { p: true, q: true, r: false }, { p: false, q: false, r: true }];
  exprs.forEach(function (e, i) {
    const ast = L.parse(e[0]);
    const vars = L.vars(ast);
    const pool = vars.length === 3 ? assigns3 : assigns2;
    [pool[i % 4], pool[(i + 2) % 4]].forEach(function (a) {
      const v = L.evaluate(ast, a);
      const given = vars.map(function (k) { return k + ' = ' + (a[k] ? 'T' : 'F'); }).join(', ');
      out.push({
        subjectId: 'dm', lessonId: 'dm1', s: 'dm1-6', d: e[1], gen: 'computed',
        mc: 'Given ' + given + ', what is the truth value of ' + L.pretty(ast) + '?',
        c: [TF(v), TF(!v)],
        why: 'Substitute the values and apply the precedence rules (not, and, or, if-then, iff). Computed result: ' + L.pretty(ast) + ' = ' + (v ? 'T' : 'F') + '.',
        steps: L.steps(ast, a), r: '19-24'
      });
    });
  });
  // 2) Classify sentences: tautology / contradiction / contingency
  const cls = ['p | ~p', 'p & ~p', 'p -> p', 'p -> q', '(p & q) -> p', 'p -> (p | q)', '(p -> q) & (p & ~q)', '(p & (p -> q)) -> q', 'p <-> ~p', '(p | q) & ~p', '~(p & ~p)', '(p -> q) | (q -> p)'];
  cls.forEach(function (e) {
    const ast = L.parse(e);
    const k = L.classify(ast);
    const labels = { tautology: 'Valid (tautology)', contradiction: 'Contradictory (absurdity)', contingency: 'Satisfiable but not valid (contingency)' };
    const order = ['tautology', 'contradiction', 'contingency'];
    const c = [labels[k]].concat(order.filter(function (x) { return x !== k; }).map(function (x) { return labels[x]; }));
    out.push({ subjectId: 'dm', lessonId: 'dm1', s: 'dm1-7', d: 3, gen: 'computed', mc: 'Classify the sentence ' + L.pretty(ast) + '.', c: c, why: 'Build its truth table: ' + L.columnText(ast) + '. ' + (k === 'tautology' ? 'True in every row → valid.' : k === 'contradiction' ? 'False in every row → contradictory.' : 'True in some rows only → satisfiable (contingency).'), r: '25' });
  });
  // 3) Count true rows
  ['p | q', 'p & q & r', 'p -> q', '(p | q) & ~r', 'p <-> q', '~p | (q & r)'].forEach(function (e) {
    const ast = L.parse(e);
    const rows = L.table(ast);
    const t = rows.filter(function (r) { return r.value; }).length;
    out.push({ subjectId: 'dm', lessonId: 'dm1', s: 'dm1-6', d: 2, gen: 'computed', pr: 'In the truth table of ' + L.pretty(ast) + ', how many rows are TRUE?', given: L.vars(ast).length + ' variables → ' + rows.length + ' rows', a: String(t), num: true, steps: ['Rows = 2^' + L.vars(ast).length + ' = ' + rows.length, 'Result column: ' + L.columnText(ast), 'True rows = ' + t], why: 'Computed from the full truth table.', r: '21' });
  });

  // 4) Set operations on fixed example sets
  const S = SM.Sets;
  const pairs = [
    [[1, 2, 3, 4], [3, 4, 5, 6]], [[2, 4, 6, 8], [1, 2, 3, 4]], [[1, 3, 5, 7, 9], [3, 6, 9]], [[5, 6, 7], [1, 2, 3]], [[1, 2, 3, 4, 5, 6], [2, 4]]
  ];
  pairs.forEach(function (p, i) {
    const A = p[0], B = p[1];
    const ops = [['∪', 'union', S.union(A, B), 1], ['∩', 'intersection', S.inter(A, B), 1], ['−', 'difference', S.diff(A, B), 2], ['⊕', 'symmetric difference', S.sym(A, B), 2]];
    ops.forEach(function (o) {
      out.push({ subjectId: 'dm', lessonId: 'dm3', s: 'dm3-3', d: o[3], gen: 'computed', pr: 'A = ' + S.fmt(A) + ' and B = ' + S.fmt(B) + '. Find A ' + o[0] + ' B. (Write the set in braces, e.g. {1,2}; write {} for the empty set.)', given: 'A = ' + S.fmt(A) + ', B = ' + S.fmt(B), a: S.fmt(o[2]), set: true, steps: S.explain(o[1], A, B), why: 'Computed ' + o[1] + ': ' + S.fmt(o[2]) + '.', r: '44-48' });
    });
    if (i < 3) {
      const U = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
      out.push({ subjectId: 'dm', lessonId: 'dm3', s: 'dm3-3', d: 2, gen: 'computed', pr: 'Universe U = {1,…,10} and A = ' + S.fmt(A) + '. Find Aᶜ.', given: 'U = {1,…,10}', a: S.fmt(S.diff(U, A)), set: true, steps: ['Start with U = {1,2,3,4,5,6,7,8,9,10}', 'Remove the elements of A: ' + S.fmt(A), 'Aᶜ = ' + S.fmt(S.diff(U, A))], why: 'Complement = universe minus A.', r: '46' });
      out.push({ subjectId: 'dm', lessonId: 'dm3', s: 'dm3-5', d: 2, gen: 'computed', pr: 'U = {1,…,10}. Write the bit string of A = ' + S.fmt(A) + '.', given: 'Bit is 1 if the element is in A', a: S.bits(U, A), text: true, steps: ['Check 1 to 10 in order', 'Write 1 for members of A, 0 otherwise', S.bits(U, A)], why: 'Computer representation of sets (slide 53).', r: '53' });
    }
  });
  // 5) Power set and Cartesian product sizes
  [2, 3, 5, 6].forEach(function (n) {
    out.push({ subjectId: 'dm', lessonId: 'dm3', s: 'dm3-2', d: 2, gen: 'computed', pr: 'A set A has ' + n + ' elements. How many elements does its power set P(A) have?', given: '|A| = ' + n, a: String(Math.pow(2, n)), num: true, steps: ['|P(A)| = 2^|A|', '= 2^' + n, '= ' + Math.pow(2, n)], why: 'Each element is either in or out of a subset.', r: '38' });
  });
  [[3, 4], [2, 5], [4, 4]].forEach(function (m) {
    out.push({ subjectId: 'dm', lessonId: 'dm3', s: 'dm3-3', d: 2, gen: 'computed', pr: '|A| = ' + m[0] + ' and |B| = ' + m[1] + '. How many ordered pairs are in A × B?', given: '|A| = ' + m[0] + ', |B| = ' + m[1], a: String(m[0] * m[1]), num: true, steps: ['|A × B| = |A| · |B|', '= ' + m[0] + ' · ' + m[1], '= ' + m[0] * m[1]], why: 'Every element of A pairs with every element of B.', r: '49' });
  });
});
