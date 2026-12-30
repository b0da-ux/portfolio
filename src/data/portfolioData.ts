import {
  BenchAppScreen,
  BiText,
  EducationItem,
  ExperienceItem,
  GalleryStation,
  Project,
} from '../types/portfolio';

export const PROFILE = {
  name: {
    en: 'Abdelrahman Ghanem',
    ar: 'عبدالرحمن غانم',
  } as BiText,
  monogram: 'AG',
  role: {
    en: 'UI/UX Designer — Arabic (RTL) & MENA Market Products',
    ar: 'مصمم واجهات وتجربة مستخدم — منتجات عربية (RTL) وسوق الشرق الأوسط',
  } as BiText,
  shortRole: {
    en: 'UI/UX Product Designer · 2+ Years · Arabic RTL & SaaS',
    ar: 'مصمم منتجات UI/UX · خبرة +2 سنوات · واجهات عربية و SaaS',
  } as BiText,
  location: {
    en: 'Cairo, Egypt',
    ar: 'القاهرة، مصر',
  } as BiText,
  availability: {
    en: 'UI/UX Designer at Bench HR · Open to select collaborations',
    ar: 'مصمم UI/UX في Bench HR · متاح لمشاريع مختارة',
  } as BiText,
  bio: {
    en: 'UI/UX Designer with 2+ years of experience crafting mobile and web products for MENA markets, specializing in Arabic (RTL) interfaces. Currently shaping Bench HR — a multi-module HR & payroll SaaS trusted by 100+ companies in Saudi Arabia — collaborating directly with the founder and engineers from requirements to shipped UI.',
    ar: 'مصمم UI/UX بخبرة تزيد عن سنتين في تصميم تطبيقات الموبايل والويب لأسواق الشرق الأوسط، متخصص في الواجهات العربية (RTL). أعمل حالياً على تطوير Bench HR — منصة موارد بشرية ورواتب سحابية تستخدمها أكثر من 100 شركة في السعودية — من متطلبات المؤسس وحتى الإطلاق الفعلي مع فريق التطوير.',
  } as BiText,
  portrait: './assets/profile/abdelrahman-portrait.jpg',
  email: 'abdoghanem.ux@gmail.com',
  phoneDisplay: '+20 101 009 6256',
  phoneRaw: '+201010096256',
  whatsappUrl: 'https://wa.me/201010096256',
  facebookUrl: 'https://www.facebook.com/3bdo.ph1',
  instagramUrl: 'https://www.instagram.com/abdoghanem.ph/',
  linkedinUrl: 'https://www.linkedin.com/in/b0da/',
  behanceUrl: 'https://www.behance.net/b0da',
  githubUrl: 'https://github.com/b0da-ux',
  courseraVerifyUrl: 'https://www.coursera.org/account/accomplishments/verify/YQMM89GR2RRC',
  cvPdfPath: './Abdelrahman_Ghanem_CV.pdf',
};

export const BENCH_APP_SCREENS: BenchAppScreen[] = [
  {
    id: 'bench-home',
    src: './assets/bench/screen-1.png?v=2',
    tag: { en: 'Core Workday Hub', ar: 'واجهة يوم العمل' },
    title: { en: 'Instant Salary & Smart Clock-In', ar: 'الراتب الفوري وتسجيل الحضور الذكي' },
    description: {
      en: 'WPS-approved on-demand salary access paired with geofence-verified shift clock-in and daily pulse in one glance.',
      ar: 'صرف فوري للراتب متوافق مع حماية الأجور مع تسجيل حضور مؤكد جغرافياً ومتابعة حالة اليوم في شاشة واحدة.',
    },
  },
  {
    id: 'bench-wellbeing',
    src: './assets/bench/screen-2.png?v=2',
    tag: { en: 'Workday Pulse', ar: 'نبض الفريق اليومي' },
    title: { en: 'One-Tap Private Wellbeing Check-In', ar: 'قياس ضغط العمل بضغطة واحدة وبخصوصية تامة' },
    description: {
      en: 'Private workload check-ins with streak reinforcement and Employee of the Month voting right inside the employee feed.',
      ar: 'تقييم يومي خاص لمدى ملاءمة عبء العمل مع سلسلة التزام وتحفيز وتصويت موظف الشهر داخل الصفحة الرئيسية.',
    },
  },
  {
    id: 'bench-analytics',
    src: './assets/bench/screen-3.png?v=2',
    tag: { en: 'Shift Analytics', ar: 'تحليلات الورديات' },
    title: { en: 'Scheduled vs. Worked Hours Breakdown', ar: 'مقارنة الساعات المجدولة بالفعلية لحظياً' },
    description: {
      en: 'Visual daily bars highlighting on-schedule shifts, overtime, and anomalies needing HR attention without spreadsheet digging.',
      ar: 'مخطط واضح يفرّق بين الالتزام والعمل الإضافي والورديات التي تحتاج مراجعة دون الحاجة لجداول معقدة.',
    },
  },
  {
    id: 'bench-geofence',
    src: './assets/bench/screen-4.png?v=2',
    tag: { en: 'Geofencing Logs', ar: 'سجل النطاق الجغرافي' },
    title: { en: 'Precision Shift Timeline & GPS Pin', ar: 'الخط الزمني الدقيق للوردية والتحقق الجغرافي' },
    description: {
      en: 'Color-coded shift timelines exposing late clock-ins, early clock-outs, geofence warnings, and auto-calculated overtime.',
      ar: 'شريط زمني ملون يكشف التأخير والخروج المبكر وتنبيهات الموقع والعمل الإضافي المحسوب تلقائياً.',
    },
  },
  {
    id: 'bench-leave',
    src: './assets/bench/screen-5.png?v=2',
    tag: { en: 'Time Off', ar: 'إدارة الإجازات' },
    title: { en: 'Effortless Leave Balance Forecasting', ar: 'متابعة رصيد الإجازات والتوقعات بسهولة' },
    description: {
      en: 'Accrued days, policy adjustments, and multi-month balance projection chart built for transparent employee self-service.',
      ar: 'عرض الأيام المستحقة والتعديلات ورسم بياني لرصيد الإجازات خلال 3 و6 و12 شهراً لخدمة ذاتية واضحة.',
    },
  },
  {
    id: 'bench-shift-detail',
    src: './assets/bench/screen-6.png?v=2',
    tag: { en: 'Shift Details', ar: 'تفاصيل الوردية' },
    title: { en: 'Minute-by-Minute Audit & Linked Requests', ar: 'سجل دقيق بالدقيقة وربط مباشر بالطلبات' },
    description: {
      en: 'Every clock-in, break, and missing stamp links directly to the multi-stage approval chain right underneath.',
      ar: 'ربط مباشر بين سجل البصمة والاستراحات وأي بصمة مفقودة مع مسار الموافقة خطوة بخطوة في نفس الشاشة.',
    },
  },
  {
    id: 'bench-requests',
    src: './assets/bench/screen-7.png?v=2',
    tag: { en: 'Smart Approval Inbox', ar: 'صندوق الموافقات الذكي' },
    title: { en: 'Approve Requests Before Time Runs Out', ar: 'اعتماد الطلبات قبل نفاد وقت القرار' },
    description: {
      en: 'Surfaces who has been waiting longest, automatic leave balance checks, and decision deadlines in one scannable inbox.',
      ar: 'يعرض أطول الطلبات انتظاراً مع فحص تلقائي لرصيد الإجازة وتنبيهات وقت القرار في صندوق واحد واضح.',
    },
  },
  {
    id: 'bench-highfive',
    src: './assets/bench/screen-8.png?v=2',
    tag: { en: 'Culture & Recognition', ar: 'ثقافة التقدير' },
    title: { en: 'Public High Fives & Milestone Badges', ar: 'تقدير الزملاء العلني وشارات التميز' },
    description: {
      en: 'Peer shoutouts, custom company badges, and reactions integrated cleanly into the daily workforce hub.',
      ar: 'إشادات فورية بين أعضاء الفريق وشارات مخصصة وتفاعلات ترفع الروح المعنوية داخل التطبيق.',
    },
  },
];

/**
 * Curated Visual Case Studies (Ragea Fady & Ward removed per Abdelrahman's direction)
 */
