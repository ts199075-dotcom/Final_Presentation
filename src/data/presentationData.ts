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
    slotLabelAr: 'ظ‚ط§ط¦ط¯ ط§ظ„ظپط±ظٹظ‚',
    name: 'Eng/ Mohamed Zahra',
    responsibility: 'Team Leader آ· Backend Developer',
    responsibilityAr: 'ظ‚ط§ط¦ط¯ ط§ظ„ظپط±ظٹظ‚ آ· ظ…ط·ظˆظ‘ط± ط§ظ„ظˆط§ط¬ظ‡ط© ط§ظ„ط®ظ„ظپظٹط© (Backend)',
    focusArea: 'Project Leadership & Backend',
    focusAreaAr: 'ظ‚ظٹط§ط¯ط© ط§ظ„ظ…ط´ط±ظˆط¹ ظˆط§ظ„ظ€ Backend',
    photoUrl: `${import.meta.env.BASE_URL}assets/aistudio/image_1767949a.webp`,
  },
  {
    id: 'member-2',
    slotLabel: 'Frontend',
    slotLabelAr: 'ط§ظ„ظˆط§ط¬ظ‡ط© ط§ظ„ط£ظ…ط§ظ…ظٹط©',
    name: 'Eng/ Mohamed Eid',
    responsibility: 'Frontend Developer',
    responsibilityAr: 'ظ…ط·ظˆظ‘ط± ط§ظ„ظˆط§ط¬ظ‡ط© ط§ظ„ط£ظ…ط§ظ…ظٹط© (Frontend)',
    focusArea: 'UI & Client Experience',
    focusAreaAr: 'ظˆط§ط¬ظ‡ط§طھ ط§ظ„ظ…ط³طھط®ط¯ظ… ظˆط§ظ„ظ€ Frontend',
    photoUrl: `${import.meta.env.BASE_URL}assets/aistudio/image_a3518469.webp`,
  },
  {
    id: 'member-3',
    slotLabel: 'Backend',
    slotLabelAr: 'ط§ظ„ظˆط§ط¬ظ‡ط© ط§ظ„ط®ظ„ظپظٹط©',
    name: 'Eng/ Hassan Haggag',
    responsibility: 'Backend Developer',
    responsibilityAr: 'ظ…ط·ظˆظ‘ط± ط§ظ„ظˆط§ط¬ظ‡ط© ط§ظ„ط®ظ„ظپظٹط© (Backend)',
    focusArea: 'Server Logic & APIs',
    focusAreaAr: 'ظ…ظ†ط·ظ‚ ط§ظ„ط®ط§ط¯ظ… ظˆط§ظ„ظ€ Backend',
    photoUrl: `${import.meta.env.BASE_URL}assets/aistudio/image_f8155718.webp`,
  },
  {
    id: 'member-4',
    slotLabel: 'Frontend',
    slotLabelAr: 'ط§ظ„ظˆط§ط¬ظ‡ط© ط§ظ„ط£ظ…ط§ظ…ظٹط©',
    name: 'Eng/ Antonious Tharwat',
    responsibility: 'Frontend Developer',
    responsibilityAr: 'ظ…ط·ظˆظ‘ط± ط§ظ„ظˆط§ط¬ظ‡ط© ط§ظ„ط£ظ…ط§ظ…ظٹط© (Frontend)',
    focusArea: 'Interactive Interface',
    focusAreaAr: 'ط§ظ„ظˆط§ط¬ظ‡ط§طھ ط§ظ„طھظپط§ط¹ظ„ظٹط© ظˆط§ظ„ظ€ Frontend',
    photoUrl: `${import.meta.env.BASE_URL}assets/aistudio/image_e6580f52.webp`,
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
    textAr: 'ط¨ظٹط§ظ†ط§طھ ط§ظ„ط­ط¶ظˆط± ظˆط§ظ„ط§ظ†طµط±ط§ظپ ظ…ط¨ط¹ط«ط±ط©.',
    impact: 'Check-in logs, lateness records, and leaves live in separate sheets.',
    impactAr: 'ط³ط¬ظ„ط§طھ ط§ظ„ط­ط¶ظˆط± ظˆط§ظ„طھط£ط®ظٹط± ظˆط§ظ„ط¥ط¬ط§ط²ط§طھ ظ…ظˆط¬ظˆط¯ط© ظپظٹ ظ…ظ„ظپط§طھ ظ…ظ†ظپطµظ„ط©.',
  },
  {
    index: '02',
    text: 'Payroll calculations become complicated.',
    textAr: 'ط­ط³ط§ط¨ط§طھ ط§ظ„ط±ظˆط§طھط¨ طھطµط¨ط­ ظ…ط¹ظ‚ط¯ط©.',
    impact: 'Manual overtime, bonuses, and deductions lead to delays and errors.',
    impactAr: 'ط­ط³ط§ط¨ ط§ظ„ط¹ظ…ظ„ ط§ظ„ط¥ط¶ط§ظپظٹ ظˆط§ظ„ظ…ظƒط§ظپط¢طھ ظˆط§ظ„ط®طµظˆظ…ط§طھ ظٹط¯ظˆظٹط§ظ‹ ظٹط³ط¨ط¨ طھط£ط®ظٹط±ط§ظ‹ ظˆط£ط®ط·ط§ط،.',
  },
  {
    index: '03',
    text: 'Tasks and deadlines are difficult to track.',
    textAr: 'طھطھط¨ط¹ ط§ظ„ظ…ظ‡ط§ظ… ظˆط§ظ„ظ…ظˆط§ط¹ظٹط¯ ط§ظ„ظ†ظ‡ط§ط¦ظٹط© ظٹطµط¨ط­ طµط¹ط¨ط§ظ‹.',
    impact: 'Assignments, files, and status updates get lost across chat threads.',
    impactAr: 'ط§ظ„ظ…ظ‡ط§ظ… ظˆط§ظ„ظ…ظ„ظپط§طھ ظˆطھط­ط¯ظٹط«ط§طھ ط§ظ„ط­ط§ظ„ط© طھط¶ظٹط¹ ظˆط³ط· ط§ظ„ظ…ط­ط§ط¯ط«ط§طھ ط§ظ„ظ…طھظپط±ظ‚ط©.',
  },
  {
    index: '04',
    text: 'Teams struggle to follow project progress.',
    textAr: 'ط§ظ„ظپط±ظ‚ طھظˆط§ط¬ظ‡ طµط¹ظˆط¨ط© ظپظٹ ظ…طھط§ط¨ط¹ط© طھظ‚ط¯ظ… ط§ظ„ظ…ط´ط§ط±ظٹط¹.',
    impact: 'Leaders lack clear sprint visibility and live milestone alignment.',
    impactAr: 'ظٹظپطھظ‚ط¯ ط§ظ„ظ‚ط§ط¯ط© ط±ط¤ظٹط© ظˆط§ط¶ط­ط© ظ„ط¯ظˆط±ط§طھ ط§ظ„ط¹ظ…ظ„ ظˆظ…ط³طھظˆظ‰ ط§ظ„ط¥ظ†ط¬ط§ط² ط§ظ„ظ…ط¨ط§ط´ط±.',
  },
  {
    index: '05',
    text: 'Information is spread across different tools.',
    textAr: 'ط§ظ„ظ…ط¹ظ„ظˆظ…ط§طھ ظ…ظˆط²ط¹ط© ط¹ط¨ط± ط£ط¯ظˆط§طھ ظ…ط®طھظ„ظپط©.',
    impact: 'Teams waste time switching platforms instead of moving work forward.',
    impactAr: 'طھط¶ظٹط¹ ط§ظ„ظپط±ظ‚ ظˆظ‚طھظ‡ط§ ظپظٹ ط§ظ„طھظ†ظ‚ظ„ ط¨ظٹظ† ط§ظ„ظ…ظ†طµط§طھ ط¨ط¯ظ„ط§ظ‹ ظ…ظ† ط¥ظ†ط¬ط§ط² ط§ظ„ط¹ظ…ظ„.',
  },
];

export const SOLUTION_MODULES: SolutionModule[] = [
  {
    id: 'employees',
    title: 'Employee Management',
    titleAr: 'ط¥ط¯ط§ط±ط© ط§ظ„ظ…ظˆط¸ظپظٹظ†',
    summary: 'Centralized employee profiles, organizational structure, and role assignments.',
    summaryAr: 'ظ…ظ„ظپط§طھ ظ…ظˆط¸ظپظٹظ† ظ…ط±ظƒط²ظٹط© ظˆظ‡ظٹظƒظ„ طھظ†ط¸ظٹظ…ظٹ ظˆطھظˆط²ظٹط¹ ظˆط§ط¶ط­ ظ„ظ„ط£ط¯ظˆط§ط±.',
    angle: -90,
    accent: 'gold',
  },
  {
    id: 'attendance',
    title: 'Attendance',
    titleAr: 'ط§ظ„ط­ط¶ظˆط± ظˆط§ظ„ط§ظ†طµط±ط§ظپ',
    summary: 'Daily check-in/out tracking with Green, Blue, and Black card classification.',
    summaryAr: 'طھط³ط¬ظٹظ„ ظٹظˆظ…ظٹ ظ„ظ„ط­ط¶ظˆط± ظˆط§ظ„ط§ظ†طµط±ط§ظپ ظ…ط¹ طھطµظ†ظٹظپ ط§ظ„ظƒط±ظˆطھ ط§ظ„ط£ط®ط¶ط± ظˆط§ظ„ط£ط²ط±ظ‚ ظˆط§ظ„ط£ط³ظˆط¯.',
    angle: -50,
    accent: 'copper',
  },
  {
    id: 'overtime',
    title: 'Overtime',
    titleAr: 'ط§ظ„ط¹ظ…ظ„ ط§ظ„ط¥ط¶ط§ظپظٹ',
    summary: 'Structured overtime submissions, manager reviews, and payroll-ready approvals.',
    summaryAr: 'طھظ‚ط¯ظٹظ… ط·ظ„ط¨ط§طھ ط§ظ„ط¹ظ…ظ„ ط§ظ„ط¥ط¶ط§ظپظٹ ظˆظ…ط±ط§ط¬ط¹طھظ‡ط§ ظˆط§ط¹طھظ…ط§ط¯ظ‡ط§ ظ„ط±ط¨ط·ظ‡ط§ ط¨ط§ظ„ط±ظˆط§طھط¨.',
    angle: -10,
    accent: 'gold',
  },
  {
    id: 'payroll',
    title: 'Payroll',
    titleAr: 'ط¥ط¯ط§ط±ط© ط§ظ„ط±ظˆط§طھط¨',
    summary: 'Consolidated salary calculation combining attendance rules, bonuses, and deductions.',
    summaryAr: 'ط­ط³ط§ط¨ ظ…ظˆط­ط¯ ظ„ظ„ط±ظˆط§طھط¨ ظٹط¯ظ…ط¬ ظ‚ظˆط§ط¹ط¯ ط§ظ„ط­ط¶ظˆط± ظˆط§ظ„ظ…ظƒط§ظپط¢طھ ظˆط§ظ„ط®طµظˆظ…ط§طھ.',
    angle: 30,
    accent: 'copper',
  },
  {
    id: 'projects',
    title: 'Projects',
    titleAr: 'ط¥ط¯ط§ط±ط© ط§ظ„ظ…ط´ط§ط±ظٹط¹',
    summary: 'Structured project creation, ownership, status tracking, and deadline oversight.',
    summaryAr: 'ط¥ظ†ط´ط§ط، ط§ظ„ظ…ط´ط§ط±ظٹط¹ ظˆظ…طھط§ط¨ط¹ط© ط­ط§ظ„طھظ‡ط§ ظˆظ…ط±ط§ظ‚ط¨ط© ط§ظ„ظ…ظˆط§ط¹ظٹط¯ ط§ظ„ظ†ظ‡ط§ط¦ظٹط© ط¨ظˆط¶ظˆط­.',
    angle: 70,
    accent: 'gold',
  },
  {
    id: 'tasks',
    title: 'Tasks',
    titleAr: 'ط¥ط¯ط§ط±ط© ط§ظ„ظ…ظ‡ط§ظ…',
    summary: 'Actionable task assignment with deadlines, status updates, comments, and files.',
    summaryAr: 'طھظˆط²ظٹط¹ ط§ظ„ظ…ظ‡ط§ظ… ظˆطھط­ط¯ظٹط¯ ظ…ظˆط§ط¹ظٹط¯ظ‡ط§ ظ…ط¹ طھط­ط¯ظٹط«ط§طھ ط§ظ„ط­ط§ظ„ط© ظˆط§ظ„طھط¹ظ„ظٹظ‚ط§طھ ظˆط§ظ„ظ…ظ„ظپط§طھ.',
    angle: 110,
    accent: 'copper',
  },
  {
    id: 'teams',
    title: 'Teams',
    titleAr: 'ط§ظ„ظپط±ظ‚',
    summary: 'Organized team rosters aligned with Team Leaders and shared operational goals.',
    summaryAr: 'طھظ†ط¸ظٹظ… ط£ط¹ط¶ط§ط، ط§ظ„ظپط±ظ‚ طھط­طھ ط¥ط´ط±ط§ظپ ظ‚ط§ط¯ط© ط§ظ„ظپط±ظ‚ ظˆط£ظ‡ط¯ط§ظپ طھط´ط؛ظٹظ„ظٹط© ظ…ط´طھط±ظƒط©.',
    angle: 150,
    accent: 'gold',
  },
  {
    id: 'sprints',
    title: 'Sprints',
    titleAr: 'ط¯ظˆط±ط§طھ ط§ظ„ط¹ظ…ظ„ (Sprints)',
    summary: 'Time-boxed work cycles linking individual tasks directly to measurable team progress.',
    summaryAr: 'ط¯ظˆط±ط§طھ ط¹ظ…ظ„ ظ…ط­ط¯ط¯ط© ط²ظ…ظ†ظٹط§ظ‹ طھط±ط¨ط· ط§ظ„ظ…ظ‡ط§ظ… ط§ظ„ظپط±ط¯ظٹط© ط¨طھظ‚ط¯ظ… ط§ظ„ظپط±ظٹظ‚ ط§ظ„ظ‚ط§ط¨ظ„ ظ„ظ„ظ‚ظٹط§ط³.',
    angle: 190,
    accent: 'copper',
  },
  {
    id: 'reports',
    title: 'Reports & Notifications',
    titleAr: 'ط§ظ„طھظ‚ط§ط±ظٹط± ظˆط§ظ„ط¥ط´ط¹ط§ط±ط§طھ',
    summary: 'Unified operational visibility across attendance, overtime, payroll, and sprint updates.',
    summaryAr: 'ط±ط¤ظٹط© طھط´ط؛ظٹظ„ظٹط© ظ…ظˆط­ط¯ط© ظ„طھظ‚ط§ط±ظٹط± ط§ظ„ط­ط¶ظˆط± ظˆط§ظ„ط¹ظ…ظ„ ط§ظ„ط¥ط¶ط§ظپظٹ ظˆط§ظ„ط±ظˆط§طھط¨ ظˆط§ظ„طھظ†ط¨ظٹظ‡ط§طھ.',
    angle: 230,
    accent: 'gold',
  },
];

