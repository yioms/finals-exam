/* MS101 - Discrete Mathematics | Source: DISCRETEE/MS101_Week_2-4_Logic-and-Sets.pdf (55 pages) */
SM.addSubject({
  id: 'dm',
  code: 'MS101',
  title: 'Discrete Mathematics',
  short: 'Discrete Math',
  folder: 'DISCRETEE',
  color: 'blue',
  icon: 'sigma',
  files: {
    f1: { name: 'MS101_Week_2-4_Logic-and-Sets.pdf', kind: 'page', pages: 55 }
  },
  description: 'Week 2 – 4: Logic and Sets. Propositional logic, truth tables, predicates and quantifiers, sets, set operations and Venn diagrams.'
});

SM.addLesson('dm', {
  id: 'dm1', n: 'Week 2', title: 'Propositional Logic',
  ref: { f: 'f1', p: '1-27' },
  obj: [
    'Describe the syntax and semantics of propositional logic.',
    'Illustrate the logical relationships of propositions using truth tables.'
  ],
  summary: 'Logic is the study of consequences and the art and science of reasoning. Propositional logic deals with propositions — declarative statements that are either true or false but not both. Sentences are built from propositions and five logical connectives (NOT, AND, OR, IF-THEN, IF AND ONLY IF). Their meaning (semantics) is a truth value, defined by truth tables with R = 2ⁿ rows. Sentences can be satisfiable (contingency), contradictory (absurdity) or valid (tautology).',
  quick: [
    'Logic = the study of consequences; the art and science of reasoning.',
    'Argument = premises + conclusion. Valid if the conclusion MUST be true whenever all premises are true.',
    'Proposition = declarative statement that is either true or false, but not both.',
    'Building blocks of PL syntax: propositions and logical connectives.',
    'Five basic connectives: NOT (~ / ¬), AND (∧), OR (∨), IF-THEN (→), IF AND ONLY IF (↔).',
    'Equivalent terms: negation, conjunction, disjunction, implication/conditional, equivalence/biconditional.',
    'Precedence (highest → lowest): not, and, or, if-then, if and only if.',
    'Semantics = the truth or falsity of a sentence (assignment of a truth value).',
    'Truth table rows: R = 2ⁿ, where n = number of propositional variables.',
    'p ∧ q is true only when both are true; p ∨ q is false only when both are false.',
    'p → q is false only when p is true and q is false; p ↔ q is true when p and q have the same value.',
    'Satisfiable = true for some interpretation (contingency). Contradictory = false for every interpretation (absurdity). Valid = true for every interpretation (tautology).',
    '¬(p → q) ≡ p ∧ ¬q   and   p ↔ q ≡ (p → q) ∧ (q → p).'
  ],
  misc: [
    'An argument is NOT valid just because its conclusion happens to be true — it is valid only if the conclusion must be true whenever all premises are true.',
    'Questions ("What time is it?") and exclamations ("Wow!") are not propositions because they cannot be true or false.',
    '"x is an integer" is not a proposition until x is given a value — it is a predicate.',
    'p → q is TRUE when p is false (regardless of q). Many students wrongly mark it false.',
    'A satisfiable sentence is not necessarily valid: it only needs to be true for SOME interpretation.'
  ],
  subs: [
    {
      id: 'dm1-1', title: 'Discrete Mathematics, Logic and Arguments', ref: { f: 'f1', p: '3-6' }, pri: ['definition', 'understand'],
      blocks: [
        { t: 'def', term: 'Discrete Mathematics', def: 'The branch of mathematics dealing with objects that can consider only distinct, separated values, involving discrete elements that uses algebra and arithmetic.', simple: 'Math about separate, countable things (like whole numbers or true/false values) rather than smooth, continuous quantities.' },
        { t: 'def', term: 'Logic', def: 'The study of consequences; it is also the art and science of reasoning. It is a science since it uses principles, laws and methods in solving problems such as in proving the validity of a given argument.', simple: 'Logic studies what follows from what — whether a conclusion really follows from the given facts.' },
        { t: 'formula', f: 'premises + conclusion = argument', x: 'An argument is made of premises and one conclusion.' },
        { t: 'def', term: 'Argument', def: 'A set of statements, one of which is called the conclusion and the rest of which are called premises.', simple: 'Some starting statements (premises) offered to support a final statement (conclusion).' },
        { t: 'def', term: 'Premises', def: 'The statements in an argument other than the conclusion.', simple: 'The supporting statements of an argument.', grp: 'arg-part' },
        { t: 'def', term: 'Conclusion', def: 'The statement in an argument that is supported by the premises.', simple: 'The final claim the argument is trying to prove.', grp: 'arg-part' },
        { t: 'def', term: 'Valid argument', def: 'An argument in which the conclusion must be true whenever the premises are all true.', simple: 'If all the premises were true, the conclusion could not possibly be false.', grp: 'validity' },
        { t: 'def', term: 'Invalid argument', def: 'An argument that is not valid; it is possible for all the premises to be true and the conclusion to be false.', simple: 'The premises can all be true while the conclusion is still false.', grp: 'validity' },
        { t: 'ex', title: 'Example arguments from the lecture (page 6)', x: '1. All mathematicians wear earrings. Anyone who wears earrings is an algebraist. Therefore, all mathematicians are algebraists.\n2. All IBM computers can be connected to modems. Computers with modems are hooked to the Internet. IBM computers with modems are hooked to the Internet.\n3. If Howard will take the test and will pass it, then he will be a scholar. He is a scholar. Thus, he will take the test.\n4. If Howard will take the test and will pass it, then he will be a scholar. He is not a scholar. Thus, either he did not take the test or he did not pass it.\n5. I will either get a grade of 1.50 or higher in programming or I will not graduate. If I don\'t graduate, I will go to the province. I got 1.50. Thus, I will not go to the province.' },
        { t: 'steps', title: 'Analysis of the five arguments (supplementary explanation — the slide lists the arguments without answers)', items: [
          '#1 VALID — chain: mathematician → wears earrings → algebraist. If both premises are true, every mathematician must be an algebraist.',
          '#2 VALID — IBM computers with modems are computers with modems, and computers with modems are hooked to the Internet.',
          '#3 INVALID — the premise is (test ∧ pass) → scholar. Knowing he IS a scholar does not tell us he took the test (he could be a scholar for another reason). This error is called "affirming the consequent".',
          '#4 VALID — if (test ∧ pass) → scholar and he is NOT a scholar, then (test ∧ pass) must be false, i.e. he did not take the test OR he did not pass it (modus tollens + De Morgan).',
          '#5 INVALID — "1.50 or not graduate" is already satisfied by getting 1.50, so we learn nothing about graduating. The premises do not force "I will not go to the province".'
        ] },
        { t: 'warn', x: 'Validity is about the FORM of reasoning, not about whether the statements are actually true in real life. Argument #1 is valid even though "all mathematicians wear earrings" is false in reality.' }
      ]
    },
    {
      id: 'dm1-2', title: 'Mathematical Logic: Axioms, Models and Inference Rules', ref: { f: 'f1', p: '7-8' }, pri: ['understand'],
      blocks: [
        { t: 'def', term: 'Mathematical Logic', def: 'The discipline that mathematicians invented in the late nineteenth and early twentieth centuries so they could stop talking nonsense.', simple: 'A precise system of reasoning that mathematicians built (late 1800s–early 1900s) to avoid sloppy arguments.' },
        { t: 'def', term: 'Axioms', def: 'True statements about the model that serve as the starting point; together with inference rules they generate a theory.', simple: 'Statements accepted as true from the start.', grp: 'theory' },
        { t: 'def', term: 'Inference rules', def: 'Rules that let us derive new true statements from the axioms.', simple: 'The allowed "moves" for getting new true statements from old ones.', grp: 'theory' },
        { t: 'def', term: 'Theory', def: 'All statements that can be constructed from the axioms by applying the inference rules.', simple: 'Everything you can prove starting from the axioms using the rules.', grp: 'theory' },
        { t: 'def', term: 'Model', def: 'Typically a collection of objects and relations between them; theories are attempts to describe models.', simple: 'The "world" (objects and their relationships) that a theory is trying to describe.', grp: 'theory' },
        { t: 'ex', title: 'George Washington example (page 8)', x: 'All fish are green (axiom). George Washington is a fish (axiom). From "all X are Y" and "Z is X", we can derive "Z is Y" (inference rule). Thus George Washington is green (theorem). Since we can\'t do anything else with our two axioms and one inference rule, these three statements together form our entire theory about George Washington, fish, and greenness.' },
        { t: 'def', term: 'Theorem', def: 'A new statement derived from axioms by applying inference rules (e.g., "George Washington is green").', simple: 'A proven result.', grp: 'theory' },
        { t: 'simple', x: 'Think of it like a game: axioms are the starting pieces, inference rules are the legal moves, theorems are the positions you can reach, and the theory is the set of all reachable positions.' }
      ]
    },
    {
      id: 'dm1-3', title: 'Propositional Logic and Propositions', ref: { f: 'f1', p: '9-11' }, pri: ['definition', 'exam'],
      blocks: [
        { t: 'def', term: 'Propositional Logic', def: 'Part of logic which deals with statements that are either true or false (but not both) called propositions.', simple: 'The branch of logic about true/false statements and how they combine.', aka: ['PL'] },
        { t: 'def', term: 'Proposition', def: 'A declarative statement which is either true or false, but not both.', simple: 'A sentence that states something and has exactly one truth value.' },
        { t: 'table', title: 'Examples from the slide (page 10) — is it a proposition?', head: ['Statement', 'Proposition?', 'Reason (explanation)'], rows: [
          ['Manila is the capital of the Philippines.', 'Yes', 'Declarative; it is true.'],
          ['1 + 1 = 2', 'Yes', 'Declarative; it is true.'],
          ['What time is it?', 'No', 'A question has no truth value.'],
          ['Wow!', 'No', 'An exclamation has no truth value.'],
          ['x is an integer.', 'No', 'Its truth depends on the unspecified value of x (it is a predicate).']
        ] },
        { t: 'def', term: 'Syntax of propositional logic', def: 'Refers to the structure or form of its sentences. Sentences in PL are constructed using propositions and logical connectives.', simple: 'The grammar rules of logic: how to put propositions and connectives together.', grp: 'synsem' },
        { t: 'list', title: 'Building blocks of sentences in PL', items: ['Proposition', 'Logical connectives'] }
      ]
    },
    {
      id: 'dm1-4', title: 'Logical Connectives', ref: { f: 'f1', p: '12-18' }, pri: ['memorize', 'exam', 'formula'],
      blocks: [
        { t: 'def', term: 'Connectives', def: 'Combining propositions to form a new proposition through the use of connectives.', simple: 'Words/symbols like "not", "and", "or" that join propositions into bigger ones.', aka: ['Logical connectives'] },
        { t: 'list', title: 'Basic Logical Connectives', ord: true, items: ['NOT', 'AND', 'OR', 'IF-THEN', 'IF and ONLY IF'] },
        { t: 'def', term: 'Negation (NOT, ~)', def: 'The negation of p is written as ~p (or ¬p, -p). It has the property that it is false when p is true, and true when p is false.', simple: 'Flip the truth value.', grp: 'conn' },
        { t: 'ex', title: 'Negation example', x: 'p : 8 MB of RAM is enough to run Windows \'95.\n~p : 8 MB of RAM is not enough to run Windows \'95.' },
        { t: 'def', term: 'Conjunction (AND, ∧)', def: 'The and of p and q is written as p ∧ q, and is true only when both p and q are true.', simple: 'Both must be true.', grp: 'conn' },
        { t: 'ex', title: 'Conjunction example', x: 'p : A mouse is an input device.\nq : A printer is an output device.\np ∧ q : A mouse is an input device and a printer is an output device.' },
        { t: 'def', term: 'Disjunction (OR, ∨)', def: 'The or of two propositions p and q is written as p ∨ q, and is true as long as at least one, or possibly both, of p and q is true.', simple: 'At least one must be true (inclusive or).', grp: 'conn' },
        { t: 'ex', title: 'Disjunction example', x: 'p : I will date Ana.\nq : I will date Maria.\np ∨ q : I will date Ana or I will date Maria. (I will date Ana or Maria.)' },
        { t: 'def', term: 'Implication (IF-THEN, →)', def: 'The most important connective for proofs. An implication represents an "if...then" claim. If p implies q, we write p → q. In the conditional statement p → q, p is the premise and q is the conclusion.', simple: '"If p, then q." It only fails when p happens and q does not.', aka: ['Conditional'], grp: 'conn' },
        { t: 'ex', title: 'Implication example', x: 'p : Today is December 24.\nq : Tomorrow is Christmas Day.\np → q : If today is December 24 then tomorrow is Christmas Day.' },
        { t: 'def', term: 'Biconditional (IF AND ONLY IF, ↔)', def: 'Suppose that p → q and q → p, so that either both p and q are true or both p and q are false. In this case we write p ↔ q and say that p holds if and only if q holds.', simple: 'p and q always have the same truth value.', aka: ['Equivalence'], grp: 'conn' },
        { t: 'ex', title: 'Biconditional example', x: 'p : I will marry you.\nq : You love me.\np ↔ q : I will marry you if and only if you love me.' },
        { t: 'table', title: 'The Logical Connectives (page 18)', match: true, head: ['Name', 'Symbol', 'Syntax', 'Verbal form', 'Equivalent term', 'Other keywords'], rows: [
          ['not', '~', '~p', 'not p', 'negation', '"the denial of p"; "it is not the case that p"'],
          ['and', '∧', 'p ∧ q', 'p and q', 'conjunction', '"both p and q"; "but"; "while"'],
          ['or', '∨', 'p ∨ q', 'p or q', 'disjunction', '"either p or q"; "at least one of..."'],
          ['if-then', '→', 'p → q', 'if p then q; p implies q', 'implication; conditional', '"q if p"; "p only if q"; "q when p"; "p logically implies q"; "q is implied by p"; "q provided that p"; "p is a sufficient condition for q"; "q is a necessary condition for p"'],
          ['if-and-only-if', '↔', 'p ↔ q', 'p if and only if q', 'equivalence; biconditional', '"p is equivalent to q"; "p is necessary and sufficient for q"']
        ] },
        { t: 'src', x: 'In the PDF text layer the connective symbols (∧, ∨, →, ↔) did not extract as text; they were confirmed from the truth-table images on pages 22–24. The keyword column of the page-18 table is laid out loosely; the grouping above follows standard usage of these keywords.' }
      ]
    },
    {
      id: 'dm1-5', title: 'Precedence Rules', ref: { f: 'f1', p: '19' }, pri: ['memorize', 'process'],
      blocks: [
        { t: 'list', title: 'Precedence Rules (highest to lowest priority)', ord: true, items: ['not', 'and', 'or', 'if-then', 'if and only if'] },
        { t: 'simple', x: 'Just like × is done before + in arithmetic, ~ is applied first, then ∧, then ∨, then →, and ↔ last. Example: ~p ∧ q ∨ r means ((~p) ∧ q) ∨ r.' },
        { t: 'ex', title: 'Worked example (supplementary)', x: 'p ∨ q → r is read as (p ∨ q) → r, because OR has higher priority than IF-THEN.' }
      ]
    },
    {
      id: 'dm1-6', title: 'Semantics and Truth Tables', ref: { f: 'f1', p: '20-24' }, pri: ['memorize', 'formula', 'exam'],
      blocks: [
        { t: 'def', term: 'Semantics of propositional logic', def: 'The semantics or meaning of a sentence in propositional logic is the truth or falsity of the sentence. It is the assignment of a truth value to the sentence.', simple: 'What a sentence "means" in logic is simply whether it is true or false.', grp: 'synsem' },
        { t: 'def', term: 'Truth Table', def: 'A table that provides the definition for connectives of propositional logic.', simple: 'A table listing every combination of truth values and the result of the sentence for each.' },
        { t: 'list', title: 'Steps in Creating a Truth Table', ord: true, items: [
          'Assign one column for each propositional variable and the resulting proposition.',
          'Determine the number of rows by the formula R = 2ⁿ (R = number of rows, n = number of propositional variables).',
          'From the rightmost propositional variable, assign alternating values of true and false in increments of power of 2 for each column.'
        ] },
        { t: 'formula', f: 'R = 2ⁿ', x: 'R is the number of rows; n is the number of propositional variables. 2 variables → 4 rows; 3 variables → 8 rows; 4 variables → 16 rows.' },
        { t: 'tt', title: 'NOT (negation)', expr: '~p' },
        { t: 'tt', title: 'AND (conjunction)', expr: 'p & q' },
        { t: 'tt', title: 'OR (disjunction)', expr: 'p | q' },
        { t: 'tt', title: 'IF-THEN (implication / conditional)', expr: 'p -> q' },
        { t: 'tt', title: 'IF AND ONLY IF (biconditional)', expr: 'p <-> q' },
        { t: 'note', x: 'Memory aid: AND is T only on (T,T). OR is F only on (F,F). IF-THEN is F only on (T,F). IFF is T when both are the same.' },
        { t: 'warn', x: 'Step 3 says to start alternating from the RIGHTMOST variable: the rightmost column alternates T,F,T,F…; the next column to the left alternates in blocks of 2 (T,T,F,F…); the next in blocks of 4, and so on.' }
      ]
    },
    {
      id: 'dm1-7', title: 'Properties of Sentences', ref: { f: 'f1', p: '25' }, pri: ['definition', 'exam', 'comparison'],
      blocks: [
        { t: 'def', term: 'Satisfiable', def: 'A sentence is satisfiable if it is true for some interpretation. A satisfiable sentence is also called a contingency.', simple: 'There is at least one row of the truth table where it is true.', aka: ['Contingency'], grp: 'props-sat' },
        { t: 'def', term: 'Contradictory', def: 'A sentence is contradictory (or unsatisfiable) if it is false for every interpretation. A contradictory sentence is also called an absurdity.', simple: 'False in every row of the truth table (example: p ∧ ~p).', aka: ['Unsatisfiable', 'Absurdity'], grp: 'props-con' },
        { t: 'def', term: 'Valid', def: 'A sentence is valid if it is true for every interpretation. A valid sentence is also called a tautology.', simple: 'True in every row of the truth table (example: p ∨ ~p).', aka: ['Tautology'], grp: 'props-val' },
        { t: 'table', title: 'Comparison', head: ['Property', 'Also called', 'Truth table shows'], rows: [
          ['Satisfiable', 'Contingency', 'True for SOME interpretation'],
          ['Contradictory (unsatisfiable)', 'Absurdity', 'False for EVERY interpretation'],
          ['Valid', 'Tautology', 'True for EVERY interpretation']
        ] },
        { t: 'tt', title: 'Example tautology (supplementary): p ∨ ~p', expr: 'p | ~p' },
        { t: 'tt', title: 'Example contradiction (supplementary): p ∧ ~p', expr: 'p & ~p' },
        { t: 'src', x: 'The slide text reads "also called and absurdity" — a typo for "an absurdity".' }
      ]
    },
    {
      id: 'dm1-8', title: 'Logical Equivalence', ref: { f: 'f1', p: '26' }, pri: ['formula', 'process'],
      blocks: [
        { t: 'p', x: 'Two sentences are logically equivalent (≡) when they have the same truth value for every row of the truth table. The lecture proves two equivalences using truth tables.' },
        { t: 'ex', title: 'Example 1: Show that the negation of p → q is logically equivalent to p ∧ ¬q', x: 'Let P = ¬(p → q) and Q = p ∧ ¬q. Using the truth table, given any truth values of p and q, either P and Q are both true or P and Q are both false.' },
        { t: 'tt', title: '¬(p → q) compared with p ∧ ¬q', expr: '~(p -> q)', expr2: 'p & ~q' },
        { t: 'formula', f: '¬(p → q) ≡ p ∧ ¬q', x: 'Read: "It is not the case that p implies q" means "p is true and q is false".' },
        { t: 'ex', title: 'Example 2: Show that p ↔ q is logically equivalent to (p → q) ∧ (q → p)', x: 'The columns for p ↔ q and (p → q) ∧ (q → p) are identical: T, F, F, T.' },
        { t: 'tt', title: 'p ↔ q compared with (p → q) ∧ (q → p)', expr: 'p <-> q', expr2: '(p -> q) & (q -> p)' },
        { t: 'formula', f: 'p ↔ q ≡ (p → q) ∧ (q → p)', x: 'A biconditional is two implications going both ways.' }
      ]
    }
  ]
});

