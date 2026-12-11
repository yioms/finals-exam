# Source Inventory

All 20 files in the four subject folders, plus the IS106 deck added later from the Downloads folder (21 files), were inspected. The source files were **read only** — nothing was modified, renamed, moved or deleted.

## How the files were read

| Format | Method |
|---|---|
| PDF (13 files) | Text layer extracted with `pdftotext -layout`. Embedded images were extracted page-by-page with a small Node.js script and viewed one by one (truth tables, Venn diagrams, code screenshots, data-type tables, form-property tables, quiz slides). |
| PPTX / PPSX (7 files) | Slide XML unzipped and parsed in slide order; every slide image (`ppt/media`) referenced by a content slide was viewed (SQL example tables, operator tables, LIKE patterns, JOIN code and query results, view tables, subquery tables). Speaker notes were checked — empty in the CC105/TECHNO decks; the IS106 deck has notes on slides 3–19, which were read and used. |

No page was unreadable. Where the text layer lost symbols (∧, ∨, →, ↔, ∀, ∃, ⊆) they were confirmed from the slide images.

## Subject titles (verified from the files)

| Folder | Subject title in the files | Code |
|---|---|---|
| DISCRETEE | MS101 – Discrete Mathematics ("Week 2 – 4: Logic and Sets") | MS101 |
| INFORMATION MANAGEMENT | CC105 – Information Management | CC105 |
| TECHNO | Technopreneurship 1 (TECHNO1) — lecturer Milardo T. De Guzman | TECHNO1 |
| OOP | PF101 – Object Oriented Programming (Visual Basic .NET) | PF101 |
| Downloads (single file) | IS106 – IS Project Management | IS106 |

## File list

| # | Folder | File | Type | Pages/slides | Lesson(s) built | Notes |
|---|---|---|---|---|---|---|
| 1 | DISCRETEE | MS101_Week_2-4_Logic-and-Sets.pdf | PDF | 55 | Propositional Logic; Predicates and Quantifiers; Sets, Set Operations and Venn Diagrams | Truth tables (p.22–26), subset/Venn figures (p.37, 51–52) are images — viewed. Pages 39–40 (equal/equivalent "Example") and 47 (difference formula) contain vector drawings with no extractable text; the definition text on those slides was used. |
| 2 | INFORMATION MANAGEMENT | CC105-WEEK-10-11-INTRODUCTION-TO-SQLv3 (1).pptx | PPTX | 40 | Introduction to SQL | 13 table images viewed (tbl_studentaccount, operators, Book_tbl, outputs, LIKE patterns). |
| 3 | INFORMATION MANAGEMENT | CC105-WEEK-12 - JOIN CLAUSES.pptx | PPTX | 19 | JOIN Clauses | 25 code/result screenshots viewed. |
| 4 | INFORMATION MANAGEMENT | CC105-WEEK-13-SQL-VIEWS.pptx | PPTX | 16 | SQL Views | Employee/log/time tables, view output, tblStudentInfo viewed. |
| 5 | INFORMATION MANAGEMENT | CC105-WEEK-14-15 SUBQUERIES.pptx | PPTX | 14 | Subqueries | tblStudents / tblFees image viewed. |
| 6 | TECHNO | CHAPTER6.pptx | PPTX | 24 | Funding and Financial Strategies for Tech Entrepreneurs (Week 5) | Text only. |
| 7 | TECHNO | CHAPTER7.pptx | PPTX | 23 | Marketing and Branding for Tech Start-ups (Week 11) | Text only; slide 20 repeats slide 19. |
| 8 | TECHNO | Intellectual_Property_Rights_Lesson (1).pdf | PDF | 34 | Intellectual Property Rights (Chapter VIII) | Pages 8–12 and 19–24 duplicate earlier pages. |
| 9 | TECHNO | laws in IT Philppines.pdf | PDF | 19 | Legal, Ethical, and Professional Issues in Information Security | Text only. |
| 10 | OOP | PF101_Week 2_Introduction_to_OOP_V2.pptx.pdf | PDF | 15 | Introduction to OOP in Visual Basic | |
| 11 | OOP | PF101_Week 3_Getting_Started_With_Microsoft_Visual_Basic_NET.pptx.pdf | PDF | 33 | Getting Started with Microsoft Visual Basic.NET | Popular-languages table and console-app screenshots viewed. |
| 12 | OOP | PF101_Week 4_Planning Applications and Designing Interfaces.pptx.pdf | PDF | 30 | Planning Applications and Designing Interfaces | Code images and all form-property tables (p.15–22, 25) viewed. |
| 13 | OOP | PF101_Week 5_Data Handling_V2.pptx.pdf | PDF | 40 | Data Handling | Data-type tables (p.7–8), scope code (p.25), Convert table (p.30) viewed. |
| 14 | OOP | PF101_Week 6_Coding_with_Variables_Named_Constants_and_Calculations_V2.pptx.pdf | PDF | 48 | **The Selection and Repetition Structure** | File name says "Coding with Variables…" but every slide is titled "Week 6 – The Selection and Repetition Structure"; the slide title is used. Date/time functions on p.47 (image) viewed. |
| 15 | OOP | PF101_Week 7_Arrays.pptx.pdf | PDF | 23 | Arrays and Functions | Slides are full-page images with an OCR text layer; array grid figures viewed. |
| 16 | OOP | PF101_Week 8_Working_with_Controls_and_Properties.pptx.pdf | PDF | 40 | Working with Controls and Properties (Dialog Boxes) | Dialog inheritance diagram viewed; dialog screenshots are illustrative. |
| 17 | OOP | PF101_Week 10_Debugging_and_Tracing.ppt.pptx.pdf | PDF | 19 | Classes, Objects, Debugging and Tracing | Abstract class and Try…Catch code screenshots (p.5–8, 16–17) transcribed. |
| 18 | OOP | Week 12 Printing, Strings & Characters.pptx (1).pdf | PDF | 16 | Printing, Strings & Characters (Weeks 11–12) | |
| 19 | OOP | PF101_Week 13_VBNET_CRUD_XAMPP.pptx.pdf | PDF | 7 | CRUD Data Connection in VB.NET (XAMPP/MySQL) | |
| 20 | OOP | PF101_Week14_15VBNET_XAMPP_Data_Driven_App.pptx.pdf | PDF | 14 | Developing Data-Driven Applications (VB.NET 2022 + XAMPP) | Pages 2, 5, 7, 9, 11, 12 are embedded quiz questions (images) — transcribed as "Lecture quiz" items. |
| 21 | Downloads | IS106_WEEK-13_Project Communication, Tracking, and Reporting.ppsx | PPSX (slide show) | 21 | Project Communication, Tracking, and Reporting (Week 13) | All text plus speaker notes extracted; the four images are slide backgrounds (viewed, decorative). The file stays in Downloads, outside the subject folders. |

