# Test Results

Testing was done in the Chromium-based browser built into the Claude desktop app, with the site served by a throw-away local static server (the test browser cannot run scripts on `file://` pages). The site itself uses no `fetch`, no ES modules and no external resources, so the same files run when `index.html` is opened directly.

## Automated checks

| Check | Result |
|---|---|
| All data files load in Node.js without errors; index builds | Pass — 2,280 questions, 1,194 cards, 3,876 search entries |
| Every question has a valid subtopic and a valid source-file reference | Pass |
| Every question graded against its own answer key | Pass (2,280 / 2,280) |
| Junk answers rejected for identification and enumeration | Pass |
| Enumeration items not interchangeable | Pass (0 ambiguities) |
| Matching items with duplicate right-hand values | 1 found → grader changed to compare values |
| No `fetch(`, `import`, `type="module"`, XHR or external URLs | Pass |
| All 35 routes render without a JavaScript error | Pass |
| No horizontal scrolling at 390 px and 320 px on 46 pages (all lessons, dashboard, quizzes, bank, tools, analytics, planner, print…) | Pass (after fixing grid min-width and long-filename wrapping) |

## Functional tests

| Feature | Result | Notes |
|---|---|---|
| Opens from index.html, dashboard stats from stored data | Pass | Shows 0 activity on first run |
| All four subjects, 22 lessons, 106 subtopics navigable (sidebar tree, breadcrumbs) | Pass | |
| Comprehensive & Quick review, TOC, reading progress bar, resume position, font/line controls | Pass | |
| Mark as Read / Understood / Difficult / Review Again | Pass | Stored per subtopic |
| Truth tables in lessons match slides (e.g. ¬(p→q) ≡ p∧¬q: F,T,F,F) | Pass | |
| Flashcards: flip, next/prev, shuffle, ratings, filters, bookmark | Pass | |
| Practice quiz: immediate feedback, explanation, wrong-option explanation, hints, related lesson | Pass | |
| Multiple-answer, identification, T/F, modified T/F, fill-in, matching (select + drag), enumeration (add fields, partial credit, duplicates counted once), ordering (drag + ▲▼), problem solving (number/set/text) | Pass | Graders unit-tested |
| Question and answer randomization | Pass | Correct answer tracked by original index |
| Scores and partial credit | Pass | 4/8 = 50 % in test quiz |
| Exam mode: no hints/feedback, lessons and answer-revealing pages blocked, search limited to titles | Pass | |
| Exam timer countdown, deadline kept after browser refresh, saved answers restored | Pass | |
| Auto-submit when timer expires | Pass | |
| Unanswered / flagged warning before submitting | Pass | Confirmation dialog |
| Results: score, time, by lesson/subtopic/difficulty/type, review filters, retake, retry incorrect, save (.txt), print | Pass | Print dialog itself not opened in automation |
| Mistakes recorded, resolved later while keeping history, filters, quiz on mistakes, retry single question | Pass | |
| Endless practice until pool exhausted | Pass | "All available questions shown" message |
| Bookmarks (lesson, definition, code, question, card) and Bookmarks page filters | Pass | |
| Notes: create, link to lesson/subtopic, search, delete with confirmation, export (.md) | Pass | |
| Planner: exam dates, goals, tasks, generated schedule, edit/complete/delete tasks | Pass | |
| Spaced repetition: wrong → due now, correct → 3/7/14 days, difficult → 1 day; Daily Review counts | Pass | |
| Mastery levels from distinct-question correctness, coverage cap, reading and cards | Pass | |
| Analytics: accuracy by subject/type/difficulty/lesson/subtopic, score & exam history lines, heatmap, weekly bars, mastery distribution, attempt table, empty state | Pass | |
| Global search (Ctrl + K), categorized, highlighted, subject filter | Pass | |
| Learning tools: truth table/expression evaluator (no eval), set operations + Venn, bit strings, SQL simulator, JOIN visualizer | Pass | |
| Dark (default), light and high-contrast themes saved | Pass | |
| Export / import (merge or replace) with validation; reset with confirmation | Pass | Invalid file rejected with a message |
| Mobile (320/390 px), tablet and desktop layouts | Pass | Sidebar becomes a drawer below 1024 px |
| Pomodoro timer: start/pause/resume/reset, custom durations, session count | Pass (manual) | |
| Active study time excludes idle time (>2 min without input) and hidden tabs | Implemented | Counted in 15-second steps |

## Update: IS106 subject and Multiple Choice sidebar entry

| Check | Result |
|---|---|
| IS106 data loads; 1 lesson, 12 subtopics, 161 questions, 96 flashcards | Pass |
| Every answer key (now 2,441 questions) graded correct | Pass |
| Auto-generated true/false items reviewed for unfair pairings | One found (KPIs vs. project metrics) and excluded |
| Sidebar shows Multiple Choice first under Question types; section headings still in place | Pass |
| Multiple Choice page preselects Multiple choice + Multiple answer | Pass |
| IS106 subject page, lesson (comprehensive and quick), flashcards, bank, print, quiz | Pass |
| All JavaScript files pass a syntax check; 23 routes render with no errors | Pass |
| No horizontal scroll at 320 px on the new pages | Pass |
| "Unfinished quiz" bar no longer overlaps page headers; empty Formulas tab shows a message | Fixed and checked |

## Not tested / limitations

- The **browser print preview** and PDF output were not opened in automation; print styles (white background, dark text, hidden navigation) are in `css/print.css`.
- Opening `index.html` directly from disk was not exercised by the test browser (it shows file pages as static snapshots). The code has no file://-incompatible features; LocalStorage works on file:// in Chrome, Edge and Firefox, but each browser keeps its own copy — use Export/Import to move progress.
- **VB.NET code was not compiled** (no Visual Studio in this environment). SQL examples were checked logically against the slide outputs and with the built-in simulator, not against a live MySQL server.
- Screen-reader testing was limited to semantic structure (landmarks, labels, aria attributes); no assistive-technology session was run.
