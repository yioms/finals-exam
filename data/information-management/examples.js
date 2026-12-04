/* Example tables transcribed from the CC105 slides (used by the reader, the SQL simulator and computed questions). */
SM.sqlTables = {
  Book_tbl: { ref: { sid: 'im', f: 'f1', p: '26' }, cols: ['BOOK_ID', 'BOOK_NAME', 'SECTION', 'AUTHOR'], rows: [
    [1, 'City of Heavenly Fire', 'Romance', 'Cassandra Claire'], [2, 'The Blood of Olympus', 'Romance', 'Rick Riordan'], [3, 'Cress', 'Romance', 'Marissa Meyer'],
    [4, 'The One', 'Action', 'Kiera Cress'], [5, 'Ignite Me', 'Fiction', 'Tahere Mafi'], [6, 'Silver Shadow', 'Romance', 'Richelle Mead'],
    [7, 'The Undead Pool', 'Fiction', 'Kim Harrison'], [8, 'Night Broken', 'Action', 'Patricia Briggs'], [9, 'Into the Still Blue', 'Fiction', 'Veronica Rossi'],
    [10, 'Magic Breaks', 'Romance', 'Ilona Andrews']
  ] },
  tbl_studentaccount: { ref: { sid: 'im', f: 'f1', p: '17' }, cols: ['StudentNumber', 'User_email', 'Password', 'FirstName', 'LastName', 'Course'], rows: [
    [1001, 'a@gmail.com', 'root123', 'A', 'Santos', 'BSIT'], [1002, 'b@gmail.com', '18092', 'B', 'Reyes', 'BSEE'], [1003, 'c@gmail.com', 'c1010', 'C', 'Dela Cruz', 'BSIT']
  ] },
  candidates: { ref: { sid: 'im', f: 'f2', p: '7' }, cols: ['id', 'fullname'], rows: [[1, 'John Doe'], [2, 'Lily Bush'], [3, 'Peter Drucker'], [4, 'Jane Doe']] },
  employees: { ref: { sid: 'im', f: 'f2', p: '7' }, cols: ['id', 'fullname'], rows: [[1, 'John Doe'], [2, 'Jane Doe'], [3, 'Michael Scott'], [4, 'Jack Sparrow']] },
  tblEmployee: { ref: { sid: 'im', f: 'f3', p: '5' }, cols: ['EmployeeID', 'EmpName'], rows: [['01-054', 'Jerry Mendoza'], ['01-056', 'Dane Sevilla'], ['01-556', 'Mylene Antonio']] },
  tblLogRecords: { ref: { sid: 'im', f: 'f3', p: '5' }, cols: ['LogID', 'EmployeeID', 'LogDate'], rows: [[1, '01-054', '11-09-11'], [2, '01-056', '11-10-11'], [3, '01-054', '11-11-11']] },
  tblTimeRecords: { ref: { sid: 'im', f: 'f3', p: '5' }, cols: ['TimeRecID', 'LogID', 'TIn', 'TOut'], rows: [[1, 1, '09:00', '18:03'], [2, 2, '07:30', '16:55'], [3, 3, '09:02', '18:34']] },
  tblStudentInfo: { ref: { sid: 'im', f: 'f3', p: '12' }, cols: ['StudentNo', 'FName', 'MName', 'LName'], rows: [['001', 'Jane', 'Santos', 'Aquino'], ['002', 'Mark', 'Guzman', 'Perez'], ['003', 'Leo', 'Marquez', 'Pacquiao']] },
  tblStudents: { ref: { sid: 'im', f: 'f4', p: '5' }, cols: ['StudentNo', 'StudentName'], rows: [['001', 'Anne Smith'], ['002', 'John Navarro'], ['003', 'Billy Crawford']] },
  tblFees: { ref: { sid: 'im', f: 'f4', p: '5' }, cols: ['ORnum', 'StudentNo', 'AmtPd', 'PaymentMode'], rows: [[1, '001', 16000.00, 'Cash'], [2, '002', 3000.00, 'Installment'], [3, '002', 5000.00, 'Installment'], [4, '002', 1500.00, 'Installment'], [5, '003', 10500.00, 'Cash']] }
};

