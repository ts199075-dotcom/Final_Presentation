export interface TeamMember {
  id: string;
  slotLabel: string;
  slotLabelAr: string;
  name: string;
  responsibility: string;
  responsibilityAr: string;
  focusArea: string;
  focusAreaAr: string;
  photoUrl?: string;
}

export interface SolutionModule {
  id: string;
  title: string;
  titleAr: string;
  summary: string;
  summaryAr: string;
  angle: number;
  accent: 'gold' | 'copper';
}

export interface CoreFeature {
  id: string;
  index: string;
  title: string;
  titleAr: string;
  headline: string;
  headlineAr: string;
  bullets: { en: string; ar: string }[];
}

export interface WorkflowScenario {
  id: string;
  title: string;
  titleAr: string;
  subtitle: string;
  subtitleAr: string;
  steps: {
    stepNumber: string;
    actor: string;
    actorAr: string;
    action: string;
    actionAr: string;
    detail: string;
    detailAr: string;
  }[];
}

export interface UserRole {
  id: string;
  title: string;
  titleAr: string;
  note?: string;
  noteAr?: string;
  scopeSummary: string;
  scopeSummaryAr: string;
  sensitiveAccess: string;
  sensitiveAccessAr: string;
  permissions: {
    module: string;
    moduleAr: string;
    access: string;
    accessAr: string;
    authorized: boolean;
  }[];
}

export interface ArchitectureLayer {
  id: string;
  layerName: string;
  layerNameAr: string;
  placeholderTech: string;
  confirmationNote: string;
  confirmationNoteAr: string;
  responsibilities: { en: string; ar: string }[];
}

export interface ScreenshotPlaceholder {
  id: string;
  index: string;
  title: string;
  titleAr: string;
  caption: string;
  captionAr: string;
  moduleRef: string;
  moduleRefAr: string;
  imageUrl?: string;
}

export interface FutureImprovement {
  id: string;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
}

export const INITIAL_TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'member-1',
    slotLabel: 'Team Leader',
    slotLabelAr: 'قائد الفريق',
    name: 'Eng/ Mohamed Zahra',
    responsibility: 'Team Leader · Backend Developer',
    responsibilityAr: 'قائد الفريق · مطوّر الواجهة الخلفية (Backend)',
    focusArea: 'Project Leadership & Backend',
    focusAreaAr: 'قيادة المشروع والـ Backend',
    photoUrl: '/assets/aistudio/image_1767949a.png',
  },
  {
    id: 'member-2',
    slotLabel: 'Frontend',
    slotLabelAr: 'الواجهة الأمامية',
    name: 'Eng/ Mohamed Eid',
    responsibility: 'Frontend Developer',
    responsibilityAr: 'مطوّر الواجهة الأمامية (Frontend)',
    focusArea: 'UI & Client Experience',
    focusAreaAr: 'واجهات المستخدم والـ Frontend',
    photoUrl: '/assets/aistudio/image_a3518469.png',
  },
  {
    id: 'member-3',
    slotLabel: 'Backend',
    slotLabelAr: 'الواجهة الخلفية',
    name: 'Eng/ Hassan Haggag',
    responsibility: 'Backend Developer',
    responsibilityAr: 'مطوّر الواجهة الخلفية (Backend)',
    focusArea: 'Server Logic & APIs',
    focusAreaAr: 'منطق الخادم والـ Backend',
    photoUrl: '/assets/aistudio/image_f8155718.png',
  },
  {
    id: 'member-4',
    slotLabel: 'Frontend',
    slotLabelAr: 'الواجهة الأمامية',
    name: 'Eng/ Antonious Tharwat',
    responsibility: 'Frontend Developer',
    responsibilityAr: 'مطوّر الواجهة الأمامية (Frontend)',
    focusArea: 'Interactive Interface',
    focusAreaAr: 'الواجهات التفاعلية والـ Frontend',
    photoUrl: '/assets/aistudio/image_e6580f52.png',
  },
];

export const HOOK_PROBLEMS: {
  index: string;
  text: string;
  textAr: string;
  impact: string;
  impactAr: string;
}[] = [
  {
    index: '01',
    text: 'Attendance data is scattered.',
    textAr: 'بيانات الحضور والانصراف مبعثرة.',
    impact: 'Check-in logs, lateness records, and leaves live in separate sheets.',
    impactAr: 'سجلات الحضور والتأخير والإجازات موجودة في ملفات منفصلة.',
  },
  {
    index: '02',
    text: 'Payroll calculations become complicated.',
    textAr: 'حسابات الرواتب تصبح معقدة.',
    impact: 'Manual overtime, bonuses, and deductions lead to delays and errors.',
    impactAr: 'حساب العمل الإضافي والمكافآت والخصومات يدوياً يسبب تأخيراً وأخطاء.',
  },
  {
    index: '03',
    text: 'Tasks and deadlines are difficult to track.',
    textAr: 'تتبع المهام والمواعيد النهائية يصبح صعباً.',
    impact: 'Assignments, files, and status updates get lost across chat threads.',
    impactAr: 'المهام والملفات وتحديثات الحالة تضيع وسط المحادثات المتفرقة.',
  },
  {
    index: '04',
    text: 'Teams struggle to follow project progress.',
    textAr: 'الفرق تواجه صعوبة في متابعة تقدم المشاريع.',
    impact: 'Leaders lack clear sprint visibility and live milestone alignment.',
    impactAr: 'يفتقد القادة رؤية واضحة لدورات العمل ومستوى الإنجاز المباشر.',
  },
  {
    index: '05',
    text: 'Information is spread across different tools.',
    textAr: 'المعلومات موزعة عبر أدوات مختلفة.',
    impact: 'Teams waste time switching platforms instead of moving work forward.',
    impactAr: 'تضيع الفرق وقتها في التنقل بين المنصات بدلاً من إنجاز العمل.',
  },
];

