const TRANSLATIONS = {
  en: {
    "nav.home": "Home",
    "nav.about": "About",
    "nav.education": "Education",
    "nav.skills": "Skills",
    "nav.experience": "Experience",
    "nav.services": "Services",
    "nav.projects": "Projects",
    "nav.contact": "Contact",
    "nav.connect": "Contact Me",
    "search.label": "Search this page",
    "search.placeholder": "Search this page",
    "search.hint": "Type to search headings and text on this page.",
    "search.none": "No matches on this page.",
    "nav.testimonials": "Testimonials",
    "testi.title": "Testimonials",
    "testi.subtitle": "What people I have worked with say.",
    "skills.tabSoft": "Soft Skills",
    "skills.descSoft": "How I work with people and problems around the data.",
    "skills.comm": "Communication",
    "skills.problem": "Problem Solving",
    "skills.detail": "Attention to Detail",
    "skills.stake": "Working with Stakeholders",
    "skills.present": "Presenting Findings",

    "hero.greeting": "Hello, I'm",
    "hero.name": "Mohammed Ragab",
    "hero.role": "Data Analyst",
    "hero.roleSub": "Statistics & Data Science Graduate",
    "hero.usp": "I help small businesses understand why things go wrong in their data, through clear analysis in Excel, SQL, Python and Power BI that turns raw numbers into decisions.",
    "hero.viewWork": "View My Work",
    "hero.resume": "Resume",

    "about.title": "About Me",
    "about.p1": "I help small brands that want to understand their business performance and make better decisions using their data.",
    "about.p2": "Business data can be overwhelming. Raw numbers, spreadsheets, and complicated reports often make it difficult to identify what's actually happening in a business.",
    "about.p3": "I turn raw business data into clear, well-designed dashboards and easy-to-understand reports, helping small brands identify trends, understand their performance, and make more informed decisions.",
    "about.p4": "My service is built around a simple promise: a professional dashboard delivered within 5 days, accompanied by a one-page summary highlighting the key findings.",
    "about.p5": "I hold a Bachelor's degree in Commerce, majoring in Statistics and Data Science, from Zagazig University, graduating with Excellent with Honors (GPA: 3.88/4.00).",
    "about.p6": "One of my projects involved analyzing 1,004 pizza delivery orders using Excel. I cleaned and analyzed the data, explored sales trends, and developed a dashboard using PivotTables and visualizations to communicate business performance.",
    "about.p7": "I also gained exposure to the banking industry through the CIB Summer Internship.",
    "about.p8": "My approach focuses on clarity, simplicity, and practical value. I work with business data, organize and analyze it, then transform the findings into an easy-to-follow dashboard and a concise one-page summary.",
    "about.p9": "I aim to deliver the complete report within 5 days, keeping the final output focused on what matters most to the business.",
    "about.p10": "Have business data but aren't sure what it's telling you?",
    "about.p11": "Feel free to message me. Let's turn your data into something you can actually understand and use.",

    "edu.title": "Education & Certificates",
    "edu.degreeBadge": "Bachelor's Degree",
    "edu.degree": "Bachelor of Commerce (English Section)",
    "edu.logoAlt": "Zagazig University logo",
    "edu.major": "Major: Statistics and Data Science",
    "edu.school": "Zagazig University, Egypt",
    "edu.gpa": "Grade: Excellent with Honors (GPA 3.88 / 4.00)",
    "edu.certBadge": "Certificates",
    "edu.certTitle": "Verified Credentials",
    "cert.issued": "Issued",
    "cert.verify": "Verify",
    "cert.preview": "Preview",
    "cert.alx.alt": "ALX certificate for AI Career Essentials, issued 24 September 2024",

    "skills.title": "Skills",
    "skills.tabAnalysis": "Data Analysis",
    "skills.tabTools": "Tools",
    "skills.tabLang": "Languages",
    "skills.descAnalysis": "Core analytical methods I use to clean datasets, uncover patterns, and present clear findings.",
    "skills.descTools": "Software and programming tools I use to query, transform, and visualize data.",
    "skills.descLang": "Languages I use for business communication, reporting, and client collaboration.",
    "skills.stat": "Statistical Analysis",
    "skills.clean": "Data Cleaning",
    "skills.viz": "Data Visualization",
    "skills.quant": "Quantitative Analysis",
    "skills.dash": "Dashboard Reporting",
    "skills.ar": "Arabic (Native)",
    "skills.en": "English (B2)",
    "skills.tabExploring": "Currently Exploring",

    "exp.title": "Experience & Training",
    "exp.typeTraining": "Training",
    "exp.ntiRole": "Data Analysis: Skills for the Freelance Professional Track",
    "exp.ntiOrg": "National Telecommunication Institute (NTI)",
    "exp.ntiDate": "In Progress",
    "exp.ntiChallenge": "Turning statistics coursework into analysis a freelance client can use.",
    "exp.ntiA1": "Building end-to-end analysis workflows and client-ready reports.",
    "exp.ntiA2": "Applying freelance portfolio and project presentation practices.",
    "exp.ntiResult": "Still in progress: client-focused analysis deliverables and a structured freelance portfolio.",
    "exp.alxRole": "AI Career Essentials (AICE)",
    "exp.alxOrg": "ALX Africa",
    "exp.alxChallenge": "Using AI and digital tools in analytical and professional work.",
    "exp.alxA1": "Completed intensive training in AI foundations and emerging technologies.",
    "exp.alxA2": "Applied AI-assisted problem solving and digital productivity workflows.",
    "exp.alxResult": "It left me with stronger problem-solving and digital skills for data roles.",
    "exp.googleRole": "Google Data Analytics Professional Certificate",
    "exp.googleOrg": "Google on Coursera",
    "exp.googleChallenge": "Turning statistics coursework into an analyst's daily toolkit: spreadsheets, SQL, data cleaning and visualisation.",
    "exp.googleA1": "Following the course sequence in order, module by module.",
    "exp.googleA2": "Practising each module's tools on the datasets the course provides.",
    "exp.googleResult": "In progress. The certificate and verification link will be added when the program is complete.",

    "price.title": "Pricing",
    "price.intro": "Start at $5. Add what you need. Prices are starting points.",
    "price.from": "from",
    "price.l.basic.title": "Basic",
    "price.l.basic.sub": "Clean and organise one sheet",
    "price.l.basic.i1": "One sheet, up to about 5,000 rows",
    "price.l.basic.i2": "Cleaned and organised in Excel",
    "price.l.basic.i3": "Delivered as an Excel file",
    "price.l.basic.best": "A messy sheet you need tidy before you use it",
    "price.l.std.title": "Standard",
    "price.l.std.sub": "Basic + an interactive dashboard ($5 + $10)",
    "price.l.std.i1": "Everything in Basic",
    "price.l.std.i2": "Interactive dashboard in Excel or Power BI",
    "price.l.std.best": "One sheet you want to see as clear charts",
    "price.l.pro.title": "Premium",
    "price.l.pro.sub": "Full dashboard pack, 5-day delivery",
    "price.l.pro.i1": "Data cleaning",
    "price.l.pro.i2": "Multi-sheet Excel workbook",
    "price.l.pro.i3": "Interactive dashboard",
    "price.l.pro.i4": "One-page summary of the findings",
    "price.l.pro.best": "A small business that wants the whole job done",
    "price.tab.data": "Data services",
    "price.tab.design": "Other Services",
    "price.design.intro": "Websites and logos for your brand. Priced per project.",
    "price.design.web.title": "Website design",
    "price.design.web.sub": "A clean site that works on phones and in both languages",
    "price.design.web.i1": "Portfolio, business or landing page",
    "price.design.web.i2": "Works on mobile and desktop",
    "price.design.web.i3": "Arabic and English ready",
    "price.design.web.best": "A portfolio or small business site that needs to look sharp",
    "price.design.logo.title": "Logo design",
    "price.design.logo.sub": "A simple logo for your name or brand",
    "price.design.logo.i1": "A clean, simple mark",
    "price.design.logo.i2": "Files ready for web and print",
    "price.design.logo.i3": "Easy to recognise at any size",
    "price.design.logo.best": "A new brand that needs a mark to start with",
    "price.tbd": "Quote on request",
    "price.addons.title": "Add to any plan",
    "price.addon.dash": "Interactive Excel or Power BI dashboard",
    "price.addon.py": "Python automation script",
    "price.bestLabel": "Best for:",
    "price.ind.title": "For individuals",
    "price.ind.sub": "Personal and single projects",
    "price.biz.title": "For companies",
    "price.biz.sub": "Business and team engagements",
    "price.ind.starter.title": "Starter",
    "price.ind.starter.best": "A student project, a personal tracker or a quick question about your data",
    "price.ind.starter.i1": "One dataset (Excel or CSV)",
    "price.ind.starter.i2": "Data cleaning",
    "price.ind.starter.i3": "A few clear charts and a short summary",
    "price.ind.standard.title": "Standard",
    "price.ind.standard.best": "A personal or freelance project that needs a proper dashboard",
    "price.ind.standard.i1": "Cleaning and analysis in Excel, SQL or Python",
    "price.ind.standard.i2": "Interactive dashboard with filters",
    "price.ind.standard.i3": "Short written summary of the findings",
    "price.ind.advanced.title": "Advanced",
    "price.ind.advanced.best": "A bigger one-off project with messier data",
    "price.ind.advanced.i1": "Several data sources combined",
    "price.ind.advanced.i2": "Deeper analysis with more than one dashboard view",
    "price.ind.advanced.i3": "Clear explanation of the results",
    "price.biz.starter.title": "Starter",
    "price.biz.starter.best": "A small team that needs one clear report from its data",
    "price.biz.starter.i1": "One dataset (Excel or CSV)",
    "price.biz.starter.i2": "Data cleaning",
    "price.biz.starter.i3": "One clear report with key charts",
    "price.biz.standard.title": "Standard",
    "price.biz.standard.best": "A business that tracks sales or operations and wants a dashboard it can use every week",
    "price.biz.standard.i1": "Analysis built around your business questions",
    "price.biz.standard.i2": "Interactive dashboard your team can read at a glance",
    "price.biz.standard.i3": "Summary of findings for decision makers",
    "price.biz.advanced.title": "Advanced",
    "price.biz.advanced.best": "A company with data in several places that needs one clear view",
    "price.biz.advanced.i1": "Data from several systems or files combined",
    "price.biz.advanced.i2": "More than one dashboard view for different teams",
    "price.biz.advanced.i3": "Clear explanation of the results",
    "price.other.title": "Also available",
    "price.other.logo": "Logo Design",
    "price.other.web": "Website Design",
    "price.other.note": "Priced per project.",
    "price.custom": "Have something different in mind? Get in touch.",
    "serv.title": "Services",
    "serv.incLabel": "What's included:",
    "serv.probLabel": "Problem solved:",
    "serv.resLabel": "Result for you:",
    "serv.webTitle": "Website Design",
    "serv.webInc": "Clean, responsive static website layout tailored for desktop and mobile.",
    "serv.webProb": "Helps small businesses and individuals replace outdated or confusing pages with a clear online presence.",
    "serv.webRes": "Visitors quickly understand who you are, what you offer, and how to contact you.",
    "serv.logoTitle": "Logo Design",
    "serv.logoInc": "Minimalist monogram or brand mark delivered in clean vector formats.",
    "serv.logoProb": "Gives new projects or small businesses a consistent visual identity instead of generic placeholders.",
    "serv.logoRes": "A recognizable, professional mark ready for websites, social profiles, and documents.",

    "proj.title": "Projects",
    "proj.problem": "Problem:",
    "proj.role": "Your Role:",
    "proj.solution": "Solution:",
    "proj.tools": "Tools/Tech:",
    "proj.result": "Result:",
    "proj.zoom": "Click to enlarge",
    "proj.github": "View on GitHub",
    "proj.workbook": "Open the workbook",

    "contact.title": "Contact Me",
    "contact.subtitle": "Have a dataset that needs clarity or a Data Analyst role? Reach out directly.",
    "contact.directTitle": "Direct Contact",
    "contact.copy": "Copy",
    "contact.copied": "Copied!",
    "contact.whatsapp": "WhatsApp (+201145211875)",
    "contact.formTitle": "Send a Message",
    "contact.nameLabel": "Name",
    "contact.emailLabel": "Email",
    "contact.msgLabel": "Message",
    "contact.namePh": "Your name",
    "contact.emailPh": "you@example.com",
    "contact.msgPh": "How can I help you?",
    "contact.send": "Send Message",
    "contact.lblEmail": "Email",
    "contact.lblPhone": "Phone",
    "contact.lblWhatsapp": "WhatsApp",
    "contact.whatsappCta": "Chat on WhatsApp",
    "contact.subjectLabel": "Subject",
    "contact.subjectPh": "Subject",
    "contact.sent": "Opening your email client to send the message...",

    "footer.connectLabel": "Let's connect",
    "footer.connectText": "Open to Data Analyst roles (full-time or internship) and small business data projects.",
    "footer.whoLabel": "Who I am",
    "footer.whoText": "I'm Mohammed Ragab, a Statistics and Data Science graduate focused on data cleaning, statistical analysis and dashboards.",
    "footer.topAria": "Back to top",
    "footer.copy": "© 2026 Mohammed Ragab. All rights reserved."
  },
  ar: {
    "nav.home": "الرئيسية",
    "nav.about": "نبذة عني",
    "nav.education": "التعليم",
    "nav.skills": "المهارات",
    "nav.experience": "الخبرات",
    "nav.services": "الخدمات",
    "nav.projects": "المشاريع",
    "nav.contact": "تواصل معي",
    "nav.connect": "تواصل معي",
    "search.label": "بحث في الصفحة",
    "search.placeholder": "ابحث في الصفحة",
    "search.hint": "اكتب للبحث في العناوين والنصوص داخل هذه الصفحة.",
    "search.none": "لا توجد نتائج في هذه الصفحة.",
    "nav.testimonials": "آراء العملاء",
    "testi.title": "آراء العملاء",
    "testi.subtitle": "ما يقوله من عملت معهم.",
    "skills.tabSoft": "المهارات الشخصية",
    "skills.descSoft": "طريقة عملي مع الناس والمشكلات المحيطة بالبيانات.",
    "skills.comm": "التواصل",
    "skills.problem": "حل المشكلات",
    "skills.detail": "الدقة والاهتمام بالتفاصيل",
    "skills.stake": "العمل مع أصحاب المصلحة",
    "skills.present": "عرض النتائج",

    "hero.greeting": "مرحباً، أنا",
    "hero.name": "محمد رجب",
    "hero.role": "محلل بيانات",
    "hero.roleSub": "خريج الإحصاء وعلوم البيانات",
    "hero.usp": "أساعد الشركات الصغيرة على فهم سبب المشاكل في بياناتها، من خلال تحليل واضح بـ Excel و‏ SQL و‏ Python و‏ Power BI يحوّل الأرقام الخام إلى قرارات.",
    "hero.viewWork": "تصفح أعمالي",
    "hero.resume": "السيرة الذاتية",

    "about.title": "نبذة عني",
    "about.p1": "أساعد العلامات التجارية والمشروعات الصغيرة على فهم أداء أعمالها واتخاذ قرارات أفضل من خلال البيانات.",
    "about.p2": "قد تكون بيانات الأعمال مربكة في كثير من الأحيان؛ فالأرقام الخام وجداول البيانات والتقارير المعقدة تجعل من الصعب معرفة ما يحدث بالفعل داخل المشروع واستخلاص المعلومات المهمة منها.",
    "about.p3": "أعمل على تحويل البيانات الخام إلى لوحات معلومات (Dashboards) وتقارير واضحة ومنظمة وسهلة الفهم، تساعد المشروعات الصغيرة على اكتشاف الاتجاهات، وفهم أدائها، واتخاذ قرارات أكثر وعيًا.",
    "about.p4": "أقدم خدمتي وفق وعد واضح: تصميم لوحة معلومات احترافية خلال 5 أيام، مصحوبة بملخص من صفحة واحدة يوضح أهم النتائج والمؤشرات.",
    "about.p5": "أنا خريج كلية التجارة، شعبة اللغة الإنجليزية، تخصص الإحصاء وعلوم البيانات، من جامعة الزقازيق، بتقدير ممتاز مع مرتبة الشرف ومعدل تراكمي 3.88 من 4.00.",
    "about.p6": "من أبرز مشروعاتي تحليل بيانات 1,004 طلبات لتوصيل البيتزا باستخدام Excel، حيث قمت بتنظيف البيانات وتحليلها، ودراسة اتجاهات المبيعات، وتصميم لوحة معلومات تفاعلية باستخدام PivotTables والمخططات البيانية لعرض أداء المبيعات بصورة واضحة.",
    "about.p7": "كما اكتسبت خبرة تدريبية في القطاع المصرفي من خلال التدريب الصيفي بالبنك التجاري الدولي (CIB).",
    "about.p8": "أعتمد في عملي على الوضوح والبساطة وتحقيق قيمة عملية. أبدأ بتنظيم البيانات وتحليلها، ثم أحوّل النتائج إلى لوحة معلومات سهلة الاستخدام وملخص مختصر يسلط الضوء على أهم ما يحتاج المشروع إلى معرفته.",
    "about.p9": "أستهدف تسليم التقرير بالكامل خلال 5 أيام، مع التركيز على تقديم نتائج واضحة ومفيدة بعيدًا عن التعقيد والتفاصيل غير الضرورية.",
    "about.p10": "هل لديك بيانات تخص مشروعك، لكنك لا تعرف بالضبط ماذا تخبرك؟",
    "about.p11": "يسعدني التواصل معك. دعنا نحوّل بياناتك إلى معلومات واضحة يمكنك فهمها والاستفادة منها في تطوير أعمالك.",

    "edu.title": "التعليم والشهادات",
    "edu.degreeBadge": "درجة البكالوريوس",
    "edu.degree": "بكالوريوس التجارة (شعبة اللغة الإنجليزية)",
    "edu.logoAlt": "شعار جامعة الزقازيق",
    "edu.major": "التخصص: الإحصاء وعلوم البيانات",
    "edu.school": "جامعة الزقازيق، مصر",
    "edu.gpa": "التقدير: ممتاز مع مرتبة الشرف (GPA 3.88 / 4.00)",
    "edu.certBadge": "الشهادات",
    "edu.certTitle": "شهادات موثقة",
    "cert.issued": "صادر في",
    "cert.verify": "تحقق",
    "cert.preview": "معاينة",
    "cert.alx.alt": "شهادة ALX في أساسيات المسار المهني بالذكاء الاصطناعي، صادرة في 24 سبتمبر 2024",

    "skills.title": "المهارات",
    "skills.tabAnalysis": "تحليل البيانات",
    "skills.tabTools": "الأدوات",
    "skills.tabLang": "اللغات",
    "skills.descAnalysis": "الأساليب التحليلية الأساسية التي أستخدمها لتنظيف البيانات واكتشاف الأنماط وتقديم نتائج واضحة.",
    "skills.descTools": "البرامج ولغات البرمجة التي أستخدمها للاستعلام عن البيانات وتحويلها وتصويرها.",
    "skills.descLang": "اللغات التي أستخدمها في التواصل المهني وإعداد التقارير والتعاون مع العملاء.",
    "skills.stat": "التحليل الإحصائي",
    "skills.clean": "تنظيف البيانات",
    "skills.viz": "تصوير البيانات",
    "skills.quant": "التحليل الكمي",
    "skills.dash": "تقارير لوحات التحكم",
    "skills.ar": "العربية (اللغة الأم)",
    "skills.en": "الإنجليزية (B2)",
    "skills.tabExploring": "أستكشف حالياً",

    "exp.title": "الخبرات والتدريب",
    "exp.typeTraining": "تدريب",
    "exp.ntiRole": "تحليل البيانات: مسار المهارات للمحترفين المستقلين",
    "exp.ntiOrg": "المعهد القومي للاتصالات (NTI)",
    "exp.ntiDate": "قيد التنفيذ",
    "exp.ntiChallenge": "تحويل دراسة الإحصاء إلى تحليل يستفيد منه عميل العمل الحر.",
    "exp.ntiA1": "أبني مسارات تحليل متكاملة وتقارير جاهزة للعملاء.",
    "exp.ntiA2": "أطبق ممارسات بناء ملف الأعمال وعرض المشاريع.",
    "exp.ntiResult": "لا يزال قيد التنفيذ: مخرجات تحليلية موجهة للعملاء وملف أعمال منظم.",
    "exp.alxRole": "أساسيات المسار المهني بالذكاء الاصطناعي (AICE)",
    "exp.alxOrg": "ALX Africa",
    "exp.alxChallenge": "استخدام الذكاء الاصطناعي والأدوات الرقمية في العمل التحليلي والمهني.",
    "exp.alxA1": "إتمام تدريب مكثف في أساسيات الذكاء الاصطناعي والتقنيات الناشئة.",
    "exp.alxA2": "تطبيق حل المشكلات المدعوم بالذكاء الاصطناعي وتحسين الإنتاجية الرقمية.",
    "exp.alxResult": "خرجت منه بمهارات أقوى في حل المشكلات والمهارات الرقمية لوظائف البيانات.",
    "exp.googleRole": "Google Data Analytics Professional Certificate",
    "exp.googleOrg": "Google عبر منصة Coursera",
    "exp.googleChallenge": "تحويل دراسة الإحصاء إلى أدوات المحلل اليومية: جداول البيانات، و‏ SQL، وتنظيف البيانات، والتصور البصري.",
    "exp.googleA1": "دراسة الدورات بالترتيب، وحدة بعد وحدة.",
    "exp.googleA2": "التدرب على أدوات كل وحدة على مجموعات البيانات التي يوفرها البرنامج.",
    "exp.googleResult": "قيد التنفيذ. ستُضاف الشهادة ورابط التحقق عند إتمام البرنامج.",

    "price.title": "الأسعار",
    "price.intro": "ابدأ من $5. وأضف ما تحتاجه. الأسعار تبدأ من هذه الأرقام.",
    "price.from": "من",
    "price.l.basic.title": "الأساسية",
    "price.l.basic.sub": "تنظيف وترتيب شيت واحد",
    "price.l.basic.i1": "شيت واحد، حتى حوالي 5,000 صف",
    "price.l.basic.i2": "تنظيف وترتيب في Excel",
    "price.l.basic.i3": "التسليم كملف Excel",
    "price.l.basic.best": "شيت غير مرتب تحتاجه نظيفًا قبل استخدامه",
    "price.l.std.title": "القياسية",
    "price.l.std.sub": "الأساسية + لوحة معلومات تفاعلية (‎$5 + $10‎)",
    "price.l.std.i1": "كل ما في الأساسية",
    "price.l.std.i2": "لوحة معلومات تفاعلية في Excel أو Power BI",
    "price.l.std.best": "شيت واحد تريد رؤيته في رسوم واضحة",
    "price.l.pro.title": "المميزة",
    "price.l.pro.sub": "باقة لوحة معلومات كاملة، تسليم خلال 5 أيام",
    "price.l.pro.i1": "تنظيف البيانات",
    "price.l.pro.i2": "ملف Excel بعدة شيتات",
    "price.l.pro.i3": "لوحة معلومات تفاعلية",
    "price.l.pro.i4": "ملخص من صفحة واحدة للنتائج",
    "price.l.pro.best": "نشاط صغير يريد إنجاز العمل كله",
    "price.tab.data": "خدمات البيانات",
    "price.tab.design": "خدمات أخرى",
    "price.design.intro": "مواقع ولوجوهات لعلامتك، والسعر على حسب المشروع.",
    "price.design.web.title": "تصميم مواقع",
    "price.design.web.sub": "موقع نظيف يشتغل على الموبايل وبالعربي والإنجليزي",
    "price.design.web.i1": "بورتفوليو أو موقع شركة أو صفحة تعريفية",
    "price.design.web.i2": "شغال على الموبايل والكمبيوتر",
    "price.design.web.i3": "جاهز بالعربي والإنجليزي",
    "price.design.web.best": "بورتفوليو أو موقع صغير محتاج يبان بشكل محترم",
    "price.design.logo.title": "تصميم لوجو",
    "price.design.logo.sub": "لوجو بسيط لاسمك أو براندك",
    "price.design.logo.i1": "لوجو بسيط وواضح",
    "price.design.logo.i2": "ملفات جاهزة للويب والطباعة",
    "price.design.logo.i3": "بيبان واضح في أي مقاس",
    "price.design.logo.best": "براند جديد محتاج علامة يبدأ بيها",
    "price.tbd": "السعر حسب الطلب",
    "price.addons.title": "أضف إلى أي باقة",
    "price.addon.dash": "لوحة معلومات تفاعلية في Excel أو Power BI",
    "price.addon.py": "سكريبت أتمتة بلغة Python",
    "price.bestLabel": "مناسب لـ:",
    "price.ind.title": "للأفراد",
    "price.ind.sub": "مشاريع شخصية ومشاريع فردية",
    "price.biz.title": "للشركات",
    "price.biz.sub": "مشاريع الشركات والفرق",
    "price.ind.starter.title": "البداية",
    "price.ind.starter.best": "مشروع دراسي أو متابعة شخصية أو سؤال سريع عن بياناتك",
    "price.ind.starter.i1": "مجموعة بيانات واحدة (Excel أو CSV)",
    "price.ind.starter.i2": "تنظيف البيانات",
    "price.ind.starter.i3": "عدة رسوم واضحة وملخص قصير",
    "price.ind.standard.title": "القياسية",
    "price.ind.standard.best": "مشروع شخصي أو حر يحتاج لوحة معلومات متكاملة",
    "price.ind.standard.i1": "تنظيف وتحليل باستخدام Excel أو SQL أو Python",
    "price.ind.standard.i2": "لوحة معلومات تفاعلية مع فلاتر",
    "price.ind.standard.i3": "ملخص مكتوب قصير للنتائج",
    "price.ind.advanced.title": "المتقدمة",
    "price.ind.advanced.best": "مشروع أكبر لمرة واحدة ببيانات أكثر تعقيدًا",
    "price.ind.advanced.i1": "دمج عدة مصادر بيانات",
    "price.ind.advanced.i2": "تحليل أعمق مع أكثر من عرض في لوحة المعلومات",
    "price.ind.advanced.i3": "شرح واضح للنتائج",
    "price.biz.starter.title": "البداية",
    "price.biz.starter.best": "فريق صغير يحتاج تقريرًا واضحًا من بياناته",
    "price.biz.starter.i1": "مجموعة بيانات واحدة (Excel أو CSV)",
    "price.biz.starter.i2": "تنظيف البيانات",
    "price.biz.starter.i3": "تقرير واحد واضح برسوم أساسية",
    "price.biz.standard.title": "القياسية",
    "price.biz.standard.best": "نشاط يتابع المبيعات أو العمليات ويريد لوحة معلومات يستخدمها كل أسبوع",
    "price.biz.standard.i1": "تحليل مبني على أسئلة نشاطك",
    "price.biz.standard.i2": "لوحة معلومات تفاعلية يقرؤها فريقك من النظرة الأولى",
    "price.biz.standard.i3": "ملخص للنتائج لمتخذي القرار",
    "price.biz.advanced.title": "المتقدمة",
    "price.biz.advanced.best": "شركة بياناتها في أكثر من مكان وتحتاج رؤية واحدة واضحة",
    "price.biz.advanced.i1": "دمج بيانات من عدة أنظمة أو ملفات",
    "price.biz.advanced.i2": "أكثر من عرض في لوحة المعلومات لفرق مختلفة",
    "price.biz.advanced.i3": "شرح واضح للنتائج",
    "price.other.title": "متاح أيضًا",
    "price.other.logo": "تصميم الشعارات",
    "price.other.web": "تصميم المواقع",
    "price.other.note": "يُسعَّر لكل مشروع.",
    "price.custom": "لديك فكرة مختلفة؟ تواصل معي.",
    "serv.title": "الخدمات",
    "serv.incLabel": "ما تتضمنه الخدمة:",
    "serv.probLabel": "المشكلة التي تحلها:",
    "serv.resLabel": "النتيجة لك:",
    "serv.webTitle": "تصميم المواقع",
    "serv.webInc": "تصميم موقع ثابت نظيف ومتجاوب مخصص لأجهزة الكمبيوتر والهواتف.",
    "serv.webProb": "يساعد الشركات الصغيرة والأفراد على استبدال الصفحات القديمة أو غير الواضحة بحضور رقمي واضح.",
    "serv.webRes": "يفهم الزوار بسرعة من أنت، وماذا تقدم، وكيف يتواصلون معك.",
    "serv.logoTitle": "تصميم الشعارات",
    "serv.logoInc": "شعار حرفي (Monogram) أو علامة تجارية بسيطة بصيغ متجهية نظيفة.",
    "serv.logoProb": "يمنح المشاريع الجديدة أو الشركات الصغيرة هوية بصرية متسقة بدلاً من الرموز العشوائية.",
    "serv.logoRes": "علامة احترافية مميزة جاهزة للمواقع والملفات الشخصية والمستندات.",

    "proj.title": "المشاريع",
    "proj.problem": "المشكلة:",
    "proj.role": "دوري:",
    "proj.solution": "الحل:",
    "proj.tools": "الأدوات والتقنيات:",
    "proj.result": "النتيجة:",
    "proj.zoom": "اضغط للتكبير",
    "proj.github": "عرض على GitHub",
    "proj.workbook": "فتح ملف العمل",

    "contact.title": "تواصل معي",
    "contact.subtitle": "هل لديك بيانات تحتاج إلى وضوح أو فرصة عمل لمحلل بيانات؟ تواصل معي مباشرة.",
    "contact.directTitle": "التواصل المباشر",
    "contact.copy": "نسخ",
    "contact.copied": "تم النسخ!",
    "contact.whatsapp": "واتساب (+201145211875)",
    "contact.formTitle": "أرسل رسالة",
    "contact.nameLabel": "الاسم",
    "contact.emailLabel": "البريد الإلكتروني",
    "contact.msgLabel": "الرسالة",
    "contact.namePh": "اسمك",
    "contact.emailPh": "you@example.com",
    "contact.msgPh": "كيف يمكنني مساعدتك؟",
    "contact.send": "إرسال الرسالة",
    "contact.lblEmail": "البريد الإلكتروني",
    "contact.lblPhone": "الهاتف",
    "contact.lblWhatsapp": "واتساب",
    "contact.whatsappCta": "تحدث معي على واتساب",
    "contact.subjectLabel": "الموضوع",
    "contact.subjectPh": "الموضوع",
    "contact.sent": "جاري فتح تطبيق البريد الإلكتروني لإرسال الرسالة...",

    "footer.connectLabel": "لنتواصل",
    "footer.connectText": "متاح لوظائف محلل بيانات (دوام كامل أو تدريب) ولمشاريع البيانات للأعمال الصغيرة.",
    "footer.whoLabel": "من أنا",
    "footer.whoText": "أنا محمد رجب، خريج إحصاء وعلوم بيانات، وأركّز على تنظيف البيانات والتحليل الإحصائي ولوحات التحكم.",
    "footer.topAria": "العودة للأعلى",
    "footer.copy": "© 2026 محمد رجب. جميع الحقوق محفوظة."
  }
};