/* Computed questions: answers are produced by running the query with the built-in mini SQL engine (js/sql-sim.js). */
SM.addGenerator(function (out) {
  const Q = SM.SqlSim;
  const items = [
    ["SELECT BOOK_NAME FROM Book_tbl WHERE SECTION = 'Romance'", 1, 'im1-8'],
    ["SELECT BOOK_NAME FROM Book_tbl WHERE SECTION = 'Fiction'", 1, 'im1-8'],
    ["SELECT BOOK_NAME FROM Book_tbl WHERE SECTION <> 'Romance'", 2, 'im1-7'],
    ["SELECT BOOK_NAME FROM Book_tbl WHERE BOOK_ID > 7", 1, 'im1-7'],
    ["SELECT BOOK_NAME FROM Book_tbl WHERE BOOK_ID <= 3", 1, 'im1-7'],
    ["SELECT BOOK_NAME FROM Book_tbl WHERE BOOK_ID >= 5 AND SECTION = 'Fiction'", 2, 'im1-7'],
    ["SELECT BOOK_NAME FROM Book_tbl WHERE SECTION = 'Action' OR SECTION = 'Fiction'", 2, 'im1-7'],
    ["SELECT BOOK_NAME FROM Book_tbl WHERE SECTION = 'Action' AND SECTION = 'Fiction'", 3, 'im1-8'],
    ["SELECT BOOK_NAME FROM Book_tbl WHERE NOT SECTION = 'Romance' AND BOOK_ID < 6", 3, 'im1-7'],
    ["SELECT BOOK_NAME FROM Book_tbl WHERE BOOK_ID BETWEEN 3 AND 6", 2, 'im1-9'],
    ["SELECT BOOK_NAME FROM Book_tbl WHERE BOOK_ID BETWEEN 8 AND 10", 1, 'im1-9'],
    ["SELECT BOOK_NAME FROM Book_tbl WHERE BOOK_ID IN (2, 4, 6)", 1, 'im1-9'],
    ["SELECT BOOK_NAME FROM Book_tbl WHERE SECTION IN ('Action', 'Fiction')", 2, 'im1-9'],
    ["SELECT BOOK_NAME FROM Book_tbl WHERE AUTHOR LIKE 'C%'", 1, 'im1-9'],
    ["SELECT BOOK_NAME FROM Book_tbl WHERE AUTHOR LIKE 'R%'", 2, 'im1-9'],
    ["SELECT BOOK_NAME FROM Book_tbl WHERE BOOK_NAME LIKE 'The%'", 2, 'im1-9'],
    ["SELECT BOOK_NAME FROM Book_tbl WHERE BOOK_NAME LIKE '%e'", 2, 'im1-9'],
    ["SELECT BOOK_NAME FROM Book_tbl WHERE AUTHOR LIKE '_i%'", 3, 'im1-9'],
    ["SELECT BOOK_NAME FROM Book_tbl WHERE BOOK_NAME LIKE '%r%'", 3, 'im1-9'],
    ["SELECT BOOK_NAME FROM Book_tbl WHERE AUTHOR LIKE 'K%s'", 3, 'im1-9'],
    ["SELECT FirstName FROM tbl_studentaccount WHERE Course = 'BSIT'", 1, 'im1-5'],
    ["SELECT LastName FROM tbl_studentaccount WHERE StudentNumber BETWEEN 1002 AND 1003", 2, 'im1-9']
  ];
  items.forEach(function (it) {
    const res = Q.run(it[0]);
    if (res.error) return;
    const n = res.rows.length;
    const names = res.rows.map(function (r) { return String(r[0]); });
    out.push({ subjectId: 'im', lessonId: 'im1', s: it[2], d: it[1], gen: 'computed', pr: 'Using the lecture table, how many rows does this query return?', code: it[0] + ';', codeLang: 'sql', given: 'Table: ' + res.table, a: String(n), num: true, steps: ['Check each row of ' + res.table + ' against the WHERE condition.', n ? 'Matching rows: ' + names.join('; ') : 'No row satisfies the condition.', 'Rows returned = ' + n], why: 'Result computed by the reviewer\'s SQL simulator using the table from the slides.', r: SM.sqlTables[res.table].ref.p });
    if (n >= 1 && n <= 5) {
      // multi-select: which values are in the result
      const all = SM.sqlTables[res.table].rows.map(function (r) { return String(r[SM.sqlTables[res.table].cols.indexOf(res.cols[0])]); });
      const wrong = all.filter(function (x) { return names.indexOf(x) < 0; });
      if (wrong.length >= 2) {
        const pick = wrong.slice(0, Math.max(2, 5 - n));
        const choices = names.concat(pick);
        out.push({ subjectId: 'im', lessonId: 'im1', s: it[2], d: it[1], gen: 'computed', multi: 'Which values appear in the result of this query? (Select all that apply)', code: it[0] + ';', codeLang: 'sql', c: choices, a: names.map(function (_, i) { return i; }), why: 'Result: ' + names.join('; ') + '. Computed by the SQL simulator on the slide table.', r: SM.sqlTables[res.table].ref.p });
      }
    }
  });
  // JOIN row counts and NULL questions (candidates / employees)
  const J = Q.join;
  [['INNER JOIN', 'inner', 2], ['LEFT JOIN', 'left', 2], ['RIGHT JOIN', 'right', 2], ['FULL JOIN', 'full', 2]].forEach(function (j) {
    const rows = J(j[1]);
    const sub = { inner: 'im2-2', left: 'im2-3', right: 'im2-4', full: 'im2-5' }[j[1]];
    out.push({ subjectId: 'im', lessonId: 'im2', s: sub, d: j[2], gen: 'computed', pr: 'candidates has John Doe, Lily Bush, Peter Drucker, Jane Doe; employees has John Doe, Jane Doe, Michael Scott, Jack Sparrow. How many rows does candidates c ' + j[0] + ' employees e ON e.fullname = c.fullname return?', a: String(rows.length), num: true, steps: ['Matching names: John Doe, Jane Doe', j[1] === 'inner' ? 'INNER JOIN keeps only the 2 matches' : j[1] === 'left' ? 'LEFT JOIN keeps all 4 candidates (Lily Bush and Peter Drucker get NULL employee columns)' : j[1] === 'right' ? 'RIGHT JOIN keeps all 4 employees (Michael Scott and Jack Sparrow get NULL candidate columns)' : 'FULL JOIN keeps 2 matches + 2 unmatched candidates + 2 unmatched employees', 'Rows = ' + rows.length], why: 'Same tables and query results as slides 8–17.', r: { inner: '8', left: '10', right: '13', full: '16' }[j[1]], f: 'f2' });
  });
});
