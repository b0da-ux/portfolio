import type { Bi } from './types';

export const SITE_URL = 'https://b0da.pages.dev/';

export const PROFILE = {
  name: { en: 'Abdelrahman Ghanem', ar: 'عبدالرحمن غانم' } as Bi,
  role: { en: 'UI/UX designer', ar: 'مصمم UI/UX' } as Bi,
  email: 'abdoghanem.ux@gmail.com',
  whatsapp: 'https://wa.me/201010096256',
  linkedin: 'https://www.linkedin.com/in/b0da/',
  behance: 'https://www.behance.net/b0da',
  cv: 'Abdelrahman_Ghanem_CV.pdf',
};

export const COPY = {
  skip: { en: 'Skip to content', ar: 'انتقل إلى المحتوى' },
  nav: {
    label: { en: 'Main', ar: 'القائمة الرئيسية' },
    work: { en: 'Work', ar: 'الأعمال' },
    experience: { en: 'Experience', ar: 'الخبرة' },
    contact: { en: 'Contact', ar: 'التواصل' },
    cv: { en: 'Download CV', ar: 'تحميل السيرة الذاتية' },
    cvShort: { en: 'CV', ar: 'CV' },
    // Shown in the other language, so readers of that language recognise it.
    switchTo: { en: 'العربية', ar: 'English' },
  },
  hero: {
    title: {
      en: 'I design business software and mobile apps in Arabic and English.',
      ar: 'أصمّم برامج الأعمال وتطبيقات الموبايل بالعربية والإنجليزية.',
    },
    body: {
      en: 'I’m Abdelrahman, a UI/UX designer in Cairo. Since March 2025 I’ve designed Bench HR, an HR and payroll platform used by 100+ companies in Saudi Arabia.',
      ar: 'أنا عبدالرحمن، مصمم UI/UX من القاهرة. أصمّم منذ مارس 2025 منصة Bench HR للموارد البشرية والرواتب، وتستخدمها أكثر من 100 شركة في السعودية.',
    },
    seeWork: { en: 'See the work', ar: 'شاهد الأعمال' },
  },
  direction: {
    label: { en: 'Screen language', ar: 'لغة الشاشة' },
    both: { en: 'Both', ar: 'معًا' },
    slider: { en: 'Drag to compare the English and Arabic screens', ar: 'اسحب للمقارنة بين الشاشة الإنجليزية والعربية' },
    caption: {
      en: 'The Bench HR home screen, designed for both reading directions.',
      ar: 'الشاشة الرئيسية في Bench HR، مصممة لاتجاهي القراءة.',
    },
    altEn: {
      en: 'Bench HR home screen in English, with navigation on the left',
      ar: 'الشاشة الرئيسية لـ Bench HR بالإنجليزية والقائمة على اليسار',
    },
    altAr: {
      en: 'Bench HR home screen in Arabic, with navigation on the right',
      ar: 'الشاشة الرئيسية لـ Bench HR بالعربية والقائمة على اليمين',
    },
  },
  work: {
    b2bTitle: { en: 'Business software', ar: 'برامج الأعمال' },
    b2bBody: {
      en: 'Four projects from Bench HR, where I design the web platform, the mobile app and the design system behind them.',
      ar: 'أربعة مشاريع من Bench HR، حيث أصمّم منصة الويب وتطبيق الموبايل ونظام التصميم الذي يجمعهما.',
    },
    b2cTitle: { en: 'Consumer apps', ar: 'تطبيقات للناس' },
    b2cBody: {
      en: 'For the gym, for prayer and for the ride home. All three are designed in Arabic from the first screen.',
      ar: 'للجيم، وللعبادة، ولمشوار العودة إلى البيت. الثلاثة مصممة بالعربية من أول شاشة.',
    },
  },
  experience: {
    title: { en: 'Experience', ar: 'الخبرة' },
    education: { en: 'Education', ar: 'التعليم' },
    skills: { en: 'What I work with', ar: 'ما أعمل به' },
    verify: { en: 'Verify certificate', ar: 'التحقق من الشهادة' },
  },
  contact: {
    title: { en: 'Hiring, or have a project in mind?', ar: 'لديك وظيفة أو مشروع؟' },
    body: {
      en: 'I’m open to full-time UI/UX roles and selected freelance projects, in the region or remote. Email is the best way to reach me.',
      ar: 'متاح لوظائف UI/UX بدوام كامل ولمشاريع مستقلة مختارة، في المنطقة أو عن بُعد. البريد الإلكتروني أفضل وسيلة للتواصل.',
    },
    copy: { en: 'Copy email', ar: 'نسخ البريد' },
    copied: { en: 'Email copied', ar: 'تم نسخ البريد' },
    copyFailed: { en: 'Could not copy. Select the address instead.', ar: 'تعذّر النسخ. حدّد العنوان وانسخه يدويًا.' },
    portraitAlt: { en: 'Portrait of Abdelrahman Ghanem', ar: 'صورة عبدالرحمن غانم' },
  },
  case: {
    role: { en: 'Role', ar: 'الدور' },
    type: { en: 'Type', ar: 'النوع' },
    platform: { en: 'Platform', ar: 'المنصة' },
    timeline: { en: 'Timeline', ar: 'المدة' },
    tools: { en: 'Tools', ar: 'الأدوات' },
    before: { en: 'Before', ar: 'قبل' },
    after: { en: 'After', ar: 'بعد' },
    next: { en: 'Next project', ar: 'المشروع التالي' },
    all: { en: 'All work', ar: 'كل الأعمال' },
    behance: { en: 'Full case study on Behance', ar: 'دراسة الحالة كاملة على Behance' },
    price: { en: 'SAR', ar: 'ريال' },
    scroll: { en: 'Screens, scroll sideways', ar: 'الشاشات، مرّر أفقيًا' },
  },
} as const;

