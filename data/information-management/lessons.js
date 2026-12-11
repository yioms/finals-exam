/* CC105 - Information Management | Source folder: INFORMATION MANAGEMENT (4 PowerPoint files) */
SM.addSubject({
  id: 'im',
  code: 'CC105',
  title: 'Information Management',
  short: 'Info Management',
  folder: 'INFORMATION MANAGEMENT',
  color: 'emerald',
  icon: 'database',
  files: {
    f1: { name: 'CC105-WEEK-10-11-INTRODUCTION-TO-SQLv3 (1).pptx', kind: 'slide', pages: 40 },
    f2: { name: 'CC105-WEEK-12 - JOIN CLAUSES.pptx', kind: 'slide', pages: 19 },
    f3: { name: 'CC105-WEEK-13-SQL-VIEWS.pptx', kind: 'slide', pages: 16 },
    f4: { name: 'CC105-WEEK-14-15 SUBQUERIES.pptx', kind: 'slide', pages: 14 }
  },
  description: 'Weeks 10 – 15: Introduction to SQL (DDL, DML, queries and operators), JOIN clauses, SQL Views and Subqueries.'
});

SM.addLesson('im', {
  id: 'im1', n: 'Weeks 10 – 11', title: 'Introduction to SQL',
  ref: { f: 'f1', p: '1-40' },
  obj: [
    'Understand the use of each SQL statement.',
    'Familiarize in basic SQL Statement.',
    'Analyze how to retrieve data based on the required condition.',
    'Create a database object and manipulate data in the database using SQL Commands.'
  ],
  summary: 'SQL (Structured Query Language) is used in relational databases to manage and manipulate data. Its three major components are DDL (CREATE/DROP DATABASE, CREATE/DROP/ALTER TABLE), DML (INSERT INTO, DELETE FROM, UPDATE … SET, SELECT) and DCL. A query is built from SELECT (fields), FROM (tables) and WHERE (conditions). Conditions use comparison and logical operators, plus BETWEEN (range), IN (multiple values) and LIKE (patterns with % and _).',
  quick: [
    'SQL = Structured Query Language; used in relational databases to manage and manipulate data.',
    'String types: CHAR (fixed length), VARCHAR (definable variable length), BLOB (hexadecimal, variable length).',
    'Numeric types: Numeric, Integer (INT), Decimal, Number. Date and Time types: Date, Time.',
    'Three major components: DDL (Data Definition Language), DML (Data Manipulation Language), DCL (Data Control Language).',
    'DDL: CREATE DATABASE, USE, DROP DATABASE, DROP TABLE, CREATE TABLE, ALTER TABLE (ADD / DROP / CHANGE field).',
    'DML: INSERT INTO … VALUES, DELETE FROM … WHERE, UPDATE … SET … WHERE, SELECT … FROM.',
    'SELECT * = all fields; SELECT field1, field2 = specific fields.',
    'Query clauses: SELECT (fields needed), FROM (tables involved), WHERE (conditions). Condition = field_name + operator + value.',
    'Comparison operators: =, <>, >, <, >=, <=. Logical operators: AND, OR, NOT.',
    'BETWEEN = values within a range; IN = multiple values; LIKE = pattern search (% = zero, one or many chars; _ = a single char).'
  ],
  misc: [
    'DELETE FROM without a WHERE condition removes every row of the table.',
    'WHERE SECTION = "Action" AND SECTION = "Fiction" returns NO rows: one field cannot equal two different values at once. Use OR or IN("Action","Fiction").',
    'DROP TABLE removes a table; ALTER TABLE … DROP removes a field (column) only.',
    'BETWEEN is inclusive: BETWEEN 1 AND 4 includes 1 and 4.',
    'In LIKE, % matches any number of characters (including zero) while _ matches exactly one.'
  ],
  subs: [
    {
      id: 'im1-1', title: 'Structured Query Language (SQL) and What SQL Can Do', ref: { f: 'f1', p: '3-4' }, pri: ['definition', 'enumeration'],
      blocks: [
        { t: 'def', term: 'Structured Query Language (SQL)', def: 'SQL is used in relational databases which allows you to manage and manipulate data in your database.', simple: 'The language you type to create databases and to store, change and get data from them.', aka: ['SQL'] },
        { t: 'list', title: 'What SQL can do', items: [
          'Creating and deleting of database',
          'Creating and deleting tables',
          'Executing queries as retrieving of data; inserting records; deleting of records and; updating of records',
          'Granting and revoking of database access control',
          'Creating a stored procedure in a database',
          'Setting permission on tables and database',
          'Creating relationships between tables'
        ] }
      ]
    },
    {
      id: 'im1-2', title: 'SQL Data Types', ref: { f: 'f1', p: '5-7' }, pri: ['memorize', 'definition', 'comparison'],
      blocks: [
        { t: 'p', x: 'SQL data types are grouped on the slides into String, Numeric, and Date and Time types.' },
        { t: 'def', term: 'Character (CHAR)', def: 'String data type used to store string values that contain any character in a character set and has only a fixed length.', simple: 'Fixed-length text (always uses the declared size).', grp: 'str' },
        { t: 'def', term: 'Character Varying (VARCHAR)', def: 'String data type used to store string values that contain any characters in a character set but has a definable variable length.', simple: 'Variable-length text up to a maximum size — e.g. names, emails.', grp: 'str' },
        { t: 'def', term: 'Binary Large Object (BLOB)', def: 'String data type used to store string values in hexadecimal format and has a definable variable length.', simple: 'Binary data such as files or images stored as bytes.', grp: 'str', aka: ['BLOB'] },
        { t: 'def', term: 'Numeric (data type)', def: 'Used to store exact numbers with predefined precision and scale.', simple: 'Exact numbers with a set number of digits and decimal places.', grp: 'num' },
        { t: 'def', term: 'Integer (INT)', def: 'Used to store exact numbers with predefined precision and scale of zero.', simple: 'Whole numbers (no decimal part).', grp: 'num', aka: ['INT'] },
        { t: 'def', term: 'Decimal / Number', def: 'Used to store numbers with decimal points.', simple: 'Numbers that have a fractional part, e.g. prices.', grp: 'num' },
        { t: 'def', term: 'Date (data type)', def: 'Used to store a date.', simple: 'A calendar date.', grp: 'dt' },
        { t: 'def', term: 'Time (data type)', def: 'Used to store time.', simple: 'A time of day.', grp: 'dt' },
        { t: 'table', title: 'Data types summary', match: true, head: ['Data type', 'Category', 'Stores'], rows: [
          ['CHAR', 'String', 'fixed-length strings'], ['VARCHAR', 'String', 'variable-length strings'], ['BLOB', 'String', 'hexadecimal data, variable length'],
          ['Numeric', 'Numeric', 'exact numbers with predefined precision and scale'], ['INT', 'Numeric', 'exact numbers with scale of zero'], ['Decimal / Number', 'Numeric', 'numbers with decimal points'],
          ['Date', 'Date and Time', 'a date'], ['Time', 'Date and Time', 'time']
        ] },
        { t: 'src', x: 'Slide 6 lists four numeric names (Numeric, Integer (INT), Decimal, Number) beside three descriptions. The reviewer pairs "predefined precision and scale" with Numeric, "scale of zero" with Integer, and "numbers with decimal points" with Decimal/Number, following the order on the slide. The slide heading "Data and Time" means "Date and Time".' }
      ]
    },
    {
      id: 'im1-3', title: 'Three Major Components of SQL', ref: { f: 'f1', p: '8' }, pri: ['memorize', 'enumeration', 'exam'],
      blocks: [
        { t: 'list', title: 'Three Major Components of SQL', ord: true, items: ['Data Definition Language (DDL)', 'Data Manipulation Language (DML)', 'Data Control Language (DCL)'] },
        { t: 'def', term: 'Data Definition Language (DDL)', def: 'The SQL component whose statements create, drop and alter database objects: CREATE DATABASE, DROP DATABASE, DROP TABLE, CREATE TABLE and ALTER TABLE.', simple: 'Commands that define the STRUCTURE (databases, tables, fields).', aka: ['DDL'], grp: 'comp' },
        { t: 'def', term: 'Data Manipulation Language (DML)', def: 'The SQL component whose statements work with the data stored in tables: INSERT INTO, DELETE FROM, UPDATE … SET and SELECT.', simple: 'Commands that add, change, remove and read the DATA (rows).', aka: ['DML'], grp: 'comp' },
        { t: 'def', term: 'Data Control Language (DCL)', def: 'The SQL component concerned with database access control (granting and revoking access and permissions).', simple: 'Commands about WHO may access the database.', aka: ['DCL'], grp: 'comp' },
        { t: 'src', x: 'The slides name DCL as the third component but do not show DCL statements. Its description here is based on the slide-4 items "granting and revoking of database access control" and "setting permission on tables and database".' }
      ]
    },
    {
      id: 'im1-4', title: 'Data Definition Language (DDL) Statements', ref: { f: 'f1', p: '9-16' }, pri: ['memorize', 'process', 'exam'],
      blocks: [
        { t: 'table', title: 'Example table for DDL — Database name: db_studentinformation, table: tbl_studentaccount', head: ['Field Name', 'Data type', 'Size'], rows: [['StudentNumber', 'Int', '5'], ['Username', 'varchar', '20'], ['Password', 'varchar', '10'], ['FirstName', 'varchar', '50'], ['LastName', 'varchar', '50'], ['Course', 'varchar', '10']] },
        { t: 'def', term: 'CREATE DATABASE', def: 'A statement used to create a database. Syntax: CREATE DATABASE database_name; then USE database_name; to select it.', simple: 'Makes a new, empty database.', grp: 'ddl' },
        { t: 'code', lang: 'sql', title: 'a. CREATE DATABASE (slide 10)', code: '-- Syntax\nCREATE DATABASE database_name;\nUSE database_name;\n\n-- Example\nCREATE DATABASE db_studentinformation;', explain: [[2, 'Creates a new database with the given name.'], [3, 'USE selects the database so later statements run inside it.']] },
        { t: 'def', term: 'DROP DATABASE', def: 'A statement used to drop (delete) a database. Syntax: DROP DATABASE database_name;', simple: 'Deletes a whole database and everything in it.', grp: 'ddl' },
        { t: 'code', lang: 'sql', title: 'b. DROP DATABASE (slide 11)', code: '-- Syntax\nDROP DATABASE database_name;\n\n-- Example\nDROP DATABASE db_studentinformation;' },
        { t: 'def', term: 'DROP TABLE', def: 'A statement used to drop (delete) a table. Syntax: DROP TABLE table_name;', simple: 'Deletes a table (its structure and its data).', grp: 'ddl' },
        { t: 'code', lang: 'sql', title: 'c. DROP TABLE (slide 12)', code: '-- Syntax\nDROP TABLE table_name;\n\n-- Example\nDROP TABLE tbl_studentaccount;' },
        { t: 'def', term: 'CREATE TABLE', def: 'A statement used to create a table. Syntax: CREATE TABLE table_name(field_name data type(size));', simple: 'Makes a new table and lists its fields with their data types and sizes.', grp: 'ddl' },
        { t: 'code', lang: 'sql', title: 'd. CREATE TABLE (slide 13 — corrected example)', code: '-- Syntax\nCREATE TABLE table_name(field_name data type(size));\n\n-- Example (based on the DDL example table)\nCREATE TABLE tbl_studentaccount(\n  StudentNumber int(5),\n  Username varchar(20),\n  Password varchar(10),\n  FirstName varchar(50),\n  LastName varchar(50),\n  Course varchar(10)\n);', explain: [[5, 'Table name follows CREATE TABLE.'], [6, 'Each field: name, data type and size in parentheses.'], [12, 'Fields are separated by commas; the list ends with ); ']] },
        { t: 'src', x: 'The slide-13 example is written as "username int(20) Password(10)" — it is missing a comma and the data type for Password, and gives Username the type int. The corrected example above follows the slide-9 example table (Username varchar 20, Password varchar 10).' },
        { t: 'def', term: 'ALTER TABLE', def: 'A statement used to modify the attributes of the structure of a table: ADD a field, DROP a field, or CHANGE a field.', simple: 'Changes the columns of an existing table.', grp: 'ddl' },
        { t: 'code', lang: 'sql', title: 'e. ALTER TABLE — ADD field (slide 14)', code: '-- Syntax\nALTER TABLE table_name ADD field_name data type(size);\n\n-- Example\nALTER TABLE tbl_studentaccount ADD MiddleInitial varchar (3);', explain: [[5, 'Adds a new column MiddleInitial that holds up to 3 characters.']] },
        { t: 'code', lang: 'sql', title: 'ALTER TABLE — DROP field (slide 15)', code: '-- Syntax (as written on the slide)\nALTER TABLE table_name DROP field_name data type(size);\n\n-- Example (as written on the slide)\nALTER TABLE tbl_studentaccount DROP MiddleInitial varchar (3);\n\n-- In MySQL the data type is not needed when dropping:\nALTER TABLE tbl_studentaccount DROP MiddleInitial;' },
        { t: 'src', x: 'Slide 15 includes the data type after the field name when dropping a field. In MySQL/phpMyAdmin the accepted form is ALTER TABLE table_name DROP field_name; (or DROP COLUMN field_name). Both are shown; follow your professor\'s form on written exams.' },
        { t: 'code', lang: 'sql', title: 'ALTER TABLE — CHANGE field (slide 16)', code: '-- Syntax\nALTER TABLE table_name CHANGE old_field_name new_field_name data type(size);\n\n-- Example\nALTER TABLE tbl_studentaccount CHANGE username User_email varchar(20);', explain: [[5, 'Renames the field username to User_email and sets its type to varchar(20).']] },
        { t: 'table', title: 'DDL statements at a glance', match: true, head: ['Statement', 'Purpose'], rows: [['CREATE DATABASE', 'create a database'], ['DROP DATABASE', 'drop a database'], ['DROP TABLE', 'drop a table'], ['CREATE TABLE', 'create a table'], ['ALTER TABLE', 'modify the attributes of the structure of a table']] }
      ]
    },
    {
      id: 'im1-5', title: 'Data Manipulation Language (DML) Statements', ref: { f: 'f1', p: '17-21' }, pri: ['memorize', 'process', 'exam'],
      blocks: [
        { t: 'table', title: 'Example table for DML — tbl_studentaccount (slide 17)', head: ['StudentNumber', 'User_email', 'Password', 'FirstName', 'LastName', 'Course'], rows: [['1001', 'a@gmail.com', 'root123', 'A', 'Santos', 'BSIT'], ['1002', 'b@gmail.com', '18092', 'B', 'Reyes', 'BSEE'], ['1003', 'c@gmail.com', 'c1010', 'C', 'Dela Cruz', 'BSIT']] },
        { t: 'def', term: 'INSERT INTO', def: 'A statement used to insert data. Syntax: INSERT INTO table_name(field_name) values(\'value\');', simple: 'Adds a new row.', grp: 'dml' },
        { t: 'code', lang: 'sql', title: 'a. INSERT INTO (slide 18)', code: "-- Syntax\nINSERT INTO table_name(field_name) values('value');\n\n-- Example\nINSERT INTO tbl_studentaccount(StudentNumber, User_email, Password, FirstName, LastName, Course)\nvalues('1004', 'd@gmail.com', 'D', 'Cruz', 'BSE');", explain: [[5, 'List the fields that will receive values.'], [6, 'values(...) lists the new values in the same order as the fields.']] },
        { t: 'src', x: 'The slide-18 example lists six fields but only five values (the Password value is missing) and has mismatched quotes. As written it would fail; a complete version would supply one value per field, e.g. values(\'1004\',\'d@gmail.com\',\'pass1004\',\'D\',\'Cruz\',\'BSE\').' },
        { t: 'def', term: 'DELETE FROM', def: 'A statement used to delete data. Syntax: DELETE FROM table_name where condition; Note: the condition is made of fieldname, operator, and value.', simple: 'Removes the rows that match a condition.', grp: 'dml' },
        { t: 'code', lang: 'sql', title: 'b. DELETE FROM (slide 19)', code: "-- Syntax\nDELETE FROM table_name WHERE condition;\n\n-- Example\nDELETE FROM tbl_studentaccount WHERE User_email = 'd@gmail.com';" },
        { t: 'def', term: 'UPDATE … SET', def: 'UPDATE TABLE_NAME SET is a statement used to update data in a row. Syntax: UPDATE TABLE_NAME SET fieldname=\'new_value\' where condition;', simple: 'Changes values in existing rows that match a condition.', grp: 'dml' },
        { t: 'code', lang: 'sql', title: 'c. UPDATE … SET (slide 20)', code: "-- Syntax\nUPDATE TABLE_NAME SET fieldname = 'new_value' WHERE condition;\n\n-- Example\nUPDATE tbl_studentaccount SET Password = 'root1234' WHERE User_email = 'c@gmail.com';", explain: [[5, 'Only the row whose User_email is c@gmail.com gets the new password.']] },
        { t: 'def', term: 'SELECT', def: 'A statement used to retrieve data. There are two ways to select: SELECT * (all fields are included in the result set) and SELECT specific_field (selected fields may be included in the result set).', simple: 'Reads data from a table.', grp: 'dml' },
        { t: 'code', lang: 'sql', title: 'd. SELECT (slide 21)', code: '-- Syntax\nSELECT * FROM table_name;\nSELECT field_name1, field_name2 FROM table_name;\n\n-- Examples\nSELECT * FROM studentaccount;\nSELECT password FROM tbl_studentaccount;' },
        { t: 'table', title: 'DML statements at a glance', match: true, head: ['Statement', 'Purpose'], rows: [['INSERT INTO', 'insert data'], ['DELETE FROM', 'delete data'], ['UPDATE … SET', 'update data in a row'], ['SELECT', 'retrieve data']] },
        { t: 'src', x: 'Slides 19–20 carry the footer "CC101 - INTRODUCTION TO COMPUTING" instead of CC105; the content is part of the CC105 SQL lesson.' }
      ]
    },
    {
      id: 'im1-6', title: 'Query Structure: SELECT, FROM, WHERE', ref: { f: 'f1', p: '22-23' }, pri: ['definition', 'memorize'],
      blocks: [
        { t: 'def', term: 'Query', def: 'A question represented in a way that the DBMS can understand. In a query, you use the SELECT command.', simple: 'A request for data written in SQL.' },
        { t: 'def', term: 'SELECT clause', def: 'Lists all the fields needed in the query result.', simple: 'WHICH columns you want.', grp: 'clause' },
        { t: 'def', term: 'FROM clause', def: 'Lists the table(s) involved in the query.', simple: 'WHERE the data comes from (which table).', grp: 'clause' },
        { t: 'def', term: 'WHERE clause', def: 'Lists all the conditions needed to retrieve data. The condition is composed of field_name, operator, and value.', simple: 'WHICH rows to keep.', grp: 'clause' },
        { t: 'code', lang: 'sql', title: 'Structure of a query', code: 'SELECT field_name\nFROM table_name\nWHERE condition;   -- condition = field_name operator value' }
      ]
    },
    {
      id: 'im1-7', title: 'Operators in the WHERE Clause', ref: { f: 'f1', p: '24-25' }, pri: ['memorize', 'exam'],
      blocks: [
        { t: 'def', term: 'Comparison Operators', def: 'Operators used when you want to compare values to make a decision.', simple: 'Compare two values: equal, not equal, greater, less…', grp: 'opk' },
        { t: 'table', title: 'Comparison operators (slide 24)', match: true, head: ['Operator', 'Meaning'], rows: [['=', 'Equal'], ['<>', 'Not equal'], ['>', 'Greater than'], ['<', 'Less than'], ['>=', 'Greater than or equal'], ['<=', 'Less than or equal']] },
        { t: 'def', term: 'Logical Operators', def: 'Operators used when you want to have two or more conditions in one statement: AND, OR, NOT.', simple: 'Combine several conditions.', grp: 'opk' },
        { t: 'list', title: 'Logical operators (slide 25)', items: ['AND', 'OR', 'NOT'] }
      ]
    },
    {
      id: 'im1-8', title: 'Query Examples on Book_tbl', ref: { f: 'f1', p: '26-32' }, pri: ['application', 'exam'],
      blocks: [
        { t: 'sqltable', table: 'Book_tbl', title: 'Example table for query (slide 26): Book_tbl' },
        { t: 'code', lang: 'sql', title: 'Query 1: List all book names that belong in the section "Romance" only (slide 27)', code: 'SELECT BOOK_NAME\nFROM Book_tbl\nWHERE SECTION = "Romance";', out: 'BOOK_NAME\nCity of Heavenly Fire\nThe Blood of Olympus\nCress\nSilver Shadow\nMagic Breaks' },
        { t: 'code', lang: 'sql', title: 'Query 2: List all book names that are written by Rick Riordan (slide 29)', code: 'SELECT BOOK_NAME\nFROM Book_tbl\nWHERE AUTHOR = "Rick Riordan";', out: 'BOOK_NAME\nThe Blood of Olympus' },
        { t: 'code', lang: 'sql', title: 'Query 3: List all book names that belong in section "Action" and "Fiction" (slide 31)', code: '-- As written on the slide:\nSELECT BOOK_NAME\nFROM Book_tbl\nWHERE SECTION = "Action" AND SECTION = "Fiction";\n\n-- Query that produces the output shown on slide 32:\nSELECT BOOK_NAME\nFROM Book_tbl\nWHERE SECTION = "Action" OR SECTION = "Fiction";', out: 'BOOK_NAME\nThe One\nIgnite Me\nThe Undead Pool\nNight Broken\nInto the Still Blue' },
        { t: 'warn', x: 'Slide 31 uses AND, but slide 32 shows the five Action/Fiction books. A single SECTION value cannot be both "Action" and "Fiction", so the AND version returns zero rows in a real DBMS. To list books in either section, use OR (or IN("Action","Fiction")).' }
      ]
    },
    {
      id: 'im1-9', title: 'BETWEEN, IN and LIKE Operators', ref: { f: 'f1', p: '33-39' }, pri: ['memorize', 'exam', 'application'],
      blocks: [
        { t: 'def', term: 'BETWEEN Operator', def: 'Used to select values within a given range. Syntax: SELECT field_name FROM table_name WHERE field_name BETWEEN start_value AND end_value;', simple: 'Keep rows whose value falls in a range (both ends included).', grp: 'special' },
        { t: 'code', lang: 'sql', title: 'BETWEEN example (slide 33)', code: 'SELECT BOOK_NAME, AUTHOR, SECTION\nFROM Book_tbl\nWHERE BOOK_ID BETWEEN 1 AND 4;', out: 'BOOK_NAME | AUTHOR | SECTION\nCity of Heavenly Fire | Cassandra Claire | Romance\nThe Blood of Olympus | Rick Riordan | Romance\nCress | Marissa Meyer | Romance\nThe One | Kiera Cress | Action' },
        { t: 'def', term: 'IN Operator', def: 'Used if you want to specify multiple values. Syntax: SELECT field_name FROM table_name WHERE field_name IN(value);', simple: 'Keep rows whose value is one of a list.', grp: 'special' },
        { t: 'code', lang: 'sql', title: 'IN example (slide 35)', code: 'SELECT BOOK_NAME, AUTHOR, SECTION\nFROM Book_tbl\nWHERE BOOK_ID IN(1,3);', out: 'BOOK_NAME | AUTHOR | SECTION\nCity of Heavenly Fire | Cassandra Claire | Romance\nCress | Marissa Meyer | Romance' },
        { t: 'def', term: 'LIKE Operator', def: 'Used to search for a specified pattern in a column. % (percent) represents zero, one, or multiple characters; _ (underscore) represents a single character. Syntax: SELECT field_name FROM table_name WHERE field_name LIKE \'value\';', simple: 'Search text by pattern instead of exact value.', grp: 'special' },
        { t: 'table', title: 'Wildcards', match: true, head: ['Wildcard', 'Represents'], rows: [['%', 'zero, one, or multiple characters'], ['_', 'a single character']] },
        { t: 'table', title: 'LIKE patterns (slide 38)', match: true, head: ['Pattern', 'Meaning'], rows: [['a%', 'Finds any value starting with "a"'], ['%a', 'Finds any value that ends with "a"'], ['%r%', 'Finds any value that has "r" in any position'], ['_r%', 'Finds any value that has "r" in the second position'], ['a_%', 'Finds any value that starts with "a" and is at least 2 characters in length'], ['a%o', 'Finds any value that starts with "a" and ends with "o"']] },
        { t: 'src', x: 'On slide 38 the second-position pattern appears as " r%" — the leading underscore is hidden by the table border. The standard pattern is _r%.' },
        { t: 'code', lang: 'sql', title: 'LIKE example (slide 39)', code: "SELECT BOOK_NAME, AUTHOR, SECTION\nFROM Book_tbl\nWHERE AUTHOR LIKE 'C%';", out: 'BOOK_NAME | AUTHOR | SECTION\nCity of Heavenly Fire | Cassandra Claire | Romance' },
        { t: 'note', x: 'Try your own SELECT … WHERE queries (=, <>, >, <, BETWEEN, IN, LIKE, AND, OR, NOT) on Book_tbl in the SQL Query Simulator (Learning Tools).' }
      ]
    }
  ]
});