let currentLang = localStorage.getItem("lang") || "en";
let currentTheme = localStorage.getItem("theme") || "light";

const htmlEl = document.documentElement;
const langToggleBtn = document.getElementById("lang-toggle");
const themeToggleBtn = document.getElementById("theme-toggle");
const hamburgerBtn = document.getElementById("hamburger");
const navLinksEl = document.getElementById("nav-links");
const projectsContainer = document.getElementById("projects-container");

function applyTheme(theme) {
  currentTheme = theme;
  htmlEl.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
}

function applyLanguage(lang) {
  currentLang = lang;
  htmlEl.setAttribute("lang", lang);
  htmlEl.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
  localStorage.setItem("lang", lang);

  const dict = TRANSLATIONS[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    const key = el.getAttribute("data-i18n-alt");
    if (dict[key]) el.setAttribute("alt", dict[key]);
  });

  const bttLabel = document.querySelector(".back-to-top");
  if (bttLabel) { bttLabel.setAttribute("aria-label", dict["footer.topAria"]); bttLabel.setAttribute("title", dict["footer.topAria"]); }

  const navCloseLabel = document.getElementById("nav-close");
  if (navCloseLabel) {
    navCloseLabel.setAttribute("aria-label", lang === "ar" ? "\u0625\u063a\u0644\u0627\u0642 \u0627\u0644\u0642\u0627\u0626\u0645\u0629" : "Close menu");
  }

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key]) el.setAttribute("placeholder", dict[key]);
  });

  langToggleBtn.querySelector(".lang-label").textContent = lang === "en" ? "AR" : "EN";
  renderProjects();
  if (typeof updateSearchLang === "function") updateSearchLang();
  if (typeof renderTestimonials === "function") renderTestimonials();
  if (typeof closeSkillPop === "function") closeSkillPop(false);
}