export const SOLUTION_MODULES: SolutionModule[] = [
  {
    id: 'employees',
    title: 'Employee Management',
    titleAr: 'إدارة الموظفين',
    summary: 'Centralized employee profiles, organizational structure, and role assignments.',
    summaryAr: 'ملفات موظفين مركزية وهيكل تنظيمي وتوزيع واضح للأدوار.',
    angle: -90,
    accent: 'gold',
  },
  {
    id: 'attendance',
    title: 'Attendance',
    titleAr: 'الحضور والانصراف',
    summary: 'Daily check-in/out tracking with Green, Blue, and Black card classification.',
    summaryAr: 'تسجيل يومي للحضور والانصراف مع تصنيف الكروت الأخضر والأزرق والأسود.',
    angle: -50,
    accent: 'copper',
  },
  {
    id: 'overtime',
    title: 'Overtime',
    titleAr: 'العمل الإضافي',
    summary: 'Structured overtime submissions, manager reviews, and payroll-ready approvals.',
    summaryAr: 'تقديم طلبات العمل الإضافي ومراجعتها واعتمادها لربطها بالرواتب.',
    angle: -10,
    accent: 'gold',
  },
  {
    id: 'payroll',
    title: 'Payroll',
    titleAr: 'إدارة الرواتب',
    summary: 'Consolidated salary calculation combining attendance rules, bonuses, and deductions.',
    summaryAr: 'حساب موحد للرواتب يدمج قواعد الحضور والمكافآت والخصومات.',
    angle: 30,
    accent: 'copper',
  },
  {
    id: 'projects',
    title: 'Projects',
    titleAr: 'إدارة المشاريع',
    summary: 'Structured project creation, ownership, status tracking, and deadline oversight.',
    summaryAr: 'إنشاء المشاريع ومتابعة حالتها ومراقبة المواعيد النهائية بوضوح.',
    angle: 70,
    accent: 'gold',
  },
  {
    id: 'tasks',
    title: 'Tasks',
    titleAr: 'إدارة المهام',
    summary: 'Actionable task assignment with deadlines, status updates, comments, and files.',
    summaryAr: 'توزيع المهام وتحديد مواعيدها مع تحديثات الحالة والتعليقات والملفات.',
    angle: 110,
    accent: 'copper',
  },
  {
    id: 'teams',
    title: 'Teams',
    titleAr: 'الفرق',
    summary: 'Organized team rosters aligned with Team Leaders and shared operational goals.',
    summaryAr: 'تنظيم أعضاء الفرق تحت إشراف قادة الفرق وأهداف تشغيلية مشتركة.',
    angle: 150,
    accent: 'gold',
  },
  {
    id: 'sprints',
    title: 'Sprints',
    titleAr: 'دورات العمل (Sprints)',
    summary: 'Time-boxed work cycles linking individual tasks directly to measurable team progress.',
    summaryAr: 'دورات عمل محددة زمنياً تربط المهام الفردية بتقدم الفريق القابل للقياس.',
    angle: 190,
    accent: 'copper',
  },
  {
    id: 'reports',
    title: 'Reports & Notifications',
    titleAr: 'التقارير والإشعارات',
    summary: 'Unified operational visibility across attendance, overtime, payroll, and sprint updates.',
    summaryAr: 'رؤية تشغيلية موحدة لتقارير الحضور والعمل الإضافي والرواتب والتنبيهات.',
    angle: 230,
    accent: 'gold',
  },
];

