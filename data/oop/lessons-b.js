/* PF101 - Object Oriented Programming — Part B: Weeks 7 – 15 */
SM.addLesson('oop', {
  id: 'oop6', n: 'Week 7', title: 'Arrays and Functions',
  ref: { f: 'w7', p: '1-23' },
  obj: ['Define syntax of array.', 'Define two types of array.', 'Discuss array initialization.'],
  summary: 'An array stores multiple values of the same type under one name; each value is an element accessed by a subscript (index) that starts at 0. Dim ArrayName(UpperSubscript) As DataType declares an array with UpperSubscript + 1 elements. Elements are initialized like simple variables (0 for numbers, Nothing for strings). Arrays can be implicitly sized with an initializer list. Two-dimensional arrays use (UpperRow, UpperColumn); VB allows up to 32 dimensions. Functions return a value (As DataType, Return); procedures and functions can accept arrays as arguments and return arrays.',
  quick: [
    'Array = group of variables with one name storing multiple values of the same type; values are elements; accessed through a subscript.',
    'Dim ArrayName(UpperSubscript) As DataType — UpperSubscript is the highest subscript (positive Integer, named constant or Integer variable).',
    'Dim intHours(6) As Integer → 7 elements (0–6), initialized to 0.',
    'Defaults: Integer/Decimal elements → 0; String elements → Nothing.',
    'Implicit sizing: Dim intNumbers() As Integer = {2, 4, 6, 8, 10, 12} → upper subscript 5, 6 elements.',
    'Element N is numbered N − 1 (element 4 → AmountDecimal(3)).',
    'Arrays are based on the System.Array object; also called tables.',
    'Two-dimensional: Dim dblScores(2, 3) As Double → 3 rows × 4 columns; first subscript rows, second columns.',
    'Up to 32 dimensions; e.g. Dim intPages(2, 2, 3) As Decimal.',
    'Function syntax: [AccessSpecifier] Function Name([ParameterList]) As DataType … Return … End Function.',
    'Pass an array by passing its name; loop to Length − 1.'
  ],
  misc: [
    'Dim arr(6) creates SEVEN elements, not six — the number is the highest subscript.',
    'Subscripts start at 0, so the 4th element is index 3.',
    'Looping For i = 0 To n when the upper subscript is less than n causes an index out of range error.',
    'String array elements start as Nothing, not "".'
  ],
  subs: [
    {
      id: 'oop6-1', title: 'Array Characteristics and Declaring Arrays', ref: { f: 'w7', p: '3-9' }, pri: ['definition', 'formula', 'exam'],
      blocks: [
        { t: 'def', term: 'Array', def: 'Like a group of variables that allows you to store sets of similar data. An array stores multiple values of the same type, like a group of variables with a single name.', simple: 'One name, many values of the same type.' },
        { t: 'list', title: 'Array programming techniques covered', items: ['Summing and averaging all the elements in an array', 'Summing all the columns in a two-dimensional array', 'Searching an array for a specific value', 'Using parallel arrays'], enumQ: false },
        { t: 'def', term: 'Element', def: 'The term used to refer to an individual part of an array. All variables within an array are called elements and must be of the same data type.', simple: 'One value inside the array.', grp: 'arr' },
        { t: 'def', term: 'Subscript', def: 'The number referring to an array element, placed inside parentheses; also called an index. Elements are numbered beginning with zero.', simple: 'The position number of an element (starting at 0).', aka: ['Index'], grp: 'arr' },
        { t: 'ex', title: 'Days of the week', x: 'The days of the week might be a set of 7 string variables with a maximum length of 9 characters — stored as one array.' },
        { t: 'formula', f: 'Dim ArrayName (UpperSubscript) As DataType', x: 'ArrayName = name of the array; UpperSubscript = value of the array\'s highest subscript (must be a positive Integer, a positive Integer named constant, or an Integer variable containing a positive number); DataType = a Visual Basic data type.' },
        { t: 'code', lang: 'vb', title: 'Array declaration example (slide 6)', code: 'Dim intHours(6) As Integer', explain: [[1, 'Declares intHours as an array of Integers; (6) is the highest subscript, so it has seven elements with subscripts 0 through 6, all initialized to 0.']] },
        { t: 'formula', f: 'Number of elements = UpperSubscript + 1', x: 'Because subscripts start at 0 (derived from the slide-6 example).' },
        { t: 'list', title: 'Default initialization', items: ['All elements of an Integer array are initialized to zero', 'Each array element is initialized exactly the same as a simple variable of that data type', 'Decimal elements are initialized to zero (0.0)', 'String elements are initialized to the special value Nothing'] },
        { t: 'code', lang: 'vb', title: 'Implicit array sizing and initialization (slide 8)', code: 'Dim intNumbers() As Integer = { 2, 4, 6, 8, 10, 12 }', explain: [[1, 'Upper subscript is left blank; the number of elements is implied from the initialization list → upper subscript 5, a 6-element array.']] },
        { t: 'code', lang: 'vb', title: 'Named constant as the highest subscript (slide 9)', code: 'Const intMAX_SUBSCRIPT As Integer = 100\nDim intArray(intMAX_SUBSCRIPT) As Integer', explain: [[1, 'If the highest subscript changes, it is changed in one place.']] }
      ]
    },
    {
      id: 'oop6-2', title: 'One-Dimensional Arrays', ref: { f: 'w7', p: '10-11' }, pri: ['definition', 'application'],
      blocks: [
        { t: 'list', title: 'One-dimension array facts', items: ['An array is a list of values — all values are referenced by using the same name.', 'An array is like a ListBox without the box: the list of values is stored in memory.', 'Arrays are also called tables.', 'Arrays are based on the System.Array object — a type of collection object.', 'Arrays can store almost any type of data such as integer, string, decimal, etc.'], enumQ: false },
        { t: 'formula', f: 'ArrayName(ElementNumber)', x: 'General format for an array reference.' },
        { t: 'ex', title: 'Referencing element 4 (slide 11)', x: 'Element 4 of the array named AmountDecimal — remember that arrays start with 0 so the 4th element is numbered 3: AmountDecimal(3)' },
        { t: 'code', lang: 'vb', title: 'Processing a one-dimensional array (supplementary example)', code: 'Dim intNumbers() As Integer = {2, 4, 6, 8, 10, 12}\nDim intTotal As Integer = 0\nFor intCount As Integer = 0 To intNumbers.Length - 1\n    intTotal += intNumbers(intCount)\nNext\n\' intTotal = 42', out: '42', explain: [[3, 'Length is 6, so the loop goes 0 to 5.'], [4, 'Accumulates each element (summing technique).']] }
      ]
    },
    {
      id: 'oop6-3', title: 'Two-Dimensional and Multi-Dimensional Arrays', ref: { f: 'w7', p: '12-17' }, pri: ['formula', 'application', 'exam'],
      blocks: [
        { t: 'def', term: 'One-dimensional array', def: 'An array with one subscript; useful for storing and working with a single set of data.', simple: 'A single list.', grp: 'dim' },
        { t: 'def', term: 'Two-dimensional array', def: 'Like an array of arrays; used to hold multiple sets of values. Think of it as having rows and columns of elements.', simple: 'A grid/table of values.', grp: 'dim' },
        { t: 'formula', f: 'Dim ArrayName (UpperRow, UpperColumn) As DataType', x: 'First upper subscript is for the rows; second upper subscript for the columns. Both must be positive integers.' },
        { t: 'code', lang: 'vb', title: 'Declaration with three rows and four columns (slides 13–14)', code: 'Dim dblScores(2, 3) As Double\n\n\' Using named constants for the upper subscripts\nConst intMAX_ROW As Integer = 2\nConst intMAX_COL As Integer = 3\nDim dblScores(intMAX_ROW, intMAX_COL) As Double', explain: [[1, 'Rows 0–2 (3 rows) and columns 0–3 (4 columns) = 12 elements.']] },
        { t: 'code', lang: 'vb', title: 'Processing data in a two-dimensional array (slide 15)', code: '\' Store a number in a single element\ndblScores(2, 1) = 95\n\n\' Prompt the user for input, once for each element\nFor intRow = 0 To intMAX_ROW\n    For intCol = 0 To intMAX_COL\n        dblScores(intRow, intCol) = CDbl(InputBox("Enter a score."))\n    Next\nNext\n\n\' Display all elements in the array\nFor intRow = 0 To intMAX_ROW\n    For intCol = 0 To intMAX_COL\n        lstOutput.Items.Add(dblScores(intRow, intCol).ToString())\n    Next\nNext', explain: [[2, 'Row 2, column 1.'], [5, 'Outer loop over rows, inner loop over columns.'], [7, 'InputBox asks for each score; CDbl converts the text to Double.']] },
        { t: 'grid', rows: 3, cols: 4, title: 'dblScores(2, 3): rows 0–2 × columns 0–3 (slide 13 figure)' },
        { t: 'formula', f: 'Elements = (UpperRow + 1) × (UpperColumn + 1)', x: 'For dblScores(2, 3): 3 × 4 = 12 (derived).' },
        { t: 'p', x: 'Three-Dimensional Arrays and Beyond: you can create arrays with up to 32 dimensions, e.g. Dim intPages(2, 2, 3) As Decimal. Arrays with more than three dimensions are difficult to visualize but useful in some applications.' },
        { t: 'ex', title: 'Four-dimensional array example (slide 17)', x: 'A factory warehouse where cases of widgets are stacked on pallets: an array of four dimensions can store a part number for each widget. The four subscripts can store pallet number, case number, row number and column number. A five-dimensional array could be used for multiple warehouses.' }
      ]
    },
    {
      id: 'oop6-4', title: 'Functions and Arrays with Procedures', ref: { f: 'w7', p: '18-22' }, pri: ['process', 'application'],
      blocks: [
        { t: 'def', term: 'Function', def: 'A procedure declared with the keyword Function that returns a value. Syntax: [AccessSpecifier] Function FunctionName ([ParameterList]) As DataType … End Function. As DataType states the data type of the value to be returned, and the return value is specified in a Return expression.', simple: 'A procedure that gives back a value.' },
        { t: 'code', lang: 'vb', title: 'The Sum function (slide 19)', code: 'dblTotal = Sum(dblValue1, dblValue2)\n\nFunction Sum(ByVal dblNum1 As Double, ByVal dblNum2 As Double) As Double\n    Return dblNum1 + dblNum2\nEnd Function', explain: [[1, 'Passes dblValue1 and dblValue2 as arguments; the returned value is assigned to dblTotal.'], [3, 'Argument data types must agree with the parameter list; As Double is the return type.'], [4, 'Return gives back the sum.']] },
        { t: 'code', lang: 'vb', title: 'Returning nonnumeric values (slide 20)', code: 'strCustomer = FullName("John", "Martin")\n\nFunction FullName(ByVal strFirst As String, ByVal strLast As String) As String\n    \' Local variable to hold the full name\n    Dim strName As String\n    \' Append the last name to the first name\n    strName = strFirst & " " & strLast\n    \' Return the full name.\n    Return strName\nEnd Function', out: 'strCustomer = "John Martin"', explain: [[7, '& concatenates strings.']] },
        { t: 'code', lang: 'vb', title: 'Passing arrays as arguments (slide 21)', code: '\' The DisplaySum procedure displays the sum of the elements in the argument array.\nSub DisplaySum(ByVal intArray() As Integer)\n    Dim intTotal As Integer = 0   \' Accumulator\n    Dim intCount As Integer       \' Loop counter\n    For intCount = 0 To (intArray.Length - 1)\n        intTotal += intArray(intCount)\n    Next\n    MessageBox.Show("The total is " & intTotal.ToString())\nEnd Sub\n\nDim intNumbers() As Integer = { 2, 4, 7, 9, 8, 12, 10 }\nDisplaySum(intNumbers)', out: 'The total is 52', explain: [[2, 'intArray() As Integer — the parameter is an array.'], [5, 'Loops from 0 to Length − 1.'], [12, 'Pass the name of the array as the argument.']] },
        { t: 'code', lang: 'vb', title: 'Returning an array from a function (slide 22)', code: '\' Get three names from the user and return them as an array of strings.\nFunction GetNames() As String()\n    Const intMAX_SUBSCRIPT As Integer = 2\n    Dim strNames(intMAX_SUBSCRIPT) As String\n    Dim intCount As Integer\n    For intCount = 0 To 3\n        strNames(intCount) = InputBox("Enter name " & (intCount.ToString()))\n    Next\n    Return strNames\nEnd Function\n\nDim strCustomers() As String\nstrCustomers = GetNames()', explain: [[2, 'As String() — the function returns a String array.'], [4, 'Upper subscript 2 → 3 elements (0, 1, 2).'], [6, 'BUG on the slide: 0 To 3 asks for 4 names; strNames(3) does not exist → IndexOutOfRangeException. Use 0 To intMAX_SUBSCRIPT.']] },
        { t: 'warn', x: 'Debugging point: in GetNames the loop For intCount = 0 To 3 goes past the highest subscript (2). The fix is For intCount = 0 To intMAX_SUBSCRIPT.' }
      ]
    }
  ]
});