export const CORE_FEATURES: CoreFeature[] = [
  {
    id: 'attendance',
    index: '01',
    title: 'Attendance Management',
    titleAr: 'ط¥ط¯ط§ط±ط© ط§ظ„ط­ط¶ظˆط± ظˆط§ظ„ط§ظ†طµط±ط§ظپ',
    headline: 'Structured check-in evaluation and automated card classification.',
    headlineAr: 'طھظ‚ظٹظٹظ… ظ…ظ†ط¸ظ… ظ„ظˆظ‚طھ ط§ظ„ط­ط¶ظˆط± ظˆطھطµظ†ظٹظپ طھظ„ظ‚ط§ط¦ظٹ ظ„ظ„ظƒط±ظˆطھ.',
    bullets: [
      { en: 'Check-in and check-out tracking', ar: 'طھط³ط¬ظٹظ„ ط£ظˆظ‚ط§طھ ط§ظ„ط­ط¶ظˆط± ظˆط§ظ„ط§ظ†طµط±ط§ظپ' },
      { en: 'Automated attendance time classification', ar: 'طھطµظ†ظٹظپ طھظ„ظ‚ط§ط¦ظٹ ظ„ظˆظ‚طھ ط§ظ„ط­ط¶ظˆط±' },
      { en: 'Green, Blue, and Black attendance cards', ar: 'ظƒط±ظˆطھ ط§ظ„ط­ط¶ظˆط± ط§ظ„ط£ط®ط¶ط± ظˆط§ظ„ط£ط²ط±ظ‚ ظˆط§ظ„ط£ط³ظˆط¯' },
      { en: 'Lateness and absence tracking', ar: 'طھطھط¨ط¹ ط­ط§ظ„ط§طھ ط§ظ„طھط£ط®ظٹط± ظˆط§ظ„ط؛ظٹط§ط¨' },
      { en: 'Leave request management', ar: 'ط¥ط¯ط§ط±ط© ط·ظ„ط¨ط§طھ ط§ظ„ط¥ط¬ط§ط²ط§طھ' },
    ],
  },
  {
    id: 'overtime',
    index: '02',
    title: 'Overtime Management',
    titleAr: 'ط¥ط¯ط§ط±ط© ط§ظ„ط¹ظ…ظ„ ط§ظ„ط¥ط¶ط§ظپظٹ',
    headline: 'Transparent extra-hours tracking tied directly to payroll review.',
    headlineAr: 'طھطھط¨ط¹ ط´ظپط§ظپ ظ„ظ„ط³ط§ط¹ط§طھ ط§ظ„ط¥ط¶ط§ظپظٹط© ظ…ط±طھط¨ط· ظ…ط¨ط§ط´ط±ط© ط¨ظ…ط±ط§ط¬ط¹ط© ط§ظ„ط±ظˆط§طھط¨.',
    bullets: [
      { en: 'Record overtime hours accurately', ar: 'طھط³ط¬ظٹظ„ ط³ط§ط¹ط§طھ ط§ظ„ط¹ظ…ظ„ ط§ظ„ط¥ط¶ط§ظپظٹ ط¨ط¯ظ‚ط©' },
      { en: 'Submit structured overtime requests', ar: 'طھظ‚ط¯ظٹظ… ط·ظ„ط¨ط§طھ ط¹ظ…ظ„ ط¥ط¶ط§ظپظٹ ظ…ظ†ط¸ظ…ط©' },
      { en: 'Review and approve or reject requests', ar: 'ظ…ط±ط§ط¬ط¹ط© ط§ظ„ط·ظ„ط¨ط§طھ ظˆط§ظ„ظ…ظˆط§ظپظ‚ط© ط¹ظ„ظٹظ‡ط§ ط£ظˆ ط±ظپط¶ظ‡ط§' },
      {
        en: 'Feed approved overtime hours into financial calculations',
        ar: 'ط¥ط¯ط®ط§ظ„ ط§ظ„ط³ط§ط¹ط§طھ ط§ظ„ظ…ط¹طھظ…ط¯ط© ظپظٹ ط§ظ„ط­ط³ط§ط¨ط§طھ ط§ظ„ظ…ط§ظ„ظٹط©',
      },
    ],
  },
  {
    id: 'payroll',
    index: '03',
    title: 'Payroll Management',
    titleAr: 'ط¥ط¯ط§ط±ط© ط§ظ„ط±ظˆط§طھط¨',
    headline: 'Accurate salary cycles backed by verified attendance and overtime data.',
    headlineAr: 'ط¯ظˆط±ط§طھ ط±ظˆط§طھط¨ ط¯ظ‚ظٹظ‚ط© ظ…ط¯ط¹ظˆظ…ط© ط¨ط¨ظٹط§ظ†ط§طھ ط§ظ„ط­ط¶ظˆط± ظˆط§ظ„ط¹ظ…ظ„ ط§ظ„ط¥ط¶ط§ظپظٹ ط§ظ„ظ…ط¹طھظ…ط¯ط©.',
    bullets: [
      { en: 'Structured salary calculations', ar: 'ط­ط³ط§ط¨ط§طھ ظ…ظ†ط¸ظ…ط© ظ„ظ„ط±ظˆط§طھط¨' },
      { en: 'Bonuses and entitlements tracking', ar: 'طھطھط¨ط¹ ط§ظ„ظ…ظƒط§ظپط¢طھ ظˆط§ظ„ظ…ط³طھط­ظ‚ط§طھ' },
      { en: 'Deductions and attendance fines', ar: 'ط§ظ„ط®طµظˆظ…ط§طھ ظˆط؛ط±ط§ظ…ط§طھ ط§ظ„ط­ط¶ظˆط±' },
      { en: 'Multi-step payroll review and approval', ar: 'ظ…ط±ط§ط¬ط¹ط© ظˆط§ط¹طھظ…ط§ط¯ ط§ظ„ط±ظˆط§طھط¨' },
    ],
  },
  {
    id: 'projects',
    index: '04',
    title: 'Project Management',
    titleAr: 'ط¥ط¯ط§ط±ط© ط§ظ„ظ…ط´ط§ط±ظٹط¹',
    headline: 'Clear project ownership, status tracking, and deadline visibility.',
    headlineAr: 'ط¥ط¯ط§ط±ط© ظˆط§ط¶ط­ط© ظ„ظ„ظ…ط´ط§ط±ظٹط¹ ظˆظ…طھط§ط¨ط¹ط© ط­ط§ظ„طھظ‡ط§ ظˆظ…ظˆط§ط¹ظٹط¯ظ‡ط§ ط§ظ„ظ†ظ‡ط§ط¦ظٹط©.',
    bullets: [
      { en: 'Create and manage workspace projects', ar: 'ط¥ظ†ط´ط§ط، ظˆط¥ط¯ط§ط±ط© ظ…ط´ط§ط±ظٹط¹ ظ…ط³ط§ط­ط© ط§ظ„ط¹ظ…ظ„' },
      { en: 'Track overall project status in one view', ar: 'طھطھط¨ط¹ ط­ط§ظ„ط© ط§ظ„ظ…ط´ط±ظˆط¹ ظپظٹ ط´ط§ط´ط© ظˆط§ط­ط¯ط©' },
      { en: 'Monitor key project milestones and deadlines', ar: 'ظ…ط±ط§ظ‚ط¨ط© ط§ظ„ظ…ظˆط§ط¹ظٹط¯ ط§ظ„ظ†ظ‡ط§ط¦ظٹط© ظ„ظ„ظ…ط´ط§ط±ظٹط¹' },
    ],
  },
  {
    id: 'tasks',
    index: '05',
    title: 'Task Management',
    titleAr: 'ط¥ط¯ط§ط±ط© ط§ظ„ظ…ظ‡ط§ظ…',
    headline: 'Focused execution with assignments, comments, and attached files.',
    headlineAr: 'طھظ†ظپظٹط° ظ…ط±ظƒط² ط¹ط¨ط± طھط¹ظٹظٹظ† ط§ظ„ظ…ظ‡ط§ظ… ظˆط§ظ„طھط¹ظ„ظٹظ‚ط§طھ ظˆط±ظپط¹ ط§ظ„ظ…ظ„ظپط§طھ.',
    bullets: [
      { en: 'Create and assign tasks to employees', ar: 'ط¥ظ†ط´ط§ط، ط§ظ„ظ…ظ‡ط§ظ… ظˆطھط¹ظٹظٹظ†ظ‡ط§ ظ„ظ„ظ…ظˆط¸ظپظٹظ†' },
      { en: 'Set clear delivery deadlines', ar: 'طھط­ط¯ظٹط¯ ظ…ظˆط§ط¹ظٹط¯ طھط³ظ„ظٹظ… ظˆط§ط¶ط­ط©' },
      { en: 'Track live task completion status', ar: 'ظ…طھط§ط¨ط¹ط© ط­ط§ظ„ط© ط¥ظ†ط¬ط§ط² ط§ظ„ظ…ظ‡ط§ظ…' },
      {
        en: 'Collaborate via task comments and uploaded files',
        ar: 'ط§ظ„طھظˆط§طµظ„ ط¹ط¨ط± ط§ظ„طھط¹ظ„ظٹظ‚ط§طھ ظˆط±ظپط¹ ط§ظ„ظ…ظ„ظپط§طھ',
      },
    ],
  },
  {
    id: 'teams-sprints',
    index: '06',
    title: 'Teams & Sprints',
    titleAr: 'ط§ظ„ظپط±ظ‚ ظˆط¯ظˆط±ط§طھ ط§ظ„ط¹ظ…ظ„ (Sprints)',
    headline: 'Organized teams delivering work through structured sprint cycles.',
    headlineAr: 'ظپط±ظ‚ ظ…ظ†ط¸ظ…ط© طھظ†ط¬ط² ط§ظ„ط¹ظ…ظ„ ط¹ط¨ط± ط¯ظˆط±ط§طھ ط¹ظ…ظ„ ظ…طھط±ط§ط¨ط·ط©.',
    bullets: [
      { en: 'Organize team members under clear leadership', ar: 'طھظ†ط¸ظٹظ… ط£ط¹ط¶ط§ط، ط§ظ„ظپط±ظٹظ‚ ط¨ظˆط¶ظˆط­' },
      { en: 'Plan structured sprint work cycles', ar: 'طھط®ط·ظٹط· ط¯ظˆط±ط§طھ ط§ظ„ط¹ظ…ظ„ (Sprints)' },
      { en: 'Connect tasks directly to active sprints', ar: 'ط±ط¨ط· ط§ظ„ظ…ظ‡ط§ظ… ظ…ط¨ط§ط´ط±ط© ط¨ط¯ظˆط±ط§طھ ط§ظ„ط¹ظ…ظ„' },
      { en: 'Track sprint completion progress', ar: 'طھطھط¨ط¹ ظ†ط³ط¨ط© ط§ظ„طھظ‚ط¯ظ… ظˆط§ظ„ط¥ظ†ط¬ط§ط²' },
    ],
  },
  {
    id: 'reports',
    index: '07',
    title: 'Reports & Notifications',
    titleAr: 'ط§ظ„طھظ‚ط§ط±ظٹط± ظˆط§ظ„ط¥ط´ط¹ط§ط±ط§طھ',
    headline: 'Actionable visibility and timely alerts across every department.',
    headlineAr: 'ط±ط¤ظٹط© ظˆط§ط¶ط­ط© ظˆطھظ†ط¨ظٹظ‡ط§طھ ظپظˆط±ظٹط© ط¹ط¨ط± ط¬ظ…ظٹط¹ ط§ظ„ط£ظ‚ط³ط§ظ….',
    bullets: [
      { en: 'Detailed attendance reports', ar: 'طھظ‚ط§ط±ظٹط± ظ…ظپطµظ„ط© ظ„ظ„ط­ط¶ظˆط± ظˆط§ظ„ط§ظ†طµط±ط§ظپ' },
      { en: 'Approved overtime summaries', ar: 'طھظ‚ط§ط±ظٹط± ط§ظ„ط¹ظ…ظ„ ط§ظ„ط¥ط¶ط§ظپظٹ ط§ظ„ظ…ط¹طھظ…ط¯' },
      { en: 'Payroll breakdown reports', ar: 'طھظ‚ط§ط±ظٹط± طھظپطµظٹظ„ظٹط© ظ„ظ„ط±ظˆط§طھط¨' },
      { en: 'Project and task progress tracking', ar: 'طھظ‚ط§ط±ظٹط± طھظ‚ط¯ظ… ط§ظ„ظ…ط´ط§ط±ظٹط¹ ظˆط§ظ„ظ…ظ‡ط§ظ…' },
      { en: 'Important workflow notifications', ar: 'ط¥ط´ط¹ط§ط±ط§طھ ظˆطھظ†ط¨ظٹظ‡ط§طھ ط³ظٹط± ط§ظ„ط¹ظ…ظ„ ط§ظ„ظ…ظ‡ظ…ط©' },
    ],
  },
];

