export type Locale = "en" | "ar";

export type ProjectCategory = "systems" | "identity" | "campaign" | "arabic";

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface ProjectSlide {
  src: string;
  caption: LocalizedText;
}

export interface PortfolioProject {
  id: string;
  slug: string;
  category: ProjectCategory;
  featured: boolean;
  year: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  clientRegion: LocalizedText;
  summary: LocalizedText;
  challenge: LocalizedText;
  deliverables: {
    en: string[];
    ar: string[];
  };
  palette: { hex: string; name: string }[];
  coverImage: string;
  gallery: ProjectSlide[];
  liveUrl?: string;
  entryTag?: LocalizedText;
}

export interface EngineeringSystem {
  id: string;
  projectId: string;
  codename: string;
  image: string;
  title: LocalizedText;
  role: LocalizedText;
  summary: LocalizedText;
  highlights: {
    en: string[];
    ar: string[];
  };
  stack: string[];
  status: LocalizedText;
  liveUrl?: string;
}

export interface ServicePackage {
  id: string;
  title: LocalizedText;
  priceRange: string;
  turnaround: LocalizedText;
  description: LocalizedText;
  deliverables: {
    en: string[];
    ar: string[];
  };
  featured?: boolean;
}

export const PROFILE_URLS = {
  freelancer: "https://www.freelancer.com/u/moehussieny",
} as const;

