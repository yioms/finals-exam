# StudyMaster — Interactive Examination Reviewer

An offline, dark-mode study website built from the lecture files in this workspace (plus the IS106 deck from the Downloads folder):

| Subject | Lessons | Questions | Flashcards |
|---|---|---|---|
| MS101 Discrete Mathematics | 3 (Propositional Logic; Predicates & Quantifiers; Sets & Venn Diagrams) | 507 | 159 |
| CC105 Information Management | 4 (Intro to SQL; JOIN Clauses; SQL Views; Subqueries) | 383 | 204 |
| Technopreneurship 1 | 4 (Funding; Marketing & Branding; Intellectual Property; IT Laws & Ethics) | 422 | 249 |
| PF101 Object-Oriented Programming (VB.NET) | 11 (Weeks 2–15) | 968 | 582 |
| IS106 IS Project Management | 1 (Project Communication, Tracking, and Reporting) | 161 | 96 |
| **Total** | **23 lessons, 118 subtopics** | **2,441** | **1,290** |

## Run it
Open **`index.html`** in Chrome, Edge or Firefox. Works offline from the folder — no install, server, Node or internet. See `documentation/USER_GUIDE.md`.

## Features
Comprehensive and quick lesson reviewers with source references · flashcards · practice, exam and endless modes · 10 question types · timed mock exams with auto-submit and refresh-safe deadlines · detailed results · mistake tracking · spaced repetition & daily review · mastery and analytics · adaptive recommendations · planner · Pomodoro · bookmarks · notes · global search (Ctrl + K) · truth-table, set, bit-string, SQL and JOIN learning tools · dark/light/high-contrast themes · responsive down to 320 px · print/PDF · JSON backup and restore.

## Project structure
```
index.html
css/        variables (themes), style (layout/components), learning (lessons/quiz/cards), responsive, print
js/         registry → logic, sql-sim → data → data-index, storage, ui, progress,
            question-renderer, quiz-engine, lessons, flashcards, views-a, views-b, app
data/       discrete/ information-management/ techno/ oop/ project-management/   (lessons, questions, examples/formulas)
documentation/  SOURCE_INVENTORY, COVERAGE_REPORT, QUESTION_BANK_REPORT, TEST_RESULTS, USER_GUIDE
```
Content is plain JavaScript data, separate from the app logic. Question IDs are content hashes so adding content keeps existing progress. Technologies: HTML5, CSS3, vanilla JavaScript, LocalStorage, inline SVG. No frameworks, build step, `fetch` or modules.

## Accuracy notes
Definitions keep the professor's wording; simplified explanations, generated scenarios and computed problems are labelled. Typos/inconsistencies in the slides are shown as *Source notes* (listed in `documentation/SOURCE_INVENTORY.md`). VB.NET code was not compiled here — verify programs in Visual Studio; verify SQL in phpMyAdmin (XAMPP).

The original subject folders and the IS106 file were not modified.
