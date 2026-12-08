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
  terms: [
    ["Airport", "مطار"],
    ["Fleet", "الأسطول الجوي، طائرات الشركة"],
    ["Route", "خط الرحلة"]
  ]
};
