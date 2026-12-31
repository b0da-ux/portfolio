import type { Bi, Project, Shot } from './types';

const b = (en: string, ar: string): Bi => ({ en, ar });
const shot = (src: string, width: number, height: number, alt: Bi, caption?: Bi): Shot => ({
  src: `work/${src}.webp`,
  width,
  height,
  alt,
  caption,
});

const LIVE = b('Live product', 'منتج فعلي');
const PERSONAL = b('Personal project', 'مشروع شخصي');
const DESIGNER = b('UI/UX designer', 'مصمم UI/UX');

const store = (n: number, alt: Bi) => shot(`bench-app/screen-${n}`, 473, 895, alt);

// Order matters: recruiters read from the top.
export const PROJECTS: Project[] = [
  {
    slug: 'bench-redesign',
    audience: 'b2b',
    status: LIVE,
    title: b('Bench HR platform redesign', 'إعادة تصميم منصة Bench HR'),
    line: b(
      'One visual language for documents, attendance and the home screen of an HR platform used by 100+ Saudi companies.',
      'لغة بصرية واحدة للمستندات والحضور والشاشة الرئيسية في منصة موارد بشرية تستخدمها أكثر من 100 شركة سعودية.',
    ),
    intro: b(
      'Bench HR had grown module by module, and it showed. I redesigned three of its busiest areas, moving the product from v0.0.1 to v0.0.2.',
      'كبرت منصة Bench HR وحدةً بعد أخرى، وظهر ذلك في واجهتها. أعدت تصميم ثلاث من أكثر مناطقها استخدامًا، ونقلت المنتج من v0.0.1 إلى v0.0.2.',
    ),
    role: DESIGNER,
    platform: b('Web platform', 'منصة ويب'),
    timeline: b('2 days, 2026', 'يومان، 2026'),
    tools: 'Figma, ChatGPT, Claude',
    slab: '#cfe6df',
    lead: {
      kind: 'window',
      shot: shot('bench-redesign/documents-after', 1176, 842, b('Redesigned documents table with status, expiry dates and bulk actions', 'جدول المستندات الجديد بحالة كل مستند وتاريخ انتهائه والإجراءات الجماعية')),
    },
    sections: [
      {
        heading: b('Each module had its own rules', 'كل وحدة كانت لها قواعدها'),
        body: [
          b(
            'Tables, cards and navigation looked and behaved differently from one screen to the next. HR admins had to relearn the interface every time they changed task.',
            'كانت الجداول والبطاقات والتنقل تختلف من شاشة إلى أخرى، فكان على مسؤولي الموارد البشرية أن يتعلموا الواجهة من جديد مع كل مهمة.',
          ),
          b(
            'The redesign had to modernise the product and make those daily tasks quicker to scan and finish.',
            'كان على التصميم الجديد أن يحدّث المنتج، ويجعل المهام اليومية أسرع في القراءة والإنجاز.',
          ),
        ],
      },
      {
        heading: b('Documents: a table HR can act on', 'المستندات: جدول يمكن العمل منه مباشرة'),
        body: [
          b(
            'The old screen showed each document as a separate card. The new one is a single table filtered by Active, Expired and Expiring soon, with the days left on every row.',
            'كانت الشاشة القديمة تعرض كل مستند في بطاقة منفصلة. الشاشة الجديدة جدول واحد يُصفّى حسب ساري ومنتهٍ وينتهي قريبًا، ويعرض الأيام المتبقية في كل صف.',
          ),
          b(
            'Selecting rows opens one bar to renew, assign or archive them together.',
            'عند تحديد الصفوف يظهر شريط واحد لتجديدها أو إسنادها أو أرشفتها دفعة واحدة.',
          ),
        ],
        media: {
          kind: 'beforeAfter',
          before: shot('bench-redesign/documents-before', 1188, 851, b('Old documents screen with three separate cards', 'شاشة المستندات القديمة بثلاث بطاقات منفصلة')),
          after: shot('bench-redesign/documents-after', 1176, 842, b('New documents table with filters and bulk actions', 'جدول المستندات الجديد بالفلاتر والإجراءات الجماعية')),
        },
      },
      {
        heading: b('Attendance: a whole month in one view', 'الحضور: شهر كامل في شاشة واحدة'),
        body: [
          b(
            'The old calendar showed little more than leave. The new view gives every employee a row and every day a colour, and names the pattern that needs attention first.',
            'كان التقويم القديم يعرض الإجازات تقريبًا فقط. الشاشة الجديدة تعطي كل موظف صفًا وكل يوم لونًا، وتسمّي النمط الذي يحتاج إلى الانتباه أولًا.',
          ),
          b(
            'Hovering over a day shows the scheduled and actual hours, and whether the clock-in happened outside the allowed area.',
            'عند المرور على أي يوم تظهر الساعات المجدولة والفعلية، وهل كان تسجيل الحضور خارج النطاق المسموح.',
          ),
        ],
        media: {
          kind: 'beforeAfter',
          before: shot('bench-redesign/attendance-before', 1188, 713, b('Old weekly calendar, mostly empty', 'التقويم الأسبوعي القديم، فارغ في معظمه')),
          after: shot('bench-redesign/attendance-after', 1176, 706, b('New monthly attendance grid with a detail popover', 'شبكة الحضور الشهرية الجديدة مع نافذة التفاصيل')),
        },
      },
      {
        heading: b('Home: what needs you today', 'الرئيسية: ما يحتاج إليك اليوم'),
        body: [
          b(
            'Inbox, clock-in, workload check-in, recognition and news share one grid. Pending requests carry their count, so the first look answers what is waiting.',
            'صندوق الوارد وتسجيل الحضور ومؤشر السعادة والتقدير والأخبار في شبكة واحدة. ويظهر عدد الطلبات المعلقة بجانب كل نوع، فتعرف من أول نظرة ما ينتظرك.',
          ),
        ],
        media: {
          kind: 'window',
          shot: shot('bench-redesign/home-en', 1176, 712, b('New Bench HR home screen with inbox counts and clock-in', 'الشاشة الرئيسية الجديدة لـ Bench HR بأعداد الوارد وتسجيل الحضور')),
        },
      },
    ],
    behance: 'https://www.behance.net/gallery/254568549/System-Redesign-UXUI-Case-Study',
  },
  {
    slug: 'bench-app',
    audience: 'b2b',
    status: LIVE,
    title: b('Bench HR mobile app and design system', 'تطبيق Bench HR ونظام التصميم'),
    line: b(
      'Clock-in, leave, approvals and salary access for employees, built on a 164-component system.',
      'الحضور والإجازات والموافقات والراتب في تطبيق واحد للموظفين، مبني على نظام من 164 مكوّنًا.',
    ),
    intro: b(
      'The mobile side of Bench HR covers what employees and managers do every day. I designed the app, its App Store screens and the design system that keeps it consistent with the web.',
      'يغطي تطبيق Bench HR ما يفعله الموظفون والمديرون كل يوم. صمّمت التطبيق وشاشات App Store ونظام التصميم الذي يبقيه متسقًا مع الويب.',
    ),
    role: DESIGNER,
    platform: b('iOS and Android', 'iOS وAndroid'),
    timeline: b('March 2025 to now', 'مارس 2025 حتى الآن'),
    tools: 'Figma',
    slab: '#0b4a3e',
    onDark: true,
    lead: {
      kind: 'store',
      shots: [
        store(5, b('Leave balance screen', 'شاشة رصيد الإجازات')),
        store(1, b('Home screen with clock-out and salary access', 'الشاشة الرئيسية بتسجيل الانصراف والراتب')),
        store(7, b('Approval requests screen', 'شاشة طلبات الموافقة')),
      ],
    },
    sections: [
      {
        heading: b('HR apps tend to feel like forms', 'تطبيقات الموارد البشرية تشبه النماذج الورقية'),
        body: [
          b(
            'This is an app people open during a working day, not a system they sit down with. Each main screen leads with one action or one answer, and the detail sits below it.',
            'يفتح الموظف هذا التطبيق وسط يوم عمله، ولا يجلس أمامه كنظام مكتبي. لذلك تبدأ كل شاشة رئيسية بإجراء واحد أو إجابة واحدة، ثم تأتي التفاصيل.',
          ),
        ],
      },
      {
        heading: b('Attendance people can check for themselves', 'حضور يستطيع الموظف مراجعته بنفسه'),
        body: [
          b(
            'Scheduled and worked hours sit side by side for the month. Any day opens to a timeline of clock-ins, clock-outs and location checks, so a dispute starts from the same facts.',
            'تظهر الساعات المجدولة والفعلية جنبًا إلى جنب طوال الشهر. ويفتح أي يوم على خط زمني للحضور والانصراف والموقع، ليبدأ أي خلاف من الحقائق نفسها.',
          ),
        ],
        media: {
          kind: 'store',
          shots: [
            store(3, b('Monthly attendance chart', 'رسم الحضور الشهري')),
            store(4, b('Shift timeline with location checks', 'الخط الزمني للوردية مع التحقق من الموقع')),
            store(6, b('Shift details and related requests', 'تفاصيل الوردية والطلبات المرتبطة')),
          ],
        },
      },
      {
        heading: b('Approvals sorted by who has waited longest', 'موافقات مرتبة حسب الأطول انتظارًا'),
        body: [
          b(
            'Managers see how long each request has waited and what it affects before they decide. Employees see their leave balance and how it will grow.',
            'يرى المدير مدة انتظار كل طلب وتأثيره قبل أن يقرر. ويرى الموظف رصيد إجازاته وكيف سيزيد.',
          ),
        ],
        media: {
          kind: 'store',
          shots: [
            store(7, b('Requests ordered by waiting time', 'الطلبات مرتبة حسب مدة الانتظار')),
            store(5, b('Leave balance forecast', 'توقع رصيد الإجازات')),
            store(2, b('Private workload check-in', 'تقييم خاص لضغط العمل')),
            store(8, b('High Five recognition feed', 'رسائل التقدير بين الزملاء')),
          ],
        },
      },
      {
        heading: b('One system, checked in four states', 'نظام واحد، يُراجع في أربع حالات'),
        body: [
          b(
            'The design system holds 164 components, 1,173 icon paths and 28 illustrations. Each component is checked in light and dark, in Arabic and English.',
            'يضم نظام التصميم 164 مكوّنًا و1,173 أيقونة و28 رسمًا توضيحيًا. ويُراجع كل مكوّن في الوضعين الفاتح والداكن، بالعربية والإنجليزية.',
          ),
          b(
            'It also covers details Saudi payroll needs, such as the riyal symbol and aligned numerals.',
            'ويشمل تفاصيل تحتاجها الرواتب في السعودية، مثل رمز الريال ومحاذاة الأرقام.',
          ),
        ],
      },
    ],
  },
  {
    slug: 'employee-sentiments',
    audience: 'b2b',
    status: b('Bench HR feature', 'ميزة في Bench HR'),
    title: b('Employee Sentiments', 'معنويات الموظفين'),
    line: b(
      'A dashboard that shows managers who needs attention, and a daily check-in for employees.',
      'لوحة توضّح للمدير من يحتاج إلى الاهتمام، وتقييم يومي سريع للموظف.',
    ),
    intro: b(
      'Morale data often sits in a spreadsheet nobody opens. This feature turns daily check-ins into something a busy manager can read in seconds.',
      'كثيرًا ما تبقى بيانات المعنويات في ملف لا يفتحه أحد. تحوّل هذه الميزة التقييمات اليومية إلى شيء يقرؤه المدير المشغول في ثوانٍ.',
    ),
    role: DESIGNER,
    platform: b('Web and mobile', 'ويب وموبايل'),
    timeline: b('1 week, 2026', 'أسبوع، 2026'),
    tools: 'Figma, ChatGPT',
    slab: '#dcd9f7',
    lead: {
      kind: 'window',
      shot: shot('employee-sentiments/summary', 1186, 966, b('Arabic performance dashboard with alerts, team morale and goals', 'لوحة الأداء بالتنبيهات ومعنويات الفريق والأهداف')),
    },
    sections: [
      {
        heading: b('Start with the people who need help', 'البداية بمن يحتاج إلى المساعدة'),
        body: [
          b(
            'Two alerts sit above every chart: employees with low morale, and employees who missed their weekly update. Each has its action beside it.',
            'يظهر تنبيهان فوق كل الرسوم: موظفون معنوياتهم منخفضة، وموظفون لم يرسلوا تحديثهم الأسبوعي. وبجانب كل تنبيه الإجراء المناسب.',
          ),
        ],
      },
      {
        heading: b('A month of moods, person by person', 'شهر كامل من المشاعر، لكل موظف'),
        body: [
          b(
            'One row per employee and one face per day. A single bad day fades into the row. A bad fortnight stands out.',
            'صف لكل موظف ووجه لكل يوم. يذوب اليوم السيئ الواحد في الصف، أما الأسبوعان السيئان فيظهران بوضوح.',
          ),
        ],
        media: {
          kind: 'window',
          shot: shot('employee-sentiments/matrix', 1186, 920, b('Grid of 31 daily mood faces for each team member', 'شبكة من 31 وجهًا يوميًا لكل فرد في الفريق')),
        },
      },
      {
        heading: b('Employees get something back', 'والموظف يستفيد أيضًا'),
        body: [
          b(
            'On mobile, the same check-ins become a personal calendar and a year view, with a streak that encourages people to keep going.',
            'على الموبايل تتحول التقييمات نفسها إلى تقويم شخصي وعرض للسنة كلها، مع سلسلة أيام تشجع على الاستمرار.',
          ),
        ],
        media: {
          kind: 'phones',
          shots: [
            shot('employee-sentiments/monthly', 362, 860, b('Monthly mood calendar', 'تقويم المشاعر الشهري'), b('Month', 'الشهر')),
            shot('employee-sentiments/year', 362, 1172, b('Year of moods shown as coloured dots', 'سنة من المشاعر كنقاط ملونة'), b('Year in pixels', 'السنة في نقاط')),
          ],
        },
      },
    ],
    behance: 'https://www.behance.net/gallery/251887205/Employee-Sentiments-HR-Dashboard-Mobile',
  },
  {
    slug: 'recognition-cards',
    audience: 'b2b',
    status: b('Bench HR feature', 'ميزة في Bench HR'),
    title: b('Employee recognition cards', 'بطاقات تقدير الموظفين'),
    line: b(
      'Digital cards that mark an achievement with more than a notification, in Arabic and English.',
      'بطاقات رقمية تحتفي بالإنجاز بأكثر من إشعار عابر، بالعربية والإنجليزية.',
    ),
    intro: b(
      'Recognition in HR software is usually a notification that disappears. These cards give each badge a form worth keeping, unlocked when an employee earns it.',
      'التقدير في برامج الموارد البشرية غالبًا إشعار يختفي. تعطي هذه البطاقات كل شارة شكلًا يستحق الاحتفاظ به، وتُفتح عندما يحصل الموظف عليها.',
    ),
    role: DESIGNER,
    platform: b('Digital card set', 'مجموعة بطاقات رقمية'),
    timeline: b('2 weeks, 2026', 'أسبوعان، 2026'),
    tools: 'Figma, ChatGPT',
    slab: '#cfe3f1',
    lead: {
      kind: 'cards',
      shots: [
        shot('recognition-cards/filled-en', 402, 574, b('Memory Keeper card in English', 'بطاقة Memory Keeper بالإنجليزية')),
        shot('recognition-cards/filled-ar', 402, 574, b('The Thinker card in Arabic', 'بطاقة المفكر بالعربية')),
      ],
    },
    sections: [
      {
        heading: b('A certificate, sized for a phone', 'شهادة بحجم الموبايل'),
        body: [
          b(
            'Each card carries the badge, the reason, the person’s name, the company and a signature. Bronze, silver and gold share the layout and differ in metal and seal.',
            'تحمل كل بطاقة الشارة والسبب واسم الموظف والشركة والتوقيع. تتشارك المستويات البرونزي والفضي والذهبي التخطيط نفسه وتختلف في المعدن والختم.',
          ),
          b(
            'Arabic and English versions were drawn as a pair, each with lettering that suits its script.',
            'رُسمت النسختان العربية والإنجليزية معًا، ولكل منهما خط يناسب لغتها.',
          ),
        ],
      },
      {
        heading: b('A second edition with its own characters', 'إصدار ثانٍ بشخصيات خاصة'),
        body: [
          b(
            'For rare milestones I explored full illustrated cards. Each names a way of working, from The Thinker to The Shark.',
            'للإنجازات النادرة جرّبت بطاقات مصوّرة بالكامل. تسمّي كل بطاقة أسلوبًا في العمل، من The Thinker إلى The Shark.',
          ),
        ],
        media: {
          kind: 'cards',
          shots: [
            shot('recognition-cards/thinker', 324, 448, b('The Thinker card', 'بطاقة The Thinker')),
            shot('recognition-cards/shark', 324, 448, b('The Shark card', 'بطاقة The Shark')),
            shot('recognition-cards/keeper', 324, 448, b('Memory Keeper card', 'بطاقة Memory Keeper')),
            shot('recognition-cards/reader', 324, 448, b('The Reader card', 'بطاقة The Reader')),
          ],
        },
      },
    ],
    behance: 'https://www.behance.net/gallery/251866715/Employee-Recognition-Cards-Bench-HR-UIUX-Case-Study',
  },
  {
    slug: 'fitzone',
    audience: 'b2c',
    status: PERSONAL,
    title: b('FitZone', 'FitZone'),
    line: b(
      'Is the gym packed right now? An Arabic gym app that tells you before you leave home.',
      'هل الجيم مزدحم الآن؟ تطبيق عربي يخبرك قبل أن تخرج من البيت.',
    ),
    intro: b(
      'You pack your bag, cross town, and every bench is taken. FitZone shows how busy each slot is, books it in three steps, and gives you a reason to come back tomorrow.',
      'تجهّز حقيبتك وتعبر المدينة، ثم تجد كل الأجهزة مشغولة. يوضّح FitZone مدى ازدحام كل موعد، ويحجزه لك في ثلاث خطوات، ويعطيك سببًا للعودة غدًا.',
    ),
    role: b('UI/UX designer, research to final UI', 'مصمم UI/UX، من البحث إلى الواجهة'),
    platform: b('Mobile app, Arabic, dark', 'تطبيق موبايل، عربي، داكن'),
    timeline: b('3 weeks, 2026', '3 أسابيع، 2026'),
    tools: 'Figma',
    slab: '#211a45',
    onDark: true,
    lead: {
      kind: 'phones',
      shots: [
        shot('fitzone/booking', 302, 628, b('Choosing a time slot with crowd levels', 'اختيار الموعد مع مستوى الازدحام')),
        shot('fitzone/home', 312, 730, b('FitZone home with XP, today’s workout and leaderboard', 'الشاشة الرئيسية بنقاط XP وتمرين اليوم والمتصدرين')),
        shot('fitzone/stats', 302, 628, b('Level and weekly activity', 'المستوى والنشاط الأسبوعي')),
      ],
    },
    sections: [
      {
        heading: b('I asked 140 gym-goers what gets in the way', 'سألت 140 متدربًا عمّا يعطّلهم'),
        body: [
          b(
            'Two needs stood out: booking without fuss, and a reason to keep going. ClassPass, Mindbody and Wellhub all handle booking, but none of the three showed live crowd levels.',
            'برز احتياجان: حجز بلا تعقيد، وسبب للاستمرار. توفّر ClassPass وMindbody وWellhub الحجز، لكن لم يعرض أي منها مستوى الازدحام لحظيًا.',
          ),
        ],
        media: {
          kind: 'survey',
          note: b('Survey of 140 gym-goers, 2026', 'استبيان شمل 140 متدربًا، 2026'),
          items: [
            { value: 80, label: b('are more engaged when there are rewards and challenges', 'يتفاعلون أكثر مع المكافآت والتحديات') },
            { value: 75, label: b('want a quick and simple booking process', 'يريدون حجزًا سريعًا وبسيطًا') },
            { value: 70, label: b('say tracking progress keeps them consistent', 'يساعدهم تتبع التقدم على الاستمرار') },
            { value: 60, label: b('check the app before going, to plan their session', 'يفتحون التطبيق قبل الذهاب لتخطيط تمرينهم') },
          ],
        },
      },
      {
        heading: b('Pick a quiet hour, tap, done', 'اختر ساعة هادئة، اضغط، وانتهى'),
        body: [
          b(
            'Every slot carries a coloured dot for how full it is. Choose a time, a trainer and how to pay, and the session is yours.',
            'على كل موعد نقطة ملونة توضّح مدى امتلائه. اختر الوقت والمدرب وطريقة الدفع، والجلسة لك.',
          ),
        ],
        media: {
          kind: 'phones',
          shots: [
            shot('fitzone/booking', 302, 628, b('Time slots with crowd dots', 'المواعيد مع نقاط الازدحام'), b('Pick a time', 'اختر الوقت')),
            shot('fitzone/confirm', 302, 628, b('Trainer, session type and payment', 'المدرب ونوع الحصة والدفع'), b('Pick a trainer and pay', 'اختر المدرب وادفع')),
            shot('fitzone/chat', 302, 628, b('Chat with a coach', 'محادثة مع المدربة'), b('Ask your coach', 'اسأل مدربك')),
          ],
        },
      },
      {
        heading: b('Everyone starts the month at zero', 'الجميع يبدأ الشهر من الصفر'),
        body: [
          b(
            'Workouts earn XP, and the leaderboard resets every month so newcomers have a real chance. Points buy useful things, like a free session or money off a membership.',
            'كل تمرين يكسبك نقاط XP، وتبدأ لوحة المتصدرين من جديد كل شهر ليحظى الجدد بفرصة حقيقية. والنقاط تشتري أشياء مفيدة، مثل جلسة مجانية أو خصم على الاشتراك.',
          ),
        ],
        media: {
          kind: 'phones',
          shots: [
            shot('fitzone/stats', 302, 628, b('Level ring and weekly chart', 'حلقة المستوى والرسم الأسبوعي'), b('See your week', 'تابع أسبوعك')),
            shot('fitzone/rewards', 302, 628, b('Rewards store', 'متجر المكافآت'), b('Spend your points', 'استبدل نقاطك')),
          ],
        },
      },
      {
        heading: b('Worked out in grey before purple', 'بالرمادي أولًا، ثم البنفسجي'),
        body: [
          b(
            'I mapped the flow and settled the structure in wireframes first. The colour, the glow and the trophies came last.',
            'رسمت المسار ورتبت البنية في الـ Wireframes أولًا. أما الألوان والإضاءة والكؤوس فجاءت في النهاية.',
          ),
        ],
        media: {
          kind: 'plain',
          shot: shot('fitzone/wireframes', 1190, 680, b('Wireframes for home, booking and payment', 'Wireframes للرئيسية والحجز والدفع')),
        },
      },
    ],
    behance: 'https://www.behance.net/gallery/243544851/FitZone-Track-Train-Stay-Motivated',
  },
  {
    slug: 'rafiqi',
    audience: 'b2c',
    status: PERSONAL,
    title: b('Rafiqi', 'رفيقي'),
    line: b(
      'A calm daily companion for prayer, Quran and dhikr, with a lantern who teaches the kids.',
      'رفيق يومي هادئ للصلاة والقرآن والذكر، وفانوس صغير يعلّم الأطفال.',
    ),
    intro: b(
      'Rafiqi means “my companion”. It brings prayer times, Quran reading, dhikr and charity into one Arabic app, made for grandparents and seven-year-olds alike.',
      'يجمع رفيقي مواقيت الصلاة وقراءة القرآن والأذكار والصدقة في تطبيق عربي واحد، صُمم للجد والطفل معًا.',
    ),
    role: b('UI/UX designer, research to final UI', 'مصمم UI/UX، من البحث إلى الواجهة'),
    platform: b('Mobile app, Arabic', 'تطبيق موبايل، عربي'),
    timeline: b('4 weeks, 2026', '4 أسابيع، 2026'),
    tools: 'Figma',
    slab: '#f3d9b8',
    lead: {
      kind: 'phones',
      shots: [
        shot('rafiqi/wird', 520, 1126, b('Daily Quran reading', 'الورد اليومي من القرآن')),
        shot('rafiqi/home', 520, 1126, b('Rafiqi home with the next prayer and daily reading', 'الشاشة الرئيسية بالصلاة القادمة وورد اليوم')),
        shot('rafiqi/kids', 520, 1126, b('Kids world with the lantern character', 'عالم الأطفال مع شخصية الفانوس')),
      ],
    },
    sections: [
      {
        heading: b('One quiet place instead of five apps', 'مكان هادئ واحد بدل خمسة تطبيقات'),
        body: [
          b(
            'Prayer times in one app, Quran in another, a dhikr counter somewhere else. Rafiqi opens with what matters now: the next prayer, today’s reading, and one small question to learn from.',
            'المواقيت في تطبيق، والقرآن في آخر، وعدّاد الأذكار في مكان ثالث. يبدأ رفيقي بما يهم الآن: الصلاة القادمة، وورد اليوم، وسؤال صغير تتعلم منه.',
          ),
        ],
      },
      {
        heading: b('Made for long, comfortable reading', 'لقراءة طويلة ومريحة'),
        body: [
          b(
            'Warm paper tones, generous line spacing and very little on the page. The day’s reading is split into short pages, with one button to say you’re done.',
            'ألوان دافئة كالورق، ومسافات مريحة بين السطور، وأقل قدر من العناصر. وورد اليوم مقسّم إلى صفحات قصيرة، وزر واحد عندما تنتهي.',
          ),
        ],
        media: {
          kind: 'phones',
          shots: [
            shot('rafiqi/wird', 520, 1126, b('Daily reading page', 'صفحة الورد اليومي'), b('Today’s reading', 'ورد اليوم')),
            shot('rafiqi/surahs', 520, 1126, b('List of surahs', 'فهرس السور'), b('All surahs', 'فهرس السور')),
            shot('rafiqi/tasbih', 520, 1126, b('Dhikr counters', 'عدّادات الأذكار'), b('Dhikr counters', 'عدّاد الأذكار')),
          ],
        },
      },
      {
        heading: b('The kids get their own world, and a lantern', 'للأطفال عالمهم، وفانوسهم'),
        body: [
          b(
            'Children learn wudu by putting the steps in order, hear stories of the prophets, and grow a garden of good deeds. A cheerful Ramadan lantern keeps them company.',
            'يتعلم الأطفال الوضوء بترتيب خطواته، ويسمعون قصص الأنبياء، ويزرعون حديقة من أعمال الخير. ويرافقهم فانوس رمضان المرح.',
          ),
        ],
        media: {
          kind: 'phones',
          shots: [
            shot('rafiqi/kids', 520, 1126, b('Kids world home', 'الصفحة الرئيسية لعالم الأطفال'), b('Kids world', 'عالم الأطفال')),
            shot('rafiqi/wudu', 520, 1126, b('Put the wudu steps in order', 'ترتيب خطوات الوضوء'), b('Learn wudu by playing', 'تعلّم الوضوء باللعب')),
          ],
        },
      },
    ],
    behance: 'https://www.behance.net/gallery/243777853/Rafiqi-App-A-Modern-Gamified-Islamic-Experience',
  },
  {
    slug: 'evo',
    audience: 'b2c',
    status: b('Design task', 'مهمة تصميم'),
    title: b('EVO', 'EVO'),
    line: b(
      'Which car, how much, how long? A ride-hailing flow for Riyadh that answers in three screens.',
      'أي سيارة؟ بكم؟ ومتى تصل؟ رحلة حجز في الرياض تجيب في ثلاث شاشات.',
    ),
    intro: b(
      'You’re standing outside with your bags and 12% battery. EVO is a design task for a Saudi ride-hailing service that gets you from “where to?” to “your captain is on the way” in three screens.',
      'تقف في الشارع مع حقائبك وبطاريتك 12%. EVO مهمة تصميم لخدمة توصيل سعودية، تنقلك من «إلى أين؟» إلى «الكابتن في الطريق» في ثلاث شاشات.',
    ),
    role: DESIGNER,
    platform: b('Mobile app, Arabic', 'تطبيق موبايل، عربي'),
    timeline: b('1 week, December 2026', 'أسبوع، ديسمبر 2026'),
    tools: 'Figma',
    slab: '#bfd3fb',
    lead: {
      kind: 'phones',
      shots: [
        shot('evo/screen-1', 720, 1558, b('Choosing pickup and destination', 'اختيار نقطة الانطلاق والوجهة')),
        shot('evo/screen-2', 720, 1558, b('Four ride types with fixed prices', 'أربع فئات بأسعار ثابتة')),
        shot('evo/screen-3', 720, 1558, b('Captain on the way, three minutes left', 'الكابتن في الطريق، باقي ثلاث دقائق')),
      ],
    },
    sections: [
      {
        heading: b('One question per screen', 'سؤال واحد في كل شاشة'),
        body: [
          b(
            'Where to, which ride, where’s my captain. The sheet at the bottom asks the question, and the map stays quiet behind it.',
            'إلى أين، وأي سيارة، وأين الكابتن. اللوحة السفلية تطرح السؤال، والخريطة هادئة خلفها.',
          ),
        ],
        media: {
          kind: 'phones',
          shots: [
            shot('evo/screen-1', 720, 1558, b('Destination screen', 'شاشة الوجهة'), b('Where to?', 'إلى أين؟')),
            shot('evo/screen-2', 720, 1558, b('Ride choice screen', 'شاشة اختيار الرحلة'), b('Which ride?', 'أي سيارة؟')),
            shot('evo/screen-3', 720, 1558, b('Captain tracking screen', 'شاشة تتبع الكابتن'), b('Where’s my captain?', 'أين الكابتن؟')),
          ],
        },
      },
      {
        heading: b('Know the car before you read its name', 'تعرف السيارة قبل أن تقرأ اسمها'),
        body: [
          b(
            'I drew a different car for each of the four classes. The price is fixed before you confirm, with tax and fees included.',
            'رسمت سيارة مختلفة لكل فئة من الفئات الأربع. والسعر ثابت قبل التأكيد، ويشمل الضريبة والرسوم.',
          ),
          b(
            'Once the captain is on the way, the plate number and a four-digit code help you get into the right car.',
            'وعندما يتحرك الكابتن، يساعدك رقم اللوحة ورمز من أربعة أرقام على ركوب السيارة الصحيحة.',
          ),
        ],
        media: {
          kind: 'rides',
          items: [
            { src: 'work/evo/car-1.svg', name: b('Economy', 'توفير'), price: 85 },
            { src: 'work/evo/car-2.svg', name: b('Normal', 'عادي'), price: 110 },
            { src: 'work/evo/car-3.svg', name: b('Family', 'عائلية'), price: 140 },
            { src: 'work/evo/car-4.svg', name: b('Premium', 'مميز'), price: 175 },
          ],
        },
      },
    ],
  },
];