export const CORE_FEATURES: CoreFeature[] = [
  {
    id: 'attendance',
    index: '01',
    title: 'Attendance Management',
    titleAr: 'إدارة الحضور والانصراف',
    headline: 'Structured check-in evaluation and automated card classification.',
    headlineAr: 'تقييم منظم لوقت الحضور وتصنيف تلقائي للكروت.',
    bullets: [
      { en: 'Check-in and check-out tracking', ar: 'تسجيل أوقات الحضور والانصراف' },
      { en: 'Automated attendance time classification', ar: 'تصنيف تلقائي لوقت الحضور' },
      { en: 'Green, Blue, and Black attendance cards', ar: 'كروت الحضور الأخضر والأزرق والأسود' },
      { en: 'Lateness and absence tracking', ar: 'تتبع حالات التأخير والغياب' },
      { en: 'Leave request management', ar: 'إدارة طلبات الإجازات' },
    ],
  },
  {
    id: 'overtime',
    index: '02',
    title: 'Overtime Management',
    titleAr: 'إدارة العمل الإضافي',
    headline: 'Transparent extra-hours tracking tied directly to payroll review.',
    headlineAr: 'تتبع شفاف للساعات الإضافية مرتبط مباشرة بمراجعة الرواتب.',
    bullets: [
      { en: 'Record overtime hours accurately', ar: 'تسجيل ساعات العمل الإضافي بدقة' },
      { en: 'Submit structured overtime requests', ar: 'تقديم طلبات عمل إضافي منظمة' },
      { en: 'Review and approve or reject requests', ar: 'مراجعة الطلبات والموافقة عليها أو رفضها' },
      {
        en: 'Feed approved overtime hours into financial calculations',
        ar: 'إدخال الساعات المعتمدة في الحسابات المالية',
      },
    ],
  },
  {
    id: 'payroll',
    index: '03',
    title: 'Payroll Management',
    titleAr: 'إدارة الرواتب',
    headline: 'Accurate salary cycles backed by verified attendance and overtime data.',
    headlineAr: 'دورات رواتب دقيقة مدعومة ببيانات الحضور والعمل الإضافي المعتمدة.',
    bullets: [
      { en: 'Structured salary calculations', ar: 'حسابات منظمة للرواتب' },
      { en: 'Bonuses and entitlements tracking', ar: 'تتبع المكافآت والمستحقات' },
      { en: 'Deductions and attendance fines', ar: 'الخصومات وغرامات الحضور' },
      { en: 'Multi-step payroll review and approval', ar: 'مراجعة واعتماد الرواتب' },
    ],
  },
  {
    id: 'projects',
    index: '04',
    title: 'Project Management',
    titleAr: 'إدارة المشاريع',
    headline: 'Clear project ownership, status tracking, and deadline visibility.',
    headlineAr: 'إدارة واضحة للمشاريع ومتابعة حالتها ومواعيدها النهائية.',
    bullets: [
      { en: 'Create and manage workspace projects', ar: 'إنشاء وإدارة مشاريع مساحة العمل' },
      { en: 'Track overall project status in one view', ar: 'تتبع حالة المشروع في شاشة واحدة' },
      { en: 'Monitor key project milestones and deadlines', ar: 'مراقبة المواعيد النهائية للمشاريع' },
    ],
  },
  {
    id: 'tasks',
    index: '05',
    title: 'Task Management',
    titleAr: 'إدارة المهام',
    headline: 'Focused execution with assignments, comments, and attached files.',
    headlineAr: 'تنفيذ مركز عبر تعيين المهام والتعليقات ورفع الملفات.',
    bullets: [
      { en: 'Create and assign tasks to employees', ar: 'إنشاء المهام وتعيينها للموظفين' },
      { en: 'Set clear delivery deadlines', ar: 'تحديد مواعيد تسليم واضحة' },
      { en: 'Track live task completion status', ar: 'متابعة حالة إنجاز المهام' },
      {
        en: 'Collaborate via task comments and uploaded files',
        ar: 'التواصل عبر التعليقات ورفع الملفات',
      },
    ],
  },
  {
    id: 'teams-sprints',
    index: '06',
    title: 'Teams & Sprints',
    titleAr: 'الفرق ودورات العمل (Sprints)',
    headline: 'Organized teams delivering work through structured sprint cycles.',
    headlineAr: 'فرق منظمة تنجز العمل عبر دورات عمل مترابطة.',
    bullets: [
      { en: 'Organize team members under clear leadership', ar: 'تنظيم أعضاء الفريق بوضوح' },
      { en: 'Plan structured sprint work cycles', ar: 'تخطيط دورات العمل (Sprints)' },
      { en: 'Connect tasks directly to active sprints', ar: 'ربط المهام مباشرة بدورات العمل' },
      { en: 'Track sprint completion progress', ar: 'تتبع نسبة التقدم والإنجاز' },
    ],
  },
  {
    id: 'reports',
    index: '07',
    title: 'Reports & Notifications',
    titleAr: 'التقارير والإشعارات',
    headline: 'Actionable visibility and timely alerts across every department.',
    headlineAr: 'رؤية واضحة وتنبيهات فورية عبر جميع الأقسام.',
    bullets: [
      { en: 'Detailed attendance reports', ar: 'تقارير مفصلة للحضور والانصراف' },
      { en: 'Approved overtime summaries', ar: 'تقارير العمل الإضافي المعتمد' },
      { en: 'Payroll breakdown reports', ar: 'تقارير تفصيلية للرواتب' },
      { en: 'Project and task progress tracking', ar: 'تقارير تقدم المشاريع والمهام' },
      { en: 'Important workflow notifications', ar: 'إشعارات وتنبيهات سير العمل المهمة' },
    ],
  },
];

