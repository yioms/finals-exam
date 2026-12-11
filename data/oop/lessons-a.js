/* PF101 - Object Oriented Programming (VB.NET) | Source folder: OOP (11 PDF exports of PowerPoint decks)
   Part A: Weeks 2 – 6 */
SM.addSubject({
  id: 'oop',
  code: 'PF101',
  title: 'Object-Oriented Programming',
  short: 'OOP (VB.NET)',
  folder: 'OOP',
  color: 'purple',
  icon: 'code',
  files: {
    w2: { name: 'PF101_Week 2_Introduction_to_OOP_V2.pptx.pdf', kind: 'slide', pages: 15 },
    w3: { name: 'PF101_Week 3_Getting_Started_With_Microsoft_Visual_Basic_NET.pptx.pdf', kind: 'slide', pages: 33 },
    w4: { name: 'PF101_Week 4_Planning Applications and Designing Interfaces.pptx.pdf', kind: 'slide', pages: 30 },
    w5: { name: 'PF101_Week 5_Data Handling_V2.pptx.pdf', kind: 'slide', pages: 40 },
    w6: { name: 'PF101_Week 6_Coding_with_Variables_Named_Constants_and_Calculations_V2.pptx.pdf', kind: 'slide', pages: 48 },
    w7: { name: 'PF101_Week 7_Arrays.pptx.pdf', kind: 'slide', pages: 23 },
    w8: { name: 'PF101_Week 8_Working_with_Controls_and_Properties.pptx.pdf', kind: 'slide', pages: 40 },
    w10: { name: 'PF101_Week 10_Debugging_and_Tracing.ppt.pptx.pdf', kind: 'slide', pages: 19 },
    w12: { name: 'Week 12 Printing, Strings & Characters.pptx (1).pdf', kind: 'slide', pages: 16 },
    w13: { name: 'PF101_Week 13_VBNET_CRUD_XAMPP.pptx.pdf', kind: 'slide', pages: 7 },
    w14: { name: 'PF101_Week14_15VBNET_XAMPP_Data_Driven_App.pptx.pdf', kind: 'slide', pages: 14 }
  },
  description: 'PF101 Object Oriented Programming using Visual Basic .NET: OOP concepts, the Visual Studio IDE, controls and forms, data handling, selection and repetition, arrays and functions, dialog controls, classes and debugging, printing and strings, and CRUD data-driven apps with XAMPP/MySQL.'
});

SM.addLesson('oop', {
  id: 'oop1', n: 'Week 2', title: 'Introduction to Object-Oriented Programming in Visual Basic',
  ref: { f: 'w2', p: '1-15' },
  obj: ['Explain Object-Oriented Programming in Visual Basic.', 'Understand Classes and Objects in Visual Basic.NET.', 'Understand Encapsulation in Visual Basic.NET.', 'Understand Inheritance in Visual Basic.NET.', 'Understand Classes and Polymorphism in Visual Basic.NET.', 'Understand Interfaces in Visual Basic.NET.'],
  summary: 'Visual Basic provides full support for object-oriented programming including encapsulation, inheritance and polymorphism. A class describes the type of objects (a blueprint); objects are usable instances of classes, and creating one is instantiation. Encapsulation bundles data and methods in a class and hides internal state. Inheritance lets a derived class reuse a base class (Inherits, Overridable, Overrides). Polymorphism lets objects of different classes be treated as a common superclass (overriding or overloading). Interfaces define a contract that classes implement (Implements).',
  quick: [
    'VB supports OOP: encapsulation, inheritance, polymorphism.',
    'Class = blueprint (describes the type of objects); object = usable instance; instantiation = creating an object.',
    'Encapsulation = bundling data (attributes) and methods in one unit (class) and restricting direct access; access through getters/setters → modularity, maintainability, security.',
    'Inheritance = subclass/derived class inherits properties and methods from superclass/base class → code reuse, hierarchy. Key points: reusability, extensibility, hierarchical structure.',
    'VB keywords: Inherits, Overridable (base), Overrides (derived).',
    'Polymorphism = objects of different classes treated as instances of a common superclass; via method overriding or method overloading.',
    'Interface = contract of methods/properties/events/indexers without implementation; VB keywords Interface … Implements.',
    'Why OOP: organized, reusable, maintainable code; modular design; building larger applications efficiently.'
  ],
  misc: [
    '"Class" and "object" are NOT the same: the class is the blueprint, the object is the building made from it.',
    'Overriding (same signature in subclass) ≠ overloading (same name, different parameters).',
    'An interface does not provide the implementation — the implementing class does.'
  ],
  subs: [
    {
      id: 'oop1-1', title: 'OOP, Classes and Objects', ref: { f: 'w2', p: '3-5' }, pri: ['definition', 'exam'],
      blocks: [
        { t: 'p', x: 'Visual Basic provides full support for object-oriented programming including encapsulation, inheritance, and polymorphism.' },
        { t: 'def', term: 'Class', def: 'Classes describe the type of objects. Using the blueprint analogy, a class is a blueprint.', simple: 'The plan/template that says what an object will have and do.', grp: 'co' },
        { t: 'def', term: 'Object', def: 'Objects are usable instances of classes. Using the blueprint analogy, an object is a building made from that blueprint.', simple: 'A real thing in memory created from a class.', grp: 'co' },
        { t: 'def', term: 'Instantiation', def: 'The act of creating an object (an instance) from a class.', simple: 'Building an object from the blueprint — in VB using New.' },
        { t: 'code', lang: 'vb', title: 'Classes and objects (slide 5)', code: 'Public Class Person\n    Public Name As String\n    Public Age As Integer\nEnd Class\n\nDim p As New Person()\np.Name = "Alice"\np.Age = 30', explain: [[1, 'Declares a class named Person (the blueprint).'], [2, 'A public field that stores a name.'], [3, 'A public field that stores an age.'], [6, 'Dim … As New Person() instantiates an object p.'], [7, 'Sets the Name field of the object p.'], [8, 'Sets the Age field of the object p.']] }
      ]
    },
    {
      id: 'oop1-2', title: 'Encapsulation', ref: { f: 'w2', p: '6-7' }, pri: ['definition', 'exam'],
      blocks: [
        { t: 'def', term: 'Encapsulation', def: 'A fundamental OOP concept that involves bundling the data (attributes) and the methods that operate on that data within a single unit, typically a class. It restricts direct access to some of an object\'s components, which protects the integrity of the data and prevents unintended interference or misuse.', simple: 'Keep data private inside the class and let outsiders use it only through methods.', grp: 'pillar' },
        { t: 'p', x: 'By using encapsulation, an object\'s internal state is hidden from the outside world, and access is only possible through well-defined interfaces, such as getter and setter methods. This promotes modularity, maintainability, and security within the software design.' },
        { t: 'list', title: 'Encapsulation promotes', items: ['Modularity', 'Maintainability', 'Security'] },
        { t: 'code', lang: 'vb', title: 'Encapsulation example (slide 7)', code: 'Public Class BankAccount\n    Private balance As Decimal\n\n    Public Sub Deposit(amount As Decimal)\n        If amount > 0 Then\n            balance += amount\n        End If\n    End Sub\n\n    Public Function GetBalance() As Decimal\n        Return balance\n    End Function\nEnd Class', explain: [[2, 'Private: balance cannot be changed directly from outside the class.'], [4, 'Deposit is the controlled way to change the balance.'], [5, 'Validation — only positive amounts are accepted (protects data integrity).'], [10, 'GetBalance is a "getter" that exposes the value read-only.']] }
      ]
    },
    {
      id: 'oop1-3', title: 'Inheritance', ref: { f: 'w2', p: '8-9' }, pri: ['definition', 'enumeration', 'exam'],
      blocks: [
        { t: 'def', term: 'Inheritance', def: 'A core OOP concept that allows a class (called a subclass or derived class) to inherit properties and behaviors (methods) from another class (called a superclass or base class). This mechanism promotes code reuse and establishes a hierarchical relationship between classes.', simple: 'A child class automatically gets the parent class\'s features and can add or change some.', grp: 'pillar' },
        { t: 'table', title: 'Key points about inheritance', match: true, head: ['Key point', 'Meaning'], rows: [['Reusability', 'Subclasses can reuse code from the superclass, reducing redundancy.'], ['Extensibility', 'Subclasses can add new attributes or methods or override existing ones to modify behavior.'], ['Hierarchical Structure', 'Models real-world relationships, such as a "Car" class inheriting from a "Vehicle" class.']] },
        { t: 'ex', title: 'Example', x: 'A superclass "Animal" with methods like eat() and sleep(); a subclass "Dog" inherits these methods and also has an additional behavior bark().' },
        { t: 'table', title: 'Terms', head: ['Parent', 'Child'], rows: [['Superclass', 'Subclass'], ['Base class', 'Derived class']] },
        { t: 'code', lang: 'vb', title: 'Inheritance example (slide 9)', code: 'Public Class Animal\n    Public Overridable Sub Speak()\n        Console.WriteLine("Animal speaks")\n    End Sub\nEnd Class\n\nPublic Class Dog\n    Inherits Animal\n    Public Overrides Sub Speak()\n        Console.WriteLine("Dog barks")\n    End Sub\nEnd Class', explain: [[2, 'Overridable allows derived classes to replace this method.'], [8, 'Inherits makes Dog a subclass of Animal.'], [9, 'Overrides replaces the base implementation of Speak.']] },
        { t: 'def', term: 'Inherits', def: 'The VB.NET keyword placed inside a class to make it inherit from a base class (e.g., Inherits Animal).', simple: 'Says "this class is a kind of that class".', grp: 'kw' },
        { t: 'def', term: 'Overridable', def: 'The VB.NET keyword on a base-class method that allows derived classes to override it.', simple: 'Marks a method as replaceable by children.', grp: 'kw' },
        { t: 'def', term: 'Overrides', def: 'The VB.NET keyword on a derived-class method that replaces (overrides) the base-class implementation.', simple: 'The child\'s own version of the method.', grp: 'kw' }
      ]
    },
    {
      id: 'oop1-4', title: 'Polymorphism', ref: { f: 'w2', p: '10-11' }, pri: ['definition', 'exam'],
      blocks: [
        { t: 'def', term: 'Polymorphism', def: 'A fundamental OOP concept that allows objects of different classes to be treated as instances of a common superclass. It enables a single interface to represent different underlying data types or behaviors, facilitating flexibility and extensibility. It can be achieved through method overriding or method overloading.', simple: '"Many forms": the same call (a.Speak()) behaves differently depending on the actual object.', grp: 'pillar' },
        { t: 'def', term: 'Method overriding', def: 'A subclass provides a specific implementation of a method defined in its superclass.', simple: 'Child replaces the parent\'s version of a method.', grp: 'poly' },
        { t: 'def', term: 'Method overloading', def: 'Multiple methods share the same name but differ in parameters.', simple: 'Same method name, different parameter lists.', grp: 'poly' },
        { t: 'code', lang: 'vb', title: 'Polymorphism example (slide 11)', code: 'Dim a As Animal = New Dog()\na.Speak() \' Outputs: Dog barks', out: 'Dog barks', explain: [[1, 'The variable type is Animal but the object is a Dog.'], [2, 'The Dog\'s overriding Speak runs → "Dog barks".']] },
        { t: 'p', x: 'Polymorphism is essential for designing systems that are modular, maintainable, and scalable.' }
      ]
    },
    {
      id: 'oop1-5', title: 'Interfaces and Why Use OOP', ref: { f: 'w2', p: '12-14' }, pri: ['definition', 'exam'],
      blocks: [
        { t: 'def', term: 'Interface', def: 'Used to define a contract that classes can implement. An interface specifies a set of methods, properties, events, or indexers that implementing classes must provide, without providing the actual implementation itself. This allows a form of abstraction and promotes loose coupling.', simple: 'A list of members a class promises to have; the class writes the code.' },
        { t: 'code', lang: 'vb', title: 'Interface example (slide 13)', code: 'Public Interface IPrintable\n    Sub Print()\nEnd Interface\n\nPublic Class Document\n    Implements IPrintable\n    Public Sub Print() Implements IPrintable.Print\n        Console.WriteLine("Printing Document...")\n    End Sub\nEnd Class', explain: [[1, 'Declares the interface (contract) IPrintable.'], [2, 'Only the signature — no body.'], [6, 'Implements IPrintable: Document promises to provide Print.'], [7, 'Implements IPrintable.Print links this method to the interface member.']] },
        { t: 'list', title: 'Why Use OOP in VB?', items: ['Makes code more organized, reusable, and maintainable.', 'Enables modular design.', 'Helps in building larger applications more efficiently.'] }
      ]
    }
  ]
});