SM.addLesson('dm', {
  id: 'dm2', n: 'Week 3', title: 'Predicates and Quantifiers',
  ref: { f: 'f1', p: '28-32' },
  obj: ['Describe the syntax and semantics of propositional logic (extended to predicates and quantifiers).'],
  summary: 'A predicate is a statement that would be a proposition except that it contains variables whose values are not specified. Predicates are written as a capital letter followed by the variables, e.g. P(x). Quantifiers state whether all (universal, ∀) or some (existential, ∃) values in the universe of discourse satisfy a predicate.',
  quick: [
    'Predicate = would be a proposition except it includes variables whose values are not specified.',
    'Notation: capital letter + variable names, e.g. P(a), Q(y), R(x, y), S(n).',
    'Universe / domain of discourse = the set of allowed values of a variable.',
    'Universal quantifier ∀x P(x): "for all / for every / for any x" — P(x) is true for ALL values of x in the universe.',
    'Existential quantifier ∃x P(x): "for some / for at least one / there exists x" — at least one value satisfies P(x).'
  ],
  misc: [
    'y + 7 = 14 is NOT a proposition until y is given a value — it is a predicate.',
    '∃x P(x) only needs ONE value of x to make P(x) true; it does not say "exactly one".'
  ],
  subs: [
    {
      id: 'dm2-1', title: 'Predicates and Notation', ref: { f: 'f1', p: '28-29' }, pri: ['definition'],
      blocks: [
        { t: 'def', term: 'Predicate', def: 'A statement which would be a proposition except for the fact that it includes variables whose values are not specified.', simple: 'A "fill-in-the-blank" statement: once you plug in values for the variables it becomes true or false.' },
        { t: 'list', title: 'Examples of predicates (page 28)', items: ['y + 7 = 14', 'The sum of the first n odd integers is n².', 'If x > 2, then y = 5', 'a + b = 24', 'a + b = 13 if and only if b = 10 − a'], enumQ: false },
        { t: 'def', term: 'Predicate notation', def: 'Predicates are denoted by capital letters followed by the name of the variables which are used by the predicate.', simple: 'Write P(x): the letter names the predicate, the brackets hold its variables.' },
        { t: 'table', title: 'Notation examples (page 29)', head: ['Predicate', 'Meaning'], rows: [
          ['P(a)', 'a > 6'], ['Q(y)', 'y is happy.'], ['R(x, y)', 'x is more friendly than y. (Universe of x and y: all people)'], ['S(n)', 'n is an interesting course. (Universe of n: all courses)']
        ] },
        { t: 'def', term: 'Universe of discourse', def: 'The given universe of the variable (domain of discourse) — the collection of values the variable may take, e.g. "all people" for x and y, "all courses" for n.', simple: 'The set of things the variable is allowed to stand for.', aka: ['Domain of discourse'] },
        { t: 'src', x: 'The page-29 layout separates the predicate names from their meanings; the pairing above (P(a): a > 6, Q(y): y is happy, R(x,y): x is more friendly than y, S(n): n is an interesting course) follows the variables each predicate uses.' }
      ]
    },
    {
      id: 'dm2-2', title: 'Quantifiers', ref: { f: 'f1', p: '30-32' }, pri: ['definition', 'memorize', 'exam'],
      blocks: [
        { t: 'def', term: 'Quantifiers', def: 'For a given universe of the variable or domain of discourse, we can say that all or some may satisfy a given predicate, so we need to quantify them.', simple: 'Words/symbols that say HOW MANY values make the predicate true: all, or some.' },
        { t: 'def', term: 'Universal Quantifier (∀)', def: 'Written ∀x P(x): "for all x, P(x)", "for every x, P(x)", "for any x, P(x)". Claims that the predicate is true for all values of x in the universe.', simple: '"Everything in the universe satisfies P."', grp: 'quant' },
        { t: 'ex', title: 'Universal quantifier example', x: 'P(x) – x is smart.  Q(x) – x is intelligent.\n∀x (P(x) ∧ Q(x))\nEvery student is smart and intelligent.' },
        { t: 'def', term: 'Existential Quantifier (∃)', def: 'Written ∃x P(x): "for some x, P(x)", "for at least one x, P(x)", "there exists x such that P(x)". There is at least one value in the universe of the variable x which satisfies the predicate P(x).', simple: '"At least one thing in the universe satisfies P."', grp: 'quant' },
        { t: 'ex', title: 'Existential quantifier example', x: 'P(x) – x is smart.  Q(x) – x is intelligent.\n∃x (P(x) ∧ Q(x))\nThere is at least one student who is both smart and intelligent.' },
        { t: 'table', title: 'Quantifier comparison', match: true, head: ['Quantifier', 'Symbol', 'Read as', 'Claim'], rows: [
          ['Universal', '∀', 'for all / for every / for any', 'True for ALL values of x'],
          ['Existential', '∃', 'for some / for at least one / there exists', 'True for AT LEAST ONE value of x']
        ] },
        { t: 'src', x: 'The PDF text layer shows the quantifier symbols as "V" and "A"; they are the standard ∀ (universal) and ∃ (existential) symbols.' }
      ]
    }
  ]
});

