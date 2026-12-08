/* World curriculum data. Every task here comes from a lesson in the student's guide.
   Source of the text: LESSONS.social, unit s5, lesson s5l10 (guide text, pages 41-43). */
window.W2DATA = {
  lessons: {
    s5l10: {
      subject: "social",
      ar: "دراسات اجتماعية · الوحدة ٥ · الدرس ١٠",
      en: "Lesson 10 — Air transport, ports and foreign trade",
      ref: "دليل الطالب، الدراسات الاجتماعية، ص٤١–٤٣"
    }
  },
  airports: [
    { id: "cairo",   ar: "القاهرة (القديم والجديد)", reg: "Cairo" },
    { id: "alex",    ar: "الإسكندرية",               reg: "Alexandria" },
    { id: "matrouh", ar: "مرسى مطروح",               reg: "Matrouh" },
    { id: "arish",   ar: "العريش",                   reg: "North Sinai" },
    { id: "portsaid",ar: "بورسعيد",                  reg: "Port Said" },
    { id: "minya",   ar: "المنيا",                   reg: "Minya" },
    { id: "kharga",  ar: "الخارجة",                  reg: "New Valley" },
    { id: "hurghada",ar: "الغردقة",                  reg: "Red Sea" },
    { id: "luxor",   ar: "الأقصر",                   reg: "Luxor" },
    { id: "aswan",   ar: "أسوان",                    reg: "Aswan" }
  ],
  /* flight directions the guide names; gates sit around the map */
  routes: [
    { id: "europe", ar: "أوروبا", en: "Europe", gate: [1000, 80], why: "رحلات منتظمة لمعظم المدن الأوروبية." },
    { id: "newworld", ar: "العالم الجديد", en: "The New World", gate: [90, 800], why: "رحلات منتظمة للعالم الجديد (الأمريكتين)." },
    { id: "fareast", ar: "الشرق الأقصى", en: "The Far East", gate: [1910, 1380], why: "رحلات منتظمة للشرق الأقصى." },
    { id: "africa", ar: "أفريقيا", en: "Africa", gate: [1000, 1760], why: "رحلات منتظمة لأفريقيا." },
    { id: "arab", ar: "عواصم الدول العربية والإسلامية", en: "Arab and Islamic capitals", gate: [1910, 640], why: "رحلات مكثفة بين القاهرة وعواصم الدول العربية والإسلامية." }
  ],
  ports: [
    { id: "alex", ar: "الإسكندرية", reg: "Alexandria", q: "ارسي في الميناء الرئيسي اللي عنده ٤٨ رصيفًا",
      why: "ميناء الإسكندرية من الموانئ الرئيسية: إمكانيات هائلة في معدات الشحن والتفريغ، ٤٨ رصيفًا، مستودعات ضخمة، ومتصل بداخل البلاد بوسائل مواصلات راقية." },
    { id: "suez", ar: "السويس", reg: "Suez", q: "ارسي في ميناء السويس (من الموانئ الأخرى في الدليل)", why: "السويس وبور سعيد من الموانئ المصرية الأخرى اللي ذكرها الدليل." },
    { id: "portsaid", ar: "بور سعيد", reg: "Port Said", q: "ارسي في ميناء بور سعيد (من الموانئ الأخرى في الدليل)", why: "بور سعيد من الموانئ المصرية الأخرى اللي ذكرها الدليل." },
    { id: "damietta", ar: "دمياط الجديد", reg: "Damietta", q: "ميناء اتعمل عشان يخفف الضغط عن ميناء الإسكندرية. ارسي فيه",
      why: "ميناء دمياط الجديد أُنشئ لتخفيف الضغط عن ميناء الإسكندرية." },
    { id: "nuweiba", ar: "نويبع", reg: "South Sinai", q: "ميناء اتعمل مؤخرًا يخدم العابرين من الأردن والعراق والكويت والسعودية عبر ميناء العقبة. ارسي فيه",
      why: "نويبع أُنشئ مؤخرًا ويخدم الملاحة العابرة من الأردن والعراق والكويت والسعودية عبر ميناء العقبة الأردني، ومنه بالطريق البري في سيناء إلى القاهرة." }
  ],
  pads: [
    { id: "exp", ar: "صادرات", en: "Exports", gate: [190, 1180], sub: "بنبيع للخارج" },
    { id: "imp", ar: "واردات", en: "Imports", gate: [190, 1500], sub: "بنشتري من الخارج" }
  ],
  trade: [
    { id: "cotton", ar: "القطن", en: "Cotton", kind: "exp", why: "القطن ظل يتصدر قائمة الصادرات المصرية إلى حين وقت قريب." },
    { id: "oil", ar: "البترول", en: "Petroleum", kind: "exp", why: "البترول من الصادرات اللي نافست القطن." },
    { id: "rice", ar: "الأرز والخضر والفاكهة", en: "Rice, vegetables and fruit", kind: "exp", why: "الأرز والخضر والفاكهة من المحاصيل الزراعية اللي بتصدرها مصر." },
    { id: "chem", ar: "منتجات كيميائية وبتروكيماوية", en: "Chemical and petrochemical products", kind: "exp", why: "المنتجات الكيميائية والبتروكيماوية من الصادرات." },
    { id: "phos", ar: "الفوسفات", en: "Phosphate", kind: "exp", why: "الفوسفات من الصادرات المصرية." },
    { id: "gas", ar: "الغاز الطبيعي", en: "Natural gas", kind: "exp", why: "الغاز الطبيعي من الصادرات المصرية." },
    { id: "wheat", ar: "القمح ودقيقه", en: "Wheat and flour", kind: "imp", why: "المواد الغذائية وخاصة القمح ودقيقه من أهم الواردات." },
    { id: "oils", ar: "الزيوت", en: "Oils", kind: "imp", why: "الزيوت من الواردات المصرية." },
    { id: "fish", ar: "الأسماك", en: "Fish", kind: "imp", why: "الأسماك من الواردات المصرية." },
    { id: "sugar", ar: "السكر", en: "Sugar", kind: "imp", why: "السكر من الواردات المصرية." },
    { id: "mach", ar: "بعض المعدات والسلع الاستهلاكية", en: "Some equipment and consumer goods", kind: "imp", why: "بعض المعدات والسلع الاستهلاكية من الواردات." }
  ],
  terms: [
    ["Airport", "مطار"],
    ["Fleet", "الأسطول الجوي، طائرات الشركة"],
    ["Route", "خط الرحلة"]
  ]
};