SM.addLesson('oop', {
  id: 'oop2', n: 'Week 3', title: 'Getting Started with Microsoft Visual Basic.NET',
  ref: { f: 'w3', p: '1-33' },
  obj: ['Define Computer Programming and Translator of Programming languages.', 'Describe the Integrated Development Environment.', 'Demonstrate how to use classes in Visual Basic.NET.'],
  summary: 'A computer program is a set of instructions; computer programming is developing and implementing instructions so a computer can do a task. Programming languages let us use words instead of machine language; a compiler converts them. Programs are made of keywords, operators, variables, syntax, statements, procedures and comments. A translator converts a program into an equivalent program in another language. Visual Studio is an IDE (editor, build automation, debugger) with windows such as the Toolbox, Solution Explorer, Properties, Form Designer, Output, Error List and Command. Console applications are command-line programs using System.Console.',
  quick: [
    'Computer program = set of instructions on how to solve a problem or perform a task.',
    'Computer programming = developing and implementing sets of instructions to enable a computer to do a task.',
    'Machine language = series of 1s and 0s processed by the CPU; compiler converts language statements to machine language.',
    'Program elements: keywords (reserved words), operators, variables, syntax, statements (source code), procedures, comments (apostrophe \').',
    'Translator / programming language processor: translates a program into a functionally equivalent program in another language.',
    'IDE = software with comprehensive facilities: source code editor, build automation tools, debugger.',
    'Windows: Menu bar, Standard toolbar, Toolbox, Solution Explorer, Properties, Form Designer, Output, Error List, Command.',
    'Output window: View/Output or CTRL + ALT + O.',
    'Auto Hide (pushpin icon), ToolTips, docked vs floating windows.',
    'Console Application: command-line based, no Windows GUI, supported by the System.Console namespace.'
  ],
  misc: [
    'A single syntax error prevents the program from compiling or executing.',
    'Comments are ignored when the program runs.',
    'Keywords cannot be used for any other purpose (e.g., as variable names).'
  ],
  subs: [
    {
      id: 'oop2-1', title: 'Computer Programming and Programming Languages', ref: { f: 'w3', p: '3-5' }, pri: ['definition', 'exam'],
      blocks: [
        { t: 'p', x: 'Computers can only follow instructions.' },
        { t: 'def', term: 'Computer program', def: 'A set of instructions on how to solve a problem or perform a task.', simple: 'Step-by-step instructions for the computer.', grp: 'prog' },
        { t: 'def', term: 'Computer programming', def: 'The process of developing and implementing various sets of instructions to enable a computer to do a certain task. These instructions are considered computer programs and help the computer to operate smoothly.', simple: 'Writing those instructions.', grp: 'prog' },
        { t: 'def', term: 'Machine language', def: 'The series of 1\'s and 0\'s that the CPU processes; a tedious and difficult format for people.', simple: 'Binary code the CPU understands directly.' },
        { t: 'def', term: 'Compiler', def: 'Special software that converts the programming language statements to machine language instructions.', simple: 'Turns your code into machine code.' },
        { t: 'list', title: 'Programming languages', items: ['The steps in an algorithm must be stated in a form the computer understands', 'The CPU processes a series of 1\'s and 0\'s called machine language instructions', 'This is a tedious and difficult format for people', 'Programming languages allow us to use words instead of numbers', 'A compiler converts programming language statements to machine language instructions'], enumQ: false },
        { t: 'table', title: 'Table 1-1 Popular programming languages (slide 5)', match: true, head: ['Language', 'Description'], rows: [['Visual Basic, C#', 'Popular programming languages for building Windows and Web applications.'], ['C, C++', 'Powerful advanced languages that emphasize flexibility and fast running times; C++ is also object-oriented.'], ['Java', 'Flexible and powerful language that runs on many different computer systems; often used to teach OOP.'], ['Python', 'Simple, yet powerful language used for graphics and small applications.'], ['PHP', 'Programming language used for creating interactive Web sites.'], ['JavaScript', 'Scripting language used in Web applications that provides rich user interfaces for Web browsers.']] }
      ]
    },
    {
      id: 'oop2-2', title: 'What is a Program Made Of? and Translators', ref: { f: 'w3', p: '6-9' }, pri: ['definition', 'enumeration', 'exam'],
      blocks: [
        { t: 'def', term: 'Keywords (Reserved Words)', def: 'Words with special meaning that make up a high-level programming language; they cannot be used for any other purpose.', simple: 'Built-in words like Dim, If, Sub.', grp: 'elem' },
        { t: 'def', term: 'Operators', def: 'Special symbols that perform various operations on data.', simple: '+, -, *, =, >, etc.', grp: 'elem' },
        { t: 'def', term: 'Variables', def: 'Used to store data in memory; named by the programmer.', simple: 'Named storage for values.', grp: 'elem' },
        { t: 'def', term: 'Syntax', def: 'A set of rules, similar to the syntax (rules) of a spoken language such as English, but must be strictly followed. If even a single syntax error appears in a program, it will not compile or execute.', simple: 'The grammar of the programming language.', grp: 'elem' },
        { t: 'def', term: 'Statements', def: 'Instructions made up of keywords, variables, and operators; called source code, or simply code.', simple: 'Individual lines of instructions.', aka: ['Source code'], grp: 'elem' },
        { t: 'def', term: 'Procedures', def: 'A set of programming statements that perform a specific task.', simple: 'A named block of code (Sub or Function).', grp: 'elem' },
        { t: 'def', term: 'Comments (Remarks)', def: 'Ignored when the program runs; help the human reader understand the purpose of programming statements. In Visual Basic, any statement that begins with an apostrophe (\').', simple: 'Notes for humans; start with \' in VB.', aka: ['Remarks'], grp: 'elem' },
        { t: 'list', title: 'What is a program made of?', items: ['Keywords (Reserved Words)', 'Operators', 'Variables', 'Syntax', 'Statements', 'Procedures', 'Comments (Remarks)'] },
        { t: 'def', term: 'Translator', def: 'A translator or programming language processor is a computer program that performs the translation of a program written in a given programming language into a functionally equivalent program in another computer language (the target language), without losing the functional or logical structure of the original code (the "essence" of each program).', simple: 'Software that converts code from one language to another without changing what it does.', aka: ['Programming language processor'] }
      ]
    },
    {
      id: 'oop2-3', title: 'Exploring the IDE (Visual Studio)', ref: { f: 'w3', p: '10-26' }, pri: ['definition', 'memorize', 'exam'],
      blocks: [
        { t: 'def', term: 'Integrated Development Environment (IDE)', def: 'A software application that provides comprehensive facilities to computer programmers for software development. An IDE normally consists of a source code editor, build automation tools, and a debugger.', simple: 'One program (Visual Studio) with everything to write, build and debug code.', aka: ['IDE'] },
        { t: 'list', title: 'An IDE normally consists of', items: ['Source code editor', 'Build automation tools', 'Debugger'] },
        { t: 'p', x: 'Slides 11–13 show the Start Page, Starting a New Project, and the layout of Visual Studio: Menu, Solution Explorer window, Form Designer window, Toolbox window, Properties window, Output window, Error List window and Command window.' },
        { t: 'def', term: 'Menu Bar', def: 'Appears at the top of the Visual Studio window and provides menus such as File, Edit, View and Project.', simple: 'The File / Edit / View / Project menus.', grp: 'ide' },
        { t: 'def', term: 'Standard Toolbar', def: 'Contains buttons that execute frequently used commands; provides quick access to commands that would otherwise be executed from a menu.', simple: 'Shortcut buttons for common commands.', grp: 'ide' },
        { t: 'def', term: 'Toolbox', def: 'A window for selecting controls to use in an application\'s user interface; divided into sections such as All Windows Forms and Common Controls. It typically appears on the left side of the Visual Studio environment.', simple: 'Where you pick buttons, textboxes, labels… to put on a form.', grp: 'ide' },
        { t: 'def', term: 'Solution Explorer', def: 'A window used to view and modify the contents of the project. A Windows Application Project will generally have a Form object with a code page, references to System components and possibly other modules.', simple: 'The file tree of your project.', grp: 'ide' },
        { t: 'def', term: 'Properties Window', def: 'Shows all of a control\'s (like a TextBox) properties to be changed at design time. Most properties can also be changed with code at run time; most properties change the way the control is displayed.', simple: 'Where you set Text, Name, colors… of the selected control.', grp: 'ide' },
        { t: 'def', term: 'Form Designer', def: 'Allows you to design your application\'s user interface visually by dragging controls onto a design-time representation of your application; you can position controls, set their properties through the Properties window, and create event handlers.', simple: 'The visual drag-and-drop form editor.', grp: 'ide' },
        { t: 'def', term: 'Output Window', def: 'Displays status messages for various features in the IDE. To open it: View/Output (or CTRL + ALT + O).', simple: 'Build and status messages.', grp: 'ide' },
        { t: 'def', term: 'Error List', def: 'Displays information about a specific error message; you can copy the error number or error string text.', simple: 'List of errors in your code.', grp: 'ide' },
        { t: 'def', term: 'Command Window', def: 'Used to execute commands or aliases directly in the Visual Studio IDE — both menu commands and commands that do not appear on any menu. Opened via View > Other Windows > Command Window.', simple: 'Type IDE commands directly.', grp: 'ide' },
        { t: 'list', title: 'Toolbox tips', items: ['To open a section, click on its name tab', 'To close a section, click on its name tab again', 'Move a section to the top by dragging its name with the mouse', 'If the toolbox is in Auto Hide mode, clicking on the tab will display the window'], enumQ: false },
        { t: 'def', term: 'Auto Hide', def: 'A feature of many windows that allows for more room to view an application\'s forms and code; click the pushpin icon to turn auto hide on or off.', simple: 'Windows slide away when not in use (pushpin).', grp: 'ide2' },
        { t: 'def', term: 'ToolTip', def: 'A small rectangular box that pops up when you hover the mouse pointer over a button on the toolbar or Toolbox for a few seconds; contains a short description of the button\'s purpose.', simple: 'Hover hint text.', grp: 'ide2' },
        { t: 'def', term: 'Docked window', def: 'A window attached to one of the edges of the Visual Studio environment.', simple: 'Stuck to an edge.', grp: 'dock' },
        { t: 'def', term: 'Floating window', def: 'A window you can resize and click-and-drag by its title bar. Right-click a window\'s title bar and select Float or Dock to switch.', simple: 'Free-moving window.', grp: 'dock' }
      ]
    },
    {
      id: 'oop2-4', title: 'Console Applications', ref: { f: 'w3', p: '27-32' }, pri: ['definition', 'application'],
      blocks: [
        { t: 'def', term: 'Console Application', def: 'Command-line based applications that allow us to write data to the console, read data from the console, and run within a DOS shell. They do not support Windows GUIs and are supported by the System.Console namespace.', simple: 'A text-only program that runs in a command window.' },
        { t: 'code', lang: 'vb', title: 'Building a console application (slide 31)', code: 'Imports System.Console\nModule Module1\n\n    Sub Main()\n        System.Console.Write("This is my first Console Application")\n        Read()\n    End Sub\n\nEnd Module', out: 'This is my first Console Application', explain: [[1, 'Imports the System.Console namespace.'], [2, 'A console program code lives in a Module.'], [4, 'Sub Main is where the program starts.'], [5, 'Write prints text to the console.'], [6, 'Read() waits for input so the window stays open.']] },
        { t: 'steps', title: 'How to run it in Visual Studio (supplementary instructions)', items: ['File > New > Project > Console App (Visual Basic).', 'Place the code in Module1.vb.', 'Press F5 (Start Debugging) — the console window shows the message.', 'Press Enter to close it (because of Read()).'] }
      ]
    }
  ]
});