export const EXPERIENCE: { period: Bi; role: Bi; company: Bi; place: Bi; url?: string; points: Bi[] }[] = [
  {
    period: { en: 'March 2025 to now', ar: 'مارس 2025 حتى الآن' },
    role: { en: 'UI/UX designer', ar: 'مصمم UI/UX' },
    company: { en: 'Bench HR', ar: 'Bench HR' },
    place: { en: 'Riyadh, remote', ar: 'الرياض، عن بُعد' },
    url: 'https://bench.sa',
    points: [
      {
        en: 'Design the HR and payroll platform end to end, fully in Arabic RTL.',
        ar: 'أصمّم منصة الموارد البشرية والرواتب من البداية إلى النهاية، بالكامل بالعربية.',
      },
      {
        en: 'Led a system-wide redesign that simplified core request flows and unified patterns across modules.',
        ar: 'قدت إعادة تصميم شاملة بسّطت مسارات الطلبات الأساسية ووحّدت الأنماط بين الوحدات.',
      },
      {
        en: 'Build and maintain the design system, and work with the founder and developers every day to ship.',
        ar: 'أبني نظام التصميم وأطوّره، وأعمل يوميًا مع المؤسس والمطورين حتى الإطلاق.',
      },
    ],
  },
  {
    period: { en: 'January to March 2025', ar: 'يناير إلى مارس 2025' },
    role: { en: 'UI/UX designer, contract', ar: 'مصمم UI/UX، بعقد' },
    company: { en: 'Ragea Fady for Software Solutions', ar: 'راجع فاضي لحلول البرمجيات' },
    place: { en: 'Egypt, remote', ar: 'مصر، عن بُعد' },
    points: [
      {
        en: 'Designed 50+ screens for a logistics marketplace used by merchants, passengers and drivers.',
        ar: 'صمّمت أكثر من 50 شاشة لمنصة نقل تخدم التجار والركاب والسائقين.',
      },
      {
        en: 'Ran stakeholder interviews and user calls, then turned them into a prioritised UX backlog.',
        ar: 'أجريت مقابلات مع أصحاب المصلحة والمستخدمين، وحوّلتها إلى قائمة تحسينات مرتبة حسب الأولوية.',
      },
      {
        en: 'Built the component library and led developer handoff and QA.',
        ar: 'بنيت مكتبة المكونات وقدت التسليم للمطورين ومراجعة الجودة.',
      },
    ],
  },
];

export const EDUCATION: { title: Bi; detail: Bi; verify?: string }[] = [
  {
    title: { en: 'Google UX Design Professional Certificate', ar: 'شهادة Google الاحترافية في تصميم تجربة المستخدم' },
    detail: { en: 'Coursera, 2024', ar: 'Coursera، 2024' },
    verify: 'https://www.coursera.org/account/accomplishments/verify/YQMM89GR2RRC',
  },
  {
    title: { en: 'Bachelor’s in Management Information Systems', ar: 'بكالوريوس نظم المعلومات الإدارية' },
    detail: { en: 'Institute of MIS, Damietta, 2019 to 2023', ar: 'معهد نظم المعلومات الإدارية، دمياط، 2019 إلى 2023' },
  },
];

export const SKILLS: { title: Bi; items: Bi }[] = [
  {
    title: { en: 'UX', ar: 'تجربة المستخدم' },
    items: {
      en: 'User interviews, personas, journey maps, information architecture, user flows, wireframes, prototypes, usability testing',
      ar: 'مقابلات المستخدمين، الشخصيات، خرائط الرحلة، هيكلة المعلومات، المسارات، الـ Wireframes، النماذج الأولية، اختبارات الاستخدام',
    },
  },
  {
    title: { en: 'UI', ar: 'الواجهات' },
    items: {
      en: 'Arabic and RTL interfaces, design systems and tokens, component libraries, responsive web and mobile, WCAG accessibility',
      ar: 'الواجهات العربية وRTL، أنظمة التصميم والـ Tokens، مكتبات المكونات، الويب المتجاوب والموبايل، معايير الوصول WCAG',
    },
  },
  {
    title: { en: 'Tools', ar: 'الأدوات' },
    items: {
      en: 'Figma, FigJam, Photoshop, Claude Code, ChatGPT, Gemini',
      ar: 'Figma، FigJam، Photoshop، Claude Code، ChatGPT، Gemini',
    },
  },
  {
    title: { en: 'Languages', ar: 'اللغات' },
    items: { en: 'Arabic (native), English (professional)', ar: 'العربية (الأم)، الإنجليزية (احترافي)' },
  },
];