SM.addLesson('dm', {
  id: 'dm3', n: 'Week 3 – 4', title: 'Sets, Set Operations and Venn Diagrams',
  ref: { f: 'f1', p: '33-54' },
  obj: [
    'Distinguish mathematical notations and symbols related to sets.',
    'Perform the relations and operations on sets.',
    'Recognize the principles of Venn Diagrams.'
  ],
  summary: 'A set is an unordered collection of objects (elements), denoted by a capital letter. Sets can be described by the roster method or the rule (set-builder) method. Types of sets include empty, subset, power set, equal, equivalent, finite, infinite, singleton, joint and disjoint sets; the cardinality is the number of elements. Set operations are union, intersection, complement, difference, symmetric difference and Cartesian product, which can be visualized using Venn diagrams. A computer represents a set as a bit string.',
  quick: [
    'Set = unordered collection of objects called elements; denoted by capital letters; elements enclosed in { }.',
    '∈ means "is in / is an element of"; ∉ means "is not an element of".',
    'Roster method lists elements: V = {a,e,i,o,u}. Rule method describes them: V = {x | x is a vowel in the English alphabet}.',
    'Empty (null) set: ∅ or { }. Cardinality |A| = number of elements.',
    'A ⊆ B if every element of A is also in B. If A = B then A ⊆ B and B ⊆ A.',
    'Power set P(A) = set of all subsets of A; |P(A)| = 2^|A| (A = {1,2,3} → 8 subsets).',
    'Equal sets: exactly the same elements. Equivalent sets: same NUMBER of elements.',
    'Finite (countable number of elements), infinite (countable or uncountable), singleton (exactly one element), joint (common elements), disjoint (no common elements).',
    'Union A ∪ B, intersection A ∩ B, complement Aᶜ, difference A − B, symmetric difference A ⊕ B, Cartesian product A × B (ordered pairs).',
    'Bit string: bit is 1 if the element belongs to the set, otherwise 0.'
  ],
  misc: [
    'Equal ≠ equivalent: {1,2,3} and {a,b,c} are equivalent (3 elements each) but not equal.',
    'In B = {1, {2,3,4}, ∅}, the set {2,3,4} counts as ONE element, so |B| = 3.',
    'A − B is not the same as B − A.',
    'The empty set is a subset of every set and always appears in a power set.',
    'Cardinality of {23, 24, …, 38} is 16, not 15 — you must add one because both ends are included.'
  ],
  subs: [
    {
      id: 'dm3-1', title: 'What is a Set? Notation and Set Builder', ref: { f: 'f1', p: '33-35' }, pri: ['definition', 'memorize'],
      blocks: [
        { t: 'def', term: 'Set', def: 'A collection of objects; it can be simply an unordered collection of objects. Sets are denoted by capital letters, and the objects that a set contains are its elements.', simple: 'A group of distinct things where order does not matter.' },
        { t: 'def', term: 'Elements', def: 'The objects that a set contains.', simple: 'The members inside a set.' },
        { t: 'ex', title: 'Set notation (page 34)', x: 'A = {1,2,3} is read "A is the set containing the elements 1, 2 and 3." Curly braces { } enclose the elements of a set.\na ∈ {a,b,c} — the symbol ∈ is read "is in" or "is an element of". This is a true statement.\nIt would also be true to say that d is not in that set: d ∉ {a,b,c}.' },
        { t: 'def', term: 'Roster Method', def: 'Describing a set by listing its elements, e.g. V = {a,e,i,o,u}.', simple: 'Write out every element.', grp: 'builder' },
        { t: 'def', term: 'Rule Method', def: 'Describing a set by stating the rule its elements satisfy, e.g. V = {vowels in the English alphabet}, V = {x such that x is set of vowels in the English alphabet}, or V = {x | x is set of vowels in the English alphabet}.', simple: 'Describe the property the elements share (also called set-builder notation; "|" means "such that").', grp: 'builder' },
        { t: 'table', title: 'Symbols to memorize', match: true, head: ['Symbol', 'Meaning'], rows: [
          ['{ }', 'encloses the elements of a set'], ['∈', 'is an element of / is in'], ['∉', 'is not an element of'], ['|', 'such that (rule method)'], ['∅', 'empty / null set'], ['|A|', 'cardinality of A'], ['⊆', 'is a subset of'], ['P(A)', 'power set of A']
        ] }
      ]
    },
    {
      id: 'dm3-2', title: 'Types of Sets', ref: { f: 'f1', p: '36-42' }, pri: ['definition', 'memorize', 'exam'],
      blocks: [
        { t: 'def', term: 'Empty Set', def: 'Also known as NULL SET; it is denoted by ∅. It can be denoted by { }.', simple: 'A set with no elements.', aka: ['Null set'] },
        { t: 'def', term: 'Cardinality', def: 'The size of a set, or simply the number of elements in the set.', simple: 'How many elements a set has, written |A|.' },
        { t: 'steps', title: 'Cardinality problems (page 36)', items: [
          'Problem 1: Find the cardinality of A = {23, 24, …, 37, 38}.',
          'Since 38 − 23 = 15, add one because 23 is included: |A| = 16.',
          'Problem 2: Find the cardinality of B = {1, {2, 3, 4}, ∅}.',
          '|B| = 3. The three elements are the number 1, the set {2,3,4}, and the empty set.'
        ] },
        { t: 'formula', f: '|{a, a+1, …, b}| = b − a + 1', x: 'Counting consecutive integers from a to b inclusive (derived from the page-36 example).' },
        { t: 'def', term: 'Subset', def: 'Set A is a subset of set B (A ⊆ B) if every element of A is also an element of B. If A = B, then A ⊆ B and B ⊆ A.', simple: 'Everything in A is also in B.' },
        { t: 'def', term: 'Power Set', def: 'A set of sets, written as P(A); it is the set of all subsets of A.', simple: 'Collect every possible subset of A (including ∅ and A itself) into one set.' },
        { t: 'steps', title: 'Power set example (page 38)', items: ['Let A = {1,2,3}. Find P(A).', 'P(A) is a set of sets, all of which are subsets of A.', 'P(A) = {∅, {1}, {2}, {3}, {1,2}, {1,3}, {2,3}, {1,2,3}}', 'Note (supplementary): a set with n elements has 2ⁿ subsets, so |P(A)| = 2³ = 8.'] },
        { t: 'def', term: 'Equal Sets', def: 'Two sets are equal if A and B have exactly the same elements. Notation is A = B.', simple: 'Same elements (order and repetition do not matter).', grp: 'eq' },
        { t: 'def', term: 'Equivalent Sets', def: 'Two sets are equivalent if A and B have exactly the same number of elements.', simple: 'Same SIZE, possibly different elements.', grp: 'eq' },
        { t: 'src', x: 'Page 40 of the slides reads "two sets are equal if A and B has exactly the same number of elements. Notation is A=B." This appears to be copied from the equal-set slide. By the slide\'s own description, equivalent sets are those with the same NUMBER of elements; they are often written A ~ B or |A| = |B|, not A = B.' },
        { t: 'def', term: 'Finite Set', def: 'A set that has a finite number of elements, which means its number of elements can be counted. Example: A = {a,e,i,o,u} is a finite set with 5 elements.', simple: 'You can finish counting its elements.', grp: 'fin' },
        { t: 'def', term: 'Infinite Set', def: 'A set that may be countable or uncountable. The set of integers {…, −2, −1, 0, 1, 2, …} is a countably infinite set, and the set of all real numbers is an uncountable infinite set.', simple: 'Never-ending set of elements.', grp: 'fin' },
        { t: 'def', term: 'Singleton Set', def: 'Known as a unit set with exactly one element.', simple: 'A set with one element, e.g. {7}.', aka: ['Unit set'] },
        { t: 'def', term: 'Joint Sets', def: 'Sets that have common element/s.', simple: 'They overlap (share at least one element).', grp: 'joint' },
        { t: 'def', term: 'Disjoint Sets', def: 'Sets that do not have common element/s.', simple: 'No overlap at all; their intersection is ∅.', grp: 'joint' },
        { t: 'src', x: 'The infinite-set example on page 42 prints the integers as {..., -2,1,0,1,2,...}; the "1" before 0 should be −1.' }
      ]
    },
    {
      id: 'dm3-3', title: 'Operations on Sets', ref: { f: 'f1', p: '43-49' }, pri: ['formula', 'process', 'exam'],
      blocks: [
        { t: 'def', term: 'Union', def: 'Combining two sets to get the collection of objects; symbolically C = A ∪ B.', simple: 'Everything that is in A OR B (or both).', grp: 'op' },
        { t: 'ex', title: 'Union example (page 44)', x: 'If A = {1,2,3} and B = {2,3,4}, then A ∪ B = {1,2,3,4}.' },
        { t: 'def', term: 'Intersection', def: 'We write C = A ∩ B and say "C is the intersection of A and B" when the elements in C are precisely those both in A and in B.', simple: 'Only what A and B have in common.', grp: 'op' },
        { t: 'ex', title: 'Intersection example (page 45)', x: 'If A = {1,2,3} and B = {2,3,4}, then A ∩ B = {2,3}.' },
        { t: 'def', term: 'Complement', def: 'All the elements which are not in a particular set. B is the complement of A, written Aᶜ = B, when B contains every element (of the universe) not contained in A.', simple: 'Everything in the universe EXCEPT what is in A.', grp: 'op' },
        { t: 'ex', title: 'Complement example (page 46)', x: 'If the universe is {1,2,…,9,10} and A = {2,3,5,7}, then Aᶜ = {1,4,6,8,9,10}.' },
        { t: 'def', term: 'Difference', def: 'The set of all elements which are both elements of A and not elements of B: start with A and remove all the elements which were in B. Written A − B.', simple: 'What is in A but not in B.', grp: 'op' },
        { t: 'formula', f: 'A − B = {x | x ∈ A and x ∉ B}', x: 'The formula on page 47 did not extract from the PDF; this is the standard form of the definition written on the slide.' },
        { t: 'def', term: 'Symmetric Difference', def: 'A ⊕ B = {x ∈ X ; (x ∈ A and x ∉ B) or (x ∉ A and x ∈ B)}: the elements in exactly one of the two sets.', simple: 'In A or B but NOT in both (union minus intersection).', grp: 'op' },
        { t: 'ex', title: 'Symmetric difference example (page 48)', x: 'A = {1, 2, 3, 4, 5}, B = {2, 4, 6, 8, 10}\nA ⊕ B = {1, 3, 5, 6, 8, 10}' },
        { t: 'def', term: 'Cartesian Product', def: 'The set of ordered pairs formed from two sets: A × B = {(a, b) ; a ∈ A and b ∈ B}.', simple: 'Pair every element of A with every element of B. |A × B| = |A|·|B|.', grp: 'op' },
        { t: 'ex', title: 'Cartesian product example (supplementary)', x: 'A = {1,2}, B = {x,y}: A × B = {(1,x), (1,y), (2,x), (2,y)} — 2 × 2 = 4 ordered pairs.' },
        { t: 'table', title: 'Operations summary', match: true, head: ['Operation', 'Notation', 'Contains'], rows: [
          ['Union', 'A ∪ B', 'elements in A or B or both'],
          ['Intersection', 'A ∩ B', 'elements in both A and B'],
          ['Complement', 'Aᶜ', 'elements of the universe not in A'],
          ['Difference', 'A − B', 'elements in A but not in B'],
          ['Symmetric difference', 'A ⊕ B', 'elements in exactly one of A or B'],
          ['Cartesian product', 'A × B', 'ordered pairs (a, b) with a ∈ A, b ∈ B']
        ] },
        { t: 'src', x: 'The Venn diagram on page 52 labels symmetric difference as "A Θ B"; the slide formula on page 48 uses a circled symbol. Both refer to the symmetric difference, written A ⊕ B in this reviewer.' }
      ]
    },
    {
      id: 'dm3-4', title: 'Venn Diagrams', ref: { f: 'f1', p: '50-52' }, pri: ['understand', 'exam'],
      blocks: [
        { t: 'p', x: 'A Venn diagram shows sets as overlapping circles. The shaded region represents the result of the operation. The lecture (pages 51–52) shows these diagrams:' },
        { t: 'venn', op: 'union', title: 'a. UNION = A ∪ B — both circles fully shaded' },
        { t: 'venn', op: 'intersection', title: 'b. INTERSECTION = A ∩ B — only the overlap shaded' },
        { t: 'venn', op: 'diffAB', title: 'c. DIFFERENCE = A − B — A without the overlap' },
        { t: 'venn', op: 'diffBA', title: 'c. DIFFERENCE = B − A — B without the overlap' },
        { t: 'venn', op: 'symdiff', title: 'd. SYMMETRIC DIFFERENCE = A ⊕ B — both circles except the overlap' },
        { t: 'venn', op: 'complement', title: 'Complement Aᶜ (supplementary) — everything in the universe outside A' },
        { t: 'note', x: 'Use the Set Operations tool (Learning Tools) to enter your own sets and see the shaded region and the resulting elements.' }
      ]
    },
    {
      id: 'dm3-5', title: 'Computer Representation of Sets', ref: { f: 'f1', p: '53' }, pri: ['process', 'application'],
      blocks: [
        { t: 'list', title: 'Computer presentation of a set', items: ['Bits are ordered corresponding to the element.', 'Represented through bit string.', 'Bit is 1 if it belongs to the list, otherwise, it is 0.'] },
        { t: 'def', term: 'Bit string (set representation)', def: 'A sequence of bits ordered according to the elements of the universal set, where a bit is 1 if the corresponding element belongs to the set, otherwise 0.', simple: 'Line up the universe; write 1 under members and 0 under non-members.' },
        { t: 'table', title: 'Examples with U = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10}', head: ['Set', 'Bit string', 'Elements'], rows: [
          ['Odd integers in U', '1010101010', '{1, 3, 5, 7, 9}'],
          ['Even integers in U', '0101010101', '{2, 4, 6, 8, 10}'],
          ['{x | 5 < x < 10}', '0000011110', '{6, 7, 8, 9}']
        ] },
        { t: 'simple', x: 'Set operations become bit operations: union = bitwise OR, intersection = bitwise AND, complement = flip every bit (supplementary explanation).' }
      ]
    }
  ]
});