export const WORKFLOW_SCENARIOS: WorkflowScenario[] = [
  {
    id: 'attendance-flow',
    title: 'Employee Attendance',
    titleAr: 'ط­ط¶ظˆط± ط§ظ„ظ…ظˆط¸ظپ',
    subtitle: 'From daily login to classified record review',
    subtitleAr: 'ظ…ظ† طھط³ط¬ظٹظ„ ط§ظ„ط¯ط®ظˆظ„ ط§ظ„ظٹظˆظ…ظٹ ط­طھظ‰ ظ…ط±ط§ط¬ط¹ط© ط§ظ„ط³ط¬ظ„ ط§ظ„ظ…طµظ†ظپ',
    steps: [
      {
        stepNumber: '01',
        actor: 'Employee',
        actorAr: 'ط§ظ„ظ…ظˆط¸ظپ',
        action: 'Employee logs in',
        actionAr: 'ظٹط³ط¬ظ„ ط§ظ„ظ…ظˆط¸ظپ ط§ظ„ط¯ط®ظˆظ„',
        detail: 'Authenticates into the Smart Work Space portal with role-scoped credentials.',
        detailAr: 'ظٹط¯ط®ظ„ ط¥ظ„ظ‰ ط¨ظˆط§ط¨ط© Smart Work Space ط¨ط¨ظٹط§ظ†ط§طھ ط­ط³ط§ط¨ظ‡ ط§ظ„ظ…ط­ط¯ط¯ط© ط¨طµظ„ط§ط­ظٹط§طھظ‡.',
      },
      {
        stepNumber: '02',
        actor: 'Employee',
        actorAr: 'ط§ظ„ظ…ظˆط¸ظپ',
        action: 'Checks in',
        actionAr: 'ظٹط³ط¬ظ„ ط§ظ„ط­ط¶ظˆط±',
        detail: 'Submits daily arrival check-in timestamp directly inside the workspace.',
        detailAr: 'ظٹط³ط¬ظ„ طھظˆظ‚ظٹطھ ظˆطµظˆظ„ظ‡ ط§ظ„ظٹظˆظ…ظٹ ظ…ط¨ط§ط´ط±ط© ط¯ط§ط®ظ„ ظ…ط³ط§ط­ط© ط§ظ„ط¹ظ…ظ„.',
      },
      {
        stepNumber: '03',
        actor: 'System Engine',
        actorAr: 'ظ…ط­ط±ظƒ ط§ظ„ظ†ط¸ط§ظ…',
        action: 'System evaluates attendance time',
        actionAr: 'ظٹظ‚ظٹظ… ط§ظ„ظ†ط¸ط§ظ… ظˆظ‚طھ ط§ظ„ط­ط¶ظˆط±',
        detail: 'Compares arrival against 8:00 AM and 9:00 AM thresholds for Green, Blue, or Black card.',
        detailAr: 'ظٹظ‚ط§ط±ظ† ظˆظ‚طھ ط§ظ„ظˆطµظˆظ„ ط¨ط­ط¯ظˆط¯ 8:00 ظˆ9:00 طµط¨ط§ط­ط§ظ‹ ظ„طھط­ط¯ظٹط¯ ط§ظ„ظƒط§ط±طھ ط§ظ„ط£ط®ط¶ط± ط£ظˆ ط§ظ„ط£ط²ط±ظ‚ ط£ظˆ ط§ظ„ط£ط³ظˆط¯.',
      },
      {
        stepNumber: '04',
        actor: 'Database Record',
        actorAr: 'ط³ط¬ظ„ ط§ظ„ظ†ط¸ط§ظ…',
        action: 'Attendance is recorded',
        actionAr: 'ظٹطھظ… ط­ظپط¸ ط³ط¬ظ„ ط§ظ„ط­ط¶ظˆط±',
        detail: 'Timestamp and card classification are stored alongside 1:1 cancellation balances.',
        detailAr: 'ظٹظڈط­ظپط¸ ط§ظ„طھظˆظ‚ظٹطھ ظˆطھطµظ†ظٹظپ ط§ظ„ظƒط§ط±طھ ظ…ط¹ ط±طµظٹط¯ ط¥ظ„ط؛ط§ط، ط§ظ„ظƒط±ظˆطھ ط¨ظ†ط³ط¨ط© 1:1.',
      },
      {
        stepNumber: '05',
        actor: 'HR / Manager',
        actorAr: 'ط§ظ„ظ…ظˆط§ط±ط¯ ط§ظ„ط¨ط´ط±ظٹط© / ط§ظ„ظ…ط¯ظٹط±',
        action: 'Authorized users can review records',
        actionAr: 'ظٹط±ط§ط¬ط¹ ط§ظ„ظ…طµط±ط­ ظ„ظ‡ظ… ط§ظ„ط³ط¬ظ„ط§طھ',
        detail: 'HR Officers and Managers inspect attendance logs, leaves, and monthly summaries.',
        detailAr: 'ظٹط±ط§ط¬ط¹ ظ…ط³ط¤ظˆظ„ظˆ ط§ظ„ط­ط¶ظˆط± ظˆط§ظ„ظ…ط¯ظٹط±ظˆظ† ط§ظ„ط³ط¬ظ„ط§طھ ظˆط§ظ„ط¥ط¬ط§ط²ط§طھ ظˆط§ظ„طھظ‚ط§ط±ظٹط± ط§ظ„ط´ظ‡ط±ظٹط©.',
      },
    ],
  },
  {
    id: 'overtime-flow',
    title: 'Overtime Approval',
    titleAr: 'ط§ط¹طھظ…ط§ط¯ ط§ظ„ط¹ظ…ظ„ ط§ظ„ط¥ط¶ط§ظپظٹ',
    subtitle: 'Connecting extra effort directly to payroll calculations',
    subtitleAr: 'ط±ط¨ط· ط§ظ„ط³ط§ط¹ط§طھ ط§ظ„ط¥ط¶ط§ظپظٹط© ظ…ط¨ط§ط´ط±ط© ط¨ط­ط³ط§ط¨ط§طھ ط§ظ„ط±ظˆط§طھط¨',
    steps: [
      {
        stepNumber: '01',
        actor: 'Employee',
        actorAr: 'ط§ظ„ظ…ظˆط¸ظپ',
        action: 'Employee submits overtime',
        actionAr: 'ظٹظ‚ط¯ظ… ط§ظ„ظ…ظˆط¸ظپ ط·ظ„ط¨ ط§ظ„ط¥ط¶ط§ظپظٹ',
        detail: 'Logs overtime duration and justification for completed additional work.',
        detailAr: 'ظٹط³ط¬ظ„ ط¹ط¯ط¯ ط§ظ„ط³ط§ط¹ط§طھ ط§ظ„ط¥ط¶ط§ظپظٹط© ظˆطھظپط§طµظٹظ„ ط§ظ„ط¹ظ…ظ„ ط§ظ„ظ…ظ†ط¬ط².',
      },
      {
        stepNumber: '02',
        actor: 'Reviewer',
        actorAr: 'ط§ظ„ظ…ط±ط§ط¬ط¹',
        action: 'Request is reviewed',
        actionAr: 'طھطھظ… ظ…ط±ط§ط¬ط¹ط© ط§ظ„ط·ظ„ط¨',
        detail: 'Authorized reviewer inspects the submitted hours against project or shift records.',
        detailAr: 'ظٹظپط­طµ ط§ظ„ظ…ط±ط§ط¬ط¹ ط§ظ„ظ…ط®طھطµ ط§ظ„ط³ط§ط¹ط§طھ ط§ظ„ظ…ظ‚ط¯ظ…ط© ظ…ظ‚ط§ط¨ظ„ ط³ط¬ظ„ط§طھ ط§ظ„ط¹ظ…ظ„.',
      },
      {
        stepNumber: '03',
        actor: 'Authorized User',
        actorAr: 'ط§ظ„ظ…ط³طھط®ط¯ظ… ط§ظ„ظ…طµط±ط­ ظ„ظ‡',
        action: 'Authorized user approves or rejects',
        actionAr: 'ظٹظˆط§ظپظ‚ ط£ظˆ ظٹط±ظپط¶ ط§ظ„ظ…طµط±ط­ ظ„ظ‡',
        detail: 'Formal decision updates request status and triggers a notification to the employee.',
        detailAr: 'ظٹظڈط­ط¯ظ‘ط« ط§ظ„ظ‚ط±ط§ط± ط­ط§ظ„ط© ط§ظ„ط·ظ„ط¨ ظˆظٹط±ط³ظ„ ط¥ط´ط¹ط§ط±ط§ظ‹ ظپظˆط±ظٹط§ظ‹ ظ„ظ„ظ…ظˆط¸ظپ.',
      },
      {
        stepNumber: '04',
        actor: 'Payroll Module',
        actorAr: 'ظˆط­ط¯ط© ط§ظ„ط±ظˆط§طھط¨',
        action: 'Approved hours are included in payroll calculations',
        actionAr: 'طھظڈط¯ط±ط¬ ط§ظ„ط³ط§ط¹ط§طھ ط§ظ„ظ…ط¹طھظ…ط¯ط© ظپظٹ ط§ظ„ط±ظˆط§طھط¨',
        detail: 'Only approved overtime hours feed into the financial entitlement pipeline.',
        detailAr: 'طھط¯ط®ظ„ ط§ظ„ط³ط§ط¹ط§طھ ط§ظ„ظ…ط¹طھظ…ط¯ط© ظپظ‚ط· ظپظٹ ط­ط³ط§ط¨ ط§ظ„ظ…ط³طھط­ظ‚ط§طھ ط§ظ„ظ…ط§ظ„ظٹط©.',
      },
    ],
  },
  {
    id: 'task-flow',
    title: 'Task & Sprint Collaboration',
    titleAr: 'ط¥ط¯ط§ط±ط© ط§ظ„ظ…ظ‡ط§ظ… ظˆط§ظ„طھط¹ط§ظˆظ†',
    subtitle: 'Structured execution from project creation to file delivery',
    subtitleAr: 'طھظ†ظپظٹط° ظ…ظ†ط¸ظ… ظ…ظ† ط¥ظ†ط´ط§ط، ط§ظ„ظ…ط´ط±ظˆط¹ ط­طھظ‰ طھط³ظ„ظٹظ… ط§ظ„ظ…ظ„ظپط§طھ',
    steps: [
      {
        stepNumber: '01',
        actor: 'Team Leader',
        actorAr: 'ظ‚ط§ط¦ط¯ ط§ظ„ظپط±ظٹظ‚',
        action: 'Team Leader creates a project',
        actionAr: 'ظٹظ†ط´ط¦ ظ‚ط§ط¦ط¯ ط§ظ„ظپط±ظٹظ‚ ظ…ط´ط±ظˆط¹ط§ظ‹',
        detail: 'Defines project scope, timeline, and assigns participating team members.',
        detailAr: 'ظٹط­ط¯ط¯ ظ†ط·ط§ظ‚ ط§ظ„ظ…ط´ط±ظˆط¹ ظˆط§ظ„ط¬ط¯ظˆظ„ ط§ظ„ط²ظ…ظ†ظٹ ظˆظٹط¶ظ… ط£ط¹ط¶ط§ط، ط§ظ„ظپط±ظٹظ‚.',
      },
      {
        stepNumber: '02',
        actor: 'Team Leader',
        actorAr: 'ظ‚ط§ط¦ط¯ ط§ظ„ظپط±ظٹظ‚',
        action: 'Creates tasks',
        actionAr: 'ظٹظ†ط´ط¦ ط§ظ„ظ…ظ‡ط§ظ…',
        detail: 'Breaks down project deliverables into structured, trackable work items.',
        detailAr: 'ظٹظ‚ط³ظ… ظ…ط®ط±ط¬ط§طھ ط§ظ„ظ…ط´ط±ظˆط¹ ط¥ظ„ظ‰ ظ…ظ‡ط§ظ… ظˆط§ط¶ط­ط© ظ‚ط§ط¨ظ„ط© ظ„ظ„طھطھط¨ط¹.',
      },
      {
        stepNumber: '03',
        actor: 'Team Leader',
        actorAr: 'ظ‚ط§ط¦ط¯ ط§ظ„ظپط±ظٹظ‚',
        action: 'Assigns employees',
        actionAr: 'ظٹط¹ظٹظ† ط§ظ„ظ…ظˆط¸ظپظٹظ†',
        detail: 'Links each task to responsible team members and sprint cycles.',
        detailAr: 'ظٹط±ط¨ط· ظƒظ„ ظ…ظ‡ظ…ط© ط¨ط§ظ„ظ…ظˆط¸ظپ ط§ظ„ظ…ط³ط¤ظˆظ„ ظˆط¯ظˆط±ط© ط§ظ„ط¹ظ…ظ„ (Sprint).',
      },
      {
        stepNumber: '04',
        actor: 'Team Leader',
        actorAr: 'ظ‚ط§ط¦ط¯ ط§ظ„ظپط±ظٹظ‚',
        action: 'Sets deadlines',
        actionAr: 'ظٹط­ط¯ط¯ ط§ظ„ظ…ظˆط§ط¹ظٹط¯ ط§ظ„ظ†ظ‡ط§ط¦ظٹط©',
        detail: 'Establishes target due dates to monitor delivery momentum.',
        detailAr: 'ظٹط¶ط¹ طھظˆط§ط±ظٹط® طھط³ظ„ظٹظ… ظ…ط­ط¯ط¯ط© ظ„ظ…طھط§ط¨ط¹ط© ط³ط±ط¹ط© ط§ظ„ط¥ظ†ط¬ط§ط².',
      },
      {
        stepNumber: '05',
        actor: 'Employees',
        actorAr: 'ط§ظ„ظ…ظˆط¸ظپظˆظ†',
        action: 'Employees follow their tasks and communicate through comments and files',
        actionAr: 'ظٹطھط§ط¨ط¹ ط§ظ„ظ…ظˆط¸ظپظˆظ† ظ…ظ‡ط§ظ…ظ‡ظ… ظˆظٹطھظˆط§طµظ„ظˆظ† ط¨ط§ظ„طھط¹ظ„ظٹظ‚ط§طھ ظˆط§ظ„ظ…ظ„ظپط§طھ',
        detail: 'Team members update status, discuss blockers in comments, and attach deliverable files.',
        detailAr: 'ظٹط­ط¯ط« ط§ظ„ط£ط¹ط¶ط§ط، ط­ط§ظ„ط© ط§ظ„ظ…ظ‡ط§ظ… ظˆظٹطھظ†ط§ظ‚ط´ظˆظ† ط¹ط¨ط± ط§ظ„طھط¹ظ„ظٹظ‚ط§طھ ظˆظٹط±ظپط¹ظˆظ† ط§ظ„ظ…ظ„ظپط§طھ ط§ظ„ظ…ط·ظ„ظˆط¨ط©.',
      },
    ],
  },
];

