// Projects data file - add new projects to this array
const PROJECTS_DATA = [
  {
    id: "pizza-delivery-dashboard",
    badge: {
      en: "Concept Work",
      ar: "عمل تجريبي"
    },
    disclaimer: {
      en: "Concept Work - Created as a practice project to demonstrate my skills.",
      ar: "عمل تجريبي - تم إنشاؤه كمشروع تدريبي لعرض مهاراتي."
    },
    title: {
      en: "Pizza Delivery Performance Dashboard",
      ar: "لوحة تحكم أداء توصيل البيتزا"
    },
    oneLiner: {
      en: "Why are some pizza deliveries late? An Excel analysis of 1,004 orders.",
      ar: "لماذا تتأخر بعض طلبات توصيل البيتزا؟ تحليل باستخدام Excel لـ 1,004 طلب."
    },
    image: "assets/pizza-dashboard.jpg",
    imageAlt: {
      en: "Pizza Delivery Performance Dashboard built in Excel",
      ar: "لوحة تحكم أداء توصيل البيتزا مبنية باستخدام Excel"
    },
    problem: {
      en: "About 1 in 5 pizza deliveries (20.9%) arrived late, defined as over 30 minutes. The question was what drives the delays: distance, traffic, pizza size or restaurant.",
      ar: "حوالي 1 من كل 5 طلبات بيتزا (20.9%) وصلت متأخرة (أكثر من 30 دقيقة). كان السؤال: ما الذي يسبب التأخير — المسافة، حركة المرور، حجم البيتزا أم المطعم؟"
    },
    role: {
      en: "Did the whole project alone: data cleaning, analysis, PivotTables and the dashboard.",
      ar: "قمت بالمشروع بالكامل بمفردي: تنظيف البيانات، التحليل، الجداول المحورية (PivotTables) ولوحة التحكم."
    },
    solution: {
      en: "Cleaned and prepared the 1,004-order dataset (no missing values or duplicate order IDs found; state names mapped; added helper columns such as delay in minutes, late flag, delivery efficiency (min/km), order hour/month, weekend and payment category). Built PivotTables (grouped by distance band, traffic level, pizza size, restaurant, state, payment method, order hour and month/year) and an interactive Excel dashboard with KPI cards, 4 charts and slicers (restaurant, year).",
      ar: "تنظيف وتجهيز مجموعة بيانات تضم 1,004 طلب (لم يتم العثور على قيم مفقودة أو معرفات طلبات مكررة؛ توحيد أسماء الولايات؛ إضافة أعمدة مساعدة مثل التأخير بالدقائق، مؤشر التأخير، كفاءة التوصيل (دقيقة/كم)، ساعة/شهر الطلب، عطلة نهاية الأسبوع وفئة الدفع). بناء جداول محورية (مجمعة حسب نطاق المسافة، مستوى المرور، حجم البيتزا، المطعم، الولاية، طريقة الدفع، ساعة الطلب والشهر/السنة) ولوحة تحكم تفاعلية في Excel مع بطاقات KPI و4 رسوم بيانية ومقسمات (Slicers) للمطعم والسنة."
    },
    tools: [
      "Excel",
      "PivotTables",
      "Pivot Charts",
      "Slicers",
      "Excel Formulas",
      "Data Cleaning",
      "Dashboard Design"
    ],
    result: {
      en: "20.9% of orders were late; average delivery 29.5 min over an average 4.9 km. Lateness rises sharply with distance: 0% of orders under 4 km, 9% at 4-6 km, 32% at 6-8 km, and 100% over 8 km (114 orders). 78.1% of all late deliveries were on trips over 6 km. Under high traffic 50% of orders were late, versus 11% under medium traffic and under 1% under low traffic; but traffic is tied to distance (high-traffic orders average 6.5 km vs 3.2 km in low traffic), so distance is the main driver. Larger pizzas are late more often: Small 2%, Medium 9%, Large 35%, XLarge 41%. Peak-hour orders: 22% late vs 2% off-peak (only 55 of the 1,004 orders were off-peak).",
      ar: "تأخر 20.9% من الطلبات؛ متوسط التوصيل 29.5 دقيقة لمسافة متوسطة 4.9 كم. يرتفع التأخير بشكل حاد مع المسافة: 0% للطلبات أقل من 4 كم، 9% بين 4-6 كم، 32% بين 6-8 كم، و100% لأكثر من 8 كم (114 طلباً). 78.1% من جميع الطلبات المتأخرة كانت لرحلات تزيد عن 6 كم. في حركة المرور الكثيفة تأخر 50% من الطلبات مقابل 11% في المتوسطة وأقل من 1% في الخفيفة؛ لكن المرور مرتبط بالمسافة (متوسط مسافة المرور الكثيف 6.5 كم مقابل 3.2 كم في الخفيف)، لذا المسافة هي المحرك الرئيسي. البيتزا الأكبر تتأخر أكثر: الصغير 2%، الوسط 9%، الكبير 35%، الكبير جداً 41%. طلبات ساعات الذروة: 22% متأخرة مقابل 2% خارج الذروة (55 طلباً فقط من أصل 1,004 كانت خارج الذروة)."
    },
    caveat: {
      en: "All 2026 orders have exactly 30 min delivery time, so 2026 is not comparable; findings describe this dataset only.",
      ar: "جميع طلبات 2026 لها وقت توصيل 30 دقيقة بالضبط، لذا لا يمكن مقارنة 2026؛ النتائج تصف مجموعة البيانات هذه فقط."
    },
    githubUrl: "https://github.com/mohammedragab3575-pixel/pizza-delivery-performance-dashboard",
    workbookUrl: "https://drive.google.com/file/d/1AyV2ZL1PW6mmNChnUgJaIQvgN21YKMu6/view"
  }
];