SM.addLesson('oop', {
  id: 'oop3', n: 'Week 4', title: 'Planning Applications and Designing Interfaces',
  ref: { f: 'w4', p: '1-30' },
  obj: ['Identify different tools in VB.NET Windows Form.', 'Demonstrate the different uses of each basic control in VB.Net.', 'Execute Debugging Applications and Compiling Visual Basic.Net.', 'Explain how to control different Forms Properties.', 'Define Visual Basic.NET Event Handling.'],
  summary: 'An object is a user interface element created on a form with a toolbox control; the form itself is an object. Every control has properties (describe the object), methods (make it do something) and events (what happens when it does something). Properties are set at design time in the Properties window or at run time with Object.Property = Value. Event handlers like Form1_Load use Handles MyBase.Load. Controls are defined in System.Windows.Forms. Forms have many properties (AcceptButton, BackColor, Text, StartPosition, WindowState…). TabIndex/TabStop control tab order; Anchor and Dock control positioning.',
  quick: [
    'Every control has: Properties (describe the object), Methods (cause it to do something), Events (what happens when it does something).',
    'Property syntax: Object.Property = Value  (e.g., Form1.Caption = "Hello").',
    'Properties can be set at design time (Properties window) or at run time (code).',
    'Method = procedure created as a member of a class; e.g., MessageBox.Show.',
    'Event = signal that informs the application something important occurred (Click, DoubleClick, Close, Load, Resize).',
    'Private Sub Form1_Load(sender As Object, e As EventArgs) Handles MyBase.Load — handles the form Load event.',
    'Control classes are in the System.Windows.Forms namespace.',
    'Common controls: Forms, TextBox, Label, Button, ListBox, ComboBox, RadioButton, CheckBox, PictureBox, ProgressBar, ScrollBar, DateTimePicker.',
    'TabIndex: integer ≥ 0, lower = earlier; same TabIndex → z-order decides. TabStop must be True to be in tab order.',
    'Anchor = position relative to form edges; Dock = how much space the control takes (fills an edge).'
  ],
  misc: [
    'The form itself is also an object.',
    'If two controls share a TabIndex, the z-order (not the name) determines the order.',
    'A control with TabStop = False is skipped when tabbing even if it has a TabIndex.',
    'Anchoring keeps a control\'s position relative to edges; docking makes it fill an edge.'
  ],
  subs: [
    {
      id: 'oop3-1', title: 'Controls: Properties, Methods and Events', ref: { f: 'w4', p: '3-10' }, pri: ['definition', 'exam', 'memorize'],
      blocks: [
        { t: 'p', x: 'An object is a type of user interface element you create on a Visual Basic form by using a toolbox control. In fact, in Visual Basic, the form itself is an object. Every Visual Basic control consists of three important elements:' },
        { t: 'list', title: 'Three important elements of every VB control', items: ['Properties – describe the object', 'Methods – cause an object to do something', 'Events – what happens when an object does something'], keys: ['Properties', 'Methods', 'Events'] },
        { t: 'def', term: 'Property', def: 'A value or characteristic held by a Visual Basic object, such as Caption or ForeColor. All Visual Basic objects can be moved, resized or customized by setting their properties, at design time (Properties window) or at run time (statements in the program code).', simple: 'A setting of a control (its text, color, size…).', grp: 'pme' },
        { t: 'formula', f: 'Object.Property = Value', x: 'Object is the name of the object you\'re customizing; Property is the characteristic you want to change; Value is the new property setting. Example: Form1.Caption = "Hello"' },
        { t: 'def', term: 'Method', def: 'A procedure created as a member of a class; methods cause an object to do something and are used to access or manipulate the characteristics of an object or a variable.', simple: 'An action a control can perform (e.g., Show).', grp: 'pme' },
        { t: 'list', title: 'Two categories of methods you will use', items: ['Public methods of an existing control/class (e.g., from the Toolbox) that you can call', 'Methods you add to a class when no existing method can perform your desired task'] },
        { t: 'code', lang: 'vb', title: 'Calling the MessageBox Show method (slide 7)', code: 'Public Class Form1\n    Private Sub Button1_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) _\n        Handles Button1.Click\n        MessageBox.Show("Hello, World")\n    End Sub\nEnd Class', explain: [[2, 'Event handler for Button1\'s Click event.'], [3, 'Handles Button1.Click connects the procedure to the event.'], [4, 'Calls the Show method of MessageBox.']] },
        { t: 'def', term: 'Event', def: 'A signal that informs an application that something important has occurred. For example, when a user clicks a control, the form can raise a Click event and call a procedure that handles the event. Form events include click, double click, close, load, resize, etc.', simple: 'Something that happens (click, load) that your code can react to.', grp: 'pme' },
        { t: 'code', lang: 'vb', title: 'Default Form Load event handler (slides 9–10)', code: 'Private Sub Form1_Load(sender As Object, e As EventArgs) Handles MyBase.Load\n    \'event handler code goes here\nEnd Sub', explain: [[1, 'Handles MyBase.Load indicates that Form1_Load() handles the Load event. Put initialization code (variables, properties) here. The name Form1_Load is the default but can be changed.']] },
        { t: 'note', x: 'Double-clicking the form in the designer generates the Form1_Load handler; the code window lists all events of the Form control.' }
      ]
    },
    {
      id: 'oop3-2', title: 'Basic Controls', ref: { f: 'w4', p: '11-14' }, pri: ['memorize', 'exam'],
      blocks: [
        { t: 'p', x: 'VB.Net provides a huge variety of controls that help you to create rich user interfaces. Functionalities of all these controls are defined in the respective control classes, which are defined in the System.Windows.Forms namespace.' },
        { t: 'table', title: 'Commonly used controls (slides 12–14)', match: true, head: ['Control', 'Description'], rows: [['Forms', 'The container for all the controls that make up the user interface'], ['TextBox', 'Represents a Windows text box control'], ['Label', 'Represents a standard Windows label'], ['Button', 'Represents a Windows button control'], ['ListBox', 'Represents a Windows control to display a list of items'], ['ComboBox', 'Represents a Windows combo box control'], ['RadioButton', 'Enables the user to select a single option from a group of choices when paired with other RadioButton controls'], ['CheckBox', 'Represents a Windows CheckBox'], ['PictureBox', 'Represents a Windows picture box control for displaying an image'], ['ProgressBar', 'Represents a Windows progress bar control'], ['ScrollBar', 'Implements the basic functionality of a scroll bar control'], ['DateTimePicker', 'Allows the user to select a date and a time and to display them with a specified format']] }
      ]
    },
    {
      id: 'oop3-3', title: 'Form Properties', ref: { f: 'w4', p: '15-22' }, pri: ['memorize', 'exam'],
      blocks: [
        { t: 'p', x: 'Slides 15–16 show the appearance of forms and the Properties window for Form1 (System.Windows.Forms.Form). Slides 17–22 list the form properties below.' },
        { t: 'table', title: 'Form properties (slides 17–22)', match: true, head: ['Property', 'Description'], rows: [
          ['AcceptButton', 'The button automatically clicked when the user presses the ENTER key'], ['ActiveForm', 'Returns the currently active form in the application'], ['ActiveMdiChild', 'Returns the currently active multiple-document interface (MDI) child window'], ['AllowDrop', 'Whether the form will accept data that the user drags onto it'], ['AutoScale', 'Whether the form adjusts to fit the font used and scales its controls'], ['AutoScroll', 'Whether the form enables autoscrolling'], ['AutoSizeMode', 'The mode by which the form automatically resizes itself'],
          ['BackColor', 'Sets the background color'], ['BackgroundImage', 'The background image of a form'], ['CancelButton', 'The button control that is clicked when the user presses the ESC key'], ['ClientSize', 'The size of the client area of the form'], ['ControlBox', 'Whether a control box is displayed in the caption bar of the form'], ['Cursor', 'The mouse cursor when the mouse is over the form'], ['DialogResult', 'The dialog result for the form'], ['Font', 'The text font in the form'],
          ['ForeColor', 'The foreground color of the form'], ['FormBorderStyle', 'The border style of the form'], ['Height', 'The form\'s height (in pixels)'], ['Icon', 'The icon for the form'], ['IsMdiChild', 'Whether the form is a multiple-document interface (MDI) child form'], ['IsMdiContainer', 'Whether the form is a container for MDI child forms'], ['Location', 'Coordinates of the upper-left corner of the form relative to the upper-left corner of the screen'],
          ['MaximizeBox', 'Whether the Maximize button is displayed in the caption bar'], ['MaximumSize', 'The maximum size the form can be resized to'], ['MdiChildren', 'An array of forms that represent the MDI child forms parented to this form'], ['MdiParent', 'The current MDI parent form of this form'], ['Menu', 'The menu that is displayed in the form'], ['MinimizeBox', 'Whether the Minimize button is displayed in the caption bar'],
          ['MinimumSize', 'The minimum size the form can be resized to'], ['Modal', 'Whether this form is displayed modally'], ['Name', 'The name of the form'], ['Opacity', 'The opacity level of the form'], ['OwnedForms', 'An array of Form objects owned by this form'], ['Owner', 'The form that owns this form'], ['ShowInTaskbar', 'Whether the form is displayed in the Windows taskbar'], ['Size', 'The size of the form'],
          ['StartPosition', 'The starting position of the form at run time'], ['Text', 'The text in the title bar'], ['TopMost', 'Whether the form should be displayed as a topmost form'], ['TransparencyKey', 'The color that will represent transparent areas of the form'], ['Visible', 'Whether the form is visible'], ['Width', 'The width of the form (in pixels)'], ['WindowState', 'The form\'s window state']
        ] },
        { t: 'note', x: 'High-priority pairs to memorize: AcceptButton ↔ ENTER key, CancelButton ↔ ESC key, Text ↔ title bar, StartPosition ↔ starting position at run time, Opacity ↔ transparency level.' }
      ]
    },
    {
      id: 'oop3-4', title: 'Tab Order, Button Example, Anchoring and Docking', ref: { f: 'w4', p: '23-29' }, pri: ['understand', 'application'],
      blocks: [
        { t: 'def', term: 'TabIndex', def: 'A tab index can consist of any valid integer greater than or equal to zero, lower numbers being earlier in the tab order. If more than one control on the same parent control has the same tab index, the z-order of the controls determines the order to cycle through the controls.', simple: 'The order in which the Tab key moves between controls.', grp: 'tab' },
        { t: 'def', term: 'TabStop', def: 'For a control to be included in the tab order, its TabStop property must be set to True.', simple: 'Whether Tab can land on this control.', grp: 'tab' },
        { t: 'code', lang: 'vb', title: 'Adding a Button and setting common properties (slide 25)', code: '\' Add a button to a form and set some of its common properties.\nPrivate Sub AddMyButton()\n    \' Create a button and add it to the form.\n    Dim button1 As New Button()\n\n    \' Anchor the button to the bottom right corner of the form\n    button1.Anchor = AnchorStyles.Bottom Or AnchorStyles.Right\n\n    \' Assign a background image.\n    button1.BackgroundImage = imageList1.Images(0)\n\n    \' Specify the layout style of the background image. Tile is the default.\n    button1.BackgroundImageLayout = ImageLayout.Center\n\n    \' Make the button the same size as the image.\n    button1.Size = button1.BackgroundImage.Size\n\n    \' Set the button\'s TabIndex and TabStop properties.\n    button1.TabIndex = 1\n    button1.TabStop = True\n\n    \' Add a delegate to handle the Click event.\n    AddHandler button1.Click, AddressOf Me.button1_Click\n\n    \' Add the button to the form.\n    Me.Controls.Add(button1)\nEnd Sub', explain: [[4, 'Creates a new Button object at run time.'], [7, 'Anchors to Bottom and Right so it keeps its relative position when the form is resized.'], [10, 'Uses the first image of an ImageList named imageList1.'], [16, 'Resizes the button to the image size.'], [19, 'TabIndex = 1 and TabStop = True put it in the tab order.'], [23, 'AddHandler connects the Click event to a handler at run time.'], [26, 'Me.Controls.Add places the button on the form.']] },
        { t: 'def', term: 'Anchor', def: 'The position a control has relative to the edges of the form. A textbox anchored to the left edge of a form will stay in the same position as the form is resized. The default anchor is Top, Left.', simple: 'Pins a control to chosen edges.', grp: 'ad' },
        { t: 'def', term: 'Dock', def: 'How much space you want the control to take up on the form. If you dock a control to the left of the form, it will stretch itself to the height of the form, but its width will stay the same. Docking is similar to anchoring, but the control fills a certain area of the form.', simple: 'Makes a control fill an edge (or the whole form).', grp: 'ad' },
        { t: 'steps', title: 'Anchoring activity (slides 27–28)', items: ['Start a new Windows project. Add two textboxes and set the MultiLine property of both to True. Change the height of the boxes.', 'Click TextBox1 and locate the Anchor property in the Properties box.', 'The default is to anchor the control to the Top, Left edge of the form. Click the arrow to reveal the drop-down and choose edges.', 'Run the form and resize it to see the effect.'] },
        { t: 'steps', title: 'Docking activity (slide 29)', items: ['Click one of your textboxes and locate the Dock property.', 'Click the arrow to reveal the drop-down box and pick an edge (or Fill).', 'Run and resize the form: the docked control fills that area.'] }
      ]
    }
  ]
});