export const WORKFLOW_SCENARIOS: WorkflowScenario[] = [
  {
    id: 'attendance-flow',
    title: 'Employee Attendance',
    titleAr: 'حضور الموظف',
    subtitle: 'From daily login to classified record review',
    subtitleAr: 'من تسجيل الدخول اليومي حتى مراجعة السجل المصنف',
    steps: [
      {
        stepNumber: '01',
        actor: 'Employee',
        actorAr: 'الموظف',
        action: 'Employee logs in',
        actionAr: 'يسجل الموظف الدخول',
        detail: 'Authenticates into the Smart Work Space portal with role-scoped credentials.',
        detailAr: 'يدخل إلى بوابة Smart Work Space ببيانات حسابه المحددة بصلاحياته.',
      },
      {
        stepNumber: '02',
        actor: 'Employee',
        actorAr: 'الموظف',
        action: 'Checks in',
        actionAr: 'يسجل الحضور',
        detail: 'Submits daily arrival check-in timestamp directly inside the workspace.',
        detailAr: 'يسجل توقيت وصوله اليومي مباشرة داخل مساحة العمل.',
      },
      {
        stepNumber: '03',
        actor: 'System Engine',
        actorAr: 'محرك النظام',
        action: 'System evaluates attendance time',
        actionAr: 'يقيم النظام وقت الحضور',
        detail: 'Compares arrival against 8:00 AM and 9:00 AM thresholds for Green, Blue, or Black card.',
        detailAr: 'يقارن وقت الوصول بحدود 8:00 و9:00 صباحاً لتحديد الكارت الأخضر أو الأزرق أو الأسود.',
      },
      {
        stepNumber: '04',
        actor: 'Database Record',
        actorAr: 'سجل النظام',
        action: 'Attendance is recorded',
        actionAr: 'يتم حفظ سجل الحضور',
        detail: 'Timestamp and card classification are stored alongside 1:1 cancellation balances.',
        detailAr: 'يُحفظ التوقيت وتصنيف الكارت مع رصيد إلغاء الكروت بنسبة 1:1.',
      },
      {
        stepNumber: '05',
        actor: 'HR / Manager',
        actorAr: 'الموارد البشرية / المدير',
        action: 'Authorized users can review records',
        actionAr: 'يراجع المصرح لهم السجلات',
        detail: 'HR Officers and Managers inspect attendance logs, leaves, and monthly summaries.',
        detailAr: 'يراجع مسؤولو الحضور والمديرون السجلات والإجازات والتقارير الشهرية.',
      },
    ],
  },
  {
    id: 'overtime-flow',
    title: 'Overtime Approval',
    titleAr: 'اعتماد العمل الإضافي',
    subtitle: 'Connecting extra effort directly to payroll calculations',
    subtitleAr: 'ربط الساعات الإضافية مباشرة بحسابات الرواتب',
    steps: [
      {
        stepNumber: '01',
        actor: 'Employee',
        actorAr: 'الموظف',
        action: 'Employee submits overtime',
        actionAr: 'يقدم الموظف طلب الإضافي',
        detail: 'Logs overtime duration and justification for completed additional work.',
        detailAr: 'يسجل عدد الساعات الإضافية وتفاصيل العمل المنجز.',
      },
      {
        stepNumber: '02',
        actor: 'Reviewer',
        actorAr: 'المراجع',
        action: 'Request is reviewed',
        actionAr: 'تتم مراجعة الطلب',
        detail: 'Authorized reviewer inspects the submitted hours against project or shift records.',
        detailAr: 'يفحص المراجع المختص الساعات المقدمة مقابل سجلات العمل.',
      },
      {
        stepNumber: '03',
        actor: 'Authorized User',
        actorAr: 'المستخدم المصرح له',
        action: 'Authorized user approves or rejects',
        actionAr: 'يوافق أو يرفض المصرح له',
        detail: 'Formal decision updates request status and triggers a notification to the employee.',
        detailAr: 'يُحدّث القرار حالة الطلب ويرسل إشعاراً فورياً للموظف.',
      },
      {
        stepNumber: '04',
        actor: 'Payroll Module',
        actorAr: 'وحدة الرواتب',
        action: 'Approved hours are included in payroll calculations',
        actionAr: 'تُدرج الساعات المعتمدة في الرواتب',
        detail: 'Only approved overtime hours feed into the financial entitlement pipeline.',
        detailAr: 'تدخل الساعات المعتمدة فقط في حساب المستحقات المالية.',
      },
    ],
  },
  {
    id: 'task-flow',
    title: 'Task & Sprint Collaboration',
    titleAr: 'إدارة المهام والتعاون',
    subtitle: 'Structured execution from project creation to file delivery',
    subtitleAr: 'تنفيذ منظم من إنشاء المشروع حتى تسليم الملفات',
    steps: [
      {
        stepNumber: '01',
        actor: 'Team Leader',
        actorAr: 'قائد الفريق',
        action: 'Team Leader creates a project',
        actionAr: 'ينشئ قائد الفريق مشروعاً',
        detail: 'Defines project scope, timeline, and assigns participating team members.',
        detailAr: 'يحدد نطاق المشروع والجدول الزمني ويضم أعضاء الفريق.',
      },
      {
        stepNumber: '02',
        actor: 'Team Leader',
        actorAr: 'قائد الفريق',
        action: 'Creates tasks',
        actionAr: 'ينشئ المهام',
        detail: 'Breaks down project deliverables into structured, trackable work items.',
        detailAr: 'يقسم مخرجات المشروع إلى مهام واضحة قابلة للتتبع.',
      },
      {
        stepNumber: '03',
        actor: 'Team Leader',
        actorAr: 'قائد الفريق',
        action: 'Assigns employees',
        actionAr: 'يعين الموظفين',
        detail: 'Links each task to responsible team members and sprint cycles.',
        detailAr: 'يربط كل مهمة بالموظف المسؤول ودورة العمل (Sprint).',
      },
      {
        stepNumber: '04',
        actor: 'Team Leader',
        actorAr: 'قائد الفريق',
        action: 'Sets deadlines',
        actionAr: 'يحدد المواعيد النهائية',
        detail: 'Establishes target due dates to monitor delivery momentum.',
        detailAr: 'يضع تواريخ تسليم محددة لمتابعة سرعة الإنجاز.',
      },
      {
        stepNumber: '05',
        actor: 'Employees',
        actorAr: 'الموظفون',
        action: 'Employees follow their tasks and communicate through comments and files',
        actionAr: 'يتابع الموظفون مهامهم ويتواصلون بالتعليقات والملفات',
        detail: 'Team members update status, discuss blockers in comments, and attach deliverable files.',
        detailAr: 'يحدث الأعضاء حالة المهام ويتناقشون عبر التعليقات ويرفعون الملفات المطلوبة.',
      },
    ],
  },
];