SM.addLesson('oop', {
  id: 'oop7', n: 'Week 8', title: 'Working with Controls and Properties (Dialog Boxes)',
  ref: { f: 'w8', p: '1-40' },
  obj: ['Enumerate the different controls in VB.Net.', 'Explain how to use different Dialog Controls.', 'Demonstrate manipulation, formatting, methods, advanced editing, cutting, copying and pasting features in VB.Net.', 'Describe the uses of Tree View and List View controls.'],
  summary: 'Windows Forms provide built-in dialog boxes (ColorDialog, FontDialog, OpenFileDialog, SaveFileDialog, PrintDialog, PageSetupDialog) that reduce developer time. All inherit from the CommonDialog class and override RunDialog(), which is invoked when ShowDialog() is called. ShowDialog returns a DialogResult (Abort, Cancel, Ignore, No, None, OK, Retry, Yes). Dialog controls appear in the component tray. Each dialog has its own properties, methods and events (e.g., ColorDialog.Color, FontDialog.ShowColor, OpenFileDialog.Multiselect, SaveFileDialog.OverwritePrompt).',
  quick: [
    'Built-in dialog boxes: open/save files, print, colors, fonts, page setup — reduce developer time and workload.',
    'All dialog classes inherit from CommonDialog and override RunDialog().',
    'RunDialog() is automatically invoked when ShowDialog() is called; ShowDialog displays the dialog at run time and returns a DialogResult.',
    'DialogResult values: Abort, Cancel, Ignore, No, None, OK, Retry, Yes.',
    'Dialog controls appear in the Component tray at the bottom of the Windows Forms Designer, not on the form.',
    'ColorDialog → Color property (returns a Color object); AllowFullOpen, AnyColor, FullOpen, SolidColorOnly…; event HelpRequest.',
    'FontDialog → Font and Color; ShowColor must be True to show the color box; event Apply.',
    'OpenFileDialog & SaveFileDialog inherit from the abstract class FileDialog.',
    'OpenFileDialog.OpenFile opens read-only; SaveFileDialog.OpenFile opens read/write.',
    'Multiselect, FileName/FileNames, Filter, FilterIndex, InitialDirectory, Title, OverwritePrompt (Save), CreatePrompt (Save), ShowReadOnly/ReadOnlyChecked (Open).'
  ],
  misc: [
    'DialogResult.None returns nothing and the dialog box continues running.',
    'FontDialog does not show the Color combo box by default — set ShowColor = True.',
    'OpenFileDialog opens files with READ-ONLY permission; SaveFileDialog.OpenFile opens with read/write permission.',
    'Tree View and List View are named in the objectives but are not covered in the slides.'
  ],
  subs: [
    {
      id: 'oop7-1', title: 'Dialog Boxes, CommonDialog and DialogResult', ref: { f: 'w8', p: '3-9' }, pri: ['definition', 'memorize', 'exam'],
      blocks: [
        { t: 'p', x: 'There are many built-in dialog boxes to be used in Windows forms for various tasks like opening and saving files, printing a page, providing choices for colors, fonts, page setup, etc. These built-in dialog boxes reduce the developer\'s time and workload.' },
        { t: 'def', term: 'CommonDialog', def: 'The base class from which all dialog box control classes inherit; they override its RunDialog() function to create the specific dialog box.', simple: 'The parent class of all standard dialog boxes.' },
        { t: 'def', term: 'RunDialog()', def: 'The function automatically invoked when a user of a dialog box calls its ShowDialog() function; when overridden in a derived class, it specifies a common dialog box.', simple: 'The internal method that actually runs the dialog.', grp: 'dlgm' },
        { t: 'def', term: 'ShowDialog()', def: 'The method used to display all the dialog box controls at run-time. It returns a value of the type of DialogResult enumeration; runs a common dialog box with a default owner.', simple: 'Shows the dialog and tells you which button was clicked.', grp: 'dlgm' },
        { t: 'table', title: 'DialogResult enumeration values (slides 4–5)', match: true, head: ['Value', 'Returned when'], rows: [['Abort', 'user clicks an Abort button'], ['Cancel', 'user clicks a Cancel button'], ['Ignore', 'user clicks an Ignore button'], ['No', 'user clicks a No button'], ['None', 'returns nothing and the dialog box continues running'], ['OK', 'user clicks an OK button'], ['Retry', 'user clicks a Retry button'], ['Yes', 'user clicks a Yes button']] },
        { t: 'diagram', kind: 'tree', title: 'Common dialog class inheritance (slide 6)', root: 'CommonDialog', children: [['ColorDialog'], ['FontDialog'], ['FileDialog', ['OpenFileDialog', 'SaveFileDialog']], ['PrintDialog'], ['PageSetupDialog']] },
        { t: 'list', title: 'Using dialog controls', items: ['All these classes have corresponding controls that can be added from the Toolbox during design time.', 'You can include their functionality either by instantiating the class programmatically or by using the controls.', 'When you double-click a dialog control in the toolbox or drag it onto the form, it appears in the Component tray at the bottom of the Windows Forms Designer — it does not directly show up on the form.'], enumQ: false },
        { t: 'table', title: 'Commonly used dialog box controls (slides 8–9)', match: true, head: ['Control', 'Description'], rows: [['ColorDialog', 'Displays available colors along with controls that enable the user to define custom colors'], ['FontDialog', 'Prompts the user to choose a font installed on the local computer and select the font, font size, and color'], ['OpenFileDialog', 'Prompts the user to open a file and allows the user to select a file to open'], ['SaveFileDialog', 'Prompts the user to select a location for saving a file and specify the file name'], ['PrintDialog', 'Lets the user print documents by selecting a printer and choosing which sections to print']] },
        { t: 'code', lang: 'vb', title: 'Typical use of a dialog (supplementary example)', code: 'If ColorDialog1.ShowDialog() = DialogResult.OK Then\n    Me.BackColor = ColorDialog1.Color\nEnd If', explain: [[1, 'ShowDialog displays the dialog and returns a DialogResult.'], [2, 'The Color property holds the color the user selected.']] }
      ]
    },
    {
      id: 'oop7-2', title: 'ColorDialog Control', ref: { f: 'w8', p: '10-16' }, pri: ['memorize'],
      blocks: [
        { t: 'def', term: 'ColorDialog', def: 'A control class representing a common dialog box that displays available colors along with controls that enable the user to define custom colors. It lets the user select a color. Its main property is Color, which returns a Color object.', simple: 'The standard color-picker window.', grp: 'dlg' },
        { t: 'table', title: 'Properties of the ColorDialog control', match: true, head: ['Property', 'Description'], rows: [['AllowFullOpen', 'Whether the user can use the dialog box to define custom colors'], ['AnyColor', 'Whether the dialog box displays all available colors in the set of basic colors'], ['CanRaiseEvents', 'Whether the component can raise an event'], ['Color', 'The color selected by the user'], ['CustomColors', 'The set of custom colors shown in the dialog box'], ['FullOpen', 'Whether the controls used to create custom colors are visible when the dialog box is opened'], ['ShowHelp', 'Whether a Help button appears in the color dialog box'], ['SolidColorOnly', 'Whether the dialog box will restrict users to selecting solid colors only']] },
        { t: 'table', title: 'Methods of the ColorDialog control', head: ['Method', 'Description'], rows: [['Reset', 'Resets all options to their default values, the last selected color to black, and the custom colors to their default values'], ['RunDialog', 'When overridden in a derived class, specifies a common dialog box'], ['ShowDialog', 'Runs a common dialog box with a default owner']] },
        { t: 'table', title: 'Events of the ColorDialog control', head: ['Event', 'Description'], rows: [['HelpRequest', 'Occurs when the user clicks the Help button on a common dialog box']] }
      ]
    },
    {
      id: 'oop7-3', title: 'FontDialog Control', ref: { f: 'w8', p: '17-23' }, pri: ['memorize'],
      blocks: [
        { t: 'def', term: 'FontDialog', def: 'Prompts the user to choose a font from among those installed on the local computer and lets the user select the font, font size, and color. It returns the Font and Color objects.', simple: 'The standard font-picker window.', grp: 'dlg' },
        { t: 'note', x: 'By default, the Color ComboBox is not shown on the Font dialog box. You should set the ShowColor property of the FontDialog control to True.' },
        { t: 'table', title: 'Properties of the FontDialog control', match: true, head: ['Property', 'Description'], rows: [['AllowSimulations', 'Whether the dialog box allows graphics device interface (GDI) font simulations'], ['AllowVectorFonts', 'Whether the dialog box allows vector font selections'], ['AllowVerticalFonts', 'Whether the dialog box displays both vertical and horizontal fonts, or only horizontal fonts'], ['Color', 'The selected font color'], ['FixedPitchOnly', 'Whether the dialog box allows only the selection of fixed-pitch fonts'], ['Font', 'The selected font'], ['FontMustExist', 'Whether the dialog box specifies an error condition if the user selects a font or style that does not exist'], ['MaxSize', 'The maximum point size a user can select'], ['MinSize', 'The minimum point size a user can select'], ['ScriptsOnly', 'Whether the dialog box allows selection of fonts for all non-OEM and Symbol character sets, as well as the ANSI character set'], ['ShowApply', 'Whether the dialog box contains an Apply button'], ['ShowColor', 'Whether the dialog box displays the color choice'], ['ShowEffects', 'Whether the dialog box contains controls for strikethrough, underline, and text color options'], ['ShowHelp', 'Whether the dialog box displays a Help button']] },
        { t: 'table', title: 'Methods and events of the FontDialog control', head: ['Member', 'Description'], rows: [['Reset (method)', 'Resets all options to their default values'], ['RunDialog (method)', 'When overridden in a derived class, specifies a common dialog box'], ['ShowDialog (method)', 'Runs a common dialog box with a default owner'], ['Apply (event)', 'Occurs when the Apply button on the font dialog box is clicked']] }
      ]
    },
    {
      id: 'oop7-4', title: 'OpenFileDialog and SaveFileDialog Controls', ref: { f: 'w8', p: '24-39' }, pri: ['memorize', 'comparison', 'exam'],
      blocks: [
        { t: 'def', term: 'OpenFileDialog', def: 'Prompts the user to open a file and allows the user to select a file to open. The user can check if the file exists and then open it. It inherits from the abstract class FileDialog. If ShowReadOnly is True, a read-only check box appears; ReadOnlyChecked = True makes it appear checked.', simple: 'The standard "Open file" window.', grp: 'dlg' },
        { t: 'def', term: 'SaveFileDialog', def: 'Prompts the user to select a location for saving a file and allows the user to specify the name of the file to save data. It inherits from the abstract class FileDialog.', simple: 'The standard "Save as" window.', grp: 'dlg' },
        { t: 'def', term: 'FileDialog', def: 'The abstract class from which OpenFileDialog and SaveFileDialog inherit.', simple: 'Shared parent of the open/save dialogs.' },
        { t: 'table', title: 'Properties of the OpenFileDialog control', match: true, head: ['Property', 'Description'], rows: [['AddExtension', 'Whether the dialog box automatically adds an extension to a file name if the user omits it'], ['AutoUpgradeEnabled', 'Whether this FileDialog instance should automatically upgrade appearance and behavior when running on Windows Vista'], ['CheckFileExists', 'Whether a warning is displayed if the user specifies a file name that does not exist'], ['CheckPathExists', 'Whether a warning is displayed if the user specifies a path that does not exist'], ['CustomPlaces', 'The custom places collection for this FileDialog instance'], ['DefaultExt', 'The default file name extension'], ['DereferenceLinks', 'Whether the dialog returns the location of the file referenced by a shortcut or the location of the shortcut (.lnk)'], ['FileName', 'A string containing the file name selected in the file dialog box'], ['FileNames', 'The file names of all selected files'], ['Filter', 'The current file name filter string (choices in "Save as file type" or "Files of type")'], ['FilterIndex', 'The index of the filter currently selected'], ['InitialDirectory', 'The initial directory displayed by the file dialog box'], ['Multiselect', 'Whether the dialog box allows multiple files to be selected'], ['ReadOnlyChecked', 'Whether the read-only check box is selected'], ['RestoreDirectory', 'Whether the dialog box restores the current directory before closing'], ['SafeFileName', 'The file name and extension of the selected file, without the path'], ['SafeFileNames', 'An array of file names and extensions of all selected files, without the path'], ['ShowHelp', 'Whether the Help button is displayed'], ['ShowReadOnly', 'Whether the dialog box contains a read-only check box'], ['SupportMultiDottedExtensions', 'Whether the dialog supports files with multiple file name extensions'], ['Title', 'The file dialog box title'], ['ValidateNames', 'Whether the dialog box accepts only valid Win32 file names']] },
        { t: 'table', title: 'Properties found only in the SaveFileDialog list', match: true, head: ['Property', 'Description'], rows: [['CreatePrompt', 'Whether the dialog box prompts the user for permission to create a file if the specified file does not exist'], ['OverwritePrompt', 'Whether the Save As dialog box displays a warning if the specified file name already exists']] },
        { t: 'table', title: 'OpenFile method compared', head: ['Control', 'OpenFile', 'Reset'], rows: [['OpenFileDialog', 'Opens the file selected by the user with read-only permission (file specified by FileName)', 'Resets all options to their default value'], ['SaveFileDialog', 'Opens the file with read/write permission', 'Resets all dialog box options to their default values']], compare: true },
        { t: 'code', lang: 'vb', title: 'Typical OpenFileDialog use (supplementary example)', code: 'OpenFileDialog1.Filter = "Text files (*.txt)|*.txt|All files (*.*)|*.*"\nOpenFileDialog1.Title = "Select a file"\nIf OpenFileDialog1.ShowDialog() = DialogResult.OK Then\n    TextBox1.Text = IO.File.ReadAllText(OpenFileDialog1.FileName)\nEnd If', explain: [[1, 'Filter sets the "Files of type" choices.'], [4, 'FileName is the path of the selected file.']] }
      ]
    }
  ]
});