SM.addLesson('im', {
  id: 'im2', n: 'Week 12', title: 'JOIN Clauses',
  ref: { f: 'f2', p: '1-19' },
  obj: ['Extract data using different join clauses.'],
  summary: 'Joins are clauses used to combine records from more than one table; the most efficient joins are between related primary and foreign key fields. INNER JOIN returns only matching rows (the intersection). OUTER JOINs do not require each record to have a match: LEFT JOIN keeps all rows of the left (first) table, RIGHT JOIN keeps all rows of the right (second) table, and FULL JOIN keeps all rows from both. MySQL/XAMPP has no FULL JOIN, so it is simulated with LEFT JOIN UNION RIGHT JOIN.',
  quick: [
    'JOIN = clause used to combine records from more than one table.',
    'Efficient joins are between related primary key and foreign key fields.',
    'Types covered: Inner Join, Outer Join (Left Join, Right Join, Full Join).',
    'INNER JOIN: intersection of two tables using matching field values; returns records when there is at least one match in both tables.',
    'LEFT JOIN: all rows from the left (first) table even if there are no matches in the right table (unmatched right columns are NULL).',
    'RIGHT JOIN: all rows from the right (second) table even if there are no matches in the left table.',
    'FULL JOIN: both tables are optional — all rows of A and all rows of B are displayed, matched where possible.',
    'LEFT JOIN … WHERE right.id IS NULL → rows only in the left table.',
    'FULL JOIN in XAMPP (MySQL) is simulated with LEFT JOIN … UNION … RIGHT JOIN.'
  ],
  misc: [
    'An INNER JOIN does NOT keep unmatched rows.',
    'LEFT vs RIGHT depends on the ORDER of the tables in the query: the table written first (after FROM) is the left table.',
    'Unmatched columns in an outer join are filled with NULL, not removed.'
  ],
  subs: [
    {
      id: 'im2-1', title: 'JOIN and its Types', ref: { f: 'f2', p: '3-4' }, pri: ['definition', 'enumeration'],
      blocks: [
        { t: 'def', term: 'JOIN', def: 'Joins are clauses used to combine records from more than one table. Efficient and effective forms of join are between related primary and foreign key fields.', simple: 'Put rows from two tables side by side when their key values match.', aka: ['Join clause'] },
        { t: 'list', title: 'Join clauses covered in Week 12', items: ['Inner Join', 'Outer Join', 'Left Join', 'Right Join', 'Full Join'] },
        { t: 'venn', op: 'none', title: 'Two tables shown as overlapping sets: Table A and Table B (slide 4)', labels: ['Table A', 'Table B'] },
        { t: 'code', lang: 'sql', title: 'Example tables used in the lecture (slides 6–7)', code: "CREATE TABLE candidates(\n    id INT PRIMARY KEY IDENTITY,\n    fullname VARCHAR(100) NOT NULL\n);\n\nCREATE TABLE employees(\n    id INT PRIMARY KEY IDENTITY,\n    fullname VARCHAR(100) NOT NULL\n);\n\nINSERT INTO candidates(fullname)\nVALUES ('John Doe'), ('Lily Bush'), ('Peter Drucker'), ('Jane Doe');\n\nINSERT INTO employees(fullname)\nVALUES ('John Doe'), ('Jane Doe'), ('Michael Scott'), ('Jack Sparrow');", explain: [[2, 'IDENTITY auto-numbers the id (SQL Server syntax; MySQL uses AUTO_INCREMENT).'], [3, 'NOT NULL — a full name is required.']] },
        { t: 'sqltable', table: 'candidates', title: 'candidates' },
        { t: 'sqltable', table: 'employees', title: 'employees' }
      ]
    },
    {
      id: 'im2-2', title: 'INNER JOIN', ref: { f: 'f2', p: '5-8' }, pri: ['definition', 'exam', 'application'],
      blocks: [
        { t: 'def', term: 'INNER JOIN', def: 'Used to have intersection between two tables using matching field values, returning records when there is at least one match in both tables.', simple: 'Keep only the rows that have a partner in BOTH tables.', grp: 'jt' },
        { t: 'venn', op: 'intersection', title: 'INNER JOIN = overlap of A and B', labels: ['candidates', 'employees'] },
        { t: 'code', lang: 'sql', title: 'Syntax (slide 5)', code: 'SELECT *\nFROM table1\nINNER JOIN table2\nON table1.Pkey = table2.Fkey' },
        { t: 'code', lang: 'sql', title: 'Example (slide 8): rows of candidates that have the same fullname in employees', code: 'SELECT\n    c.id AS candidate_id,\n    c.fullname AS candidate_name,\n    e.id AS employee_id,\n    e.fullname AS employee_name\nFROM\n    hr.candidates c\n    INNER JOIN hr.employees e\n        ON e.fullname = c.fullname;', join: 'inner', explain: [[2, 'c is an alias for candidates; AS renames the output column.'], [8, 'INNER JOIN keeps only matching names.'], [9, 'ON gives the matching condition.']] }
      ]
    },
    {
      id: 'im2-3', title: 'OUTER JOIN: LEFT JOIN', ref: { f: 'f2', p: '9-11' }, pri: ['definition', 'exam', 'application'],
      blocks: [
        { t: 'def', term: 'OUTER JOIN', def: 'A join that does not require each record in the two joined tables to have a matching record. Subcategories: LEFT JOIN, RIGHT JOIN and FULL JOIN.', simple: 'Keeps unmatched rows too (filling missing columns with NULL).' },
        { t: 'def', term: 'LEFT JOIN', def: 'Returns all rows from the left table (or the first table), even if there are no matches in the right table.', simple: 'Everything from the first table + matches from the second.', grp: 'jt' },
        { t: 'venn', op: 'diffAB-full', title: 'LEFT JOIN = all of A (with matches from B)', labels: ['candidates', 'employees'] },
        { t: 'code', lang: 'sql', title: 'LEFT JOIN example (slide 10)', code: 'SELECT\n    c.id AS candidate_id,\n    c.fullname AS candidate_name,\n    e.id AS employee_id,\n    e.fullname AS employee_name\nFROM\n    hr.candidates c\n    LEFT JOIN hr.employees e\n        ON e.fullname = c.fullname;', join: 'left' },
        { t: 'code', lang: 'sql', title: 'Rows only in the left table (slide 11)', code: 'SELECT\n    c.id AS candidate_id,\n    c.fullname AS candidate_name,\n    e.id AS employee_id,\n    e.fullname AS employee_name\nFROM\n    hr.candidates c\n    LEFT JOIN hr.employees e\n        ON e.fullname = c.fullname\nWHERE\n    e.id IS NULL;', join: 'left-only', explain: [[11, 'Keeps only candidates that had no matching employee.']] }
      ]
    },
    {
      id: 'im2-4', title: 'OUTER JOIN: RIGHT JOIN', ref: { f: 'f2', p: '12-14' }, pri: ['definition', 'exam', 'application'],
      blocks: [
        { t: 'def', term: 'RIGHT JOIN', def: 'Returns all the rows from the right table (or the second table), even if there are no matches in the left table.', simple: 'Everything from the second table + matches from the first.', grp: 'jt' },
        { t: 'code', lang: 'sql', title: 'RIGHT JOIN example (slide 13)', code: 'SELECT\n    c.id AS candidate_id,\n    c.fullname AS candidate_name,\n    e.id AS employee_id,\n    e.fullname AS employee_name\nFROM\n    hr.candidates c\n    RIGHT JOIN hr.employees e\n        ON e.fullname = c.fullname;', join: 'right' },
        { t: 'code', lang: 'sql', title: 'Rows only in the right table (slide 14)', code: 'SELECT\n    c.id AS candidate_id,\n    c.fullname AS candidate_name,\n    e.id AS employee_id,\n    e.fullname AS employee_name\nFROM\n    hr.candidates c\n    RIGHT JOIN hr.employees e\n        ON e.fullname = c.fullname\nWHERE\n    c.id IS NULL;', join: 'right-only' }
      ]
    },
    {
      id: 'im2-5', title: 'OUTER JOIN: FULL JOIN', ref: { f: 'f2', p: '15-18' }, pri: ['definition', 'exam', 'application'],
      blocks: [
        { t: 'def', term: 'FULL JOIN', def: 'Both tables are secondary (or optional), such that if rows are being matched in table A and table B, then all rows from table A are displayed even if there is no matching row in table B, and vice versa.', simple: 'Everything from both tables, matched where possible.', aka: ['Full outer join'], grp: 'jt' },
        { t: 'venn', op: 'union', title: 'FULL JOIN = all of A and B', labels: ['candidates', 'employees'] },
        { t: 'code', lang: 'sql', title: 'FULL JOIN example (slide 16)', code: 'SELECT\n    c.id AS candidate_id,\n    c.fullname AS candidate_name,\n    e.id AS employee_id,\n    e.fullname AS employee_name\nFROM\n    hr.candidates c\n    FULL JOIN hr.employees e\n        ON e.fullname = c.fullname;', join: 'full' },
        { t: 'code', lang: 'sql', title: 'Unmatched rows from both tables (slide 17)', code: 'SELECT\n    c.id AS candidate_id,\n    c.fullname AS candidate_name,\n    e.id AS employee_id,\n    e.fullname AS employee_name\nFROM\n    hr.candidates c\n    FULL JOIN hr.employees e\n        ON e.fullname = c.fullname\nWHERE\n    c.id IS NULL OR\n    e.id IS NULL;', join: 'full-only' },
        { t: 'code', lang: 'sql', title: 'Simulation of FULL JOIN in XAMPP (slide 18)', code: 'SELECT\n    c.id AS candidate_id,\n    c.fullname AS candidate_name,\n    e.id AS employee_id,\n    e.fullname AS employee_name\nFROM candidates c\nLEFT JOIN employees e\n    ON e.fullname = c.fullname\nUNION\nSELECT\n    c.id AS candidate_id,\n    c.fullname AS candidate_name,\n    e.id AS employee_id,\n    e.fullname AS employee_name\nFROM candidates c\nRIGHT JOIN employees e\n    ON e.fullname = c.fullname;', join: 'full', explain: [[7, 'First half: LEFT JOIN keeps every candidate.'], [9, 'UNION combines both result sets and removes duplicate rows.'], [15, 'Second half: RIGHT JOIN keeps every employee.']] },
        { t: 'simple', x: 'MySQL (the database in XAMPP) does not support FULL JOIN directly, so the slide combines a LEFT JOIN and a RIGHT JOIN with UNION. Matched rows appear in both halves, but UNION removes the duplicate copy.' },
        { t: 'table', title: 'Join types compared (results on candidates / employees)', match: true, head: ['Join', 'Returns', 'Rows in example'], rows: [['INNER JOIN', 'only matching rows', '2'], ['LEFT JOIN', 'all left rows + matches', '4'], ['RIGHT JOIN', 'all right rows + matches', '4'], ['FULL JOIN', 'all rows of both tables', '6']] }
      ]
    }
  ]
});