SM.addLesson('oop', {
  id: 'oop4', n: 'Week 5', title: 'Data Handling',
  ref: { f: 'w5', p: '1-40' },
  obj: ['Differentiate Types of Variables.', 'Explain different uses of Variables.', 'Define Constant, Modifiers, Statement and Directives.', 'Enumerate Visual Basic Operators and Data types.'],
  summary: 'Variables store values in memory locations with unique names. VB offers data types (String, Char, Decimal, Double, Single, Short, Integer, Long, Boolean, Byte, Date, Object) with different memory sizes. Names must start with a letter and may contain letters, digits and underscores (no spaces, periods or reserved words; not case-sensitive). Declare local variables with Dim, module-level with Private, constants with Const. Scope levels: namespace, module, local, block. Convert numbers to strings with ToString("N2"/"C2"/"N0"); implicit conversion widens automatically; explicit conversion (casting) uses Convert; Parse converts strings to numbers. Arithmetic operators include ^, \\ and Mod, evaluated by precedence.',
  quick: [
    'Variables: store data values not stored in files; used in formulas; represent memory locations; have unique names.',
    'Business data types: String, Decimal, Single, Integer (most used).',
    'Bytes: Char 2, Decimal 16, Double 8, Single 4, Short 2, Integer 4, Long 8, Boolean 2, Byte 1, Date 8, Object 4, String varies.',
    'Naming: letters, digits, underscore; must begin with a letter; no spaces or periods; not reserved words; not case sensitive; up to 16,383 characters.',
    'Dim = local (inside procedure); Private = module-level; Const = constant (must have initial value).',
    'Intrinsic constants (predefined, e.g. Color.Red) vs named constants (defined with Const).',
    'Type characters: D Decimal, R Double, I Integer, L Long, S Short, F Single. Default: whole → Integer, fractional → Double.',
    'Scope: Namespace (Public Shared), Module-level (Private), Local (Dim), Block (Dim, rare).',
    'ToString("N2") number with 2 decimals; ("C2") currency with 2 decimals; ("N0") no decimals.',
    'Implicit conversion = narrower → wider automatically; explicit conversion (casting) = Convert.ToXxx; Parse converts string → number.',
    'Operators: + - * / ^ (exponent, Double result) \\ (integer division) Mod (remainder).',
    'Precedence: parentheses, exponentiation, multiplication & division, integer division, modulus, addition & subtraction.',
    'Compound assignment: += (accumulate), -= (decrement).'
  ],
  misc: [
    'Numbers not used in computations (SSN, customer number) should be String, not numeric.',
    'Constants must have an initial value; variables do not.',
    'Fractional values are rounded when converting to Integer with Convert.',
    'TotalInteger, TOTALINTEGER and totalinteger are the SAME name (VB is not case-sensitive).',
    '130 \\ 60 = 2 (remainder discarded); 500 Mod 60 = 20.'
  ],
  subs: [
    {
      id: 'oop4-1', title: 'Variables and Data Types', ref: { f: 'w5', p: '3-10' }, pri: ['definition', 'memorize', 'exam'],
      blocks: [
        { t: 'def', term: 'Variables', def: 'Provide a means to store data values that are not stored in files; support the computation of values through their use in formulas in assignment statements; represent locations in a computer\'s memory; are assigned a unique name for reference when writing code.', simple: 'Named memory boxes whose contents can change.' },
        { t: 'p', x: 'Values are stored to memory locations; the stored values can vary over time. Each memory location is assigned a unique variable name that is used to reference the location (e.g., StudentNameString → "John Smith", TuitionDueDecimal → 155.63).' },
        { t: 'table', title: 'VB data types (slides 7–8)', match: true, head: ['Data Type', 'Description of data stored', 'Bytes'], rows: [
          ['String', 'Alphanumeric data: letters, digits not treated as numbers, special characters', 'Size varies'],
          ['Char', 'Single Unicode characters (supports any international language)', '2'],
          ['Decimal', 'Decimal numeric values – often used to store dollars/cents', '16'],
          ['Double', 'Double-precision numeric values with 14 digits of accuracy', '8'],
          ['Single', 'Single-precision numeric values with 6 digits of accuracy', '4'],
          ['Short', 'Whole numeric values in the range -32,768 to 32,767', '2'],
          ['Integer', 'Whole numeric values in the range -2,147,483,648 to +2,147,483,647', '4'],
          ['Long', 'Whole numeric values that are very, very large', '8'],
          ['Boolean', 'True or False', '2'],
          ['Byte', 'Binary data of values 0 to 255 – can store ASCII character code values', '1'],
          ['Date', 'Dates in the form 1/1/0001 to 12/31/9999', '8'],
          ['Object', 'Data of any type', '4']
        ] },
        { t: 'list', title: 'Categories in the data type table', items: ['Text Data Storage (String, Char)', 'Numeric Data Storage – Fixed Point (Decimal)', 'Numeric Data Storage – Floating Point (Double, Single)', 'Numeric Data Storage – Whole Numbers (Short, Integer, Long)', 'Special Data Types (Boolean, Byte, Date, Object)'], enumQ: false },
        { t: 'table', title: 'Business data examples (slides 9–10)', match: true, head: ['Data', 'Data type', 'Reason'], rows: [['Customer Name', 'String', 'Stores alphabetic characters'], ['Social Security Number', 'String', 'Numbers that are not used in computations'], ['Customer Number', 'String', 'Numbers that are not used in computations'], ['Balance Due', 'Decimal', 'Used in calculations; needs a decimal point for dollars and cents'], ['Quantity in Inventory', 'Integer or Short', 'Usually a whole number; depends on how large'], ['Sales Tax Rate', 'Single or Decimal', 'Stores a percentage value; also used for scientific calculations']] },
        { t: 'note', x: 'Most business applications primarily use String, Decimal, Single, and Integer data types.' }
      ]
    },
    {
      id: 'oop4-2', title: 'Naming Rules and Declaring Variables and Constants', ref: { f: 'w5', p: '11-19' }, pri: ['memorize', 'exam'],
      blocks: [
        { t: 'list', title: 'Naming Rules for Variables and Constants', items: ['Names can include letters, digits, and the underscore, but must begin with a letter.', 'Names cannot contain spaces or periods.', 'Names cannot be VB reserved words such as LET, PRINT, DIM, or CONST.', 'Names are not case sensitive (TotalInteger, TOTALINTEGER, and totalinteger are equivalent).', 'A name can be as long as you want (the actual limit is 16,383 characters).'] },
        { t: 'def', term: 'Dim statement', def: 'Used to declare variables and constants inside a procedure — these are local variables. The Dim statement needs to specify a variable/constant name and data type; specifying an initial value for a variable is optional.', simple: 'Declares a local variable: Dim name As Type.', grp: 'decl' },
        { t: 'def', term: 'Private statement (module-level)', def: 'Used to declare variables that are module-level (outside of a Sub procedure, usually just after the Public Class statement).', simple: 'Declares a variable visible to the whole form.', grp: 'decl' },
        { t: 'code', lang: 'vb', title: 'Declaring variables (slide 14)', code: 'Dim StudentNameString As String\nDim CountStudentsInteger As Integer\nDim AccountBalanceDecimal As Decimal = 100D\n\n\' More than one variable in a Dim statement\nDim StudentNameString, MajorString As String\nDim SubtotalDecimal, TotalDecimal, TaxAmountDueDecimal As Decimal', explain: [[3, 'Initial value 100 with the D (Decimal) type character.'], [6, 'Two String variables in one statement.']] },
        { t: 'def', term: 'Constant', def: 'A value stored to a memory location that cannot change during program execution; constant values are generally fixed over time (e.g., sales tax rate). Declared with the Const statement and must have an initial value.', simple: 'A named value that never changes while the program runs.', grp: 'const' },
        { t: 'def', term: 'Intrinsic Constants', def: 'Constants defined as enumerations such as Color.Red and Color.Blue; called intrinsic because they are predefined in VB and always exist for your use.', simple: 'Built-in constants provided by VB.', grp: 'const' },
        { t: 'def', term: 'Named Constants', def: 'Constants you define with a Const statement; they are specific to your programming application.', simple: 'Constants you create yourself.', grp: 'const' },
        { t: 'code', lang: 'vb', title: 'Named constant examples (slides 17–18)', code: 'Const SALES_TAX_RATE_SINGLE As Single = 0.0725F\nConst BIG_STATE_NAME_STRING As String = "Alaska"\nConst TITLE_STRING As String = "Data Entry Error"\nConst MAX_SIZE_INTEGER As Integer = 4000\n\' Two double-quote marks store a quote inside a string:\nConst COURSE_TITLE_STRING As String = """Programming Visual Basic"""', explain: [[1, 'F marks the literal as Single.'], [2, 'String constants go inside double quotes.'], [6, 'Typing two double quotes together stores a quote character.']] },
        { t: 'list', title: 'Rules for numeric constants', items: ['You can use numbers, a decimal point, and a plus (+) or minus (-) sign.', 'Do not include special characters such as a comma, dollar sign, or other special characters.', 'Numeric constants do NOT use double-quote marks.'] },
        { t: 'table', title: 'Literal type characters (slide 19)', match: true, head: ['Data type', 'Character', 'Example'], rows: [['Decimal', 'D', '40.45D'], ['Double', 'R', '12576.877R'], ['Integer', 'I', '47852I'], ['Long', 'L', '9888444222L'], ['Short', 'S', '2588S'], ['Single', 'F', '0.0725F']] },
        { t: 'note', x: 'If you do not use a type character, a whole number is assumed to be Integer and a fractional value is assumed to be Double.' },
        { t: 'src', x: 'Slide 18 prints the quote example as ""Programming Visual Basic"" — to store the quote marks the full literal needs three quotes on each side: """Programming Visual Basic""".' }
      ]
    },
    {
      id: 'oop4-3', title: 'Scope of Variables and Constants', ref: { f: 'w5', p: '20-25' }, pri: ['definition', 'comparison', 'exam'],
      blocks: [
        { t: 'def', term: 'Scope', def: 'The finite lifetime and visibility of each variable (or constant). The variable lifetime is how long the variable exists before the operating system garbage-collects the memory allocated to the stored value.', simple: 'Where a variable can be used and how long it lives.' },
        { t: 'table', title: 'Four levels of scope', match: true, head: ['Level', 'Declared with', 'Visible in'], rows: [['Namespace', 'Public Shared (instead of Dim)', 'The entire project — any procedure in any form; memory released when the application terminates'], ['Module-level', 'Private (Const for constants)', 'Any procedure on a specific form — not visible to other forms; created when the form loads, kept until it unloads'], ['Local', 'Dim (Const for constants)', 'Only within a single procedure; "uncreated" when End Sub executes; recreated each time'], ['Block', 'Dim (Const for constants)', 'Only a small portion of a procedure — rarely created']] },
        { t: 'note', x: 'Use module-level variables when the values stored in them are used in more than one procedure (click event or other).' },
        { t: 'code', lang: 'vb', title: 'Where to declare module-level vs local (slide 25)', code: "Public Class Books\n    'Declare module-level variables and constants\n    Private TotalQuantityInteger As Integer\n    Private TotalSalesDecimal As Decimal\n\n    Private Sub ComputeButton_Click(ByVal sender As System.Object, ByVal e As System.EventArgs) Handles ComputeButton.Click\n        Try\n            'Declare constants\n            Const SALES_TAX_RATE_SINGLE As Single = 0.0725\n            'Declare variables\n            Dim SubtotalDecimal, SalesTaxDecimal, TotalDueDecimal As Decimal\n            Dim PriceDecimal As Decimal = Decimal.Parse(PriceTextBox.Text, Globalization.NumberStyles.Currency)\n            Dim QuantityInteger As Integer = Integer.Parse(QuantityTextBox.Text, Globalization.NumberStyles.Number)\n            '...",
          explain: [[3, 'Module-level: declared with Private, outside any Sub, after Public Class.'], [9, 'A local constant.'], [11, 'Local variables declared but not assigned have initial values of zero.'], [12, 'Two local variables declared and assigned values using Parse.']] }
      ]
    },
    {
      id: 'oop4-4', title: 'Converting Data Types', ref: { f: 'w5', p: '26-31' }, pri: ['process', 'exam'],
      blocks: [
        { t: 'def', term: 'ToString method', def: 'Converts numeric values to string so they can be stored in the Text property of a TextBox. Format codes: N2 = number with 2 digits to the right of the decimal, C2 = currency with 2 digits, N0 = no digits to the right (N zero).', simple: 'Turns a number into formatted text.', grp: 'conv' },
        { t: 'code', lang: 'vb', title: 'ToString formats (slide 27)', code: 'SubtotalTextBox.Text = SubtotalDecimal.ToString("N2")\nSalesTaxTextBox.Text = SalesTaxDecimal.ToString("C2")\nQuantityTextBox.Text = QuantityInteger.ToString("N0")' },
        { t: 'def', term: 'Implicit Conversion', def: 'Conversion by VB from a narrower to wider data type (less memory to more memory); done automatically as there is no danger of losing any precision. Example: an Integer (4 bytes) is converted to a Double (8 bytes): BiggerNumberDouble = SmallerNumberInteger', simple: 'Automatic widening conversion.', grp: 'conv' },
        { t: 'def', term: 'Explicit Conversion (Casting)', def: 'Used to convert between numeric data types that do not support implicit conversion, using the Convert method. Fractional values are rounded when converting to integer.', simple: 'You convert on purpose with Convert.ToXxx.', aka: ['Casting'], grp: 'conv' },
        { t: 'table', title: 'Table 3.3 — Convert methods (slide 30)', match: true, head: ['Target type', 'Statement'], rows: [['Decimal', 'NumberDecimal = Convert.ToDecimal(ValueSingle)'], ['Single', 'NumberSingle = Convert.ToSingle(ValueDecimal)'], ['Double', 'NumberDouble = Convert.ToDouble(ValueDecimal)'], ['Short', 'NumberShort = Convert.ToInt16(ValueSingle)'], ['Integer', 'NumberInteger = Convert.ToInt32(ValueSingle)'], ['Long', 'NumberLong = Convert.ToInt64(ValueDouble)']] },
        { t: 'def', term: 'Parse method', def: 'Used to convert a string to a number (e.g., the value in a TextBox control).', simple: 'Text → number.', grp: 'conv' },
        { t: 'p', x: 'Performing calculations — VB uses a wider data type when calculations include unlike data types. Example: AverageSaleDecimal = TotalSalesDecimal / CountInteger produces a decimal result. Summary rule: use the Convert method to convert a type of number to a different type of number.' }
      ]
    },
    {
      id: 'oop4-5', title: 'Arithmetic Operators, Precedence and Assignment', ref: { f: 'w5', p: '32-39' }, pri: ['formula', 'memorize', 'exam'],
      blocks: [
        { t: 'table', title: 'Arithmetic operators (slide 32)', match: true, head: ['Operator', 'Operation'], rows: [['+', 'Addition'], ['-', 'Subtraction'], ['*', 'Multiplication'], ['/', 'Division'], ['^', 'Exponentiation'], ['\\', 'Integer Division'], ['Mod', 'Modulus Division']] },
        { t: 'def', term: 'Exponentiation (^)', def: 'Raises a number to the specified power; the result produced is data type Double. Example: ValueSquaredDouble = NumberDecimal ^ 2', simple: 'Power: 2 ^ 3 = 8.', grp: 'arith' },
        { t: 'def', term: 'Integer Division (\\)', def: 'Divides one integer by another leaving an integer result and discarding the remainder, if any. Example: if MinutesInteger = 130, HoursInteger = MinutesInteger \\ 60 returns 2.', simple: 'Division that drops the remainder: 130 \\ 60 = 2.', grp: 'arith' },
        { t: 'def', term: 'Modulus Division (Mod)', def: 'Returns the remainder of a division operation. Example: with MinutesInteger = 500, MinutesInteger Mod 60 returns 20 — can be used to calculate overtime minutes.', simple: 'Remainder: 500 Mod 60 = 20.', grp: 'arith' },
        { t: 'src', x: 'Slide 35 says "Using the same value for MinutesInteger = 500" although the previous slide used 130. 500 Mod 60 = 20 is correct for 500 (for 130, 130 Mod 60 = 10).' },
        { t: 'list', title: 'Order of Precedence (slide 36)', ord: true, items: ['Values enclosed inside parentheses', 'Exponentiation', 'Multiplication and Division', 'Integer Division', 'Modulus Division', 'Addition and Subtraction'] },
        { t: 'def', term: 'Assignment operator (=)', def: 'The equal sign means store the value of the expression on the right side to the memory variable named on the left side. Examples: ItemValueDecimal = QuantityInteger * PriceDecimal; HoursWorkedSingle = MinutesWorkedSingle / 60F', simple: 'Right side is computed, then stored in the left variable.' },
        { t: 'code', lang: 'vb', title: 'Compound assignment (slides 38–39)', code: 'TotalSalesDecimal += SaleAmountDecimal\n\' same as\nTotalSalesDecimal = TotalSalesDecimal + SaleAmountDecimal\n\nCountInteger -= 1\n\' same as\nCountInteger = CountInteger - 1', explain: [[1, '+= accumulates a value (it gets bigger and BIGGER).'], [5, '-= decrements or counts backwards.']] }
      ]
    }
  ]
});