export const USER_ROLES: UserRole[] = [
  {
    id: 'employee',
    title: 'Employee',
    titleAr: 'موظف',
    scopeSummary: 'Self-service access to personal attendance, overtime requests, tasks, and payslip views.',
    scopeSummaryAr: 'صلاحية الوصول الشخصي لتسجيل الحضور وطلبات الإضافي والمهام وبيانات الراتب الخاصة به.',
    sensitiveAccess: 'Restricted to own personal records only — cannot view other employees’ salaries or HR logs.',
    sensitiveAccessAr: 'مقصور على السجلات الشخصية فقط — لا يمكنه الاطلاع على رواتب أو سجلات الآخرين.',
    permissions: [
      {
        module: 'Attendance',
        moduleAr: 'الحضور والانصراف',
        access: 'Check-in / Check-out & own card history',
        accessAr: 'تسجيل الحضور والانصراف ومراجعة كروته',
        authorized: true,
      },
      {
        module: 'Overtime',
        moduleAr: 'العمل الإضافي',
        access: 'Submit & track own overtime requests',
        accessAr: 'تقديم ومتابعة طلبات العمل الإضافي الخاصة',
        authorized: true,
      },
      {
        module: 'Tasks & Sprints',
        moduleAr: 'المهام ودورات العمل',
        access: 'Update assigned tasks, comments & files',
        accessAr: 'تحديث المهام المسندة والتعليقات والملفات',
        authorized: true,
      },
      {
        module: 'Payroll Records',
        moduleAr: 'سجلات الرواتب',
        access: 'View own salary summary only',
        accessAr: 'عرض ملخص الراتب الشخصي فقط',
        authorized: true,
      },
      {
        module: 'Company-Wide Payroll',
        moduleAr: 'رواتب الشركة كاملة',
        access: 'No access to other employees’ financial data',
        accessAr: 'لا توجد صلاحية للاطلاع على بيانات الآخرين المالية',
        authorized: false,
      },
    ],
  },
  {
    id: 'team-leader',
    title: 'Team Leader',
    titleAr: 'قائد فريق',
    scopeSummary: 'Coordinates projects, plans sprints, assigns tasks, and tracks team delivery progress.',
    scopeSummaryAr: 'ينسق المشاريع ويخطط دورات العمل ويوزع المهام ويتابع تقدم الفريق.',
    sensitiveAccess: 'Operational team visibility without unauthorized access to company-wide payroll processing.',
    sensitiveAccessAr: 'رؤية تشغيلية للفريق دون صلاحية غير مصرح بها على معالجة رواتب الشركة.',
    permissions: [
      {
        module: 'Projects & Sprints',
        moduleAr: 'المشاريع ودورات العمل',
        access: 'Create projects, plan sprints & monitor deadlines',
        accessAr: 'إنشاء المشاريع وتخطيط الدورات ومراقبة المواعيد',
        authorized: true,
      },
      {
        module: 'Task Management',
        moduleAr: 'إدارة المهام',
        access: 'Create, assign & review team tasks',
        accessAr: 'إنشاء وتوزيع ومراجعة مهام الفريق',
        authorized: true,
      },
      {
        module: 'Team Collaboration',
        moduleAr: 'تعاون الفريق',
        access: 'Manage team members & review uploaded files',
        accessAr: 'تنظيم أعضاء الفريق ومراجعة الملفات المرفوعة',
        authorized: true,
      },
      {
        module: 'Overtime Review',
        moduleAr: 'مراجعة الإضافي',
        access: 'Initial operational verification (per policy)',
        accessAr: 'مراجعة تشغيلية أولية وفق السياسة',
        authorized: true,
      },
      {
        module: 'Payroll Approval',
        moduleAr: 'اعتماد الرواتب',
        access: 'Protected — restricted to Finance / Management',
        accessAr: 'محمي — مقتصر على المالية والإدارة',
        authorized: false,
      },
    ],
  },
  {
    id: 'hr-officer',
    title: 'HR / Attendance Officer',
    titleAr: 'مسؤول الموارد البشرية / الحضور',
    scopeSummary: 'Oversees attendance logs, Green/Blue/Black card tracking, lateness, absences, and leaves.',
    scopeSummaryAr: 'يشرف على سجلات الحضور ومتابعة الكروت والتأخير والغياب والإجازات.',
    sensitiveAccess: 'Authorized access to employee attendance & leave records protected by backend role checks.',
    sensitiveAccessAr: 'وصول مصرح به لسجلات الحضور والإجازات محمي بالتحقق الخلفي للأدوار.',
    permissions: [
      {
        module: 'Attendance Logs',
        moduleAr: 'سجلات الحضور',
        access: 'Review & audit all check-in/out records',
        accessAr: 'مراجعة وتدقيق جميع سجلات الحضور والانصراف',
        authorized: true,
      },
      {
        module: 'Card Classification',
        moduleAr: 'تصنيف الكروت',
        access: 'Monitor Green, Blue & Black card balances',
        accessAr: 'متابعة أرصدة الكروت الأخضر والأزرق والأسود',
        authorized: true,
      },
      {
        module: 'Leave Management',
        moduleAr: 'إدارة الإجازات',
        access: 'Process & track employee leave requests',
        accessAr: 'معالجة ومتابعة طلبات إجازات الموظفين',
        authorized: true,
      },
      {
        module: 'Attendance Reports',
        moduleAr: 'تقارير الحضور',
        access: 'Generate organization-wide attendance reports',
        accessAr: 'إصدار تقارير الحضور على مستوى المؤسسة',
        authorized: true,
      },
      {
        module: 'Salary Disbursement',
        moduleAr: 'صرف الرواتب',
        access: 'Separated from Payroll Finance approval',
        accessAr: 'مفصول عن اعتماد المالية للرواتب',
        authorized: false,
      },
    ],
  },
  {
    id: 'payroll-officer',
    title: 'Payroll Officer / Finance',
    titleAr: 'مسؤول الرواتب / المالية',
    scopeSummary: 'Executes salary calculations incorporating approved overtime, bonuses, and attendance deductions.',
    scopeSummaryAr: 'ينفذ حسابات الرواتب شاملة الإضافي المعتمد والمكافآت وخصومات الحضور.',
    sensitiveAccess: 'Strict financial authorization protecting salary, bonus, and deduction records.',
    sensitiveAccessAr: 'صلاحيات مالية صارمة لحماية بيانات الرواتب والمكافآت والخصومات.',
    permissions: [
      {
        module: 'Salary Calculations',
        moduleAr: 'حسابات الرواتب',
        access: 'Calculate monthly payroll & entitlements',
        accessAr: 'حساب الرواتب الشهرية والمستحقات',
        authorized: true,
      },
      {
        module: 'Overtime Integration',
        moduleAr: 'دمج الإضافي',
        access: 'Import approved overtime hours into payroll',
        accessAr: 'إدراج ساعات العمل الإضافي المعتمدة في الرواتب',
        authorized: true,
      },
      {
        module: 'Deductions & Fines',
        moduleAr: 'الخصومات والغرامات',
        access: 'Apply documented attendance rules & fines',
        accessAr: 'تطبيق قواعد الحضور والغرامات الموثقة',
        authorized: true,
      },
      {
        module: 'Payroll Reports',
        moduleAr: 'تقارير الرواتب',
        access: 'Prepare payroll cycles for management approval',
        accessAr: 'تجهيز دورات الرواتب لاعتماد الإدارة',
        authorized: true,
      },
      {
        module: 'Task & Sprint Editing',
        moduleAr: 'تعديل المهام والدورات',
        access: 'Read-only or non-operational project scope',
        accessAr: 'خارج نطاق التعديل التشغيلي للمشاريع',
        authorized: false,
      },
    ],
  },
  {
    id: 'manager',
    title: 'Manager',
    titleAr: 'المدير',
    scopeSummary: 'Cross-functional visibility across project progress, overtime approvals, payroll sign-off, and reports.',
    scopeSummaryAr: 'رؤية شاملة لتقدم المشاريع واعتماد العمل الإضافي والرواتب والتقارير.',
    sensitiveAccess: 'High-level approval authority enforced via backend authorization policies.',
    sensitiveAccessAr: 'سلطة اعتماد عليا مطبقة عبر سياسات الحماية في الخادم.',
    permissions: [
      {
        module: 'Payroll Approval',
        moduleAr: 'اعتماد الرواتب',
        access: 'Final review & approval of payroll cycles',
        accessAr: 'المراجعة والاعتماد النهائي لدورات الرواتب',
        authorized: true,
      },
      {
        module: 'Overtime Approval',
        moduleAr: 'اعتماد العمل الإضافي',
        access: 'Approve or reject submitted overtime requests',
        accessAr: 'الموافقة أو الرفض على طلبات الإضافي',
        authorized: true,
      },
      {
        module: 'Project Oversight',
        moduleAr: 'الإشراف على المشاريع',
        access: 'Monitor project status, sprints & deadlines',
        accessAr: 'مراقبة حالة المشاريع والدورات والمواعيد',
        authorized: true,
      },
      {
        module: 'Executive Reports',
        moduleAr: 'التقارير التنفيذية',
        access: 'Access attendance, overtime & financial reports',
        accessAr: 'الوصول لتقارير الحضور والإضافي والمالية',
        authorized: true,
      },
      {
        module: 'System Configuration',
        moduleAr: 'إعدادات النظام',
        access: 'Separated from low-level admin controls',
        accessAr: 'مفصول عن صلاحيات الإدارة التقنية المباشرة',
        authorized: false,
      },
    ],
  },
  {
    id: 'admin',
    title: 'System Administrator',
    titleAr: 'مدير النظام',
    note: 'Included if enabled in final implementation',
    noteAr: 'مُدرج إذا تم تفعيله في التنفيذ النهائي',
    scopeSummary: 'Manages user accounts, role assignments, and platform-level configuration boundaries.',
    scopeSummaryAr: 'يدير حسابات المستخدمين وتوزيع الأدوار وحدود الصلاحيات على مستوى المنصة.',
    sensitiveAccess: 'Governs role permissions and system access security across all modules.',
    sensitiveAccessAr: 'ينظم صلاحيات الأدوار وأمن الوصول عبر جميع الوحدات.',
    permissions: [
      {
        module: 'User Accounts',
        moduleAr: 'حسابات المستخدمين',
        access: 'Provision & manage employee workspace accounts',
        accessAr: 'إنشاء وإدارة حسابات الموظفين في المنصة',
        authorized: true,
      },
      {
        module: 'Role Assignment',
        moduleAr: 'تعيين الأدوار',
        access: 'Assign & enforce RBAC role definitions',
        accessAr: 'تعيين وتطبيق صلاحيات كل دور وظيفي',
        authorized: true,
      },
      {
        module: 'Security Policies',
        moduleAr: 'سياسات الأمان',
        access: 'Maintain backend authorization boundaries',
        accessAr: 'الحفاظ على حدود الحماية في الخادم الخلفي',
        authorized: true,
      },
      {
        module: 'Platform Structure',
        moduleAr: 'هيكل المنصة',
        access: 'Configure core organizational parameters',
        accessAr: 'تهيئة الإعدادات التنظيمية الأساسية',
        authorized: true,
      },
      {
        module: 'Payroll Sign-off',
        moduleAr: 'اعتماد صرف الرواتب',
        access: 'Audited separation from financial approval',
        accessAr: 'فصل رقابي عن الاعتماد المالي المباشر',
        authorized: false,
      },
    ],
  },
];