export const PROJECTS: Project[] = [
  {
    id: 'evo',
    year: '2026',
    duration: { en: '1 Week · Dec 2026', ar: 'أسبوع واحد · ديسمبر 2026' },
    date: { en: 'December 2026', ar: 'ديسمبر 2026' },
    clientOrType: { en: 'Featured Design Task', ar: 'مهمة تصميم مميزة' },
    platform: { en: 'Mobile App · Arabic RTL', ar: 'تطبيق موبايل · عربي RTL' },
    role: { en: 'UI/UX Designer', ar: 'مصمم UI/UX' },
    tools: ['Figma', 'Auto Layout', 'Vector Illustration'],
    title: {
      en: 'EVO — Ride-Hailing Passenger Experience',
      ar: 'EVO — تجربة حجز رحلات الركاب في الرياض',
    },
    shortTitle: { en: 'EVO Ride-Hailing', ar: 'تطبيق EVO' },
    summary: {
      en: 'A calm Arabic RTL passenger flow for Saudi Arabia: choose destination, compare ride classes with native-vector cars, and track the captain across Riyadh in three focused screens.',
      ar: 'تجربة حجز رحلات عربية (RTL) هادئة للسوق السعودي: اختيار الوجهة، مقارنة فئات السيارات برسومات فيكتور مخصصة، وتتبع الكابتن في الرياض خلال 3 شاشات مركّزة.',
    },
    plaqueNote: {
      en: '3 Arabic RTL Riyadh booking screens with custom vector vehicle tiers & Apple Pay.',
      ar: '3 شاشات حجز عربية للرياض مع فئات سيارات فيكتور مخصصة و Apple Pay.',
    },
    metrics: [
      { en: '3 Focused Screens', ar: '3 شاشات مركّزة' },
      { en: 'Riyadh Arabic RTL', ar: 'عربي RTL · الرياض' },
      { en: '≥48px Touch Targets', ar: 'أهداف لمس ≥48px' },
    ],
    cover: './assets/evo/cover.jpg',
    coverAlt: {
      en: 'EVO ride-hailing app — final design: three Arabic RTL screens over a Riyadh map with four ride categories',
      ar: 'تطبيق EVO — التصميم النهائي: ثلاث شاشات عربية فوق خريطة الرياض بأربع فئات سيارات',
    },
    accentHex: '#2c68d8',
    overview: [
      {
        en: 'EVO is a passenger-experience design task for a Saudi ride-hailing service, engineered from the first pixel in Arabic RTL. The goal was a booking flow that feels effortless for a first-time rider — from choosing a ride class to meeting the captain.',
        ar: 'EVO هو مشروع تصميمي متكامل لتجربة الراكب في تطبيق توصيل سعودي مصمم بالعربية (RTL) من اللحظة الأولى. الهدف كان رحلة حجز سلسة تماماً حتى للمستخدم لأول مرة — من اختيار الفئة حتى وصول الكابتن.',
      },
      {
        en: 'Built as a clickable Figma prototype with Auto Layout, ≥48px touch targets, Apple Pay checkout, and native-vector car illustrations so each ride tier is distinguishable without reading fine print.',
        ar: 'تم بناؤه كبروتوتايب تفاعلي في Figma باستخدام Auto Layout وأهداف لمس ≥48px ودفع عبر Apple Pay ورسومات فيكتور أصلية تميّز كل فئة سيارة بنظرة واحدة.',
      },
    ],
    challenge: {
      en: 'Ride-hailing apps routinely bury the three decisions that matter — which car, how much, and how long — under noisy maps. Carelessly mirrored RTL layouts make that clutter worse. EVO keeps price, ETA, and class legible at a glance over a quiet Riyadh map.',
      ar: 'تطبيقات التوصيل غالباً تدفن القرارات الثلاثة الأهم — أي سيارة، بكم، وخلال كم دقيقة — وسط زحام الخريطة. ومع تعريب غير مدروس يزداد التشتت. التحدي كان إظهار السعر والوقت والفئة في لمحة فوق خريطة رياض هادئة.',
    },
    approach: [
      {
        title: { en: 'One decision per screen', ar: 'قرار واحد في كل شاشة' },
        body: {
          en: 'Destination first, ride category second, live captain confirmation third. The bottom sheet owns the decision while the map provides spatial context.',
          ar: 'الوجهة أولاً، ثم اختيار الفئة، ثم تأكيد وصول الكابتن. الـ Bottom Sheet يحمل القرار والخريطة تبقى سياقاً بصرياً هادئاً.',
        },
      },
      {
        title: { en: 'Visual vehicle hierarchy', ar: 'فئات تُميَّز بالنظر' },
        body: {
          en: 'Four categories — Economy (85 SAR), Normal (110 SAR), Family (140 SAR), and Premium (175 SAR) — each pair distinct native-vector cars with transparent fixed pricing and ETA.',
          ar: 'أربع فئات — توفير (85 ر.س)، عادي (110 ر.س)، عائلية (140 ر.س)، ومميز (175 ر.س) — لكل منها رسم سيارة فيكتور مميز وسعر ثابت شامل الضريبة.',
        },
      },
      {
        title: { en: 'Orienting Riyadh cartography', ar: 'خريطة توجّه المستخدم بذكاء' },
        body: {
          en: 'Al Olaya, King Fahd Rd, and King Khalid Airport remain legible with separate visual strokes for captain approach vs. passenger trip route.',
          ar: 'إبراز معالم الرياض مثل حي العليا وطريق الملك فهد والمطار مع فصل بصري واضح بين مسار الكابتن ومسار الرحلة.',
        },
      },
    ],
    phones: [
      {
        src: './assets/evo/screen-1.png',
        title: { en: '1 · Where to?', ar: '1 · إلى أين؟' },
        caption: {
          en: 'Saved places, instant vs. scheduled toggle, and clear pickup/drop-off hierarchy.',
          ar: 'الأماكن المحفوظة، خيار الآن أو لاحقاً، وتسلسل واضح لنقطة الالتقاط والوجهة.',
        },
      },
      {
        src: './assets/evo/screen-2.png',
        title: { en: '2 · Choose your ride', ar: '2 · اختر رحلتك' },
        caption: {
          en: 'Four categories — Economy, Normal, Family, and Premium — with distinct vector cars, transparent SAR pricing, and Apple Pay.',
          ar: 'أربع فئات (توفير، عادي، عائلية، مميز) برسومات سيارات فيكتور مخصصة وأسعار ثابتة و Apple Pay.',
        },
      },
      {
        src: './assets/evo/screen-3.png',
        title: { en: '3 · Captain on the way', ar: '3 · الكابتن في الطريق' },
        caption: {
          en: 'Live 3-minute ETA, captain card, Saudi plate number, and 4-digit safety pickup PIN.',
          ar: 'وقت الوصول المتوقع، بيانات الكابتن ورقم اللوحة السعودية، ورمز أمان الركوب.',
        },
      },
    ],
    cars: [
      {
        src: './assets/evo/car-1.svg?v=4',
        name: { en: 'Economy', ar: 'توفير' },
        subtitle: { en: '4 passengers · 6 min away', ar: '٤ ركاب · وصول ٦ دقائق' },
        price: '85',
      },
      {
        src: './assets/evo/car-2.svg?v=4',
        name: { en: 'Normal', ar: 'عادي' },
        subtitle: { en: 'Most chosen · 4 min away', ar: 'الأكثر اختيارًا · وصول ٤ دقائق' },
        price: '110',
        popular: true,
      },
      {
        src: './assets/evo/car-3.svg?v=4',
        name: { en: 'Family', ar: 'عائلية' },
        subtitle: { en: '6 passengers · 5 min away', ar: '٦ ركاب · وصول ٥ دقائق' },
        price: '140',
      },
      {
        src: './assets/evo/car-4.svg?v=4',
        name: { en: 'Premium', ar: 'مميز' },
        subtitle: { en: 'Luxury car · 3 min away', ar: 'سيارة فاخرة · وصول ٣ دقائق' },
        price: '175',
      },
    ],
    galleryTitle: { en: 'Ride categories — the final vector cars', ar: 'فئات الرحلات — رسومات السيارات الفيكتور النهائية' },
    gallery: [],
    galleryColumns: 1,
    honestNote: {
      en: 'Presented transparently as a dedicated UI/UX design task demonstrating Arabic RTL mobile craft.',
      ar: 'مُقدَّم بشفافية كمهمة تصميم UI/UX لإبراز جودة تصميم تطبيقات الموبايل العربية (RTL).',
    },
  },
  {
    id: 'system-redesign',
    year: '2026',
    duration: { en: '2 Days · Bench HR v0.0.2', ar: 'يومان · Bench HR v0.0.2' },
    date: { en: '2026', ar: '2026' },
    clientOrType: { en: 'Bench HR · Shipped SaaS', ar: 'Bench HR · منتج فعلي' },
    platform: { en: 'Web SaaS + Design System', ar: 'منصة ويب + نظام تصميم' },
    role: { en: 'UI/UX Designer — Bench HR', ar: 'مصمم UI/UX — Bench HR' },
    tools: ['Figma', 'ChatGPT', 'Claude', 'Design Tokens'],
    title: {
      en: 'Bench HR — System Redesign (v0.0.1 → v0.0.2)',
      ar: 'Bench HR — إعادة تصميم النظام الشاملة (v0.0.2)',
    },
    shortTitle: { en: 'System Redesign', ar: 'إعادة تصميم Bench' },
    summary: {
      en: 'Leading a system-wide redesign for a cloud HR & payroll platform used by 100+ Saudi SMBs — unifying Documents, Attendance heatmaps, and Arabic/English home dashboards.',
      ar: 'قيادة إعادة تصميم شاملة لمنصة موارد بشرية ورواتب سحابية تخدم أكثر من 100 شركة سعودية — توحيد شاشات المستندات والحضور والصفحة الرئيسية بالعربية والإنجليزية.',
    },
    plaqueNote: {
      en: 'Rebuilding Bench HR v0.0.1 to v0.0.2 — Documents, Attendance & Home dashboards.',
      ar: 'إعادة تصميم Bench HR بالكامل — المستندات والحضور والصفحة الرئيسية.',
    },
    metrics: [
      { en: '100+ Saudi Companies', ar: '+100 شركة سعودية' },
      { en: '2-Day Rapid Redesign', ar: 'إعادة تصميم خلال يومين' },
      { en: '8 Behance Case Slides', ar: '8 لوحات في دراسة الحالة' },
    ],
    cover: './assets/behance/system-redesign/cover.png',
    coverAlt: {
      en: 'Bench HR System Redesign v0.0.1 to v0.0.2 — Behance Case Study Cover',
      ar: 'إعادة تصميم نظام Bench HR — غلاف المشروع على Behance',
    },
    accentHex: '#016955',
    overview: [
      {
        en: 'A complete system redesign moving Bench HR (bench.sa) from a dense legacy interface (v0.0.1) to a modern, spacious, unified product experience (v0.0.2) across Documents, Time & Attendance, and the main Home hub.',
        ar: 'إعادة تصميم شاملة تنقل منصة Bench HR من واجهة قديمة مزدحمة (v0.0.1) إلى تجربة عصرية منظمة ومتسقة (v0.0.2) عبر شاشات المستندات والحضور والصفحة الرئيسية.',
      },
      {
        en: 'Establishes a cohesive visual language with purposeful spacing, status indicators, scannable tables, inline hover popovers, and full Arabic RTL & English LTR parity.',
        ar: 'تأسيس لغة بصرية موحدة بمسافات مدروسة وحالات ملونة واضحة وجداول سهلة الفحص مع توافق كامل بين العربية (RTL) والإنجليزية.',
      },
    ],
    challenge: {
      en: 'Rapidly growing B2B HR platforms accumulate visual drift across modules — inconsistent tables, mismatched cards, and cluttered navigation. The redesign had to modernize the entire platform while making HR admins faster.',
      ar: 'منصات الموارد البشرية سريعة النمو تعاني من تشتت بصري بين الجداول والبطاقات والتنقل. التحدي كان تحديث المنصة بالكامل وتقليل الحمل البصري لتسريع مهام فرق الـ HR.',
    },
    approach: [
      {
        title: { en: 'Documents & bulk actions', ar: 'جدول المستندات والإجراءات الجماعية' },
        body: {
          en: 'Replaced fragmented document cards with a clean filterable status table (Active, Expired, Expiring Soon) and instant bulk Renew / Assign / Archive bar.',
          ar: 'استبدال البطاقات المشتتة بجدول واضح بحالات الصلاحية وشريط إجراءات جماعية فوري للتجديد والأرشفة.',
        },
      },
      {
        title: { en: 'Monthly attendance heatmap', ar: 'خريطة حضور شهرية ذكية' },
        body: {
          en: 'Redesigned Time / Who’s In with color-coded daily dots, priority patterns, and rich inline hover popovers exposing exact clock-in and geofence details.',
          ar: 'إعادة تصميم شاشة الحضور بنقاط يومية ملونة وتنبيهات أنماط التأخير وبطاقة تفاصيل فورية عند التمرير.',
        },
      },
      {
        title: { en: 'Unified EN & AR Home hub', ar: 'صفحة رئيسية موحدة بالعربية والإنجليزية' },
        body: {
          en: 'Organized Intelligence cards, Inbox counters, Clock-In, Happiness Index, High-Five, and News into one balanced grid across both LTR and RTL.',
          ar: 'تنظيم بطاقات الذكاء وصندوق الوارد والبصمة ومؤشر السعادة والإشادات والأخبار في شبكة متوازنة باللغتين.',
        },
      },
    ],
    galleryTitle: { en: 'System Redesign — Original Case Study Screens', ar: 'إعادة تصميم النظام — شاشات المشروع الأصلية' },
    gallery: [
      {
        src: './assets/behance/system-redesign/slide-03.webp',
        caption: { en: 'New Design — Documents Table & Bulk Status Actions', ar: 'التصميم الجديد — جدول المستندات والإجراءات الجماعية' },
      },
      {
        src: './assets/behance/system-redesign/slide-04.webp',
        caption: { en: 'New Design — Time / Who’s In Monthly Attendance Heatmap', ar: 'التصميم الجديد — خريطة الحضور الشهرية وتفاصيل الوردية' },
      },
      {
        src: './assets/behance/system-redesign/slide-05.webp',
        caption: { en: 'New Design — Unified Bench Home Dashboard (English)', ar: 'التصميم الجديد — الصفحة الرئيسية الموحدة (إنجليزي)' },
      },
      {
        src: './assets/behance/system-redesign/slide-08.webp',
        caption: { en: 'New Design — Unified Bench Home Dashboard (Arabic RTL)', ar: 'التصميم الجديد — الصفحة الرئيسية الموحدة (عربي RTL)' },
      },
      {
        src: './assets/behance/system-redesign/slide-06.webp',
        caption: { en: 'Before (v0.0.1) — Legacy Documents Interface', ar: 'التصميم القديم (v0.0.1) — شاشة المستندات قبل التطوير' },
      },
      {
        src: './assets/behance/system-redesign/slide-07.webp',
        caption: { en: 'Before (v0.0.1) — Legacy Attendance Calendar', ar: 'التصميم القديم (v0.0.1) — تقويم الحضور قبل التطوير' },
      },
      {
        src: './assets/behance/system-redesign/slide-02.webp',
        caption: { en: 'Case Study Overview — Scope, Duration & Tools', ar: 'ملخص دراسة الحالة — المدة والأدوات' },
      },
    ],
    galleryColumns: 2,
    behanceUrl: 'https://www.behance.net/gallery/254568549/System-Redesign-UXUI-Case-Study',
    behanceLabel: { en: 'View System Redesign on Behance', ar: 'عرض المشروع على Behance' },
  },
  {
    id: 'bench-app',
    year: '2026',
    duration: { en: 'Mar 2025 — Present', ar: 'مارس 2025 — الآن' },
    date: { en: '2025 — 2026', ar: '2025 — 2026' },
    clientOrType: { en: 'Bench HR · Live iOS & Android', ar: 'Bench HR · تطبيق فعلي' },
    platform: { en: 'Mobile App · App Store + DS', ar: 'تطبيق موبايل · App Store ونظام تصميم' },
    role: { en: 'Product UI/UX Designer', ar: 'مصمم منتجات UI/UX' },
    tools: ['Figma', '164 Components', 'RTL/LTR Tokens'],
    title: {
      en: 'Bench HR — Mobile App & Design System',
      ar: 'Bench HR — تطبيق الموبايل ونظام التصميم',
    },
    shortTitle: { en: 'Bench Mobile App', ar: 'تطبيق Bench' },
    summary: {
      en: 'Used daily by 100+ Saudi SMBs. Explore all 8 final App Store Screenshots alongside the live interactive 164-component bidirectional (Light/Dark × RTL/LTR) design system.',
      ar: 'تستخدمه يومياً أكثر من 100 شركة سعودية. استعرض الـ 8 شاشات النهائية لمتجر App Store بجانب معاينة تفاعلية حية لنظام التصميم المكوّن من 164 مكوناً.',
    },
    plaqueNote: {
      en: '8 final App Store Screenshots & 164-component bidirectional Bench Design System.',
      ar: '8 شاشات App Store نهائية مع نظام تصميم ثنائي اللغة يضم 164 مكوناً.',
    },
    metrics: [
      { en: '8 App Store Screens', ar: '8 شاشات App Store' },
      { en: '164 DS Components', ar: '164 مكوناً في النظام' },
      { en: '1,173 Custom Icons', ar: '1,173 أيقونة مخصصة' },
    ],
    cover: './assets/bench/gallery-triptych.png?v=2',
    coverAlt: {
      en: 'Bench HR final App Store Screenshots showcase triptych',
      ar: 'عرض شاشات App Store النهائية لتطبيق Bench HR',
    },
    accentHex: '#016955',
    overview: [
      {
        en: 'The Bench HR mobile app brings on-demand salary access, geofence-verified attendance, daily wellbeing check-ins, leave balance forecasting, smart approval inboxes, and public High Fives into one calm daily experience for employees and managers.',
        ar: 'يجمع تطبيق Bench HR للموبايل بين صرف الراتب الفوري، الحضور الموثق جغرافياً، قياس نبض العمل اليومي، توقع رصيد الإجازات، صندوق الموافقات الذكي، والإشادات العلنية في تجربة يومية واحدة.',
      },
      {
        en: 'Backed by a production-ready bidirectional design system (164 components, 1,173 vector icon paths, 28 dual-theme illustrations, Readex Pro typography, and the Saudi Riyal glyph) verified across Light/Dark and Arabic RTL / English LTR.',
        ar: 'مبني على نظام تصميم إنتاجي متكامل (164 مكوناً، 1,173 أيقونة، 28 رسماً توضيحياً للوضعين الفاتح والداكن، خط Readex Pro، ورمز الريال السعودي) يعمل بسلاسة في العربية والإنجليزية.',
      },
    ],
    challenge: {
      en: 'Enterprise HR apps often feel rigid, form-heavy, and disconnected between Arabic RTL and English LTR. The goal was crafting consumer-grade mobile polish and App Store storytelling while keeping strict token parity across 164 production components.',
      ar: 'تطبيقات الموارد البشرية غالباً ما تكون جامدة ومزدحمة بالنماذج وغير متوافقة بين العربية والإنجليزية. التحدي كان الوصول لجودة تطبيقات المستهلكين وشاشات App Store جذابة مع الحفاظ على دقة 164 مكوناً في نظام التصميم.',
    },
    approach: [
      {
        title: { en: 'App Store visual storytelling', ar: 'سرد بصري لشاشات App Store' },
        body: {
          en: 'Designed 8 high-clarity store screenshots highlighting real product value — Instant Salary, Daily Wellbeing, Shift Analytics, Geofencing, Leaves, Approvals, and High Fives.',
          ar: 'تصميم 8 شاشات App Store عالية الوضوح تبرز قيمة المنتج الحقيقية من الراتب الفوري وحتى الموافقات والتقدير.',
        },
      },
      {
        title: { en: '4-state matrix parity', ar: 'تطابق كامل في 4 حالات' },
        body: {
          en: 'Every component is audited across Light LTR, Light RTL, Dark LTR, and Dark RTL using CSS Logical Properties and semantic color tokens.',
          ar: 'مراجعة كل مكون عبر الوضع الفاتح والداكن وباللغتين العربية والإنجليزية باستخدام الخصائص المنطقية والتوكنز الدلالية.',
        },
      },
      {
        title: { en: 'Saudi market authenticity', ar: 'ملائم تماماً للسوق السعودي' },
        body: {
          en: 'Built around WPS payroll compliance, tabular Western numerals, the official Saudi Riyal glyph, and realistic Riyadh shift operations.',
          ar: 'مصمم لمتطلبات حماية الأجور (WPS) والأرقام المنضبطة ورمز الريال السعودي وتفاصيل الورديات الفعلية في السوق السعودي.',
        },
      },
    ],
    galleryTitle: { en: 'All 8 Final App Store Screenshots', ar: 'الـ 8 شاشات النهائية لمتجر App Store' },
    gallery: [
      {
        src: './assets/bench/screen-1.png?v=2',
        caption: { en: '01 · Your Complete Workday — Instant Salary & Smart Clock-In', ar: '01 · يوم العمل المتكامل — الراتب الفوري وتسجيل الحضور' },
      },
      {
        src: './assets/bench/screen-2.png?v=2',
        caption: { en: '02 · Check In On Your Daily Wellbeing — 100% Private Pulse', ar: '02 · نبض العمل اليومي — تقييم خاص بضغطة واحدة' },
      },
      {
        src: './assets/bench/screen-3.png?v=2',
        caption: { en: '03 · Smart Attendance & Monthly Shift Analytics', ar: '03 · تحليلات الحضور والورديات الشهرية' },
      },
      {
        src: './assets/bench/screen-4.png?v=2',
        caption: { en: '04 · Precision Clock-In & Geofencing Logs', ar: '04 · الخط الزمني الدقيق وسجل النطاق الجغرافي' },
      },
      {
        src: './assets/bench/screen-5.png?v=2',
        caption: { en: '05 · Plan Your Leaves Effortlessly — Balance Forecast', ar: '05 · إدارة الإجازات بسهولة — توقع الرصيد المستحق' },
      },
      {
        src: './assets/bench/screen-6.png?v=2',
        caption: { en: '06 · Master Every Shift — Minute-by-Minute Audit', ar: '06 · تفاصيل الوردية — سجل دقيق وربط بالطلبات' },
      },
      {
        src: './assets/bench/screen-7.png?v=2',
        caption: { en: '07 · Approve Requests Before Time Runs Out — Smart Inbox', ar: '07 · صندوق الموافقات الذكي قبل نفاد وقت القرار' },
      },
      {
        src: './assets/bench/screen-8.png?v=2',
        caption: { en: '08 · Celebrate Teammates With Public High Fives', ar: '08 · الاحتفاء بالزملاء عبر الإشادات العلنية' },
      },
    ],
    galleryColumns: 4,
  },
  {
    id: 'employee-sentiments',
    year: '2026',
    duration: { en: '1 Week · Bench HR', ar: 'أسبوع واحد · Bench HR' },
    date: { en: '2026', ar: '2026' },
    clientOrType: { en: 'Bench HR · Analytics', ar: 'Bench HR · تحليلات' },
    platform: { en: 'Web Dashboard + Mobile', ar: 'لوحة ويب + موبايل' },
    role: { en: 'UI/UX Designer — Bench HR', ar: 'مصمم UI/UX — Bench HR' },
    tools: ['Figma', 'ChatGPT', 'Data Visualization', 'Mobile UX'],
    title: {
      en: 'Employee Sentiments — HR Dashboard & Mobile',
      ar: 'قياس مشاعر الموظفين — لوحة التحليلات والموبايل',
    },
    shortTitle: { en: 'Employee Sentiments', ar: 'مشاعر الموظفين' },
    summary: {
      en: 'A comprehensive Arabic RTL web dashboard and mobile Smile Scale experience helping managers track team morale trends, spot burnout early, and view Years in Pixels.',
      ar: 'تجربة متكاملة على الويب (عربي RTL) والموبايل (Smile Scale) تساعد المديرين على متابعة معنويات الفريق يومياً ورصد الإرهاق مبكراً وعرض الحالة المزاجية طوال العام.',
    },
    plaqueNote: {
      en: 'Arabic RTL team morale dashboard + 31-day matrix + Mobile Smile Scale & Years in Pixels.',
      ar: 'لوحة معنويات الفريق العربية + مصفوفة 31 يوماً + شاشة Smile Scale للموبايل.',
    },
    metrics: [
      { en: 'Web + Mobile Parity', ar: 'توافق ويب وموبايل' },
      { en: '1-Week Delivery', ar: 'تنفيذ خلال أسبوع واحد' },
      { en: 'Smile Scale + Pixels', ar: 'تقويم المشاعر والسنوات' },
    ],
    cover: './assets/behance/employee-sentiments/cover.png',
    coverAlt: {
      en: 'Employee Sentiments — Behance Case Study Cover',
      ar: 'قياس مشاعر الموظفين — غلاف المشروع على Behance',
    },
    accentHex: '#0b8a62',
    overview: [
      {
        en: 'Employee Sentiments is a comprehensive web and mobile experience designed to help managers understand team morale through real-time sentiment tracking and performance insights.',
        ar: 'تجربة متكاملة للويب والموبايل تساعد المديرين على فهم معنويات الفريق لحظياً من خلال تتبع الحالة المزاجية وربطها بمؤشرات الأداء.',
      },
      {
        en: 'Covers executive morale summaries (3.8/5 gauge, urgent low-morale alerts), a full 31-day team sentiment matrix on web, and a personal Monthly & Years-in-Pixels Smile Scale on mobile.',
        ar: 'تشمل ملخص المعنويات وتنبيهات الحالات العاجلة ومصفوفة المشاعر الشهرية على الويب، مع تقويم Smile Scale وعرض السنة كاملة (Years in Pixels) على الموبايل.',
      },
    ],
    challenge: {
      en: 'Workplace morale data usually ends up buried in spreadsheets nobody opens. The challenge was translating human feedback into a concise story a busy manager can interpret in seconds on web or mobile.',
      ar: 'بيانات رضا الموظفين غالباً تموت داخل جداول إكسل لا يفتحها أحد. التحدي كان تحويل مشاعر الفريق لقصة بصرية واضحة يفهمها المدير في ثوانٍ على الويب والموبايل.',
    },
    approach: [
      {
        title: { en: 'Actionable alerts first', ar: 'التنبيهات العاجلة أولاً' },
        body: {
          en: 'Surfaces urgent low-morale banners and missing weekly check-ins right above the morale gauge and team goals.',
          ar: 'إبراز التنبيهات العاجلة للموظفين ذوي المعنويات المنخفضة مباشرةً أعلى مؤشر الأداء والأهداف.',
        },
      },
      {
        title: { en: '31-day team sentiment matrix', ar: 'مصفوفة المعنويات على مدار 31 يوماً' },
        body: {
          en: 'Color-coded expressive daily faces across every employee let HR spot sustained dips at a single glance.',
          ar: 'رموز تعبيرية يومية ملونة لكل موظف تتيح لمدير الموارد البشرية اكتشاف أي تراجع مستمر بنظرة واحدة.',
        },
      },
      {
        title: { en: 'Mobile Smile Scale & Pixels', ar: 'تطبيق Smile Scale وعرض السنة' },
        body: {
          en: 'Personal mobile view with 28-day streaks, monthly calendar moods, and a visual Years-in-Pixels overview.',
          ar: 'واجهة موبايل شخصية بسلسلة التزام 28 يوماً وتقويم شهري وعرض بصري للمزاج طوال السنة.',
        },
      },
    ],
    galleryTitle: { en: 'Employee Sentiments — Original Case Study Screens', ar: 'مشاعر الموظفين — شاشات المشروع الأصلية' },
    gallery: [
      {
        src: './assets/behance/employee-sentiments/slide-03.webp',
        caption: { en: 'Web Version — Executive Performance & Team Morale Summary (RTL)', ar: 'نسخة الويب — ملخص الأداء ومعنويات الفريق (3.8 من 5)' },
      },
      {
        src: './assets/behance/employee-sentiments/slide-04.webp',
        caption: { en: 'Web Version — 31-Day Team Sentiment Matrix & Urgent Alerts', ar: 'نسخة الويب — مصفوفة تفاصيل الحالة المعنوية على مدار 31 يوماً' },
      },
      {
        src: './assets/behance/employee-sentiments/slide-05.webp',
        caption: { en: 'Mobile Version — Smile Scale Monthly Calendar & Years in Pixels', ar: 'نسخة الموبايل — تقويم Smile Scale وعرض السنة كاملة' },
      },
      {
        src: './assets/behance/employee-sentiments/slide-02.webp',
        caption: { en: 'Case Study Overview — 1-Week Scope & Goals', ar: 'ملخص دراسة الحالة — النطاق والأهداف' },
      },
    ],
    galleryColumns: 2,
    behanceUrl: 'https://www.behance.net/gallery/251887205/Employee-Sentiments-HR-Dashboard-Mobile',
    behanceLabel: { en: 'View Employee Sentiments on Behance', ar: 'عرض المشروع على Behance' },
  },
  {
    id: 'recognition-cards',
    year: '2026',
    duration: { en: '2 Weeks · Bench HR', ar: 'أسبوعان · Bench HR' },
    date: { en: '2026', ar: '2026' },
    clientOrType: { en: 'Bench HR · Gamification', ar: 'Bench HR · بطاقات التقدير' },
    platform: { en: 'Digital Card System · AR & EN', ar: 'نظام بطاقات رقمي · عربي وإنجليزي' },
    role: { en: 'UI/UX Designer — Bench HR', ar: 'مصمم UI/UX — Bench HR' },
    tools: ['Figma', 'ChatGPT', 'Visual System', 'RTL/LTR'],
    title: {
      en: 'Employee Recognition Cards — Bench HR',
      ar: 'بطاقات تقدير الموظفين — Bench HR',
    },
    shortTitle: { en: 'Recognition Cards', ar: 'بطاقات التقدير' },
    summary: {
      en: 'Transforming employee milestones into collectible bilingual digital recognition cards across Bronze, Silver, and Gold tiers plus illustrated Legendary Milestone art editions.',
      ar: 'تحويل إنجازات الموظفين إلى بطاقات تقدير رقمية تجميعية باللغتين العربية والإنجليزية عبر مستويات البرونزي والفضي والذهبي، مع إصدار فني مصوّر للبطاقات الأسطورية.',
    },
    plaqueNote: {
      en: 'Bilingual Bronze/Silver/Gold recognition cards & illustrated Legendary Milestone art series.',
      ar: 'بطاقات تقدير برونزية وفضية وذهبية بالعربية والإنجليزية وسلسلة بطاقات فنية مصوّرة.',
    },
    metrics: [
      { en: 'AR & EN Card System', ar: 'بطاقات بالعربية والإنجليزية' },
      { en: 'Bronze / Silver / Gold', ar: 'برونزي · فضي · ذهبي' },
      { en: '2 Visual Editions', ar: 'إصداران بصريان متكاملان' },
    ],
    cover: './assets/behance/recognition-cards/cover.png',
    coverAlt: {
      en: 'Employee Recognition Cards — Behance Case Study Cover',
      ar: 'بطاقات تقدير الموظفين — غلاف المشروع على Behance',
    },
    accentHex: '#0b8a62',
    overview: [
      {
        en: 'The Employee Card system was designed to celebrate employee achievements through a collection of digital recognition cards unlocked by earning specific badges inside Bench HR.',
        ar: 'صُمم نظام بطاقات الموظفين للاحتفاء بإنجازات الفريق عبر مجموعة بطاقات تقدير رقمية تُفتح تلقائياً عند الحصول على شارات محددة داخل Bench HR.',
      },
      {
        en: 'Includes complete Bronze, Silver, and Gold tier templates in both Arabic and English (Version 1), filled milestone layouts, and an editorial illustrated Legendary Milestone series (Version 2: The Thinker, The Shark, Memory Keeper, The Reader).',
        ar: 'يشمل قوالب المستويات البرونزي والفضي والذهبي بالعربية والإنجليزية (الإصدار الأول)، والبطاقات المملوءة، بالإضافة إلى الإصدار الثاني الفني المصوّر (The Thinker, The Shark, Memory Keeper, The Reader).',
      },
    ],
    challenge: {
      en: 'Recognition inside enterprise HR software usually disappears as a forgettable notification. The challenge was crafting celebratory, collectible cards that reflect unique milestones while staying true to Bench’s design system.',
      ar: 'التقدير داخل أنظمة الـ HR غالباً ينتهي كإشعار عابر يُنسى بسرعة. التحدي كان تصميم بطاقات احتفالية تجميعية تبرز كل إنجاز وتبقى متسقة مع هوية Bench.',
    },
    approach: [
      {
        title: { en: 'Bilingual tier hierarchy', ar: 'تدرج المستويات باللغتين' },
        body: {
          en: 'Crafted distinct Bronze, Silver, and Gold metallic medallions, embossed seals, and balanced Arabic/English typography.',
          ar: 'تصميم ميداليات برونزية وفضية وذهبية وأختام بارزة بتوازن تايبوغرافي دقيق بين العربية والإنجليزية.',
        },
      },
      {
        title: { en: 'Person-first filled cards', ar: 'بطاقة تحتفي بشخصية الموظف' },
        body: {
          en: 'Highlights badge title, personal appreciation note, recipient name, company issuer, and official Bench signature.',
          ar: 'إبراز لقب الشارة ورسالة التقدير واسم الموظف والشركة المانحة وتوقيع Bench الرسمي.',
        },
      },
      {
        title: { en: 'Version 2 art collectibles', ar: 'إصدار ثانٍ ببطاقات فنية مصوّرة' },
        body: {
          en: 'Explored full-bleed collectible card artwork (The Thinker, The Shark, Memory Keeper, The Reader) with Legendary Milestone XP badges.',
          ar: 'استكشاف إصدار فني كامل للبطاقات التجميعية مع شارات Legendary Milestone ونقاط التقدير.',
        },
      },
    ],
    galleryTitle: { en: 'Employee Recognition Cards — Original Case Study Slides', ar: 'بطاقات تقدير الموظفين — لوحات المشروع الأصلية' },
    gallery: [
      {
        src: './assets/behance/recognition-cards/slide-05.webp',
        caption: { en: 'Fill Version 1 (AR & EN) — Al-Mufakkir / Memory Keeper', ar: 'البطاقات المملوءة (عربي وإنجليزي) — المفكر / Memory Keeper' },
      },
      {
        src: './assets/behance/recognition-cards/slide-06.webp',
        caption: { en: 'Fill Version 2 — Illustrated Collectible Cards (The Thinker, Shark, Reader)', ar: 'الإصدار الثاني — البطاقات الفنية المصوّرة التجميعية' },
      },
      {
        src: './assets/behance/recognition-cards/slide-03.webp',
        caption: { en: 'Arabic Version 1 — Bronze, Gold & Silver Tier Templates', ar: 'الإصدار العربي — قوالب المستويات البرونزي والذهبي والفضي' },
      },
      {
        src: './assets/behance/recognition-cards/slide-04.webp',
        caption: { en: 'English Version 1 — Gold, Bronze & Silver Tier Templates', ar: 'الإصدار الإنجليزي — قوالب المستويات الذهبي والبرونزي والفضي' },
      },
      {
        src: './assets/behance/recognition-cards/slide-02.webp',
        caption: { en: 'Case Study Overview — 2-Week Scope & Goals', ar: 'ملخص دراسة الحالة — المدة والأهداف' },
      },
    ],
    galleryColumns: 2,
    behanceUrl: 'https://www.behance.net/gallery/251866715/Employee-Recognition-Cards-Bench-HR-UIUX-Case-Study',
    behanceLabel: { en: 'View Recognition Cards on Behance', ar: 'عرض المشروع على Behance' },
  },
  {
    id: 'rafiqi',
    year: '2026',
    duration: { en: '4 Weeks · Feb 2026', ar: '4 أسابيع · فبراير 2026' },
    date: { en: 'February 2026', ar: 'فبراير 2026' },
    clientOrType: { en: 'Personal Project · 30+ Screens', ar: 'مشروع شخصي · +30 شاشة' },
    platform: { en: 'Mobile App · Arabic RTL', ar: 'تطبيق موبايل · عربي RTL' },
    role: { en: 'End-to-End UI/UX Designer', ar: 'مصمم UI/UX متكامل' },
    tools: ['Figma', 'User Research', 'Component System', 'RTL UX'],
    title: {
      en: 'Rafiqi — Modern & Gamified Islamic Experience',
      ar: 'رفيقي — تجربة إسلامية يومية عصرية ومحفّزة',
    },
    shortTitle: { en: 'Rafiqi App', ar: 'تطبيق رفيقي' },
    summary: {
      en: 'رفيقك اليومي للذكر والعبادة — an Arabic-first Islamic companion across 30+ screens pairing calm visual serenity with gentle daily streaks and accessible worship flows.',
      ar: 'رفيقك اليومي للذكر والعبادة — تطبيق عربي أصيل يمتد لأكثر من 30 شاشة يجمع بين الهدوء البصري والتحفيز اليومي اللطيف وسهولة الوصول لكل الأعمار.',
    },
    plaqueNote: {
      en: '30+ Arabic RTL screens with gentle daily streaks, adhkar & Quran reading flows.',
      ar: '+30 شاشة عربية بتجربة هادئة للأذكار والقرآن والتحفيز اليومي.',
    },
    metrics: [
      { en: '30+ RTL Screens', ar: '+30 شاشة عربية' },
      { en: 'End-to-End Research', ar: 'بحث وتصميم متكامل' },
      { en: '9 Full Behance Slides', ar: '9 لوحات كاملة من Behance' },
    ],
    cover: './assets/behance/rafiqi/cover.png',
    coverAlt: {
      en: 'Rafiqi Arabic Islamic companion app — Behance Cover',
      ar: 'تطبيق رفيقي للذكر والعبادة — غلاف المشروع على Behance',
    },
    accentHex: '#b86b24',
    overview: [
      {
        en: 'Rafiqi (رفيقي) is an Arabic-first Islamic lifestyle app designed end-to-end — from user research and information architecture to 30+ high-fidelity screens and interactive Figma prototypes.',
        ar: 'رفيقي هو تطبيق إسلامي عربي صُمم من الصفر — بدءاً من بحث المستخدمين وهيكلة المعلومات وصولاً إلى أكثر من 30 شاشة عالية الدقة وبروتوتايب تفاعلي في Figma.',
      },
      {
        en: 'Structured around a scalable component library so Quran reading, adhkar counters, daily habits, and children’s journeys remain effortless across diverse age groups and digital literacy levels.',
        ar: 'تم بناؤه بنظام مكونات منظم يجعل قراءة القرآن وعداد الأذكار والعبادات اليومية وعالم الأطفال واضحة وسلسة لمختلف الأعمار والمستويات.',
      },
    ],
    challenge: {
      en: 'Islamic apps often force a trade-off between serene visuals and rich daily utility. Rafiqi bridges both: deep spiritual content wrapped in modern consumer-grade clarity and gentle encouragement that never feels noisy.',
      ar: 'كثير من التطبيقات الدينية إما جميلة بسطحية أو غنية بالمحتوى لكن واجهتها قديمة ومزدحمة. التحدي في رفيقي كان الجمع بين عمق المحتوى اليومي وبساطة وجمال التطبيقات الحديثة.',
    },
    approach: [
      {
        title: { en: 'Serene, tactile palette', ar: 'هدوء بصري مريح للعين' },
        body: {
          en: 'Warm parchment neutrals, deep forest greens, and soft amber accents lower visual fatigue during daily reading.',
          ar: 'ألوان هادئة من الكريمي الدافئ والأخضر العميق والعنبر تمنح راحة بصرية أثناء القراءة والذكر.',
        },
      },
      {
        title: { en: 'Meaningful motivation', ar: 'تحفيز هادئ يحترم روح العبادة' },
        body: {
          en: 'Daily goals, gentle streaks, and family-friendly milestones reward consistency without turning worship into loud competition.',
          ar: 'أهداف يومية ومؤشرات تقدم لطيفة تشجع على المداومة دون ضغط أو صخب تنافسي.',
        },
      },
      {
        title: { en: 'Native Arabic hierarchy', ar: 'قراءة عربية طبيعية من الجذور' },
        body: {
          en: 'Designed RTL from the first wireframe with generous Arabic line-height, crisp counters, and thumb-friendly navigation.',
          ar: 'تصميم عربي أصيل منذ أول Wireframe بتباعد أسطر مريح وعدّادات واضحة وسهولة استخدام بيد واحدة.',
        },
      },
    ],
    galleryTitle: { en: 'Rafiqi — Original Behance Case Study Slides', ar: 'رفيقي — لوحات المشروع الأصلية من Behance' },
    gallery: [
      { src: './assets/behance/rafiqi/slide-04.webp', caption: { en: 'Home Dashboard, Prayer Context, Charity & Rafiqi Plus', ar: 'الرئيسية ومواقيت الصلاة والصدقة ورفيقي بلس' } },
      { src: './assets/behance/rafiqi/slide-05.webp', caption: { en: 'Daily Quran Wird, Surah Index & Reading Experience', ar: 'الورد اليومي وفهرس السور وتجربة قراءة القرآن' } },
      { src: './assets/behance/rafiqi/slide-06.webp', caption: { en: 'Tadabbur Reflections Modal & Interactive Wudu Learning', ar: 'نافذة تسجيل الخواطر وتعلّم الوضوء التفاعلي' } },
      { src: './assets/behance/rafiqi/slide-07.webp', caption: { en: 'Kids World, Islamic Stories & Daily Challenges', ar: 'عالم الأطفال وقصص الأنبياء والتحديات اليومية' } },
      { src: './assets/behance/rafiqi/slide-08.webp', caption: { en: 'Onboarding Flow, Personal Goals & Reminders', ar: 'رحلة الترحيب وتحديد الأهداف والتنبيهات' } },
      { src: './assets/behance/rafiqi/slide-09.webp', caption: { en: 'Personalized Plan Setup & Community Reviews', ar: 'تجهيز الخطة اليومية وآراء المستخدمين' } },
      { src: './assets/behance/rafiqi/slide-03.webp', caption: { en: 'Design System Colors, Noto Kufi Arabic & User Persona', ar: 'دليل الألوان وخط Noto Kufi وشخصية المستخدم' } },
      { src: './assets/behance/rafiqi/slide-02.webp', caption: { en: 'UX Overview, Problem Statement & Solution Architecture', ar: 'ملخص البحث وتحديد المشكلة والحل' } },
    ],
    galleryColumns: 2,
    behanceUrl: 'https://www.behance.net/gallery/243777853/Rafiqi-App-A-Modern-Gamified-Islamic-Experience',
    behanceLabel: { en: 'View Rafiqi on Behance', ar: 'عرض المشروع على Behance' },
  },
  {
    id: 'fitzone',
    year: '2026',
    duration: { en: '3 Weeks · Jan–Feb 2026', ar: '3 أسابيع · يناير–فبراير 2026' },
    date: { en: 'Jan 8 – Feb 2, 2026', ar: '8 يناير – 2 فبراير 2026' },
    clientOrType: { en: 'UX Case Study · 25+ Screens', ar: 'دراسة حالة UX · +25 شاشة' },
    platform: { en: 'Mobile App · Arabic RTL Dark UI', ar: 'تطبيق موبايل · داكن RTL' },
    role: { en: 'End-to-End UI/UX Designer', ar: 'مصمم UI/UX متكامل' },
    tools: ['Figma', 'User Research', 'Survey (140 Users)', 'Dark Mode UI'],
    title: {
      en: 'FitZone — Track, Train & Stay Motivated',
      ar: 'FitZone — احجز تمرينك وتابع تقدمك بحماس',
    },
    shortTitle: { en: 'FitZone App', ar: 'تطبيق FitZone' },
    summary: {
      en: 'A dark-mode Arabic gym booking & motivation app backed by 140-user research: live gym capacity status, 3-step session booking, XP levels, rewards store, and coach chat.',
      ar: 'تطبيق عربي داكن لحجز حصص الجيم والتحفيز مبني على استبيان 140 متدرباً: معرفة سعة الجيم اللحظية، حجز من 3 خطوات، نظام XP ومكافآت ومحادثة المدرب.',
    },
    plaqueNote: {
      en: 'Dark-mode Arabic gym app with live occupancy, 140-user research, XP levels & coach chat.',
      ar: 'تطبيق جيم داكن بالسعة اللحظية وبحث 140 مستخدماً ونظام XP ومحادثة المدرب.',
    },
    metrics: [
      { en: '140 Survey Users', ar: 'بحث على 140 متدرباً' },
      { en: '25+ Dark RTL Screens', ar: '+25 شاشة داكنة عربية' },
      { en: 'Full UX Case Study', ar: 'دراسة UX متكاملة' },
    ],
    cover: './assets/behance/fitzone/slide-01.webp',
    coverAlt: {
      en: 'FitZone UX Case Study Hero — Arabic Dark-Mode Fitness App Screens',
      ar: 'الواجهة الرئيسية لمشروع FitZone — شاشات تطبيق اللياقة البدنية الداكنة',
    },
    accentHex: '#6a56e8',
    overview: [
      {
        en: 'FitZone is a B2C Arabic gym mobile app designed to solve overcrowding and low training consistency — validated through competitive analysis (ClassPass, Mindbody, Wellhub) and a 140-respondent gym-goer survey.',
        ar: 'تطبيق FitZone صُمم لحل مشكلة ازدحام الجيم وضعف الاستمرارية في التمرين، اعتماداً على تحليل المنافسين واستبيان حقيقي لـ 140 متدرباً.',
      },
      {
        en: 'Delivers instant gym occupancy status, strict-capacity slot booking, monthly resetting XP leaderboards, redeemable reward points, and direct personal coach chat.',
        ar: 'يقدم عرضاً فورياً لمستوى ازدحام الجيم، حجز حصص بسعة محددة، لوحة متصدرين شهرية بنقاط XP، متجر مكافآت، وتواصلاً مباشراً مع المدرب.',
      },
    ],
    challenge: {
      en: '75% of surveyed gym-goers wanted a faster booking flow and 80% stayed more engaged with rewards and progress tracking — yet existing apps separate booking, workout plans, and motivation.',
      ar: '75% من المشاركين في الاستبيان طلبوا حجزاً أسرع و80% أكدوا أن النقاط والتحديات تزيد التزامهم، بينما أغلب التطبيقات الحالية تفصل الحجز عن التمرين والتحفيز.',
    },
    approach: [
      {
        title: { en: 'Live capacity booking', ar: 'حجز ذكي بالسعة اللحظية' },
        body: {
          en: 'Shows live gym crowd status per time slot so members reserve quieter hours in three taps without surprises.',
          ar: 'إظهار مستوى الازدحام في كل موعد ليحجز المتدرب وقته المفضل في ثلاث خطوات فقط.',
        },
      },
      {
        title: { en: 'Monthly XP & rewards loop', ar: 'نظام XP ومكافآت شهري' },
        body: {
          en: 'Fair monthly XP resets, level rings, and redeemable perks (free coach sessions, membership discounts) sustain motivation.',
          ar: 'نقاط XP شهرية عادلة ومستويات ومكافآت قابلة للاستبدال (جلسات مجانية وخصومات اشتراك) تعزز الاستمرارية.',
        },
      },
      {
        title: { en: 'Complete UX research to UI', ar: 'من البحث الكامل إلى واجهات داكنة' },
        body: {
          en: 'Documented end-to-end across empathy map, persona, information architecture, mid-fi wireframes, style guide, and 25+ high-fidelity dark screens.',
          ar: 'توثيق كامل من خريطة التعاطف والشخصيات وهيكلة المعلومات والـ Wireframes ودليل الألوان حتى أكثر من 25 شاشة نهائية.',
        },
      },
    ],
    galleryTitle: { en: 'FitZone — Original Behance Case Study Slides', ar: 'FitZone — لوحات المشروع الأصلية من Behance' },
    gallery: [
      { src: './assets/behance/fitzone/slide-16.webp', caption: { en: 'High-Fidelity Home Screen — Monthly XP & Leaderboard', ar: 'الشاشة الرئيسية — نظام الـ XP ولوحة المتصدرين' } },
      { src: './assets/behance/fitzone/slide-17.webp', caption: { en: 'High-Fidelity Analytics — Level Ring & Weekly Activity', ar: 'الإحصائيات — حلقة المستوى ومخطط النشاط الأسبوعي' } },
      { src: './assets/behance/fitzone/slide-18.webp', caption: { en: 'Full High-Fidelity Dark UI Screen Collection (20+ Screens)', ar: 'مجموعة الشاشات الداكنة النهائية الكاملة (+20 شاشة)' } },
      { src: './assets/behance/fitzone/slide-19.webp', caption: { en: 'Style Guide — Color Palette & Cairo / Montserrat Typography', ar: 'دليل التصميم — لوحة الألوان ونظام الخطوط' } },
      { src: './assets/behance/fitzone/slide-14.webp', caption: { en: 'Mid-Fidelity Wireframes — Onboarding, Booking & Workout Plan', ar: 'الـ Wireframes — الترحيب والحجز وخطة التمارين' } },
      { src: './assets/behance/fitzone/slide-15.webp', caption: { en: 'Mid-Fidelity Wireframes — Stats, Rewards & Coach Chat', ar: 'الـ Wireframes — الإحصائيات والمكافآت ومحادثة المدرب' } },
      { src: './assets/behance/fitzone/slide-13.webp', caption: { en: 'Information Architecture & Complete User Flow', ar: 'هيكلة المعلومات وتدفق المستخدم الكامل' } },
      { src: './assets/behance/fitzone/slide-07.webp', caption: { en: 'User Research, Competitive Analysis & Unique Features', ar: 'بحث المستخدمين وتحليل المنافسين والمزايا الفريدة' } },
      { src: './assets/behance/fitzone/slide-08.webp', caption: { en: 'Quantitative Research — Survey Insights from 140 Gym-Goers', ar: 'البحث الكمي — نتائج استبيان 140 متدرباً' } },
      { src: './assets/behance/fitzone/slide-09.webp', caption: { en: 'Empathy Map — Says, Thinks, Does & Feels', ar: 'خريطة التعاطف للمستخدم' } },
      { src: './assets/behance/fitzone/slide-11.webp', caption: { en: 'User Persona — Omar Hassan (Back-end Developer, Cairo)', ar: 'شخصية المستخدم المستهدف' } },
      { src: './assets/behance/fitzone/slide-02.webp', caption: { en: 'Product Overview & Design Responsibilities', ar: 'نظرة عامة على المنتج ومسؤوليات التصميم' } },
    ],
    galleryColumns: 2,
    behanceUrl: 'https://www.behance.net/gallery/243544851/FitZone-Track-Train-Stay-Motivated',
    behanceLabel: { en: 'View FitZone on Behance', ar: 'عرض المشروع على Behance' },
  },
];