SM.addLesson('oop', {
  id: 'oop8', n: 'Week 10', title: 'Classes, Objects, Debugging and Tracing',
  ref: { f: 'w10', p: '1-19' },
  obj: ['Define VB Classes and Objects.', 'Explain File Handling.', 'Identify different error handling.'],
  summary: 'A class groups functions, methods, variables and properties (its members) and is the building block of OOP; an object is an instance of a class — a self-contained component with properties and methods. Abstract classes (MustInherit) contain partial or no implementation and cannot be instantiated; derived classes Inherit them. A class can include fields, properties, methods, constructors and events. Errors (bugs) are syntax, run-time or logic errors; debugging is finding and eliminating them. Try…Catch…Finally handles exceptions, and debugging (break) mode lets you step through code line by line.',
  quick: [
    'Class: groups functions, methods, variables and properties (members); encapsulates members accessed by an instance (object); building blocks of OOP languages.',
    'Abstract class: groups common functionality; partial or no implementation; derived types can override. VB: MustInherit — cannot be instantiated.',
    'Class definition may include: fields, properties, methods, constructors, events.',
    'Object = self-contained component with properties and methods needed to make a certain type of data useful.',
    'Each class should be designed to accomplish one, and only one, thing.',
    'Bugs = errors; debugging = finding and eliminating errors.',
    'Syntax error (compiler error) = violates VB rules (misspelled keyword); won\'t run until fixed.',
    'Run-time error = program stops unexpectedly during execution (e.g., misspelled file name); program "crashed".',
    'Logic error = human error producing wrong results; hardest to fix; faulty reasoning and planning.',
    'Try (code that may throw) → Catch (handles exceptions, checked in textual order) → Finally (always executed) → End Try.',
    'Debugging mode (break mode): execute code one line at a time and examine variables.'
  ],
  misc: [
    'An abstract (MustInherit) class cannot be instantiated with New.',
    'A syntax-error-free program can still crash (run-time) or give wrong results (logic).',
    'Catch blocks are examined in textual order — put specific exceptions before the general Exception.',
    'The Finally block runs whether or not an exception occurred.',
    'File handling is listed as an objective but is not covered in the slides.'
  ],
  subs: [
    {
      id: 'oop8-1', title: 'Classes, Abstract Classes and Objects', ref: { f: 'w10', p: '3-9' }, pri: ['definition', 'exam'],
      blocks: [
        { t: 'def', term: 'Class (members)', def: 'A class groups different functions, methods, variables, and properties, which are called its members. A class encapsulates the members, which can be accessed by an instance of the class, called an object. Classes are the building blocks of object-oriented programming languages.', simple: 'A container of related data and behavior.', noAuto: true },
        { t: 'def', term: 'Members', def: 'The functions, methods, variables, and properties grouped in a class.', simple: 'What a class contains.' },
        { t: 'def', term: 'Abstract Class', def: 'If classes share common functionality you can group this in a base or abstract class. Abstract classes can contain partial or no implementation at all and allow the derived type to override the base implementation. In VB.NET they must be declared as MustInherit and cannot be instantiated.', simple: 'An incomplete base class meant only to be inherited.' },
        { t: 'def', term: 'MustInherit', def: 'The VB.NET keyword used to declare an abstract class; such a class cannot be instantiated.', simple: 'Marks a class as abstract.' },
        { t: 'code', lang: 'vb', title: 'Abstract class and a sub type (slides 5–6)', code: 'Public MustInherit Class Vehicle\n    Private Property _numberOfWheels As Integer\n    Private Property _engineSize As Integer\n\n    Public Sub New(engineSize As Integer, wheels As Integer)\n        _numberOfWheels = wheels\n        _engineSize = engineSize\n    End Sub\n\n    Public Function DisplayWheelCount() As Integer\n        Return _numberOfWheels\n    End Function\nEnd Class\n\nPublic Class Car\n    Inherits Vehicle\nEnd Class\n\nDim car As New Car()\ncar.DisplayWheelCount()', explain: [[1, 'MustInherit = abstract; Vehicle itself cannot be created with New.'], [5, 'Sub New is the constructor; it runs when an object is created.'], [10, 'A method that returns the wheel count.'], [15, 'Car inherits all declared members of Vehicle but can access them only according to their access modifier.'], [19, 'Calls the base class (Vehicle) implementation.']] },
        { t: 'src', x: 'This code is captured from the "Visual Basic .NET Notes for Professionals" book as shown on the slides. As written, Car declares no constructor while Vehicle only has New(engineSize, wheels), so Dim car As New Car() would not compile in Visual Studio; Car would need its own Sub New that calls MyBase.New(…). The slide uses it to illustrate inheritance from an abstract class.' },
        { t: 'list', title: 'Within a class definition you may include', items: ['Fields', 'Properties', 'Methods', 'Constructors', 'Events'] },
        { t: 'code', lang: 'vb', title: 'Declaring a class (slide 8)', code: 'Public Class Vehicle\nEnd Class' },
        { t: 'def', term: 'Constructor', def: 'A special method of a class (Sub New in VB) that runs when a new object is created, typically to initialize its fields (e.g., Public Sub New(engineSize As Integer, wheels As Integer)).', simple: 'Setup code that runs when an object is created.' },
        { t: 'def', term: 'Object (Week 10)', def: 'A self-contained component that contains properties and methods needed to make a certain type of data useful. A class is a blueprint, template or set of instructions to build a specific type of object; every object is built from a class.', simple: 'A working instance built from a class.', noAuto: true },
        { t: 'note', x: 'Each class should be designed and programmed to accomplish one, and only one, thing.' }
      ]
    },
    {
      id: 'oop8-2', title: 'Finding and Correcting Errors', ref: { f: 'w10', p: '10-15' }, pri: ['definition', 'comparison', 'exam'],
      blocks: [
        { t: 'def', term: 'Bugs', def: 'Errors or mistakes in a program; they are almost always the fault of the programmer.', simple: 'Errors in code.' },
        { t: 'def', term: 'Debugging', def: 'The process of finding and eliminating errors.', simple: 'Fixing bugs.' },
        { t: 'list', title: 'Three types of errors', items: ['Syntax errors', 'Run-time errors', 'Logic errors'] },
        { t: 'def', term: 'Syntax error', def: 'A mistake (such as a misspelled property or keyword) that violates the programming rules of Visual Basic; also called a compiler error. VB points out syntax errors while you enter statements and won\'t let you run the program until you fix each one. They are analogous to spelling or grammar mistakes (e.g., "Would you some tea?" is missing a verb).', simple: 'Grammar mistake in code — it will not compile.', aka: ['Compiler error'], grp: 'err' },
        { t: 'def', term: 'Run-time error', def: 'A mistake that causes a program to stop unexpectedly during execution. Run-time errors occur when an outside event or an undiscovered syntax error forces a program to stop while it is running — e.g., a misspelled file name in System.Drawing.Image.FromFile or reading a disk drive with no CD or DVD. When a program halts because of a run-time error, we say it has crashed.', simple: 'Program compiles but crashes while running.', grp: 'err' },
        { t: 'def', term: 'Logic error', def: 'A human error — a mistake that causes the program code to produce the wrong results. Most debugging efforts focus on logic errors; they are often the most difficult to fix and result from faulty reasoning and planning, not a misunderstanding of Visual Basic syntax.', simple: 'Program runs but gives the wrong answer.', grp: 'err' },
        { t: 'table', title: 'Error types compared', head: ['Error', 'When found', 'Effect', 'Example'], rows: [['Syntax (compiler)', 'While typing / when parsing', 'Program will not run', 'Misspelled keyword: Dimm x As Integer'], ['Run-time', 'During execution', 'Program crashes', 'Misspelled file name; division by zero; index out of range'], ['Logic', 'By checking results', 'Wrong output', 'Using + instead of * in a formula']], compare: true }
      ]
    },
    {
      id: 'oop8-3', title: 'Error Handling (Try…Catch…Finally) and Debugging Mode', ref: { f: 'w10', p: '16-18' }, pri: ['process', 'exam', 'application'],
      blocks: [
        { t: 'code', lang: 'vb', title: 'Try…Catch…Finally structure (slide 16)', code: "Try\n    'Your program will try to run the code in this block.\n    'If any exceptions are thrown, the code in the Catch Block will be executed,\n    'without executing the lines after the one which caused the exception.\nCatch ex As System.IO.IOException\n    'If an exception occurs when processing the Try block, each Catch statement\n    'is examined in textual order to determine which handles the exception.\n    'For example, this Catch block handles an IOException.\nCatch ex As Exception\n    'This catch block handles all Exception types.\n    'Details of the exception, in this case, are in the \"ex\" variable.\n    'You can show the error in a MessageBox with the below line.\n    MessageBox.Show(ex.Message)\nFinally\n    'A finally block is always executed, regardless of if an Exception occurred.\nEnd Try" },
        { t: 'code', lang: 'vb', title: 'Example code (slide 17)', code: 'Try\n    Dim obj = Nothing\n    Dim prop = obj.Name \'This line will throw a NullReferenceException\n\n    Console.WriteLine("Test.") \' This line will NOT be executed\nCatch ex As System.IO.IOException\n    \' Code that reacts to IOException.\nCatch ex As NullReferenceException\n    \' Code that reacts to a NullReferenceException\n    Console.WriteLine("NullReferenceException: " & ex.Message)\n    Console.WriteLine("Stack Trace: " & ex.StackTrace)\nCatch ex As Exception\n    \' Code that reacts to any other exception.\nFinally\n    \' This will always be run, regardless of if an exception is thrown.\n    Console.WriteLine("Completed")\nEnd Try', out: 'NullReferenceException: <message>\nStack Trace: <trace>\nCompleted', explain: [[3, 'obj is Nothing, so reading obj.Name throws a NullReferenceException.'], [5, 'Skipped — execution jumps to the matching Catch.'], [8, 'The NullReferenceException Catch handles it.'], [15, 'Finally always runs → prints "Completed".']] },
        { t: 'def', term: 'Try block', def: 'The block where your program tries to run code; if an exception is thrown, the matching Catch block executes without running the lines after the one that caused the exception.', simple: 'Code that might fail.', grp: 'tcf' },
        { t: 'def', term: 'Catch block', def: 'Handles an exception thrown in the Try block; each Catch statement is examined in textual order to determine which handles the exception (e.g., Catch ex As System.IO.IOException, Catch ex As Exception for all types).', simple: 'Code that reacts to an error.', grp: 'tcf' },
        { t: 'def', term: 'Finally block', def: 'A block that is always executed, regardless of whether an exception occurred.', simple: 'Clean-up code that always runs.', grp: 'tcf' },
        { t: 'def', term: 'Debugging mode (break mode)', def: 'A mode you enter while your program is running to execute code one line at a time and examine the content of variables or properties as they change in the Code Editor — a close-up look at the program while the compiler executes it; used to find logic errors.', simple: 'Pause and step through code line by line.', aka: ['Break mode'] },
        { t: 'steps', title: 'Using debugging mode in Visual Studio (supplementary instructions)', items: ['Click in the left margin of a code line (or press F9) to set a breakpoint.', 'Press F5 to run; execution pauses at the breakpoint (break mode).', 'Press F11 (Step Into) or F10 (Step Over) to execute one line at a time.', 'Hover over variables or use the Autos/Locals/Watch windows to inspect values.', 'Fix the logic error, then press F5 to continue or Shift+F5 to stop.'] }
      ]
    }
  ]
});