function renderProjects() {
  if (!projectsContainer || typeof PROJECTS_DATA === "undefined") return;
  const dict = TRANSLATIONS[currentLang];

  projectsContainer.innerHTML = PROJECTS_DATA.map((p) => {
    const toolsHtml = p.tools.map((t) => `<span class="tag">${t}</span>`).join("");
    return `
      <article class="card project-card">
        <div class="project-cover-wrap" tabindex="0" role="button" aria-label="${p.imageAlt[currentLang]}">
          <img src="${p.image}" alt="${p.imageAlt[currentLang]}" class="project-cover" />
        </div>

        ${p.gallery && p.gallery.length ? `
        <div class="project-gallery">
          ${p.gallery.map((g) => `
          <div class="project-gallery-item" tabindex="0" role="button" aria-label="${g.alt[currentLang]}">
            <img src="${g.src}" alt="${g.alt[currentLang]}" loading="lazy" />
          </div>`).join("")}
        </div>` : ""}

        <div class="project-body">
          <div class="card-header">
            <span class="badge badge-cream">${p.badge[currentLang]}</span>
          </div>
          <p class="project-disclaimer">${p.disclaimer[currentLang]}</p>
          <h3 class="card-title">${p.title[currentLang]}</h3>
          <p class="project-oneliner">${p.oneLiner[currentLang]}</p>

          <div class="project-points">
            <p><strong>1. ${dict["proj.problem"]}</strong> ${p.problem[currentLang]}</p>
            <p><strong>2. ${dict["proj.role"]}</strong> ${p.role[currentLang]}</p>
            <p><strong>3. ${dict["proj.solution"]}</strong> ${p.solution[currentLang]}</p>
            <p><strong>4. ${dict["proj.tools"]}</strong></p>
            <div class="tech-tags" style="margin-top: 0.1rem; margin-bottom: 0.35rem;">${toolsHtml}</div>
            <p><strong>5. ${dict["proj.result"]}</strong> ${p.result[currentLang]}</p>
          </div>

          <p class="project-caveat">${p.caveat[currentLang]}</p>

          <div class="project-actions">
            ${p.workbookUrl ? `<a href="${p.workbookUrl}" target="_blank" rel="noopener" class="btn btn-primary">${dict["proj.workbook"]}</a>` : ""}
            <a href="${p.githubUrl}" target="_blank" rel="noopener" class="btn btn-secondary">${dict["proj.github"]}</a>
          </div>
        </div>
      </article>
    `;
  }).join("");

  document.querySelectorAll(".project-cover-wrap").forEach((wrap) => {
    const img = wrap.querySelector("img");
    const open = () => openLightbox(img.currentSrc || img.src, img.alt);
    wrap.addEventListener("click", open);
    wrap.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });

  document.querySelectorAll(".project-gallery-item").forEach((item) => {
    const img = item.querySelector("img");
    const open = () => openLightbox(img.currentSrc || img.src, img.alt);
    item.addEventListener("click", open);
    item.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });
}

// Lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxClose = document.getElementById("lightbox-close");

let lightboxReturnFocus = null;
function openLightbox(src, alt, returnTo) {
  lightboxReturnFocus = returnTo || null;
  lightboxImg.classList.toggle("lightbox-logo", src.indexOf("logo.svg") !== -1);
  lightboxImg.src = src;
  lightboxImg.alt = alt;
  lightbox.hidden = false;
  lightboxClose.focus();
}

function closeLightbox() {
  lightbox.hidden = true;
  lightboxImg.src = "";
  lightboxImg.classList.remove("lightbox-logo");
  if (lightboxReturnFocus) {
    lightboxReturnFocus.focus();
    lightboxReturnFocus = null;
  }
}

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
});

// Theme & Language Toggles
themeToggleBtn.addEventListener("click", () => {
  applyTheme(currentTheme === "light" ? "dark" : "light");
});

langToggleBtn.addEventListener("click", () => {
  applyLanguage(currentLang === "en" ? "ar" : "en");
});

// Mobile Menu
const navCloseBtn = document.getElementById("nav-close");

function closeMobileMenu() {
  navLinksEl.classList.remove("open");
  hamburgerBtn.setAttribute("aria-expanded", "false");
}

hamburgerBtn.addEventListener("click", () => {
  const isOpen = navLinksEl.classList.toggle("open");
  hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
});