/**
 * 10 Architectural Exhibition Stations distributed cleanly every 36° around the 360° rotunda.
 * Station 0 faces the opening wall beside the central architectural exhibition title.
 */
export const GALLERY_STATIONS: GalleryStation[] = [
  {
    id: 'artist-portrait',
    indexLabel: '01',
    kind: 'about',
    angleDeg: 0,
    aspect: 0.86,
    title: { en: 'Abdelrahman Ghanem', ar: 'عبدالرحمن غانم' },
    shortLabel: { en: 'Profile', ar: 'عنّي' },
    categoryTag: { en: 'THE DESIGNER', ar: 'المصمم' },
    duration: { en: '2+ Years · Cairo, Egypt', ar: 'خبرة +2 سنوات · القاهرة' },
    plaqueSummary: {
      en: 'UI/UX Designer specializing in Arabic RTL & MENA products. Crafting Bench HR for 100+ Saudi SMBs.',
      ar: 'مصمم UI/UX متخصص في المنتجات العربية (RTL). أصمم حالياً Bench HR لأكثر من 100 شركة سعودية.',
    },
    cursorLabel: { en: 'ABOUT ME', ar: 'نبذة عني' },
    artworkSrc: PROFILE.portrait,
    accentHex: '#016955',
  },
  {
    id: 'evo',
    indexLabel: '02',
    kind: 'project',
    projectId: 'evo',
    angleDeg: 36,
    aspect: 1.48,
    title: { en: 'EVO — Ride-Hailing', ar: 'EVO — حجز الرحلات' },
    shortLabel: { en: 'EVO', ar: 'EVO' },
    categoryTag: { en: 'MOBILE RTL · RIYADH', ar: 'موبايل RTL · الرياض' },
    duration: { en: '1 Week · Dec 2026', ar: 'أسبوع واحد · ديسمبر 2026' },
    plaqueSummary: {
      en: '3 calm Arabic RTL passenger screens over Riyadh with native-vector car tiers & Apple Pay.',
      ar: '3 شاشات حجز عربية للرياض بفئات سيارات فيكتور مخصصة وتجربة Apple Pay سلسة.',
    },
    cursorLabel: { en: 'ZOOM IN', ar: 'تقرّب للعرض' },
    artworkSrc: './assets/evo/cover.jpg',
    accentHex: '#2c68d8',
  },
  {
    id: 'system-redesign',
    indexLabel: '03',
    kind: 'project',
    projectId: 'system-redesign',
    angleDeg: 72,
    aspect: 1.32,
    title: { en: 'Bench HR — Redesign', ar: 'Bench HR — إعادة التصميم' },
    shortLabel: { en: 'Redesign', ar: 'إعادة التصميم' },
    categoryTag: { en: 'HR SAAS · v0.0.2', ar: 'منصة HR · v0.0.2' },
    duration: { en: '2 Days · Bench HR v0.0.2', ar: 'يومان · Bench HR v0.0.2' },
    plaqueSummary: {
      en: 'System-wide redesign from v0.0.1 to v0.0.2 — Documents, Attendance heatmap & EN/AR Home.',
      ar: 'إعادة تصميم شاملة لتوحيد المستندات وخريطة الحضور والصفحة الرئيسية بالعربية والإنجليزية.',
    },
    cursorLabel: { en: 'ZOOM IN', ar: 'تقرّب للعرض' },
    artworkSrc: './assets/behance/system-redesign/cover.png',
    accentHex: '#016955',
  },
  {
    id: 'bench-ecosystem',
    indexLabel: '04',
    kind: 'bench-ecosystem',
    projectId: 'bench-app',
    angleDeg: 108,
    aspect: 1.48,
    title: { en: 'Bench App — App Store & Design System', ar: 'تطبيق Bench — App Store ونظام التصميم' },
    shortLabel: { en: 'Bench App', ar: 'تطبيق Bench' },
    categoryTag: { en: '8 APP STORE SCREENS · 164 COMPONENTS', ar: '8 شاشات App Store · 164 مكوناً' },
    duration: { en: 'Mar 2025 — Present', ar: 'مارس 2025 — الآن' },
    plaqueSummary: {
      en: 'All 8 final App Store Screenshots paired with an interactive 164-component RTL/LTR Design System.',
      ar: 'الـ 8 شاشات النهائية للـ App Store مع معاينة حية لنظام تصميم يضم 164 مكوناً ثنائي اللغة.',
    },
    cursorLabel: { en: 'INSPECT SYSTEM', ar: 'استكشف النظام' },
    artworkSrc: './assets/bench/gallery-triptych.png?v=2',
    accentHex: '#016955',
  },
  {
    id: 'employee-sentiments',
    indexLabel: '05',
    kind: 'project',
    projectId: 'employee-sentiments',
    angleDeg: 144,
    aspect: 1.28,
    title: { en: 'Employee Sentiments', ar: 'مشاعر الموظفين' },
    shortLabel: { en: 'Sentiments', ar: 'المشاعر' },
    categoryTag: { en: 'BENCH HR · ANALYTICS', ar: 'تحليلات · Bench HR' },
    duration: { en: '1 Week · Bench HR', ar: 'أسبوع واحد · Bench HR' },
    plaqueSummary: {
      en: 'Arabic RTL web morale dashboard, 31-day sentiment matrix & mobile Smile Scale.',
      ar: 'لوحة معنويات الفريق العربية ومصفوفة 31 يوماً وتطبيق Smile Scale للموبايل.',
    },
    cursorLabel: { en: 'ZOOM IN', ar: 'تقرّب للعرض' },
    artworkSrc: './assets/behance/employee-sentiments/cover.png',
    accentHex: '#0b8a62',
  },
  {
    id: 'recognition-cards',
    indexLabel: '06',
    kind: 'project',
    projectId: 'recognition-cards',
    angleDeg: 180,
    aspect: 1.28,
    title: { en: 'Recognition Cards', ar: 'بطاقات التقدير' },
    shortLabel: { en: 'Cards', ar: 'البطاقات' },
    categoryTag: { en: 'BENCH HR · GAMIFICATION', ar: 'تحفيز · Bench HR' },
    duration: { en: '2 Weeks · Bench HR', ar: 'أسبوعان · Bench HR' },
    plaqueSummary: {
      en: 'Bilingual Bronze/Silver/Gold digital recognition cards & illustrated Legendary Milestone art series.',
      ar: 'بطاقات تقدير رقمية برونزية وفضية وذهبية باللغتين وإصدار فني مصوّر للإنجازات.',
    },
    cursorLabel: { en: 'ZOOM IN', ar: 'تقرّب للعرض' },
    artworkSrc: './assets/behance/recognition-cards/cover.png',
    accentHex: '#0b8a62',
  },
  {
    id: 'rafiqi',
    indexLabel: '07',
    kind: 'project',
    projectId: 'rafiqi',
    angleDeg: 216,
    aspect: 1.28,
    title: { en: 'Rafiqi — Islamic App', ar: 'رفيقي — تطبيق إسلامي' },
    shortLabel: { en: 'Rafiqi', ar: 'رفيقي' },
    categoryTag: { en: '30+ RTL SCREENS · 9 SLIDES', ar: '+30 شاشة · 9 لوحات' },
    duration: { en: '4 Weeks · Feb 2026', ar: '4 أسابيع · فبراير 2026' },
    plaqueSummary: {
      en: 'Arabic-first Islamic companion blending serene typography with gentle daily worship habits.',
      ar: 'رفيقك اليومي للذكر والعبادة بتصميم عربي هادئ ونظام تحفيز لطيف عبر 30+ شاشة.',
    },
    cursorLabel: { en: 'ZOOM IN', ar: 'تقرّب للعرض' },
    artworkSrc: './assets/behance/rafiqi/cover.png',
    accentHex: '#b86b24',
  },
  {
    id: 'fitzone',
    indexLabel: '08',
    kind: 'project',
    projectId: 'fitzone',
    angleDeg: 252,
    aspect: 1.4,
    title: { en: 'FitZone — Fitness App', ar: 'FitZone — اللياقة البدنية' },
    shortLabel: { en: 'FitZone', ar: 'FitZone' },
    categoryTag: { en: '25+ SCREENS · 140-USER UX', ar: '+25 شاشة · بحث 140 مستخدماً' },
    duration: { en: '3 Weeks · Jan–Feb 2026', ar: '3 أسابيع · فبراير 2026' },
    plaqueSummary: {
      en: '3-step live-capacity gym booking with XP levels, 140-user research & social leaderboards.',
      ar: 'حجز ذكي بالسعة اللحظية مبني على بحث 140 متدرباً مع مستويات XP ولوحة متصدرين.',
    },
    cursorLabel: { en: 'ZOOM IN', ar: 'تقرّب للعرض' },
    artworkSrc: './assets/behance/fitzone/slide-01.webp',
    accentHex: '#6a56e8',
  },
  {
    id: 'curriculum-vitae',
    indexLabel: '09',
    kind: 'cv',
    angleDeg: 288,
    aspect: 0.78,
    title: { en: 'Curriculum Vitae & Skills', ar: 'السيرة الذاتية والخبرات' },
    shortLabel: { en: 'CV', ar: 'الـ CV' },
    categoryTag: { en: 'EXPERIENCE · EDUCATION · PDF', ar: 'خبرة · تعليم · PDF' },
    duration: { en: 'Updated 2026 · 2+ Years', ar: 'محدّث 2026 · +2 سنوات' },
    plaqueSummary: {
      en: 'Bench HR, Google UX Certificate, B.Sc. MIS, Figma systems & AI workflow. Inspect or download PDF.',
      ar: 'Bench HR، شهادة Google UX، بكالوريوس MIS، وأدوات الذكاء الاصطناعي مع تحميل مباشر للـ PDF.',
    },
    cursorLabel: { en: 'OPEN CV', ar: 'عرض السيرة' },
    proceduralArt: 'cv-poster',
    accentHex: '#016955',
  },
  {
    id: 'contact-studio',
    indexLabel: '10',
    kind: 'contact',
    angleDeg: 324,
    aspect: 1.24,
    title: { en: 'Contact & Collaborations', ar: 'التواصل وبداية مشروع' },
    shortLabel: { en: 'Contact', ar: 'تواصل' },
    categoryTag: { en: 'CAIRO · REMOTE WORLDWIDE', ar: 'القاهرة · عمل عن بُعد' },
    duration: { en: 'Replies within 24h', ar: 'رد خلال 24 ساعة' },
    plaqueSummary: {
      en: 'Direct Email, WhatsApp, LinkedIn, Behance & quick project brief composer.',
      ar: 'تواصل مباشر عبر الإيميل والواتساب و LinkedIn و Behance أو أرسل ملخص مشروعك.',
    },
    cursorLabel: { en: 'LET’S TALK', ar: 'تواصل معي' },
    proceduralArt: 'contact-poster',
    accentHex: '#016955',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'bench-hr',
    period: { en: 'Mar 2025 — Present', ar: 'مارس 2025 — الآن' },
    role: { en: 'UI/UX Designer', ar: 'مصمم واجهات وتجربة مستخدم (UI/UX)' },
    company: {
      en: 'Bench HR (Bench Information Technology Company)',
      ar: 'Bench HR (شركة بنش لتقنية المعلومات)',
    },
    location: { en: 'Riyadh, Saudi Arabia (Remote)', ar: 'الرياض، السعودية (عن بُعد)' },
    website: 'https://bench.sa',
    caseStudyLink: 'https://www.behance.net/gallery/254568549/System-Redesign-UXUI-Case-Study',
    bullets: [
      {
        en: 'Design end-to-end UX/UI for a cloud-based HR & payroll SaaS (bench.sa) used by 100+ companies in Saudi Arabia, fully in Arabic RTL.',
        ar: 'تصميم تجربة وواجهات منصة موارد بشرية ورواتب سحابية (bench.sa) تستخدمها أكثر من 100 شركة في السعودية، بالكامل بالعربية (RTL).',
      },
      {
        en: 'Led a system-wide redesign that simplified core request flows and unified patterns across modules.',
        ar: 'قيادة إعادة تصميم شاملة للنظام بسّطت مسارات الطلبات الأساسية ووحدت الأنماط البصرية عبر جميع الوحدات.',
      },
      {
        en: 'Design flows, wireframes and prototypes for attendance, time-off, payslips and employee self-service.',
        ar: 'تصميم التدفقات والنماذج الأولية التفاعلية لوحدات الحضور والإجازات وقسائم الرواتب والخدمة الذاتية للموظفين.',
      },
      {
        en: 'Turn business goals into design decisions with the founder, and work daily with developers to ship them.',
        ar: 'تحويل أهداف العمل إلى قرارات تصميمية مباشرة مع المؤسس، والعمل اليومي مع المطورين حتى الإطلاق الفعلي.',
      },
      {
        en: 'Build and maintain the design system (tokens, typography, variants) across all modules.',
        ar: 'بناء وصيانة نظام التصميم (التوكنز، التايبوغرافي، المتغيرات) لضمان الاتساق عبر كامل المنتج.',
      },
    ],
  },
  {
    id: 'ragea-fady-exp',
    period: { en: 'Jan 2025 — Mar 2025', ar: 'يناير 2025 — مارس 2025' },
    role: { en: 'UI/UX Designer (Contract)', ar: 'مصمم UI/UX (تعاقد)' },
    company: {
      en: 'Ragea Fady for Software Solutions',
      ar: 'راجع فاضي لحلول البرمجيات',
    },
    location: { en: 'Egypt (Remote)', ar: 'مصر (عن بُعد)' },
    bullets: [
      {
        en: 'Designed 50+ screens for a logistics marketplace serving merchants, passengers and drivers.',
        ar: 'تصميم أكثر من 50 شاشة لمنصة نقل ولوجستيات تخدم التجار والركاب والسائقين.',
      },
      {
        en: 'Ran stakeholder interviews and user calls, producing personas, journey maps and a prioritized UX backlog.',
        ar: 'إجراء مقابلات أصحاب المصلحة ومكالمات المستخدمين وإنتاج الشخصيات وخرائط الرحلات وقائمة تحسينات UX مرتبة بالأولوية.',
      },
      {
        en: 'Built the component library and led developer handoff and QA.',
        ar: 'بناء مكتبة المكونات وقيادة التسليم للمطورين ومراجعة جودة التنفيذ (QA).',
      },
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'mis-degree',
    period: { en: '2019 — 2023', ar: '2019 — 2023' },
    degree: {
      en: "Bachelor's Degree in Management Information Systems (MIS)",
      ar: 'بكالوريوس نظم المعلومات الإدارية (MIS)',
    },
    institution: {
      en: 'Institute of Management Information Systems, Damietta',
      ar: 'معهد نظم المعلومات الإدارية، دمياط',
    },
  },
  {
    id: 'google-ux',
    period: { en: 'May 2024 — Dec 2024', ar: 'مايو 2024 — ديسمبر 2024' },
    degree: {
      en: 'Google UX Design Professional Certificate',
      ar: 'شهادة Google الاحترافية في تصميم تجربة المستخدم (UX)',
    },
    institution: {
      en: 'Coursera (Google) · Online',
      ar: 'Coursera (Google) · أونلاين',
    },
    verifyUrl: PROFILE.courseraVerifyUrl,
  },
];

export const SKILL_GROUPS = [
  {
    id: 'ux',
    label: { en: 'UX Strategy & Research', ar: 'أبحاث وتجربة المستخدم (UX)' },
    items: [
      { en: 'Arabic / RTL UX', ar: 'تجربة المستخدم العربية (RTL)' },
      { en: 'User Interviews', ar: 'مقابلات المستخدمين' },
      { en: 'Personas & Journey Maps', ar: 'خرائط الرحلات والشخصيات' },
      { en: 'Information Architecture', ar: 'هيكلة المعلومات (IA)' },
      { en: 'User Flows & Wireframing', ar: 'تدفقات المستخدم والـ Wireframes' },
      { en: 'Interactive Prototyping', ar: 'النماذج الأولية التفاعلية' },
      { en: 'Usability Testing', ar: 'اختبارات قابلية الاستخدام' },
      { en: 'Developer Handoff & QA', ar: 'التسليم للمطورين و QA' },
    ],
  },
  {
    id: 'ui',
    label: { en: 'UI Craft & Design Systems', ar: 'الواجهات وأنظمة التصميم (UI)' },
    items: [
      { en: 'Design Systems & Tokens', ar: 'أنظمة التصميم والـ Tokens' },
      { en: 'Auto Layout & Variants', ar: 'Auto Layout والمتغيرات' },
      { en: 'Component Libraries', ar: 'مكتبات المكونات' },
      { en: 'Responsive Web & Mobile', ar: 'التصميم المتجاوب للويب والموبايل' },
      { en: 'WCAG Accessibility', ar: 'معايير الوصول WCAG' },
      { en: 'Data & HR Dashboards', ar: 'لوحات التحكم والبيانات' },
    ],
  },
  {
    id: 'tools',
    label: { en: 'Core Tools & AI Workflow', ar: 'الأدوات الأساسية وسير عمل الـ AI' },
    items: [
      { en: 'Figma', ar: 'Figma' },
      { en: 'FigJam', ar: 'FigJam' },
      { en: 'Adobe Photoshop', ar: 'Adobe Photoshop' },
      { en: 'Claude Code', ar: 'Claude Code' },
      { en: 'ChatGPT', ar: 'ChatGPT' },
      { en: 'Gemini', ar: 'Gemini' },
    ],
  },
  {
    id: 'languages',
    label: { en: 'Languages', ar: 'اللغات' },
    items: [
      { en: 'Arabic — Native', ar: 'العربية — اللغة الأم' },
      { en: 'English — Professional', ar: 'الإنجليزية — احترافي' },
    ],
  },
];

export const PROCESS_STAGES = [
  {
    step: '01',
    title: { en: 'Understand', ar: 'الفهم والبحث' },
    deliverable: { en: 'Interviews · Business goals · Edge cases', ar: 'مقابلات · أهداف العمل · الحالات الطرفية' },
    body: {
      en: 'Align directly with founders on business priorities and interview real users so we solve the true workflow bottleneck before opening a canvas.',
      ar: 'التوافق المباشر مع المؤسس على أولويات العمل ومقابلة المستخدمين لحل المشكلة الحقيقية قبل رسم أول شاشة.',
    },
  },
  {
    step: '02',
    title: { en: 'Structure', ar: 'الهيكلة والتدفق' },
    deliverable: { en: 'IA · Task flows · Wireframes', ar: 'هيكلة المعلومات · المسارات · Wireframes' },
    body: {
      en: 'Map Arabic RTL reading order, decision hierarchy, and empty/loading/error states first so every screen explains itself without clutter.',
      ar: 'تنظيم ترتيب القراءة العربي (RTL) وتسلسل القرارات وحالات التحميل والأخطاء أولاً حتى تشرح الشاشة نفسها تلقائياً.',
    },
  },
  {
    step: '03',
    title: { en: 'Systemize', ar: 'البناء والنظام' },
    deliverable: { en: 'Design tokens · Variants · WCAG AA+', ar: 'Tokens · مكونات متغيرة · WCAG' },
    body: {
      en: 'Craft high-fidelity interfaces inside tokenized Figma libraries with Auto Layout, variants, and bidirectional RTL/LTR parity that scales across modules.',
      ar: 'تصميم واجهات دقيقة داخل مكتبات Figma منظمة بالتوكنز والـ Auto Layout لتعمل بتناغم كامل في العربية والإنجليزية.',
    },
  },
  {
    step: '04',
    title: { en: 'Ship & Refine', ar: 'الإطلاق والمراجعة' },
    deliverable: { en: 'Dev specs · Daily reviews · Live QA', ar: 'مواصفات التطوير · مراجعة يومية · QA' },
    body: {
      en: 'Collaborate daily with front-end and back-end engineers, test prototypes, and audit production builds until the shipped UI matches the craft.',
      ar: 'التعاون اليومي مع المطورين واختبار النماذج ومراجعة التنفيذ النهائي حتى يخرج المنتج الحي بنفس دقة التصميم.',
    },
  },
];

export const UI_COPY = {
  nav: {
    gallery: { en: 'Gallery', ar: 'المعرض' },
    catalogue: { en: 'All Works', ar: 'كل الأعمال' },
    about: { en: 'About', ar: 'عنّي' },
    cv: { en: 'CV', ar: 'السيرة الذاتية' },
    contact: { en: 'Contact', ar: 'تواصل' },
  },
  gallery: {
    scrollHint: {
      en: 'Scroll or drag to walk the gallery · Double-click any window to open',
      ar: 'اسكرول أو اسحب للتجول في المعرض · اضغط مرتين على أي نافذة لفتح المشروع',
    },
    zoomIn: { en: 'Zoom In', ar: 'تقرّب للعرض' },
    returnGallery: { en: 'Return to Gallery', ar: 'العودة إلى المعرض' },
    dayMode: { en: 'Daylight', ar: 'نهاري' },
    nightMode: { en: 'Night', ar: 'ليلي' },
    catalogueTitle: { en: 'Exhibition Index', ar: 'فهرس المعرض' },
    catalogueSubtitle: {
      en: 'Select any framed exhibit to glide the camera directly to it.',
      ar: 'اختر أي عمل أو قسم لتنتقل الكاميرا مباشرةً إلى البرواز الخاص به.',
    },
  },
  benchStage: {
    heading: {
      en: 'Bench HR — Mobile App & Design System',
      ar: 'Bench HR — التطبيق ونظام التصميم',
    },
    subheading: {
      en: 'Used daily by 100+ Saudi SMBs. Inspect all 8 real iOS App Store screens alongside an interactive live sandbox of the 164-component bidirectional design system.',
      ar: 'تستخدمه يومياً أكثر من 100 شركة سعودية. تصفح الـ 8 شاشات الفعلية من App Store بجانب معاينة حية لنظام التصميم ثنائي اللغة المكوّن من 164 مكوناً.',
    },
    tabScreens: { en: 'App Store Screens (8)', ar: 'شاشات التطبيق (8)' },
    tabSystem: { en: 'Interactive Design System', ar: 'معاينة نظام التصميم' },
  },
  caseDrawer: {
    close: { en: 'Return to Gallery', ar: 'العودة للمعرض' },
    overview: { en: 'Overview', ar: 'نظرة عامة' },
    challenge: { en: 'The Challenge', ar: 'التحدي' },
    approach: { en: 'Design Approach', ar: 'منهجية التصميم' },
    flowScreens: { en: 'Screen-by-Screen Flow', ar: 'تدفق الشاشات خطوة بخطوة' },
    nextProject: { en: 'Next Exhibit', ar: 'العمل التالي' },
    prevProject: { en: 'Previous Exhibit', ar: 'العمل السابق' },
    openBehance: { en: 'Open on Behance', ar: 'عرض على Behance' },
    metaType: { en: 'Scope', ar: 'النطاق' },
    metaPlatform: { en: 'Platform', ar: 'المنصة' },
    metaRole: { en: 'Role', ar: 'الدور' },
    metaDuration: { en: 'Duration', ar: 'مدة التنفيذ' },
  },
  contact: {
    heading: {
      en: 'Let’s build a product people genuinely enjoy using.',
      ar: 'خلّينا نبني منتج الناس تحب تستخدمه فعلاً.',
    },
    subheading: {
      en: 'Available for UI/UX product roles, Arabic RTL apps, design systems, and select freelance engagements across MENA and remote worldwide.',
      ar: 'متاح لفرص العمل الكامل، وتصميم منتجات وتطبيقات عربية (RTL)، وبناء أنظمة التصميم، ومشاريع مختارة في الشرق الأوسط أو عن بُعد.',
    },
    directTitle: { en: 'Direct channels', ar: 'قنوات التواصل المباشر' },
    briefTitle: { en: 'Send a quick brief', ar: 'أرسل ملخص مشروعك' },
    copyEmail: { en: 'Copy Email', ar: 'نسخ الإيميل' },
    copied: { en: 'Email copied', ar: 'تم نسخ الإيميل' },
    scopes: [
      { id: 'product', en: 'Product Design', ar: 'تصميم منتج كامل' },
      { id: 'ds', en: 'Design System', ar: 'نظام تصميم' },
      { id: 'mobile', en: 'Arabic RTL App', ar: 'تطبيق عربي RTL' },
      { id: 'role', en: 'Full-Time Role', ar: 'فرصة عمل كامل' },
    ],
    namePlaceholder: { en: 'Your name', ar: 'الاسم' },
    emailPlaceholder: { en: 'Your email', ar: 'البريد الإلكتروني' },
    msgPlaceholder: {
      en: 'Tell me about your product, timeline, or role...',
      ar: 'احكيلي باختصار عن المنتج أو الفرصة والجدول الزمني...',
    },
    sendEmail: { en: 'Send via Email', ar: 'إرسال عبر الإيميل' },
    sendWhatsapp: { en: 'Send via WhatsApp', ar: 'إرسال عبر واتساب' },
  },
};
