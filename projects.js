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
  },
  {
    id: "used-car-sales-analysis",
    badge: {
      en: "Practice Project",
      ar: "مشروع تدريبي"
    },
    disclaimer: {
      en: "Practice Project - My first Python project: a full analysis of a 10,000-row used-car sales dataset.",
      ar: "مشروع تدريبي - أول مشروع بايثون لي: تحليل كامل لمجموعة بيانات مبيعات سيارات مستعملة تضم 10,000 صف."
    },
    title: {
      en: "Used-Car Sales Analysis in Python",
      ar: "تحليل مبيعات السيارات المستعملة باستخدام Python"
    },
    oneLiner: {
      en: "Only 21.66% of 10,000 cars ever sold. A Python analysis of a used-car sales dataset.",
      ar: "21.66% فقط من 10,000 سيارة تم بيعها. تحليل باستخدام Python لمجموعة بيانات مبيعات سيارات مستعملة."
    },
    image: "assets/used-car-inventory-flow.png",
    imageAlt: {
      en: "Inventory flow: cars bought versus sold every year, with the stock still held",
      ar: "حركة المخزون: السيارات المشتراة مقابل المبيعة كل عام، مع المخزون المتبقي"
    },
    gallery: [
      {
        src: "assets/used-car-discount-vs-profit.png",
        alt: {
          en: "Discount versus profit per sale, correlation -0.88",
          ar: "الخصم مقابل الربح لكل عملية بيع، معامل الارتباط -0.88"
        }
      },
      {
        src: "assets/used-car-profit-breakdown.png",
        alt: {
          en: "Where the gross profit goes: gross profit, commission paid, net for the shop",
          ar: "أين يذهب الربح الإجمالي: الربح الإجمالي، العمولة المدفوعة، الصافي للمحل"
        }
      }
    ],
    problem: {
      en: "A used-car dealership's 10,000-row sales dataset. The averages hid the real story: only 21.66% of the cars ever sold, and 44.6% of the sales that did happen lost money. The first thing the data showed was a data-quality problem: 213 cars were recorded as sold before they were bought.",
      ar: "مجموعة بيانات تضم 10,000 صف لمبيعات معرض سيارات مستعملة. المتوسطات أخفت القصة الحقيقية: 21.66% فقط من السيارات تم بيعها، و44.6% من عمليات البيع التي تمت كانت بخسارة. وأول ما أظهرته البيانات مشكلة في جودة البيانات: 213 سيارة مسجلة كمبيعة قبل شرائها."
    },
    role: {
      en: "Did the whole project alone: data cleaning, analysis and all ten plots, in Python.",
      ar: "قمت بالمشروع بالكامل بمفردي: تنظيف البيانات، التحليل، والرسوم العشرة، باستخدام Python."
    },
    solution: {
      en: "Cleaned the dataset in pandas before answering any question: the 213 rows where the sale date comes before the purchase date had to be handled first, because every question about how long a car takes to sell depends on it. Then built the analysis in pandas (discount, profit per sale, margin and days to sell) and ten Matplotlib plots: inventory flow per year, sold rate by purchase year and by car type, discount versus profit, loss rate by discount band, cost of sold versus unsold cars, margin, days to sell, loss rate by car type, and where the gross profit goes.",
      ar: "نظفت البيانات باستخدام pandas قبل الإجابة على أي سؤال: كان لا بد من معالجة الـ 213 صفاً التي يأتي فيها تاريخ البيع قبل تاريخ الشراء، لأن كل سؤال عن مدة بيع السيارة يعتمد على ذلك. ثم بنيت التحليل باستخدام pandas (الخصم، الربح لكل عملية بيع، الهامش، ومدة البيع بالأيام) وعشرة رسوم بيانية بـ Matplotlib: حركة المخزون سنوياً، نسبة البيع حسب سنة الشراء وحسب نوع السيارة، الخصم مقابل الربح، نسبة الخسارة حسب شريحة الخصم، تكلفة السيارات المبيعة مقابل غير المبيعة، الهامش، مدة البيع، نسبة الخسارة حسب نوع السيارة، وأين يذهب الربح الإجمالي."
    },
    tools: [
      "Python",
      "pandas",
      "Matplotlib",
      "Jupyter Notebook",
      "Data Cleaning",
      "Exploratory Data Analysis",
      "Data Visualization"
    ],
    result: {
      en: "Only 21.66% of all the cars in the dataset were ever sold. The business buys about 1,000 cars a year and sells a few hundred, so by the end of 2024 there were 7,834 cars still in stock. Of the cars that did sell, 44.6% sold at a loss, and the discount explains it: the correlation between discount and profit per sale is -0.88. Below a 5% discount almost nothing loses money; above a 20% discount 91.8% of sales do. The cars that sold brought in about $277K of gross profit, commissions took $178K of it, and the shop netted about $99K on $14.6M of sold inventory. The problem was never \"sell more cars\", it was pricing discipline.",
      ar: "21.66% فقط من جميع السيارات في مجموعة البيانات تم بيعها. المعرض يشتري حوالي 1,000 سيارة سنوياً ويبيع بضع مئات، ولذلك كان هناك 7,834 سيارة في المخزون بنهاية 2024. ومن السيارات التي بيعت، 44.6% بيعت بخسارة، والخصم يفسر ذلك: معامل الارتباط بين الخصم والربح لكل عملية بيع هو -0.88. تحت خصم 5% تقريباً لا توجد خسائر، وفوق خصم 20% تصل نسبة الخسارة إلى 91.8%. السيارات المبيعة حققت ربحاً إجمالياً حوالي 277 ألف دولار، أخذت العمولات 178 ألفاً منها، وصافي ما بقي للمحل حوالي 99 ألف دولار من مخزون مبيع بقيمة 14.6 مليون دولار. المشكلة لم تكن أبداً \"بيع سيارات أكثر\"، بل الانضباط في التسعير."
    },
    caveat: {
      en: "Practice dataset, not a live dealership: the figures describe these 10,000 rows only.",
      ar: "مجموعة بيانات تدريبية وليست معرضاً حقيقياً: الأرقام تصف هذه الصفوف العشرة آلاف فقط."
    },
    githubUrl: "https://github.com/mohammedragab3575-pixel/used-car-sales-analysis"
  }
];