export const SITE_COPY = {
  brandMonogram: "MO",
  pageTitle: {
    en: "M. Osama | Tech Entrepreneur & AI Systems Architect",
    ar: "م. أسامة | رائد أعمال تقني ومهندس أنظمة وتطبيقات ذكاء اصطناعي",
  },
  fullName: {
    en: "M. Osama",
    ar: "م. أسامة",
  },
  handle: "@moehussieny",
  nav: {
    work: { en: "Brand Work", ar: "الهويات والأعمال" },
    engineering: { en: "Systems & AI", ar: "الأنظمة والتطبيقات" },
    services: { en: "Services", ar: "الخدمات" },
    about: { en: "About", ar: "نبذة عني" },
    contact: { en: "Brief Builder", ar: "اطلب مشروعك" },
    hireCta: { en: "Hire on Freelancer", ar: "وظفني عبر Freelancer" },
  },
  hero: {
    badge: {
      en: "Tech Entrepreneur • AI Systems Architect • Brand Builder",
      ar: "رائد أعمال تقني • مهندس أنظمة وتطبيقات AI • بناء الهويات التجارية",
    },
    headlinePrefix: {
      en: "From",
      ar: "من بناء",
    },
    headlineSerif: {
      en: "Brand Vision",
      ar: "الهوية التجارية..",
    },
    headlineSuffix: {
      en: "to Production AI Systems.",
      ar: "إلى هندسة الأنظمة والتطبيقات الذكية.",
    },
    subheadline: {
      en: "M. Osama — Tech Entrepreneur & AI Systems Architect designing full-stack platforms, intelligent operational software (Next.js & Gemini AI), and authoritative brand identities backed by 18+ years of Cairo Airport operations leadership.",
      ar: "م. أسامة — رائد أعمال تقني ومهندس أنظمة وتطبيقات ذكاء اصطناعي؛ أبني المنصات والأنظمة التشغيلية الحديثة (Next.js وGemini AI) وأصمم الهويات التجارية القيادية بخبرة تتجاوز 18 عاماً في عمليات مطار القاهرة الدولي.",
    },
    primaryCta: {
      en: "Explore Systems & Work",
      ar: "استعرض الأنظمة والأعمال",
    },
    secondaryCta: {
      en: "Start a Project Brief",
      ar: "ابدأ تفاصيل مشروعك",
    },
    bentoTitle: {
      en: "Featured Showcase",
      ar: "مختارات مميزة",
    },
    bentoHint: {
      en: "Click any card to inspect the full case study",
      ar: "اضغط على أي عمل لاستعراض التفاصيل والشرائح",
    },
  },
  stats: [
    {
      value: "18+",
      label: { en: "Years Operations Leadership", ar: "سنة قيادة عمليات الطيران" },
    },
    {
      value: "8",
      label: { en: "Curated Brand Systems", ar: "هوية وحملة بصرية موثقة" },
    },
    {
      value: "4",
      label: { en: "Production Systems & Apps", ar: "منصات وأنظمة برمجية عاملة" },
    },
    {
      value: "24–48h",
      label: { en: "Rapid Creative Turnaround", ar: "تسليم إبداعي سريع" },
    },
  ],
  workSection: {
    kicker: { en: "CURATED PORTFOLIO", ar: "معرض الأعمال المختارة" },
    title: {
      en: "Brand Identities, Arabic Typography & Campaign Direction",
      ar: "تصميم الشعارات، الهويات العربية، وحملات البوسترات التجارية",
    },
    subtitle: {
      en: "Every system is built for sharp real-world legibility—across embossed stationery, beverage cans, dark luxury surfaces, and high-converting digital screens.",
      ar: "كل هوية بصرية تُصمم بدقة لتظهر بأعلى جودة في الواقع: على الكروت والطباعة الفاخرة، منتجات المشروبات، الشاشات الداكنة، ومنصات التواصل.",
    },
    filters: {
      all: { en: "All Work", ar: "كل الأعمال" },
      systems: { en: "AI & Software Systems", ar: "الأنظمة والتطبيقات" },
      identity: { en: "Brand & Logo Identity", ar: "الشعارات والهويات" },
      campaign: { en: "Campaign & Posters", ar: "البوسترات والحملات" },
      arabic: { en: "Arabic Branding", ar: "الهويات العربية" },
    },
    slidesLabel: { en: "slides", ar: "شرائح" },
    inspectLabel: { en: "Inspect Case Study", ar: "عرض التفاصيل" },
  },
  modal: {
    close: { en: "Close", ar: "إغلاق" },
    prev: { en: "Previous slide", ar: "الشريحة السابقة" },
    next: { en: "Next slide", ar: "الشريحة التالية" },
    challengeTitle: { en: "Creative Direction", ar: "الرؤية والتحدي" },
    deliverablesTitle: { en: "Deliverables", ar: "المخرجات" },
    paletteTitle: { en: "Color Architecture", ar: "لوحة الألوان" },
    viewLive: { en: "View Live Entry on Freelancer", ar: "معاينة المشاركة المباشرة" },
    requestSimilar: { en: "Request Similar Project", ar: "اطلب مشروعاً مشابهاً" },
  },
  engineeringSection: {
    kicker: { en: "FULL-STACK & AI ARCHITECTURE", ar: "الهندسة البرمجية والذكاء الاصطناعي" },
    title: {
      en: "Production AI Systems & Operations Platforms",
      ar: "منظومات ذكاء اصطناعي متكاملة ولوحات إدارة عمليات",
    },
    subtitle: {
      en: "Beyond visual craft, I architect and ship end-to-end TypeScript, Next.js, and Python automation products powered by Google Gemini API and structured operational data.",
      ar: "إلى جانب التصميم الإبداعي، أقوم ببناء أنظمة برمجية متكاملة بـ Next.js وTypeScript وPython مدعومة بـ Google Gemini API لأتمتة العمل وإدارة العمليات.",
    },
  },
  servicesSection: {
    kicker: { en: "STUDIO CAPABILITIES", ar: "الخدمات الاحترافية" },
    title: {
      en: "Three Focused Tracks—From Brand Mark to Production Code",
      ar: "ثلاثة مسارات متخصصة — من الهوية البصرية وحتى البرمجة الكاملة",
    },
    subtitle: {
      en: "Clear deliverables, rapid iteration, and executive communication tailored for founders, consumer brands, and digital teams.",
      ar: "مخرجات محددة، سرعة في التنفيذ، وتواصل احترافي يناسب رواد الأعمال والعلامات التجارية والشركات.",
    },
    inquireBtn: { en: "Build Brief for This Track", ar: "جهّز طلب لهذه الباقة" },
  },
  aboutSection: {
    kicker: { en: "EXECUTIVE FOUNDATION", ar: "الخلفية المهنية والقيادية" },
    title: {
      en: "Where 18+ Years of Aviation Discipline Meets Modern Creative Tech",
      ar: "حين يلتقي انضباط عمليات الطيران (18+ سنة) مع التصميم والذكاء الاصطناعي",
    },
    body1: {
      en: "Holding a B.Sc. in Computer Science (Modern Academy – Maadi) and over 18 years of frontline Passenger & Flight Operations Leadership with EgyptAir at Cairo International Airport, I bring calm precision, IATA-grade deadline reliability, and structured problem-solving to every brand and software project.",
      ar: "أحمل بكالوريوس علوم الحاسب (مودرن أكاديمي بالمعادي) وخبرة قيادية تتجاوز 18 عاماً في إدارة عمليات الركاب والرحلات بمصر للطيران في مطار القاهرة الدولي؛ ما يمنح كل مشروع تصميم أو برمجة التزاماً صارماً بالمواعيد ودقة تنفيذية لا تقبل العشوائية.",
    },
    body2: {
      en: "That operational mindset powers both my engineering architecture—shipping full-stack Next.js, React, Supabase, Python, and Google Gemini AI systems—and my creative direction for executive brand identities, print campaigns, and high-retention commercial launch media.",
      ar: "هذه العقلية القيادية تنعكس مباشرة على بناء الأنظمة والتطبيقات الحديثة بـ Next.js وReact وSupabase وPython وGoogle Gemini AI، كما تضمن دقة وجودة الهويات التجارية وحملات الإطلاق التسويقية.",
    },
    highlights: [
      {
        title: { en: "B.Sc. Computer Science", ar: "بكالوريوس علوم حاسب" },
        detail: { en: "Modern Academy — Engineering & Software Foundations", ar: "مودرن أكاديمي — أسس هندسة البرمجيات" },
      },
      {
        title: { en: "18+ Yrs Cairo Airport Ops", ar: "18+ سنة مطار القاهرة الدولي" },
        detail: { en: "EgyptAir Flight & Passenger Operations Discipline", ar: "مصر للطيران — إدارة العمليات والأزمات بدقة" },
      },
      {
        title: { en: "End-to-End Venture Builder", ar: "بناء المنظومات والمشاريع" },
        detail: { en: "AI Systems + Brand Architecture + Launch Media", ar: "أنظمة ذكاء اصطناعي + هويات تجارية + حملات إطلاق" },
      },
    ],
  },
  contactSection: {
    kicker: { en: "START A COLLABORATION", ar: "ابدأ التعاون الآن" },
    title: {
      en: "Interactive Project Brief Builder",
      ar: "منشئ تفاصيل المشروع السريع",
    },
    subtitle: {
      en: "Configure your project scope below to generate a ready-to-send brief for Freelancer.com (@moehussieny) with zero friction.",
      ar: "اختر نوع الخدمة والميزانية وأضف تفاصيل مشروعك لتوليد ملخص احترافي جاهز للنسخ والإرسال مباشرة عبر حسابي على Freelancer.",
    },
    serviceLabel: { en: "Select Service Track", ar: "اختر مسار الخدمة" },
    budgetLabel: { en: "Target Budget Range", ar: "نطاق الميزانية المقترح" },
    brandLabel: { en: "Brand / Project Name", ar: "اسم البراند أو المشروع" },
    brandPlaceholder: { en: "e.g. Aura Coffee Roasters", ar: "مثال: علامة قهوة مختصة أو تطبيق AI" },
    notesLabel: { en: "Goals, Style or Timeline Notes", ar: "الأهداف، الأسلوب المطلوب، أو الموعد" },
    notesPlaceholder: {
      en: "Share your target audience, preferred colors, or deliverables...",
      ar: "اكتب نبذة سريعة عن الجمهور المستهدف، الألوان المفضلة، أو المخرجات المطلوبة...",
    },
    previewLabel: { en: "Generated Project Brief", ar: "ملخص الطلب الجاهز للإرسال" },
    copyBtn: { en: "Copy Brief Text", ar: "نسخ نص الطلب" },
    copiedBtn: { en: "Copied to Clipboard", ar: "تم النسخ بنجاح" },
    openFreelancerBtn: { en: "Hire @moehussieny on Freelancer", ar: "اطلب المشروع عبر Freelancer" },
  },
  footer: {
    rights: {
      en: "M. Osama — Crafted in Next.js 16.",
      ar: "م. أسامة — صُمم وبُني بواسطة Next.js 16.",
    },
    note: {
      en: "Tech Entrepreneur • AI Systems Architecture • Executive Brand Identity",
      ar: "رائد أعمال تقني • هندسة الأنظمة والذكاء الاصطناعي • الهويات التجارية",
    },
  },
} as const;

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "vexora-hq-sys",
    slug: "vexora-hq",
    category: "systems",
    featured: true,
    year: "2026",
    title: {
      en: "Vexora HQ — Multi-Agent AI Command Center",
      ar: "Vexora HQ — مركز القيادة متعدد الوكلاء بالذكاء الاصطناعي",
    },
    subtitle: {
      en: "Next.js 16 • Google Gemini API • Supabase pgvector • Telegram Voice Gate",
      ar: "Next.js 16 • Google Gemini API • Supabase pgvector • بوابة صوتية Telegram",
    },
    clientRegion: {
      en: "Production AI System • Cloud Platform",
      ar: "منظومة ذكاء اصطناعي عاملة • سحابة Vercel",
    },
    summary: {
      en: "Executive AI operations hub orchestrating 4 autonomous specialist agents (Sara, Adam, Laila & Ziad) over a 768-dimensional HNSW pgvector semantic RAG database, synced with a 24/7 Telegram Arabic voice-to-action webhook.",
      ar: "مركز قيادة تنفيذي ينسق عمل 4 وكلاء ذكاء اصطناعي متخصصين عبر قاعدة معرفة دلالية Supabase pgvector (768 بُعداً)، مرتبط لحظياً ببوت تلجرام صوتي وتفاعلي على مدار الساعة.",
    },
    challenge: {
      en: "Bridge mobile Arabic voice directives directly into multi-step engineering, financial, and creative execution with instant human Approve/Reject decision gates and automated C-level PDF generation.",
      ar: "تحويل التوجيهات الصوتية العربية من الهاتف مباشرة إلى خطط تنفيذ هندسية ومالية وإبداعية متسلسلة مع بوابة اعتماد فورية وتوليد تقارير PDF تنفيذية آلياً.",
    },
    deliverables: {
      en: [
        "Sequential 4-Agent Gemini AI Pipeline (@orchestrator -> @tech_lead -> @creative_dir)",
        "Supabase pgvector 768-dim HNSW Semantic RAG & Auto-Learning Memory",
        "24/7 Telegram Webhook Audio-to-Action & Approve/Reject Inline Gate",
        "Automated C-Level Executive PDF Synthesis (pdf-lib)",
      ],
      ar: [
        "تنسيق متسلسل لأربعة وكلاء ذكاء اصطناعي عبر Google Gemini API",
        "ذاكرة دلالية Supabase pgvector مع تعلّم مستمر لتعديلات المدير التنفيذي",
        "بوابة تلجرام صوتية ونصية حية مع أزرار اعتماد ورفض فورية",
        "محرك توليد تقارير ومستندات PDF احترافية تلقائياً",
      ],
    },
    palette: [
      { hex: "#0A0B0F", name: "Obsidian Cockpit" },
      { hex: "#D4AF6A", name: "Executive Gold" },
      { hex: "#10B981", name: "Telemetry Emerald" },
    ],
    coverImage: "/projects/system-01-vexora-hq.jpg",
    gallery: [
      {
        src: "/projects/system-01-vexora-hq.jpg",
        caption: {
          en: "Vexora HQ — Multi-Agent Orchestration, Vector RAG & Mobile Telegram Voice Architecture",
          ar: "Vexora HQ — المعمارية الكاملة لتنسيق الوكلاء والبحث الدلالي وبوابة Telegram",
        },
      },
    ],
    entryTag: { en: "Production AI", ar: "نظام AI حي" },
  },
  {
    id: "joyn-platform-sys",
    slug: "joyn-platform",
    category: "systems",
    featured: true,
    year: "2026",
    title: {
      en: "Joyn (Thrillix) — Full-Stack Marketplace & CRM Pro v4",
      ar: "Joyn (Thrillix) — منصة حجز الأنشطة المتكاملة ونظام CRM Pro v4",
    },
    subtitle: {
      en: "Next.js 16 • Supabase (25 SQL Migrations & RLS) • Stripe • next-intl AR/EN",
      ar: "Next.js 16 • Supabase (25 SQL & RLS) • بوابة دفع Stripe • عربي/إنجليزي",
    },
    clientRegion: {
      en: "Bilingual SaaS & Marketplace • Egypt / MENA",
      ar: "منصة حجوزات ثنائية اللغة • مصر والخليج",
    },
    summary: {
      en: "End-to-end bilingual sports academy & activity booking platform featuring Customer atomic wallet checkout, Partner QR ticket verification & schedule blockouts, Admin financial settlements, and integrated CRM Pro v4.",
      ar: "منصة حجوزات شاملة للأكاديميات والأنشطة الرياضية باللغتين العربية والإنجليزية؛ تضم محفظة إلكترونية للعملاء، لوحة شركاء بماسح QR للتذاكر، ولوحة إدارة تسويات مالية مع CRM Pro v4.",
    },
    challenge: {
      en: "Architect multi-role database security (Customer / Partner / Admin) across 25 PostgreSQL migrations with hardened Row-Level Security, atomic wallet RPCs, Stripe checkout, and seamless RTL/LTR UX.",
      ar: "تأمين صلاحيات 3 أدوار مختلفة (عميل، شريك، إدارة) عبر 25 ملف SQL Migration وسياسات RLS صارمة مع عمليات محفظة ذرية آمنة وتكامل كامل مع Stripe.",
    },
    deliverables: {
      en: [
        "3 Role Portals: Customer Booking/Wallet, Partner QR Scanner, Admin Governance",
        "25 PostgreSQL Migrations with Hardened RLS & Atomic Wallet RPC Locks",
        "Stripe Checkout + Multilingual Routing (next-intl AR/EN)",
        "Integrated Joyn CRM Pro v4 Lead Tracker & Financial Settlement Suite",
      ],
      ar: [
        "ثلاث بوابات متكاملة: حجز ومحفظة للعميل، ماسح QR للشريك، وحوكمة للإدارة",
        "25 ملف ترحيل SQL مؤمّن بالكامل بسياسات RLS وعمليات رصيد ذرية",
        "بوابة دفع Stripe ودعم كامل للغتين العربية والإنجليزية",
        "نظام متابعة مبيعات مدمج CRM Pro v4 وإدارة التسويات المالية",
      ],
    },
    palette: [
      { hex: "#6366F1", name: "Joyn Indigo" },
      { hex: "#F43F5E", name: "Motion Coral" },
      { hex: "#0F172A", name: "Slate Platform" },
    ],
    coverImage: "/projects/system-02-joyn-platform.jpg",
    gallery: [
      {
        src: "/projects/system-02-joyn-platform.jpg",
        caption: {
          en: "Joyn / Thrillix — Marketplace UI, Multi-Role RLS Security & CRM Pro v4 Architecture",
          ar: "منصة Joyn / Thrillix — الواجهات، أمان قاعدة البيانات RLS، وبوابات الإدارة",
        },
      },
    ],
    entryTag: { en: "Full-Stack SaaS", ar: "منصة متكاملة" },
  },
  {
    id: "rostr-aviation-sys",
    slug: "rostr-aviation",
    category: "systems",
    featured: true,
    year: "2026",
    title: {
      en: "Rostr (OpsControl360) — Aviation AI Roster Platform",
      ar: "Rostr (OpsControl360) — منصة الذكاء الاصطناعي لجدولة الطيران",
    },
    subtitle: {
      en: "React 19 • Vite • Node.js / Express • SQLite • PDF/Excel 3-Shift Sync",
      ar: "React 19 • Vite • Node.js / Express • SQLite • مزامنة جداول 3 ورديات",
    },
    clientRegion: {
      en: "Aviation Operations • Cairo International Airport",
      ar: "عمليات الطيران • مطار القاهرة الدولي",
    },
    summary: {
      en: "Intelligent aviation crew and shift synchronization platform engineered from 18+ years of EgyptAir operations leadership, automating PDF/Excel roster parsing across 15-day 3-shift terminal schedules.",
      ar: "نظام ذكي لمزامنة جداول الطواقم والورديات بُني من خبرة ميدانية تفوق 18 عاماً في مصر للطيران، يحوّل جداول PDF وExcel المعقدة لـ 15 يوماً إلى توزيع خالٍ من التعارضات.",
    },
    challenge: {
      en: "Eliminate manual roster reconciliation errors by accurately parsing multi-column airline PDF timetables, fuzzy-matching staff records, and enforcing strict zero-overlap shift & rest validations.",
      ar: "القضاء على أخطاء المطابقة اليدوية عبر استخراج الجداول من ملفات PDF متعددة الأعمدة بدقة عالية وفحص تعارضات الورديات والإجازات وأدوار الرحلات آلياً.",
    },
    deliverables: {
      en: [
        "Automated Airline PDF & Excel Multi-Format Roster Extraction Engine",
        "3-Shift Cairo Terminal Synchronization & Hierarchical Role Verification",
        "Fuzzy Staff Matching, Overlap Prevention & Off-Day Auditing",
        "React 19 + Vite Operational Cockpit Backed by Express & SQLite",
      ],
      ar: [
        "محرك استخراج ومطابقة آلي لجداول PDF وExcel التشغيلية",
        "مزامنة الورديات الثلاثية والتحقق الهرمي لأدوار الطيران",
        "كشف تلقائي للتداخلات وتعارضات أيام الراحة",
        "لوحة تشغيل تفاعلية بـ React 19 وVite وخادم Express مع SQLite",
      ],
    },
    palette: [
      { hex: "#0369A1", name: "Aviation Cobalt" },
      { hex: "#38BDF8", name: "Radar Cyan" },
      { hex: "#0A0B0F", name: "Command Dark" },
    ],
    coverImage: "/projects/system-03-rostr-aviation.jpg",
    gallery: [
      {
        src: "/projects/system-03-rostr-aviation.jpg",
        caption: {
          en: "Rostr Aviation AI — Brand Mark, PDF/Excel Pipeline & 3-Shift Diagnostics",
          ar: "نظام Rostr — الهوية البصرية، مسار استخراج البيانات، وتشخيص الورديات",
        },
      },
    ],
    entryTag: { en: "Aviation AI", ar: "ذكاء عمليات الطيران" },
  },
  {
    id: "jinny-engine-sys",
    slug: "jinny-engine",
    category: "systems",
    featured: false,
    year: "2026",
    title: {
      en: "Jinny — 24/7 Autonomous Market Scout & Voice Daemon",
      ar: "Jinny — محرك صيد الفرص والمساعد الصوتي الآلي (24/7)",
    },
    subtitle: {
      en: "Python Daemon • Local Vector RAG • Telegram TTS/STT • PDF/DOCX Engine",
      ar: "Python Daemon • بحث دلالي محلي RAG • تلجرام صوتي • تقارير PDF/DOCX",
    },
    clientRegion: {
      en: "Automation & AI Agents • Always-On Daemon",
      ar: "الأتمتة والوكلاء الأذكياء • يعمل 24/7",
    },
    summary: {
      en: "Always-on Python automation daemon combining scheduled opportunity scouting (`daily_scout.py`), local semantic RAG retrieval (`jinny_rag.py`), two-way bilingual Telegram voice briefings, and automated report generation.",
      ar: "خدمة خلفية متكاملة بلغة Python تجمع بين الفحص اليومي للفرص وتقييمها، ذاكرة معرفة دلالية محلية (RAG)، إحاطات صوتية ثنائية اللغة عبر Telegram، وتوليد تقارير PDF وWord آلياً.",
    },
    challenge: {
      en: "Keep freelance pipeline monitoring, executive reminders, and bilingual voice Q&A running continuously in the background with structured scoring and automated document digests.",
      ar: "إبقاء مراقبة الفرص، والتذكيرات التنفيذية، والردود الصوتية السريعة باللغتين العربية والإنجليزية في حالة تشغيل دائم مع تصنيف دقيق وتصدير تقارير جاهزة.",
    },
    deliverables: {
      en: [
        "Scheduled Daily Opportunity Scout & Multi-Factor Scoring Pipeline",
        "Local Semantic Knowledge Index (jinny_rag.py) for Fast Context Recall",
        "Two-Way Bilingual Telegram Voice TTS/STT & Text Daemon",
        "Automated Daily Executive Report Generator (Markdown, DOCX & PDF)",
      ],
      ar: [
        "محرك فحص يومي مجدول وتقييم ذكي للفرص المتاحة",
        "فهرس معرفة دلالي محلي لاستدعاء المعلومات والمشاريع فوراً",
        "مساعد صوتي ونصي ثنائي اللغة عبر بوت Telegram",
        "مولّد تقارير تنفيذية تلقائي بصيغ Markdown وDOCX وPDF",
      ],
    },
    palette: [
      { hex: "#10B981", name: "Daemon Emerald" },
      { hex: "#D4AF6A", name: "Brief Gold" },
      { hex: "#0B0D12", name: "Terminal Dark" },
    ],
    coverImage: "/projects/system-04-jinny-engine.jpg",
    gallery: [
      {
        src: "/projects/system-04-jinny-engine.jpg",
        caption: {
          en: "Jinny Autonomous Engine — 4-Stage Scout Pipeline & Live Telemetry",
          ar: "محرك Jinny الآلي — خط المراحل الأربع والتقارير الصوتية والملفات",
        },
      },
    ],
    entryTag: { en: "24/7 Automation", ar: "أتمتة ذكية 24/7" },
  },
  {
    id: "mrcs-juices",
    slug: "mrcs-juices",
    category: "campaign",
    featured: true,
    year: "2026",
    title: {
      en: "Mr C's Juices — 4-Poster Campaign Suite",
      ar: "Mr C's Juices — حملة 4 بوسترات دعائية متكاملة",
    },
    subtitle: {
      en: "Contemporary Beverage Campaign & Retail Display Posters",
      ar: "حملة بوسترات عصرية لعلامة عصائر طبيعية 100%",
    },
    clientRegion: {
      en: "Australia • Consumer Beverage",
      ar: "أستراليا • قطاع المشروبات الطبيعية",
    },
    summary: {
      en: "Four distinct contemporary poster concepts built around Mr C's official 7-flavor cans, balancing clean Australian coastal warmth with bold typographic hierarchy and mandatory nutritional claims.",
      ar: "أربعة بوسترات إعلانية متكاملة تبرز العبوات السبعة الرسمية لعصائر Mr C's بأسلوب بصري متوازن يجمع بين النقاء الطبيعي والخطوط الجريئة مع إبراز رسائل المنتج الأساسية.",
    },
    challenge: {
      en: "Communicate '100% Juice', 'Never from Concentrate', and 'No Added Sugar' clearly across both single-SKU spotlight posters and full 7-can retail range lockups.",
      ar: "توصيل رسائل 100% Juice وNever from Concentrate وNo Added Sugar بوضوح تام سواء في بوستر مستقل لماء جوز الهند أو في بوسترات المجموعة الكاملة للسبع نكهات.",
    },
    deliverables: {
      en: [
        "Master 4-Poster Overview Board",
        "Poster 01: Coconut Water Minimalist Exclusive",
        "Poster 02: Sunlit Full-Range Hero Lineup",
        "Poster 03: Color-Blocked Tropical Retail Grid",
        "Poster 04: Botanical Night Outdoor Edition",
      ],
      ar: [
        "لوحة العرض الشاملة للحملة (Master Gallery)",
        "بوستر 01: تصميم حصري نقي لماء جوز الهند",
        "بوستر 02: التشكيلة الكاملة بإضاءة طبيعية مشرقة",
        "بوستر 03: تصميم شبكي حيوي للمتاجر والسوشيال",
        "بوستر 04: إصدار ليلي فاخر للإعلانات الخارجية",
      ],
    },
    palette: [
      { hex: "#0E4B2F", name: "Botanical Green" },
      { hex: "#2E7D32", name: "Citrus Leaf" },
      { hex: "#F4EFE6", name: "Warm Linen" },
      { hex: "#F59E0B", name: "Mango Amber" },
    ],
    coverImage: "/projects/mrcs-master.jpg",
    gallery: [
      {
        src: "/projects/mrcs-master.jpg",
        caption: {
          en: "Master Overview — All 4 Contemporary Campaign Directions",
          ar: "العرض الشامل — الاتجاهات البصرية الأربعة للحملة",
        },
      },
      {
        src: "/projects/mrcs-01-coconut.jpg",
        caption: {
          en: "Poster 01 — Straight From The Coconut (Pure Coconut Water)",
          ar: "بوستر 01 — Straight From The Coconut (ماء جوز الهند النقي)",
        },
      },
      {
        src: "/projects/mrcs-02-hero.jpg",
        caption: {
          en: "Poster 02 — Real Fruit. Zero Compromise. (Full 7-Can Range)",
          ar: "بوستر 02 — Real Fruit. Zero Compromise. (مجموعة السبع نكهات)",
        },
      },
      {
        src: "/projects/mrcs-03-vibrance.jpg",
        caption: {
          en: "Poster 03 — Taste The Real Tropics (Color-Block Grid)",
          ar: "بوستر 03 — Taste The Real Tropics (شبكة الألوان الاستوائية)",
        },
      },
      {
        src: "/projects/mrcs-04-dark.jpg",
        caption: {
          en: "Poster 04 — Nature Unfiltered (Botanical Night Edition)",
          ar: "بوستر 04 — Nature Unfiltered (الإصدار النباتي الداكن)",
        },
      },
    ],
    liveUrl: "https://www.freelancer.com/contest/-Natural-Juice-Posters-EST-2805311-byentry-134102696",
    entryTag: { en: "Live Entry #186", ar: "مشاركة مباشرة #186" },
  },
  {
    id: "printedly",
    slug: "printedly",
    category: "identity",
    featured: true,
    year: "2026",
    title: {
      en: "Printedly — Print Shop Brand Mark",
      ar: "Printedly — شعار وهوية مطبعة إلكترونية أمريكية",
    },
    subtitle: {
      en: "Tactile Print-Roller Monogram & Custom Wordmark Pairing",
      ar: "دمج أيقونة رول الطباعة في حرف P مع خط هندسي متناغم",
    },
    clientRegion: {
      en: "United States • Online Print Studio",
      ar: "الولايات المتحدة • خدمات طباعة احترافية",
    },
    summary: {
      en: "Engineered a sculptural print-roller 'P' monogram paired with bespoke 4x-supersampled geometric lowercase typography (`rintedly`) in Print Navy and Vermilion Red on Cotton Cream stationery.",
      ar: "تصميم حرف P مستوحى من أسطوانة ورول الطباعة مع موازنة بصرية دقيقة لباقي الكلمة بخط هندسي حديث بالأزرق الكحلي والأحمر القرمزي على خامات ورقية فاخرة.",
    },
    challenge: {
      en: "Match stroke thickness, baseline tension, and bowl curvature between the custom Print-Roller icon and the wordmark while honoring exact client brand colors (`#16233F`, `#BF3F20`, `#FAF6EF`).",
      ar: "مواءمة سماكة الخط وارتفاع الحروف والانحناءات بدقة متناهية مع أيقونة حرف P والالتزام الكامل بألوان العميل المعتمدة (#16233F و#BF3F20 و#FAF6EF).",
    },
    deliverables: {
      en: [
        "Sculpted Print-Roller 'P' Lockup",
        "Reversed Dark & Light Variants",
        "Hang Tag & Notebook Stationery Mockups",
        "Color Swatch Spec (#16233F / #BF3F20 / #FAF6EF)",
      ],
      ar: [
        "الشعار الرئيسي بأيقونة رول الطباعة",
        "النسخ العكسية على الخلفيات الداكنة والفاتحة",
        "تطبيقات الكروت والبطاقات المطبوعة",
        "دليل الألوان الدقيقة (#16233F / #BF3F20 / #FAF6EF)",
      ],
    },
    palette: [
      { hex: "#16233F", name: "Print Navy" },
      { hex: "#BF3F20", name: "Vermilion Ink" },
      { hex: "#FAF6EF", name: "Cotton Cream" },
    ],
    coverImage: "/projects/printedly.jpg",
    gallery: [
      {
        src: "/projects/printedly.jpg",
        caption: {
          en: "Printedly Master Presentation — Wordmark, Monochrome Variants & Print Mockups",
          ar: "لوحة عرض Printedly — الشعار الرئيسي والنسخ العكسية وتطبيقات الطباعة",
        },
      },
    ],
    liveUrl: "https://www.freelancer.com/contest/Printing-Company-Logo-Design-2805348-byentry-134102482",
    entryTag: { en: "Live Entry #580", ar: "مشاركة مباشرة #580" },
  },
  {
    id: "nodjy",
    slug: "nodjy",
    category: "identity",
    featured: true,
    year: "2026",
    title: {
      en: "NODJY — Soaps & Candles Identity",
      ar: "NODJY — الهوية البصرية لعلامة صابون وشموع فاخرة",
    },
    subtitle: {
      en: "Artisanal Botanical Flame Emblem & Editorial Stationery",
      ar: "شعار نباتي متوهج وهوية مطبوعة لعلامة منتجات عناية طبيعية",
    },
    clientRegion: {
      en: "Boutique Wellness • Natural Skincare",
      ar: "منتجات عناية طبيعية • هدايا وشموع",
    },
    summary: {
      en: "Warm lavender-and-terracotta flame lotus identity uniting botanical petals with candle warmth, presented across artisanal soap bars, embossed wood surfaces, and textured business cards.",
      ar: "هوية بصرية دافئة تجمع بين بتلات الورد ولهب الشموع بدرجات البنفسجي والأورنج الهادئ مع تطبيقات متكاملة على المنتجات والخشب والكروت المطبوعة.",
    },
    challenge: {
      en: "Balance delicate luxury serif typography with a scalable emblem that stays crisp both printed on textured botanical paper and overlaid on warm lifestyle photography.",
      ar: "تحقيق التوازن بين رقة الخطوط الكلاسيكية وقوة الأيقونة بحيث تحافظ على وضوحها على الورق البارز والصور الدعائية الطبيعية.",
    },
    deliverables: {
      en: [
        "Primary Lotus Flame Emblem & Wordmark",
        "Textured Wood & Craft Emboss Showcase",
        "Botanical Border Business Card System",
      ],
      ar: [
        "الشعار الرئيسي المستوحى من بتلات الزهور واللهب",
        "عرض الجودة الحرفية على الخامات الطبيعية",
        "تصميم نظام بطاقات العمل ذات الإطار النباتي",
      ],
    },
    palette: [
      { hex: "#6B4C9A", name: "Royal Lavender" },
      { hex: "#E67E45", name: "Warm Amber" },
      { hex: "#F7F3F8", name: "Alabaster Mist" },
    ],
    coverImage: "/projects/nodjy-01-hero.jpg",
    gallery: [
      {
        src: "/projects/nodjy-01-hero.jpg",
        caption: {
          en: "01 — Brand Cover & Artisanal Soap/Candle Visual Direction",
          ar: "01 — الغلاف الرئيسي والاتجاه البصري للمنتجات الطبيعية",
        },
      },
      {
        src: "/projects/nodjy-02-craft.jpg",
        caption: {
          en: "02 — Vector Craftsmanship & Embossed Natural Timber Application",
          ar: "02 — دقة التفاصيل البصرية والتطبيق على الأسطح الخشبية",
        },
      },
      {
        src: "/projects/nodjy-03-cards.jpg",
        caption: {
          en: "03 — Botanical Business Card Suite & Pastel Color Cards",
          ar: "03 — منظومة كروت العمل والدرجات اللونية الدافئة",
        },
      },
    ],
  },
  {
    id: "koko-sarl",
    slug: "koko-sarl",
    category: "identity",
    featured: false,
    year: "2026",
    title: {
      en: "KOKO SARL — Agri-Business Corporate Identity",
      ar: "KOKO SARL — الهوية المؤسسية الكاملة لشركة زراعية",
    },
    subtitle: {
      en: "Modern Mascot Brandmark, Stationery & Corrugated Transport Collateral",
      ar: "شعار عصري وهوية إدارية وتطبيقات النقل لشركة في الكاميرون",
    },
    clientRegion: {
      en: "Bonapriso, Cameroon • Agribusiness",
      ar: "بونابريسو، الكاميرون • قطاع الإنتاج الزراعي",
    },
    summary: {
      en: "Distinctive hatching chick silhouette paired with bold geometric sans typography in Forest Emerald and Sunrise Gold, complete with corporate letterhead, dual-sided executive cards, and breathable transport boxes.",
      ar: "تصميم رمز حيوي متوازن مع تايبوجرافي هندسي قوي بالأخضر الزمردي والذهبي الدافئ، مع ورق مراسلات رسمي وكروت شخصية وتطبيقات الشحن.",
    },
    challenge: {
      en: "Deliver an international corporate aesthetic that feels approachable for B2B buyers while functioning cleanly in single-color stencil ink on corrugated logistics cartons.",
      ar: "تقديم طابع مؤسسي موثوق يصلح للأوراق الرسمية وفي نفس الوقت يطبع بلون واحد بوضوح عالٍ على صناديق النقل اللوجستية.",
    },
    deliverables: {
      en: [
        "Primary & Reversed Corporate Lockups",
        "1-Color Stencil Monochrome System",
        "Corporate Letterhead & Business Cards",
        "Corrugated Transport Carton Application",
      ],
      ar: [
        "الشعار الرئيسي والنسخ العكسية الداكنة",
        "نسخة الطباعة أحادية اللون (Stencil)",
        "ورق المراسلات الرسمي وكروت الإدارة",
        "تطبيقات صناديق النقل والشحن",
      ],
    },
    palette: [
      { hex: "#0D3B2E", name: "Forest Emerald" },
      { hex: "#E59A28", name: "Sunrise Gold" },
      { hex: "#F9F8F4", name: "Warm Ivory" },
    ],
    coverImage: "/projects/koko-sarl.jpg",
    gallery: [
      {
        src: "/projects/koko-sarl.jpg",
        caption: {
          en: "KOKO SARL Corporate Board — Primary Mark, Reversed & Collateral",
          ar: "لوحة الهوية المؤسسية الكاملة لشركة KOKO SARL",
        },
      },
    ],
    liveUrl: "https://www.freelancer.com/contest/Logo-Corporate-Identity-Package-2803841-byentry-134065604",
    entryTag: { en: "Live Entry #741", ar: "مشاركة مباشرة #741" },
  },
  {
    id: "unique-energy",
    slug: "unique-energy",
    category: "identity",
    featured: false,
    year: "2026",
    title: {
      en: "UNIQUE ENERGY — Luxury EV & Biometric Tech",
      ar: "UNIQUE ENERGY — هوية فاخرة لتقنيات الشحن والبصمة",
    },
    subtitle: {
      en: "Gold Foil Biometric Fingerprint & Lightning Fusion Mark",
      ar: "دمج البصمة الحيوية مع شرارة الطاقة في هوية ذهبية داكنة",
    },
    clientRegion: {
      en: "Clean Tech • Luxury Smart Charging",
      ar: "تكنولوجيا الطاقة النظيفة والشحن الذكي",
    },
    summary: {
      en: "High-contrast obsidian and brushed champagne gold mark fusing biometric security ridges with an electric energy bolt for next-generation smart power hardware.",
      ar: "شعار فائق التباين على خلفية سوداء فاخرة مع لمسات الذهب المصقول يدمج خطوط البصمة الأمنية مع رمز الطاقة الكهربائية.",
    },
    challenge: {
      en: "Ensure fine biometric ridges stay legible at app-icon scale and laser-etched metal finishes without losing luxury minimalism.",
      ar: "الحفاظ على وضوح تفاصيل البصمة في المقاسات الصغيرة وعلى الأسطح المعدنية المطبوعة بالليزر مع الحفاظ على البساطة الفاخرة.",
    },
    deliverables: {
      en: [
        "Luxury Gold-on-Obsidian Primary Lockup",
        "Flat Monochrome Vector Adaptation",
        "Hardware & Card Foil Mockups",
      ],
      ar: [
        "الشعار الذهبي الفاخر على الخلفية الداكنة",
        "النسخ المسطحة أحادية اللون",
        "تطبيقات الأجهزة والكروت المعدنية",
      ],
    },
    palette: [
      { hex: "#0B0D12", name: "Obsidian Black" },
      { hex: "#D4AF37", name: "Brushed Gold" },
      { hex: "#F5F5F5", name: "Platinum White" },
    ],
    coverImage: "/projects/unique-energy.jpg",
    gallery: [
      {
        src: "/projects/unique-energy.jpg",
        caption: {
          en: "UNIQUE ENERGY — Luxury Biometric Charging Presentation Board",
          ar: "لوحة عرض UNIQUE ENERGY — الدمج الفاخر للبصمة والطاقة",
        },
      },
    ],
    liveUrl: "https://www.freelancer.com/contest/Luxury-Fingerprint-Charging-Logo-2805336-byentry-134102148",
    entryTag: { en: "Live Entry #408", ar: "مشاركة مباشرة #408" },
  },
  {
    id: "janoubia",
    slug: "janoubia",
    category: "arabic",
    featured: true,
    year: "2026",
    title: {
      en: "Janoubia — جنوبية (Voice for Every Woman)",
      ar: "جنوبية — صوت لكل امرأة (هوية إعلامية وثقافية عربية)",
    },
    subtitle: {
      en: "Arabic Cultural Media Emblem & Empowering Portrait Geometry",
      ar: "شعار عربي أصيل يجسد المرأة الجنوبية بعنفوان وأناقة معاصرة",
    },
    clientRegion: {
      en: "MENA Media • Women's Cultural Platform",
      ar: "الشرق الأوسط • منصة إعلامية وثقافية للمرأة",
    },
    summary: {
      en: "Warm sunset-orange triangular silhouette framing an illustrated Southern woman profile paired with bold custom Arabic wordmark ('جنوبية — صوت لكل امرأة').",
      ar: "تكوين هندسي دافئ بألوان الغروب الذهبي والبرتقالي يحتضن بورتريه معبراً للمرأة الجنوبية مع تايبوجرافي عربي متين وواضح.",
    },
    challenge: {
      en: "Honor authentic Southern cultural details in an iconic modern vector form that feels dignified, proud, and immediately recognizable in social avatars.",
      ar: "ترجمة الملامح الثقافية والتراثية الأصيلة إلى أيقونة حديثة قوية ومهيبة تحافظ على حضورها في شاشات السوشيال ميديا.",
    },
    deliverables: {
      en: [
        "Illustrated Portrait Triangular Emblem",
        "Custom Arabic Logotype & Tagline Lockup",
        "Social Avatar & Cream Editorial Frame",
      ],
      ar: [
        "الأيقونة التوضيحية الدافئة بإطار مثلثي",
        "الخط العربي المخصص وشعار (صوت لكل امرأة)",
        "نسخة العرض الاحترافية لمنصات التواصل والمجلات",
      ],
    },
    palette: [
      { hex: "#F58220", name: "Desert Sunset" },
      { hex: "#FBB03B", name: "Warm Amber" },
      { hex: "#FFF7F0", name: "Cream Linen" },
    ],
    coverImage: "/projects/janoubia-brand.jpg",
    gallery: [
      {
        src: "/projects/janoubia-brand.jpg",
        caption: {
          en: "Janoubia (جنوبية) — Editorial Showcase & Palette Specification",
          ar: "جنوبية — لوحة العرض التحريرية وتدرجات الألوان المعتمدة",
        },
      },
    ],
  },
  {
    id: "bohn-law-firm",
    slug: "bohn-law-firm",
    category: "identity",
    featured: false,
    year: "2026",
    title: {
      en: "Bohn Law Firm — Executive Legal Monogram",
      ar: "Bohn Law Firm — هوية مزدوجة لمكتب محاماة واستشارات",
    },
    subtitle: {
      en: "Architectural BLF Monogram & Cantilevered Justice Pillars",
      ar: "مفاهيم هندسية رصينة بأسلوب المونوجرام والأعمدة المعمارية",
    },
    clientRegion: {
      en: "Legal & Corporate Advisory",
      ar: "المجال القانوني والاستشارات التنفيذية",
    },
    summary: {
      en: "Side-by-side dual brand presentation pairing a refined interlocking architectural 'BLF' monogram with an authoritative classical-modern legal wordmark and stationery suite.",
      ar: "عرض مزدوج لمفهومين رفيعي المستوى يجمعان بين مونوغرام BLF المعماري وأعمدة العدالة بتفاصيل ذهبية وكحلية رصينة.",
    },
    challenge: {
      en: "Project gravitas, architectural permanence, and clarity on legal briefs, signage, and formal executive stationery without cliché gavel tropes.",
      ar: "إبراز الوقار والثبات المعماري والثقة القانونية دون اللجوء إلى الرموز المكررة والمستهلكة.",
    },
    deliverables: {
      en: [
        "Concept A & Concept B Dual Showcase",
        "Debossed Leather & Brass Signage Mockups",
        "Formal Legal Letterhead & Card System",
      ],
      ar: [
        "عرض مزدوج لمفهومين متكاملين للمقارنة",
        "تطبيقات اللوحات النحاسية والأوراق القانونية",
        "نظام المراسلات والكروت التنفيذية",
      ],
    },
    palette: [
      { hex: "#0F172A", name: "Judicial Navy" },
      { hex: "#B8955A", name: "Satin Brass" },
      { hex: "#F8F6F2", name: "Parchment Ivory" },
    ],
    coverImage: "/projects/bohn-law-firm.jpg",
    gallery: [
      {
        src: "/projects/bohn-law-firm.jpg",
        caption: {
          en: "Bohn Law Firm — Side-by-Side Executive Dual Concept Sheet",
          ar: "لوحة العرض المزدوج لهوية Bohn Law Firm التنفيذية",
        },
      },
    ],
  },
  {
    id: "stealth-bomber-golf",
    slug: "stealth-bomber-golf",
    category: "identity",
    featured: false,
    year: "2026",
    title: {
      en: "Stealth Bomber Golf Co. — Luxury Emblem",
      ar: "Stealth Bomber Golf Co. — شعار معدات جولف فاخرة",
    },
    subtitle: {
      en: "Angular Aerodynamic Delta Shield & Matte Gold Hardware Finish",
      ar: "درع هندسي مستوحى من الطائرات الشبحية بلمسات الذهب الداكن",
    },
    clientRegion: {
      en: "Performance Sports • Precision Golf Equipment",
      ar: "الرياضة الفاخرة • معدات الجولف الدقيقة",
    },
    summary: {
      en: "Precision-faceted stealth delta wing integrated seamlessly with subtle golf driver geometry in satin gold and matte carbon finishes.",
      ar: "تصميم جناح شبحي هندسي حاد الحواف مندمج مع تفاصيل رياضة الجولف بلمسات معدنية داكنة وذهبية مطفية.",
    },
    challenge: {
      en: "Fusing stealth aviation aerodynamics with premium country-club elegance suitable for forged club heads, caps, and leather headcovers.",
      ar: "الجمع بين الديناميكية الهوائية للطائرات الشبحية وفخامة أندية الجولف لطباعة مثالية على المعدات والملابس الجلدية.",
    },
    deliverables: {
      en: [
        "Faceted Stealth Delta Vector Emblem",
        "Metallic Embossed Leather & Cap Mockups",
        "Dark Carbon & Brushed Gold Spec",
      ],
      ar: [
        "أيقونة الجناح الشبحي الهندسي (Vector)",
        "تطبيقات الجلود والقبعات الرياضية الفاخرة",
        "نسخة الكربون الداكن والذهب المصقول",
      ],
    },
    palette: [
      { hex: "#111111", name: "Matte Carbon" },
      { hex: "#C8A951", name: "Tour Gold" },
      { hex: "#EAEAEA", name: "Titanium Silver" },
    ],
    coverImage: "/projects/stealth-bomber-golf.jpg",
    gallery: [
      {
        src: "/projects/stealth-bomber-golf.jpg",
        caption: {
          en: "Stealth Bomber Golf Co. — Hardware & Luxury Apparel Board",
          ar: "لوحة عرض Stealth Bomber Golf — تطبيقات المعدات والملابس",
        },
      },
    ],
  },
];

