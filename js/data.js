/* ============================================================
   كل المحتوى هنا — عدّل الأسماء واللينكات والمشاريع من الملف ده فقط.
   Everything editable lives in this file.
   ------------------------------------------------------------
   إضافة مشروع: انسخ أي سطر في PROJECTS وغيّر القيم.
   - img:   اسم الصورة داخل /projects (بدون .webp)  → يستخدم img.webp للكارت و img-full.webp للتفاصيل
   - live:  لينك الموقع/التطبيق الحقيقي ("" = مفيش زر)
   - github:لينك الكود  ("" = مفيش زر)
   - store: لينك متجر / تحميل (APK / Play / exe) اختياري
   - cat:   Websites | SaaS | Desktop | Mobile | E-commerce
   ============================================================ */
window.NEXUS = {
  brand: {
    name: "Nexus Arab",
    email: "hello@nexusarab.dev",
    whatsapp: "201000000000",          // بدون +
    site: "https://nexusarab.dev",     // موقع الشركة الأساسي
    location: { en: "Cairo, Egypt", ar: "القاهرة، مصر" },
    socials: { github: "", linkedin: "", x: "", facebook: "", instagram: "", youtube: "" },
  },

  cats: ["Websites", "SaaS", "Desktop", "Mobile", "E-commerce"],
  catLabels: {
    All: { en: "All", ar: "الكل" },
    Websites: { en: "Websites", ar: "مواقع" },
    SaaS: { en: "SaaS & Web Apps", ar: "SaaS وتطبيقات ويب" },
    Desktop: { en: "Desktop", ar: "سطح المكتب" },
    Mobile: { en: "Mobile", ar: "موبايل" },
    "E-commerce": { en: "E-commerce", ar: "متاجر" },
  },

  projects: [
    { id: "terrasmart", img: "terrasmart", title: "TerraSmart", cat: "Websites", year: 2026, featured: true,
      en: "Smart agriculture company site with drones, irrigation and data analytics.",
      ar: "موقع شركة زراعة ذكية يعرض الدرونز والري وتحليلات البيانات.",
      tags: ["Next.js", "Tailwind", "Motion"], live: "", github: "", store: "" },
    { id: "powertech", img: "powertech", title: "PowerTech", cat: "Websites", year: 2026,
      en: "Electrical contracting company site with services and product catalog.",
      ar: "موقع شركة مقاولات كهربائية بالخدمات وكتالوج المنتجات.",
      tags: ["Next.js", "Tailwind"], live: "", github: "", store: "" },
    { id: "globaltrust", img: "globaltrust", title: "GlobalTrust Bank", cat: "Websites", year: 2026,
      en: "Corporate banking website with personal, business and loan products.",
      ar: "موقع بنك مؤسسي بمنتجات الأفراد والأعمال والقروض.",
      tags: ["Next.js", "Tailwind"], live: "", github: "", store: "" },
    { id: "codeforge", img: "codeforge", title: "CodeForge", cat: "Websites", year: 2026,
      en: "Software company site with services, process and client logos.",
      ar: "موقع شركة برمجيات بالخدمات وخطوات العمل وشعارات العملاء.",
      tags: ["Next.js", "Tailwind"], live: "", github: "", store: "" },
    { id: "nexuslabs", img: "nexuslabs", title: "Nexus Labs", cat: "Websites", year: 2026,
      en: "Software agency site with services, process and projects showcase.",
      ar: "موقع وكالة برمجيات بالخدمات ومعرض الأعمال.",
      tags: ["Next.js", "Tailwind"], live: "", github: "", store: "" },
    { id: "serenity", img: "serenity", title: "Serenity Resort", cat: "Websites", year: 2026,
      en: "Resort website with room booking, spa and dining sections.",
      ar: "موقع منتجع بحجز الغرف والسبا والمطاعم.",
      tags: ["Next.js", "Booking"], live: "", github: "", store: "" },

    { id: "paynext", img: "paynext", title: "PayNext", cat: "SaaS", year: 2026, featured: true,
      en: "Payments and virtual cards platform with a mobile-first landing.",
      ar: "منصة مدفوعات وكروت افتراضية بصفحة هبوط للموبايل أولاً.",
      tags: ["Next.js", "Stripe", "Node.js"], live: "", github: "", store: "" },
    { id: "codelearn", img: "codelearn", title: "CodeLearn", cat: "SaaS", year: 2026,
      en: "Coding courses platform with learning paths and real projects.",
      ar: "منصة كورسات برمجة بمسارات تعلم ومشاريع حقيقية.",
      tags: ["React", "Node.js", "PostgreSQL"], live: "", github: "", store: "" },
    { id: "doctools", img: "doctools", title: "DocTools", cat: "SaaS", year: 2026,
      en: "All-in-one PDF, Word and image tools platform.",
      ar: "منصة أدوات PDF وWord والصور في مكان واحد.",
      tags: ["React", "Node.js", "PDF.js"], live: "", github: "", store: "" },
    { id: "streamhub", img: "streamhub", title: "StreamHub", cat: "SaaS", year: 2026,
      en: "Video streaming platform with creators, shorts and recommendations.",
      ar: "منصة بث فيديو بصناع المحتوى والشورتس والتوصيات.",
      tags: ["React", "Node.js", "Video"], live: "", github: "", store: "" },
    { id: "railway", img: "railway", title: "RailWay", cat: "SaaS", year: 2026,
      en: "Train ticket booking with routes, round trips and multi-city search.",
      ar: "حجز تذاكر قطارات بالمسارات والذهاب والعودة والبحث متعدد المدن.",
      tags: ["React", "Node.js", "Stripe"], live: "", github: "", store: "" },

    { id: "mediplus", img: "mediplus", title: "MediPlus POS", cat: "Desktop", year: 2026,
      en: "Pharmacy point-of-sale with products, stock and quick checkout.",
      ar: "نقطة بيع لصيدلية بالمنتجات والمخزون ودفع سريع.",
      tags: ["Electron", "React", "SQLite"], live: "", github: "", store: "" },
    { id: "foodhub", img: "foodhub", title: "FoodHub POS", cat: "Desktop", year: 2026,
      en: "Restaurant POS with tables, orders and receipt printing.",
      ar: "نقطة بيع لمطعم بالطاولات والطلبات وطباعة الإيصالات.",
      tags: ["Electron", "React", "SQLite"], live: "", github: "", store: "" },
    { id: "mallpos", img: "mallpos", title: "MallPOS", cat: "Desktop", year: 2026,
      en: "Retail POS with barcode scanning, inventory and payment methods.",
      ar: "نقطة بيع تجزئة بمسح الباركود والمخزون وطرق الدفع.",
      tags: ["Tauri", "Rust", "React"], live: "", github: "", store: "" },
    { id: "accosoft", img: "accosoft", title: "AccoSoft", cat: "Desktop", year: 2026, featured: true,
      en: "Accounting desktop app: invoices, ledger, bank accounts and reports.",
      ar: "برنامج محاسبة مكتبي: فواتير ودفتر أستاذ وحسابات بنكية وتقارير.",
      tags: ["Electron", "SQLite", "Licensing"], live: "", github: "", store: "" },
    { id: "crmpro", img: "crmpro", title: "CRM Pro", cat: "Desktop", year: 2026, featured: true,
      en: "Licensed desktop CRM with customers, deals and activity timeline.",
      ar: "CRM مكتبي بترخيص: عملاء وصفقات وسجل نشاط.",
      tags: ["Electron", "React", "Node.js"], live: "", github: "", store: "" },

    { id: "masrofy", img: "masrofy", title: "Masrofy", cat: "Mobile", year: 2026,
      en: "Arabic personal budget app: expenses, reports and monthly limits.",
      ar: "تطبيق ميزانية شخصية بالعربي: مصروفات وتقارير وحدود شهرية.",
      tags: ["Flutter", "SQLite"], live: "", github: "", store: "" },
    { id: "hrmobile", img: "hrmobile", title: "HR Mobile", cat: "Mobile", year: 2026,
      en: "Employee management app: attendance, requests and profiles.",
      ar: "تطبيق إدارة موظفين: حضور وطلبات وملفات شخصية.",
      tags: ["Flutter", "Firebase"], live: "", github: "", store: "" },
    { id: "quranlife", img: "quranlife", title: "QuranLife", cat: "Mobile", year: 2026, featured: true,
      en: "Quran reading, audio, radio and prayer times on web and mobile.",
      ar: "قراءة القرآن والصوتيات والراديو ومواقيت الصلاة على الويب والموبايل.",
      tags: ["Flutter", "React", "Audio"], live: "", github: "", store: "" },

    { id: "techzone", img: "techzone", title: "TechZone", cat: "E-commerce", year: 2026,
      en: "Electronics store with categories, deals, gaming zone and fast checkout.",
      ar: "متجر إلكترونيات بالأقسام والعروض وركن الجيمنج ودفع سريع.",
      tags: ["Next.js", "Stripe", "Tailwind"], live: "", github: "", store: "" },
  ],

  stack: ["Next.js", "React", "TypeScript", "Node.js", "Flutter", "Electron", "Tauri", "Capacitor", "PostgreSQL", "SQLite", "Supabase", "Tailwind", "GitHub Actions", "Docker", "Stripe", "n8n"],

  team: [
    { name: "Mohamed Nitro", role: { en: "Founder · Full-Stack Developer", ar: "المؤسس · مطوّر Full-Stack" }, skills: ["Next.js", "Flutter", "Electron"], link: "" },
    { name: "Team Member", role: { en: "Frontend Engineer", ar: "مهندس واجهات" }, skills: ["React", "Tailwind", "UI/UX"], link: "" },
    { name: "Team Member", role: { en: "Mobile & Desktop Engineer", ar: "مهندس موبايل وسطح مكتب" }, skills: ["Flutter", "Tauri", "SQLite"], link: "" },
  ],
};
