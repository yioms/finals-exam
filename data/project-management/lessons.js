/* IS106 - IS Project Management | Source: IS106_WEEK-13_Project Communication, Tracking, and Reporting.ppsx (21 slides + speaker notes)
   The file is stored in the Downloads folder, outside the four original subject folders. */
SM.addSubject({
  id: 'pm',
  code: 'IS106',
  title: 'IS Project Management',
  short: 'IS Project Mgmt',
  folder: 'Downloads',
  color: 'rose',
  icon: 'calendar',
  files: {
    f1: { name: 'IS106_WEEK-13_Project Communication, Tracking, and Reporting.ppsx', kind: 'slide', pages: 21 }
  },
  description: 'Week 13: project metrics and KPIs, leading vs. lagging metrics, earned value basics, performance reporting, status and variance reports, information distribution and the project communication plan.'
});

SM.addLesson('pm', {
  id: 'pm1', n: 'Week 13', title: 'Project Communication, Tracking, and Reporting',
  ref: { f: 'f1', p: '1-21' },
  obj: [
    'Explain how project metrics are used to monitor an information systems project.',
    'Describe how project performance and progress should be reported.',
    'Identify effective methods for distributing project information to stakeholders.',
    'Recommend actions based on project performance data.'
  ],
  summary: 'Project metrics are measurable indicators of progress, performance, quality and outcomes; they compare actual results with plans and give evidence for decisions. Common metrics cover schedule, cost, scope, quality, resources, risk and user satisfaction. KPIs are the metrics tied to the most important objectives. Leading metrics help anticipate problems; lagging metrics evaluate results. Good metrics are relevant, measurable, accurate, timely and actionable. Earned value management starts from Planned Value (PV), Earned Value (EV) and Actual Cost (AC). Progress reports show work done and remaining; performance reports compare actuals with the baseline. Report types include status, progress, variance, forecast, risk and issue, and exception reports. Variances are reported by answering what happened, why, the impact, what will be done and what decision is needed. Information distribution gets the right information to the right people at the right time through the right channel, guided by a project communication plan.',
  quick: [
    'Project metrics = measurable indicators of project progress, performance, quality, and outcomes.',
    'Metrics compare actual results with objectives, plans and targets; detect delays, cost problems, defects and resource constraints early; give evidence for decisions and stakeholder updates.',
    'Metric types: Schedule (progress vs planned dates), Cost (actual vs budget), Scope (approved deliverables completed), Quality (defects, test results), Resource (workload, staff availability), Risk (high-priority risks without mitigation), User satisfaction (feedback, acceptance).',
    'KPIs focus attention on the outcomes most important to success, make targets explicit and measurable, and show when performance needs attention. Not every metric is a KPI.',
    'IS project KPIs: schedule adherence, budget variance, defect rate, requirements completion or user acceptance rate.',
    'Leading metrics anticipate (e.g., unresolved design issues before development); lagging metrics show results that already occurred (e.g., defects found in user acceptance testing).',
    'Selecting metrics: Relevance, Measurability, Accuracy, Timeliness, Actionability.',
    'EVM: PV = budgeted cost of work scheduled by a status date; EV = budgeted value of work actually completed; AC = actual amount spent for the work performed.',
    'Progress reporting = work completed and remaining. Performance reporting = actual vs targets/baseline across schedule, cost, scope, quality, risks, forecasts.',
    'Reports: Status, Progress, Variance, Forecast, Risk and issue, Exception.',
    'Variance reporting questions: What happened? Why? What is the impact? What will be done? What decision is needed?',
    'Information distribution = making relevant project information available to the right stakeholders at the right time.',
    'Communication plan defines: information, audience, frequency, channel, responsibility, feedback, security, records.',
    'Key takeaway: effective project management requires measuring performance, understanding the data, communicating clearly and taking timely action.'
  ],
  misc: [
    'Not every metric is a KPI — KPIs track especially important objectives (slide 5 notes).',
    'No single metric tells the whole story; use several together (slide 4 notes). A "completed" module may still be unreliable if it has many defects.',
    'A project can be on time and on budget but still disappoint users — user satisfaction and quality must also be measured.',
    'Leading ≠ lagging: defects found during user acceptance testing are LAGGING (they already happened).',
    'Earned Value is the BUDGETED value of work completed — not the money actually spent (that is Actual Cost).',
    'Report problems honestly and early; do not wait for a milestone or hide unfavorable results.'
  ],
  subs: [
    {
      id: 'pm1-1', title: 'What Are Project Metrics?', ref: { f: 'f1', p: '3' }, pri: ['definition', 'exam'],
      blocks: [
        { t: 'def', term: 'Project metrics', def: 'Measurable indicators of project progress, performance, quality, and outcomes.', simple: 'Numbers that show how the project is really doing.', aka: ['Metrics'] },
        { t: 'list', title: 'What project metrics do', items: [
          'Help compare actual results with objectives, plans, and agreed targets.',
          'Support early detection of delays, cost problems, defects, and resource constraints.',
          'Give project managers evidence for decisions and stakeholder updates.'
        ], enumQ: false },
        { t: 'ex', title: 'Example (speaker notes, slide 3)', x: 'Track completed enrollment-system modules, unresolved bugs, spending, and days remaining. A metric is useful when it is relevant, reliable, timely, and actionable.' }
      ]
    },
    {
      id: 'pm1-2', title: 'Common Types of Project Metrics', ref: { f: 'f1', p: '4' }, pri: ['enumeration', 'memorize', 'exam'],
      blocks: [
        { t: 'table', title: 'Common types of project metrics (slide 4)', match: true, head: ['Metric', 'What it measures'], rows: [
          ['Schedule', 'progress against planned dates'],
          ['Cost', 'actual spending versus budget'],
          ['Scope', 'approved deliverables completed'],
          ['Quality', 'defects and test results'],
          ['Resource', 'workload and staff availability'],
          ['Risk', 'high-priority risks without mitigation'],
          ['User satisfaction', 'feedback and acceptance']
        ] },
        { t: 'list', title: 'Common types of project metrics', items: ['Schedule', 'Cost', 'Scope', 'Quality', 'Resource', 'Risk', 'User satisfaction'] },
        { t: 'ex', title: 'Example in an IS project', x: '8 of 10 modules completed.' },
        { t: 'note', x: 'Use several metrics together; no single measure tells the whole story. (speaker notes, slide 4)' }
      ]
    },
    {
      id: 'pm1-3', title: 'Key Performance Indicators (KPIs)', ref: { f: 'f1', p: '5' }, pri: ['definition', 'enumeration', 'exam'],
      blocks: [
        { t: 'def', term: 'Key Performance Indicators (KPIs)', def: 'Metrics that focus attention on the outcomes most important to project success, make targets explicit and measurable, and help teams notice when performance needs attention.', simple: 'The few most important metrics that show whether the project is succeeding.', aka: ['KPI', 'KPIs'], related: ['Project metrics'] },
        { t: 'list', title: 'What KPIs do', items: ['Focus attention on the outcomes most important to project success.', 'Make targets explicit and measurable.', 'Help teams notice when performance needs attention.'], enumQ: false },
        { t: 'list', title: 'Possible IS project KPIs', items: ['Schedule adherence', 'Budget variance', 'Defect rate', 'Requirements completion or user acceptance rate'] },
        { t: 'warn', x: 'Not every metric is a KPI; KPIs track especially important objectives. (speaker notes, slide 5)' }
      ]
    },
    {
      id: 'pm1-4', title: 'Leading vs. Lagging Metrics', ref: { f: 'f1', p: '6' }, pri: ['comparison', 'exam'],
      blocks: [
        { t: 'def', term: 'Leading metrics', def: 'Metrics that help anticipate future performance or problems; they often measure conditions or activities that influence results. Example: number of unresolved design issues before development.', simple: 'Early-warning numbers.', aka: ['Leading indicators'], grp: 'lead' },
        { t: 'def', term: 'Lagging metrics', def: 'Metrics that show results that have already occurred; useful for evaluating completed work and outcomes. Example: defects found during user acceptance testing.', simple: 'After-the-fact numbers.', aka: ['Lagging indicators'], grp: 'lead' },
        { t: 'table', title: 'Leading vs. lagging', head: ['', 'Leading metrics', 'Lagging metrics'], rows: [['Purpose', 'Help anticipate future performance or problems', 'Show results that have already occurred'], ['Measures', 'Conditions or activities that influence results', 'Completed work and outcomes'], ['Example', 'Unresolved design issues before development', 'Defects found during user acceptance testing']] },
        { t: 'note', x: 'Leading indicators help anticipate; lagging indicators help evaluate. (speaker notes, slide 6)' }
      ]
    },
    {
      id: 'pm1-5', title: 'Selecting Useful Metrics', ref: { f: 'f1', p: '7' }, pri: ['enumeration', 'memorize'],
      blocks: [
        { t: 'table', title: 'Criteria for useful metrics (slide 7)', match: true, head: ['Criterion', 'Meaning'], rows: [
          ['Relevance', 'directly connected to a project objective'],
          ['Measurability', 'defined clearly and calculated consistently'],
          ['Accuracy', 'based on reliable, current information'],
          ['Timeliness', 'available when decisions need to be made'],
          ['Actionability', 'a result can guide a decision or corrective action']
        ] },
        { t: 'list', title: 'Criteria for selecting useful metrics', items: ['Relevance', 'Measurability', 'Accuracy', 'Timeliness', 'Actionability'] },
        { t: 'ex', title: 'Example and discussion (speaker notes, slide 7)', x: 'Combine module completion with defect counts; a "completed" module may still be unreliable.\nDiscussion: How can a project be on time and on budget but still disappoint users?' },
        { t: 'simple', x: 'Suggested answer to the discussion (supplementary): schedule and cost metrics can look good while quality or user-satisfaction metrics are poor — for example, all modules delivered on time but full of defects or not meeting what users need.' }
      ]
    },
    {
      id: 'pm1-6', title: 'The Three Basic EVM Values', ref: { f: 'f1', p: '8' }, pri: ['definition', 'formula', 'exam'],
      blocks: [
        { t: 'p', x: 'Earned value management (EVM) uses three basic values to compare what was planned, what was completed and what it cost.' },
        { t: 'def', term: 'Planned Value (PV)', def: 'The budgeted cost of the work scheduled to be completed by a status date. Question it answers: How much work did we plan to complete?', simple: 'The value of the work that SHOULD be done by now.', aka: ['PV'], grp: 'evm' },
        { t: 'def', term: 'Earned Value (EV)', def: 'The budgeted value of the work actually completed.', simple: 'The value (at budget prices) of the work that IS done.', aka: ['EV'], grp: 'evm' },
        { t: 'def', term: 'Actual Cost (AC)', def: 'The actual amount spent for the work performed.', simple: 'What we really paid for the work done.', aka: ['AC'], grp: 'evm' },
        { t: 'table', title: 'EVM values and the questions they answer', match: true, head: ['Value', 'Meaning', 'Question'], rows: [
          ['Planned Value (PV)', 'budgeted cost of work scheduled to be completed by a status date', 'How much work did we plan to complete?'],
          ['Earned Value (EV)', 'budgeted value of the work actually completed', 'What did we complete?'],
          ['Actual Cost (AC)', 'actual amount spent for the work performed', 'What did it cost?']
        ] },
        { t: 'simple', x: 'Reading the values together (supplementary, follows from the definitions): if EV is less than PV, less work was completed than planned (behind schedule); if AC is more than EV, the completed work cost more than its budgeted value (over budget). The slides do not give variance or index formulas, so none are tested.' },
        { t: 'src', x: 'The speaker note on slide 8 repeats slide 6\'s note ("Leading indicators help anticipate; lagging indicators help evaluate.").' }
      ]
    },
    {
      id: 'pm1-7', title: 'Project Performance Reporting and Types of Reports', ref: { f: 'f1', p: '9-10' }, pri: ['definition', 'comparison', 'exam'],
      blocks: [
        { t: 'def', term: 'Progress reporting', def: 'Reporting that focuses on work completed and work remaining. Example: modules completed this week and tasks planned next week.', simple: 'What is done and what is left.', grp: 'rep' },
        { t: 'def', term: 'Performance reporting', def: 'Reporting that compares actual results with targets and the baseline, covering schedule, cost, scope, quality, risks, and forecasts.', simple: 'How actual results compare with the plan.', grp: 'rep' },
        { t: 'note', x: 'Reports turn project data into information people can use. (speaker notes)' },
        { t: 'table', title: 'Common types of project reports (slide 10)', match: true, head: ['Report', 'Content'], rows: [
          ['Status report', 'current condition and overall project health'],
          ['Progress report', 'completed work and upcoming activities'],
          ['Variance report', 'differences between planned and actual results'],
          ['Forecast report', 'expected final cost, completion date, or outcome'],
          ['Risk and issue report', 'threats, active problems, owners, and responses'],
          ['Exception report', 'significant deviations that need management attention']
        ] },
        { t: 'list', title: 'Common types of project reports', items: ['Status report', 'Progress report', 'Variance report', 'Forecast report', 'Risk and issue report', 'Exception report'] },
        { t: 'def', term: 'Status report', def: 'A report on the current condition and overall project health.', simple: 'Snapshot of where the project stands now.', grp: 'rtype' },
        { t: 'def', term: 'Variance report', def: 'A report on the differences between planned and actual results.', simple: 'Plan vs actual gaps.', grp: 'rtype' },
        { t: 'def', term: 'Forecast report', def: 'A report on the expected final cost, completion date, or outcome.', simple: 'Prediction of how the project will end.', grp: 'rtype' },
        { t: 'def', term: 'Exception report', def: 'A report on significant deviations that need management attention.', simple: 'Only the big problems that managers must act on.', grp: 'rtype' }
      ]
    },
    {
      id: 'pm1-8', title: 'Status Reports and Reporting Variances', ref: { f: 'f1', p: '11-13' }, pri: ['enumeration', 'process', 'application'],
      blocks: [
        { t: 'list', title: 'Essential elements of a status report — project information', items: ['Project name, reporting period, and report date', 'Overall status and key accomplishments', 'Planned activities for the next period', 'Schedule and cost: planned versus actual'], enumQ: false },
        { t: 'list', title: 'Essential elements of a status report — actions and decisions', items: ['Risks, issues, and expected impacts', 'Corrective actions and responsible persons', 'Decisions or approvals needed', 'Updated forecasts where appropriate'], enumQ: false },
        { t: 'ex', title: 'Sample status report: Enrollment System (slide 12)', x: 'Issue: university database integration is delayed.\nNext step: prioritize integration testing and review task assignments.\nSupport needed: approval to adjust assignments.' },
        { t: 'src', x: 'The "Current status" column of slide 12 repeats the element list from slide 11 instead of actual sample values.' },
        { t: 'list', title: 'How to report a variance (slide 13)', ord: true, items: ['What happened? State the difference between planned and actual results.', 'Why did it happen? Identify the cause, if known.', 'What is the impact? Explain effects on schedule, budget, scope, or quality.', 'What will be done? Specify corrective actions and owners.', 'What decision is needed? Identify approvals or support required.'], keys: ['What happened?', 'Why did it happen?', 'What is the impact?', 'What will be done?', 'What decision is needed?'] },
        { t: 'ex', title: 'Variance example (speaker notes, slide 13)', x: 'Integration is one week late because specifications were finalized late; the team will reprioritize integration and assess the deployment date.' },
        { t: 'warn', x: 'Report problems honestly and early; avoid hiding unfavorable results. (speaker notes, slide 13)' }
      ]
    },
    {
      id: 'pm1-9', title: 'Using Reports to Make Decisions', ref: { f: 'f1', p: '14' }, pri: ['application', 'enumeration'],
      blocks: [
        { t: 'list', title: 'Actions taken based on reports (slide 14)', items: ['Reassign people to delayed or critical tasks.', 'Adjust schedules and task dependencies where appropriate.', 'Request additional resources or funding when justified.', 'Escalate major risks and unresolved issues.', 'Update forecasts and communicate approved changes.', 'Review whether corrective actions are improving performance.'], keys: ['Reassign people', 'Adjust schedules and task dependencies', 'Request additional resources or funding', 'Escalate major risks and unresolved issues', 'Update forecasts and communicate approved changes', 'Review corrective actions'] },
        { t: 'ex', title: 'Discussion (speaker notes, slide 14)', x: 'Why report a delay when it is first identified instead of waiting for a milestone?' },
        { t: 'simple', x: 'Suggested answer (supplementary): reporting early gives managers time to reassign people, adjust the schedule or approve support before the delay grows; waiting until a milestone leaves fewer options.' }
      ]
    },
    {
      id: 'pm1-10', title: 'Information Distribution and Methods', ref: { f: 'f1', p: '15-16' }, pri: ['definition', 'enumeration', 'exam'],
      blocks: [
        { t: 'def', term: 'Information distribution', def: 'The process of making relevant project information available to the right stakeholders at the right time. It keeps team members, clients, sponsors, users, and managers aligned.', simple: 'Getting the right project information to the right people when they need it.' },
        { t: 'list', title: 'Information that may be distributed', items: ['Schedules', 'Meeting minutes', 'Status reports', 'Specifications', 'Risk updates', 'Change approvals', 'Test results'], enumQ: false },
        { t: 'p', x: 'Distribution should reflect each stakeholder\'s role, information needs, and access permissions.' },
        { t: 'note', x: 'Right information • right people • right time • right channel. (speaker notes, slide 15)' },
        { t: 'table', title: 'Methods for distributing project information (slide 16)', match: true, head: ['Method', 'Use'], rows: [
          ['Email', 'formal updates and documented approvals'],
          ['Meetings', 'discussion and decisions'],
          ['Project tools', 'tasks, ownership, and deadlines'],
          ['Dashboards', 'quick view of project metrics'],
          ['Shared repositories', 'current project documents'],
          ['Instant messaging', 'quick coordination'],
          ['Presentations', 'management or sponsor updates'],
          ['Test reports', 'results for developers and users']
        ] }
      ]
    },
    {
      id: 'pm1-11', title: 'The Project Communication Plan', ref: { f: 'f1', p: '17-18' }, pri: ['enumeration', 'application', 'exam'],
      blocks: [
        { t: 'def', term: 'Project communication plan', def: 'A plan that defines what information must be communicated, who needs it, how often, through which channel, who prepares and distributes it, how recipients give feedback, who is authorized to access it, and where decisions and approvals are stored.', simple: 'The project\'s "who gets what, when and how" plan.', aka: ['Communication plan'] },
        { t: 'table', title: 'What a communication plan defines (slide 17)', match: true, head: ['Element', 'Question'], rows: [
          ['Information', 'What must be communicated?'],
          ['Audience', 'Who needs it?'],
          ['Frequency', 'How often?'],
          ['Channel', 'How will it be sent?'],
          ['Responsibility', 'Who prepares and distributes it?'],
          ['Feedback', 'How can recipients ask questions?'],
          ['Security', 'Who is authorized to access it?'],
          ['Records', 'Where are decisions and approvals stored?']
        ] },
        { t: 'list', title: 'Elements defined in a project communication plan', items: ['Information', 'Audience', 'Frequency', 'Channel', 'Responsibility', 'Feedback', 'Security', 'Records'] },
        { t: 'table', title: 'Sample communication plan (slide 18)', head: ['Information', 'Audience', 'Frequency', 'Method'], rows: [
          ['Development progress', 'Project manager', 'Weekly', 'Status report'],
          ['Technical issues', 'Development team', 'As needed', 'Issue tracker / team chat'],
          ['Budget performance', 'Project sponsor', 'Monthly', 'Cost report'],
          ['Requirement changes', 'Team and client', 'Upon approval', 'Email + shared repository'],
          ['Testing results', 'Developers and users', 'At milestones', 'Test report / review meeting']
        ] }
      ]
    },
    {
      id: 'pm1-12', title: 'Challenges, Good Practices and Key Takeaway', ref: { f: 'f1', p: '19-20' }, pri: ['comparison', 'application'],
      blocks: [
        { t: 'table', title: 'Common challenges and good practices (slide 19)', head: ['Common challenge', 'Good practice'], rows: [
          ['Information overload', 'Use concise summaries and targeted distribution lists.'],
          ['Miscommunication or inconsistent versions', 'Document decisions and confirm understanding.'],
          ['Unauthorized access to sensitive data', 'Apply access controls and secure channels.'],
          ['Remote teams missing important updates', 'Maintain one trusted source for current documents.']
        ], match: true },
        { t: 'src', x: 'Slide 19 lists challenges and good practices in two columns; the row pairing above follows their order on the slide.' },
        { t: 'list', title: 'Common communication challenges', items: ['Information overload', 'Miscommunication or inconsistent versions', 'Unauthorized access to sensitive data', 'Remote teams missing important updates'] },
        { t: 'note', x: 'KEY TAKEAWAY: Effective project management is more than tracking tasks. It requires measuring performance, understanding what the data means, communicating clearly, and taking timely action.' }
      ]
    }
  ]
});