SM.addLesson('oop', {
  id: 'oop9', n: 'Weeks 11 – 12', title: 'Printing, Strings & Characters',
  ref: { f: 'w12', p: '1-16' },
  obj: ['Use printing controls and methods in the .NET Framework (PrintDocument, PrintDialog, PrintPreviewDialog).', 'Handle the PrintPage event and Graphics methods.', 'Use String properties and methods, Char tests and conversions, and StringBuilder.'],
  summary: 'Printing in .NET: create a PrintDocument, call Print(), handle the PrintPage event (fires once per page) and draw with e.Graphics (DrawString, DrawImage); set e.HasMorePages = True to print another page. PrintDialog lets users choose a printer; PrintPreviewDialog shows a preview; PageSetupDialog sets margins/paper/orientation; PrintPreviewControl embeds a preview. Strings are immutable sequences of characters; Char is a single 16-bit Unicode character (literal "A"c); StringBuilder is a mutable buffer for repeated edits. Common String members: Length, ToUpper/ToLower, Substring, IndexOf, Replace, Trim, Split, Contains/StartsWith. Char tests: IsLetter, IsDigit, IsUpper, IsWhiteSpace, IsPunctuation; Asc/Chr convert to and from character codes.',
  quick: [
    'Printing steps: 1 Create PrintDocument → 2 Call Print() → 3 Handle PrintPage → 4 Draw with Graphics.',
    'PrintPage fires once for each page; e.HasMorePages = True prints another page, False finishes.',
    'PrintDocument (non-visual; raises BeginPrint, PrintPage, EndPrint), PrintDialog (printer, page range, copies), PrintPreviewDialog (full preview window), PrintPreviewControl (embeddable preview), PageSetupDialog (margins, paper size, orientation).',
    'Graphics.DrawString draws text; Graphics.DrawImage draws an image; MarginBounds = printable area inside margins; PrinterSettings = printer, copies, page range.',
    'String = immutable (every change creates a new string); Char = single 16-bit Unicode character, literal ends with c ("A"c); StringBuilder = mutable buffer for many edits.',
    's = "Visual Basic": Length 12; ToUpper "VISUAL BASIC"; Substring(0,6) "Visual"; IndexOf("Basic") 7; IndexOf returns -1 if none.',
    'Char.IsLetter("A"c) True; Char.IsDigit("7"c) True; Char.IsUpper("a"c) False; Char.IsWhiteSpace(" "c) True; Char.IsPunctuation("!"c) True; Char.ToUpper("b"c) B.',
    'Asc("A") = 65; Chr(66) = "B" (AscW/ChrW for Unicode).',
    'StringBuilder: Append (end), Insert (position), Remove (range), Replace (swap), ToString (final string).'
  ],
  misc: [
    'String methods RETURN new strings — they do not change the original.',
    'Substring(start, len) uses a zero-based start index.',
    'IndexOf returns -1 when the text is not found (not 0).',
    'Leaving HasMorePages = False ends the print job after the current page.'
  ],
  subs: [
    {
      id: 'oop9-1', title: 'How Printing Works and Printing Controls', ref: { f: 'w12', p: '3-6' }, pri: ['process', 'memorize', 'exam'],
      blocks: [
        { t: 'list', title: 'How printing works', ord: true, items: ['Create PrintDocument – drag it from the Toolbox or declare it with Dim.', 'Call Print() – start the job from a button, menu or dialog result.', 'Handle PrintPage – the event fires once for each page to be printed.', 'Draw with Graphics – use DrawString and DrawImage on e.Graphics.'], keys: ['Create PrintDocument', 'Call Print()', 'Handle PrintPage', 'Draw with Graphics'] },
        { t: 'note', x: 'Set e.HasMorePages = True inside PrintPage to print another page. Leave it False to finish the job.' },
        { t: 'table', title: 'Printing controls in .NET Framework (slide 5)', match: true, head: ['Control', 'Description'], rows: [['PrintDocument', 'Non-visual component that represents the document; raises BeginPrint, PrintPage and EndPrint events'], ['PrintDialog', 'Standard dialog for choosing the printer, page range and number of copies'], ['PrintPreviewDialog', 'Full preview window that shows how the printout will look before printing'], ['PrintPreviewControl', 'Embeddable preview that you place directly on your own form'], ['PageSetupDialog', 'Lets the user set margins, paper size and orientation']] },
        { t: 'table', title: 'Key printing members (slide 6)', match: true, head: ['Member', 'Belongs to', 'Purpose'], rows: [['Print()', 'PrintDocument', 'Starts printing and raises PrintPage'], ['PrintPage', 'PrintDocument (event)', 'Where you draw each page'], ['HasMorePages', 'PrintPageEventArgs', 'True means print another page'], ['Graphics.DrawString()', 'Graphics', 'Draws text on the page'], ['Graphics.DrawImage()', 'Graphics', 'Draws an image on the page'], ['MarginBounds', 'PrintPageEventArgs', 'Printable area inside the margins'], ['ShowDialog()', 'Print and preview dialogs', 'Shows the dialog, returns DialogResult'], ['PrinterSettings', 'PrintDocument', 'Selected printer, copies and page range']] }
      ]
    },
    {
      id: 'oop9-2', title: 'Printing Code: Print, Print Dialog and Preview', ref: { f: 'w12', p: '7-8' }, pri: ['application', 'exam'],
      blocks: [
        { t: 'code', lang: 'vb', title: 'Printing text from a form (slide 7)', code: 'Imports System.Drawing.Printing\n\nPrivate WithEvents pd As New PrintDocument()\n\nPrivate Sub btnPrint_Click(s As Object, e As EventArgs) _\n        Handles btnPrint.Click\n    pd.Print()\nEnd Sub\n\nPrivate Sub pd_PrintPage(s As Object, e As PrintPageEventArgs) _\n        Handles pd.PrintPage\n    Dim f As New Font("Arial", 14)\n    e.Graphics.DrawString(txtText.Text, f, Brushes.Black, _\n        e.MarginBounds.Location)\n    e.HasMorePages = False\nEnd Sub', explain: [[1, 'Imports the printing namespace.'], [3, 'WithEvents lets this form handle the PrintDocument\'s events.'], [7, 'pd.Print() starts the print job and raises PrintPage.'], [13, 'e.Graphics draws the text inside the page margins.'], [15, 'HasMorePages = False ends the job after this page.']] },
        { t: 'code', lang: 'vb', title: 'Let the user choose a printer, then print (slide 8)', code: 'Using dlg As New PrintDialog()\n    dlg.Document = pd\n    If dlg.ShowDialog() = DialogResult.OK Then\n        pd.Print()\n    End If\nEnd Using' },
        { t: 'code', lang: 'vb', title: 'Preview the page before printing (slide 8)', code: 'Using pv As New PrintPreviewDialog()\n    pv.Document = pd\n    pv.ShowDialog()\nEnd Using', explain: [[1, 'Using … End Using disposes the dialog automatically.'], [2, 'The preview uses the same PrintDocument (and its PrintPage handler).']] }
      ]
    },
    {
      id: 'oop9-3', title: 'String, Char and StringBuilder', ref: { f: 'w12', p: '10-12' }, pri: ['definition', 'comparison', 'exam'],
      blocks: [
        { t: 'def', term: 'String', def: 'An immutable sequence of characters. Every change creates a new string. Example: Dim name As String = "VB.NET"', simple: 'Text that cannot be changed in place.', grp: 'scs' },
        { t: 'def', term: 'Char', def: 'A single 16-bit Unicode character. Literals end with c, as in "A"c. Example: Dim letter As Char = "V"c', simple: 'One character.', grp: 'scs' },
        { t: 'def', term: 'StringBuilder', def: 'A mutable buffer; best when you edit text many times in a loop. Example: Dim sb As New System.Text.StringBuilder()', simple: 'Editable text buffer — fast for many changes.', grp: 'scs' },
        { t: 'table', title: 'Common String members (s = "Visual Basic")', match: true, head: ['Member', 'What it does', 'Example'], rows: [['Length', 'Number of characters', 's.Length → 12'], ['ToUpper / ToLower', 'Change the case', 's.ToUpper() → "VISUAL BASIC"'], ['Substring(start, len)', 'Extract part of a string', 's.Substring(0, 6) → "Visual"'], ['IndexOf(value)', 'Position of first match, -1 if none', 's.IndexOf("Basic") → 7'], ['Replace(old, new)', 'Replace text', 's.Replace("Basic", "Studio")'], ['Trim()', 'Remove leading and trailing spaces', '" hi ".Trim() → "hi"'], ['Split(separator)', 'Break into an array', '"a,b,c".Split(","c) → 3 items'], ['Contains / StartsWith', 'Test the content', 's.StartsWith("Vis") → True']] },
        { t: 'code', lang: 'vb', title: 'Working with strings (slide 12)', code: 'Dim s As String = " Hello, VB.NET 2022 "\nDim t As String = s.Trim()\n\nConsole.WriteLine(t.ToUpper())\nConsole.WriteLine(t.Length)\nConsole.WriteLine(t.Substring(0, 5))\nConsole.WriteLine(t.IndexOf("VB"))\n\nDim parts() As String = t.Split(","c)\nConsole.WriteLine($"Parts: {parts.Length}")\nConsole.WriteLine(String.Join(" | ", parts))', out: 'HELLO, VB.NET 2022\n18\nHello\n7\nParts: 2\nHello |  VB.NET 2022', explain: [[2, 't = "Hello, VB.NET 2022" (18 characters).'], [6, 'Characters 0–4 → "Hello".'], [7, '"VB" starts at index 7 (H0 e1 l2 l3 o4 ,5 space6 V7).'], [9, 'Split at the comma → "Hello" and " VB.NET 2022".'], [11, 'Join puts " | " between parts. The second part keeps its leading space, so the real output has two spaces after the bar (the slide shows one).']] }
      ]
    },
    {
      id: 'oop9-4', title: 'Handling Characters and StringBuilder', ref: { f: 'w12', p: '13-16' }, pri: ['application', 'exam'],
      blocks: [
        { t: 'table', title: 'Handling characters (slide 13)', match: true, head: ['Expression', 'Result', 'Meaning'], rows: [['Char.IsLetter("A"c)', 'True', 'Is it a letter?'], ['Char.IsDigit("7"c)', 'True', 'Is it 0 to 9?'], ['Char.IsUpper("a"c)', 'False', 'Is it uppercase?'], ['Char.IsWhiteSpace(" "c)', 'True', 'Space, tab or newline'], ['Char.IsPunctuation("!"c)', 'True', 'Is it punctuation?'], ['Char.ToUpper("b"c)', 'B', 'Convert the case']] },
        { t: 'def', term: 'Asc / Chr', def: 'Convert between characters and character codes: Asc("A") → 65, Chr(66) → "B" (AscW and ChrW for Unicode).', simple: 'Character ↔ numeric code.' },
        { t: 'code', lang: 'vb', title: 'Looping through characters (slide 14)', code: 'Dim text As String = "Hello 2022!"\nDim letters As Integer = 0\nDim digits As Integer = 0\n\nFor Each ch As Char In text\n    If Char.IsLetter(ch) Then letters += 1\n    If Char.IsDigit(ch) Then digits += 1\nNext\n\nConsole.WriteLine($"Letters: {letters}")\nConsole.WriteLine($"Digits: {digits}")', out: 'Letters: 5\nDigits: 4', explain: [[5, 'For Each visits every Char in the string.'], [6, 'H, e, l, l, o → 5 letters.'], [7, '2, 0, 2, 2 → 4 digits (the space and ! are neither).']] },
        { t: 'code', lang: 'vb', title: 'StringBuilder for fast edits (slide 15)', code: 'Imports System.Text\n\nDim sb As New StringBuilder()\nsb.Append("VB.NET")\nsb.Append(" 2022")\nsb.Insert(0, "Learn ")\nsb.Replace("2022", "Forms")\nsb.Remove(0, 6)\nConsole.WriteLine(sb.ToString())\n\' Result: VB.NET Forms', out: 'VB.NET Forms', explain: [[4, '"VB.NET"'], [5, '"VB.NET 2022"'], [6, '"Learn VB.NET 2022"'], [7, '"Learn VB.NET Forms"'], [8, 'Removes 6 characters from index 0 ("Learn ") → "VB.NET Forms".']] },
        { t: 'table', title: 'StringBuilder methods', match: true, head: ['Method', 'Effect'], rows: [['Append', 'add to the end'], ['Insert', 'add at a position'], ['Remove', 'delete a range'], ['Replace', 'swap text'], ['ToString', 'get the final string']] },
        { t: 'p', x: 'Strings are immutable, so each concatenation in a loop builds a new string. StringBuilder edits one buffer in place.' },
        { t: 'list', title: 'Key takeaways', items: ['PrintDocument raises PrintPage for every page', 'Draw text and images with e.Graphics', 'PrintDialog and PrintPreviewDialog give users control', 'String methods return new strings', 'Char.IsXxx methods test single characters', 'Use StringBuilder for repeated edits'], enumQ: false }
      ]
    }
  ]
});