SM.addLesson('im', {
  id: 'im3', n: 'Week 13', title: 'SQL Views',
  ref: { f: 'f3', p: '1-16' },
  obj: ['Define views.', 'Describe the CREATE VIEW keyword.', 'Enumerate and explain each benefit of views.', 'Discuss the ALTER VIEW and DROP VIEW keywords.'],
  summary: 'Views are SELECT statements that have been saved in the database. CREATE VIEW ViewName AS SELECT … creates one; it is then referenced like a table (SELECT * FROM ViewName). ALTER VIEW modifies a created view and DROP VIEW deletes it. Views reduce complexity, increase reusability, properly format data, create calculated columns, rename column names, create subsets of data and enforce security restrictions.',
  quick: [
    'View = a SELECT statement that has been saved in the database.',
    'Keywords: CREATE VIEW, ALTER VIEW, DROP VIEW.',
    'CREATE VIEW ViewName AS SELECT statement',
    'Referencing a view: SELECT * FROM ViewName',
    'ALTER VIEW ViewName AS SELECT statement — modifies a created view.',
    'DROP VIEW ViewName — deletes a view that was previously created.',
    'Benefits: reduce complexity, increase reusability, properly format data, create calculated columns, rename column names, create subset of data, enforce security restrictions.'
  ],
  misc: [
    'A view stores the QUERY, not a separate copy of the data.',
    'ALTER VIEW changes an existing view; it does not create a second view.'
  ],
  subs: [
    {
      id: 'im3-1', title: 'Views and CREATE VIEW', ref: { f: 'f3', p: '3-8' }, pri: ['definition', 'process', 'exam'],
      blocks: [
        { t: 'def', term: 'View', def: 'Views are SELECT statements that have been saved in the database.', simple: 'A saved query you can use like a virtual table.', aka: ['Views', 'SQL View'] },
        { t: 'list', title: 'Keywords related to Views', items: ['CREATE VIEW', 'ALTER VIEW', 'DROP VIEW'] },
        { t: 'def', term: 'CREATE VIEW', def: 'A keyword that enables users to create new views. Syntax: CREATE VIEW ViewName AS SELECT statement', simple: 'Saves a SELECT under a name.', grp: 'vk' },
        { t: 'sqltable', table: 'tblEmployee', title: 'tblEmployee (slide 5)' },
        { t: 'sqltable', table: 'tblLogRecords', title: 'tblLogRecords (slide 5)' },
        { t: 'sqltable', table: 'tblTimeRecords', title: 'tblTimeRecords (slide 5)' },
        { t: 'src', x: 'On slide 5 the second EmployeeID in tblLogRecords is overlaid with "01-056", and tblEmployee lists Dane Sevilla as 01-055. The output on slide 8 shows Dane Sevilla with log date 11-10-11, so the reviewer treats Dane Sevilla\'s ID as 01-056 to stay consistent with the slide output.' },
        { t: 'code', lang: 'sql', title: 'STATEMENT A — a plain SELECT (slide 6)', code: "SELECT tblEmployee.EmpName AS 'Name',\n  tblLogRecords.LogDate AS 'Date',\n  tblTimeRecords.TIn AS 'Time In',\n  tblTimeRecords.TOut AS 'Time Out'\nFROM tblEmployee LEFT JOIN tblLogRecords\n  ON tblEmployee.EmployeeID = tblLogRecords.EmployeeID\nLEFT JOIN tblTimeRecords\n  ON tblLogRecords.LogID = tblTimeRecords.LogID" },
        { t: 'code', lang: 'sql', title: 'STATEMENT B — the same SELECT saved as a view (slide 7)', code: "CREATE VIEW EmployeeTimeSheetView AS\nSELECT\n  tblEmployee.EmpName AS 'Name',\n  tblLogRecords.LogDate AS 'Date',\n  tblTimeRecords.TIn AS 'Time In',\n  tblTimeRecords.TOut AS 'Time Out'\nFROM tblEmployee\nLEFT JOIN tblLogRecords\n  ON tblEmployee.EmployeeID = tblLogRecords.EmployeeID\nLEFT JOIN tblTimeRecords\n  ON tblLogRecords.LogID = tblTimeRecords.LogID", explain: [[1, 'CREATE VIEW … AS saves the following SELECT under the name EmployeeTimeSheetView.'], [3, 'AS \'Name\' renames the column in the output (views can rename columns).'], [8, 'LEFT JOIN keeps employees with no log records (Mylene Antonio → NULL).']] },
        { t: 'table', title: 'OUTPUT — EmployeeTimeSheetView (slide 8)', head: ['Name', 'Date', 'Time In', 'Time Out'], rows: [['Jerry Mendoza', '11-09-11', '09:00', '18:03'], ['Jerry Mendoza', '11-11-11', '09:02', '18:34'], ['Mylene Antonio', 'Null', 'Null', 'Null'], ['Dane Sevilla', '11-10-11', '07:30', '16:55']] }
      ]
    },
    {
      id: 'im3-2', title: 'Referencing Views and Benefits of Views', ref: { f: 'f3', p: '9-10' }, pri: ['enumeration', 'exam'],
      blocks: [
        { t: 'code', lang: 'sql', title: 'Referencing a view (slide 9)', code: 'SELECT * FROM EmployeeTimeSheetView' },
        { t: 'simple', x: 'After creating a view, you use it in a FROM clause exactly like a table. The long multi-table join is hidden behind one short name.' },
        { t: 'list', title: 'Benefits of Views — views can:', items: ['Reduce complexity', 'Increase reusability', 'Properly format data', 'Create calculated columns', 'Be used to rename column names', 'Create subset of data', 'Be used to enforce security restrictions'] },
        { t: 'table', title: 'Benefits explained (simplified explanations)', head: ['Benefit', 'What it means'], rows: [
          ['Reduce complexity', 'Users query one simple view instead of writing long joins.'],
          ['Increase reusability', 'The saved SELECT can be reused by many queries and users.'],
          ['Properly format data', 'The view can present data in a consistent, readable format.'],
          ['Create calculated columns', 'The view can include computed values (e.g. totals).'],
          ['Rename column names', 'AS aliases give friendlier names such as \'Time In\'.'],
          ['Create subset of data', 'The view can expose only certain rows/columns.'],
          ['Enforce security restrictions', 'Users can be given the view instead of the full tables, hiding sensitive columns.']
        ] }
      ]
    },
    {
      id: 'im3-3', title: 'ALTER VIEW and DROP VIEW', ref: { f: 'f3', p: '11-15' }, pri: ['process', 'exam'],
      blocks: [
        { t: 'def', term: 'ALTER VIEW', def: 'The keyword used to modify a created view. Syntax: ALTER VIEW ViewName AS SELECT statement', simple: 'Replace the saved SELECT of an existing view.', grp: 'vk' },
        { t: 'sqltable', table: 'tblStudentInfo', title: 'Table 8.1 tblStudentInfo (slide 12)' },
        { t: 'code', lang: 'sql', title: 'Creating a view (slide 13)', code: "CREATE VIEW StudentsView AS\nSELECT FName AS 'First Name',\n       LName AS 'Last Name'\nFROM tblStudentInfo", out: 'First Name | Last Name\nJane | Aquino\nMark | Perez\nLeo | Pacquiao' },
        { t: 'code', lang: 'sql', title: 'Altering the view (slide 14)', code: "ALTER VIEW StudentsView AS\nSELECT\n  FName AS 'First Name',\n  MName AS 'Middle Name',\n  LName AS 'Last Name'\nFROM tblStudentInfo", out: 'First Name | Middle Name | Last Name\nJane | Santos | Aquino\nMark | Guzman | Perez\nLeo | Marquez | Pacquiao', explain: [[4, 'The altered view adds the Middle Name column.']] },
        { t: 'src', x: 'On slides 13–14 the column list is written without commas (… AS \'First Name\' LName AS …). SQL requires a comma between selected columns; the corrected code is shown above.' },
        { t: 'def', term: 'DROP VIEW', def: 'Used to delete a view that was previously created. Syntax: DROP VIEW ViewName. Example: DROP VIEW StudentsView', simple: 'Deletes the saved view (the base tables stay).', grp: 'vk' },
        { t: 'table', title: 'View keywords', match: true, head: ['Keyword', 'Purpose'], rows: [['CREATE VIEW', 'create a new view'], ['ALTER VIEW', 'modify a created view'], ['DROP VIEW', 'delete a previously created view']] }
      ]
    }
  ]
});