export const USER_ROLES: UserRole[] = [
  {
    id: 'employee',
    title: 'Employee',
    titleAr: 'ظ…ظˆط¸ظپ',
    scopeSummary: 'Self-service access to personal attendance, overtime requests, tasks, and payslip views.',
    scopeSummaryAr: 'طµظ„ط§ط­ظٹط© ط§ظ„ظˆطµظˆظ„ ط§ظ„ط´ط®طµظٹ ظ„طھط³ط¬ظٹظ„ ط§ظ„ط­ط¶ظˆط± ظˆط·ظ„ط¨ط§طھ ط§ظ„ط¥ط¶ط§ظپظٹ ظˆط§ظ„ظ…ظ‡ط§ظ… ظˆط¨ظٹط§ظ†ط§طھ ط§ظ„ط±ط§طھط¨ ط§ظ„ط®ط§طµط© ط¨ظ‡.',
    sensitiveAccess: 'Restricted to own personal records only â€” cannot view other employeesâ€™ salaries or HR logs.',
    sensitiveAccessAr: 'ظ…ظ‚طµظˆط± ط¹ظ„ظ‰ ط§ظ„ط³ط¬ظ„ط§طھ ط§ظ„ط´ط®طµظٹط© ظپظ‚ط· â€” ظ„ط§ ظٹظ…ظƒظ†ظ‡ ط§ظ„ط§ط·ظ„ط§ط¹ ط¹ظ„ظ‰ ط±ظˆط§طھط¨ ط£ظˆ ط³ط¬ظ„ط§طھ ط§ظ„ط¢ط®ط±ظٹظ†.',
    permissions: [
      {
        module: 'Attendance',
        moduleAr: 'ط§ظ„ط­ط¶ظˆط± ظˆط§ظ„ط§ظ†طµط±ط§ظپ',
        access: 'Check-in / Check-out & own card history',
        accessAr: 'طھط³ط¬ظٹظ„ ط§ظ„ط­ط¶ظˆط± ظˆط§ظ„ط§ظ†طµط±ط§ظپ ظˆظ…ط±ط§ط¬ط¹ط© ظƒط±ظˆطھظ‡',
        authorized: true,
      },
      {
        module: 'Overtime',
        moduleAr: 'ط§ظ„ط¹ظ…ظ„ ط§ظ„ط¥ط¶ط§ظپظٹ',
        access: 'Submit & track own overtime requests',
        accessAr: 'طھظ‚ط¯ظٹظ… ظˆظ…طھط§ط¨ط¹ط© ط·ظ„ط¨ط§طھ ط§ظ„ط¹ظ…ظ„ ط§ظ„ط¥ط¶ط§ظپظٹ ط§ظ„ط®ط§طµط©',
        authorized: true,
      },
      {
        module: 'Tasks & Sprints',
        moduleAr: 'ط§ظ„ظ…ظ‡ط§ظ… ظˆط¯ظˆط±ط§طھ ط§ظ„ط¹ظ…ظ„',
        access: 'Update assigned tasks, comments & files',
        accessAr: 'طھط­ط¯ظٹط« ط§ظ„ظ…ظ‡ط§ظ… ط§ظ„ظ…ط³ظ†ط¯ط© ظˆط§ظ„طھط¹ظ„ظٹظ‚ط§طھ ظˆط§ظ„ظ…ظ„ظپط§طھ',
        authorized: true,
      },
      {
        module: 'Payroll Records',
        moduleAr: 'ط³ط¬ظ„ط§طھ ط§ظ„ط±ظˆط§طھط¨',
        access: 'View own salary summary only',
        accessAr: 'ط¹ط±ط¶ ظ…ظ„ط®طµ ط§ظ„ط±ط§طھط¨ ط§ظ„ط´ط®طµظٹ ظپظ‚ط·',
        authorized: true,
      },
      {
        module: 'Company-Wide Payroll',
        moduleAr: 'ط±ظˆط§طھط¨ ط§ظ„ط´ط±ظƒط© ظƒط§ظ…ظ„ط©',
        access: 'No access to other employeesâ€™ financial data',
        accessAr: 'ظ„ط§ طھظˆط¬ط¯ طµظ„ط§ط­ظٹط© ظ„ظ„ط§ط·ظ„ط§ط¹ ط¹ظ„ظ‰ ط¨ظٹط§ظ†ط§طھ ط§ظ„ط¢ط®ط±ظٹظ† ط§ظ„ظ…ط§ظ„ظٹط©',
        authorized: false,
      },
    ],
  },
  {
    id: 'team-leader',
    title: 'Team Leader',
    titleAr: 'ظ‚ط§ط¦ط¯ ظپط±ظٹظ‚',
    scopeSummary: 'Coordinates projects, plans sprints, assigns tasks, and tracks team delivery progress.',
    scopeSummaryAr: 'ظٹظ†ط³ظ‚ ط§ظ„ظ…ط´ط§ط±ظٹط¹ ظˆظٹط®ط·ط· ط¯ظˆط±ط§طھ ط§ظ„ط¹ظ…ظ„ ظˆظٹظˆط²ط¹ ط§ظ„ظ…ظ‡ط§ظ… ظˆظٹطھط§ط¨ط¹ طھظ‚ط¯ظ… ط§ظ„ظپط±ظٹظ‚.',
    sensitiveAccess: 'Operational team visibility without unauthorized access to company-wide payroll processing.',
    sensitiveAccessAr: 'ط±ط¤ظٹط© طھط´ط؛ظٹظ„ظٹط© ظ„ظ„ظپط±ظٹظ‚ ط¯ظˆظ† طµظ„ط§ط­ظٹط© ط؛ظٹط± ظ…طµط±ط­ ط¨ظ‡ط§ ط¹ظ„ظ‰ ظ…ط¹ط§ظ„ط¬ط© ط±ظˆط§طھط¨ ط§ظ„ط´ط±ظƒط©.',
    permissions: [
      {
        module: 'Projects & Sprints',
        moduleAr: 'ط§ظ„ظ…ط´ط§ط±ظٹط¹ ظˆط¯ظˆط±ط§طھ ط§ظ„ط¹ظ…ظ„',
        access: 'Create projects, plan sprints & monitor deadlines',
        accessAr: 'ط¥ظ†ط´ط§ط، ط§ظ„ظ…ط´ط§ط±ظٹط¹ ظˆطھط®ط·ظٹط· ط§ظ„ط¯ظˆط±ط§طھ ظˆظ…ط±ط§ظ‚ط¨ط© ط§ظ„ظ…ظˆط§ط¹ظٹط¯',
        authorized: true,
      },
      {
        module: 'Task Management',
        moduleAr: 'ط¥ط¯ط§ط±ط© ط§ظ„ظ…ظ‡ط§ظ…',
        access: 'Create, assign & review team tasks',
        accessAr: 'ط¥ظ†ط´ط§ط، ظˆطھظˆط²ظٹط¹ ظˆظ…ط±ط§ط¬ط¹ط© ظ…ظ‡ط§ظ… ط§ظ„ظپط±ظٹظ‚',
        authorized: true,
      },
      {
        module: 'Team Collaboration',
        moduleAr: 'طھط¹ط§ظˆظ† ط§ظ„ظپط±ظٹظ‚',
        access: 'Manage team members & review uploaded files',
        accessAr: 'طھظ†ط¸ظٹظ… ط£ط¹ط¶ط§ط، ط§ظ„ظپط±ظٹظ‚ ظˆظ…ط±ط§ط¬ط¹ط© ط§ظ„ظ…ظ„ظپط§طھ ط§ظ„ظ…ط±ظپظˆط¹ط©',
        authorized: true,
      },
      {
        module: 'Overtime Review',
        moduleAr: 'ظ…ط±ط§ط¬ط¹ط© ط§ظ„ط¥ط¶ط§ظپظٹ',
        access: 'Initial operational verification (per policy)',
        accessAr: 'ظ…ط±ط§ط¬ط¹ط© طھط´ط؛ظٹظ„ظٹط© ط£ظˆظ„ظٹط© ظˆظپظ‚ ط§ظ„ط³ظٹط§ط³ط©',
        authorized: true,
      },
      {
        module: 'Payroll Approval',
        moduleAr: 'ط§ط¹طھظ…ط§ط¯ ط§ظ„ط±ظˆط§طھط¨',
        access: 'Protected â€” restricted to Finance / Management',
        accessAr: 'ظ…ط­ظ…ظٹ â€” ظ…ظ‚طھطµط± ط¹ظ„ظ‰ ط§ظ„ظ…ط§ظ„ظٹط© ظˆط§ظ„ط¥ط¯ط§ط±ط©',
        authorized: false,
      },
    ],
  },
  {
    id: 'hr-officer',
    title: 'HR / Attendance Officer',
    titleAr: 'ظ…ط³ط¤ظˆظ„ ط§ظ„ظ…ظˆط§ط±ط¯ ط§ظ„ط¨ط´ط±ظٹط© / ط§ظ„ط­ط¶ظˆط±',
    scopeSummary: 'Oversees attendance logs, Green/Blue/Black card tracking, lateness, absences, and leaves.',
    scopeSummaryAr: 'ظٹط´ط±ظپ ط¹ظ„ظ‰ ط³ط¬ظ„ط§طھ ط§ظ„ط­ط¶ظˆط± ظˆظ…طھط§ط¨ط¹ط© ط§ظ„ظƒط±ظˆطھ ظˆط§ظ„طھط£ط®ظٹط± ظˆط§ظ„ط؛ظٹط§ط¨ ظˆط§ظ„ط¥ط¬ط§ط²ط§طھ.',
    sensitiveAccess: 'Authorized access to employee attendance & leave records protected by backend role checks.',
    sensitiveAccessAr: 'ظˆطµظˆظ„ ظ…طµط±ط­ ط¨ظ‡ ظ„ط³ط¬ظ„ط§طھ ط§ظ„ط­ط¶ظˆط± ظˆط§ظ„ط¥ط¬ط§ط²ط§طھ ظ…ط­ظ…ظٹ ط¨ط§ظ„طھط­ظ‚ظ‚ ط§ظ„ط®ظ„ظپظٹ ظ„ظ„ط£ط¯ظˆط§ط±.',
    permissions: [
      {
        module: 'Attendance Logs',
        moduleAr: 'ط³ط¬ظ„ط§طھ ط§ظ„ط­ط¶ظˆط±',
        access: 'Review & audit all check-in/out records',
        accessAr: 'ظ…ط±ط§ط¬ط¹ط© ظˆطھط¯ظ‚ظٹظ‚ ط¬ظ…ظٹط¹ ط³ط¬ظ„ط§طھ ط§ظ„ط­ط¶ظˆط± ظˆط§ظ„ط§ظ†طµط±ط§ظپ',
        authorized: true,
      },
      {
        module: 'Card Classification',
        moduleAr: 'طھطµظ†ظٹظپ ط§ظ„ظƒط±ظˆطھ',
        access: 'Monitor Green, Blue & Black card balances',
        accessAr: 'ظ…طھط§ط¨ط¹ط© ط£ط±طµط¯ط© ط§ظ„ظƒط±ظˆطھ ط§ظ„ط£ط®ط¶ط± ظˆط§ظ„ط£ط²ط±ظ‚ ظˆط§ظ„ط£ط³ظˆط¯',
        authorized: true,
      },
      {
        module: 'Leave Management',
        moduleAr: 'ط¥ط¯ط§ط±ط© ط§ظ„ط¥ط¬ط§ط²ط§طھ',
        access: 'Process & track employee leave requests',
        accessAr: 'ظ…ط¹ط§ظ„ط¬ط© ظˆظ…طھط§ط¨ط¹ط© ط·ظ„ط¨ط§طھ ط¥ط¬ط§ط²ط§طھ ط§ظ„ظ…ظˆط¸ظپظٹظ†',
        authorized: true,
      },
      {
        module: 'Attendance Reports',
        moduleAr: 'طھظ‚ط§ط±ظٹط± ط§ظ„ط­ط¶ظˆط±',
        access: 'Generate organization-wide attendance reports',
        accessAr: 'ط¥طµط¯ط§ط± طھظ‚ط§ط±ظٹط± ط§ظ„ط­ط¶ظˆط± ط¹ظ„ظ‰ ظ…ط³طھظˆظ‰ ط§ظ„ظ…ط¤ط³ط³ط©',
        authorized: true,
      },
      {
        module: 'Salary Disbursement',
        moduleAr: 'طµط±ظپ ط§ظ„ط±ظˆط§طھط¨',
        access: 'Separated from Payroll Finance approval',
        accessAr: 'ظ…ظپطµظˆظ„ ط¹ظ† ط§ط¹طھظ…ط§ط¯ ط§ظ„ظ…ط§ظ„ظٹط© ظ„ظ„ط±ظˆط§طھط¨',
        authorized: false,
      },
    ],
  },
  {
    id: 'payroll-officer',
    title: 'Payroll Officer / Finance',
    titleAr: 'ظ…ط³ط¤ظˆظ„ ط§ظ„ط±ظˆط§طھط¨ / ط§ظ„ظ…ط§ظ„ظٹط©',
    scopeSummary: 'Executes salary calculations incorporating approved overtime, bonuses, and attendance deductions.',
    scopeSummaryAr: 'ظٹظ†ظپط° ط­ط³ط§ط¨ط§طھ ط§ظ„ط±ظˆط§طھط¨ ط´ط§ظ…ظ„ط© ط§ظ„ط¥ط¶ط§ظپظٹ ط§ظ„ظ…ط¹طھظ…ط¯ ظˆط§ظ„ظ…ظƒط§ظپط¢طھ ظˆط®طµظˆظ…ط§طھ ط§ظ„ط­ط¶ظˆط±.',
    sensitiveAccess: 'Strict financial authorization protecting salary, bonus, and deduction records.',
    sensitiveAccessAr: 'طµظ„ط§ط­ظٹط§طھ ظ…ط§ظ„ظٹط© طµط§ط±ظ…ط© ظ„ط­ظ…ط§ظٹط© ط¨ظٹط§ظ†ط§طھ ط§ظ„ط±ظˆط§طھط¨ ظˆط§ظ„ظ…ظƒط§ظپط¢طھ ظˆط§ظ„ط®طµظˆظ…ط§طھ.',
    permissions: [
      {
        module: 'Salary Calculations',
        moduleAr: 'ط­ط³ط§ط¨ط§طھ ط§ظ„ط±ظˆط§طھط¨',
        access: 'Calculate monthly payroll & entitlements',
        accessAr: 'ط­ط³ط§ط¨ ط§ظ„ط±ظˆط§طھط¨ ط§ظ„ط´ظ‡ط±ظٹط© ظˆط§ظ„ظ…ط³طھط­ظ‚ط§طھ',
        authorized: true,
      },
      {
        module: 'Overtime Integration',
        moduleAr: 'ط¯ظ…ط¬ ط§ظ„ط¥ط¶ط§ظپظٹ',
        access: 'Import approved overtime hours into payroll',
        accessAr: 'ط¥ط¯ط±ط§ط¬ ط³ط§ط¹ط§طھ ط§ظ„ط¹ظ…ظ„ ط§ظ„ط¥ط¶ط§ظپظٹ ط§ظ„ظ…ط¹طھظ…ط¯ط© ظپظٹ ط§ظ„ط±ظˆط§طھط¨',
        authorized: true,
      },
      {
        module: 'Deductions & Fines',
        moduleAr: 'ط§ظ„ط®طµظˆظ…ط§طھ ظˆط§ظ„ط؛ط±ط§ظ…ط§طھ',
        access: 'Apply documented attendance rules & fines',
        accessAr: 'طھط·ط¨ظٹظ‚ ظ‚ظˆط§ط¹ط¯ ط§ظ„ط­ط¶ظˆط± ظˆط§ظ„ط؛ط±ط§ظ…ط§طھ ط§ظ„ظ…ظˆط«ظ‚ط©',
        authorized: true,
      },
      {
        module: 'Payroll Reports',
        moduleAr: 'طھظ‚ط§ط±ظٹط± ط§ظ„ط±ظˆط§طھط¨',
        access: 'Prepare payroll cycles for management approval',
        accessAr: 'طھط¬ظ‡ظٹط² ط¯ظˆط±ط§طھ ط§ظ„ط±ظˆط§طھط¨ ظ„ط§ط¹طھظ…ط§ط¯ ط§ظ„ط¥ط¯ط§ط±ط©',
        authorized: true,
      },
      {
        module: 'Task & Sprint Editing',
        moduleAr: 'طھط¹ط¯ظٹظ„ ط§ظ„ظ…ظ‡ط§ظ… ظˆط§ظ„ط¯ظˆط±ط§طھ',
        access: 'Read-only or non-operational project scope',
        accessAr: 'ط®ط§ط±ط¬ ظ†ط·ط§ظ‚ ط§ظ„طھط¹ط¯ظٹظ„ ط§ظ„طھط´ط؛ظٹظ„ظٹ ظ„ظ„ظ…ط´ط§ط±ظٹط¹',
        authorized: false,
      },
    ],
  },
  {
    id: 'manager',
    title: 'Manager',
    titleAr: 'ط§ظ„ظ…ط¯ظٹط±',
    scopeSummary: 'Cross-functional visibility across project progress, overtime approvals, payroll sign-off, and reports.',
    scopeSummaryAr: 'ط±ط¤ظٹط© ط´ط§ظ…ظ„ط© ظ„طھظ‚ط¯ظ… ط§ظ„ظ…ط´ط§ط±ظٹط¹ ظˆط§ط¹طھظ…ط§ط¯ ط§ظ„ط¹ظ…ظ„ ط§ظ„ط¥ط¶ط§ظپظٹ ظˆط§ظ„ط±ظˆط§طھط¨ ظˆط§ظ„طھظ‚ط§ط±ظٹط±.',
    sensitiveAccess: 'High-level approval authority enforced via backend authorization policies.',
    sensitiveAccessAr: 'ط³ظ„ط·ط© ط§ط¹طھظ…ط§ط¯ ط¹ظ„ظٹط§ ظ…ط·ط¨ظ‚ط© ط¹ط¨ط± ط³ظٹط§ط³ط§طھ ط§ظ„ط­ظ…ط§ظٹط© ظپظٹ ط§ظ„ط®ط§ط¯ظ….',
    permissions: [
      {
        module: 'Payroll Approval',
        moduleAr: 'ط§ط¹طھظ…ط§ط¯ ط§ظ„ط±ظˆط§طھط¨',
        access: 'Final review & approval of payroll cycles',
        accessAr: 'ط§ظ„ظ…ط±ط§ط¬ط¹ط© ظˆط§ظ„ط§ط¹طھظ…ط§ط¯ ط§ظ„ظ†ظ‡ط§ط¦ظٹ ظ„ط¯ظˆط±ط§طھ ط§ظ„ط±ظˆط§طھط¨',
        authorized: true,
      },
      {
        module: 'Overtime Approval',
        moduleAr: 'ط§ط¹طھظ…ط§ط¯ ط§ظ„ط¹ظ…ظ„ ط§ظ„ط¥ط¶ط§ظپظٹ',
        access: 'Approve or reject submitted overtime requests',
        accessAr: 'ط§ظ„ظ…ظˆط§ظپظ‚ط© ط£ظˆ ط§ظ„ط±ظپط¶ ط¹ظ„ظ‰ ط·ظ„ط¨ط§طھ ط§ظ„ط¥ط¶ط§ظپظٹ',
        authorized: true,
      },
      {
        module: 'Project Oversight',
        moduleAr: 'ط§ظ„ط¥ط´ط±ط§ظپ ط¹ظ„ظ‰ ط§ظ„ظ…ط´ط§ط±ظٹط¹',
        access: 'Monitor project status, sprints & deadlines',
        accessAr: 'ظ…ط±ط§ظ‚ط¨ط© ط­ط§ظ„ط© ط§ظ„ظ…ط´ط§ط±ظٹط¹ ظˆط§ظ„ط¯ظˆط±ط§طھ ظˆط§ظ„ظ…ظˆط§ط¹ظٹط¯',
        authorized: true,
      },
      {
        module: 'Executive Reports',
        moduleAr: 'ط§ظ„طھظ‚ط§ط±ظٹط± ط§ظ„طھظ†ظپظٹط°ظٹط©',
        access: 'Access attendance, overtime & financial reports',
        accessAr: 'ط§ظ„ظˆطµظˆظ„ ظ„طھظ‚ط§ط±ظٹط± ط§ظ„ط­ط¶ظˆط± ظˆط§ظ„ط¥ط¶ط§ظپظٹ ظˆط§ظ„ظ…ط§ظ„ظٹط©',
        authorized: true,
      },
      {
        module: 'System Configuration',
        moduleAr: 'ط¥ط¹ط¯ط§ط¯ط§طھ ط§ظ„ظ†ط¸ط§ظ…',
        access: 'Separated from low-level admin controls',
        accessAr: 'ظ…ظپطµظˆظ„ ط¹ظ† طµظ„ط§ط­ظٹط§طھ ط§ظ„ط¥ط¯ط§ط±ط© ط§ظ„طھظ‚ظ†ظٹط© ط§ظ„ظ…ط¨ط§ط´ط±ط©',
        authorized: false,
      },
    ],
  },
  {
    id: 'admin',
    title: 'System Administrator',
    titleAr: 'ظ…ط¯ظٹط± ط§ظ„ظ†ط¸ط§ظ…',
    note: 'Included if enabled in final implementation',
    noteAr: 'ظ…ظڈط¯ط±ط¬ ط¥ط°ط§ طھظ… طھظپط¹ظٹظ„ظ‡ ظپظٹ ط§ظ„طھظ†ظپظٹط° ط§ظ„ظ†ظ‡ط§ط¦ظٹ',
    scopeSummary: 'Manages user accounts, role assignments, and platform-level configuration boundaries.',
    scopeSummaryAr: 'ظٹط¯ظٹط± ط­ط³ط§ط¨ط§طھ ط§ظ„ظ…ط³طھط®ط¯ظ…ظٹظ† ظˆطھظˆط²ظٹط¹ ط§ظ„ط£ط¯ظˆط§ط± ظˆط­ط¯ظˆط¯ ط§ظ„طµظ„ط§ط­ظٹط§طھ ط¹ظ„ظ‰ ظ…ط³طھظˆظ‰ ط§ظ„ظ…ظ†طµط©.',
    sensitiveAccess: 'Governs role permissions and system access security across all modules.',
    sensitiveAccessAr: 'ظٹظ†ط¸ظ… طµظ„ط§ط­ظٹط§طھ ط§ظ„ط£ط¯ظˆط§ط± ظˆط£ظ…ظ† ط§ظ„ظˆطµظˆظ„ ط¹ط¨ط± ط¬ظ…ظٹط¹ ط§ظ„ظˆط­ط¯ط§طھ.',
    permissions: [
      {
        module: 'User Accounts',
        moduleAr: 'ط­ط³ط§ط¨ط§طھ ط§ظ„ظ…ط³طھط®ط¯ظ…ظٹظ†',
        access: 'Provision & manage employee workspace accounts',
        accessAr: 'ط¥ظ†ط´ط§ط، ظˆط¥ط¯ط§ط±ط© ط­ط³ط§ط¨ط§طھ ط§ظ„ظ…ظˆط¸ظپظٹظ† ظپظٹ ط§ظ„ظ…ظ†طµط©',
        authorized: true,
      },
      {
        module: 'Role Assignment',
        moduleAr: 'طھط¹ظٹظٹظ† ط§ظ„ط£ط¯ظˆط§ط±',
        access: 'Assign & enforce RBAC role definitions',
        accessAr: 'طھط¹ظٹظٹظ† ظˆطھط·ط¨ظٹظ‚ طµظ„ط§ط­ظٹط§طھ ظƒظ„ ط¯ظˆط± ظˆط¸ظٹظپظٹ',
        authorized: true,
      },
      {
        module: 'Security Policies',
        moduleAr: 'ط³ظٹط§ط³ط§طھ ط§ظ„ط£ظ…ط§ظ†',
        access: 'Maintain backend authorization boundaries',
        accessAr: 'ط§ظ„ط­ظپط§ط¸ ط¹ظ„ظ‰ ط­ط¯ظˆط¯ ط§ظ„ط­ظ…ط§ظٹط© ظپظٹ ط§ظ„ط®ط§ط¯ظ… ط§ظ„ط®ظ„ظپظٹ',
        authorized: true,
      },
      {
        module: 'Platform Structure',
        moduleAr: 'ظ‡ظٹظƒظ„ ط§ظ„ظ…ظ†طµط©',
        access: 'Configure core organizational parameters',
        accessAr: 'طھظ‡ظٹط¦ط© ط§ظ„ط¥ط¹ط¯ط§ط¯ط§طھ ط§ظ„طھظ†ط¸ظٹظ…ظٹط© ط§ظ„ط£ط³ط§ط³ظٹط©',
        authorized: true,
      },
      {
        module: 'Payroll Sign-off',
        moduleAr: 'ط§ط¹طھظ…ط§ط¯ طµط±ظپ ط§ظ„ط±ظˆط§طھط¨',
        access: 'Audited separation from financial approval',
        accessAr: 'ظپطµظ„ ط±ظ‚ط§ط¨ظٹ ط¹ظ† ط§ظ„ط§ط¹طھظ…ط§ط¯ ط§ظ„ظ…ط§ظ„ظٹ ط§ظ„ظ…ط¨ط§ط´ط±',
        authorized: false,
      },
    ],
  },
];