export const INITIAL_ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    id: 'client-layer',
    layerName: 'Client Presentation Layer',
    layerNameAr: 'طبقة العرض والواجهة الأمامية',
    placeholderTech: '[Confirm Frontend Framework & UI Stack]',
    confirmationNote: 'Editable placeholder — confirm exact framework from project source code',
    confirmationNoteAr: 'خانة قابلة للتعديل — يتم تأكيد التقنية الدقيقة من كود المشروع',
    responsibilities: [
      { en: 'Role-adaptive workspace dashboards', ar: 'لوحات تحكم تتكيف مع دور كل مستخدم' },
      {
        en: 'Attendance check-in, task boards & sprint views',
        ar: 'شاشات تسجيل الحضور ولوحات المهام ودورات العمل',
      },
      { en: 'Interactive reports & notification feeds', ar: 'تقارير تفاعلية وتنبيهات فورية' },
    ],
  },
  {
    id: 'api-layer',
    layerName: 'Application & API Layer',
    layerNameAr: 'طبقة التطبيق وواجهات البرمجة (API)',
    placeholderTech: '[Confirm Backend Framework & API Style]',
    confirmationNote: 'Editable placeholder — confirm exact backend runtime from project documentation',
    confirmationNoteAr: 'خانة قابلة للتعديل — يتم تأكيد بيئة التشغيل الخلفية من التوثيق',
    responsibilities: [
      { en: 'Request routing & input validation', ar: 'توجيه الطلبات والتحقق من المدخلات' },
      {
        en: 'Attendance card evaluation & overtime workflows',
        ar: 'تقييم كروت الحضور وسير عمل الإضافي',
      },
      {
        en: 'Payroll calculation engine & report generation',
        ar: 'محرك حساب الرواتب وإصدار التقارير',
      },
    ],
  },
  {
    id: 'security-layer',
    layerName: 'Authentication & Authorization Layer',
    layerNameAr: 'طبقة المصادقة وحماية الصلاحيات',
    placeholderTech: '[Confirm Auth Mechanism / Token & RBAC Policy]',
    confirmationNote: 'Editable placeholder — confirm exact auth implementation from source code',
    confirmationNoteAr: 'خانة قابلة للتعديل — يتم تأكيد آلية المصادقة من الكود المصدري',
    responsibilities: [
      { en: 'Identity verification on login', ar: 'التحقق من الهوية عند تسجيل الدخول' },
      {
        en: 'Role-based access control (Employee to Manager)',
        ar: 'التحكم في الوصول حسب الدور (من الموظف إلى المدير)',
      },
      {
        en: 'Protection of sensitive attendance & payroll endpoints',
        ar: 'حماية بيانات ونقاط اتصال الحضور والرواتب الحساسة',
      },
    ],
  },
  {
    id: 'data-layer',
    layerName: 'Data Persistence Layer',
    layerNameAr: 'طبقة تخزين وإدارة البيانات',
    placeholderTech: '[Confirm Database Engine & ORM]',
    confirmationNote: 'Editable placeholder — confirm exact database engine from project documentation',
    confirmationNoteAr: 'خانة قابلة للتعديل — يتم تأكيد محرك قاعدة البيانات من التوثيق',
    responsibilities: [
      {
        en: 'Employees, teams, roles & organizational records',
        ar: 'بيانات الموظفين والفرق والأدوار والهيكل التنظيمي',
      },
      {
        en: 'Attendance timestamps, cards & overtime logs',
        ar: 'توقيتات الحضور والكروت وسجلات العمل الإضافي',
      },
      {
        en: 'Payroll cycles, projects, sprints, tasks & files',
        ar: 'دورات الرواتب والمشاريع والمهام والملفات',
      },
    ],
  },
];