SM.addLesson('oop', {
  id: 'oop10', n: 'Week 13', title: 'CRUD Data Connection in VB.NET using XAMPP and MySQL',
  ref: { f: 'w13', p: '1-7' },
  obj: ['Perform Create, Read, Update and Delete operations from VB.NET on a MySQL database run by XAMPP.'],
  summary: 'CRUD = Create (INSERT), Read (SELECT), Update (UPDATE), Delete (DELETE). Start Apache and MySQL in XAMPP Control Panel v3.2.4, open phpMyAdmin (http://localhost/phpmyadmin) and create db_crud with tbl_students. In Visual Studio install the MySql.Data NuGet package, import MySql.Data.MySqlClient and write a GetConnection function. Use MySqlCommand with parameters and ExecuteNonQuery for INSERT/UPDATE/DELETE, and MySqlDataAdapter.Fill into a DataTable bound to a DataGridView for SELECT. Best practices: parameters, Using blocks, Try…Catch, and a root password.',
  quick: [
    'CRUD: C = Create = INSERT (add a new record); R = Read = SELECT (retrieve records, show in a grid); U = Update = UPDATE (change an existing record); D = Delete = DELETE (remove a record permanently).',
    'XAMPP setup: start Apache and MySQL → open http://localhost/phpmyadmin → run SQL to create db_crud.',
    'Connect: Project > Manage NuGet Packages → install MySql.Data → Imports MySql.Data.MySqlClient.',
    'Connection string: "server=localhost;port=3306;user id=root;password=;database=db_crud".',
    'Create/Update/Delete: MySqlCommand + Parameters.AddWithValue + conn.Open() + ExecuteNonQuery().',
    'Read: MySqlDataAdapter("SELECT * FROM tbl_students", conn) → da.Fill(dt) → DataGridView1.DataSource = dt.',
    'Best practices: use @parameters (never string concatenation) to block SQL injection; Using blocks; Try…Catch; set a MySQL root password.'
  ],
  misc: [
    'Never build SQL by concatenating textbox values — use parameters to block SQL injection.',
    'Delete is permanent — confirm with MessageBox (YesNo) first.',
    'The XAMPP default root user has an empty password — fine for learning only.'
  ],
  subs: [
    {
      id: 'oop10-1', title: 'CRUD at a Glance and XAMPP Setup', ref: { f: 'w13', p: '2-3' }, pri: ['memorize', 'process', 'exam'],
      blocks: [
        { t: 'def', term: 'CRUD', def: 'Create • Read • Update • Delete — the four basic data operations, matching the SQL statements INSERT, SELECT, UPDATE and DELETE.', simple: 'The four things an app does with records.' },
        { t: 'table', title: 'CRUD at a glance (slide 2)', match: true, head: ['Letter', 'Operation', 'SQL', 'Meaning'], rows: [['C', 'Create', 'INSERT', 'Add a new record to the table'], ['R', 'Read', 'SELECT', 'Retrieve records and show them in a grid'], ['U', 'Update', 'UPDATE', 'Change an existing record'], ['D', 'Delete', 'DELETE', 'Remove a record permanently']] },
        { t: 'list', title: 'Set up XAMPP and the database (slide 3)', ord: true, items: ['Start the services: open XAMPP Control Panel v3.2.4 and click Start for Apache and MySQL.', 'Open phpMyAdmin: go to http://localhost/phpmyadmin in your browser.', 'Create db_crud: run the SQL in the SQL tab to build the database and table.'], keys: ['Start the services', 'Open phpMyAdmin', 'Create db_crud'] },
        { t: 'code', lang: 'sql', title: 'SQL for db_crud (slide 3)', code: 'CREATE DATABASE db_crud;\nUSE db_crud;\n\nCREATE TABLE tbl_students (\n    id       INT AUTO_INCREMENT PRIMARY KEY,\n    fullname VARCHAR(100) NOT NULL,\n    course   VARCHAR(50),\n    age      INT\n);', explain: [[5, 'AUTO_INCREMENT PRIMARY KEY: each row gets a unique id automatically.'], [6, 'NOT NULL: full name is required.']] }
      ]
    },
    {
      id: 'oop10-2', title: 'Connecting VB.NET to MySQL', ref: { f: 'w13', p: '4' }, pri: ['process', 'application'],
      blocks: [
        { t: 'list', title: 'Connect VB.NET to MySQL (slide 4)', ord: true, items: ['Open NuGet: Project → Manage NuGet Packages', 'Install: search and install MySql.Data', 'Import: add Imports MySql.Data.MySqlClient'] },
        { t: 'code', lang: 'vb', title: 'DBConnect module (slide 4)', code: 'Imports MySql.Data.MySqlClient\n\nModule DBConnect\n    Public Function GetConnection() As MySqlConnection\n        Dim cs As String = "server=localhost;port=3306;" &\n                           "user id=root;password=;database=db_crud"\n        Return New MySqlConnection(cs)\n    End Function\nEnd Module', explain: [[1, 'Gives access to MySqlConnection, MySqlCommand, MySqlDataAdapter.'], [5, 'Connection string: server, port 3306, user root, empty password, database db_crud.'], [7, 'Returns a new (not yet opened) connection.']] },
        { t: 'def', term: 'MySql.Data', def: 'The NuGet package (MySQL Connector/NET) that lets VB.NET send SQL to MySQL and receive rows.', simple: 'The library that connects VB.NET to MySQL.', aka: ['MySQL Connector/NET'] },
        { t: 'def', term: 'Connection string', def: 'The text that tells the connector where and how to connect, e.g. "server=localhost;port=3306;user id=root;password=;database=db_crud".', simple: 'Address + login + database name.' }
      ]
    },
    {
      id: 'oop10-3', title: 'Create, Read, Update and Delete Code', ref: { f: 'w13', p: '5-6' }, pri: ['application', 'exam'],
      blocks: [
        { t: 'code', lang: 'vb', title: 'CREATE (slide 5)', code: 'Dim sql = "INSERT INTO tbl_students (fullname, course, age) VALUES (@name, @course, @age)"\nUsing conn = GetConnection(), cmd As New MySqlCommand(sql, conn)\n    cmd.Parameters.AddWithValue("@name", txtName.Text)\n    cmd.Parameters.AddWithValue("@course", txtCourse.Text)\n    cmd.Parameters.AddWithValue("@age", CInt(txtAge.Text))\n    conn.Open()\n    cmd.ExecuteNonQuery()\nEnd Using', explain: [[1, '@name, @course, @age are parameter placeholders.'], [3, 'AddWithValue supplies each parameter value from the textboxes.'], [6, 'Open the connection right before executing.'], [7, 'ExecuteNonQuery runs INSERT/UPDATE/DELETE (no rows returned).']] },
        { t: 'code', lang: 'vb', title: 'READ (slide 5)', code: 'Using conn = GetConnection(), da As New MySqlDataAdapter("SELECT * FROM tbl_students", conn)\n    Dim dt As New DataTable()\n    da.Fill(dt)\n    DataGridView1.DataSource = dt\nEnd Using', explain: [[1, 'MySqlDataAdapter runs the SELECT.'], [3, 'Fill copies the rows into the DataTable (it opens/closes the connection itself).'], [4, 'Binding shows the rows in the DataGridView.']] },
        { t: 'code', lang: 'vb', title: 'UPDATE (slide 6)', code: 'Dim sql = "UPDATE tbl_students SET fullname=@name, course=@course, age=@age WHERE id=@id"\nUsing conn = GetConnection(), cmd As New MySqlCommand(sql, conn)\n    cmd.Parameters.AddWithValue("@name", txtName.Text)\n    cmd.Parameters.AddWithValue("@course", txtCourse.Text)\n    cmd.Parameters.AddWithValue("@age", CInt(txtAge.Text))\n    cmd.Parameters.AddWithValue("@id", selectedId)\n    conn.Open()\n    cmd.ExecuteNonQuery()\nEnd Using', explain: [[1, 'WHERE id=@id updates only the selected record.']] },
        { t: 'code', lang: 'vb', title: 'DELETE (slide 6)', code: 'If MessageBox.Show("Delete this record?", "Confirm", MessageBoxButtons.YesNo) = DialogResult.Yes Then\n    Using conn = GetConnection(), cmd As New MySqlCommand("DELETE FROM tbl_students WHERE id=@id", conn)\n        cmd.Parameters.AddWithValue("@id", selectedId)\n        conn.Open()\n        cmd.ExecuteNonQuery()\n    End Using\nEnd If', explain: [[1, 'Asks for confirmation — delete is permanent.']] },
        { t: 'def', term: 'ExecuteNonQuery', def: 'The MySqlCommand method used to run INSERT, UPDATE and DELETE statements (statements that do not return rows).', simple: 'Runs a command that changes data.', grp: 'ado' },
        { t: 'def', term: 'MySqlDataAdapter', def: 'Runs a SELECT and fills a DataTable with the resulting rows (da.Fill(dt)).', simple: 'Gets rows into a DataTable.', grp: 'ado' },
        { t: 'def', term: 'Parameters.AddWithValue', def: 'Adds a value for a named @parameter in a MySqlCommand, e.g. cmd.Parameters.AddWithValue("@name", txtName.Text).', simple: 'Safely plugs values into SQL.', grp: 'ado' }
      ]
    },
    {
      id: 'oop10-4', title: 'Best Practices', ref: { f: 'w13', p: '7' }, pri: ['enumeration', 'exam'],
      blocks: [
        { t: 'list', title: 'Best practices (slide 7)', ord: true, items: ['Use parameters – always use @parameters, never string concatenation, to block SQL injection.', 'Use Using blocks – they close and dispose the connection even when an error occurs.', 'Handle errors – wrap database calls in Try…Catch and show a clear message.', 'Secure the server – set a MySQL root password before using the app beyond local testing.'], keys: ['Use parameters', 'Use Using blocks', 'Handle errors', 'Secure the server'] },
        { t: 'def', term: 'SQL injection', def: 'An attack where text typed by a user is inserted into an SQL string and changes the query; blocked by using @parameters instead of string concatenation.', simple: 'Tricking the app into running harmful SQL.' },
        { t: 'warn', x: 'Unsafe: "SELECT * FROM tbl_students WHERE fullname = \'" & txtName.Text & "\'" — a user could type \' OR \'1\'=\'1 and change the query. Safe: "… WHERE fullname = @name" with Parameters.AddWithValue.' }
      ]
    }
  ]
});