export const INITIAL_ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    id: 'client-layer',
    layerName: 'Client Presentation Layer',
    layerNameAr: 'ط·ط¨ظ‚ط© ط§ظ„ط¹ط±ط¶ ظˆط§ظ„ظˆط§ط¬ظ‡ط© ط§ظ„ط£ظ…ط§ظ…ظٹط©',
    placeholderTech: '[Confirm Frontend Framework & UI Stack]',
    confirmationNote: 'Editable placeholder â€” confirm exact framework from project source code',
    confirmationNoteAr: 'ط®ط§ظ†ط© ظ‚ط§ط¨ظ„ط© ظ„ظ„طھط¹ط¯ظٹظ„ â€” ظٹطھظ… طھط£ظƒظٹط¯ ط§ظ„طھظ‚ظ†ظٹط© ط§ظ„ط¯ظ‚ظٹظ‚ط© ظ…ظ† ظƒظˆط¯ ط§ظ„ظ…ط´ط±ظˆط¹',
    responsibilities: [
      { en: 'Role-adaptive workspace dashboards', ar: 'ظ„ظˆط­ط§طھ طھط­ظƒظ… طھطھظƒظٹظپ ظ…ط¹ ط¯ظˆط± ظƒظ„ ظ…ط³طھط®ط¯ظ…' },
      {
        en: 'Attendance check-in, task boards & sprint views',
        ar: 'ط´ط§ط´ط§طھ طھط³ط¬ظٹظ„ ط§ظ„ط­ط¶ظˆط± ظˆظ„ظˆط­ط§طھ ط§ظ„ظ…ظ‡ط§ظ… ظˆط¯ظˆط±ط§طھ ط§ظ„ط¹ظ…ظ„',
      },
      { en: 'Interactive reports & notification feeds', ar: 'طھظ‚ط§ط±ظٹط± طھظپط§ط¹ظ„ظٹط© ظˆطھظ†ط¨ظٹظ‡ط§طھ ظپظˆط±ظٹط©' },
    ],
  },
  {
    id: 'api-layer',
    layerName: 'Application & API Layer',
    layerNameAr: 'ط·ط¨ظ‚ط© ط§ظ„طھط·ط¨ظٹظ‚ ظˆظˆط§ط¬ظ‡ط§طھ ط§ظ„ط¨ط±ظ…ط¬ط© (API)',
    placeholderTech: '[Confirm Backend Framework & API Style]',
    confirmationNote: 'Editable placeholder â€” confirm exact backend runtime from project documentation',
    confirmationNoteAr: 'ط®ط§ظ†ط© ظ‚ط§ط¨ظ„ط© ظ„ظ„طھط¹ط¯ظٹظ„ â€” ظٹطھظ… طھط£ظƒظٹط¯ ط¨ظٹط¦ط© ط§ظ„طھط´ط؛ظٹظ„ ط§ظ„ط®ظ„ظپظٹط© ظ…ظ† ط§ظ„طھظˆط«ظٹظ‚',
    responsibilities: [
      { en: 'Request routing & input validation', ar: 'طھظˆط¬ظٹظ‡ ط§ظ„ط·ظ„ط¨ط§طھ ظˆط§ظ„طھط­ظ‚ظ‚ ظ…ظ† ط§ظ„ظ…ط¯ط®ظ„ط§طھ' },
      {
        en: 'Attendance card evaluation & overtime workflows',
        ar: 'طھظ‚ظٹظٹظ… ظƒط±ظˆطھ ط§ظ„ط­ط¶ظˆط± ظˆط³ظٹط± ط¹ظ…ظ„ ط§ظ„ط¥ط¶ط§ظپظٹ',
      },
      {
        en: 'Payroll calculation engine & report generation',
        ar: 'ظ…ط­ط±ظƒ ط­ط³ط§ط¨ ط§ظ„ط±ظˆط§طھط¨ ظˆط¥طµط¯ط§ط± ط§ظ„طھظ‚ط§ط±ظٹط±',
      },
    ],
  },
  {
    id: 'security-layer',
    layerName: 'Authentication & Authorization Layer',
    layerNameAr: 'ط·ط¨ظ‚ط© ط§ظ„ظ…طµط§ط¯ظ‚ط© ظˆط­ظ…ط§ظٹط© ط§ظ„طµظ„ط§ط­ظٹط§طھ',
    placeholderTech: '[Confirm Auth Mechanism / Token & RBAC Policy]',
    confirmationNote: 'Editable placeholder â€” confirm exact auth implementation from source code',
    confirmationNoteAr: 'ط®ط§ظ†ط© ظ‚ط§ط¨ظ„ط© ظ„ظ„طھط¹ط¯ظٹظ„ â€” ظٹطھظ… طھط£ظƒظٹط¯ ط¢ظ„ظٹط© ط§ظ„ظ…طµط§ط¯ظ‚ط© ظ…ظ† ط§ظ„ظƒظˆط¯ ط§ظ„ظ…طµط¯ط±ظٹ',
    responsibilities: [
      { en: 'Identity verification on login', ar: 'ط§ظ„طھط­ظ‚ظ‚ ظ…ظ† ط§ظ„ظ‡ظˆظٹط© ط¹ظ†ط¯ طھط³ط¬ظٹظ„ ط§ظ„ط¯ط®ظˆظ„' },
      {
        en: 'Role-based access control (Employee to Manager)',
        ar: 'ط§ظ„طھط­ظƒظ… ظپظٹ ط§ظ„ظˆطµظˆظ„ ط­ط³ط¨ ط§ظ„ط¯ظˆط± (ظ…ظ† ط§ظ„ظ…ظˆط¸ظپ ط¥ظ„ظ‰ ط§ظ„ظ…ط¯ظٹط±)',
      },
      {
        en: 'Protection of sensitive attendance & payroll endpoints',
        ar: 'ط­ظ…ط§ظٹط© ط¨ظٹط§ظ†ط§طھ ظˆظ†ظ‚ط§ط· ط§طھطµط§ظ„ ط§ظ„ط­ط¶ظˆط± ظˆط§ظ„ط±ظˆط§طھط¨ ط§ظ„ط­ط³ط§ط³ط©',
      },
    ],
  },
  {
    id: 'data-layer',
    layerName: 'Data Persistence Layer',
    layerNameAr: 'ط·ط¨ظ‚ط© طھط®ط²ظٹظ† ظˆط¥ط¯ط§ط±ط© ط§ظ„ط¨ظٹط§ظ†ط§طھ',
    placeholderTech: '[Confirm Database Engine & ORM]',
    confirmationNote: 'Editable placeholder â€” confirm exact database engine from project documentation',
    confirmationNoteAr: 'ط®ط§ظ†ط© ظ‚ط§ط¨ظ„ط© ظ„ظ„طھط¹ط¯ظٹظ„ â€” ظٹطھظ… طھط£ظƒظٹط¯ ظ…ط­ط±ظƒ ظ‚ط§ط¹ط¯ط© ط§ظ„ط¨ظٹط§ظ†ط§طھ ظ…ظ† ط§ظ„طھظˆط«ظٹظ‚',
    responsibilities: [
      {
        en: 'Employees, teams, roles & organizational records',
        ar: 'ط¨ظٹط§ظ†ط§طھ ط§ظ„ظ…ظˆط¸ظپظٹظ† ظˆط§ظ„ظپط±ظ‚ ظˆط§ظ„ط£ط¯ظˆط§ط± ظˆط§ظ„ظ‡ظٹظƒظ„ ط§ظ„طھظ†ط¸ظٹظ…ظٹ',
      },
      {
        en: 'Attendance timestamps, cards & overtime logs',
        ar: 'طھظˆظ‚ظٹطھط§طھ ط§ظ„ط­ط¶ظˆط± ظˆط§ظ„ظƒط±ظˆطھ ظˆط³ط¬ظ„ط§طھ ط§ظ„ط¹ظ…ظ„ ط§ظ„ط¥ط¶ط§ظپظٹ',
      },
      {
        en: 'Payroll cycles, projects, sprints, tasks & files',
        ar: 'ط¯ظˆط±ط§طھ ط§ظ„ط±ظˆط§طھط¨ ظˆط§ظ„ظ…ط´ط§ط±ظٹط¹ ظˆط§ظ„ظ…ظ‡ط§ظ… ظˆط§ظ„ظ…ظ„ظپط§طھ',
      },
    ],
  },
];