No Word documents, text notes, source-code files, previous exam files or loose screenshots were present in the folders.

## Source discrepancies preserved (shown in the reviewer as "Source note")

- MS101 p.40: "Equivalent set" text repeats the equal-set wording ("equal … Notation A=B"); the reviewer keeps the professor's meaning (same number of elements) and flags the notation.
- MS101 p.42: integers printed as {…, -2,1,0,1,2,…} (should be −1).
- CC105 slide 13: CREATE TABLE example missing a comma and data type; corrected version shown beside the original.
- CC105 slide 15: ALTER TABLE … DROP includes a data type; MySQL form also shown.
- CC105 slide 18: INSERT lists six fields but five values.
- CC105 slide 31/32: query uses `AND` but the output corresponds to `OR`.
- CC105 slide 38: `_r%` pattern displayed as ` r%`.
- CC105 Views slides 13–14: missing commas between selected columns.
- CC105 Views slide 5: Dane Sevilla's ID overlaid as 01-056.
- CHAPTER7: UGC roles lettered B–G (no "A").
- PF101 Week 5 slide 35: Mod example says "same value" but uses 500.
- PF101 Week 6: OR range condition on slide 10; For…Next step text (1/10) vs code (0 To 9); "36,000 revolutions" (should be 3,600); nested Excel IF with duplicated cut-off.
- PF101 Week 7 slide 22: GetNames loops 0 To 3 with highest subscript 2 (used as a debugging exercise).
- PF101 Week 10: abstract-class code would not compile as written (Car has no constructor) — noted.
- PF101 Week 12 slide 12: `String.Join` output spacing.
- IS106 slide 8: the speaker note repeats slide 6's note. Slide 12 ("Sample Status Report") repeats the element list from slide 11 in its "Current status" column instead of sample values.
- Objectives that the slides do not cover (not tested): Week 10 "File Handling", Week 8 "Tree View and List View", TECHNO Week 5 "types of crowdfunding" / "equity vs. debt" (only partially named).