SM.addLesson('oop', {
  id: 'oop11', n: 'Weeks 14 – 15', title: 'Developing Data-Driven Applications using VB.NET 2022 with XAMPP',
  ref: { f: 'w14', p: '1-14' },
  obj: ['Build a Windows Forms application connected to a MySQL database managed with XAMPP and phpMyAdmin.'],
  summary: 'VB.NET 2022 Windows Forms (UI) talk to the XAMPP MySQL server (port 3306) through MySQL Connector/NET (MySql.Data), which sends SQL and returns rows. You need Visual Studio 2022 with the .NET desktop workload, XAMPP Control Panel, the MySql.Data NuGet package and phpMyAdmin. Prepare XAMPP (run as administrator, start Apache and MySQL, open phpMyAdmin, create db_sales with utf8mb4). Design tblProducts (AUTO_INCREMENT, DECIMAL for money, NOT NULL, DEFAULT). A Db module returns connections; LoadProducts fills a DataGridView; SaveProduct inserts with parameters inside Try…Catch MySqlException.',
  quick: [
    'Pieces: VB.NET 2022 (Windows Forms UI) → MySQL Connector/NET (MySql.Data sends SQL, returns rows) → XAMPP MySQL (database server on port 3306).',
    'What you need: Visual Studio 2022 (.NET desktop workload with Visual Basic), XAMPP Control Panel (v3.3.x runs Apache and MySQL), MySql.Data NuGet package, phpMyAdmin (localhost/phpmyadmin).',
    'Prepare XAMPP: 1 run Control Panel as administrator → 2 start Apache and MySQL (turn green; MySQL uses 3306) → 3 click Admin beside MySQL to open phpMyAdmin → 4 create db_sales with utf8mb4 collation.',
    'If MySQL won\'t start, another service may be using port 3306: stop it or change the port in my.ini and in the connection string.',
    'Design notes: run SQL in the phpMyAdmin SQL tab; AUTO_INCREMENT gives every row a unique ID; DECIMAL keeps money exact; NOT NULL protects required fields.',
    'Call LoadProducts() in Form1_Load.',
    'Why parameters: stop SQL injection, handle quotes safely.',
    'Best practices: parameterized queries; Using blocks; catch MySqlException with friendly messages; use a limited MySQL user instead of root; start MySQL in XAMPP first.'
  ],
  misc: [
    'XAMPP default root with an empty password is fine for learning, NOT for production.',
    'Use DECIMAL (not FLOAT) for money so values stay exact.',
    'Most connection errors begin with MySQL not running in XAMPP.'
  ],
  subs: [
    {
      id: 'oop11-1', title: 'How the Pieces Fit Together', ref: { f: 'w14', p: '3' }, pri: ['understand', 'enumeration'],
      blocks: [
        { t: 'diagram', kind: 'flow', title: 'How the pieces fit together (page 3)', nodes: ['VB.NET 2022\nWindows Forms user interface', 'MySQL Connector/NET\nMySql.Data sends SQL, returns rows', 'XAMPP MySQL\nDatabase server on port 3306'] },
        { t: 'table', title: 'What you need', match: true, head: ['Tool', 'Role'], rows: [['Visual Studio 2022', '.NET desktop workload with Visual Basic'], ['XAMPP Control Panel', 'v3.3.x runs Apache and MySQL'], ['MySql.Data', 'NuGet package for MySQL Connector/NET'], ['phpMyAdmin', 'localhost/phpmyadmin to manage tables']] },
        { t: 'def', term: 'XAMPP', def: 'A package whose Control Panel runs Apache and MySQL locally; MySQL serves the database on port 3306 and phpMyAdmin manages it in the browser.', simple: 'Local web + database server bundle used in class.' },
        { t: 'def', term: 'phpMyAdmin', def: 'A browser tool at localhost/phpmyadmin used to manage MySQL databases and tables (run SQL in its SQL tab).', simple: 'Web page for managing MySQL.' },
        { t: 'src', x: 'Week 13 slides mention XAMPP Control Panel v3.2.4 while Weeks 14–15 mention v3.3.x; both are XAMPP Control Panel versions.' }
      ]
    },
    {
      id: 'oop11-2', title: 'Prepare XAMPP and Design the Database', ref: { f: 'w14', p: '4, 6' }, pri: ['process', 'exam'],
      blocks: [
        { t: 'list', title: 'Prepare XAMPP and the database (page 4)', ord: true, items: ['Open the Control Panel – right-click XAMPP Control Panel and run as administrator.', 'Start the modules – start Apache and MySQL; both turn green; MySQL uses port 3306.', 'Open phpMyAdmin – click Admin beside MySQL to open the browser tool.', 'Create the database – name it db_sales and choose utf8mb4 collation.'], keys: ['Open the Control Panel', 'Start the modules', 'Open phpMyAdmin', 'Create the database'] },
        { t: 'warn', x: 'Tip: if MySQL will not start, another service may be using port 3306. Stop it, or change the port in my.ini and in your connection string.' },
        { t: 'code', lang: 'sql', title: 'Design the database (page 6)', code: 'CREATE DATABASE db_sales;\nUSE db_sales;\n\nCREATE TABLE tblProducts (\n    ProductID   INT AUTO_INCREMENT PRIMARY KEY,\n    ProductName VARCHAR(100) NOT NULL,\n    Price       DECIMAL(10,2) NOT NULL,\n    Stock       INT DEFAULT 0\n);', explain: [[5, 'AUTO_INCREMENT gives every row a unique ID.'], [6, 'NOT NULL protects required fields.'], [7, 'DECIMAL(10,2) keeps money values exact (10 digits, 2 after the point).'], [8, 'DEFAULT 0 — stock is 0 if not given.']] },
        { t: 'list', title: 'Design notes', items: ['Run it in the phpMyAdmin SQL tab', 'AUTO_INCREMENT gives every row a unique ID', 'DECIMAL keeps money values exact', 'NOT NULL protects required fields'] }
      ]
    },
    {
      id: 'oop11-3', title: 'Connect, Read, Create/Update/Delete', ref: { f: 'w14', p: '8, 10' }, pri: ['application', 'exam'],
      blocks: [
        { t: 'code', lang: 'vb', title: 'Db.vb: the connection (page 8)', code: 'Imports MySql.Data.MySqlClient\n\nModule Db\n    Const CS As String =\n        "server=localhost;port=3306;" &\n        "database=db_sales;uid=root;pwd=;"\n\n    Public Function Conn() As MySqlConnection\n        Return New MySqlConnection(CS)\n    End Function\nEnd Module', explain: [[4, 'A module-level constant holding the connection string.'], [6, 'uid/pwd: XAMPP default user root with an empty password.']] },
        { t: 'code', lang: 'vb', title: 'Form1.vb: fill the grid (page 8)', code: 'Sub LoadProducts()\n    Using con = Conn()\n        con.Open()\n        Dim da As New MySqlDataAdapter("SELECT * FROM tblProducts", con)\n        Dim dt As New DataTable()\n        da.Fill(dt)\n        dgvProducts.DataSource = dt\n    End Using\nEnd Sub', explain: [[7, 'Shows all products in the DataGridView dgvProducts. Call LoadProducts() in Form1_Load.']] },
        { t: 'code', lang: 'vb', title: 'Create (SaveProduct) with error handling (page 10)', code: 'Private Sub SaveProduct()\n    Try\n        Using con = Conn()\n            con.Open()\n            Dim sql = "INSERT INTO tblProducts VALUES (0,@n,@p,@s)"\n            Using cmd As New MySqlCommand(sql, con)\n                With cmd.Parameters\n                    .AddWithValue("@n", txtName.Text)\n                    .AddWithValue("@p", CDec(txtPrice.Text))\n                    .AddWithValue("@s", CInt(txtStock.Text))\n                End With\n                cmd.ExecuteNonQuery()\n            End Using\n        End Using\n        LoadProducts()\n    Catch ex As MySqlException\n        MessageBox.Show(ex.Message)\n    End Try\nEnd Sub', explain: [[5, 'VALUES (0, …): 0 lets AUTO_INCREMENT assign the ProductID.'], [7, 'With cmd.Parameters … End With avoids repeating the object name.'], [9, 'CDec converts the price text to Decimal.'], [15, 'Refresh the grid after saving.'], [16, 'Catch MySqlException and show a friendly message.']] },
        { t: 'list', title: 'Update and Delete (page 10)', items: ['Same pattern, filtered by WHERE ProductID = @id', 'Ask for confirmation before deleting'], enumQ: false },
        { t: 'list', title: 'Why parameters?', items: ['Stop SQL injection', 'Handle quotes safely'] }
      ]
    },
    {
      id: 'oop11-4', title: 'Scenario and Best Practices', ref: { f: 'w14', p: '13-14' }, pri: ['application', 'exam'],
      blocks: [
        { t: 'ex', title: 'Scenario (page 13)', x: 'A company is currently using an old database management system that can only accommodate a maximum of 65,533 records. However, the company processes approximately 1,000 new data entries per day. As the business continues to grow, management is concerned that the database will soon reach its maximum capacity.\nChallenge: If the company increases its daily data entries to 5,000, how would you redesign its database system to accommodate future growth?' },
        { t: 'steps', title: 'Working the numbers (supplementary analysis)', items: ['At 1,000 entries/day: 65,533 ÷ 1,000 ≈ 65.5 days → the limit is reached in about 66 days.', 'At 5,000 entries/day: 65,533 ÷ 5,000 ≈ 13.1 days → the limit is reached in about 13–14 days.', 'One year at 5,000/day = 1,825,000 records — about 28 times the old capacity.', 'Possible redesign (discussion, not from the slides): move to a server DBMS such as MySQL with an INT/BIGINT AUTO_INCREMENT primary key, index frequently searched columns, archive old records, and plan regular backups.'] },
        { t: 'list', title: 'Best practices (page 14)', ord: true, items: ['Use parameterized queries, never string-built SQL', 'Wrap connections and commands in Using blocks', 'Catch MySqlException and show friendly messages', 'Use a limited MySQL user instead of root in real apps', 'Start MySQL in XAMPP first: most errors begin there'] },
        { t: 'note', x: 'Pages 2, 5, 7, 9, 11 and 12 of the Week 14–15 PDF are embedded quiz questions. They are included in the question bank as "Lecture quiz" items.' }
      ]
    }
  ]
});