export const SCREENSHOT_PLACEHOLDERS: ScreenshotPlaceholder[] = [
  {
    id: 'shot-1',
    index: '01',
    title: 'Smart WorkSpace â€” Sign-In Portal',
    titleAr: 'ط´ط§ط´ط© طھط³ط¬ظٹظ„ ط§ظ„ط¯ط®ظˆظ„ ط¥ظ„ظ‰ ط§ظ„ظ…ظ†طµط©',
    caption:
      'The entry point of the platform. Every user signs in with their email and password to access the workspace configured for their role.',
    captionAr:
      'ظ†ظ‚ط·ط© ط§ظ„ط¨ط¯ط§ظٹط© ظپظٹ ط§ظ„ظ…ظ†طµط© ط­ظٹط« ظٹط³ط¬ظ„ ظƒظ„ ظ…ط³طھط®ط¯ظ… ط§ظ„ط¯ط®ظˆظ„ ظ„ظ„ظˆطµظˆظ„ ط¥ظ„ظ‰ ظ…ط³ط§ط­ط© ط§ظ„ط¹ظ…ظ„ ط§ظ„ط®ط§طµط© ط¨ط¯ظˆط±ظ‡.',
    moduleRef: 'Step 01 آ· Entry & Authentication',
    moduleRefAr: 'ط¨ظˆط§ط¨ط© طھط³ط¬ظٹظ„ ط§ظ„ط¯ط®ظˆظ„',
    imageUrl: `${import.meta.env.BASE_URL}assets/aistudio/image_d7fa395d.webp`,
  },
  {
    id: 'shot-2',
    index: '02',
    title: 'Employee â€” Personal Workspace Dashboard',
    titleAr: 'ظ„ظˆط­ط© طھط­ظƒظ… ط§ظ„ظ…ظˆط¸ظپ',
    caption:
      'Once signed in, the employee sees their attendance summary, total recorded working hours, assigned projects progress, and current tasks at a glance.',
    captionAr:
      'ط¨ط¹ط¯ طھط³ط¬ظٹظ„ ط§ظ„ط¯ط®ظˆظ„ ظٹطھط§ط¨ط¹ ط§ظ„ظ…ظˆط¸ظپ ظ…ظ„ط®طµ ط­ط¶ظˆط±ظ‡ ظˆط³ط§ط¹ط§طھ ط¹ظ…ظ„ظ‡ ظˆظ…ط´ط§ط±ظٹط¹ظ‡ ظˆظ…ظ‡ط§ظ…ظ‡ ط§ظ„ط­ط§ظ„ظٹط©.',
    moduleRef: 'Step 02 آ· Employee Home',
    moduleRefAr: 'ط§ظ„طµظپط­ط© ط§ظ„ط±ط¦ظٹط³ظٹط© ظ„ظ„ظ…ظˆط¸ظپ',
    imageUrl: `${import.meta.env.BASE_URL}assets/aistudio/image_7f853071.webp`,
  },
  {
    id: 'shot-3',
    index: '03',
    title: 'Employee â€” Daily Attendance & Calendar',
    titleAr: 'ط§ظ„ط­ط¶ظˆط± ط§ظ„ظٹظˆظ…ظٹ ظˆط§ظ„طھظ‚ظˆظٹظ… ط§ظ„ط´ظ‡ط±ظٹ',
    caption:
      'Employees check in and check out daily, monitor present, late, and absent totals, and select any date in the Monthly Overview calendar to view exact timestamps.',
    captionAr:
      'ظٹط³ط¬ظ„ ط§ظ„ظ…ظˆط¸ظپ ط§ظ„ط­ط¶ظˆط± ظˆط§ظ„ط§ظ†طµط±ط§ظپ ظˆظٹط±ط§ط¬ط¹ ط¥ط­طµط§ط¦ظٹط§طھ ط§ظ„ط´ظ‡ط± ظˆطھظپط§طµظٹظ„ ظƒظ„ ظٹظˆظ… ظ…ظ† ط§ظ„طھظ‚ظˆظٹظ….',
    moduleRef: 'Step 03 آ· Daily Check-In',
    moduleRefAr: 'طھط³ط¬ظٹظ„ ط§ظ„ط­ط¶ظˆط± ط§ظ„ظٹظˆظ…ظٹ',
    imageUrl: `${import.meta.env.BASE_URL}assets/aistudio/image_4e03622b.webp`,
  },
  {
    id: 'shot-4',
    index: '04',
    title: 'Employee â€” Overtime Requests & History',
    titleAr: 'ط·ظ„ط¨ط§طھ ظˆط³ط¬ظ„ ط§ظ„ط¹ظ…ظ„ ط§ظ„ط¥ط¶ط§ظپظٹ',
    caption:
      'Employees submit extra working hours linked to a specific project and reason within the daily limit, while tracking approved amounts, pending requests, and full history.',
    captionAr:
      'ظٹظ‚ط¯ظ… ط§ظ„ظ…ظˆط¸ظپ ط·ظ„ط¨ط§طھ ط§ظ„ط¹ظ…ظ„ ط§ظ„ط¥ط¶ط§ظپظٹ ط§ظ„ظ…ط±طھط¨ط·ط© ط¨ط§ظ„ظ…ط´ط±ظˆط¹ ظˆظٹطھط§ط¨ط¹ ط­ط§ظ„ط© ط§ظ„ظ…ظˆط§ظپظ‚ط© ظˆط§ظ„ط³ط¬ظ„ ط§ظ„ظƒط§ظ…ظ„.',
    moduleRef: 'Step 04 آ· Overtime Submission',
    moduleRefAr: 'ط·ظ„ط¨ط§طھ ط§ظ„ط¹ظ…ظ„ ط§ظ„ط¥ط¶ط§ظپظٹ',
    imageUrl: `${import.meta.env.BASE_URL}assets/aistudio/image_4b054d92.webp`,
  },
  {
    id: 'shot-5',
    index: '05',
    title: 'Team Leader â€” Tasks Management',
    titleAr: 'ط¥ط¯ط§ط±ط© ط§ظ„ظ…ظ‡ط§ظ… ظ„ظ‚ط§ط¦ط¯ ط§ظ„ظپط±ظٹظ‚',
    caption:
      'Team Leaders create new tasks, assign them to team members, filter by status (To Do, In Progress, Completed), and track completion progress and due dates.',
    captionAr:
      'ظٹظ†ط´ط¦ ظ‚ط§ط¦ط¯ ط§ظ„ظپط±ظٹظ‚ ط§ظ„ظ…ظ‡ط§ظ… ظˆظٹط¹ظٹظ†ظ‡ط§ ظ„ظ„ط£ط¹ط¶ط§ط، ظˆظٹطھط§ط¨ط¹ ظ†ط³ط¨ ط§ظ„ط¥ظ†ط¬ط§ط² ظˆظ…ظˆط§ط¹ظٹط¯ ط§ظ„طھط³ظ„ظٹظ….',
    moduleRef: 'Step 05 آ· Team Coordination',
    moduleRefAr: 'ط¥ط¯ط§ط±ط© ط§ظ„ظ…ظ‡ط§ظ… ظˆط§ظ„ظپط±ظ‚',
    imageUrl: `${import.meta.env.BASE_URL}assets/aistudio/image_ead5bb49.webp`,
  },
  {
    id: 'shot-6',
    index: '06',
    title: 'HR Officer â€” Live Attendance Dashboard',
    titleAr: 'ظ„ظˆط­ط© طھط­ظƒظ… ط§ظ„ظ…ظˆط§ط±ط¯ ط§ظ„ط¨ط´ط±ظٹط©',
    caption:
      'HR monitors daily attendance records, on-time vs. late or absent counts, active attendance cards, and notifications in real time, with quick access to add new employees.',
    captionAr:
      'ظٹطھط§ط¨ط¹ ظ…ط³ط¤ظˆظ„ ط§ظ„ظ…ظˆط§ط±ط¯ ط§ظ„ط¨ط´ط±ظٹط© ط§ظ„ط­ط¶ظˆط± ط§ظ„ظٹظˆظ…ظٹ ظˆط§ظ„ظƒط±ظˆطھ ط§ظ„ظ†ط´ط·ط© ظˆط§ظ„طھظ†ط¨ظٹظ‡ط§طھ ظˆط¥ط¶ط§ظپط© ط§ظ„ظ…ظˆط¸ظپظٹظ†.',
    moduleRef: 'Step 06 آ· HR Oversight',
    moduleRefAr: 'ط¥ط´ط±ط§ظپ ط§ظ„ظ…ظˆط§ط±ط¯ ط§ظ„ط¨ط´ط±ظٹط©',
    imageUrl: `${import.meta.env.BASE_URL}assets/aistudio/image_5bff9a11.webp`,
  },
  {
    id: 'shot-7',
    index: '07',
    title: 'Finance â€” Fines & Green Card Rewards',
    titleAr: 'ط§ظ„ظ…ط§ظ„ظٹط© â€” ط§ظ„ط؛ط±ط§ظ…ط§طھ ظˆظ…ظƒط§ظپط¢طھ ط§ظ„ظƒط§ط±طھ ط§ظ„ط£ط®ط¶ط±',
    caption:
      'Finance views the Green Card leaderboard, evaluates punctual employees for monetary rewards, and manages unpaid attendance fines so every record flows into payroll.',
    captionAr:
      'طھط±ط§ط¬ط¹ ط§ظ„ظ…ط§ظ„ظٹط© ظ‚ط§ط¦ظ…ط© ط§ظ„ظƒط±ظˆطھ ط§ظ„ط®ط¶ط±ط§ط، ظˆطھط¹طھظ…ط¯ ط§ظ„ظ…ظƒط§ظپط¢طھ ظˆط§ظ„ط؛ط±ط§ظ…ط§طھ ظ„ط±ط¨ط·ظ‡ط§ ط¨ط§ظ„ط±ظˆط§طھط¨.',
    moduleRef: 'Step 07 آ· Rewards & Fines',
    moduleRefAr: 'ط§ظ„ظ…ظƒط§ظپط¢طھ ظˆط§ظ„ط؛ط±ط§ظ…ط§طھ',
    imageUrl: `${import.meta.env.BASE_URL}assets/aistudio/image_118c80b8.webp`,
  },
  {
    id: 'shot-8',
    index: '08',
    title: 'Finance â€” Monthly Payroll Generation',
    titleAr: 'ط§ظ„ظ…ط§ظ„ظٹط© â€” ظƒط´ظˆظپ ط§ظ„ط±ظˆط§طھط¨ ط§ظ„ط´ظ‡ط±ظٹط©',
    caption:
      'Finance manages each monthly payroll period, combining base salary, approved overtime, rewards, and fines into calculated net salaries ready for submission.',
    captionAr:
      'طھط¬ظ‡ط² ط§ظ„ظ…ط§ظ„ظٹط© ط±ظˆط§طھط¨ ط§ظ„ط´ظ‡ط± ط¨ط¯ظ…ط¬ ط§ظ„ط±ط§طھط¨ ط§ظ„ط£ط³ط§ط³ظٹ ظˆط§ظ„ط¥ط¶ط§ظپظٹ ظˆط§ظ„ظ…ظƒط§ظپط¢طھ ظˆط§ظ„ط®طµظˆظ…ط§طھ طھظ„ظ‚ط§ط¦ظٹط§ظ‹.',
    moduleRef: 'Step 08 آ· Payroll Processing',
    moduleRefAr: 'ط¥ط¹ط¯ط§ط¯ ط§ظ„ط±ظˆط§طھط¨',
    imageUrl: `${import.meta.env.BASE_URL}assets/aistudio/image_d134c97d.webp`,
  },
  {
    id: 'shot-9',
    index: '09',
    title: 'Employee â€” My Payslip Breakdown',
    titleAr: 'ط¨ظٹط§ظ† ط§ظ„ط±ط§طھط¨ ط§ظ„ط´ظ‡ط±ظٹ ظ„ظ„ظ…ظˆط¸ظپ',
    caption:
      'Closing the monthly cycle for the employee, this view displays their live net salary along with a transparent breakdown of basic pay, approved overtime sessions, rewards, and deductions.',
    captionAr:
      'ظٹط¹ط±ط¶ ظ„ظ„ظ…ظˆط¸ظپ طµط§ظپظٹ ط±ط§طھط¨ظ‡ ط§ظ„ط´ظ‡ط±ظٹ ظ…ط¹ طھظپط§طµظٹظ„ ط§ظ„ط±ط§طھط¨ ط§ظ„ط£ط³ط§ط³ظٹ ظˆط§ظ„ط¥ط¶ط§ظپظٹ ظˆط§ظ„ظ…ظƒط§ظپط¢طھ ظˆط§ظ„ط®طµظˆظ…ط§طھ.',
    moduleRef: 'Step 09 آ· Salary Transparency',
    moduleRefAr: 'ط´ظپط§ظپظٹط© ط§ظ„ط±ط§طھط¨',
    imageUrl: `${import.meta.env.BASE_URL}assets/aistudio/image_cc66b6b6.webp`,
  },
  {
    id: 'shot-10',
    index: '10',
    title: 'Admin â€” Company Overview Dashboard',
    titleAr: 'ظ„ظˆط­ط© ط§ظ„ط£ط¯ظ…ظ† â€” ظ†ط¸ط±ط© ط´ط§ظ…ظ„ط© ط¹ظ„ظ‰ ط§ظ„ط´ط±ظƒط©',
    caption:
      'At the executive level, the Admin Dashboard brings the entire organization togetherâ€”monitoring total employees, active projects, task completion analytics, attendance, disciplinary cards, and company settings.',
    captionAr:
      'طھظˆظپط± ظ„ظˆط­ط© ط§ظ„ط£ط¯ظ…ظ† ط±ط¤ظٹط© ط´ط§ظ…ظ„ط© ط¹ظ„ظ‰ ظ…ط³طھظˆظ‰ ط§ظ„ط´ط±ظƒط© ظ„ظ…طھط§ط¨ط¹ط© ط§ظ„ظ…ظˆط¸ظپظٹظ† ظˆط§ظ„ظ…ط´ط§ط±ظٹط¹ ظˆط§ظ„ظ…ظ‡ط§ظ… ظˆط§ظ„ط­ط¶ظˆط± ظˆط§ظ„ط¶ط¨ط· ط§ظ„ط¥ط¯ط§ط±ظٹ.',
    moduleRef: 'Step 10 آ· Admin Control',
    moduleRefAr: 'ظ„ظˆط­ط© طھط­ظƒظ… ط§ظ„ط£ط¯ظ…ظ†',
    imageUrl: `${import.meta.env.BASE_URL}assets/aistudio/image_ca60205e.webp`,
  },
  {
    id: 'shot-11',
    index: '11',
    title: 'Admin â€” Company Analytics & Trends',
    titleAr: 'ظ„ظˆط­ط© ط§ظ„ط£ط¯ظ…ظ† â€” طھط­ظ„ظٹظ„ط§طھ ط§ظ„ظ‚ظˆظ‰ ط§ظ„ط¹ط§ظ…ظ„ط© ظˆط§ظ„ط­ط¶ظˆط±',
    caption:
      'Gives the Admin visual analytics across the company, showing workforce distribution by department, recent 7-day attendance trends, and overall attendance rate.',
    captionAr:
      'طھظ‚ط¯ظ… ظ„ظ„ط£ط¯ظ…ظ† ط±ط³ظˆظ…ط§ظ‹ ط¨ظٹط§ظ†ظٹط© ظ„طھظˆط²ظٹط¹ ط§ظ„ظ…ظˆط¸ظپظٹظ† ط¹ظ„ظ‰ ط§ظ„ط£ظ‚ط³ط§ظ… ظˆظ…ظ†ط­ظ†ظ‰ ط§ظ„ط­ط¶ظˆط± ظˆظ†ط³ط¨ط© ط§ظ„ط§ظ„طھط²ط§ظ… ط§ظ„ط¹ط§ظ…ط©.',
    moduleRef: 'Step 11 آ· Admin Analytics',
    moduleRefAr: 'طھط­ظ„ظٹظ„ط§طھ ط§ظ„ط´ط±ظƒط©',
    imageUrl: `${import.meta.env.BASE_URL}assets/aistudio/image_5b480dc2.webp`,
  },
];