SM.addLesson('im', {
  id: 'im4', n: 'Weeks 14 – 15', title: 'Subqueries',
  ref: { f: 'f4', p: '1-14' },
  obj: ['Define subqueries.', 'Identify the usage of subqueries.', 'Differentiate uncorrelated from correlated subqueries.'],
  summary: 'A subquery is a query contained within another query — a SELECT statement inserted in another SELECT. It can be placed in any clause: in the tablelist it specifies a data source, in a condition it specifies criteria, and in the columnlist it specifies a single calculated column. An uncorrelated subquery is independent of the outer query; a correlated subquery refers to the outer query. Many subqueries can also be written with joins (and GROUP BY / HAVING).',
  quick: [
    'Subquery = a query contained within other queries; a SELECT inserted in another SELECT; can be inserted into any clause.',
    'General SELECT: SELECT columnlist FROM tablelist WHERE condition.',
    'Subquery in the tablelist → specifies a data source.',
    'Subquery in a condition → specifies a criteria.',
    'Subquery in the columnlist → specifies a single calculated column.',
    'Uncorrelated subquery: unrelated to and completely independent of the outer query.',
    'Correlated subquery: specifically related to (references) the outer query.',
    'Example data: tblStudents (Anne Smith, John Navarro, Billy Crawford) and tblFees (5 payments).'
  ],
  misc: [
    'A correlated subquery cannot run by itself because it refers to a column of the outer query (e.g. tblStudents.StudentNo).',
    'A subquery in the column list must return a single value per row.',
    'SUM over no matching rows gives NULL, not 0 (Anne Smith and Billy Crawford in Example #1).'
  ],
  subs: [
    {
      id: 'im4-1', title: 'Subquery: Definition and Three Ways of Specifying', ref: { f: 'f4', p: '3-5' }, pri: ['definition', 'enumeration', 'exam'],
      blocks: [
        { t: 'def', term: 'Subquery', def: 'A query that is contained within other queries; it can be inserted into any clause in the SELECT statement; it is a SELECT statement that is inserted in another SELECT statement.', simple: 'A query inside another query.', aka: ['Subqueries', 'Nested query'] },
        { t: 'code', lang: 'sql', title: 'General SELECT statement', code: 'SELECT columnlist\nFROM tablelist\nWHERE condition' },
        { t: 'list', title: 'Three main ways of specifying subqueries', items: ['A subquery that is a part of a tablelist specifies a data source', 'A subquery that is a part of a condition specifies a criteria', 'A subquery that is a part of a columnlist specifies a single calculated column'] },
        { t: 'table', title: 'Where the subquery goes', match: true, head: ['Subquery is part of the…', 'It specifies…'], rows: [['tablelist (FROM)', 'a data source'], ['condition (WHERE)', 'a criteria'], ['columnlist (SELECT)', 'a single calculated column']] },
        { t: 'sqltable', table: 'tblStudents', title: 'Table 10.1 tblStudents (slide 5)' },
        { t: 'sqltable', table: 'tblFees', title: 'Table 10.2 tblFees (slide 5)' }
      ]
    },
    {
      id: 'im4-2', title: 'Subquery Examples', ref: { f: 'f4', p: '6-8' }, pri: ['application', 'exam'],
      blocks: [
        { t: 'code', lang: 'sql', title: 'Example #1 — subquery in the column list (slide 6)', code: "SELECT StudentName,\n  (SELECT SUM(AmtPd)\n   FROM tblFees\n   WHERE StudentNo = tblStudents.StudentNo\n   AND PaymentMode = 'Installment')\n  AS 'Total Amount Paid by Installment'\nFROM tblStudents", out: 'StudentName | Total Amount Paid by Installment\nAnna Smith | NULL\nJohn Navarro | 9500.00\nBilly Crawford | NULL', explain: [[2, 'For each student, the inner SELECT sums that student\'s installment payments.'], [4, 'tblStudents.StudentNo refers to the outer row → this subquery is correlated.'], [6, 'The result appears as one calculated column.']] },
        { t: 'steps', title: 'How John Navarro\'s 9500.00 is computed', items: ['John Navarro is StudentNo 002.', 'tblFees rows for 002 with PaymentMode = Installment: 3000.00, 5000.00, 1500.00.', 'SUM = 3000 + 5000 + 1500 = 9500.00.', 'Anne Smith (001) and Billy Crawford (003) paid only in Cash, so SUM over no rows = NULL.'] },
        { t: 'code', lang: 'sql', title: 'Example #2, Statement A — subquery in the condition (slide 7)', code: "SELECT StudentName\nFROM tblStudents\nWHERE StudentNo IN\n  (SELECT StudentNo FROM tblFees\n   WHERE PaymentMode = 'Installment')", out: 'StudentName\nJohn Navarro', explain: [[4, 'Uncorrelated: the inner query runs on its own and returns {002, 002, 002}.']] },
        { t: 'code', lang: 'sql', title: 'Statement B — same result without a subquery (slide 8)', code: "SELECT StudentName\nFROM tblStudents, tblFees\nWHERE\n  tblStudents.StudentNo = tblFees.StudentNo\n  AND tblFees.PaymentMode = 'Installment'\nGROUP BY tblStudents.StudentName,\n  tblStudents.StudentNo" },
        { t: 'code', lang: 'sql', title: 'Statement C — same result with INNER JOIN (slide 8)', code: "SELECT StudentName\nFROM tblStudents\nINNER JOIN tblFees\n  ON tblStudents.StudentNo = tblFees.StudentNo\nWHERE PaymentMode = 'Installment'\nGROUP BY tblStudents.StudentName,\n  tblStudents.StudentNo", explain: [[6, 'GROUP BY prevents John Navarro from appearing three times (once per installment).']] },
        { t: 'src', x: 'Slide 6 output prints "Anna Smith" while the table and slide 12 print "Anne Smith"; they are the same student (001).' }
      ]
    },
    {
      id: 'im4-3', title: 'Correlated vs Uncorrelated Subqueries', ref: { f: 'f4', p: '9-13' }, pri: ['definition', 'comparison', 'exam'],
      blocks: [
        { t: 'def', term: 'Uncorrelated subquery', def: 'Refers to a subquery that is unrelated and completely independent of the outer query.', simple: 'The inner query could run alone.', grp: 'corr' },
        { t: 'def', term: 'Correlated subquery', def: 'Refers to a subquery that is specifically related to the outer query.', simple: 'The inner query uses a value from the current outer row, so it runs once per outer row.', grp: 'corr' },
        { t: 'table', title: 'Comparison', head: ['', 'Uncorrelated', 'Correlated'], rows: [['Relation to outer query', 'Unrelated, completely independent', 'Specifically related to the outer query'], ['Can run alone?', 'Yes', 'No — it references an outer column'], ['Lecture example', 'WHERE StudentNo IN (SELECT StudentNo FROM tblFees WHERE PaymentMode = \'Installment\')', 'WHERE (SELECT SUM(AmtPd) FROM tblFees WHERE tblStudents.StudentNo = tblFees.StudentNo) < 10000']] },
        { t: 'code', lang: 'sql', title: 'Correlated Example #1, Statement A (slide 10)', code: 'SELECT StudentName FROM tblStudents\nWHERE (SELECT SUM(AmtPd)\n       FROM tblFees\n       WHERE tblStudents.StudentNo = tblFees.StudentNo)\n      < 10000', out: 'StudentName\nJohn Navarro' },
        { t: 'steps', title: 'Why only John Navarro?', items: ['Anne Smith (001): total paid = 16000.00 → not < 10000.', 'John Navarro (002): 3000 + 5000 + 1500 = 9500.00 → < 10000 ✔', 'Billy Crawford (003): total paid = 10500.00 → not < 10000.'] },
        { t: 'code', lang: 'sql', title: 'Statement B — same result with LEFT JOIN, GROUP BY and HAVING (slide 11)', code: 'SELECT StudentName FROM tblStudents\nLEFT JOIN tblFees\n  ON tblStudents.StudentNo = tblFees.StudentNo\nGROUP BY\n  tblStudents.StudentNo, StudentName\nHAVING SUM(AmtPd) < 10000', explain: [[6, 'HAVING filters groups after SUM is computed (WHERE cannot use SUM).']] },
        { t: 'code', lang: 'sql', title: 'Correlated Example #2, Statement A (slide 12)', code: "SELECT StudentName,\n  (SELECT COUNT(StudentNo)\n   FROM tblFees\n   WHERE tblStudents.StudentNo = tblFees.StudentNo)\n  AS 'Number of Payment Transactions'\nFROM tblStudents\nORDER BY tblStudents.StudentNo", out: 'StudentName | Number of Payment Transactions\nAnne Smith | 1\nJohn Navarro | 3\nBilly Crawford | 1' },
        { t: 'code', lang: 'sql', title: 'Statement B — same result with LEFT JOIN and GROUP BY (slide 13)', code: "SELECT StudentName,\n  COUNT(StudentNo) AS 'Number of Payment Transactions'\nFROM tblStudents\nLEFT JOIN tblFees\n  ON tblStudents.StudentNo = tblFees.StudentNo\nGROUP BY\n  tblStudents.StudentNo, StudentName\nORDER BY tblStudents.StudentNo" }
      ]
    }
  ]
});