export const ENGINEERING_SYSTEMS: EngineeringSystem[] = [
  {
    id: "vexora-hq",
    projectId: "vexora-hq-sys",
    codename: "PLATFORM // 01",
    image: "/projects/system-01-vexora-hq.jpg",
    title: {
      en: "Vexora HQ — Multi-Agent AI Command Center",
      ar: "Vexora HQ — مركز القيادة متعدد الوكلاء بالذكاء الاصطناعي",
    },
    role: {
      en: "Founder & AI Systems Architect",
      ar: "مؤسس ومهندس معمارية أنظمة AI",
    },
    summary: {
      en: "Production Next.js 16 + React 19 + Supabase pgvector hub orchestrating 4 specialist Gemini AI agents with 768-dim semantic RAG and 24/7 Telegram Arabic voice-to-action control.",
      ar: "منصة Next.js 16 وReact 19 وSupabase pgvector تنسق عمل 4 وكلاء Gemini AI متخصصين مع بحث دلالي RAG وتحكم صوتي فوري عبر Telegram.",
    },
    highlights: {
      en: [
        "Sequential 4-agent pipeline (Sara, Adam, Laila & Ziad)",
        "768-dim HNSW pgvector RAG memory + C-level PDF synthesis",
        "24/7 Telegram audio-to-action webhook with Approve/Reject gate",
      ],
      ar: [
        "تنسيق متسلسل لأربعة وكلاء ذكاء اصطناعي متخصصين",
        "ذاكرة دلالية HNSW pgvector مع توليد تقارير PDF تنفيذية",
        "بوابة تلجرام صوتية لتحويل الأوامر بالعامية المصرية لمهام معتمدة",
      ],
    },
    stack: ["Next.js 16", "React 19", "@google/genai", "Supabase pgvector", "Telegram API", "pdf-lib"],
    status: { en: "Production Online", ar: "يعمل على الإنتاج" },
  },
  {
    id: "joyn-platform",
    projectId: "joyn-platform-sys",
    codename: "SAAS MARKETPLACE // 02",
    image: "/projects/system-02-joyn-platform.jpg",
    title: {
      en: "Joyn (Thrillix) — Sports Marketplace & CRM Pro v4",
      ar: "Joyn (Thrillix) — منصة حجز الأنشطة المتكاملة وCRM Pro v4",
    },
    role: {
      en: "Lead Full-Stack & Systems Architect",
      ar: "مهندس معمارية ومطور المنصة المتكاملة",
    },
    summary: {
      en: "Full-stack bilingual (AR/EN) booking platform built with Next.js 16, Supabase (25 hardened RLS migrations), and Stripe featuring Customer wallet, Partner QR ticket scanner, Admin payouts & CRM Pro v4.",
      ar: "منصة حجوزات ثنائية اللغة بـ Next.js 16 وSupabase (25 ملف SQL مؤمّن بـ RLS) وStripe مع محفظة عملاء، ماسح تذاكر QR للشركاء، ونظام CRM Pro v4.",
    },
    highlights: {
      en: [
        "3 dedicated role portals: Customer, Partner QR Ops & Admin",
        "25 PostgreSQL migrations with hardened RLS & atomic wallet RPCs",
        "Stripe payments, next-intl AR/EN & integrated CRM Pro v4",
      ],
      ar: [
        "ثلاث بوابات متكاملة للعميل والشريك (ماسح QR) والإدارة",
        "25 ملف ترحيل SQL مؤمّن بالكامل بسياسات RLS وحماية الرصيد",
        "تكامل Stripe ودعم عربي/إنجليزي كامل ونظام CRM Pro v4",
      ],
    },
    stack: ["Next.js 16", "Supabase RLS", "Stripe", "next-intl", "QR Verify", "CRM Pro v4"],
    status: { en: "Full-Stack Live", ar: "منظومة SaaS متكاملة" },
  },
  {
    id: "rostr-opscontrol360",
    projectId: "rostr-aviation-sys",
    codename: "AVIATION OPS // 03",
    image: "/projects/system-03-rostr-aviation.jpg",
    title: {
      en: "Rostr (OpsControl360) — Aviation AI Roster Platform",
      ar: "Rostr (OpsControl360) — منصة الذكاء الاصطناعي لجدولة الطيران",
    },
    role: {
      en: "Aviation Operations & Full-Stack Architect",
      ar: "مهندس عمليات الطيران ومطور المنصة",
    },
    summary: {
      en: "React 19 + Vite + Express + SQLite platform automating 15-day Cairo Airport 3-shift crew synchronization from complex airline PDF/Excel rosters with hierarchical validation.",
      ar: "نظام React 19 وExpress وSQLite لمزامنة جداول الورديات الثلاثية لمطار القاهرة لمدة 15 يوماً من ملفات PDF وExcel المعقدة مع فحص التعارضات آلياً.",
    },
    highlights: {
      en: [
        "Automated PDF & Excel multi-column crew roster extraction",
        "Zero-overlap shift, rest & hierarchical flight-role auditing",
        "Engineered from 18+ years of real Cairo Airport command ops",
      ],
      ar: [
        "استخراج ومطابقة آلية لجداول الطواقم من PDF وExcel",
        "كشف تلقائي للتداخلات وتعارضات الإجازات وأدوار الرحلات",
        "مصمم من خبرة قيادية حقيقية تتجاوز 18 عاماً بمطار القاهرة",
      ],
    },
    stack: ["React 19", "Vite", "Node / Express", "SQLite", "XLSX / PDF Sync", "IATA Ops"],
    status: { en: "Production Tooling", ar: "أداة تشغيلية متكاملة" },
  },
  {
    id: "jinny-engine",
    projectId: "jinny-engine-sys",
    codename: "AUTOMATION // 04",
    image: "/projects/system-04-jinny-engine.jpg",
    title: {
      en: "Jinny — 24/7 Autonomous Market Scout & Voice Engine",
      ar: "Jinny — محرك صيد الفرص والمساعد الصوتي الآلي (24/7)",
    },
    role: {
      en: "Creator & Python Automation Architect",
      ar: "مبتكر ومطور أنظمة Python والأتمتة الذكية",
    },
    summary: {
      en: "24/7 background Python daemon pairing scheduled opportunity scouting and multi-factor lead ranking with local semantic RAG memory, Telegram voice briefings, and PDF/DOCX exports.",
      ar: "خدمة خلفية تعمل 24/7 بلغة Python تجمع الفحص اليومي للفرص وتقييمها مع ذاكرة دلالية RAG وتقارير صوتية عبر Telegram وتصدير PDF/DOCX تلقائي.",
    },
    highlights: {
      en: [
        "Scheduled daily opportunity scout & scoring pipeline (daily_scout.py)",
        "Two-way Arabic/English Telegram voice TTS/STT daemon",
        "Local semantic RAG index & automated PDF/DOCX digest generator",
      ],
      ar: [
        "مراقبة وتقييم الفرص آلياً بشكل يومي مجدول",
        "تفاعل صوتي ونصي فوري ثنائي اللغة عبر Telegram",
        "ذاكرة دلالية محلية وتوليد تقارير PDF/DOCX تلقائياً",
      ],
    },
    stack: ["Python 3.10", "Local RAG", "Telegram Bot", "TTS / STT", "PDF / DOCX"],
    status: { en: "Running 24/7 Daemon", ar: "يعمل في الخلفية 24/7" },
  },
];

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: "fullstack-ai",
    title: {
      en: "AI Systems & Full-Stack Applications",
      ar: "بناء الأنظمة الذكية وتطبيقات الويب المتكاملة",
    },
    priceRange: "$1,200 – $5,000+",
    turnaround: { en: "1–3 Weeks", ar: "1 إلى 3 أسابيع" },
    description: {
      en: "Production web platforms, operations dashboards, and custom Gemini AI automation backends engineered in Next.js, TypeScript, and Supabase for speed, reliability, and RTL/LTR polish.",
      ar: "بناء منصات وتطبيقات ويب تشغيلية ولوحات تحكم ذكية وأتمتة متكاملة باستخدام Next.js وTypeScript وSupabase وGoogle Gemini API مع دعم احترافي للعربية والإنجليزية.",
    },
    deliverables: {
      en: [
        "Next.js / React / TypeScript Clean Architecture",
        "Google Gemini AI & Supabase Database Integration",
        "Responsive Dark/Light UI + Production Deployment",
      ],
      ar: [
        "تطوير متكامل بـ Next.js وReact وTypeScript",
        "ربط ذكي مع Google Gemini API وقاعدة بيانات Supabase",
        "واجهة تنفيذية سريعة وجاهزة للنشر السحابي",
      ],
    },
    featured: true,
  },
  {
    id: "brand-identity",
    title: {
      en: "Executive Brand & Logo Architecture",
      ar: "تصميم الهوية التجارية والشعارات القيادية",
    },
    priceRange: "$150 – $500",
    turnaround: { en: "2–4 Days", ar: "2 إلى 4 أيام" },
    description: {
      en: "Bespoke logo mark (Arabic, English, or bilingual), verified color hierarchy, typography pairing, and realistic print/digital mockups ready for immediate launch.",
      ar: "شعار احترافي مخصص (عربي أو إنجليزي أو ثنائي اللغة)، مع دليل ألوان وخطوط متناسقة ونماذج عرض واقعية جاهزة للنشر والطباعة فوراً.",
    },
    deliverables: {
      en: [
        "Primary + Reversed + Monochrome Lockups",
        "Vector Source Files (SVG / PDF / AI-ready)",
        "High-Res PNG/JPG + Business Stationery Mockups",
      ],
      ar: [
        "الشعار الرئيسي والنسخ العكسية وأحادية اللون",
        "ملفات فيكتور قابلة للتكبير اللانهائي (SVG / PDF)",
        "صور عالية الدقة مع موك أب للكروت والأوراق الرسمية",
      ],
    },
  },
  {
    id: "posters-capcut",
    title: {
      en: "Campaign Posters & Commercial Launch Media",
      ar: "بوسترات الحملات وإنتاج الإعلانات المرئية",
    },
    priceRange: "$150 – $450",
    turnaround: { en: "24–48 Hours", ar: "24 إلى 48 ساعة" },
    description: {
      en: "Scroll-stopping commercial poster suites and fast-cut vertical Reels/TikTok commercial video ads structured with sharp hooks, dynamic pacing, and conversion CTAs.",
      ar: "تصميم بوسترات حملات متكاملة بالإضافة لإنتاج فيديوهات إعلانية قصيرة وسريعة عالية التحويل لمنصات Reels وTikTok مع كتابة الخطاف الإعلاني ومزامنة الصوت.",
    },
    deliverables: {
      en: [
        "Print & Social Poster Series (Custom Assets)",
        "High-Retention Reels / TikTok / Shorts Video Ad",
        "Conversion Hooks + Subtitles & Audio Sync",
      ],
      ar: [
        "سلسلة بوسترات مخصصة للطباعة ومنصات التواصل",
        "فيديو إعلاني سريع وعالي التحويل لـ Reels وTikTok",
        "صياغة الخطاف الإعلاني ومزامنة الصوت والنصوص",
      ],
    },
  },
];