export const FUTURE_IMPROVEMENTS: FutureImprovement[] = [
  {
    id: 'mobile-app',
    title: 'Mobile Application',
    titleAr: 'طھط·ط¨ظٹظ‚ ظ„ظ„ظ‡ط§طھظپ ط§ظ„ظ…ط­ظ…ظˆظ„',
    description: 'Dedicated iOS and Android companion app for on-the-go check-ins, approvals, and task updates.',
    descriptionAr: 'طھط·ط¨ظٹظ‚ ظ…ط®طµطµ ظ„ط£ظ†ط¸ظ…ط© iOS ظˆAndroid ظ„طھط³ط¬ظٹظ„ ط§ظ„ط­ط¶ظˆط± ظˆط§ظ„ط§ط¹طھظ…ط§ط¯ط§طھ ظˆظ…طھط§ط¨ط¹ط© ط§ظ„ظ…ظ‡ط§ظ… ط£ط«ظ†ط§ط، ط§ظ„طھظ†ظ‚ظ„.',
  },
  {
    id: 'biometric',
    title: 'Biometric Integration',
    titleAr: 'ط§ظ„طھظƒط§ظ…ظ„ ظ…ط¹ ط§ظ„ط¨طµظ…ط© ظˆط§ظ„ط£ط¬ظ‡ط²ط© ط§ظ„ط­ظٹظˆظٹط©',
    description: 'Hardware fingerprint or facial recognition sync feeding directly into the attendance engine.',
    descriptionAr: 'ط±ط¨ط· ط£ط¬ظ‡ط²ط© ط§ظ„ط¨طµظ…ط© ط£ظˆ ط§ظ„طھط¹ط±ظپ ط¹ظ„ظ‰ ط§ظ„ظˆط¬ظ‡ ظ…ط¨ط§ط´ط±ط© ظ…ط¹ ظ…ط­ط±ظƒ ط§ظ„ط­ط¶ظˆط± ظˆط§ظ„ط§ظ†طµط±ط§ظپ.',
  },
  {
    id: 'analytics',
    title: 'Advanced Analytics',
    titleAr: 'طھط­ظ„ظٹظ„ط§طھ ظ…طھظ‚ط¯ظ…ط©',
    description: 'Deeper trend analysis across punctuality patterns, sprint velocity, and overtime distribution.',
    descriptionAr: 'طھط­ظ„ظٹظ„ ط£ط¹ظ…ظ‚ ظ„ط£ظ†ظ…ط§ط· ط§ظ„ط§ظ„طھط²ط§ظ… ط¨ط§ظ„ظˆظ‚طھ ظˆط³ط±ط¹ط© ط§ظ„ط¥ظ†ط¬ط§ط² ظˆطھظˆط²ظٹط¹ ط§ظ„ط¹ظ…ظ„ ط§ظ„ط¥ط¶ط§ظپظٹ.',
  },
  {
    id: 'notifications',
    title: 'Automated Notifications',
    titleAr: 'ط¥ط´ط¹ط§ط±ط§طھ ط¢ظ„ظٹط© ط°ظƒظٹط©',
    description: 'Multi-channel smart reminders across email and push alerts for deadlines and pending approvals.',
    descriptionAr: 'طھط°ظƒظٹط±ط§طھ ط¢ظ„ظٹط© ط¹ط¨ط± ط§ظ„ط¨ط±ظٹط¯ ظˆط§ظ„طھظ†ط¨ظٹظ‡ط§طھ ط§ظ„ظپظˆط±ظٹط© ظ„ظ„ظ…ظˆط§ط¹ظٹط¯ ط§ظ„ظ†ظ‡ط§ط¦ظٹط© ظˆط§ظ„ط·ظ„ط¨ط§طھ ط§ظ„ظ…ط¹ظ„ظ‚ط©.',
  },
  {
    id: 'calendar',
    title: 'Calendar Integration',
    titleAr: 'ط§ظ„طھظƒط§ظ…ظ„ ظ…ط¹ ط§ظ„طھظ‚ظˆظٹظ…',
    description: 'Two-way sync for project deadlines, sprint ceremonies, and approved employee leave schedules.',
    descriptionAr: 'ظ…ط²ط§ظ…ظ†ط© ط«ظ†ط§ط¦ظٹط© ظ„ظ…ظˆط§ط¹ظٹط¯ ط§ظ„ظ…ط´ط§ط±ظٹط¹ ظˆط¯ظˆط±ط§طھ ط§ظ„ط¹ظ…ظ„ ظˆط¬ط¯ط§ظˆظ„ ط§ظ„ط¥ط¬ط§ط²ط§طھ ط§ظ„ظ…ط¹طھظ…ط¯ط©.',
  },
  {
    id: 'reporting',
    title: 'Advanced Reporting',
    titleAr: 'طھظ‚ط§ط±ظٹط± ظ…طھظ‚ط¯ظ…ط© ظˆظ…ط®طµطµط©',
    description: 'Custom report builders and scheduled executive exports across HR, finance, and delivery teams.',
    descriptionAr: 'ط£ط¯ط§ط© ط¨ظ†ط§ط، طھظ‚ط§ط±ظٹط± ظ…ط®طµطµط© ظˆطھطµط¯ظٹط± ط¯ظˆط±ظٹ ظ„ظپط±ظ‚ ط§ظ„ظ…ظˆط§ط±ط¯ ط§ظ„ط¨ط´ط±ظٹط© ظˆط§ظ„ظ…ط§ظ„ظٹط© ظˆط§ظ„ظ…ط´ط§ط±ظٹط¹.',
  },
  {
    id: 'audit-logs',
    title: 'Audit Logs',
    titleAr: 'ط³ط¬ظ„ط§طھ ط§ظ„طھط¯ظ‚ظٹظ‚ ظˆط§ظ„ظ…ط±ط§ط¬ط¹ط© (Audit Logs)',
    description: 'Immutable activity trails recording every sensitive change to attendance, roles, and payroll.',
    descriptionAr: 'ط³ط¬ظ„ ظ†ط´ط§ط· ط«ط§ط¨طھ ظٹظˆط«ظ‚ ظƒظ„ طھط¹ط¯ظٹظ„ ط­ط³ط§ط³ ط¹ظ„ظ‰ ط§ظ„ط­ط¶ظˆط± ظˆط§ظ„ط£ط¯ظˆط§ط± ظˆط§ظ„ط±ظˆط§طھط¨.',
  },
  {
    id: 'external-integrations',
    title: 'External System Integrations',
    titleAr: 'ط§ظ„طھظƒط§ظ…ظ„ ظ…ط¹ ط§ظ„ط£ظ†ط¸ظ…ط© ط§ظ„ط®ط§ط±ط¬ظٹط©',
    description: 'Connectors for accounting software, banking payout systems, and enterprise identity providers.',
    descriptionAr: 'ط±ظˆط§ط¨ط· طھظƒط§ظ…ظ„ ظ…ط¹ ط£ظ†ط¸ظ…ط© ط§ظ„ظ…ط­ط§ط³ط¨ط© ظˆط§ظ„ط¨ظ†ظˆظƒ ظˆظ…ط²ظˆط¯ظٹ ط§ظ„ظ‡ظˆظٹط© ط§ظ„ظ…ط¤ط³ط³ظٹط©.',
  },
];

