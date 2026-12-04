# Question Bank Report

**2,441 questions** and **1,290 flashcards**, with no hard-coded maximum. Counts are produced at load time by `js/data-index.js`, so adding questions to any `data/**/questions*.js` file automatically updates every count, quiz and report in the app.

## By subject and type

| Type | Discrete Math | Info Management | Technopreneurship | OOP (VB.NET) | IS Project Mgmt | Total |
|---|---|---|---|---|---|---|
| Multiple choice | 230 | 153 | 178 | 418 | 72 | 1,051 |
| Multiple answer | 4 | 23 | 10 | 13 | 6 | 56 |
| True or False | 122 | 90 | 110 | 261 | 35 | 618 |
| Modified True or False | 7 | 4 | 5 | 3 | 4 | 23 |
| Identification | 69 | 47 | 58 | 138 | 17 | 329 |
| Fill in the blanks | 4 | 9 | 0 | 14 | 0 | 27 |
| Matching type | 7 | 10 | 22 | 38 | 10 | 87 |
| Enumeration | 7 | 11 | 30 | 26 | 12 | 86 |
| Arrange in order | 3 | 3 | 9 | 14 | 1 | 30 |
| Problem solving | 54 | 33 | 0 | 43 | 4 | 134 |
| **Total** | **507** | **383** | **422** | **968** | **161** | **2,441** |

Technopreneurship has no numeric problem-solving items because its lectures contain no calculations; it relies on scenario-based questions instead.

## By difficulty

Easy 747 · Medium 1,589 · Hard 105.

## By origin (shown on every question as its "origin" label)

| Origin | Count | What it means |
|---|---|---|
| Practice question (from slides) | 853 | Hand-written from the slide content: definition, concept, comparison, scenario, code-interpretation, debugging and calculation questions. Scenarios are labelled "(Generated scenario.)" in their explanation. |
| Lecture quiz item | 7 | Transcribed from quiz slides in the lectures (IP knowledge check; Week 14–15 embedded quiz). |
| Generated (computed answer) | 124 | Truth-value, tautology/contradiction classification, truth-table row counts, set operations, bit strings, power-set and Cartesian-product sizes, SQL row counts on Book_tbl, JOIN row counts. **The answer is calculated by the app's own logic/set/SQL engines**, not typed by hand. |
| Auto-generated from lesson definition | 1,457 | For each lecture definition: identification, term-from-description MCQ, description-from-term MCQ, a true statement and a false statement (the false one uses the definition of a *different* related term, and the correction is shown). Enumerations, ordering and matching are built from lecture lists and tables. |

## Flashcards

| Category | Count |
|---|---|
| Definitions (term → definition) | 288 |
| Definition → term | 288 |
| Acronyms & law numbers | 23 |
| Formulas & syntax | 12 |
| Tables & comparisons | 472 |
| Enumerations / processes | 98 |
| Code examples | 109 |

## Quality checks performed

- **Every answer key verified automatically**: each of the 2,441 questions was graded against its own answer key in the browser — all pass. Random junk input is rejected by every identification and enumeration item.
- Matching questions checked for duplicate right-hand values (one hand-written item had duplicates; matching now grades by value so equivalent answers are accepted).
- Enumerations checked so that no item's answer is accepted for another item (0 ambiguities).
- Multiple-choice items checked for duplicate or empty choices.
- Computed answers: truth tables follow the lecture's row order (rightmost variable alternates first); set and SQL results were spot-checked against the slide outputs (e.g. Book_tbl queries on slides 28–39, JOIN results on slides 8–17, subquery outputs on slides 6–12).
- Related terms can be marked so they are never used as each other's distractors or false statements (used for KPIs vs. project metrics, since KPIs are metrics).
- IS106 EVM problems (PV/EV from module counts) and percentages verified: 8/10 = 80 %, 10/25 = 40 %, 7 × ₱20,000 = ₱140,000, 10 × ₱20,000 = ₱200,000.
- Hand calculations verified: |{23…38}| = 16; 130 \ 60 = 2; 500 Mod 60 = 20; 3000+5000+1500 = 9500; "Hello 2022!" → 5 letters, 4 digits; "Hello, VB.NET 2022" length 18, IndexOf("VB") = 7; StringBuilder result "VB.NET Forms"; 65,533 ÷ 1,000 ≈ 66 days, ÷ 5,000 ≈ 13 days; 24 × 60 × 60 = 86,400.
- Answer choices are shuffled per session with the correct index tracked separately, so randomization never changes correctness.
- Explanations that only cited a slide number are automatically expanded with the matching lecture definition, list or table.
- **No VB.NET code was compiled** in this project (no Visual Studio here). Code is reproduced from the slides; known compile problems in the slides are flagged as source notes.

## Adding questions

Append to any `data/<subject>/questions*.js` array using the compact format documented at the top of those files (`mc`, `multi`, `tf`, `mtf`, `idq`, `fill`, `match`, `en`, `ord`, `pr`). IDs are content hashes, so existing progress is preserved when new questions are added.