export const SCREENSHOT_PLACEHOLDERS: ScreenshotPlaceholder[] = [
  {
    id: 'shot-1',
    index: '01',
    title: 'Smart WorkSpace — Sign-In Portal',
    titleAr: 'شاشة تسجيل الدخول إلى المنصة',
    caption:
      'The entry point of the platform. Every user signs in with their email and password to access the workspace configured for their role.',
    captionAr:
      'نقطة البداية في المنصة حيث يسجل كل مستخدم الدخول للوصول إلى مساحة العمل الخاصة بدوره.',
    moduleRef: 'Step 01 · Entry & Authentication',
    moduleRefAr: 'بوابة تسجيل الدخول',
    imageUrl: '/assets/aistudio/image_d7fa395d.png',
  },
  {
    id: 'shot-2',
    index: '02',
    title: 'Employee — Personal Workspace Dashboard',
    titleAr: 'لوحة تحكم الموظف',
    caption:
      'Once signed in, the employee sees their attendance summary, total recorded working hours, assigned projects progress, and current tasks at a glance.',
    captionAr:
      'بعد تسجيل الدخول يتابع الموظف ملخص حضوره وساعات عمله ومشاريعه ومهامه الحالية.',
    moduleRef: 'Step 02 · Employee Home',
    moduleRefAr: 'الصفحة الرئيسية للموظف',
    imageUrl: '/assets/aistudio/image_7f853071.png',
  },
  {
    id: 'shot-3',
    index: '03',
    title: 'Employee — Daily Attendance & Calendar',
    titleAr: 'الحضور اليومي والتقويم الشهري',
    caption:
      'Employees check in and check out daily, monitor present, late, and absent totals, and select any date in the Monthly Overview calendar to view exact timestamps.',
    captionAr:
      'يسجل الموظف الحضور والانصراف ويراجع إحصائيات الشهر وتفاصيل كل يوم من التقويم.',
    moduleRef: 'Step 03 · Daily Check-In',
    moduleRefAr: 'تسجيل الحضور اليومي',
    imageUrl: '/assets/aistudio/image_4e03622b.png',
  },
  {
    id: 'shot-4',
    index: '04',
    title: 'Employee — Overtime Requests & History',
    titleAr: 'طلبات وسجل العمل الإضافي',
    caption:
      'Employees submit extra working hours linked to a specific project and reason within the daily limit, while tracking approved amounts, pending requests, and full history.',
    captionAr:
      'يقدم الموظف طلبات العمل الإضافي المرتبطة بالمشروع ويتابع حالة الموافقة والسجل الكامل.',
    moduleRef: 'Step 04 · Overtime Submission',
    moduleRefAr: 'طلبات العمل الإضافي',
    imageUrl: '/assets/aistudio/image_4b054d92.png',
  },
  {
    id: 'shot-5',
    index: '05',
    title: 'Team Leader — Tasks Management',
    titleAr: 'إدارة المهام لقائد الفريق',
    caption:
      'Team Leaders create new tasks, assign them to team members, filter by status (To Do, In Progress, Completed), and track completion progress and due dates.',
    captionAr:
      'ينشئ قائد الفريق المهام ويعينها للأعضاء ويتابع نسب الإنجاز ومواعيد التسليم.',
    moduleRef: 'Step 05 · Team Coordination',
    moduleRefAr: 'إدارة المهام والفرق',
    imageUrl: '/assets/aistudio/image_ead5bb49.png',
  },
  {
    id: 'shot-6',
    index: '06',
    title: 'HR Officer — Live Attendance Dashboard',
    titleAr: 'لوحة تحكم الموارد البشرية',
    caption:
      'HR monitors daily attendance records, on-time vs. late or absent counts, active attendance cards, and notifications in real time, with quick access to add new employees.',
    captionAr:
      'يتابع مسؤول الموارد البشرية الحضور اليومي والكروت النشطة والتنبيهات وإضافة الموظفين.',
    moduleRef: 'Step 06 · HR Oversight',
    moduleRefAr: 'إشراف الموارد البشرية',
    imageUrl: '/assets/aistudio/image_5bff9a11.png',
  },
  {
    id: 'shot-7',
    index: '07',
    title: 'Finance — Fines & Green Card Rewards',
    titleAr: 'المالية — الغرامات ومكافآت الكارت الأخضر',
    caption:
      'Finance views the Green Card leaderboard, evaluates punctual employees for monetary rewards, and manages unpaid attendance fines so every record flows into payroll.',
    captionAr:
      'تراجع المالية قائمة الكروت الخضراء وتعتمد المكافآت والغرامات لربطها بالرواتب.',
    moduleRef: 'Step 07 · Rewards & Fines',
    moduleRefAr: 'المكافآت والغرامات',
    imageUrl: '/assets/aistudio/image_118c80b8.png',
  },
  {
    id: 'shot-8',
    index: '08',
    title: 'Finance — Monthly Payroll Generation',
    titleAr: 'المالية — كشوف الرواتب الشهرية',
    caption:
      'Finance manages each monthly payroll period, combining base salary, approved overtime, rewards, and fines into calculated net salaries ready for submission.',
    captionAr:
      'تجهز المالية رواتب الشهر بدمج الراتب الأساسي والإضافي والمكافآت والخصومات تلقائياً.',
    moduleRef: 'Step 08 · Payroll Processing',
    moduleRefAr: 'إعداد الرواتب',
    imageUrl: '/assets/aistudio/image_d134c97d.png',
  },
  {
    id: 'shot-9',
    index: '09',
    title: 'Employee — My Payslip Breakdown',
    titleAr: 'بيان الراتب الشهري للموظف',
    caption:
      'Closing the monthly cycle for the employee, this view displays their live net salary along with a transparent breakdown of basic pay, approved overtime sessions, rewards, and deductions.',
    captionAr:
      'يعرض للموظف صافي راتبه الشهري مع تفاصيل الراتب الأساسي والإضافي والمكافآت والخصومات.',
    moduleRef: 'Step 09 · Salary Transparency',
    moduleRefAr: 'شفافية الراتب',
    imageUrl: '/assets/aistudio/image_cc66b6b6.png',
  },
  {
    id: 'shot-10',
    index: '10',
    title: 'Admin — Company Overview Dashboard',
    titleAr: 'لوحة الأدمن — نظرة شاملة على الشركة',
    caption:
      'At the executive level, the Admin Dashboard brings the entire organization together—monitoring total employees, active projects, task completion analytics, attendance, disciplinary cards, and company settings.',
    captionAr:
      'توفر لوحة الأدمن رؤية شاملة على مستوى الشركة لمتابعة الموظفين والمشاريع والمهام والحضور والضبط الإداري.',
    moduleRef: 'Step 10 · Admin Control',
    moduleRefAr: 'لوحة تحكم الأدمن',
    imageUrl: '/assets/aistudio/image_ca60205e.png',
  },
  {
    id: 'shot-11',
    index: '11',
    title: 'Admin — Company Analytics & Trends',
    titleAr: 'لوحة الأدمن — تحليلات القوى العاملة والحضور',
    caption:
      'Gives the Admin visual analytics across the company, showing workforce distribution by department, recent 7-day attendance trends, and overall attendance rate.',
    captionAr:
      'تقدم للأدمن رسوماً بيانية لتوزيع الموظفين على الأقسام ومنحنى الحضور ونسبة الالتزام العامة.',
    moduleRef: 'Step 11 · Admin Analytics',
    moduleRefAr: 'تحليلات الشركة',
    imageUrl: '/assets/aistudio/image_5b480dc2.png',
  },
];