if (navCloseBtn) {
  navCloseBtn.addEventListener("click", () => {
    closeMobileMenu();
    hamburgerBtn.focus();
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && navLinksEl.classList.contains("open")) {
    closeMobileMenu();
    hamburgerBtn.focus();
  }
});

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navLinksEl.classList.remove("open");
    hamburgerBtn.setAttribute("aria-expanded", "false");
  });
});

// Active Nav Highlighting on Scroll
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-link");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navLinks.forEach((l) => {
          l.classList.toggle("active", l.getAttribute("href") === `#${id}`);
        });
      }
    });
  },
  { rootMargin: "-35% 0px -55% 0px" }
);

sections.forEach((sec) => observer.observe(sec));

// Skills Tabs
const tabBtns = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");

tabBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.getAttribute("data-tab");
    tabBtns.forEach((b) => {
      b.classList.toggle("active", b === btn);
      b.setAttribute("aria-selected", String(b === btn));
    });
    tabContents.forEach((c) => {
      c.classList.toggle("active", c.id === `tab-${target}`);
    });
  });
});

// Copy Email
const copyEmailBtn = document.getElementById("copy-email");
if (copyEmailBtn) {
  copyEmailBtn.addEventListener("click", async () => {
    const email = copyEmailBtn.getAttribute("data-email");
    try {
      await navigator.clipboard.writeText(email);
      const copyLabel = copyEmailBtn.querySelector("span");
      copyLabel.textContent = TRANSLATIONS[currentLang]["contact.copied"];
      copyEmailBtn.classList.add("is-copied");
      setTimeout(() => {
        copyEmailBtn.classList.remove("is-copied");
        copyLabel.textContent = TRANSLATIONS[currentLang]["contact.copy"];
      }, 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
}

// Contact Form
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const subjectText = document.getElementById("subject").value.trim();
    const subject = encodeURIComponent(subjectText || `Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    formStatus.textContent = TRANSLATIONS[currentLang]["contact.sent"];
    window.location.href = `mailto:mahamed.ragab.ahmed@gmail.com?subject=${subject}&body=${body}`;
    contactForm.reset();
  });
}

// Scroll Reveal
const revealEls = document.querySelectorAll(".reveal");
if (revealEls.length) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  revealEls.forEach((el) => revealObserver.observe(el));
}

// Initialize
applyTheme(currentTheme);
applyLanguage(currentLang);
if (window.lucide) {
  lucide.createIcons();
}

// === Data-Analyst Motion System ===
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const navbarEl = document.getElementById("navbar");
const wavePathEl = document.getElementById("wave-path");
const waveMarkerEl = document.getElementById("wave-marker");
let waveLength = 0;

if (wavePathEl) {
  if (prefersReducedMotion) {
    wavePathEl.setAttribute("d", "M0,8 L1200,8");
  }
  waveLength = wavePathEl.getTotalLength();
  wavePathEl.style.strokeDasharray = `${waveLength}`;
  wavePathEl.style.strokeDashoffset = `${waveLength}`;
}
const navPillEl = document.getElementById("nav-pill");

function updateNavPill() {
  if (!navPillEl) return;
  const activeLink = document.querySelector(".nav-link.active");
  if (!activeLink || window.innerWidth <= 900) {
    navPillEl.style.opacity = "0";
    return;
  }
  navPillEl.style.opacity = "1";
  navPillEl.style.width = `${activeLink.offsetWidth}px`;
  navPillEl.style.transform = `translateX(${activeLink.offsetLeft}px)`;
}

function handleScrollMotion() {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  if (navbarEl) {
    navbarEl.classList.toggle("scrolled", scrollTop > 24);
  }
  if (wavePathEl && waveLength > 0) {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;
    wavePathEl.style.strokeDashoffset = `${waveLength * (1 - progress)}`;
    document.querySelectorAll(".chart-dot").forEach((dot) => {
      const at = parseFloat(dot.getAttribute("data-at"));
      dot.classList.toggle("active", progress >= at);
    });
    if (waveMarkerEl) {
      waveMarkerEl.style.insetInlineStart = (document.documentElement.dir === "rtl" || window.matchMedia("(max-width: 900px)").matches)
        ? (document.documentElement.dir === "rtl" ? `clamp(18px, ${progress * 100}%, calc(100% - 18px))` : `clamp(24px, ${progress * 100}%, calc(100% - 24px))`)
        : `${progress * 100}%`;
      waveMarkerEl.textContent = `${Math.round(progress * 100)}%`;
      waveMarkerEl.classList.toggle("idle", progress < 0.01);
    }
  }
  updateNavPill();
}

window.addEventListener("scroll", handleScrollMotion, { passive: true });
window.addEventListener("resize", updateNavPill);
handleScrollMotion();

// One-pass typing effect for Hero Role & SQL Query Window
function typeText(el, text, speed, onDone) {
  if (!el) return;
  if (prefersReducedMotion) {
    el.textContent = text;
    if (onDone) onDone();
    return;
  }
  el.textContent = "";
  let i = 0;
  const timer = setInterval(() => {
    el.textContent += text.charAt(i);
    i += 1;
    if (i >= text.length) {
      clearInterval(timer);
      if (onDone) onDone();
    }
  }, speed);
}

const roleEl = document.querySelector('.hero-role [data-i18n="hero.role"]');
if (roleEl && !prefersReducedMotion) {
  typeText(roleEl, roleEl.textContent.trim(), 55);
}

const typedSqlEl = document.getElementById("typed-sql");
const queryStatusEl = document.getElementById("query-status");
const queryResultEl = document.getElementById("query-result");
const kvRows = document.querySelectorAll(".q-kv-row");

const sqlLines = [
  `<span class="sql-kw">SELECT</span> passion, curiosity, drive`,
  `<span class="sql-kw">FROM</span> mohammed_ragab`,
  `<span class="sql-kw">WHERE</span> question = <span class="sql-str">'why?'</span>`,
  `  <span class="sql-kw">AND</span> status = <span class="sql-str">'always learning'</span>`,
  `<span class="sql-kw">ORDER BY</span> curiosity <span class="sql-kw">DESC</span>`,
  `<span class="sql-kw">LIMIT</span> <span class="sql-num">1</span>;`
];

function runCuriosityQuery() {
  if (!typedSqlEl) return;

  if (prefersReducedMotion) {
    typedSqlEl.innerHTML = sqlLines.join("\n");
    if (queryStatusEl) {
      queryStatusEl.textContent = "1 row returned";
      queryStatusEl.className = "query-status done";
      queryStatusEl.hidden = false;
    }
    if (queryResultEl) queryResultEl.hidden = false;
    kvRows.forEach((r) => { r.hidden = false; });
    return;
  }

  typedSqlEl.innerHTML = "";
  if (queryStatusEl) queryStatusEl.hidden = true;
  if (queryResultEl) queryResultEl.hidden = true;
  kvRows.forEach((r) => { r.hidden = true; });

  let lineIdx = 0;
  const lineTimer = setInterval(() => {
    typedSqlEl.innerHTML = sqlLines.slice(0, lineIdx + 1).join("\n");
    lineIdx += 1;
    if (lineIdx >= sqlLines.length) {
      clearInterval(lineTimer);
      if (queryStatusEl) {
        queryStatusEl.textContent = "Running...";
        queryStatusEl.className = "query-status running";
        queryStatusEl.hidden = false;
      }
      setTimeout(() => {
        if (queryStatusEl) {
          queryStatusEl.textContent = "1 row returned";
          queryStatusEl.className = "query-status done";
        }
        if (queryResultEl) queryResultEl.hidden = false;
        kvRows.forEach((row, idx) => {
          setTimeout(() => { row.hidden = false; }, idx * 220);
        });
        setTimeout(runCuriosityQuery, 5500);
      }, 900);
    }
  }, 260);
}

runCuriosityQuery();

// Scroll Reveal for Sections & 100ms Staggered Items
if (!prefersReducedMotion) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const sec = entry.target;
        const title = sec.querySelector(".section-title");
        if (title) title.classList.add("visible");

        const items = sec.querySelectorAll(".card, .skill-pill, .contact-link");
        items.forEach((item, idx) => {
          item.style.transitionDelay = `${Math.min(idx * 100, 600)}ms`;
          item.classList.add("visible");
        });
        sectionObserver.unobserve(sec);
      });
    },
    { threshold: 0.05, rootMargin: "0px 0px -40px 0px" }
  );

  document.querySelectorAll("main section:not(#home)").forEach((sec) => {
    sec.querySelectorAll(".card, .skill-pill, .contact-link").forEach((item) => {
      item.classList.add("reveal-item");
    });
    sectionObserver.observe(sec);
  });
} else {
  document.querySelectorAll(".section-title.reveal, .reveal-item").forEach((el) => {
    el.classList.add("visible");
  });
}


// === On-page search (client-side, no backend) ===
var searchToggleBtn = document.getElementById("search-toggle");
var searchPanel = document.getElementById("search-panel");
var searchInput = document.getElementById("search-input");
var searchResultsEl = document.getElementById("search-results");
var searchStatusEl = document.getElementById("search-status");
const SEARCH_MAX_RESULTS = 8;
let searchHits = [];
let searchActive = 0;
let searchFlashTimer = null;

function searchNormalize(str) {
  // Returns the normalised string and a map from each normalised index back to the original index.
  let out = "";
  const map = [];
  let lastSpace = true;
  for (let i = 0; i < str.length; i++) {
    let ch = str[i];
    if (/[\u064B-\u065F\u0670\u0640\u200B-\u200F\u202A-\u202E\u2066-\u2069]/.test(ch)) continue;
    if (/\s/.test(ch)) {
      if (lastSpace) continue;
      out += " ";
      map.push(i);
      lastSpace = true;
      continue;
    }
    lastSpace = false;
    ch = ch.toLowerCase();
    if ("\u0623\u0625\u0622\u0671".includes(ch)) ch = "\u0627";
    else if (ch === "\u0649") ch = "\u064A";
    else if (ch === "\u0629") ch = "\u0647";
    out += ch;
    map.push(i);
  }
  return { text: out, map };
}

function searchBlocks() {
  const blocks = [];
  const seen = new Set();
  document.querySelectorAll("main section[id]").forEach((sec) => {
    const walker = document.createTreeWalker(sec, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (!node.nodeValue.trim()) continue;
      let el = node.parentElement;
      if (!el || el.closest("script, style, svg, form, button, .btn, .hero-visual, [hidden]")) continue;
      while (el && el !== sec && getComputedStyle(el).display === "inline") el = el.parentElement;
      if (!el || el === sec || seen.has(el)) continue;
      seen.add(el);
      blocks.push({ el, sec });
    }
  });
  return blocks;
}

function searchSectionLabel(sec) {
  const link = document.querySelector('.nav-link[href="#' + sec.id + '"]');
  if (link) return link.textContent.trim();
  const title = sec.querySelector(".section-title, h2");
  return title ? title.textContent.replace(/\s+/g, " ").trim() : sec.id;
}

function runSearch(query) {
  const dict = TRANSLATIONS[currentLang];
  const q = searchNormalize(query).text.trim();
  searchHits = [];
  searchActive = 0;
  searchResultsEl.textContent = "";
  searchInput.removeAttribute("aria-activedescendant");
  if (q.length < 2) {
    searchStatusEl.textContent = dict["search.hint"];
    searchInput.setAttribute("aria-expanded", "false");
    return;
  }
  const terms = q.split(" ");
  const found = [];
  searchBlocks().forEach((b, order) => {
    const raw = b.el.textContent;
    const norm = searchNormalize(raw);
    if (!terms.every((t) => norm.text.includes(t))) return;
    const isHeading = /^H[1-4]$/.test(b.el.tagName) || b.el.classList.contains("card-title") || b.el.classList.contains("cert-name");
    found.push({ b, raw, norm, order, score: (isHeading ? 2 : 0) + (norm.text.startsWith(terms[0]) ? 1 : 0) });
  });
  found.sort((a, b) => b.score - a.score || a.order - b.order);
  searchHits = found.slice(0, SEARCH_MAX_RESULTS);
  if (!searchHits.length) {
    searchStatusEl.textContent = dict["search.none"];
    searchInput.setAttribute("aria-expanded", "false");
    return;
  }
  searchStatusEl.textContent = "";
  searchInput.setAttribute("aria-expanded", "true");
  searchHits.forEach((hit, i) => {
    const li = document.createElement("li");
    li.id = "search-opt-" + i;
    li.className = "search-result" + (i === 0 ? " active" : "");
    li.setAttribute("role", "option");
    li.setAttribute("aria-selected", i === 0 ? "true" : "false");
    const where = document.createElement("span");
    where.className = "search-result-where";
    where.textContent = searchSectionLabel(hit.b.sec);
    const text = document.createElement("span");
    text.className = "search-result-text";
    // Snippet around the first match, with every term marked.
    const first = Math.min(...terms.map((t) => hit.norm.text.indexOf(t)));
    const startN = Math.max(0, first - 28);
    const start = hit.norm.map[startN] || 0;
    const end = Math.min(hit.raw.length, start + 110);
    const snippet = hit.raw.slice(start, end);
    const snipNorm = searchNormalize(snippet);
    const ranges = [];
    terms.forEach((t) => {
      let from = 0;
      let idx;
      while ((idx = snipNorm.text.indexOf(t, from)) !== -1) {
        ranges.push([snipNorm.map[idx], (snipNorm.map[idx + t.length - 1] ?? snippet.length - 1) + 1]);
        from = idx + t.length;
      }
    });
    ranges.sort((a, b) => a[0] - b[0]);
    let cursor = 0;
    if (start > 0) text.appendChild(document.createTextNode("\u2026"));
    ranges.forEach(([a, b]) => {
      if (b <= cursor) return;
      const from = Math.max(a, cursor);
      if (from > cursor) text.appendChild(document.createTextNode(snippet.slice(cursor, from)));
      const mark = document.createElement("mark");
      mark.textContent = snippet.slice(from, b);
      text.appendChild(mark);
      cursor = b;
    });
    if (cursor < snippet.length) text.appendChild(document.createTextNode(snippet.slice(cursor)));
    if (end < hit.raw.length) text.appendChild(document.createTextNode("\u2026"));
    li.appendChild(where);
    li.appendChild(text);
    li.addEventListener("mousedown", (e) => e.preventDefault());
    li.addEventListener("click", () => pickSearchHit(i));
    searchResultsEl.appendChild(li);
  });
  searchInput.setAttribute("aria-activedescendant", "search-opt-0");
}

function setSearchActive(i) {
  if (!searchHits.length) return;
  searchActive = (i + searchHits.length) % searchHits.length;
  [...searchResultsEl.children].forEach((li, idx) => {
    const on = idx === searchActive;
    li.classList.toggle("active", on);
    li.setAttribute("aria-selected", on ? "true" : "false");
    if (on) li.scrollIntoView({ block: "nearest" });
  });
  searchInput.setAttribute("aria-activedescendant", "search-opt-" + searchActive);
}

function openSearch() {
  closeMobileMenu();
  searchPanel.hidden = false;
  searchToggleBtn.setAttribute("aria-expanded", "true");
  runSearch(searchInput.value);
  searchInput.focus();
}

function closeSearch(returnFocus) {
  if (searchPanel.hidden) return;
  searchPanel.hidden = true;
  searchToggleBtn.setAttribute("aria-expanded", "false");
  if (returnFocus) searchToggleBtn.focus();
}

function pickSearchHit(i) {
  const hit = searchHits[i];
  if (!hit) return;
  const el = hit.b.el;
  // Make sure scroll-reveal items are visible so the target is not stuck at opacity 0.
  for (let n = el; n && n !== document.body; n = n.parentElement) {
    if (n.classList && (n.classList.contains("reveal") || n.classList.contains("reveal-item"))) n.classList.add("visible");
  }
  const title = hit.b.sec.querySelector(".section-title");
  if (title) title.classList.add("visible");
  closeSearch(false);
  const navbar = document.getElementById("navbar");
  const offset = (navbar ? navbar.getBoundingClientRect().height : 70) + 28;
  const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - offset);
  window.scrollTo({ top, behavior: prefersReducedMotion ? "auto" : "smooth" });
  document.querySelectorAll(".search-hit").forEach((n) => n.classList.remove("search-hit"));
  clearTimeout(searchFlashTimer);
  void el.offsetWidth;
  el.classList.add("search-hit");
  searchFlashTimer = setTimeout(() => el.classList.remove("search-hit"), 2800);
}

function updateSearchLang() {
  if (!searchToggleBtn) return;
  const dict = TRANSLATIONS[currentLang];
  searchToggleBtn.setAttribute("aria-label", dict["search.label"]);
  searchToggleBtn.setAttribute("title", dict["search.label"]);
  searchInput.setAttribute("aria-label", dict["search.label"]);
  searchResultsEl.setAttribute("aria-label", dict["search.label"]);
  if (!searchPanel.hidden) runSearch(searchInput.value);
}

if (searchToggleBtn && searchPanel && searchInput) {
  updateSearchLang();
  searchToggleBtn.addEventListener("click", () => {
    if (searchPanel.hidden) openSearch();
    else closeSearch(true);
  });
  searchInput.addEventListener("input", () => runSearch(searchInput.value));
  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      closeSearch(true);
    } else if (e.key === "Enter") {
      e.preventDefault();
      pickSearchHit(searchActive);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setSearchActive(searchActive + 1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSearchActive(searchActive - 1);
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !searchPanel.hidden) closeSearch(true);
  });
  document.addEventListener("click", (e) => {
    if (searchPanel.hidden) return;
    if (searchPanel.contains(e.target) || searchToggleBtn.contains(e.target)) return;
    closeSearch(false);
  });
  hamburgerBtn.addEventListener("click", () => closeSearch(false));
}


// === Skill and tool popups ===
var SKILL_INFO = {
  stat: {
    en: "Using summary numbers, distributions and tests to find out what the data really says, instead of guessing. This is what my Statistics and Data Science degree focused on.",
    ar: "استخدام الأرقام الملخِّصة والتوزيعات والاختبارات لمعرفة ما تقوله البيانات فعلاً بدل التخمين. وهذا ما ركّزت عليه دراستي في الإحصاء وعلوم البيانات."
  },
  clean: {
    en: "Fixing duplicates, blanks, wrong types and inconsistent entries before any analysis. I started with this on the 1,004 pizza delivery orders in my Excel project.",
    ar: "إصلاح التكرار والخانات الفارغة وأنواع البيانات الخاطئة والإدخالات غير المتسقة قبل أي تحليل. بدأت بذلك مع 1,004 طلب توصيل بيتزا في مشروعي على Excel."
  },
  viz: {
    en: "Turning numbers into charts that make one point clearly. In my Excel dashboard I used line, bar, clustered and pie charts.",
    ar: "تحويل الأرقام إلى رسوم بيانية توصل فكرة واحدة بوضوح. في لوحتي على Excel استخدمت الرسوم الخطية والعمودية والعمودية المجمّعة والدائرية."
  },
  quant: {
    en: "Answering business questions with numbers: totals, averages, growth and comparisons, such as how sales moved from month to month.",
    ar: "الإجابة عن أسئلة العمل بالأرقام: المجاميع والمتوسطات والنمو والمقارنات، مثل تتبّع حركة المبيعات من شهر إلى آخر."
  },
  dash: {
    en: "Putting the key charts and figures on one page so a reader sees performance at a glance. My Pizza Delivery Sales Dashboard is built this way in Excel.",
    ar: "جمع أهم الرسوم والأرقام في صفحة واحدة ليرى القارئ الأداء بنظرة سريعة. لوحة مبيعات توصيل البيتزا الخاصة بي مبنية بهذه الطريقة في Excel."
  },
  excel: {
    en: "Spreadsheet software for cleaning, summarising and charting data. PivotTables group and total data quickly, and Pivot Charts plot the result. It is the tool behind my main project.",
    ar: "برنامج جداول لتنظيف البيانات وتلخيصها ورسمها. الجداول المحورية (PivotTables) تجمّع البيانات وتجمع أرقامها بسرعة، والمخططات المحورية تعرض النتيجة بيانياً. وهو الأداة وراء مشروعي الرئيسي."
  },
  powerbi: {
    en: "Microsoft's tool for turning data into interactive reports and dashboards, where readers can filter and click through the numbers. I have working knowledge of it.",
    ar: "أداة من مايكروسوفت لتحويل البيانات إلى تقارير ولوحات تفاعلية، يستطيع القارئ فيها التصفية والتنقل بين الأرقام. لدي معرفة عملية بها."
  },
  sql: {
    en: "The language for asking a database questions: selecting, filtering, joining and summarising rows in tables. I have working knowledge of it.",
    ar: "اللغة التي نسأل بها قواعد البيانات: اختيار الصفوف وتصفيتها وربطها وتلخيصها من الجداول. لدي معرفة عملية بها."
  },
  mysql: {
    en: "A free, open-source relational database that stores data in tables and is queried with SQL. It is one of the databases I list in my tools.",
    ar: "نظام قواعد بيانات علائقية مجاني ومفتوح المصدر، يخزّن البيانات في جداول ويُستعلم عنه بلغة SQL. وهو من قواعد البيانات المذكورة ضمن أدواتي."
  },
  sqlserver: {
    en: "Microsoft's relational database system, queried with T-SQL, its version of SQL. It is one of the databases I list in my tools.",
    ar: "نظام قواعد البيانات العلائقية من مايكروسوفت، يُستعلم عنه بلغة T-SQL وهي نسخته من SQL. وهو من قواعد البيانات المذكورة ضمن أدواتي."
  },
  python: {
    en: "A programming language for data work. pandas cleans and reshapes tables, and Matplotlib draws charts from them. I have working knowledge of both.",
    ar: "لغة برمجة لأعمال البيانات. مكتبة pandas تنظّف الجداول وتعيد تشكيلها، ومكتبة Matplotlib ترسم منها المخططات. لدي معرفة عملية بالاثنتين."
  },
  ar: {
    en: "My first language, so I can explain data and results to Arabic-speaking clients without translation.",
    ar: "لغتي الأولى، فأستطيع شرح البيانات والنتائج للعملاء الناطقين بالعربية دون ترجمة."
  },
  en: {
    en: "Upper-intermediate level. My degree was taught in the English section, and I read and write analysis and reports in English.",
    ar: "مستوى فوق المتوسط. درست في القسم الإنجليزي بكلية التجارة، وأقرأ التحليلات والتقارير وأكتبها بالإنجليزية."
  },
  comm: {
    en: "Explaining numbers in plain words, in Arabic or English, so someone who is not a data person can act on them. It is the idea behind my About section: clear analysis people can use.",
    ar: "شرح الأرقام بكلمات بسيطة، بالعربية أو الإنجليزية، ليتمكن من ليس متخصصاً في البيانات من التصرف بناءً عليها. وهذه فكرة قسم «نبذة عني»: تحليل واضح يستفيد منه الناس."
  },
  problem: {
    en: "Starting from the question behind the data, such as why deliveries run late, then breaking it into steps I can check.",
    ar: "أبدأ من السؤال الذي تقف خلفه البيانات، مثل سبب تأخر التوصيل، ثم أقسّمه إلى خطوات يمكن التحقق منها."
  },
  detail: {
    en: "Checking the data before trusting it: duplicates, blanks and totals that do not add up. A small error in a dataset can change the whole result.",
    ar: "أفحص البيانات قبل الوثوق بها: التكرار والخانات الفارغة والمجاميع التي لا تتطابق. فخطأ صغير في البيانات قد يغيّر النتيجة كلها."
  },
  stake: {
    en: "Asking what decision the client or manager needs to make before I build anything, then keeping the report focused on it.",
    ar: "أسأل أولاً عن القرار الذي يحتاج العميل أو المدير إلى اتخاذه قبل أن أبني أي شيء، ثم أُبقي التقرير مركّزاً عليه."
  },
  agentic: {
    en: "AI systems that can plan a few steps and use tools on their own to finish a task, instead of only answering one question at a time. I am learning how they work.",
    ar: "أنظمة ذكاء اصطناعي تستطيع التخطيط لعدة خطوات واستخدام أدوات بنفسها لإنجاز مهمة، بدل الإجابة عن سؤال واحد في كل مرة. أتعلّم كيف تعمل."
  },
  automation: {
    en: "Setting up repetitive work, such as data collection or report updates, to run by itself so it saves time and avoids manual mistakes. I am learning how to apply it to analysis work.",
    ar: "ضبط الأعمال المتكررة، مثل جمع البيانات أو تحديث التقارير، لتعمل تلقائياً فتوفّر الوقت وتقلّل الأخطاء اليدوية. أتعلّم كيف أطبّقها في أعمال التحليل."
  },
  tableau: {
    en: "A data visualization tool for building interactive charts and dashboards from datasets. I am learning it as another way to present findings.",
    ar: "أداة لتصوير البيانات تُستخدم لبناء رسوم ولوحات تحكم تفاعلية من مجموعات البيانات. أتعلّمها كطريقة إضافية لعرض النتائج."
  },
  pyviz: {
    en: "NumPy is a Python library for fast math on arrays of numbers. Seaborn is a Python library for drawing statistical charts. I am learning both.",
    ar: "NumPy مكتبة بايثون لإجراء العمليات الحسابية بسرعة على مصفوفات الأرقام. وSeaborn مكتبة بايثون لرسم المخططات الإحصائية. أتعلّم كليهما."
  },
  present: {
    en: "Ending an analysis with a clear message: what happened, why it matters, and what to do next.",
    ar: "أنهي كل تحليل برسالة واضحة: ماذا حدث، ولماذا يهم، وماذا نفعل بعد ذلك."
  }
};

var skillPopEl = document.getElementById("skill-pop");
var skillPopTitleEl = document.getElementById("skill-pop-title");
var skillPopBodyEl = document.getElementById("skill-pop-body");
var skillPopOwner = null;

function closeSkillPop(returnFocus) {
  if (!skillPopEl || skillPopEl.hidden) return;
  skillPopEl.hidden = true;
  if (skillPopOwner) {
    skillPopOwner.setAttribute("aria-expanded", "false");
    skillPopOwner.removeAttribute("aria-describedby");
    if (returnFocus) skillPopOwner.focus();
  }
  skillPopOwner = null;
}

function openSkillPop(pill) {
  const info = SKILL_INFO[pill.getAttribute("data-skill")];
  if (!info || !skillPopEl) return;
  if (skillPopOwner && skillPopOwner !== pill) skillPopOwner.setAttribute("aria-expanded", "false");
  skillPopOwner = pill;
  skillPopTitleEl.textContent = pill.textContent.replace(/\s+/g, " ").trim();
  skillPopBodyEl.textContent = info[currentLang] || info.en;
  skillPopEl.hidden = false;
  skillPopEl.setAttribute("aria-labelledby", "skill-pop-title");
  pill.setAttribute("aria-expanded", "true");
  pill.setAttribute("aria-describedby", "skill-pop-body");
  positionSkillPop();
}

function positionSkillPop() {
  if (!skillPopOwner || skillPopEl.hidden) return;
  const panel = skillPopEl.parentElement.getBoundingClientRect();
  const pill = skillPopOwner.getBoundingClientRect();
  const width = Math.min(320, panel.width - 16);
  skillPopEl.style.width = width + "px";
  let left = pill.left - panel.left;
  left = Math.max(8, Math.min(left, panel.width - width - 8));
  skillPopEl.style.left = left + "px";
  skillPopEl.style.top = pill.bottom - panel.top + 10 + "px";
  const arrow = Math.max(14, Math.min(pill.left - panel.left + pill.width / 2 - left, width - 14));
  skillPopEl.style.setProperty("--arrow-x", arrow + "px");
}

if (skillPopEl) {
  document.querySelectorAll(".skill-pill[data-skill]").forEach((pill) => {
    pill.addEventListener("click", () => {
      if (skillPopOwner === pill && !skillPopEl.hidden) closeSkillPop(false);
      else openSkillPop(pill);
    });
    pill.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        pill.click();
      }
    });
  });
  document.addEventListener("click", (e) => {
    if (skillPopEl.hidden) return;
    if (skillPopEl.contains(e.target) || (skillPopOwner && skillPopOwner.contains(e.target))) return;
    closeSkillPop(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !skillPopEl.hidden) closeSkillPop(true);
  });
  document.querySelectorAll(".tab-btn").forEach((btn) => btn.addEventListener("click", () => closeSkillPop(false)));
  window.addEventListener("resize", positionSkillPop);
}

// === Testimonials (rendered from testimonials.js) ===
function renderTestimonials() {
  const section = document.getElementById("testimonials");
  const container = document.getElementById("testimonials-container");
  const navLink = document.getElementById("nav-testimonials");
  const contactTitle = document.querySelector("#contact .section-title");
  if (!section || !container) return;
  const list = typeof TESTIMONIALS_DATA !== "undefined" && Array.isArray(TESTIMONIALS_DATA) ? TESTIMONIALS_DATA : [];
  const has = list.length > 0;
  section.hidden = !has;
  if (navLink) navLink.hidden = !has;
  if (contactTitle) contactTitle.setAttribute("data-num", has ? "08" : "07");
  container.textContent = "";
  const pick = (v) => (v && typeof v === "object" ? v[currentLang] || v.en || v.ar || "" : v || "");
  list.forEach((t) => {
    const quote = pick(t.quote);
    const name = pick(t.name);
    if (!quote || !name) return;
    const card = document.createElement("figure");
    card.className = "card testimonial-card reveal-item visible";
    const bq = document.createElement("blockquote");
    bq.className = "testimonial-quote";
    bq.setAttribute("dir", "auto");
    bq.textContent = quote;
    const cap = document.createElement("figcaption");
    cap.className = "testimonial-who";
    if (t.photo && /^[\w./-]+$/.test(t.photo)) {
      const img = document.createElement("img");
      img.className = "testimonial-photo";
      img.src = t.photo;
      img.alt = name;
      img.width = 48;
      img.height = 48;
      img.loading = "lazy";
      cap.appendChild(img);
    }
    const text = document.createElement("span");
    text.className = "testimonial-text";
    const nameEl = document.createElement(t.link && /^https?:\/\//.test(t.link) ? "a" : "strong");
    nameEl.className = "testimonial-name";
    nameEl.textContent = name;
    if (nameEl.tagName === "A") {
      nameEl.href = t.link;
      nameEl.target = "_blank";
      nameEl.rel = "noopener noreferrer";
    }
    text.appendChild(nameEl);
    const role = pick(t.role);
    if (role) {
      const roleEl = document.createElement("span");
      roleEl.className = "testimonial-role";
      roleEl.textContent = role;
      text.appendChild(roleEl);
    }
    cap.appendChild(text);
    card.appendChild(bq);
    card.appendChild(cap);
    container.appendChild(card);
  });
}
renderTestimonials();

// Logo: opens the enlarged logo in the shared lightbox (no navigation, no layout shift).
// Back to top: smooth scroll to the top of the page.
(function () {
  const logo = document.querySelector(".nav-logo");
  if (logo) {
    logo.addEventListener("click", (e) => {
      e.preventDefault();
      closeMobileMenu();
      if (typeof closeSearch === "function") closeSearch(false);
      openLightbox("assets/logo.svg", "Mohammed Ragab logo", logo);
    });
  }
  const btt = document.querySelector(".back-to-top");
  if (btt) {
    btt.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }
})();


// === Intro: header logo builds itself, then flies into the navbar ===
(function () {
  const root = document.documentElement;
  const intro = document.getElementById("intro");
  if (!intro) return;
  if (!root.classList.contains("intro-on")) { intro.remove(); return; }
  const logo = document.getElementById("intro-logo");
  const text = document.getElementById("intro-text");
  const dict = (typeof TRANSLATIONS !== "undefined" && TRANSLATIONS[currentLang]) || {};
  if (dict["hero.name"]) document.getElementById("intro-name").textContent = dict["hero.name"];
  if (dict["hero.role"]) document.getElementById("intro-role").textContent = dict["hero.role"];
  let finished = false;
  function finish() {
    if (finished) return;
    finished = true;
    root.classList.add("intro-done");
    root.classList.remove("intro-on");
    intro.remove();
  }
  function land() {
    if (finished) return;
    const target = document.querySelector(".nav-logo img");
    const from = logo.getBoundingClientRect();
    text.classList.add("hide");
    if (target) {
      const to = target.getBoundingClientRect();
      const s = to.width / from.width;
      logo.style.transformOrigin = "0 0";
      logo.style.transform = "translate(0,0)";
      logo.getBoundingClientRect();
      logo.classList.add("fly");
      logo.style.transform = "translate(" + (to.left - from.left) + "px," + (to.top - from.top) + "px) scale(" + s + ")";
    }
    setTimeout(() => { root.classList.add("intro-done"); intro.classList.add("leaving"); }, 850);
    setTimeout(finish, 1750);
  }
  const t = setTimeout(land, 2300);
  function skip() { clearTimeout(t); finish(); }
  intro.addEventListener("click", skip);
  window.addEventListener("keydown", skip, { once: true });
  setTimeout(finish, 6000);
})();

// === Custom cursor: dot + trailing ring, fine pointers only ===
(function () {
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!fine || prefersReducedMotion) return;
  const root = document.documentElement;
  const dot = document.createElement("div");
  const ring = document.createElement("div");
  dot.className = "cur-dot"; ring.className = "cur-ring";
  dot.setAttribute("aria-hidden", "true"); ring.setAttribute("aria-hidden", "true");
  document.body.append(ring, dot);
  let x = -100, y = -100, rx = -100, ry = -100, started = false;
  const HOT = "a, button, [role='button'], summary, label, .skill-pill, .nav-logo, .project-card";
  const TXT = "input, textarea, select, [contenteditable='true']";
  window.addEventListener("mousemove", (e) => {
    x = e.clientX; y = e.clientY;
    if (!started) { started = true; rx = x; ry = y; root.classList.add("has-cursor", "cur-live"); }
    dot.style.transform = "translate(" + x + "px," + y + "px)";
    const el = e.target instanceof Element ? e.target : null;
    const hot = !!(el && el.closest(HOT));
    const txt = !!(el && el.closest(TXT));
    dot.classList.toggle("hot", hot); ring.classList.toggle("hot", hot);
    dot.classList.toggle("text", txt); ring.classList.toggle("text", txt);
  }, { passive: true });
  window.addEventListener("mousedown", () => ring.classList.add("down"));
  window.addEventListener("mouseup", () => ring.classList.remove("down"));
  document.addEventListener("mouseleave", () => root.classList.remove("cur-live"));
  document.addEventListener("mouseenter", () => { if (started) root.classList.add("cur-live"); });
  (function tick() {
    rx += (x - rx) * 0.18; ry += (y - ry) * 0.18;
    ring.style.transform = "translate(" + rx + "px," + ry + "px)";
    requestAnimationFrame(tick);
  })();
})();

/* Services tabs: data / design */
(function () {
  function initPriceTabs() {
    var tabs = document.querySelectorAll(".price-tab");
    var panels = document.querySelectorAll(".price-panel");
    if (!tabs.length || !panels.length) return;
    tabs.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = "panel-" + btn.getAttribute("data-tab");
        tabs.forEach(function (b) {
          var on = b === btn;
          b.classList.toggle("active", on);
          b.setAttribute("aria-selected", on ? "true" : "false");
        });
        panels.forEach(function (p) {
          var on = p.id === target;
          p.classList.toggle("active", on);
          if (on) {
            p.querySelectorAll(".reveal-item").forEach(function (el) {
              el.classList.add("visible");
            });
          }
        });
      });
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPriceTabs);
  } else {
    initPriceTabs();
  }
})();

/* Certificate preview: opens the ALX certificate in the shared lightbox */
(function () {
  function initCertPreview() {
    var items = document.querySelectorAll(".cert-item-wide");
    if (!items.length || typeof openLightbox !== "function") return;
    items.forEach(function (item) {
      item.addEventListener("click", function (e) {
        if (e.target.closest("a")) return;
        var img = item.querySelector("img.cert-thumb");
        var trigger = item.querySelector(".cert-open") || item;
        openLightbox(
          "assets/cert-alx-aice.webp",
          img ? img.alt : "ALX certificate for AI Career Essentials",
          trigger
        );
      });
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCertPreview);
  } else {
    initCertPreview();
  }
})();