SM.addLesson('oop', {
  id: 'oop5', n: 'Week 6', title: 'The Selection and Repetition Structure',
  ref: { f: 'w6', p: '1-48' },
  obj: ['Identify different conditional statements.', 'Demonstrate how to use If, If Else, and If ElseIf Else statements.', 'Organize different looping statements.', 'Describe For Next loop, Do While loop, While loop and nested control structures.', 'Use Date and Time and Exit and Continue statements.'],
  summary: 'Decision statements (If…Then, If…Then…Else, If…Then…ElseIf, nested If, Select Case) choose which statements run based on conditions built with relational operators (>, <, =, <>, >=, <=) and logical operators (And, Or, Xor, Not, short-circuit AndAlso/OrElse). Strings can be compared and tested (String.Empty, ToUpper/ToLower, IsNumeric, Length, Trim). Loops repeat statements: Do While, Do Until and For…Next; loops can be nested. Date and time functions format and compare dates.',
  quick: [
    'If statement implements branching logic based on a testable condition; True branch = Then, False branch = Else.',
    'Rules: block If ends with End If; Then on the same line as If; Else and End If on lines by themselves; Else is optional; VB auto-indents 4 spaces.',
    'Relational operators: > < = <> >= <= (binary — two operands); used in Boolean expressions (True/False).',
    'Math operators are evaluated before relational operators.',
    'Flag = Boolean variable that signals when some condition exists (If blnQuotaMet Then …).',
    'Select Case: single test expression listed once; Case Else runs if none match.',
    'And (both true), Or (one or both), Xor (exactly one), Not (reverses).',
    'AndAlso / OrElse = short-circuit evaluation (skip the second expression when not needed).',
    'Logical precedence: Not, And, Or, Xor.',
    'String.Empty = empty string; ToUpper/ToLower return new strings; IsNumeric tests for numbers; Length counts characters; TrimStart/TrimEnd/Trim remove spaces.',
    'Loop = repetition structure; each repetition = iteration. Do While, Do Until, For…Next.',
    'Nested loop = a loop inside another loop (clock example).'
  ],
  misc: [
    'With And, if the first expression is False the whole expression is False — AndAlso skips the second one.',
    'Then must be on the SAME line as If.',
    'ToUpper/ToLower do NOT change the original string.',
    '"123abc" is not numeric — IsNumeric returns False.'
  ],
  subs: [
    {
      id: 'oop5-1', title: 'If…Then…Else Decision Statements', ref: { f: 'w6', p: '3-8' }, pri: ['memorize', 'process', 'exam'],
      blocks: [
        { t: 'def', term: 'If statement', def: 'Implements branching logic based on a testable condition. The True branch corresponds to the keyword Then and the False branch corresponds to the keyword Else; End If closes the statement. You can code an unlimited number of statements inside either branch.', simple: 'Run one block if the condition is true, another if false.', grp: 'dec' },
        { t: 'code', lang: 'vb', title: 'Pseudo code (slide 4)', code: 'If Weather = Warm Then\n    Go golfing\n    Mow the grass\n    Sit on the porch\nElse\n    Read a book\n    Drink hot chocolate\nEnd If' },
        { t: 'def', term: 'Pseudo code', def: 'A combination of VB and English to help you organize program logic.', simple: 'Plain-English draft of code.', grp: 'plan' },
        { t: 'def', term: 'Program flowchart', def: 'A logic diagram that can also help you organize program logic.', simple: 'A drawing of the program\'s logic.', grp: 'plan' },
        { t: 'def', term: 'If…Then…ElseIf statement', def: 'Allows for an entire series of possible choices.', simple: 'Checks conditions one after another until one is true.', grp: 'dec' },
        { t: 'code', lang: 'vb', title: 'ElseIf pseudo code (slide 5)', code: 'If it is very cold Then\n    Wear a coat\nElseIf it is chilly Then\n    Wear a light jacket\nElseIf it is windy Then\n    Wear a windbreaker\nElseIf it is hot Then\n    Wear no jacket\nEnd If' },
        { t: 'code', lang: 'vb', title: 'General format of the Block If (slides 6–7)', code: 'If expression Then\n    statement\n    \' (more statements may follow)\nElse\n    statement\n    \' (more statements may follow)\nEnd If', explain: [[1, 'If the expression is True, execute the statements between If…Then and Else.'], [4, 'If the expression is False, execute the statements between Else and End If.']] },
        { t: 'list', title: 'Rules for the block If statement', items: ['A block If statement must always end with an End If statement.', 'The keyword Then must appear on the same line as the word If.', 'The keywords Else and End If must appear on lines by themselves.', 'The Else branch is optional — only use an Else statement if there is a False branch.', 'Visual Basic automatically indents 4 spaces inside the True and False branches.'] }
      ]
    },
    {
      id: 'oop5-2', title: 'Relational Operators, Boolean Expressions and Flags', ref: { f: 'w6', p: '9-14' }, pri: ['memorize', 'exam'],
      blocks: [
        { t: 'def', term: 'Relational operator', def: 'Determines if a specific relationship exists between two values; usually a condition is formed using a relational operator. Relational operators are binary — they use two operands.', simple: 'Compares two values.' },
        { t: 'table', title: 'Relational operators (slide 9)', match: true, head: ['Operator', 'Meaning'], rows: [['>', 'Greater than'], ['<', 'Less than'], ['=', 'Equal to'], ['<>', 'Not equal to'], ['>=', 'Greater than or equal to'], ['<=', 'Less than or equal to']] },
        { t: 'def', term: 'Boolean expression', def: 'An expression using relational operators that yields a True or False result, e.g. length > width, size <= 10.', simple: 'A question with a True/False answer.' },
        { t: 'code', lang: 'vb', title: 'If…Then examples (slide 11)', code: 'If decSales > 50000 Then\n    MessageBox.Show("You\'ve earned a bonus!")\n    decCommissionRate = 0.12\n    intDaysOff = intDaysOff + 1\nEnd If' },
        { t: 'code', lang: 'vb', title: 'Relational with math operators (slide 12)', code: 'If intX + intY > intA - intB Then\n    lblMessage.Text = "It is true!"\nEnd If\n\n\' Clearer with parentheses:\nIf (intX + intY) > (intA - intB) Then\n    lblMessage.Text = "It is true!"\nEnd If', explain: [[1, 'Math operators are evaluated before relational operators: intX + intY and intA - intB are computed first.']] },
        { t: 'code', lang: 'vb', title: 'Function calls with relational operators (slide 13)', code: 'If CInt(txtInput.Text) < 100 Then\n    lblMessage.Text = "It is true!"\nEnd If', explain: [[1, 'The return value of CInt is compared with 100.']] },
        { t: 'def', term: 'Flag', def: 'A Boolean variable that signals when some condition exists in the program. Since it is already True or False, it can be the condition of an If…Then statement without an = operator.', simple: 'A True/False variable used as a signal.' },
        { t: 'code', lang: 'vb', title: 'Using a Boolean flag (slide 14)', code: 'If blnQuotaMet Then\n    lblMessage.Text = "You have met your sales quota"\nEnd If' },
        { t: 'src', x: 'Slide 10 shows "IF GRD >65.4 OR GRD < 69.5 then GRD = 2.75". With OR this condition is true for every grade (every number is either above 65.4 or below 69.5); a range test needs AND (GRD > 65.4 AND GRD < 69.5).' }
      ]
    },
    {
      id: 'oop5-3', title: 'Nested If and Select Case', ref: { f: 'w6', p: '15-20' }, pri: ['process', 'application'],
      blocks: [
        { t: 'def', term: 'Nested If', def: 'If statements within If statements, which create a more complex decision structure. Any type of statement may be used inside the Then, Else, or ElseIf statements of an If — including other If statements.', simple: 'An If inside another If.', grp: 'dec' },
        { t: 'code', lang: 'vb', title: 'Examining the nested If statement (slide 16)', code: 'If dblSalary > 30000 Then\n    If intYearsOnJob > 2 Then\n        lblMessage.Text = "Applicant qualifies."\n    Else\n        lblMessage.Text = "Applicant does not qualify."\n    End If\nElse\n    If intYearsOnJob > 5 Then\n        lblMessage.Text = "Applicant qualifies."\n    Else\n        lblMessage.Text = "Applicant does not qualify."\n    End If\nEnd If', explain: [[1, 'Outer test: salary above 30000?'], [2, 'High salary: needs more than 2 years on the job.'], [8, 'Lower salary: needs more than 5 years on the job.']] },
        { t: 'def', term: 'Select Case', def: 'Similar to If…Then…ElseIf — performs a series of tests and conditionally executes the first true condition. Different in that a single test expression is evaluated and listed once, and the possible values are listed with their conditional statements. Case Else may be included and executed if none of the values match.', simple: 'Pick a block based on the value of one expression.', grp: 'dec' },
        { t: 'code', lang: 'vb', title: 'Select Case general format (slide 19)', code: 'Select Case TestExpression\n    [Case ExpressionList\n        [one or more statements]]\n    [Case ExpressionList\n        [one or more statements]]\n    \' Case statements may be repeated as many times as necessary.\n    [Case Else\n        [one or more statements]]\nEnd Select' },
        { t: 'code', lang: 'vb', title: 'Select Case example (slide 20)', code: 'Select Case CInt(txtInput.Text)\n    Case 1\n        MessageBox.Show("Day 1 is Monday.")\n    Case 2\n        MessageBox.Show("Day 2 is Tuesday.")\n    Case 3\n        MessageBox.Show("Day 3 is Wednesday.")\n    Case 4\n        MessageBox.Show("Day 4 is Thursday.")\n    Case 5\n        MessageBox.Show("Day 5 is Friday.")\n    Case 6\n        MessageBox.Show("Day 6 is Saturday.")\n    Case 7\n        MessageBox.Show("Day 7 is Sunday.")\n    Case Else\n        MessageBox.Show("That value is invalid.")\nEnd Select' },
        { t: 'src', x: 'Slide 15 shows an Excel-style nested IF for grades; it contains AH17>=97.5 twice (the 2.5 branch should be a lower cut-off, e.g. 79.5). It is shown on the slide as an illustration of nesting, not VB syntax.' }
      ]
    },
    {
      id: 'oop5-4', title: 'Logical Operators and Short-Circuit Evaluation', ref: { f: 'w6', p: '21-33' }, pri: ['memorize', 'exam', 'formula'],
      blocks: [
        { t: 'p', x: 'Visual Basic provides logical operators that can combine multiple Boolean expressions into a compound expression.' },
        { t: 'table', title: 'Visual Basic logical operators (slide 21)', match: true, head: ['Operator', 'Effect'], rows: [['And', 'Both expressions must be true for the overall expression to be true'], ['Or', 'One or both expressions must be true for the overall expression to be true'], ['Xor', 'One expression (not both) must be true; if both are true or both are false, the result is false'], ['Not', 'Reverses the logical value of an expression']] },
        { t: 'tt', title: 'And truth table (slide 23)', expr: 'p & q', labels: ['Expression 1', 'Expression 2'] },
        { t: 'tt', title: 'Or truth table (slide 26)', expr: 'p | q', labels: ['Expression 1', 'Expression 2'] },
        { t: 'tt', title: 'Xor truth table (slide 29)', expr: 'p xor q', labels: ['Expression 1', 'Expression 2'] },
        { t: 'tt', title: 'Not truth table (slide 30)', expr: '~p', labels: ['Expression'] },
        { t: 'code', lang: 'vb', title: 'Examples (slides 22, 26, 29, 30)', code: 'If intTemperature < 20 And intMinutes > 12 Then\n    lblMessage.Text = "The temperature is in the danger zone."\nEnd If\n\nIf intTemperature < 20 Or intTemperature > 100 Then\n    lblMessage.Text = "The temperature is in the danger zone."\nEnd If\n\nIf decTotal > 1000 Xor decAverage > 120 Then\n    lblMessage.Text = "You may try again."\nEnd If\n\nIf Not intTemperature > 100 Then\n    lblMessage.Text = "You are below the maximum temperature."\nEnd If' },
        { t: 'def', term: 'Short-circuit evaluation', def: 'Skipping the evaluation of the second expression when the result is already known from the first: with And, if the first expression is false the whole is false (use AndAlso); with Or, if the first expression is true the whole is true (use OrElse).', simple: 'Stop early when the answer is already decided.' },
        { t: 'def', term: 'AndAlso', def: 'The Visual Basic operator that achieves short-circuit evaluation for And — if the first expression is False, the second is not evaluated.', simple: 'Short-circuit And.', grp: 'sc' },
        { t: 'def', term: 'OrElse', def: 'The Visual Basic operator that achieves short-circuit evaluation for Or — if the first expression is True, the second is not evaluated.', simple: 'Short-circuit Or.', grp: 'sc' },
        { t: 'code', lang: 'vb', title: 'Short-circuit examples (slides 25, 28)', code: 'If dblX > 0 AndAlso CheckValue(dblX) Then\n    lblResult.Text = "Expression is True"\nElse\n    lblResult.Text = "Expression is False"\nEnd If\n\nIf dblX = 0 OrElse CheckValue(dblX) Then\n    lblResult.Text = "Expression is True"\nEnd If', explain: [[1, 'If dblX <= 0, CheckValue is NOT called and "Expression is False" is displayed.'], [7, 'If dblX = 0, CheckValue is NOT called and "Expression is True" is displayed.']] },
        { t: 'list', title: 'Precedence of logical operators (highest to lowest)', ord: true, items: ['Not', 'And', 'Or', 'Xor'] },
        { t: 'code', lang: 'vb', title: 'Precedence example (slide 32)', code: 'If x < 0 And y > 100 Or z = 50\n\' x < 0 And y > 100 is evaluated first, then  (result) Or z = 50\n\n\' To evaluate Or first, use parentheses:\nIf x < 0 And (y > 100 Or z = 50)' },
        { t: 'steps', title: 'Math, relational & logical operators: evaluate If x > a * 10 And y < b + 20 with a=5, b=7, x=100, y=30 (slide 33)', items: ['Math operators first: If x > 50 And y < 27', 'Relational operators: If True And False', 'Logical operators: False', 'Parentheses make it clear: If (x > (a * 10)) And (y < (b + 20))'] }
      ]
    },
    {
      id: 'oop5-5', title: 'Comparing, Testing and Working with Strings', ref: { f: 'w6', p: '34-40' }, pri: ['application', 'exam'],
      blocks: [
        { t: 'code', lang: 'vb', title: 'Comparing strings (slide 34)', code: 'strName1 = "Mary"\nstrName2 = "Mark"\nIf strName1 = strName2 Then\n    lblMessage.Text = " Names are the same"\nElse\n    lblMessage.Text = " Names are NOT the same"\nEnd If\n\nIf strMonth <> "October" Then\n    \' statement\nEnd If', out: ' Names are NOT the same' },
        { t: 'list', title: 'How are strings compared?', items: ['Characters are stored as numeric values; Visual Basic uses Unicode.', 'Unicode represents all letters of the alphabet, printable digits 0–9, punctuation symbols and special characters.', 'Letters (A, B, C) are arranged alphabetically — the numeric value of A is less than that of B.', 'Characters of each string are compared one by one until a difference is found.'], enumQ: false },
        { t: 'def', term: 'String.Empty', def: 'A predefined constant that represents an empty string — a string that contains no characters. Useful for determining whether the user has provided input for a required field.', simple: '"" — no characters.' },
        { t: 'code', lang: 'vb', title: 'Testing for no input (slide 36)', code: 'If txtInput.Text = String.Empty Then\n    lblMessage.Text = "Please enter a value"\nElse\n    \' The txtInput control contains input, so\n    \' perform an operation with it here.\nEnd If' },
        { t: 'def', term: 'ToUpper / ToLower', def: 'ToUpper results in a string with lowercase letters converted to uppercase; ToLower results in a string with uppercase letters converted to lowercase. The original string is not changed. Format: StringExpression.ToUpper() / StringExpression.ToLower()', simple: 'Return an upper/lower-case copy.', grp: 'strm' },
        { t: 'code', lang: 'vb', title: 'ToUpper and ToLower (slide 37)', code: 'strLittleWord = "Hello"\nstrBigWord = strLittleWord.ToUpper()   \' "HELLO"\n\nstrBigTown = "NEW YORK"\nstrLittleTown = strBigTown.ToLower()   \' "new york"' },
        { t: 'def', term: 'IsNumeric function', def: 'Accepts a string as an argument and returns True if the string contains a number.', simple: 'Checks if text is a valid number.', grp: 'strm' },
        { t: 'code', lang: 'vb', title: 'IsNumeric (slide 38)', code: 'Dim strNumber As String\nstrNumber = "576"\nIf IsNumeric(strNumber) \' Returns True\n\nstrNumber = "123abc"\nIf IsNumeric(strNumber) \' Returns False' },
        { t: 'def', term: 'Length property', def: 'A member of the String class that returns the number of characters in a string.', simple: 'How many characters.', grp: 'strm' },
        { t: 'code', lang: 'vb', title: 'Length (slide 39)', code: 'Dim strName As String = "Herman"\nDim intNumChars As Integer\nintNumChars = strName.Length    \' 6\n\nIf txtInput.Text.Length > 20 Then\n    lblMessage.Text = "Please enter no more than 20 characters."\nEnd If' },
        { t: 'table', title: 'Trimming spaces (slide 40)', match: true, head: ['Method', 'Removes', 'Example on " Hello "'], rows: [['TrimStart()', 'leading spaces', '"Hello "'], ['TrimEnd()', 'trailing spaces', '" Hello"'], ['Trim()', 'leading and trailing spaces', '"Hello"']] }
      ]
    },
    {
      id: 'oop5-6', title: 'Looping Statements and Nested Loops', ref: { f: 'w6', p: '41-46' }, pri: ['definition', 'process', 'exam'],
      blocks: [
        { t: 'def', term: 'Loop (repetition structure)', def: 'Causes one or more statements to repeat. Each repetition of the loop is called an iteration.', simple: 'Repeat code.', aka: ['Repetition structure'] },
        { t: 'def', term: 'Iteration', def: 'Each repetition of a loop.', simple: 'One pass through the loop.' },
        { t: 'list', title: 'Visual Basic has three types of loops (as listed on slide 41)', items: ['Do While', 'Do Until', 'For…Next'] },
        { t: 'p', x: 'The difference among them is how they control the repetition.' },
        { t: 'def', term: 'Do While loop', def: 'Has two important parts: a Boolean expression that is tested for a True or False value, and a statement or group of statements that is repeated as long as the Boolean expression is true (conditionally executed statements).', simple: 'Repeat while a condition stays True.', grp: 'loop' },
        { t: 'code', lang: 'vb', title: 'Do While example (slide 43)', code: 'Dim intCount As Integer = 0\nDo While intCount < 10\n    lstOutput.Items.Add("Hello")\n    intCount += 1\nLoop', out: '"Hello" added to lstOutput 10 times', explain: [[1, 'intCount initialized to 0.'], [2, 'The expression intCount < 10 is tested.'], [3, 'If True, "Hello" is added to the lstOutput items collection.'], [4, 'intCount increases by 1; then the expression is tested again until it becomes False.']] },
        { t: 'code', lang: 'vb', title: 'For…Next example (slide 44)', code: 'For intCount = 0 To 9\n    MessageBox.Show("Hello")\nNext', out: '"Hello" shown 10 times (intCount = 0 … 9)' },
        { t: 'list', title: 'For…Next steps (slide 44)', ord: true, items: ['The counter is set to the start value.', 'The counter is compared to the end value.', 'If the counter is less than or equal to the end value, the loop body (MessageBox.Show("Hello")) is executed; otherwise the loop is exited.', 'The counter is incremented by 1.', 'Go back to step 2 and repeat this sequence.'] },
        { t: 'src', x: 'Slide 44 shows the code For intCount = 0 To 9 but the step text says intCount is set to 1 and compared to 10 (copied from a 1 To 10 example). Either way the body runs 10 times.' },
        { t: 'def', term: 'Nested loop', def: 'A loop inside another loop. The hands of a clock make a good example: the hour hand makes 1 revolution for every 60 revolutions of the minute hand; the minute hand makes 1 revolution for every 60 revolutions of the second hand.', simple: 'Inner loop runs completely for each pass of the outer loop.' },
        { t: 'code', lang: 'vb', title: 'Nested loop example (slide 46)', code: 'For intHours = 0 To 23\n    lblHours.Text = intHours.ToString()\n    For intMinutes = 0 To 59\n        lblMinutes.Text = intMinutes.ToString()\n        For intSeconds = 0 To 59\n            lblSeconds.Text = intSeconds.ToString()\n        Next  \' Seconds (inner loop)\n    Next      \' Minutes (middle loop)\nNext          \' Hours (outer loop)', explain: [[1, 'Outer loop: 24 hours.'], [3, 'Middle loop: 60 minutes per hour.'], [5, 'Inner loop: 60 seconds per minute → 24 × 60 × 60 = 86,400 inner iterations.']] },
        { t: 'src', x: 'Slide 45 states "For every revolution of the hour hand the second hand makes 36,000 revolutions". With 60 × 60 the actual number is 3,600.' }
      ]
    },
    {
      id: 'oop5-7', title: 'Date and Time Functions', ref: { f: 'w6', p: '47' }, pri: ['application'],
      blocks: [
        { t: 'table', title: 'Date and time functions (slide 47)', match: true, head: ['Purpose', 'Code'], rows: [['Getting elements of a date converted to string', 'DateTime.Now.ToString("hh:mm tt dddd, dd MMMM yyyy")'], ['Getting date parts like week of year', 'DatePart(DateInterval.WeekOfYear, Now)'], ['Difference of two dates', 'DateDiff(DateInterval.Month, date1, date2)']] },
        { t: 'simple', x: 'In the format string: hh = hour, mm = minutes, tt = AM/PM, dddd = full day name, dd = day number, MMMM = full month name, yyyy = 4-digit year (supplementary explanation). The slide writes dateinterval.months; the VB enumeration member is DateInterval.Month.' }
      ]
    }
  ]
});