export const FUTURE_IMPROVEMENTS: FutureImprovement[] = [
  {
    id: 'mobile-app',
    title: 'Mobile Application',
    titleAr: 'تطبيق للهاتف المحمول',
    description: 'Dedicated iOS and Android companion app for on-the-go check-ins, approvals, and task updates.',
    descriptionAr: 'تطبيق مخصص لأنظمة iOS وAndroid لتسجيل الحضور والاعتمادات ومتابعة المهام أثناء التنقل.',
  },
  {
    id: 'biometric',
    title: 'Biometric Integration',
    titleAr: 'التكامل مع البصمة والأجهزة الحيوية',
    description: 'Hardware fingerprint or facial recognition sync feeding directly into the attendance engine.',
    descriptionAr: 'ربط أجهزة البصمة أو التعرف على الوجه مباشرة مع محرك الحضور والانصراف.',
  },
  {
    id: 'analytics',
    title: 'Advanced Analytics',
    titleAr: 'تحليلات متقدمة',
    description: 'Deeper trend analysis across punctuality patterns, sprint velocity, and overtime distribution.',
    descriptionAr: 'تحليل أعمق لأنماط الالتزام بالوقت وسرعة الإنجاز وتوزيع العمل الإضافي.',
  },
  {
    id: 'notifications',
    title: 'Automated Notifications',
    titleAr: 'إشعارات آلية ذكية',
    description: 'Multi-channel smart reminders across email and push alerts for deadlines and pending approvals.',
    descriptionAr: 'تذكيرات آلية عبر البريد والتنبيهات الفورية للمواعيد النهائية والطلبات المعلقة.',
  },
  {
    id: 'calendar',
    title: 'Calendar Integration',
    titleAr: 'التكامل مع التقويم',
    description: 'Two-way sync for project deadlines, sprint ceremonies, and approved employee leave schedules.',
    descriptionAr: 'مزامنة ثنائية لمواعيد المشاريع ودورات العمل وجداول الإجازات المعتمدة.',
  },
  {
    id: 'reporting',
    title: 'Advanced Reporting',
    titleAr: 'تقارير متقدمة ومخصصة',
    description: 'Custom report builders and scheduled executive exports across HR, finance, and delivery teams.',
    descriptionAr: 'أداة بناء تقارير مخصصة وتصدير دوري لفرق الموارد البشرية والمالية والمشاريع.',
  },
  {
    id: 'audit-logs',
    title: 'Audit Logs',
    titleAr: 'سجلات التدقيق والمراجعة (Audit Logs)',
    description: 'Immutable activity trails recording every sensitive change to attendance, roles, and payroll.',
    descriptionAr: 'سجل نشاط ثابت يوثق كل تعديل حساس على الحضور والأدوار والرواتب.',
  },
  {
    id: 'external-integrations',
    title: 'External System Integrations',
    titleAr: 'التكامل مع الأنظمة الخارجية',
    description: 'Connectors for accounting software, banking payout systems, and enterprise identity providers.',
    descriptionAr: 'روابط تكامل مع أنظمة المحاسبة والبنوك ومزودي الهوية المؤسسية.',
  },
];
