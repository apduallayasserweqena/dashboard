/* بيانات الدروس — مبنية من ملفات المدرس */
window.LESSONS = {
 "subjects": [
  {
   "id": "econ",
   "icon": "📈",
   "ar": "اقتصاد",
   "en": "Economics",
   "units": [
    {
     "id": "e1",
     "ar": "الوحدة الأولى — الاقتصاد وسوق العمل",
     "lessons": [
      {
       "n": 1,
       "id": "e1l1",
       "ar": "الدرس 1: مدخل إلى علم الاقتصاد",
       "en": "Lesson 1 — Introduction to Economics",
       "drive": {
        "label": "دليل الطالب — مقرر الاقتصاد (الصف الثالث الثانوي الفني)",
        "url": "https://drive.google.com/file/d/1ECgVNAlOdcea-uMdI-Yb5v2IC67YSS2S/view"
       },
       "explain": [
        {
         "t": "h2",
         "x": "١) يعني إيه علم الاقتصاد؟ (What is Economics?)"
        },
        {
         "t": "term",
         "en": "Economics — علم الاقتصاد",
         "ar": "العلم اللي بيدرس إزاي نستخدم الموارد الاقتصادية (اللي موجودة بكميات محدودة) بأحسن طريقة عشان نشبع الحاجات الإنسانية (اللي مالهاش نهاية). يعني: إدارة الموارد النادرة لمواجهة الحاجات المتعدّدة."
        },
        {
         "t": "p",
         "x": "في أي مجتمع، الناس عندها حاجات كتير (أكل، لبس، سكن، تعليم، صحة، ترفيه)، لكن الموارد اللي بتستخدمها في إشباع الحاجات دي محدودة. من هنا يبدأ علم الاقتصاد: إزاي نوزّع الموارد المحدودة على الحاجات الكتيرة بأفضل شكل ممكن."
        },
        {
         "t": "term",
         "en": "Economic Problem — المشكلة الاقتصادية",
         "ar": "الندرة: الموارد أقل من الحاجات. يعني أي مجتمع لازم يختار: ينتج إيه؟ ينتج إزاي؟ ولمين ينتج؟"
        },
        {
         "t": "p",
         "x": "المشكلة الاقتصادية مش مشكلة فقر بس، هي مشكلة اختيار: كل مرة تختار حاجة، بتضحي بحاجة تانية. والاختيار ده هو اللي بيدرسه علم الاقتصاد."
        },
        {
         "t": "h3",
         "x": "الموارد الاقتصادية (Economic Resources)"
        },
        {
         "t": "p",
         "x": "الموارد اللي بتستخدم في الإنتاج وتسمى عوامل الإنتاج (Factors of Production)، وكل عامل ليه عائد (Return) بياخده اللي بيقدمه:"
        },
        {
         "t": "tbl",
         "head": [
          "العامل",
          "يعني إيه",
          "العائد / Return"
         ],
         "rows": [
          [
           "Work / Labor — العمل",
           "الجهد الإنساني المبذول في الإنتاج، سواء عضلي أو ذهني",
           "Wage — الأجر"
          ],
          [
           "Land — الأرض",
           "كل ما هو موجود في الطبيعة من غير تدخل الإنسان: أرض زراعية، مياه، معادن",
           "Rent — الريع"
          ],
          [
           "Capital — رأس المال",
           "كل ما يُنتج ويُستخدم في إنتاج غيره: آلات، معدات، مبانٍ، نقود موظّفة في الإنتاج",
           "Return — العائد"
          ],
          [
           "Entrepreneur — المنظّم (رجل الأعمال)",
           "اللي بيجمع عوامل الإنتاج، بياخد المخاطرة، وبيدير المشروع",
           "Profit / Share — الربح"
          ]
         ]
        },
        {
         "t": "note",
         "x": "انتبه: الأرض في الاقتصاد مش بس الأرض الزراعية؛ أي مورد طبيعي (مياه، معادن، هواء نقي) داخل في الأرض. ورأس المال مش أي فلوس: لازم يكون مستخدَم في الإنتاج."
        },
        {
         "t": "fig",
         "cap": "دورة الإنتاج: عوامل الإنتاج → الإنتاج → الإشباع",
         "svg": "<svg viewBox=\"0 0 340 150\"><rect x=\"8\" y=\"14\" width=\"96\" height=\"40\" rx=\"10\" fill=\"#eef2ff\" stroke=\"#4f46e5\"/><text x=\"56\" y=\"39\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">عوامل الإنتاج</text><rect x=\"122\" y=\"14\" width=\"96\" height=\"40\" rx=\"10\" fill=\"#ecfdf5\" stroke=\"#059669\"/><text x=\"170\" y=\"39\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">الإنتاج</text><rect x=\"236\" y=\"14\" width=\"96\" height=\"40\" rx=\"10\" fill=\"#fff7ed\" stroke=\"#ea580c\"/><text x=\"284\" y=\"39\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">الإشباع</text><path d=\"M104 34h14M218 34h14\" stroke=\"#94a3b8\" stroke-width=\"2\"/><path d=\"M116 34l-6-4v8zM230 34l-6-4v8z\" fill=\"#94a3b8\"/><text x=\"170\" y=\"88\" font-size=\"11\" text-anchor=\"middle\" fill=\"#64748b\">الموارد محدودة ← الاختيار ← الاستخدام الأمثل</text><text x=\"170\" y=\"112\" font-size=\"11\" text-anchor=\"middle\" fill=\"#64748b\">وبيرجع جزء من الإنتاج لاستثماره في رأس المال</text></svg>"
        },
        {
         "t": "h2",
         "x": "٢) الحاجات الإنسانية (Human Wants)"
        },
        {
         "t": "term",
         "en": "Human Wants — الحاجات الإنسانية",
         "ar": "كل ما يشعر الإنسان إنه محتاج لإشباعه: حاجات مادية (أكل، لبس) وحاجات معنوية (تعليم، احترام). وهي غير محدودة ومتجدّدة."
        },
        {
         "t": "ul",
         "items": [
          "الحاجات غير محدودة: كل ما نشبع حاجة تظهر حاجة جديدة.",
          "الحاجات متكرّرة: بعضها يومي (الأكل) وبعضها من حين لآخر (الملابس).",
          "الحاجات بتتغير مع الزمن والمكان ومستوى الثقافة والتكنولوجيا."
         ]
        },
        {
         "t": "h3",
         "x": "الفرق بين الحاجة والسلعة والخدمة"
        },
        {
         "t": "tbl",
         "head": [
          "المفهوم",
          "التعريف"
         ],
         "rows": [
          [
           "Need / Want — الحاجة",
           "إحساس الإنسان بالنقص تجاه شيء معيّن"
          ],
          [
           "Goods — السلع",
           "أشياء مادية ملموسة بتشبع حاجة: رغيف العيش، موبايل، ماكينة"
          ],
          [
           "Services — الخدمات",
           "أعمال غير ملموسة بتشبع حاجة: تعليم، علاج، نقل"
          ],
          [
           "Utility — المنفعة",
           "القدرة اللي في السلعة أو الخدمة على إشباع حاجة إنسانية"
          ],
          [
           "Satisfaction — الإشباع",
           "النتيجة اللي يحصل عليها المستهلك بعد استخدام السلعة أو الخدمة"
          ]
         ]
        },
        {
         "t": "h2",
         "x": "٣) النشاط الاقتصادي (Economic Activity)"
        },
        {
         "t": "p",
         "x": "كل حاجة بتحصل بين الإنتاج والاستهلاك بتسمى نشاط اقتصادي، ومراحله ثلاث: الإنتاج (Production) ← التوزيع (Distribution) ← الاستهلاك (Consumption)."
        },
        {
         "t": "term",
         "en": "Production — الإنتاج",
         "ar": "خلق السلع والخدمات اللي بتشبع الحاجات، سواء إنتاج مادي أو إنتاج خدمات."
        },
        {
         "t": "term",
         "en": "Distribution — التوزيع",
         "ar": "توصيل المنتجات والخدمات من المنتج للمستهلك، وبيعها في السوق."
        },
        {
         "t": "term",
         "en": "Consumption — الاستهلاك",
         "ar": "استخدام السلع والخدمات لإشباع الحاجات مباشرة."
        },
        {
         "t": "h2",
         "x": "٤) ليه بندرس الاقتصاد؟"
        },
        {
         "t": "ul",
         "items": [
          "يفهمك إزاي تختار بين بدائل بميزانية محدودة.",
          "يشرحلك إزاي السوق بيحدّد الأسعار وفرص العمل.",
          "يخلّيك قادر تبدأ مشروع صغير وتحسب التكلفة والعائد.",
          "يأهلك تفهم أخبار الاقتصاد وسياسات الدولة (أسعار، دعم، ضرائب)."
         ]
        }
       ],
       "summary": {
        "points": [
         "علم الاقتصاد = استخدام موارد محدودة لإشباع حاجات غير محدودة.",
         "المشكلة الاقتصادية = الندرة + الاختيار (ماذا ننتج؟ كيف؟ لمن؟).",
         "عوامل الإنتاج الأربعة وعوائدها: العمل ← الأجر، الأرض ← الريع، رأس المال ← العائد، المنظّم ← الربح.",
         "الحاجات الإنسانية غير محدودة ومتجدّدة؛ السلع ملموسة والخدمات غير ملموسة.",
         "المنفعة = قدرة الشيء على الإشباع، والإشباع = النتيجة اللي يحصل عليها المستهلك.",
         "مراحل النشاط الاقتصادي: إنتاج ← توزيع ← استهلاك."
        ],
        "must": [
         "Economics = the study of how scarce resources are used to satisfy unlimited human wants.",
         "Factors of production: Labor → Wage, Land → Rent, Capital → Return, Entrepreneur → Profit.",
         "Economic problem = scarcity + choice.",
         "Utility = ability to satisfy a want; Satisfaction = the result the consumer gets."
        ]
       },
       "quiz": [
        {
         "q": "The study of how limited resources are used to satisfy unlimited human wants is:",
         "opts": [
          "Economics",
          "Accounting",
          "Marketing",
          "Management"
         ],
         "a": 0,
         "e": "ده تعريف علم الاقتصاد: موارد محدودة ← حاجات غير محدودة."
        },
        {
         "q": "The return paid for labor is called:",
         "opts": [
          "Rent",
          "Wage",
          "Profit",
          "Interest"
         ],
         "a": 1,
         "e": "العمل (Labor) عائده الأجر (Wage). الريع للأرض، والربح للمنظّم."
        },
        {
         "q": "Which of the following is a factor of production?",
         "opts": [
          "Money kept at home",
          "Machines used in production",
          "A family's food",
          "A student's book"
         ],
         "a": 1,
         "e": "رأس المال هو كل ما يُنتج ويُستخدم في إنتاج غيره، زي الآلات والمعدات. الفلوس المخزّنة في البيت مش رأس مال."
        },
        {
         "q": "The main cause of the economic problem is:",
         "opts": [
          "High prices",
          "Scarcity of resources compared with wants",
          "Bad management",
          "Low income only"
         ],
         "a": 1,
         "e": "المشكلة الاقتصادية أساسها الندرة: الموارد أقل من الحاجات، فالمجتمع لازم يختار."
        },
        {
         "q": "Goods differ from services in that goods are:",
         "opts": [
          "Intangible",
          "Tangible",
          "Free",
          "Always cheap"
         ],
         "a": 1,
         "e": "السلع مادية ملموسة (tangible)، والخدمات غير ملموسة (intangible)."
        },
        {
         "q": "The ability of a good to satisfy a human want is called:",
         "opts": [
          "Utility",
          "Satisfaction",
          "Distribution",
          "Production"
         ],
         "a": 0,
         "e": "المنفعة (Utility) = القدرة على الإشباع. الإشباع (Satisfaction) هو النتيجة اللي بيحصل عليها المستهلك."
        },
        {
         "q": "The stages of economic activity in order are:",
         "opts": [
          "Consumption → Distribution → Production",
          "Production → Distribution → Consumption",
          "Distribution → Production → Consumption",
          "Production → Consumption → Distribution"
         ],
         "a": 1,
         "e": "الترتيب: إنتاج ثم توزيع ثم استهلاك."
        },
        {
         "q": "Land, as a factor of production, includes:",
         "opts": [
          "Only agricultural land",
          "Only buildings",
          "All natural resources",
          "Only water"
         ],
         "a": 2,
         "e": "الأرض في الاقتصاد = كل الموارد الطبيعية: أرض، مياه، معادن."
        },
        {
         "q": "The entrepreneur's reward is:",
         "opts": [
          "Wage",
          "Rent",
          "Profit",
          "Tax"
         ],
         "a": 2,
         "e": "المنظّم بياخد الربح (Profit) لأنه بيجمع عوامل الإنتاج ويتحمّل المخاطرة."
        },
        {
         "q": "Which statement is correct?",
         "opts": [
          "Human wants are limited and resources are unlimited",
          "Human wants are unlimited and resources are limited",
          "Both wants and resources are unlimited",
          "Both wants and resources are limited"
         ],
         "a": 1,
         "e": "الحاجات غير محدودة والموارد محدودة، وده أساس المشكلة الاقتصادية."
        }
       ],
       "game": {
        "items": [
         [
          "علم الاقتصاد بيدرس استخدام الموارد المحدودة لإشباع حاجات غير محدودة",
          true
         ],
         [
          "عائد الأرض هو الأجر",
          false
         ],
         [
          "رأس المال هو أي فلوس محفوظة في البيت",
          false
         ],
         [
          "المنظّم بيتحمّل المخاطرة وبياخد الربح",
          true
         ],
         [
          "الخدمات أشياء مادية ملموسة",
          false
         ],
         [
          "المشكلة الاقتصادية أساسها الندرة",
          true
         ],
         [
          "الترتيب الصحيح: إنتاج ثم توزيع ثم استهلاك",
          true
         ],
         [
          "الريع هو عائد العمل",
          false
         ],
         [
          "المنفعة هي قدرة السلعة على إشباع حاجة",
          true
         ],
         [
          "الحاجات الإنسانية ثابتة لا تتغير",
          false
         ],
         [
          "الأرض تشمل كل الموارد الطبيعية",
          true
         ],
         [
          "عائد رأس المال هو الأجر",
          false
         ]
        ]
       }
      },
      {
       "n": 2,
       "id": "e1l2",
       "ar": "الدرس 2: النظام الاقتصادي",
       "en": "Lesson 2 — The Economic System",
       "drive": {
        "label": "دليل الطالب — مقرر الاقتصاد (الصف الثالث الثانوي الفني)",
        "url": "https://drive.google.com/file/d/1ECgVNAlOdcea-uMdI-Yb5v2IC67YSS2S/view"
       },
       "explain": [
        {
         "t": "h2",
         "x": "١) يعني إيه نظام اقتصادي؟ (Economic System)"
        },
        {
         "t": "term",
         "en": "Economic System — النظام الاقتصادي",
         "ar": "الطريقة اللي بيختارها المجتمع عشان يحلّ بها المشكلة الاقتصادية: مين اللي يمتلك موارد الإنتاج؟ مين اللي يقرّر ينتج إيه؟ وإزاي تتوزّع النواتج بين الناس؟"
        },
        {
         "t": "p",
         "x": "كل مجتمع لازم يجاوب على ثلاث أسئلة: ينتج إيه؟ (What) — ينتج إزاي؟ (How) — ولمين ينتج؟ (For whom). اختلاف الإجابات هو اللي بيفرّق بين الأنظمة الاقتصادية."
        },
        {
         "t": "h2",
         "x": "٢) أنواع الأنظمة الاقتصادية (Types of Economic Systems)"
        },
        {
         "t": "term",
         "en": "Traditional Economy — الاقتصاد التقليدي",
         "ar": "اقتصاد بيعتمد على العادات والتقاليد والوراثة: الأبناء بيمارسوا نفس مهنة الأب، والإنتاج بسيط وموجّه للاستهلاك المحلي، ومقايضة كتير. سائد في المجتمعات الزراعية القديمة."
        },
        {
         "t": "term",
         "en": "Command Economy — الاقتصاد الموجّه (المركزي)",
         "ar": "الدولة هي اللي بتملك موارد الإنتاج وبتخطّط كل حاجة: بتحدّد الإنتاج والأسعار وتوزيع الدخل. الفرد مالوش حرية اقتصادية كبيرة."
        },
        {
         "t": "term",
         "en": "Market Economy — اقتصاد السوق (الاقتصاد الحر)",
         "ar": "الأفراد والشركات بيملكوا موارد الإنتاج، وأسعار السوق (العرض والطلب) هي اللي بتحدّد ينتج إيه وبكام. الدولة دورها محدود: حماية الملكية والقانون."
        },
        {
         "t": "term",
         "en": "Mixed Economy — الاقتصاد المختلط",
         "ar": "بيجمع بين القطاع الخاص والقطاع العام: السوق بيشتغل بحرية في أنشطة كتير، والدولة بتدخل في أنشطة استراتيجية وبتقدّم خدمات عامة وتحمي محدودي الدخل. ده النظام السائد في معظم دول العالم، ومصر منه."
        },
        {
         "t": "fig",
         "cap": "الطيف بين الاقتصاد الموجّه واقتصاد السوق",
         "svg": "<svg viewBox=\"0 0 340 130\"><defs><linearGradient id=\"g1\" x1=\"0\" x2=\"1\"><stop offset=\"0\" stop-color=\"#93c5fd\"/><stop offset=\"1\" stop-color=\"#fca5a5\"/></linearGradient></defs><rect x=\"10\" y=\"30\" width=\"320\" height=\"22\" rx=\"11\" fill=\"url(#g1)\"/><text x=\"34\" y=\"76\" font-size=\"11\" fill=\"#1e3a8a\">اقتصاد موجّه</text><text x=\"150\" y=\"76\" font-size=\"11\" fill=\"#334155\">اقتصاد مختلط</text><text x=\"272\" y=\"76\" font-size=\"11\" fill=\"#7f1d1d\">اقتصاد سوق</text><circle cx=\"60\" cy=\"41\" r=\"6\" fill=\"#1d4ed8\"/><circle cx=\"180\" cy=\"41\" r=\"6\" fill=\"#475569\"/><circle cx=\"290\" cy=\"41\" r=\"6\" fill=\"#b91c1c\"/><text x=\"170\" y=\"106\" font-size=\"11\" text-anchor=\"middle\" fill=\"#64748b\">كل ما الدولة تزيد ملكيتها وتخطيطها ← نتحرّك ناحية اليسار</text></svg>"
        },
        {
         "t": "h2",
         "x": "٣) مقارنة سريعة بين الأنظمة"
        },
        {
         "t": "tbl",
         "head": [
          "وجه المقارنة",
          "الاقتصاد الموجّه",
          "اقتصاد السوق"
         ],
         "rows": [
          [
           "ملكية موارد الإنتاج",
           "الدولة",
           "الأفراد والشركات"
          ],
          [
           "القرار الاقتصادي",
           "التخطيط المركزي",
           "آلية السوق (العرض والطلب)"
          ],
          [
           "الأسعار",
           "بتحدّدها الدولة",
           "بتحدّدها السوق"
          ],
          [
           "حافز الربح",
           "محدود",
           "قوي (المحرّك الأساسي)"
          ],
          [
           "حرية الاختيار",
           "محدودة",
           "واسعة"
          ],
          [
           "الميزة الأساسية",
           "توزيع أكثر عدالة وتوفير الخدمات العامة",
           "كفاءة وإنتاجية وابتكار"
          ],
          [
           "العيب الأساسي",
           "بطء وقلّة حوافز",
           "تفاوت الدخول واحتكار"
          ]
         ]
        },
        {
         "t": "h2",
         "x": "٤) ليه فيه أنظمة مختلفة؟"
        },
        {
         "t": "p",
         "x": "الاختلاف بيرجع لأيديولوجية المجتمع (فكره الاقتصادي والسياسي)، ولتاريخه، ولدرجة توفّر الموارد. مفيش نظام «أحسن» بصفة مطلقة: كل نظام بيوازن بين الكفاءة والعدالة."
        },
        {
         "t": "note",
         "x": "في الامتحان: لو السؤال قال «اقتصاد السوق» فهو الاقتصاد الحر اللي بيعتمد على العرض والطلب؛ ولو قال «اقتصاد موجّه» فهو التخطيط المركزي اللي الدولة بتتحكم فيه."
        }
       ],
       "summary": {
        "points": [
         "النظام الاقتصادي = طريقة المجتمع في حل المشكلة الاقتصادية (ملكية الموارد + من يقرّر + توزيع الناتج).",
         "الأسئلة الثلاثة: ينتج إيه؟ إزاي؟ ولمين؟",
         "الأنواع: تقليدي (عادات ووراثة)، موجّه (تخطيط الدولة)، سوق (عرض وطلب)، مختلط (الاثنان معًا).",
         "اقتصاد السوق = ملكية خاصة + حرية اقتصادية + حافز ربح + منافسة.",
         "الاقتصاد المختلط هو السائد، ومنه اقتصاد مصر."
        ],
        "must": [
         "Economic system = the way a society decides what, how and for whom to produce.",
         "Traditional / Command / Market / Mixed.",
         "Command economy = state ownership + central planning; Market economy = private ownership + price mechanism."
        ]
       },
       "quiz": [
        {
         "q": "The economic system in which the state owns the factors of production and plans production is:",
         "opts": [
          "Market economy",
          "Command economy",
          "Traditional economy",
          "Mixed economy"
         ],
         "a": 1,
         "e": "الاقتصاد الموجّه (Command) = ملكية الدولة + تخطيط مركزي."
        },
        {
         "q": "In a market economy, prices are determined by:",
         "opts": [
          "The government",
          "Supply and demand",
          "Custom and tradition",
          "Trade unions"
         ],
         "a": 1,
         "e": "في اقتصاد السوق الأسعار بتحدّدها قوى العرض والطلب."
        },
        {
         "q": "An economy that combines private and public sectors is:",
         "opts": [
          "Mixed economy",
          "Command economy",
          "Traditional economy",
          "Free economy"
         ],
         "a": 0,
         "e": "الاقتصاد المختلط بيجمع بين القطاع الخاص والعام، وهو السائد في معظم الدول."
        },
        {
         "q": "The three basic questions of any economy are:",
         "opts": [
          "When, where, who",
          "What, how, for whom",
          "Why, how much, when",
          "Who, when, how much"
         ],
         "a": 1,
         "e": "كل نظام اقتصادي بيجاوب: ينتج إيه؟ ينتج إزاي؟ ولمين ينتج؟"
        },
        {
         "q": "In a traditional economy, production is guided mainly by:",
         "opts": [
          "Market prices",
          "Custom, habits and inheritance",
          "Government plans",
          "Multinational companies"
         ],
         "a": 1,
         "e": "الاقتصاد التقليدي بيمشي على العادات والتقاليد والوراثة المهنية."
        },
        {
         "q": "A main advantage of the command economy is:",
         "opts": [
          "Fast innovation",
          "More equal distribution and public services",
          "Complete economic freedom",
          "High competition"
         ],
         "a": 1,
         "e": "من مزايا الاقتصاد الموجّه توزيع أكثر عدالة وتوفير الخدمات العامة، لكن عيبه بطء وقلّة حوافز."
        },
        {
         "q": "A main defect of the market economy is:",
         "opts": [
          "Slow decisions",
          "Income inequality and monopoly",
          "No profit motive",
          "No private ownership"
         ],
         "a": 1,
         "e": "عيوب اقتصاد السوق: تفاوت الدخول والاحتكار (مع كفاءة أعلى)."
        },
        {
         "q": "The profit motive in a market economy works as:",
         "opts": [
          "A tax",
          "An incentive to produce and invest",
          "A government plan",
          "A price ceiling"
         ],
         "a": 1,
         "e": "حافز الربح هو المحرّك اللي بيدفع الأفراد للإنتاج والاستثمار."
        },
        {
         "q": "Egypt's economy is best described as:",
         "opts": [
          "Pure command",
          "Pure traditional",
          "Mixed",
          "Closed"
         ],
         "a": 2,
         "e": "اقتصاد مصر مختلط: قطاع خاص قوي مع دور للدولة في الأنشطة الاستراتيجية والخدمات."
        },
        {
         "q": "Which system gives the widest freedom of choice to consumers?",
         "opts": [
          "Command",
          "Traditional",
          "Market",
          "None of them"
         ],
         "a": 2,
         "e": "اقتصاد السوق بيدي أوسع حرية اختيار للمستهلك، لأن القرار للمستهلك والمنتج مش للدولة."
        }
       ],
       "game": {
        "items": [
         [
          "في اقتصاد السوق الدولة بتحدّد الأسعار",
          false
         ],
         [
          "الاقتصاد المختلط بيجمع القطاع الخاص والعام",
          true
         ],
         [
          "الاقتصاد التقليدي بيعتمد على العادات والوراثة",
          true
         ],
         [
          "الأسئلة الثلاثة: ماذا ننتج؟ كيف؟ ولمن؟",
          true
         ],
         [
          "الاقتصاد الموجّه بيعتمد على العرض والطلب في تحديد الأسعار",
          false
         ],
         [
          "من عيوب اقتصاد السوق تفاوت الدخول",
          true
         ],
         [
          "حافز الربح موجود بقوة في الاقتصاد الموجّه",
          false
         ],
         [
          "اقتصاد مصر اقتصاد مختلط",
          true
         ],
         [
          "الملكية الخاصة من سمات النظام الرأسمالي",
          true
         ],
         [
          "الحرية الاقتصادية من سمات الاقتصاد الموجّه",
          false
         ],
         [
          "الاقتصاد التقليدي سائد في المجتمعات الصناعية الحديثة",
          false
         ],
         [
          "من مزايا الاقتصاد الموجّه توفير الخدمات العامة",
          true
         ]
        ]
       }
      },
      {
       "n": 3,
       "id": "e1l3",
       "ar": "الدرس 3: النظام الرأسمالي",
       "en": "Lesson 3 — The Capitalist System",
       "drive": {
        "label": "دليل الطالب — مقرر الاقتصاد (الصف الثالث الثانوي الفني)",
        "url": "https://drive.google.com/file/d/1ECgVNAlOdcea-uMdI-Yb5v2IC67YSS2S/view"
       },
       "explain": [
        {
         "t": "h2",
         "x": "١) تعريف النظام الرأسمالي (Capitalism)"
        },
        {
         "t": "term",
         "en": "Capitalism — النظام الرأسمالي",
         "ar": "نظام تكون فيه جميع أدوات الإنتاج من رأسمال بأشكاله المختلفة من موارد طبيعية يمتلكها الأفراد ملكية خاصة، ويُسمّى اقتصاد السوق أو الاقتصاد الحر."
        },
        {
         "t": "p",
         "x": "أهم كلمة في التعريف: ملكية خاصة (Private Ownership) لكل أدوات الإنتاج، والسوق هو اللي بيوجّه الإنتاج، مش الدولة."
        },
        {
         "t": "h2",
         "x": "٢) سمات النظام الرأسمالي (Characteristics)"
        },
        {
         "t": "term",
         "en": "1) Private Ownership — الملكية الخاصة",
         "ar": "يقصد بها إقرار المجتمع لحقوق الأفراد في التصرف فيما يمتلكونه."
        },
        {
         "t": "term",
         "en": "2) Economic Freedom — الحرية الاقتصادية",
         "ar": "هي حرية الفرد في اتخاذ القرارات التي يراها مناسبة لتحقيق الأهداف المرجوة."
        },
        {
         "t": "term",
         "en": "3) Profit Motive — حافز الربح",
         "ar": "هو الذي يدفع الأفراد للربح، أي المحرّك الرئيسي لأي قرار يتخذه المنتجون."
        },
        {
         "t": "term",
         "en": "4) Competition — المنافسة",
         "ar": "تعتمد على عدد كبير من المنتجين يتنافسون فيما بينهم لجذب المستهلكين."
        },
        {
         "t": "fig",
         "cap": "السمات الأربعة للنظام الرأسمالي",
         "svg": "<svg viewBox=\"0 0 340 120\"><rect x=\"10\" y=\"30\" width=\"72\" height=\"50\" rx=\"10\" fill=\"#eef2ff\" stroke=\"#4f46e5\"/><text x=\"46\" y=\"52\" font-size=\"10\" text-anchor=\"middle\" fill=\"#1f2937\">ملكية</text><text x=\"46\" y=\"66\" font-size=\"10\" text-anchor=\"middle\" fill=\"#1f2937\">خاصة</text><rect x=\"92\" y=\"30\" width=\"72\" height=\"50\" rx=\"10\" fill=\"#ecfdf5\" stroke=\"#059669\"/><text x=\"128\" y=\"52\" font-size=\"10\" text-anchor=\"middle\" fill=\"#1f2937\">حرية</text><text x=\"128\" y=\"66\" font-size=\"10\" text-anchor=\"middle\" fill=\"#1f2937\">اقتصادية</text><rect x=\"174\" y=\"30\" width=\"72\" height=\"50\" rx=\"10\" fill=\"#fff7ed\" stroke=\"#ea580c\"/><text x=\"210\" y=\"52\" font-size=\"10\" text-anchor=\"middle\" fill=\"#1f2937\">حافز</text><text x=\"210\" y=\"66\" font-size=\"10\" text-anchor=\"middle\" fill=\"#1f2937\">الربح</text><rect x=\"256\" y=\"30\" width=\"72\" height=\"50\" rx=\"10\" fill=\"#fef2f2\" stroke=\"#dc2626\"/><text x=\"292\" y=\"58\" font-size=\"10\" text-anchor=\"middle\" fill=\"#1f2937\">المنافسة</text><text x=\"170\" y=\"104\" font-size=\"10\" text-anchor=\"middle\" fill=\"#64748b\">الأربعة مع بعض = اقتصاد السوق (الاقتصاد الحر)</text></svg>"
        },
        {
         "t": "h2",
         "x": "٣) عيوب النظام الرأسمالي (Defects)"
        },
        {
         "t": "term",
         "en": "1) الملكية الفردية وسيلة للسيطرة",
         "ar": "الملكية الفردية وسيلة للسيطرة وانعدام الفرص بين الأفراد."
        },
        {
         "t": "term",
         "en": "2) الحرية الاقتصادية محدودة",
         "ar": "الحرية الاقتصادية محدودة للتفاوت الكبير في ثروات وتملكات الأفراد وفي الدخول التي يحصلون عليها."
        },
        {
         "t": "term",
         "en": "3) المنافسة تُخرج صغار المنتجين",
         "ar": "المنافسة تُخرج صغار المنتجين من مجال الإنتاج، ومن فرص السيطرة الاحتكارية على السوق."
        },
        {
         "t": "term",
         "en": "4) حافز الربح وجهاز الثمن",
         "ar": "حافز الربح وجهاز الثمن في كثير من الأحيان غير قادر على القيام بوظائفه."
        },
        {
         "t": "note",
         "x": "احفظ الأربعة زي ما هي: الملكية الفردية ← سيطرة، الحرية ← تفاوت، المنافسة ← إخراج صغار المنتجين واحتكار، حافز الربح وجهاز الثمن ← عجز عن أداء وظائفه."
        },
        {
         "t": "h2",
         "x": "٤) أسئلة الكتاب على الدرس"
        },
        {
         "t": "p",
         "x": "الكتاب بيسأل: «من أهم سمات النظام الرأسمالي .....» و«تعتمد المنافسة على وجود عدد كبير من .....» و«حافز ..... هو المحرك الرئيسي لأي قرار يتخذه المنتج» — والإجابات: الملكية الخاصة، المنتجين، الربح."
        }
       ],
       "summary": {
        "points": [
         "النظام الرأسمالي = ملكية خاصة لأدوات الإنتاج + اقتصاد السوق/الحر.",
         "سماته: الملكية الخاصة، الحرية الاقتصادية، حافز الربح، المنافسة.",
         "عيوبه: السيطرة وانعدام الفرص، تفاوت الثروات والدخول، إخراج صغار المنتجين والاحتكار، عجز حافز الربح وجهاز الثمن."
        ],
        "must": [
         "Capitalism = private ownership of all means of production + market (free) economy.",
         "Characteristics: private ownership, economic freedom, profit motive, competition.",
         "Defects: control and unequal opportunities, wide inequality of wealth and income, squeezing small producers and monopoly, profit motive and price mechanism sometimes failing."
        ]
       },
       "quiz": [
        {
         "q": "The capitalist system is also called:",
         "opts": [
          "Command economy",
          "Market (free) economy",
          "Traditional economy",
          "Planned economy"
         ],
         "a": 1,
         "e": "النظام الرأسمالي = اقتصاد السوق / الاقتصاد الحر."
        },
        {
         "q": "One of the main features of capitalism is:",
         "opts": [
          "State ownership of production tools",
          "Private ownership",
          "Central planning",
          "Fixed prices by the state"
         ],
         "a": 1,
         "e": "الملكية الخاصة أول سمات النظام الرأسمالي."
        },
        {
         "q": "Competition in capitalism depends on:",
         "opts": [
          "A small number of producers",
          "A large number of producers competing to attract consumers",
          "Government decisions",
          "Customs and traditions"
         ],
         "a": 1,
         "e": "المنافسة تعتمد على عدد كبير من المنتجين يتنافسون لجذب المستهلكين."
        },
        {
         "q": "The main motive that drives producers' decisions in capitalism is:",
         "opts": [
          "Profit",
          "Tax",
          "Public service",
          "Tradition"
         ],
         "a": 0,
         "e": "حافز الربح هو المحرك الرئيسي لأي قرار يتخذه المنتج."
        },
        {
         "q": "Economic freedom means:",
         "opts": [
          "The state chooses production",
          "The individual's freedom to take the decisions he sees suitable to achieve his goals",
          "Freedom to break the law",
          "Free goods for everyone"
         ],
         "a": 1,
         "e": "الحرية الاقتصادية = حرية الفرد في اتخاذ القرارات اللي يراها مناسبة لتحقيق أهدافه."
        },
        {
         "q": "A defect of capitalism related to competition is that:",
         "opts": [
          "It raises prices only",
          "It drives small producers out and opens the way to monopoly",
          "It ends private ownership",
          "It increases state planning"
         ],
         "a": 1,
         "e": "من عيوب المنافسة إنها بتُخرج صغار المنتجين وتفتح باب السيطرة الاحتكارية."
        },
        {
         "q": "Private ownership in capitalism means:",
         "opts": [
          "The state owns everything",
          "Society recognises individuals' right to dispose of what they own",
          "Nobody owns anything",
          "Ownership is temporary"
         ],
         "a": 1,
         "e": "الملكية الخاصة = إقرار المجتمع لحقوق الأفراد في التصرف فيما يمتلكونه."
        },
        {
         "q": "Which is NOT a feature of the capitalist system?",
         "opts": [
          "Private ownership",
          "Economic freedom",
          "Central planning of production",
          "Competition"
         ],
         "a": 2,
         "e": "التخطيط المركزي للإنتاج من سمات الاقتصاد الموجّه مش الرأسمالي."
        },
        {
         "q": "A defect of capitalism concerning income is:",
         "opts": [
          "Equal incomes",
          "Large differences in wealth and incomes",
          "No private property",
          "No competition"
         ],
         "a": 1,
         "e": "التفاوت الكبير في الثروات والتملكات والدخول من أهم عيوب النظام الرأسمالي."
        },
        {
         "q": "In capitalism, prices are set mainly by:",
         "opts": [
          "The price mechanism (market forces)",
          "A government committee",
          "Trade unions",
          "Religious authority"
         ],
         "a": 0,
         "e": "جهاز الثمن (قوى السوق) هو اللي بيحدّد الأسعار، والكتاب بيذكر إنه أحيانًا بيعجز عن أداء وظائفه."
        }
       ],
       "game": {
        "items": [
         [
          "النظام الرأسمالي يسمى اقتصاد السوق أو الاقتصاد الحر",
          true
         ],
         [
          "الملكية الخاصة من سمات النظام الرأسمالي",
          true
         ],
         [
          "في النظام الرأسمالي الدولة تملك أدوات الإنتاج",
          false
         ],
         [
          "حافز الربح هو المحرك الرئيسي لقرار المنتج في الرأسمالية",
          true
         ],
         [
          "المنافسة تعتمد على عدد كبير من المنتجين",
          true
         ],
         [
          "من عيوب الرأسمالية تفاوت الثروات والدخول",
          true
         ],
         [
          "الحرية الاقتصادية تعني حرية الفرد في اتخاذ قراراته الاقتصادية",
          true
         ],
         [
          "المنافسة في الرأسمالية تقوّي صغار المنتجين دائمًا",
          false
         ],
         [
          "جهاز الثمن دائمًا قادر على أداء وظائفه في الرأسمالية",
          false
         ],
         [
          "المنافسة تفتح الطريق للسيطرة الاحتكارية على السوق",
          true
         ],
         [
          "الملكية الفردية قد تكون وسيلة للسيطرة وانعدام الفرص",
          true
         ],
         [
          "التخطيط المركزي من سمات النظام الرأسمالي",
          false
         ]
        ]
       }
      },
      {
       "n": 4,
       "id": "e1l4",
       "ar": "الدرس 4: النظام الاشتراكي",
       "en": "Lesson 4 — The Socialist System",
       "drive": {
        "label": "دليل الطالب — مقرر الاقتصاد (الصف الثالث الثانوي الفني)",
        "url": "https://drive.google.com/file/d/1ECgVNAlOdcea-uMdI-Yb5v2IC67YSS2S/view"
       },
       "explain": [
        {
         "t": "h2",
         "x": "١) تعريف النظام الاشتراكي (Socialism)"
        },
        {
         "t": "term",
         "en": "Socialism — النظام الاشتراكي",
         "ar": "نظام تكون فيه أدوات الإنتاج ملكية عامة (للدولة أو للمجتمع)، ويقوم على التخطيط المركزي لتوجيه النشاط الاقتصادي، ويهدف إلى تحقيق العدالة في توزيع الدخل والثروة."
        },
        {
         "t": "p",
         "x": "الفرق الجوهري عن الرأسمالية: مين بيملك أدوات الإنتاج؟ في الاشتراكية الملكية عامة، وفي الرأسمالية ملكية خاصة."
        },
        {
         "t": "h2",
         "x": "٢) سمات النظام الاشتراكي"
        },
        {
         "t": "term",
         "en": "1) Public Ownership — الملكية العامة",
         "ar": "أدوات الإنتاج (مصانع، أرض، مناجم) ملكية عامة للمجتمع أو الدولة، مش لأفراد."
        },
        {
         "t": "term",
         "en": "2) Central Planning — التخطيط المركزي",
         "ar": "الدولة بتضع خطة اقتصادية شاملة تحدد كميات الإنتاج والأسعار وتوزيع الموارد."
        },
        {
         "t": "term",
         "en": "3) Limiting the Profit Motive — الحد من حافز الربح",
         "ar": "الهدف الأساسي إشباع حاجات المجتمع مش تحقيق أقصى ربح للفرد."
        },
        {
         "t": "term",
         "en": "4) Reducing Competition — تقليل المنافسة",
         "ar": "المنافسة محدودة لأن الدولة هي المنتج الأساسي، والهدف تجنّب هدر الموارد."
        },
        {
         "t": "term",
         "en": "5) Social Justice — العدالة الاجتماعية",
         "ar": "توزيع الدخل والثروة بشكل أكثر عدالة، وتوفير الخدمات الأساسية (تعليم، صحة) للجميع."
        },
        {
         "t": "h2",
         "x": "٣) مزايا النظام الاشتراكي"
        },
        {
         "t": "ul",
         "items": [
          "توزيع أكثر عدالة للدخل والثروة.",
          "توفير الخدمات الأساسية للجميع بأسعار منخفضة أو مجانًا.",
          "التحكم في البطالة وتشغيل كل الموارد المتاحة.",
          "تجنّب هدر الموارد الناتج عن المنافسة غير المنظّمة."
         ]
        },
        {
         "t": "h2",
         "x": "٤) عيوب النظام الاشتراكي"
        },
        {
         "t": "ul",
         "items": [
          "قلّة الحوافز للفرد على الابتكار والعمل الإضافي.",
          "بطء اتخاذ القرار بسبب البيروقراطية والتخطيط المركزي.",
          "ضعف جودة بعض المنتجات لغياب المنافسة.",
          "عدم قدرة الخطة المركزية على تغطية كل احتياجات السوق بدقة."
         ]
        },
        {
         "t": "h2",
         "x": "٥) مقارنة مباشرة بين الرأسمالية والاشتراكية"
        },
        {
         "t": "tbl",
         "head": [
          "وجه المقارنة",
          "الرأسمالية",
          "الاشتراكية"
         ],
         "rows": [
          [
           "ملكية أدوات الإنتاج",
           "خاصة",
           "عامة (للدولة/المجتمع)"
          ],
          [
           "القرار الاقتصادي",
           "السوق والأفراد",
           "التخطيط المركزي"
          ],
          [
           "الهدف",
           "أقصى ربح",
           "إشباع حاجات المجتمع"
          ],
          [
           "المنافسة",
           "قوية",
           "محدودة"
          ],
          [
           "الميزة",
           "كفاءة وابتكار",
           "عدالة وتوفير الخدمات"
          ],
          [
           "العيب",
           "تفاوت الدخول والاحتكار",
           "قلّة الحوافز والبطء"
          ]
         ]
        },
        {
         "t": "note",
         "x": "سؤال متكرر في الامتحان: «قارن بين النظام الرأسمالي والنظام الاشتراكي» — استخدم الجدول ده كما هو، ورتّب النقاط من حيث الملكية ثم القرار ثم الهدف."
        }
       ],
       "summary": {
        "points": [
         "النظام الاشتراكي = ملكية عامة لأدوات الإنتاج + تخطيط مركزي.",
         "سماته: ملكية عامة، تخطيط مركزي، الحد من حافز الربح، تقليل المنافسة، عدالة اجتماعية.",
         "مزاياه: عدالة التوزيع، الخدمات للجميع، تقليل البطالة، تقليل هدر الموارد.",
         "عيوبه: قلّة الحوافز، البطء والبيروقراطية، ضعف الجودة، عجز التخطيط عن تغطية الحاجات."
        ],
        "must": [
         "Socialism = public ownership of the means of production + central planning.",
         "Features: public ownership, central planning, limiting the profit motive, reducing competition, social justice.",
         "Advantages: fair distribution, public services, less unemployment. Defects: weak incentives, slow bureaucracy, poor quality."
        ]
       },
       "quiz": [
        {
         "q": "In socialism, the means of production are owned by:",
         "opts": [
          "Individuals",
          "The state or society publicly",
          "Foreign companies",
          "Trade unions"
         ],
         "a": 1,
         "e": "الملكية العامة (للدولة أو المجتمع) هي أساس النظام الاشتراكي."
        },
        {
         "q": "The economic decisions in socialism are taken by:",
         "opts": [
          "Market forces",
          "Central planning",
          "Consumers only",
          "Banks only"
         ],
         "a": 1,
         "e": "التخطيط المركزي هو اللي بيوجّه النشاط الاقتصادي في الاشتراكية."
        },
        {
         "q": "One advantage of the socialist system is:",
         "opts": [
          "Wide income inequality",
          "More equal distribution of income and wealth",
          "Weak public services",
          "Strong monopolies"
         ],
         "a": 1,
         "e": "من أهم مزايا الاشتراكية العدالة في توزيع الدخل والثروة."
        },
        {
         "q": "One defect of the socialist system is:",
         "opts": [
          "Too much competition",
          "Weak incentives for innovation and extra work",
          "Too much private ownership",
          "Very fast decisions"
         ],
         "a": 1,
         "e": "قلّة الحوافز للفرد على الابتكار والعمل الإضافي من أهم عيوب الاشتراكية."
        },
        {
         "q": "The main aim of production in socialism is:",
         "opts": [
          "Maximum private profit",
          "Satisfying society's needs",
          "Winning competition",
          "Exporting only"
         ],
         "a": 1,
         "e": "الهدف إشباع حاجات المجتمع مش أقصى ربح للفرد."
        },
        {
         "q": "Competition in socialism is:",
         "opts": [
          "Very strong",
          "Limited",
          "Forbidden by law in all cases",
          "The main regulator"
         ],
         "a": 1,
         "e": "المنافسة محدودة لأن الدولة هي المنتج الأساسي، والهدف تقليل هدر الموارد."
        },
        {
         "q": "Bureaucracy and slow decisions are:",
         "opts": [
          "Advantages of socialism",
          "Defects of socialism",
          "Features of capitalism",
          "Results of competition"
         ],
         "a": 1,
         "e": "البطء والبيروقراطية من عيوب التخطيط المركزي."
        },
        {
         "q": "Which is a shared aim of both systems?",
         "opts": [
          "Maximising profit",
          "Raising production and satisfying needs",
          "Removing private property",
          "Ending all planning"
         ],
         "a": 1,
         "e": "النظامان بيهدفوا لزيادة الإنتاج وإشباع الحاجات، لكن بوسائل وأولويات مختلفة."
        },
        {
         "q": "Public ownership means:",
         "opts": [
          "Ownership by one family",
          "Ownership by the state or the whole society",
          "Ownership by foreign investors",
          "No ownership at all"
         ],
         "a": 1,
         "e": "الملكية العامة = ملكية الدولة أو المجتمع لأدوات الإنتاج."
        },
        {
         "q": "Which statement about the two systems is correct?",
         "opts": [
          "Capitalism relies on central planning",
          "Socialism relies on public ownership and planning",
          "Both rely only on the profit motive",
          "Both forbid competition"
         ],
         "a": 1,
         "e": "الاشتراكية = ملكية عامة + تخطيط؛ الرأسمالية = ملكية خاصة + سوق."
        }
       ],
       "game": {
        "items": [
         [
          "في الاشتراكية أدوات الإنتاج ملكية عامة",
          true
         ],
         [
          "التخطيط المركزي من سمات النظام الاشتراكي",
          true
         ],
         [
          "النظام الاشتراكي يعتمد على المنافسة القوية",
          false
         ],
         [
          "من مزايا الاشتراكية العدالة في توزيع الدخل",
          true
         ],
         [
          "قلّة الحوافز من عيوب النظام الاشتراكي",
          true
         ],
         [
          "في الاشتراكية الهدف الأساسي أقصى ربح للفرد",
          false
         ],
         [
          "الاشتراكية توفر الخدمات الأساسية للجميع",
          true
         ],
         [
          "البيروقراطية وبطء القرار من مزايا الاشتراكية",
          false
         ],
         [
          "في الرأسمالية الملكية خاصة وفي الاشتراكية عامة",
          true
         ],
         [
          "النظام الاشتراكي يقلّل من حافز الربح",
          true
         ],
         [
          "المنافسة في الاشتراكية غير محدودة",
          false
         ],
         [
          "من عيوب الاشتراكية ضعف جودة بعض المنتجات",
          true
         ]
        ]
       }
      },
      {
       "n": 5,
       "id": "e1l5",
       "ar": "الدرس 5: مفاهيم الندرة وتكلفة الفرصة البديلة وأهميتها",
       "en": "Lesson 5 — Scarcity and Opportunity Cost",
       "drive": {
        "label": "دليل الطالب — مقرر الاقتصاد (الصف الثالث الثانوي الفني)",
        "url": "https://drive.google.com/file/d/1ECgVNAlOdcea-uMdI-Yb5v2IC67YSS2S/view"
       },
       "explain": [
        {
         "t": "h2",
         "x": "١) الندرة (Scarcity)"
        },
        {
         "t": "term",
         "en": "Scarcity — الندرة",
         "ar": "عدم كفاية الموارد الاقتصادية لإشباع كل الحاجات الإنسانية. يعني الموارد موجودة لكن أقل من الحاجات، ومش كلها مجانية."
        },
        {
         "t": "p",
         "x": "الندرة مش معناها إن الحاجة مش موجودة خالص، لكن معناها إنها أقل من المطلوب. عشان كده لازم نختار: نوزّع الموارد المحدودة على الحاجات المختلفة."
        },
        {
         "t": "h3",
         "x": "أنواع السلع من حيث الندرة"
        },
        {
         "t": "tbl",
         "head": [
          "النوع",
          "المعنى",
          "مثال"
         ],
         "rows": [
          [
           "Free Goods — السلع الحرة",
           "موجودة بكميات أكبر من الحاجة لها، ومالهاش ثمن",
           "الهواء، نور الشمس"
          ],
          [
           "Economic Goods — السلع الاقتصادية",
           "موارد نادرة، ليها ثمن، ومحتاجة مجهود لإنتاجها",
           "الخبز، الموبايل، البنزين"
          ]
         ]
        },
        {
         "t": "note",
         "x": "الندرة النسبية (Relative Scarcity): المورد نادر بالنسبة للحاجات والاستخدامات البديلة، حتى لو بدا متوفر في مكان معيّن."
        },
        {
         "t": "h2",
         "x": "٢) تكلفة الفرصة البديلة (Opportunity Cost)"
        },
        {
         "t": "term",
         "en": "Opportunity Cost — تكلفة الفرصة البديلة",
         "ar": "قيمة أفضل بديل تم التضحية به عند اتخاذ قرار. يعني: لما تختار حاجة، تكلفتها الحقيقية هي الحاجة التانية اللي سبتها."
        },
        {
         "t": "p",
         "x": "مثال: معاك 100 جنيه. تقدر تشتري كتاب أو تروح سينما. لو اخترت الكتاب، فتكلفة الفرصة البديلة هي قيمة تذكرة السينما اللي ضحّيت بها (مش الـ100 جنيه نفسها)."
        },
        {
         "t": "fig",
         "cap": "تكلفة الفرصة البديلة = أفضل بديل ضحّيت به",
         "svg": "<svg viewBox=\"0 0 340 130\"><rect x=\"20\" y=\"24\" width=\"130\" height=\"46\" rx=\"10\" fill=\"#ecfdf5\" stroke=\"#059669\"/><text x=\"85\" y=\"44\" font-size=\"11\" text-anchor=\"middle\" fill=\"#065f46\">الاختيار</text><text x=\"85\" y=\"60\" font-size=\"10\" text-anchor=\"middle\" fill=\"#1f2937\">كتاب بـ100 جنيه</text><rect x=\"190\" y=\"24\" width=\"130\" height=\"46\" rx=\"10\" fill=\"#fef2f2\" stroke=\"#dc2626\" stroke-dasharray=\"4 3\"/><text x=\"255\" y=\"44\" font-size=\"11\" text-anchor=\"middle\" fill=\"#991b1b\">التضحية</text><text x=\"255\" y=\"60\" font-size=\"10\" text-anchor=\"middle\" fill=\"#1f2937\">سينما بـ100 جنيه</text><path d=\"M152 47h34\" stroke=\"#94a3b8\" stroke-width=\"2\"/><path d=\"M186 47l-7-4v8z\" fill=\"#94a3b8\"/><text x=\"170\" y=\"98\" font-size=\"10\" text-anchor=\"middle\" fill=\"#64748b\">تكلفة الفرصة البديلة = قيمة السينما اللي ضحّيت بها</text><text x=\"170\" y=\"116\" font-size=\"10\" text-anchor=\"middle\" fill=\"#64748b\">مش المبلغ المدفوع، بل البديل الأفضل المتروك</text></svg>"
        },
        {
         "t": "h3",
         "x": "خطوات حساب تكلفة الفرصة البديلة"
        },
        {
         "t": "ul",
         "items": [
          "حدّد البدائل المتاحة قدامك.",
          "رتّب البدائل حسب القيمة (الأفضل بالنسبالك).",
          "اختَر بديل واحد.",
          "تكلفة الفرصة البديلة = قيمة أفضل بديل تاني ضحّيت به."
         ]
        },
        {
         "t": "h3",
         "x": "مثال محلول"
        },
        {
         "t": "p",
         "x": "شركة عندها ماكينة تقدر تنتج منتج (أ) وبتكسب 50,000 جنيه، أو منتج (ب) وبتكسب 40,000 جنيه. لو اختارت (أ)، فتكلفة الفرصة البديلة = 40,000 جنيه (أرباح (ب) اللي ضحّيت بها)."
        },
        {
         "t": "h2",
         "x": "٣) أهمية مفهومي الندرة وتكلفة الفرصة البديلة"
        },
        {
         "t": "ul",
         "items": [
          "بيساعدك تاخد قرارات أفضل: كل قرار ليه ثمن حتى لو مش بتدفع فلوس.",
          "بيساعد الدولة توزّع مواردها على المشروعات اللي عائدها أعلى.",
          "بيمنع هدر الموارد: قبل ما تنفّذ مشروع، شوف البديل الأعلى قيمة.",
          "بيفسّر ليه كل المجتمعات لازم تختار (المشكلة الاقتصادية)."
         ]
        },
        {
         "t": "h2",
         "x": "٤) علاقة الندرة بالاختيار"
        },
        {
         "t": "p",
         "x": "الندرة ← مشكلة اقتصادية ← لازم اختيار ← بالتالي تكلفة فرصة بديلة. السلسلة دي أساس كل تفكير اقتصادي، وأي سؤال عن «لماذا نختار؟» إجابته الندرة."
        }
       ],
       "summary": {
        "points": [
         "الندرة = الموارد أقل من الحاجات، وده أساس المشكلة الاقتصادية.",
         "السلع الحرة بلا ثمن ووفيرة، والسلع الاقتصادية نادرة وليها ثمن.",
         "تكلفة الفرصة البديلة = قيمة أفضل بديل تم التضحية به عند الاختيار.",
         "تكلفة الفرصة البديلة مش المبلغ المدفوع، لكن البديل الأفضل المتروك.",
         "الندرة → اختيار → تكلفة فرصة بديلة."
        ],
        "must": [
         "Scarcity = resources are not enough to satisfy all human wants.",
         "Free goods vs economic goods.",
         "Opportunity cost = the value of the best alternative given up when a choice is made."
        ]
       },
       "quiz": [
        {
         "q": "Scarcity means:",
         "opts": [
          "Goods are completely absent",
          "Resources are not enough to satisfy all wants",
          "Prices are high",
          "People have no money"
         ],
         "a": 1,
         "e": "الندرة = الموارد أقل من الحاجات، مش إن الحاجة غير موجودة."
        },
        {
         "q": "Opportunity cost is:",
         "opts": [
          "The money paid for a good",
          "The value of the best alternative given up",
          "The total cost of production",
          "A tax on goods"
         ],
         "a": 1,
         "e": "تكلفة الفرصة البديلة = قيمة أفضل بديل تم التضحية به."
        },
        {
         "q": "Air and sunlight are examples of:",
         "opts": [
          "Economic goods",
          "Free goods",
          "Capital goods",
          "Public goods"
         ],
         "a": 1,
         "e": "السلع الحرة موجودة بكميات أكبر من الحاجة ومالهاش ثمن."
        },
        {
         "q": "You have 100 pounds and choose a book instead of a cinema ticket. The opportunity cost is:",
         "opts": [
          "100 pounds",
          "The cinema ticket you gave up",
          "The book",
          "Nothing"
         ],
         "a": 1,
         "e": "التكلفة هي البديل الأفضل اللي ضحّيت به، وهو تذكرة السينما."
        },
        {
         "q": "The chain that explains the economic problem is:",
         "opts": [
          "Scarcity → choice → opportunity cost",
          "Choice → scarcity → money",
          "Opportunity cost → scarcity → choice",
          "Production → profit → scarcity"
         ],
         "a": 0,
         "e": "الندرة بتفرض الاختيار، والاختيار بيفرض تكلفة فرصة بديلة."
        },
        {
         "q": "Which of the following is an economic good?",
         "opts": [
          "Sunlight",
          "Air",
          "Bread",
          "Sea water in the ocean"
         ],
         "a": 2,
         "e": "الخبز سلعة اقتصادية: نادرة نسبيًا، ليها ثمن، ومحتاجة إنتاج."
        },
        {
         "q": "A firm chooses project A (profit 50,000) instead of project B (profit 40,000). Opportunity cost is:",
         "opts": [
          "50,000",
          "40,000",
          "90,000",
          "10,000"
         ],
         "a": 1,
         "e": "ضحّى بأرباح المشروع (ب) = 40,000 جنيه، فهي تكلفة الفرصة البديلة."
        },
        {
         "q": "Understanding opportunity cost helps mainly in:",
         "opts": [
          "Increasing prices",
          "Making better choices with limited resources",
          "Reducing taxes",
          "Avoiding all risk"
         ],
         "a": 1,
         "e": "المفهوم بيساعد في ترشيد القرارات وتوزيع الموارد المحدودة."
        },
        {
         "q": "Relative scarcity means:",
         "opts": [
          "A resource does not exist",
          "A resource is scarce compared with the alternative uses and wants",
          "A resource is free",
          "A resource is imported"
         ],
         "a": 1,
         "e": "الندرة نسبية: المورد نادر بالنسبة للحاجات والاستخدامات البديلة."
        },
        {
         "q": "Which statement is correct?",
         "opts": [
          "Free goods have a high price",
          "Economic goods are scarce and have a price",
          "Opportunity cost is always money paid",
          "Scarcity means no choices exist"
         ],
         "a": 1,
         "e": "السلع الاقتصادية نادرة وليها ثمن، والسلع الحرة بلا ثمن."
        }
       ],
       "game": {
        "items": [
         [
          "الندرة تعني أن الموارد أقل من الحاجات",
          true
         ],
         [
          "تكلفة الفرصة البديلة هي المبلغ المدفوع فقط",
          false
         ],
         [
          "الهواء من السلع الحرة",
          true
         ],
         [
          "تكلفة الفرصة البديلة = قيمة أفضل بديل تم التضحية به",
          true
         ],
         [
          "الخبز سلعة اقتصادية",
          true
         ],
         [
          "الندرة تعني عدم وجود المورد نهائيًا",
          false
         ],
         [
          "الندرة تفرض الاختيار",
          true
         ],
         [
          "كل السلع الاقتصادية مجانية",
          false
         ],
         [
          "نور الشمس من السلع الحرة",
          true
         ],
         [
          "الاختيار بين بديلين معناه التضحية بأحدهما",
          true
         ],
         [
          "مفهوم تكلفة الفرصة البديلة يساعد في ترشيد القرارات",
          true
         ],
         [
          "الندرة النسبية تعني أن المورد نادر بالنسبة للاستخدامات البديلة",
          true
         ]
        ]
       }
      }
     ]
    },
    {
     "id": "e2",
     "ar": "الوحدة الثانية — النشاط الاقتصادي",
     "lessons": [
      {
       "n": 1,
       "id": "e2l1",
       "ar": "الدرس 1: الهيكل التنظيمي — التعريف والأنواع",
       "en": "Lesson 1 — Organizational Structure: Definition & Types",
       "drive": {
        "label": "دليل الطالب — مقرر الاقتصاد (الصف الثالث الثانوي الفني)",
        "url": "https://drive.google.com/file/d/1ECgVNAlOdcea-uMdI-Yb5v2IC67YSS2S/view"
       },
       "drive2": {
        "label": "ملخص الاقتصاد — الترم الأول (إعداد أ. ناهد الشاذلي)",
        "url": "https://drive.google.com/file/d/1qzZwcYIJds46rv2SgkAPS3UZIPDUS1uX/view"
       },
       "explain": [
        {
         "t": "h2",
         "x": "١) يعني إيه هيكل تنظيمي؟ (Organizational Structure)"
        },
        {
         "t": "term",
         "en": "Organizational Structure — الهيكل التنظيمي",
         "ar": "بناء (Structure) بيحدّد الإدارات وأجزاءها الداخلية، وبيرتّب المستويات الإدارية في شكل هرمي، وبيوضّح مين بيعمل إيه، ومين بياخد الأوامر من مين."
        },
        {
         "t": "p",
         "x": "أي مشروع، صغير أو كبير، لازم يكون فيه تنظيم. لو كل واحد بيعمل اللي هو عايزه من غير تقسيم واضح، الشغل بيتلخبط والوقت والفلوس بيضيعوا. الهيكل التنظيمي هو الخريطة اللي بتقول: إيه الأقسام الموجودة، مين الرئيس ومين المرؤوس، ومين المسؤول عن إيه."
        },
        {
         "t": "p",
         "x": "مثال من الحياة: مدرستك نفسها عندها هيكل تنظيمي — مدير، وكلاء، رؤساء أقسام، مدرسين، وطلبة. كل مستوى ليه سلطة ومسؤولية محدّدة."
        },
        {
         "t": "h3",
         "x": "ليه الهيكل التنظيمي مهم؟ (Importance & Objectives)"
        },
        {
         "t": "ul",
         "items": [
          "بيحدّد إزاي تتوجّه الأنشطة: مين مسؤول عن كل نشاط.",
          "بيوزّع المهام (Division of Tasks) على الأقسام والأفراد بشكل واضح.",
          "بيحقّق التنسيق (Coordination) بين الأقسام عشان محدش يشتغل لوحده في اتجاه مختلف.",
          "بيمنع تكرار الشغل: مهمة واحدة مسؤول عنها شخص واحد.",
          "بيسهّل الإشراف (Supervision) والمتابعة وتقييم الأداء.",
          "بيحدّد مين بيشارك في صنع القرار (Decision Making) ومين بيتنفّذه.",
          "بيحقّق الأهداف التنظيمية (Organizational Objectives) بأقل تكلفة وأسرع وقت."
         ]
        },
        {
         "t": "note",
         "x": "الفكرة الأساسية: الهيكل التنظيمي مش ورقة في الدرج، هو اللي بيخلّي عشرين واحد يشتغلوا كأنهم شخص واحد منظّم."
        },
        {
         "t": "h2",
         "x": "٢) أنواع الهياكل التنظيمية (Types of Organizational Structures)"
        },
        {
         "t": "p",
         "x": "فيه ثلاث أنواع رئيسية، والفرق بينهم في: مين بياخد القرار، وكام مستوى إداري، وقد إيه القواعد صارمة."
        },
        {
         "t": "h3",
         "x": "أ) الهيكل ما قبل البيروقراطي (Pre-Bureaucratic Structure)"
        },
        {
         "t": "term",
         "en": "Pre-Bureaucratic — ما قبل البيروقراطي",
         "ar": "يُعرف كمان بريادة الأعمال (Entrepreneurial). بيفتقر لتوحيد المهام، وهو الأكثر شيوعًا في المنظمات صغيرة الحجم."
        },
        {
         "t": "ul",
         "items": [
          "هيكل مركزي: الرئيس هو اللي بينفّذ وياخد القرارات الرئيسية.",
          "معظم الاتصالات من جانب واحد: من الرئيس للمرؤوس.",
          "مفيد جدًا في الأعمال التجارية الصغيرة، وبيسهّل السيطرة والنمو السريع.",
          "مشكلته: كل حاجة معلّقة على شخص واحد، ولو كبر المشروع بيتلخبط."
         ]
        },
        {
         "t": "h3",
         "x": "ب) الهيكل البيروقراطي (Bureaucratic Structure)"
        },
        {
         "t": "term",
         "en": "Bureaucratic — البيروقراطي",
         "ar": "اقترحه ماكس فيبر (Max Weber). هيكل هرمي فيه تحديد دقيق للأدوار والمسؤوليات، ومستويات إدارية كتير."
        },
        {
         "t": "ul",
         "items": [
          "سلطة القرار بتمشي عبر خطوط متعددة: من الإدارة التنفيذية العليا → المديرين → رؤساء الأقاليم → مديري المتاجر.",
          "فيه إجراءات وسياسات وقيود صارمة ومشدّدة، وكل قسم ليه مخطط تنظيمي خاص.",
          "المعلومات والقرارات بتنتقل من أعلى الهرم لأسفله.",
          "ميزته: سيطرة المدير التنفيذي على أغلب القرارات، ونمط قيادة وسيطرة واضح، وثبات في الأداء.",
          "عيبه: بيقتل الإبداع والابتكار (Kills Creativity) جوه المؤسسة، وبطء في الاستجابة للتغيير."
         ]
        },
        {
         "t": "h3",
         "x": "ج) الهيكل ما بعد البيروقراطي (Post-Bureaucratic Structure)"
        },
        {
         "t": "term",
         "en": "Post-Bureaucratic — ما بعد البيروقراطي",
         "ar": "مصطلح بيوصف تنظيم بيحتفظ بالتسلسل الهرمي والسلطة لكن بيطوّر الأفكار: القرارات بتتبني على الحوار والتوافق (Consensus) بدل السلطة البحتة."
        },
        {
         "t": "ul",
         "items": [
          "مفتوح الحدود، والتسلسل الهرمي فيه أقل.",
          "القرار بيتّخذ أفقيًا حسب نموذج التوافق.",
          "بيُستخدم في المنظمات غير الربحية (Non-Profit) ومنظمات المجتمع المدني.",
          "هدفه تشجيع المشاركة ومساعدة الأشخاص اللي بيعانوا من الاضطهاد، مش تحقيق ربح بس."
         ]
        },
        {
         "t": "fig",
         "cap": "الفرق بين الهيكلين في شكل واحد",
         "svg": "<svg viewBox=\"0 0 360 190\"><text x=\"70\" y=\"16\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">هرمي (Bureaucratic)</text><rect x=\"40\" y=\"26\" width=\"60\" height=\"24\" rx=\"6\" fill=\"#eef2ff\" stroke=\"#4f46e5\"/><text x=\"70\" y=\"42\" font-size=\"10\" text-anchor=\"middle\">مدير عام</text><rect x=\"16\" y=\"72\" width=\"52\" height=\"22\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#94a3b8\"/><text x=\"42\" y=\"87\" font-size=\"10\" text-anchor=\"middle\">إدارة</text><rect x=\"74\" y=\"72\" width=\"52\" height=\"22\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#94a3b8\"/><text x=\"100\" y=\"87\" font-size=\"10\" text-anchor=\"middle\">إدارة</text><rect x=\"16\" y=\"116\" width=\"52\" height=\"22\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#94a3b8\"/><text x=\"42\" y=\"131\" font-size=\"10\" text-anchor=\"middle\">قسم</text><rect x=\"74\" y=\"116\" width=\"52\" height=\"22\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#94a3b8\"/><text x=\"100\" y=\"131\" font-size=\"10\" text-anchor=\"middle\">قسم</text><path d=\"M70 50v14M70 64H42v8M70 64h30v8M42 94v12M100 94v12\" stroke=\"#94a3b8\" stroke-width=\"1.6\" fill=\"none\"/><text x=\"255\" y=\"16\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">أفقي (Post-Bureaucratic)</text><rect x=\"190\" y=\"40\" width=\"60\" height=\"24\" rx=\"6\" fill=\"#ecfdf5\" stroke=\"#059669\"/><text x=\"220\" y=\"56\" font-size=\"10\" text-anchor=\"middle\">فريق</text><rect x=\"264\" y=\"40\" width=\"60\" height=\"24\" rx=\"6\" fill=\"#ecfdf5\" stroke=\"#059669\"/><text x=\"294\" y=\"56\" font-size=\"10\" text-anchor=\"middle\">فريق</text><rect x=\"190\" y=\"96\" width=\"60\" height=\"24\" rx=\"6\" fill=\"#ecfdf5\" stroke=\"#059669\"/><text x=\"220\" y=\"112\" font-size=\"10\" text-anchor=\"middle\">فريق</text><rect x=\"264\" y=\"96\" width=\"60\" height=\"24\" rx=\"6\" fill=\"#ecfdf5\" stroke=\"#059669\"/><text x=\"294\" y=\"112\" font-size=\"10\" text-anchor=\"middle\">فريق</text><path d=\"M250 52h14M250 108h14M220 64v32M294 64v32\" stroke=\"#34d399\" stroke-width=\"1.6\" fill=\"none\"/><text x=\"255\" y=\"150\" font-size=\"10\" text-anchor=\"middle\" fill=\"#64748b\">قرار بالتوافق (Consensus)</text><text x=\"70\" y=\"150\" font-size=\"10\" text-anchor=\"middle\" fill=\"#64748b\">قرار من أعلى لأسفل</text><text x=\"180\" y=\"178\" font-size=\"10\" text-anchor=\"middle\" fill=\"#64748b\">الهرمي = سيطرة وثبات · الأفقي = مشاركة ومرونة</text></svg>"
        },
        {
         "t": "h2",
         "x": "٣) مين اللي بيختار نوع الهيكل؟"
        },
        {
         "t": "p",
         "x": "اختيار الهيكل بيعتمد على حجم المشروع وطبيعة نشاطه وسرعة التغيير في السوق. المشروع الصغير بيبدأ بما قبل البيروقراطي، ولما يكبر بيحتاج قواعد ومستويات (بيروقراطي)، والمنظمات اللي بتعتمد على الإبداع بتميل لما بعد البيروقراطي."
        },
        {
         "t": "tbl",
         "head": [
          "المعيار",
          "ما قبل البيروقراطي",
          "البيروقراطي",
          "ما بعد البيروقراطي"
         ],
         "rows": [
          [
           "حجم المنظمة",
           "صغير",
           "كبير",
           "متوسط/كبير"
          ],
          [
           "مستويات إدارية",
           "قليلة جدًا",
           "كتير",
           "قليلة"
          ],
          [
           "مصدر القرار",
           "الرئيس",
           "أعلى الهرم",
           "التوافق والحوار"
          ],
          [
           "القواعد",
           "شبه معدومة",
           "صارمة ومكتوبة",
           "مرنة"
          ],
          [
           "الميزة",
           "سرعة ونمو",
           "ثبات وسيطرة",
           "مشاركة وإبداع"
          ],
          [
           "العيب",
           "مركزية زائدة",
           "بطء وقتل الإبداع",
           "قد يضعف الانضباط"
          ]
         ]
        },
        {
         "t": "note",
         "x": "لو نسيت في الامتحان: افتكر ترتيب الزمن — قبل البيروقراطية (بسيط ومركزي) → البيروقراطية (قواعد وهرم) → بعد البيروقراطية (توافق ومرونة)."
        }
       ],
       "summary": {
        "points": [
         "الهيكل التنظيمي: بناء يحدد الإدارات وأجزاءها الداخلية ومستويات إدارية في شكل هرمي.",
         "أهميته: توجيه الأنشطة، توزيع المهام، التنسيق، الإشراف، تحديد مهام الأفراد والمشاركة في القرار.",
         "ما قبل البيروقراطي: صغير الحجم، مركزي، اتصالات من جانب واحد، مفيد للأعمال التجارية والنمو.",
         "البيروقراطي (ماكس فيبر): هرمي، أدوار ومسؤوليات محددة، إجراءات صارمة، يقتل الإبداع.",
         "ما بعد البيروقراطي: يحتفظ بالسلطة لكن القرار بالحوار والتوافق، مفتوح الحدود، للمنظمات غير الربحية."
        ],
        "en": [
         "Organizational structure = the build that defines departments, their internal parts, and administrative levels in a pyramid shape.",
         "Pre-bureaucratic: small, centralized, one-way communication.",
         "Bureaucratic (Max Weber): pyramid, strict rules and procedures, kills creativity.",
         "Post-bureaucratic: keeps hierarchy but decisions by consensus; open boundaries."
        ]
       },
       "quiz": [
        {
         "q": "An organizational structure is best described as:",
         "opts": [
          "A list of the company's products",
          "The build that defines departments and administrative levels in a pyramid shape",
          "The company's yearly profit plan",
          "A contract between the owner and workers"
         ],
         "a": 1,
         "e": "التعريف: بناء بيحدد الإدارات وأجزاءها الداخلية ومستويات إدارية في شكل هرمي."
        },
        {
         "q": "Which structure is the most common in small organizations?",
         "opts": [
          "Bureaucratic",
          "Post-bureaucratic",
          "Pre-bureaucratic",
          "Matrix"
         ],
         "a": 2,
         "e": "ما قبل البيروقراطي (ريادة الأعمال) هو الأكثر شيوعًا في المنظمات صغيرة الحجم."
        },
        {
         "q": "In the pre-bureaucratic structure, communication is mostly:",
         "opts": [
          "From all sides equally",
          "One way from the head to subordinates",
          "Only between departments",
          "Through consensus meetings"
         ],
         "a": 1,
         "e": "الاتصالات فيه من جانب واحد: من الرئيس للمرؤوس."
        },
        {
         "q": "Who proposed the bureaucratic structure?",
         "opts": [
          "Charles Handy",
          "Max Weber",
          "Adam Smith",
          "Peter Drucker"
         ],
         "a": 1,
         "e": "ماكس فيبر (Max Weber) هو اللي اقترح الهيكل البيروقراطي."
        },
        {
         "q": "One main disadvantage of the bureaucratic structure is:",
         "opts": [
          "It kills creativity and innovation",
          "It has no clear responsibilities",
          "It cannot grow",
          "It has no rules"
         ],
         "a": 0,
         "e": "من سلبياته إنه بيقتل الإبداع والابتكار جوه المؤسسة."
        },
        {
         "q": "In the bureaucratic structure, decisions move:",
         "opts": [
          "From bottom to top only",
          "From the top of the pyramid to the bottom",
          "Randomly",
          "Only inside each department without a manager"
         ],
         "a": 1,
         "e": "المعلومات والقرارات بتنتقل من أعلى الهرم الإداري لأسفله."
        },
        {
         "q": "The post-bureaucratic structure takes decisions based on:",
         "opts": [
          "Pure authority",
          "Dialogue and consensus",
          "Profit only",
          "Seniority only"
         ],
         "a": 1,
         "e": "القرارات بتستند على الحوار والتوافق بدل السلطة البحتة."
        },
        {
         "q": "The post-bureaucratic structure is mostly used in:",
         "opts": [
          "Large factories only",
          "Non-profit organizations and community organizations",
          "Army units",
          "Government tax offices"
         ],
         "a": 1,
         "e": "بيُستخدم في المنظمات غير الربحية أو منظمات المجتمع."
        },
        {
         "q": "Which of the following is NOT an objective of organizational structure?",
         "opts": [
          "Dividing tasks",
          "Coordinating activities",
          "Supervising work",
          "Increasing the number of managers for its own sake"
         ],
         "a": 3,
         "e": "الهدف تنظيم الشغل مش تكثير المديرين. الهيكل بيوزّع مهام وينسّق ويشرف."
        },
        {
         "q": "A structure with many administrative levels and strict written procedures is:",
         "opts": [
          "Pre-bureaucratic",
          "Bureaucratic",
          "Post-bureaucratic",
          "Free structure"
         ],
         "a": 1,
         "e": "كتر المستويات الإدارية والإجراءات الصارمة = الهيكل البيروقراطي."
        }
       ],
       "game": {
        "items": [
         [
          "الهيكل التنظيمي بيرتّب المستويات الإدارية في شكل هرمي",
          true
         ],
         [
          "ما قبل البيروقراطي أكتر شيوعًا في الشركات الكبيرة",
          false
         ],
         [
          "في الهيكل البيروقراطي القرارات بتنتقل من أعلى لأسفل",
          true
         ],
         [
          "الهيكل البيروقراطي بيشجّع الإبداع",
          false
         ],
         [
          "ماكس فيبر اقترح الهيكل البيروقراطي",
          true
         ],
         [
          "ما بعد البيروقراطي بيعتمد على التوافق والحوار",
          true
         ],
         [
          "الاتصالات في ما قبل البيروقراطي من كل الاتجاهات",
          false
         ],
         [
          "الهيكل بيحدّد مين بيشارك في صنع القرار",
          true
         ],
         [
          "ما بعد البيروقراطي بيُستخدم في المنظمات غير الربحية",
          true
         ],
         [
          "الهيكل البيروقراطي فيه مستويات إدارية قليلة",
          false
         ],
         [
          "توزيع المهام من أهداف الهيكل التنظيمي",
          true
         ],
         [
          "الهيكل التنظيمي مالوش علاقة بالإشراف",
          false
         ]
        ]
       }
      },
      {
       "n": 2,
       "id": "e2l2",
       "ar": "الدرس 2: مبادئ الهيكل التنظيمي",
       "en": "Lesson 2 — Principles of Organizational Structure",
       "drive": {
        "label": "دليل الطالب — مقرر الاقتصاد (الصف الثالث الثانوي الفني)",
        "url": "https://drive.google.com/file/d/1ECgVNAlOdcea-uMdI-Yb5v2IC67YSS2S/view"
       },
       "drive2": {
        "label": "ملخص الاقتصاد — الترم الأول (إعداد أ. ناهد الشاذلي)",
        "url": "https://drive.google.com/file/d/1qzZwcYIJds46rv2SgkAPS3UZIPDUS1uX/view"
       },
       "explain": [
        {
         "t": "h2",
         "x": "١) يعني إيه مبادئ الهيكل التنظيمي؟ (Principles of Organizational Structure)"
        },
        {
         "t": "term",
         "en": "Principles — المبادئ",
         "ar": "قواعد أساسية لازم تتوفر في أي هيكل تنظيمي عشان يشتغل صح. لو مبدأ منها اتحلّ، الشغل بيدخل في تعارض وارتباك."
        },
        {
         "t": "p",
         "x": "الدرس ده هو اللي بيسمّيه مدرسك (المبادئ). فكرته بسيطة: الهيكل مش رسمة، الهيكل قواعد بتطبّق. فيه سبعة مبادئ لازم تعرفهم بالاسم الإنجليزي ومعناهم بالعربي."
        },
        {
         "t": "h2",
         "x": "٢) المبادئ السبعة واحد واحد"
        },
        {
         "t": "h3",
         "x": "أ) مبدأ تقسيم العمل (Division of Work)"
        },
        {
         "t": "term",
         "en": "Division of Work — تقسيم العمل",
         "ar": "كل فرد مسئول عن جزء من العمل. تقسيم الشغل على أجزاء صغيرة يخلّي الشخص يتخصّص، والتخصص بيرفع الكفاءة ويقلّل الوقت."
        },
        {
         "t": "p",
         "x": "مثال: في مطعم، واحد بيطبخ وواحد بيقدّم وواحد بيحاسب. لو كل واحد عمل كل حاجة، الخدمة هتبقى بطيئة."
        },
        {
         "t": "h3",
         "x": "ب) مبدأ الوظيفة (Function Principle)"
        },
        {
         "t": "term",
         "en": "Function Principle — مبدأ الوظيفة",
         "ar": "التقسيم بيتم بناءً على الوظائف ونوع العمل، مش على أساس الأشخاص أو القرابة."
        },
        {
         "t": "p",
         "x": "يعني قسم مبيعات، قسم إنتاج، قسم مالية، قسم موارد بشرية. كل قسم بيضم الشغل اللي من نفس النوع."
        },
        {
         "t": "h3",
         "x": "ج) مبدأ المرونة (Flexibility)"
        },
        {
         "t": "term",
         "en": "Flexibility — المرونة",
         "ar": "قابلية الهيكل للتكيّف مع المتغيرات الخارجية والداخلية دون الحاجة لتعديل جوهري فيه."
        },
        {
         "t": "p",
         "x": "السوق بيتغير، والتكنولوجيا بتتغير. الهيكل المرن بيمتص التغيير من غير ما يحتاج إعادة بناء كل مرة."
        },
        {
         "t": "h3",
         "x": "د) مبدأ وحدة الهدف (Unity of Objective)"
        },
        {
         "t": "term",
         "en": "Unity of Objective — وحدة الهدف",
         "ar": "الهدف اللي بيسعى لتحقيقه كل أجزاء التنظيم لازم يكون هدف واحد واضح، وكل قسم بيخدمه."
        },
        {
         "t": "p",
         "x": "لو قسم المبيعات بيبيع أكتر وقسم الإنتاج بيقلّل التكلفة على حساب الجودة، والاتنين مش على هدف واحد، التنظيم بيتعب."
        },
        {
         "t": "h3",
         "x": "هـ) مبدأ تساوي المسؤولية مع السلطة (Parity of Responsibility and Authority)"
        },
        {
         "t": "term",
         "en": "Responsibility & Authority — المسؤولية والسلطة",
         "ar": "لكل مسؤولية وظيفة وسلطة تشرف على أدائها. يعني اللي مسؤول عن حاجة لازم يكون معاه سلطة تنفيذها."
        },
        {
         "t": "p",
         "x": "مش منطقي أقولك أنت مسؤول عن المخزن ومش معاك حق تصرف أو ترفض استلام بضاعة غلط."
        },
        {
         "t": "h3",
         "x": "و) مبدأ قصر السلطة / قِصر سلسلة السلطة (Short Chain of Command)"
        },
        {
         "t": "term",
         "en": "Short Chain of Command — قِصر سلسلة السلطة",
         "ar": "كلما قلّت المستويات الإدارية زادت الفاعلية الإدارية. المستويات الكتير بتطوّل وقت القرار وتضيّع المعلومات."
        },
        {
         "t": "p",
         "x": "لو الموظف محتاج موافقة أربع مستويات عشان يشتري ورق، القرار هيوصل بعد أسبوع."
        },
        {
         "t": "h3",
         "x": "ز) مبدأ وحدة الرئاسة / وحدة القيادة (Unity of Command)"
        },
        {
         "t": "term",
         "en": "Unity of Command — وحدة الرئاسة",
         "ar": "لكل موظف رئيس واحد بياخد منه التعليمات والأوامر والتوجيهات."
        },
        {
         "t": "p",
         "x": "موظف ليه رئيسين بيتلقى أوامر متعارضة، ومحدش بيتحمّل المسؤولية. ده أشهر مبدأ في الإدارة."
        },
        {
         "t": "fig",
         "cap": "المبادئ السبعة في نظرة واحدة",
         "svg": "<svg viewBox=\"0 0 360 210\"><circle cx=\"180\" cy=\"105\" r=\"52\" fill=\"#eef2ff\" stroke=\"#4f46e5\"/><text x=\"180\" y=\"100\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">الهيكل</text><text x=\"180\" y=\"118\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">التنظيمي</text><g font-size=\"10\" fill=\"#1f2937\"><rect x=\"8\" y=\"18\" width=\"96\" height=\"24\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#94a3b8\"/><text x=\"56\" y=\"34\" text-anchor=\"middle\">تقسيم العمل</text><rect x=\"8\" y=\"94\" width=\"96\" height=\"24\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#94a3b8\"/><text x=\"56\" y=\"110\" text-anchor=\"middle\">مبدأ الوظيفة</text><rect x=\"8\" y=\"170\" width=\"96\" height=\"24\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#94a3b8\"/><text x=\"56\" y=\"186\" text-anchor=\"middle\">المرونة</text><rect x=\"256\" y=\"18\" width=\"96\" height=\"24\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#94a3b8\"/><text x=\"304\" y=\"34\" text-anchor=\"middle\">وحدة الهدف</text><rect x=\"256\" y=\"94\" width=\"96\" height=\"24\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#94a3b8\"/><text x=\"304\" y=\"110\" text-anchor=\"middle\">مسؤولية = سلطة</text><rect x=\"256\" y=\"170\" width=\"96\" height=\"24\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#94a3b8\"/><text x=\"304\" y=\"186\" text-anchor=\"middle\">وحدة الرئاسة</text></g><rect x=\"120\" y=\"52\" width=\"120\" height=\"22\" rx=\"8\" fill=\"#ecfdf5\" stroke=\"#059669\"/><text x=\"180\" y=\"67\" font-size=\"10\" text-anchor=\"middle\" fill=\"#1f2937\">قِصر سلسلة السلطة</text><path d=\"M104 30l22 22M104 106h20M104 182l22-24M256 30l-22 22M256 106h-20M256 182l-22-24\" stroke=\"#cbd5e1\" stroke-width=\"1.4\"/></svg>"
        },
        {
         "t": "h2",
         "x": "٣) إزاي بيسألوك في الامتحان؟"
        },
        {
         "t": "tbl",
         "head": [
          "اللي بيتقال في السؤال",
          "المبدأ"
         ],
         "rows": [
          [
           "كل فرد مسئول عن جزء من العمل",
           "تقسيم العمل (Division of Work)"
          ],
          [
           "التقسيم على أساس نوع العمل والوظائف",
           "مبدأ الوظيفة"
          ],
          [
           "القدرة على التكيّف مع المتغيرات",
           "المرونة"
          ],
          [
           "هدف واحد يسعى له التنظيم",
           "وحدة الهدف"
          ],
          [
           "لكل مسؤولية سلطة تشرف على أدائها",
           "تساوي المسؤولية مع السلطة"
          ],
          [
           "قلة المستويات الإدارية تزيد الفاعلية",
           "قِصر سلسلة السلطة"
          ],
          [
           "لكل موظف رئيس واحد",
           "وحدة الرئاسة"
          ]
         ]
        },
        {
         "t": "note",
         "x": "أكتر سؤال بيتكرر: الفرق بين «وحدة الرئاسة» و«قِصر سلسلة السلطة». وحدة الرئاسة = رئيس واحد لكل موظف. قِصر السلسلة = مستويات إدارية أقل."
        }
       ],
       "summary": {
        "points": [
         "المبادئ هي قواعد لازم تتوفر في الهيكل عشان يشتغل صح.",
         "تقسيم العمل: كل فرد مسئول عن جزء من العمل.",
         "مبدأ الوظيفة: التقسيم على أساس الوظائف ونوع العمل.",
         "المرونة: التكيّف مع المتغيرات دون تعديل جوهري.",
         "وحدة الهدف: هدف واحد يسعى له كل التنظيم.",
         "تساوي المسؤولية مع السلطة: لكل مسؤولية سلطة تشرف على أدائها.",
         "قِصر سلسلة السلطة: قلة المستويات الإدارية تزيد الفاعلية.",
         "وحدة الرئاسة: لكل موظف رئيس واحد يأخذ منه التعليمات."
        ],
        "en": [
         "Division of Work: each person is responsible for part of the work.",
         "Function principle: division based on functions and type of work.",
         "Flexibility: adapt to internal and external changes without a major change.",
         "Unity of objective: one clear objective for the whole organization.",
         "Responsibility = Authority: every responsibility has authority to perform it.",
         "Short chain of command: fewer administrative levels = more effectiveness.",
         "Unity of command: every employee has one boss."
        ]
       },
       "quiz": [
        {
         "q": "\"Every employee takes instructions from one boss\" describes:",
         "opts": [
          "Unity of objective",
          "Unity of command",
          "Span of control",
          "Division of work"
         ],
         "a": 1,
         "e": "ده مبدأ وحدة الرئاسة (Unity of Command): رئيس واحد لكل موظف."
        },
        {
         "q": "Dividing the organization by type of work (sales, production, finance) is:",
         "opts": [
          "The function principle",
          "Unity of command",
          "Short chain of command",
          "Flexibility"
         ],
         "a": 0,
         "e": "مبدأ الوظيفة: التقسيم بناءً على الوظائف ونوع العمل."
        },
        {
         "q": "\"Fewer administrative levels increase administrative effectiveness\" is:",
         "opts": [
          "Unity of objective",
          "Parity of authority and responsibility",
          "Short chain of command",
          "Division of work"
         ],
         "a": 2,
         "e": "ده مبدأ قِصر سلسلة السلطة: كلما قلت المستويات زادت الفاعلية."
        },
        {
         "q": "The principle that every responsibility must have authority to perform it is:",
         "opts": [
          "Unity of command",
          "Parity of responsibility with authority",
          "Flexibility",
          "Unity of objective"
         ],
         "a": 1,
         "e": "تساوي المسؤولية مع السلطة: اللي مسؤول لازم معاه سلطة ينفّذ."
        },
        {
         "q": "Adapting the structure to internal and external changes without a major change is:",
         "opts": [
          "Flexibility",
          "Function",
          "Unity of command",
          "Short chain"
         ],
         "a": 0,
         "e": "المرونة: القدرة على التكيّف مع المتغيرات دون تعديل جوهري."
        },
        {
         "q": "\"Each individual is responsible for part of the work\" is the principle of:",
         "opts": [
          "Unity of objective",
          "Division of work",
          "Unity of command",
          "Parity"
         ],
         "a": 1,
         "e": "تقسيم العمل (Division of Work)."
        },
        {
         "q": "An employee receiving orders from two managers violates:",
         "opts": [
          "Division of work",
          "Unity of command",
          "Flexibility",
          "Unity of objective"
         ],
         "a": 1,
         "e": "لأن وحدة الرئاسة بتقول: رئيس واحد بس."
        },
        {
         "q": "All parts of the organization working toward one clear goal is:",
         "opts": [
          "Unity of objective",
          "Short chain of command",
          "Function principle",
          "Flexibility"
         ],
         "a": 0,
         "e": "وحدة الهدف: هدف واحد لكل أجزاء التنظيم."
        },
        {
         "q": "Which principle is broken when a storekeeper is responsible for stock but cannot refuse wrong deliveries?",
         "opts": [
          "Unity of command",
          "Parity of responsibility with authority",
          "Division of work",
          "Unity of objective"
         ],
         "a": 1,
         "e": "مسؤولية بدون سلطة = خرق لمبدأ تساوي المسؤولية مع السلطة."
        },
        {
         "q": "A structure with many management levels mostly suffers from:",
         "opts": [
          "Faster decisions",
          "Slower decisions and distorted information",
          "More creativity",
          "Fewer procedures"
         ],
         "a": 1,
         "e": "كتر المستويات بيطوّل وقت القرار وبيشوّه المعلومات، وده سبب مبدأ قِصر السلسلة."
        }
       ],
       "game": {
        "items": [
         [
          "وحدة الرئاسة: لكل موظف رئيس واحد",
          true
         ],
         [
          "قِصر سلسلة السلطة معناه كتر المستويات الإدارية",
          false
         ],
         [
          "تقسيم العمل معناه كل فرد مسئول عن جزء من العمل",
          true
         ],
         [
          "مبدأ الوظيفة بيقسّم على أساس الأشخاص والقرابة",
          false
         ],
         [
          "المرونة معناها التكيّف مع المتغيرات",
          true
         ],
         [
          "تساوي المسؤولية مع السلطة: مسؤولية بدون سلطة",
          false
         ],
         [
          "وحدة الهدف: هدف واحد للتنظيم كله",
          true
         ],
         [
          "المرونة تعني تعديل جوهري كل شهر",
          false
         ],
         [
          "المبادئ السبعة قواعد لازم تتوفر في الهيكل",
          true
         ],
         [
          "وحدة الرئاسة تسمح لموظف برئيسين",
          false
         ],
         [
          "قِصر السلسلة بيقلل وقت القرار",
          true
         ],
         [
          "مبدأ الوظيفة بيقسّم على أساس نوع العمل",
          true
         ]
        ]
       }
      },
      {
       "n": 3,
       "id": "e2l3",
       "ar": "الدرس 3: الطلب والعرض والمنافسة",
       "en": "Lesson 3 — Demand, Supply & Competition",
       "drive": {
        "label": "دليل الطالب — مقرر الاقتصاد (الصف الثالث الثانوي الفني)",
        "url": "https://drive.google.com/file/d/1ECgVNAlOdcea-uMdI-Yb5v2IC67YSS2S/view"
       },
       "drive2": {
        "label": "ملخص الاقتصاد — الترم الأول (إعداد أ. ناهد الشاذلي)",
        "url": "https://drive.google.com/file/d/1qzZwcYIJds46rv2SgkAPS3UZIPDUS1uX/view"
       },
       "explain": [
        {
         "t": "h2",
         "x": "١) الطلب (Demand)"
        },
        {
         "t": "term",
         "en": "Demand — الطلب",
         "ar": "الكميات اللي يكون المستهلكون مستعدين وقادرين على شراءها عند الأثمان المحتملة لها في فترة زمنية معيّنة، مع بقاء الأشياء الأخرى على حالها."
        },
        {
         "t": "note",
         "x": "كلمة مهمة في التعريف: مستعدين وقادرين. الرغبة لوحدها مش طلب. لو عايز عربية ومش معاك فلوس، دي رغبة مش طلب."
        },
        {
         "t": "h3",
         "x": "عوامل تحديد الطلب (Determinants of Demand)"
        },
        {
         "t": "ul",
         "items": [
          "عدد المستهلكين في السوق.",
          "دخل المستهلك أو دخول المستهلكين.",
          "أذواق ورغبات المستهلكين.",
          "أسعار السلع البديلة (Substitute Goods)."
         ]
        },
        {
         "t": "term",
         "en": "Law of Demand — قانون الطلب",
         "ar": "الكمية المطلوبة في فترة زمنية معيّنة بتزيد بانخفاض السعر وتتناقص بارتفاع السعر، بفرض بقاء الأشياء الأخرى على حالها."
        },
        {
         "t": "p",
         "x": "يعني العلاقة بين السعر والكمية المطلوبة علاقة عكسية. لو السعر نزل، الناس بتشتري أكتر؛ ولو السعر زاد، الناس بتقلّل الشراء. لما الطلب يتمدد بانخفاض الثمن وبيتكمش بارتفاعه، ده اسمه الطلب الكلي في السوق."
        },
        {
         "t": "h3",
         "x": "انتقال منحنى الطلب (Shift of the Demand Curve)"
        },
        {
         "t": "term",
         "en": "Shift of Demand Curve — انتقال منحنى الطلب",
         "ar": "لو الدخل اتغير، منحنى الطلب بينتقل لأعلى في حالة ارتفاع الدخل، ولأسفل في حالة انخفاض الدخل."
        },
        {
         "t": "p",
         "x": "فرق مهم: تغيّر السعر بيحرّكنا على نفس المنحنى (كمية أكتر أو أقل)، لكن تغيّر الدخل أو الأذواق بينقل المنحنى نفسه."
        },
        {
         "t": "h3",
         "x": "طلب الفرد وطلب السوق"
        },
        {
         "t": "term",
         "en": "Market Demand — طلب السوق",
         "ar": "طلب السوق = مجموع طلبات الأفراد في هذا السوق."
        },
        {
         "t": "h2",
         "x": "٢) العرض (Supply)"
        },
        {
         "t": "term",
         "en": "Supply — العرض",
         "ar": "كمية البضائع اللي يكون البائعون مستعدين لبيعها عند الأسعار المختلفة."
        },
        {
         "t": "h3",
         "x": "العوامل المؤثرة في العرض"
        },
        {
         "t": "ul",
         "items": [
          "أسعار السلع الأخرى.",
          "أسعار عوامل الإنتاج (تكلفة الإنتاج).",
          "العوامل الطبيعية (زي الزراعة اللي بتتأثر بالجو).",
          "التنبؤ بالأسعار المستقبلية.",
          "عوامل أخرى (تكنولوجيا، ضرائب، دعم)."
         ]
        },
        {
         "t": "term",
         "en": "Law of Supply — قانون العرض",
         "ar": "تؤدي الزيادة في السعر إلى زيادة الكمية المعروضة، مع الحفاظ على ثبات العوامل الأخرى. يعني العلاقة بين السعر والكمية المعروضة طردية."
        },
        {
         "t": "h2",
         "x": "٣) التوازن بين العرض والطلب (Equilibrium)"
        },
        {
         "t": "term",
         "en": "Law of Supply and Demand — قانون العرض والطلب",
         "ar": "مبدأ اقتصادي بيفسّر العلاقة بين المعروض والمطلوب من السلع والخدمات وأسعارها."
        },
        {
         "t": "tbl",
         "head": [
          "التغيّر",
          "النتيجة على السعر التوازني",
          "النتيجة على الكمية التوازنية"
         ],
         "rows": [
          [
           "زيادة المعروض مع ثبات الطلب",
           "ينخفض",
           "تزيد"
          ],
          [
           "انخفاض المعروض مع ثبات الطلب",
           "يرتفع",
           "تنخفض"
          ],
          [
           "زيادة الطلب مع ثبات العرض",
           "يرتفع",
           "تزيد"
          ],
          [
           "انخفاض الطلب مع ثبات العرض",
           "ينخفض",
           "تنخفض"
          ]
         ]
        },
        {
         "t": "fig",
         "cap": "نقطة التوازن: حيث يتقاطع العرض والطلب",
         "svg": "<svg viewBox=\"0 0 340 190\"><line x1=\"40\" y1=\"160\" x2=\"320\" y2=\"160\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/><line x1=\"40\" y1=\"160\" x2=\"40\" y2=\"20\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/><text x=\"180\" y=\"182\" font-size=\"10\" text-anchor=\"middle\" fill=\"#64748b\">الكمية (Quantity)</text><text x=\"16\" y=\"90\" font-size=\"10\" text-anchor=\"middle\" fill=\"#64748b\" transform=\"rotate(-90 16 90)\">السعر (Price)</text><line x1=\"70\" y1=\"40\" x2=\"290\" y2=\"140\" stroke=\"#ef4444\" stroke-width=\"2\"/><text x=\"296\" y=\"146\" font-size=\"10\" fill=\"#ef4444\">Demand</text><line x1=\"70\" y1=\"140\" x2=\"290\" y2=\"40\" stroke=\"#059669\" stroke-width=\"2\"/><text x=\"296\" y=\"46\" font-size=\"10\" fill=\"#059669\">Supply</text><circle cx=\"180\" cy=\"90\" r=\"4\" fill=\"#4f46e5\"/><line x1=\"180\" y1=\"90\" x2=\"180\" y2=\"160\" stroke=\"#4f46e5\" stroke-dasharray=\"3 3\"/><line x1=\"40\" y1=\"90\" x2=\"180\" y2=\"90\" stroke=\"#4f46e5\" stroke-dasharray=\"3 3\"/><text x=\"196\" y=\"84\" font-size=\"10\" fill=\"#4f46e5\">Equilibrium</text></svg>"
        },
        {
         "t": "h2",
         "x": "٤) المنافسة الكاملة والمنافسة الاحتكارية"
        },
        {
         "t": "term",
         "en": "Competition — المنافسة",
         "ar": "بتعتمد على وجود عدد كبير من المنتجين بيتنافسوا بينهم لجذب المستهلكين عن طريق التخفيض المستمر في أسعار السلع."
        },
        {
         "t": "p",
         "x": "في سوق المنافسة الكاملة، ثمن السلعة بيتحدد بالتفاعل بين الطلب الكلي والعرض الكلي. وأي منتج أو مشروع بمفرده ما يقدرش يأثر على الثمن ده أو يغيّره، فأي وحدة ينتجها وتبيع في السوق هتُباع بالثمن المحدد، وبالتالي حصيلة بيع كل وحدة إضافية (الإيراد الحدي — Marginal Revenue) بتساوي الثمن."
        },
        {
         "t": "tbl",
         "head": [
          "المقارنة",
          "المنافسة الكاملة",
          "المنافسة الاحتكارية"
         ],
         "rows": [
          [
           "عدد البائعين والمشترين",
           "كبير جدًا",
           "كبير لكن أقل من الكاملة"
          ],
          [
           "تأثير المنتج على السعر",
           "لا يستطيع التأثير — آخذ للسعر (Price Taker)، ومنحنى طلبه نهائي المرونة",
           "تأثير قليل، ومنحنى طلبه مرن جدًا"
          ],
          [
           "أمثلة",
           "تجارة التجزئة والأسواق المالية المتطورة",
           "الملابس الجاهزة، الأثاث، صالونات الحلاقة، الحلويات، الصيدليات"
          ],
          [
           "نوع السلعة",
           "متجانسة تمامًا: سلعة كل منتج بديل كامل للآخر (زي شاي ليبتون)",
           "متشابهة: بديل جيد لكن مش كامل (زي الشاي بأنواعه)"
          ],
          [
           "حرية الدخول والخروج",
           "حرية كاملة",
           "حرية لكن مع بعض القيود"
          ]
         ]
        },
        {
         "t": "note",
         "x": "لو السؤال سأل عن الفرق الأساسي: الكاملة سلعة متجانسة تمامًا والمنتج مايأثرش على السعر؛ الاحتكارية سلعة متشابهة مش متطابقة والمنتج ليه تأثير بسيط."
        }
       ],
       "summary": {
        "points": [
         "الطلب: كميات المستهلكين المستعدين والقادرين على الشراء عند الأثمان المحتملة في فترة معينة.",
         "عوامل الطلب: عدد المستهلكين، الدخل، الأذواق، أسعار السلع البديلة.",
         "قانون الطلب: الكمية المطلوبة تزيد بانخفاض السعر وتقل بارتفاعه (علاقة عكسية).",
         "ارتفاع الدخل ينقل منحنى الطلب لأعلى، وانخفاضه ينقله لأسفل.",
         "طلب السوق = مجموع طلبات الأفراد.",
         "العرض: الكميات التي يكون البائعون مستعدين لبيعها عند الأسعار المختلفة.",
         "عوامل العرض: أسعار السلع الأخرى، أسعار عوامل الإنتاج، العوامل الطبيعية، التنبؤ بالأسعار، عوامل أخرى.",
         "قانون العرض: زيادة السعر ← زيادة الكمية المعروضة (علاقة طردية).",
         "زيادة المعروض مع ثبات الطلب ← السعر ينخفض والكمية تزيد؛ زيادة الطلب مع ثبات العرض ← السعر يرتفع.",
         "المنافسة الكاملة: منتج آخذ للسعر، سلعة متجانسة، حرية دخول وخروج. الاحتكارية: تأثير قليل، سلعة متشابهة."
        ],
        "en": [
         "Demand = quantities consumers are willing and able to buy at possible prices in a period.",
         "Law of demand: quantity demanded rises when price falls (inverse relation).",
         "Supply = quantities sellers are willing to sell at different prices.",
         "Law of supply: a rise in price leads to a rise in quantity supplied.",
         "Increase in supply with constant demand → equilibrium price falls, quantity rises.",
         "Perfect competition: price taker, homogeneous good, free entry and exit.",
         "Monopolistic competition: slight influence on price, similar (not identical) goods."
        ]
       },
       "quiz": [
        {
         "q": "Demand means the quantities that consumers are:",
         "opts": [
          "Willing only to buy",
          "Able only to buy",
          "Willing and able to buy at possible prices",
          "Forced to buy"
         ],
         "a": 2,
         "e": "التعريف لازم فيه الاتنين: مستعدين (willing) وقادرين (able)."
        },
        {
         "q": "The law of demand shows a relationship between price and quantity demanded that is:",
         "opts": [
          "Direct",
          "Inverse",
          "Random",
          "Constant"
         ],
         "a": 1,
         "e": "علاقة عكسية: السعر ينزل ← الكمية المطلوبة تزيد."
        },
        {
         "q": "Which of the following is NOT a determinant of demand?",
         "opts": [
          "Consumers' income",
          "Consumers' tastes",
          "Prices of substitute goods",
          "Prices of factors of production"
         ],
         "a": 3,
         "e": "أسعار عوامل الإنتاج من عوامل العرض مش الطلب."
        },
        {
         "q": "When income rises, the demand curve:",
         "opts": [
          "Shifts upward",
          "Shifts downward",
          "Stays the same",
          "Becomes vertical"
         ],
         "a": 0,
         "e": "ارتفاع الدخل بينقل منحنى الطلب لأعلى."
        },
        {
         "q": "Market demand equals:",
         "opts": [
          "Demand of the richest consumer",
          "The sum of individual demands in the market",
          "Total supply in the market",
          "Government demand only"
         ],
         "a": 1,
         "e": "طلب السوق = مجموع طلبات الأفراد."
        },
        {
         "q": "The law of supply states that a rise in price leads to:",
         "opts": [
          "A fall in quantity supplied",
          "A rise in quantity supplied",
          "No change in supply",
          "A fall in demand"
         ],
         "a": 1,
         "e": "علاقة طردية: السعر يزيد ← الكمية المعروضة تزيد."
        },
        {
         "q": "An increase in supply with constant demand leads to:",
         "opts": [
          "Higher price and higher quantity",
          "Lower price and higher quantity",
          "Lower price and lower quantity",
          "Higher price and lower quantity"
         ],
         "a": 1,
         "e": "زيادة المعروض مع ثبات الطلب: السعر التوازني ينخفض والكمية التوازنية تزيد."
        },
        {
         "q": "In perfect competition, the producer is:",
         "opts": [
          "A price maker",
          "A price taker",
          "A monopolist",
          "A government agency"
         ],
         "a": 1,
         "e": "في المنافسة الكاملة المنتج آخذ للسعر (Price Taker) ولا يستطيع التأثير فيه."
        },
        {
         "q": "In perfect competition, the good is:",
         "opts": [
          "Different for every producer",
          "Homogeneous",
          "Luxury only",
          "Produced by one firm"
         ],
         "a": 1,
         "e": "السلعة متجانسة: سلعة كل منتج بديل كامل لسلعة الآخر."
        },
        {
         "q": "Ready-made clothes and furniture markets are examples of:",
         "opts": [
          "Perfect competition",
          "Monopolistic competition",
          "Monopoly",
          "Government market"
         ],
         "a": 1,
         "e": "الملابس الجاهزة والأثاث من أمثلة المنافسة الاحتكارية (سلعة متشابهة مش متطابقة)."
        }
       ],
       "game": {
        "items": [
         [
          "الطلب لازم يكون مستعد وقادر على الشراء",
          true
         ],
         [
          "قانون الطلب: السعر يزيد فالكمية المطلوبة تزيد",
          false
         ],
         [
          "ارتفاع الدخل ينقل منحنى الطلب لأعلى",
          true
         ],
         [
          "طلب السوق هو مجموع طلبات الأفراد",
          true
         ],
         [
          "أسعار عوامل الإنتاج من عوامل الطلب",
          false
         ],
         [
          "قانون العرض: علاقة طردية بين السعر والكمية المعروضة",
          true
         ],
         [
          "زيادة المعروض مع ثبات الطلب تخفض السعر التوازني",
          true
         ],
         [
          "في المنافسة الكاملة المنتج يقدر يحدد السعر",
          false
         ],
         [
          "السلعة في المنافسة الكاملة متجانسة",
          true
         ],
         [
          "الصيدليات مثال على المنافسة الاحتكارية",
          true
         ],
         [
          "زيادة الطلب مع ثبات العرض تخفض السعر",
          false
         ],
         [
          "الإيراد الحدي في المنافسة الكاملة يساوي الثمن",
          true
         ]
        ]
       }
      }
     ]
    }
   ]
  },
  {
   "id": "phys1",
   "icon": "⚡",
   "ar": "الفيزياء",
   "en": "Physics",
   "units": [
    {
     "id": "pu2",
     "ar": "الوحدة الثانية — الحث الكهرومغناطيسي",
     "lessons": [
      {
       "n": 1,
       "id": "p1",
       "ar": "الدرس 1: الحث الكهرومغناطيسي وقانون فاراداي",
       "en": "Lesson 1 — Meaning of Electromagnetic Induction and Faraday's Law",
       "drive": {
        "label": "ملخص المدرس — Lesson 1 and 2",
        "url": "https://drive.google.com/file/d/1kwvsAK-kBsHYMgu1Rr-0vr47dj_ytll_/view"
       },
       "explain": [
        {
         "t": "h2",
         "x": "١) المصطلحات العلمية (Scientific Terms)"
        },
        {
         "t": "term",
         "en": "Electromagnetic Induction",
         "ar": "ظاهرة بيتولّد فيها قوة دافعة كهربائية مستحثة وتيار مستحث في موصل بسبب مجال مغناطيسي متغيّر (فيض مغناطيسي متغيّر)."
        },
        {
         "t": "term",
         "en": "Induced Electromotive Force (Induced EMF)",
         "ar": "القوة الدافعة الكهربائية اللي بتتولّد في موصل بسبب تغيّر الفيض المغناطيسي المرتبط بيه."
        },
        {
         "t": "term",
         "en": "Induced Current",
         "ar": "التيار الكهربائي اللي بيتولّد في دائرة مقفولة بسبب قوة دافعة مستحثة."
        },
        {
         "t": "term",
         "en": "Galvanometer",
         "ar": "جهاز حساس بيُستخدم للكشف عن وجود تيارات كهربائية صغيرة واتجاهها."
        },
        {
         "t": "term",
         "en": "Rate of Change of Magnetic Flux",
         "ar": "مقدار التغيّر في الفيض المغناطيسي في وحدة الزمن (ΔΦ/Δt)."
        },
        {
         "t": "h3",
         "x": "الفيض المغناطيسي (Magnetic Flux)"
        },
        {
         "t": "fig",
         "svg": "<svg viewBox=\"0 0 420 150\" role=\"img\" aria-label=\"الفيض المغناطيسي\">\n<rect x=\"30\" y=\"20\" width=\"150\" height=\"110\" rx=\"8\" fill=\"#eef2ff\" stroke=\"#c7d2fe\"/>\n<line x1=\"30\" y1=\"20\" x2=\"180\" y2=\"130\" stroke=\"#2563eb\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/>\n<text x=\"105\" y=\"88\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#3730a3\">A = المساحة</text>\n<line x1=\"200\" y1=\"75\" x2=\"300\" y2=\"75\" stroke=\"#b45309\" stroke-width=\"2\" stroke-dasharray=\"6 4\"/>\n<text x=\"250\" y=\"66\" text-anchor=\"middle\" font-size=\"10\" fill=\"#b45309\">B</text>\n<text x=\"330\" y=\"70\" font-size=\"11\" font-weight=\"700\" fill=\"#101828\">Φ = B·A·cosθ</text>\n<text x=\"330\" y=\"88\" font-size=\"9.5\" fill=\"#5b6478\">الوحدة: Weber</text>\n<text x=\"330\" y=\"106\" font-size=\"9.5\" fill=\"#5b6478\">θ بين العمودي و B</text>\n</svg>",
         "cap": "الفيض المغناطيسي Φ = B·A·cosθ، ووحدته الوبر (Weber)، وكثافة الفيض B وحدتها تسلا (Tesla) = وبر/متر مربع"
        },
        {
         "t": "tbl",
         "head": [
          "الرمز",
          "المعنى",
          "الوحدة"
         ],
         "enCols": [
          0
         ],
         "rows": [
          [
           "Φ",
           "الفيض المغناطيسي",
           "Weber (Wb)"
          ],
          [
           "B",
           "كثافة الفيض المغناطيسي",
           "Tesla (T) = Wb/m²"
          ],
          [
           "A",
           "مساحة الملف",
           "m²"
          ],
          [
           "t",
           "الزمن",
           "s"
          ],
          [
           "emf",
           "القوة الدافعة الكهربائية",
           "Volt (V)"
          ]
         ]
        },
        {
         "t": "h2",
         "x": "٢) قانون فاراداي (Faraday's Law)"
        },
        {
         "t": "term",
         "en": "Faraday's Law",
         "ar": "القوة الدافعة الكهربائية المستحثة في ملف بتساوي معدل تغيّر الفيض المغناطيسي المرتبط بالملف مضروبًا في عدد اللفات، وإشارتها سالبة عكس التغيّر."
        },
        {
         "t": "note",
         "k": "ok",
         "x": "<b>الصيغة:</b> <span class='en'>emf = -N · ΔΦ / Δt</span><br>N = عدد اللفات، ΔΦ = التغيّر في الفيض (Wb)، Δt = الزمن (s)، والنتيجة بالفولت."
        },
        {
         "t": "p",
         "x": "يعني إيه الإشارة السالبة؟ معناها إن القوة الدافعة المستحثة بتقاوم التغيّر اللي أنتجها (وده أساس قانون لينز في الدرس اللي بعده)."
        },
        {
         "t": "fig",
         "svg": "<svg viewBox=\"0 0 420 170\" role=\"img\" aria-label=\"تجربة فاراداي\">\n<defs><marker id=\"p1\" markerWidth=\"8\" markerHeight=\"8\" refX=\"6\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L8,4 L0,8 z\" fill=\"#b45309\"/></marker></defs>\n<rect x=\"150\" y=\"30\" width=\"120\" height=\"80\" rx=\"10\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3\"/>\n<text x=\"210\" y=\"76\" text-anchor=\"middle\" font-size=\"10\" fill=\"#5b6478\">Coil</text>\n<rect x=\"20\" y=\"52\" width=\"52\" height=\"26\" rx=\"4\" fill=\"#dc2626\"/><text x=\"46\" y=\"69\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#fff\">N</text>\n<rect x=\"72\" y=\"52\" width=\"52\" height=\"26\" rx=\"4\" fill=\"#2563eb\"/><text x=\"98\" y=\"69\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#fff\">S</text>\n<line x1=\"130\" y1=\"65\" x2=\"146\" y2=\"65\" stroke=\"#b45309\" stroke-width=\"2\" marker-end=\"url(#p1)\"/>\n<text x=\"120\" y=\"110\" font-size=\"9\" fill=\"#b45309\">المغناطيس داخل</text>\n<line x1=\"210\" y1=\"110\" x2=\"210\" y2=\"126\" stroke=\"#2563eb\" stroke-width=\"1.5\"/>\n<rect x=\"150\" y=\"126\" width=\"120\" height=\"30\" rx=\"6\" fill=\"#f6f8fc\" stroke=\"#e2e8f2\"/>\n<text x=\"210\" y=\"146\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#101828\">Galvanometer</text>\n<line x1=\"210\" y1=\"126\" x2=\"270\" y2=\"126\" stroke=\"#2563eb\" stroke-width=\"1.5\"/>\n<text x=\"345\" y=\"60\" font-size=\"9.5\" fill=\"#5b6478\">حركة المغناطيس</text>\n<text x=\"345\" y=\"76\" font-size=\"9.5\" fill=\"#5b6478\">← انحراف المؤشر</text>\n<text x=\"345\" y=\"92\" font-size=\"9.5\" fill=\"#5b6478\">← تيار مستحث</text>\n<text x=\"345\" y=\"120\" font-size=\"9\" fill=\"#5b6478\">ساكن = مفيش تيار</text>\n</svg>",
         "cap": "تجربة فاراداي: مغناطيس بيتحرك جوه ملف موصول بجلفانومتر"
        },
        {
         "t": "h3",
         "x": "ملاحظات التجربة المهمة"
        },
        {
         "t": "ul",
         "x": [
          "لما المغناطيس يدخل جوه الملف، مؤشر الجلفانومتر بينحرف لحظيًا.",
          "لما المغناطيس يتشال من الملف، المؤشر بينحرف في الاتجاه المعاكس.",
          "لما المغناطيس يبقى ساكن جوه الملف، مفيش تيار مستحث خالص.",
          "اتجاه التيار المستحث بيعتمد على: اتجاه حركة المغناطيس، واتجاه المجال المغناطيسي."
         ]
        },
        {
         "t": "h3",
         "x": "العوامل اللي بتأثر على القوة الدافعة المستحثة"
        },
        {
         "t": "tbl",
         "head": [
          "العامل",
          "التأثير"
         ],
         "rows": [
          [
           "عدد اللفات N",
           "كل ما يزيد، الـ emf يزيد (طردي)"
          ],
          [
           "معدل تغيّر الفيض ΔΦ/Δt",
           "كل ما يكون أسرع، الـ emf يزيد — سرعة حركة المغناطيس بتزوّد الـ emf"
          ],
          [
           "كثافة الفيض B",
           "كل ما تزيد، الفيض يزيد فالتغيّر يزيد"
          ],
          [
           "مساحة الملف A",
           "كل ما تزيد، الفيض يزيد"
          ],
          [
           "الزاوية بين الملف والمجال",
           "بتغيّر الفيض: Φ = B·A·cosθ"
          ]
         ]
        },
        {
         "t": "h3",
         "x": "مثال محلول ١"
        },
        {
         "t": "p",
         "x": "ملف عدد لفاته 100 لفة، والفيض المغناطيسي المرتبط بيه اتغيّر من 0.02 Wb إلى 0.06 Wb في زمن 0.2 ثانية. احسب القوة الدافعة المستحثة."
        },
        {
         "t": "code",
         "x": "ΔΦ = 0.06 - 0.02 = 0.04 Wb\nΔt = 0.2 s\nN  = 100\n\nemf = -N · ΔΦ/Δt\n    = -100 × (0.04 / 0.2)\n    = -100 × 0.2\n    = -20 V\n\n// المقدار = 20 V، والإشارة السالبة = مقاومة التغيّر"
        },
        {
         "t": "h3",
         "x": "مثال محلول ٢"
        },
        {
         "t": "p",
         "x": "ملف مساحته 2 m² موجود في مجال كثافة فيضه 0.5 T، ومستواه عمودي على المجال. احسب الفيض المغناطيسي المرتبط بيه."
        },
        {
         "t": "code",
         "x": "Φ = B · A · cosθ\n  = 0.5 × 2 × cos(0°)      // المستوى عمودي على المجال ← θ = 0\n  = 1 Wb"
        },
        {
         "t": "note",
         "k": "warn",
         "x": "<b>خطأ شائع:</b> لو الملف مستواه <b>موازي</b> للمجال، العمودي على المستوى بيبقى عمودي على المجال، فـ θ = 90° وcos 90° = 0، يعني الفيض = صفر."
        },
        {
         "t": "note",
         "x": "<b>وحدات:</b> الوبر لكل متر مربع (Wb/m²) = تسلا (Tesla) = وحدة كثافة الفيض المغناطيسي."
        }
       ],
       "summary": {
        "points": [
         "الحث الكهرومغناطيسي: تولّد emf وتيار مستحث في موصل بسبب مجال مغناطيسي متغيّر.",
         "الجلفانومتر جهاز حساس بيكشف وجود التيارات الصغيرة واتجاهها.",
         "الفيض Φ = B·A·cosθ ووحدته الوبر؛ وكثافة الفيض B وحدتها التسلا = وبر/م².",
         "قانون فاراداي: emf = -N ΔΦ/Δt — القوة الدافعة بتساوي معدل تغيّر الفيض × عدد اللفات.",
         "الإشارة السالبة معناها إن الـ emf يقاوم التغيّر اللي أنتجه.",
         "المغناطيس الساكن جوه الملف ما بيعملش تيار مستحث؛ الحركة هي اللي بتعمل.",
         "الدخول والخروج بيدّوا انحرافين في اتجاهين متعاكسين.",
         "اتجاه التيار المستحث بيعتمد على اتجاه الحركة واتجاه المجال."
        ],
        "key": [
         "emf = -N ΔΦ/Δt",
         "Φ = B·A·cosθ ، 1 T = 1 Wb/m²",
         "N و ΔΦ/Δt علاقة طردية مع emf.",
         "مفيش حركة = مفيش تيار مستحث."
        ]
       },
       "quiz": [
        {
         "q": "Write the scientific term: a phenomenon in which an induced emf and an induced current are generated in a conductor by a changing magnetic field.",
         "opts": [
          "Electromagnetic induction",
          "Mutual induction",
          "Self induction",
          "Electric generator"
         ],
         "a": 0,
         "why": "ده تعريف الحث الكهرومغناطيسي بالحرف."
        },
        {
         "q": "A moving conductor coil produces an induced e.m.f. This is in accordance with:",
         "opts": [
          "Lenz's law",
          "Faraday's law",
          "Coulomb's law",
          "Ohm's law"
         ],
         "a": 1,
         "why": "تولّد emf بسبب تغيّر الفيض هو قانون فاراداي؛ لينز بيحدد الاتجاه بس."
        },
        {
         "q": "Weber per square meter is:",
         "opts": [
          "henry",
          "ampere",
          "Tesla",
          "Ohm"
         ],
         "a": 2,
         "why": "الوبر/م² = التسلا، وهي وحدة كثافة الفيض المغناطيسي."
        },
        {
         "q": "If a coil is placed in a uniform magnetic field and stays still, then:",
         "opts": [
          "No induced emf is generated",
          "an induced current flows in the coil",
          "an emf is induced in the coil",
          "None of the above"
         ],
         "a": 0,
         "why": "الفيض ثابت فمفيش تغيّر، وبالتالي مفيش emf مستحث."
        },
        {
         "q": "A coil of copper wire is moved parallel to a uniform magnetic field. The e.m.f. induced in the coil will be:",
         "opts": [
          "depend on the intensity of magnetic field",
          "depend on the velocity of the coil",
          "be zero",
          "be infinite"
         ],
         "a": 2,
         "why": "الحركة موازية للمجال، فالفيض المقطوع صفر، فالـ emf صفر."
        },
        {
         "q": "The magnitude of the induced e.m.f. in a conductor depends on:",
         "opts": [
          "the speed of change of the magnetic flux",
          "the colour of the wire",
          "the length of the connecting wires only",
          "the resistance of the galvanometer only"
         ],
         "a": 0,
         "why": "من قانون فاراداي: emf = -N ΔΦ/Δt، فمعدل تغيّر الفيض هو الأساس."
        },
        {
         "q": "The polarity (direction) of the induced e.m.f. is given by:",
         "opts": [
          "Faraday's law",
          "Lenz's law",
          "Ohm's law",
          "Coulomb's law"
         ],
         "a": 1,
         "why": "فاراداي بيدّي المقدار، ولينز بيحدد الاتجاه."
        },
        {
         "q": "A coil has 50 turns; the flux linking it changes by 0.1 Wb in 0.5 s. The induced emf is:",
         "opts": [
          "5 V",
          "10 V",
          "50 V",
          "0.5 V"
         ],
         "a": 1,
         "why": "emf = N ΔΦ/Δt = 50 × (0.1/0.5) = 50 × 0.2 = 10 V."
        },
        {
         "q": "When a magnet is stationary inside a coil:",
         "opts": [
          "the pointer deflects momentarily",
          "the pointer deflects in the opposite direction",
          "no induced current is produced",
          "the galvanometer burns"
         ],
         "a": 2,
         "why": "مفيش تغيّر في الفيض، فمفيش تيار مستحث."
        },
        {
         "q": "The direction of the induced current depends on:",
         "opts": [
          "the direction of motion of the magnet and the direction of the magnetic field",
          "the mass of the magnet only",
          "the colour of the coil",
          "the thickness of the connecting wire only"
         ],
         "a": 0,
         "why": "دول العاملين اللي بيحددوا اتجاه التيار المستحث."
        }
       ],
       "game": {
        "items": [
         [
          "الحث الكهرومغناطيسي محتاج مجال مغناطيسي متغيّر",
          true
         ],
         [
          "المغناطيس الساكن جوه الملف بيعمل تيار مستحث",
          false
         ],
         [
          "قانون فاراداي بيحدد مقدار الـ emf المستحث",
          true
         ],
         [
          "الإشارة السالبة في قانون فاراداي معناها إن الـ emf يقاوم التغيّر",
          true
         ],
         [
          "1 تسلا = 1 وبر/متر مربع",
          true
         ],
         [
          "الوبر وحدة كثافة الفيض المغناطيسي",
          false
         ],
         [
          "زيادة عدد اللفات بتزوّد الـ emf المستحث",
          true
         ],
         [
          "سرعة حركة المغناطيس مش بتأثر على الـ emf",
          false
         ],
         [
          "الجلفانومتر بيكشف التيارات الصغيرة واتجاهها",
          true
         ],
         [
          "لو الملف مستواه موازي للمجال، الفيض بيبقى أقصى قيمة",
          false
         ],
         [
          "دخول المغناطيس وخروجه بيدّوا انحرافين متعاكسين",
          true
         ],
         [
          "اتجاه التيار المستحث بيعتمد على اتجاه حركة المغناطيس",
          true
         ]
        ]
       }
      },
      {
       "n": 2,
       "id": "p2",
       "ar": "الدرس 2: قانون لينز",
       "en": "Lesson 2 — Lenz's Law",
       "drive": {
        "label": "ملخص المدرس — Lesson 1 and 2",
        "url": "https://drive.google.com/file/d/1kwvsAK-kBsHYMgu1Rr-0vr47dj_ytll_/view"
       },
       "explain": [
        {
         "t": "h2",
         "x": "١) نص قانون لينز"
        },
        {
         "t": "term",
         "en": "Lenz's Law",
         "ar": "التيار المستحث لازم يكون في اتجاه بحيث مجاله المغناطيسي يعاند (يقاوم) التغيّر اللي أنتجه."
        },
        {
         "t": "p",
         "x": "قانون فاراداي بيدّيك مقدار القوة الدافعة المستحثة، وقانون لينز بيدّيك اتجاه التيار المستحث. والاتنين متكاملين: الإشارة السالبة في قانون فاراداي هي نفسها فكرة لينز."
        },
        {
         "t": "note",
         "k": "ok",
         "x": "<b>القاعدة في جملة:</b> المجال المغناطيسي المستحث دايمًا بيعاند التغيّر في الفيض المغناطيسي اللي أنتجه."
        },
        {
         "t": "fig",
         "svg": "<svg viewBox=\"0 0 420 175\" role=\"img\" aria-label=\"قانون لينز\">\n<defs><marker id=\"p2\" markerWidth=\"8\" markerHeight=\"8\" refX=\"6\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L8,4 L0,8 z\" fill=\"#b45309\"/></marker></defs>\n<text x=\"105\" y=\"18\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#101828\">المغناطيس داخل</text>\n<rect x=\"30\" y=\"30\" width=\"46\" height=\"22\" rx=\"4\" fill=\"#dc2626\"/><text x=\"53\" y=\"46\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"700\" fill=\"#fff\">N</text>\n<rect x=\"76\" y=\"30\" width=\"46\" height=\"22\" rx=\"4\" fill=\"#2563eb\"/><text x=\"99\" y=\"46\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"700\" fill=\"#fff\">S</text>\n<line x1=\"130\" y1=\"41\" x2=\"150\" y2=\"41\" stroke=\"#b45309\" stroke-width=\"2\" marker-end=\"url(#p2)\"/>\n<rect x=\"154\" y=\"20\" width=\"70\" height=\"46\" rx=\"8\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\"/>\n<text x=\"189\" y=\"78\" text-anchor=\"middle\" font-size=\"9\" fill=\"#dc2626\">N في الوش القريب</text>\n<text x=\"105\" y=\"104\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#5b6478\">الفيض يزيد ← قطب مماثل ← تنافر</text>\n<text x=\"315\" y=\"18\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#101828\">المغناطيس خارج</text>\n<rect x=\"240\" y=\"30\" width=\"46\" height=\"22\" rx=\"4\" fill=\"#dc2626\"/><text x=\"263\" y=\"46\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"700\" fill=\"#fff\">N</text>\n<rect x=\"286\" y=\"30\" width=\"46\" height=\"22\" rx=\"4\" fill=\"#2563eb\"/><text x=\"309\" y=\"46\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"700\" fill=\"#fff\">S</text>\n<line x1=\"340\" y1=\"41\" x2=\"360\" y2=\"41\" stroke=\"#b45309\" stroke-width=\"2\" marker-end=\"url(#p2)\"/>\n<rect x=\"196\" y=\"20\" width=\"70\" height=\"46\" rx=\"8\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\" transform=\"translate(-40,0)\"/>\n<text x=\"181\" y=\"78\" text-anchor=\"middle\" font-size=\"9\" fill=\"#047857\">S في الوش القريب</text>\n<text x=\"315\" y=\"104\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#5b6478\">الفيض يقل ← قطب مخالف ← تجاذب</text>\n<text x=\"210\" y=\"140\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#2563eb\">التيار المستحث دايمًا بيعاند التغيّر اللي عمله</text>\n<text x=\"210\" y=\"160\" text-anchor=\"middle\" font-size=\"9\" fill=\"#5b6478\">قانون لينز = تحديد اتجاه التيار المستحث</text>\n</svg>",
         "cap": "المغناطيس داخل: تنافر — المغناطيس خارج: تجاذب"
        },
        {
         "t": "h3",
         "x": "الحالتان اللي بيتسألوا في الامتحان"
        },
        {
         "t": "tbl",
         "head": [
          "الحالة",
          "الفيض",
          "القطب في الوش القريب من الملف",
          "القوة",
          "النتيجة"
         ],
         "rows": [
          [
           "المغناطيس يقرب من الملف",
           "يزيد",
           "قطب مماثل (like pole)",
           "تنافر (repulsion)",
           "الملف يعاند اقتراب المغناطيس"
          ],
          [
           "المغناطيس يبعد عن الملف",
           "يقل",
           "قطب مخالف (unlike pole)",
           "تجاذب (attraction)",
           "الملف يعاند ابتعاد المغناطيس"
          ]
         ]
        },
        {
         "t": "note",
         "x": "لما المغناطيس يدخل الملف: المجال المستحث بيعاند حركة المغناطيس. ولما يتشال: المجال المستحث بيحاول يمسكه جوه الملف."
        },
        {
         "t": "h3",
         "x": "تطبيقات وأمثلة"
        },
        {
         "t": "ul",
         "x": [
          "المكابح الكهرومغناطيسية (electromagnetic braking) بتستخدم مبدأ لينز.",
          "التيار المستحث في المولد بيغيّر اتجاهه كل نص دورة بسبب مقاومته للتغيّر.",
          "الملفات الكبيرة عند فصل التيار بيعمل emf كبير لأن التغيّر في التيار سريع."
         ]
        },
        {
         "t": "h3",
         "x": "مثال محلول"
        },
        {
         "t": "p",
         "x": "مغناطيس قطب N بتاعه بيقرب من ملف من ناحية الشمال. إيه اتجاه التيار المستحث في الملف، وليه؟"
        },
        {
         "t": "code",
         "x": "١) الفيض المغناطيسي بزيادة → لينز: عايزين مجال يعاند الزيادة\n٢) المجال المستحث لازم يكون اتجاهه عكس مجال المغناطيس\n٣) فالوش القريب من الملف يبقى قطب N (مماثل لـ N) → تنافر\n٤) اتجاه التيار: عكس اتجاه عقارب الساعة لو شايف الوش القريب\n\n// المهم في الامتحان: like pole عند الاقتراب، unlike pole عند الابتعاد"
        },
        {
         "t": "note",
         "k": "warn",
         "x": "<b>خطأ شائع:</b> الطلبة بيكتبوا إن المجال المستحث <b>يعاند المجال</b>. الصح إنه يعاند <b>التغيّر</b> في الفيض — ولو الفيض بيقل، المجال المستحث يبقى في نفس اتجاه المجال الأصلي عشان يمسكه."
        }
       ],
       "summary": {
        "points": [
         "قانون لينز: التيار المستحث اتجاهه بحيث مجاله يعاند التغيّر اللي أنتجه.",
         "فاراداي = المقدار، لينز = الاتجاه.",
         "المغناطيس يقرب: الفيض يزيد، قطب مماثل، تنافر.",
         "المغناطيس يبعد: الفيض يقل، قطب مخالف، تجاذب.",
         "المجال المستحث يعاند التغيّر نفسه، مش المجال الأصلي.",
         "لينز هو سبب الإشارة السالبة في قانون فاراداي.",
         "تطبيقات: الفرامل الكهرومغناطيسية، واتجاه التيار في المولد."
        ],
        "key": [
         "قرب ← like pole ← تنافر.",
         "بعد ← unlike pole ← تجاذب.",
         "يعاند التغيّر في الفيض.",
         "لينز بيحدد الاتجاه فقط."
        ]
       },
       "quiz": [
        {
         "q": "Write the scientific term: the induced current must be in a direction such that its magnetic field opposes the change producing it.",
         "opts": [
          "Faraday's law",
          "Lenz's law",
          "Fleming's right-hand rule",
          "Ohm's law"
         ],
         "a": 1,
         "why": "ده نص قانون لينز بالحرف."
        },
        {
         "q": "Lenz's law is used to determine:",
         "opts": [
          "the magnitude of the induced emf",
          "the direction of the induced current",
          "the resistance of the coil",
          "the power of the magnet"
         ],
         "a": 1,
         "why": "لينز بيحدد اتجاه التيار المستحث، وفاراداي بيحدد المقدار."
        },
        {
         "q": "When a magnet approaches a coil, the near end of the coil forms:",
         "opts": [
          "a like pole",
          "an unlike pole",
          "no pole",
          "a magnetic neutral point"
         ],
         "a": 0,
         "why": "عشان يعاند الاقتراب، فالوش القريب يبقى قطب مماثل فيحصل تنافر."
        },
        {
         "q": "When a magnet moves away from a coil, the force between them is:",
         "opts": [
          "repulsion",
          "attraction",
          "zero",
          "alternating"
         ],
         "a": 1,
         "why": "الوش القريب يبقى قطب مخالف، فيحصل تجاذب يعاند الابتعاد."
        },
        {
         "q": "The induced magnetic field always opposes:",
         "opts": [
          "the magnetic field of the magnet",
          "the change in magnetic flux that produces it",
          "the resistance of the coil",
          "the current in the circuit"
         ],
         "a": 1,
         "why": "لينز: يعاند التغيّر في الفيض، مش المجال نفسه."
        },
        {
         "q": "As a magnet is plunged into a coil, the induced magnetic field:",
         "opts": [
          "opposes the motion of the magnet",
          "helps the magnet move in",
          "has no effect on the magnet",
          "is zero"
         ],
         "a": 0,
         "why": "التنافر بيعاند حركة المغناطيس الداخلة."
        },
        {
         "q": "As a magnet is pulled out of the coil, the induced magnetic field acts to:",
         "opts": [
          "push the magnet away",
          "retain the magnet inside the coil",
          "stop the current",
          "magnetise the coil permanently"
         ],
         "a": 1,
         "why": "التجاذب بيحاول يمسك المغناطيس جوه الملف."
        },
        {
         "q": "The negative sign in Faraday's law (emf = -N ΔΦ/Δt) expresses:",
         "opts": [
          "Lenz's law",
          "Ohm's law",
          "Coulomb's law",
          "the law of conservation of mass"
         ],
         "a": 0,
         "why": "الإشارة السالبة معناها إن الـ emf يقاوم التغيّر — وده لينز."
        },
        {
         "q": "If the magnetic flux through a coil decreases, the induced magnetic field:",
         "opts": [
          "is in the same direction as the original field",
          "is opposite to the original field",
          "is zero",
          "is perpendicular to the original field"
         ],
         "a": 0,
         "why": "عشان يعاند النقصان، لازم يعزّز المجال الأصلي فيكون في نفس اتجاهه."
        },
        {
         "q": "A magnet moving into a coil causes the galvanometer pointer to deflect; when it is pulled out, the pointer:",
         "opts": [
          "deflects in the opposite direction",
          "stays at zero",
          "deflects the same way",
          "breaks"
         ],
         "a": 0,
         "why": "اتجاه التيار المستحث بيتعكس مع عكس اتجاه الحركة."
        }
       ],
       "game": {
        "items": [
         [
          "قانون لينز بيحدد اتجاه التيار المستحث",
          true
         ],
         [
          "قانون لينز بيحدد مقدار الـ emf",
          false
         ],
         [
          "المغناطيس اللي بيقرب: قطب مماثل وتنافر",
          true
         ],
         [
          "المغناطيس اللي بيبعد: قطب مماثل وتنافر",
          false
         ],
         [
          "المجال المستحث بيعاند التغيّر في الفيض",
          true
         ],
         [
          "المجال المستحث بيعاند المجال الأصلي دايمًا",
          false
         ],
         [
          "الإشارة السالبة في قانون فاراداي تعبير عن لينز",
          true
         ],
         [
          "الفرامل الكهرومغناطيسية من تطبيقات لينز",
          true
         ],
         [
          "لو الفيض بيقل، المجال المستحث يبقى في نفس اتجاه المجال الأصلي",
          true
         ],
         [
          "عند سحب المغناطيس من الملف بيحصل تجاذب",
          true
         ],
         [
          "التيار المستحث في الملف بيفضل في نفس الاتجاه مهما كانت الحركة",
          false
         ],
         [
          "لينز وفاراداي بيتكاملوا: مقدار واتجاه",
          true
         ]
        ]
       }
      },
      {
       "n": 3,
       "id": "p3",
       "ar": "الدرس 3: الحث المتبادل والحث الذاتي",
       "en": "Lesson 3 — Mutual and Self-Induction",
       "drive": {
        "label": "ملخص المدرس — Lessons 3,4",
        "url": "https://drive.google.com/file/d/1Vng3ppOkerpEnfNuNPk3owNnm8v6PKTl/view"
       },
       "explain": [
        {
         "t": "h2",
         "x": "١) المصطلحات"
        },
        {
         "t": "term",
         "en": "Mutual Induction",
         "ar": "تأثير كهرومغناطيسي بيحصل بين ملفين، بيتولّد فيه emf مستحث في ملف بسبب تغيّر التيار في الملف التاني."
        },
        {
         "t": "term",
         "en": "Self-Induction",
         "ar": "ظاهرة تولّد emf مستحث في ملف بسبب تغيّر التيار في نفس الملف."
        },
        {
         "t": "term",
         "en": "Self-Induced EMF",
         "ar": "الـ emf المستحث اللي بيتولّد في الملف بسبب تغيّر تياره هو نفسه."
        },
        {
         "t": "term",
         "en": "Rheostat",
         "ar": "جهاز بيُستخدم لزيادة أو تقليل شدة التيار الكهربائي في الدائرة (مقاومة متغيّرة)."
        },
        {
         "t": "term",
         "en": "Induced EMF",
         "ar": "القوة الدافعة الكهربائية اللي بتتولّد في ملف بسبب تغيّر الفيض المغناطيسي المرتبط بيه."
        },
        {
         "t": "fig",
         "svg": "<svg viewBox=\"0 0 420 160\" role=\"img\" aria-label=\"الحث المتبادل والحث الذاتي\">\n<defs><marker id=\"p3\" markerWidth=\"8\" markerHeight=\"8\" refX=\"6\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L8,4 L0,8 z\" fill=\"#2563eb\"/></marker></defs>\n<rect x=\"14\" y=\"26\" width=\"96\" height=\"46\" rx=\"8\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\"/>\n<text x=\"62\" y=\"54\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#2563eb\">Primary</text>\n<rect x=\"120\" y=\"26\" width=\"96\" height=\"46\" rx=\"8\" fill=\"none\" stroke=\"#059669\" stroke-width=\"2.5\"/>\n<text x=\"168\" y=\"54\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#059669\">Secondary</text>\n<line x1=\"110\" y1=\"49\" x2=\"116\" y2=\"49\" stroke=\"#2563eb\" stroke-width=\"1.6\" marker-end=\"url(#p3)\"/>\n<text x=\"115\" y=\"92\" text-anchor=\"middle\" font-size=\"9\" fill=\"#5b6478\">تيار الأول بيتغيّر ← emf في التاني</text>\n<rect x=\"256\" y=\"26\" width=\"96\" height=\"46\" rx=\"8\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"2.5\"/>\n<text x=\"304\" y=\"54\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#b45309\">Self</text>\n<text x=\"304\" y=\"92\" text-anchor=\"middle\" font-size=\"9\" fill=\"#5b6478\">نفس الملف: تياره بيتغيّر</text>\n<text x=\"210\" y=\"126\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#101828\">Mutual بين ملفين • Self جوه نفس الملف</text>\n<text x=\"210\" y=\"146\" text-anchor=\"middle\" font-size=\"9\" fill=\"#5b6478\">الوحدة: Henry (H) لمعامل الحث</text>\n</svg>",
         "cap": "Mutual: بين ملفين (primary و secondary) — Self: جوه نفس الملف"
        },
        {
         "t": "h2",
         "x": "٢) الحث المتبادل (Mutual Induction)"
        },
        {
         "t": "ul",
         "x": [
          "بيحصل بين ملفين مختلفين: ملف ابتدائي (primary) وملف ثانوي (secondary).",
          "الـ emf المستحث في الملف الثانوي بيتولّد <b>بس</b> لما التيار في الملف الابتدائي يتغيّر.",
          "لو مفتاح الدائرة الابتدائية مقفول لثواني والفيض ثابت، مفيش emf في الثانوي.",
          "الـ emf يتولّد بـ: تحريك الملف الابتدائي ناحية الثانوي أو بعيدًا عنه، أو زيادة/تقليل التيار بالريوستات، أو فتح وقفل الدائرة الابتدائية.",
          "المحوّل (transformer) أوضح مثال على الحث المتبادل."
         ]
        },
        {
         "t": "note",
         "k": "ok",
         "x": "<b>الصيغة:</b> <span class='en'>emf₂ = -M · ΔI₁ / Δt</span> — وM هو معامل الحث المتبادل، ووحدته الهنري (Henry)."
        },
        {
         "t": "p",
         "x": "معامل الحث المتبادل (M) بيعتمد على: وجود قلب حديدي، وحجم الملفين وعدد لفاتهما، والمسافة بين الملفين."
        },
        {
         "t": "h2",
         "x": "٣) الحث الذاتي (Self-Induction)"
        },
        {
         "t": "ul",
         "x": [
          "بيحصل في نفس الملف.",
          "الـ emf المستحث بيتولّد لما التيار في نفس الملف يتغيّر.",
          "بيحصل عند فتح وقفل الدائرة (switching on/off).",
          "حسب قانون لينز: الـ emf المستحث دايمًا بيعاند التغيّر في التيار اللي أنتجه.",
          "لو عدد لفات الملف كبير، الـ emf عند فصل الدائرة ممكن يبقى أكبر بكتير من جهد البطارية."
         ]
        },
        {
         "t": "note",
         "k": "ok",
         "x": "<b>الصيغة:</b> <span class='en'>emf = -L · ΔI / Δt</span> — وL معامل الحث الذاتي، ووحدته الهنري (H)."
        },
        {
         "t": "p",
         "x": "معامل الحث الذاتي (L) بيعتمد على: هندسة الملف (الحجم والطول وعدد اللفات)، والمسافة بين اللفات، ووجود قلب حديدي جوه الملف."
        },
        {
         "t": "tbl",
         "head": [
          "",
          "Mutual Induction",
          "Self Induction"
         ],
         "rows": [
          [
           "المكان",
           "بين ملفين مختلفين",
           "جوه نفس الملف"
          ],
          [
           "سبب الـ emf",
           "تغيّر التيار في الملف التاني",
           "تغيّر التيار في نفس الملف"
          ],
          [
           "المعامل",
           "M (هنري)",
           "L (هنري)"
          ],
          [
           "مثال",
           "المحوّل (transformer)",
           "شرارة عند فصل دائرة ملف كبير"
          ]
         ]
        },
        {
         "t": "h3",
         "x": "مثال محلول"
        },
        {
         "t": "p",
         "x": "ملف معامل حثه الذاتي 0.4 H، والتيار فيه اتغيّر من 2 A إلى 6 A في 0.1 ثانية. احسب الـ emf المستحث ذاتيًا."
        },
        {
         "t": "code",
         "x": "ΔI = 6 - 2 = 4 A\nΔt = 0.1 s\nL  = 0.4 H\n\nemf = -L · ΔI/Δt\n    = -0.4 × (4 / 0.1)\n    = -0.4 × 40\n    = -16 V\n\n// المقدار 16 V — والإشارة السالبة: يعاند زيادة التيار"
        },
        {
         "t": "note",
         "k": "warn",
         "x": "<b>فرق مهم في الامتحان:</b> الحث المتبادل محتاج <b>ملفين</b>، والحث الذاتي بيحصل في <b>ملف واحد</b>. والاتنين بيتحكموا بقانون لينز."
        }
       ],
       "summary": {
        "points": [
         "الحث المتبادل بين ملفين: تغيّر التيار في الابتدائي يولّد emf في الثانوي.",
         "الحث الذاتي جوه نفس الملف: تغيّر تياره يولّد emf فيه.",
         "emf₂ = -M ΔI₁/Δt للحث المتبادل، وemf = -L ΔI/Δt للحث الذاتي.",
         "الوحدة للاتنين: الهنري (Henry).",
         "M يعتمد على: قلب حديدي، حجم الملفين وعدد اللفات، المسافة بينهم.",
         "L يعتمد على: هندسة الملف، المسافة بين اللفات، وجود قلب حديدي.",
         "الريوستات بيغيّر شدة التيار، وبالتالي يعمل تغيّر في الفيض.",
         "المحوّل مثال على الحث المتبادل."
        ],
        "key": [
         "Mutual = ملفين، Self = ملف واحد.",
         "emf = -L ΔI/Δt و emf₂ = -M ΔI₁/Δt",
         "الوحدة Henry.",
         "فتح وقفل الدائرة = حث ذاتي واضح."
        ]
       },
       "quiz": [
        {
         "q": "Write the scientific term: the electromagnetic effect between two coils when an induced emf is generated in one coil due to a change in current in the other.",
         "opts": [
          "Self induction",
          "Mutual induction",
          "Electromagnetic induction",
          "Eddy currents"
         ],
         "a": 1,
         "why": "ده تعريف الحث المتبادل بين ملفين."
        },
        {
         "q": "Write the scientific term: inducing an emf in a coil due to a change in the current of the same coil.",
         "opts": [
          "Mutual induction",
          "Self induction",
          "Faraday's law",
          "Magnetic flux"
         ],
         "a": 1,
         "why": "ده الحث الذاتي: نفس الملف."
        },
        {
         "q": "A rheostat is used to:",
         "opts": [
          "increase or decrease the intensity of current in a circuit",
          "measure the magnetic flux",
          "detect the direction of current",
          "store electric charge"
         ],
         "a": 0,
         "why": "الريوستات مقاومة متغيّرة بتتحكم في شدة التيار."
        },
        {
         "q": "An induced emf is generated in the secondary coil only when:",
         "opts": [
          "the current in the primary coil changes",
          "the primary coil is stationary",
          "the coils are far apart",
          "the switch is closed for a long time"
         ],
         "a": 0,
         "why": "لازم تغيّر في الفيض، وده بيحصل بتغيّر التيار في الابتدائي."
        },
        {
         "q": "If the switch in the primary circuit is closed for a few seconds, the induced emf in the secondary coil is:",
         "opts": [
          "maximum",
          "zero because the flux is constant",
          "equal to the battery voltage",
          "infinite"
         ],
         "a": 1,
         "why": "الفيض ثابت بعد الاستقرار، فمفيش تغيّر فمفيش emf."
        },
        {
         "q": "The unit of the coefficient of mutual induction (M) is:",
         "opts": [
          "Tesla",
          "Weber",
          "Henry",
          "Volt"
         ],
         "a": 2,
         "why": "معاملات الحث (M وL) وحدتها الهنري."
        },
        {
         "q": "The self-inductance L of a coil depends on:",
         "opts": [
          "the geometry of the coil, distance between turns, and presence of an iron core",
          "the colour of the wire",
          "the current only",
          "the voltage of the battery only"
         ],
         "a": 0,
         "why": "دول العوامل اللي ذكرها ملخص المدرس بالحرف."
        },
        {
         "q": "The coefficient of mutual induction M depends on:",
         "opts": [
          "presence of an iron core, volume and number of turns, and distance between the coils",
          "the resistance of the galvanometer",
          "the frequency of the AC only",
          "the colour of the coil"
         ],
         "a": 0,
         "why": "نفس عوامل ملخص المدرس للحث المتبادل."
        },
        {
         "q": "A coil of self-inductance 0.5 H has its current changed by 4 A in 0.2 s. The induced emf is:",
         "opts": [
          "10 V",
          "1 V",
          "40 V",
          "0.4 V"
         ],
         "a": 0,
         "why": "emf = L ΔI/Δt = 0.5 × (4/0.2) = 0.5 × 20 = 10 V."
        },
        {
         "q": "The transformer is a clear example of:",
         "opts": [
          "self induction",
          "mutual induction",
          "electrostatic induction",
          "eddy current generation only"
         ],
         "a": 1,
         "why": "ملفين متجاورين، تغيّر التيار في الابتدائي يولّد emf في الثانوي."
        },
        {
         "q": "When a coil with a large number of turns is switched off, the induced emf may be:",
         "opts": [
          "much larger than the battery voltage",
          "always zero",
          "equal to the battery voltage always",
          "smaller than the battery voltage always"
         ],
         "a": 0,
         "why": "التغيّر السريع في التيار مع عدد لفات كبير بيعمل emf كبير."
        }
       ],
       "game": {
        "items": [
         [
          "الحث المتبادل بيحصل بين ملفين",
          true
         ],
         [
          "الحث الذاتي بيحصل بين ملفين مختلفين",
          false
         ],
         [
          "الهنري وحدة معامل الحث",
          true
         ],
         [
          "الريوستات بيغيّر شدة التيار",
          true
         ],
         [
          "المحوّل مثال على الحث الذاتي",
          false
         ],
         [
          "الـ emf المستحث ذاتيًا بيعاند تغيّر التيار",
          true
         ],
         [
          "M بيعتمد على المسافة بين الملفين",
          true
         ],
         [
          "L بيعتمد على وجود قلب حديدي",
          true
         ],
         [
          "لو الفيض ثابت في الثانوي، مفيش emf",
          true
         ],
         [
          "فتح وقفل الدائرة بيعملوا حث ذاتي",
          true
         ],
         [
          "عدد اللفات الكبير بيقلل الـ emf عند فصل الدائرة",
          false
         ],
         [
          "الحث المتبادل محتاج تغيّر التيار في الملف الابتدائي",
          true
         ]
        ]
       }
      },
      {
       "n": 4,
       "id": "p4",
       "ar": "الدرس 4: المولد الكهربائي (الدينامو)",
       "en": "Lesson 4 — The Electric Generator (Dynamo)",
       "drive": {
        "label": "ملخص المدرس — Lessons 3,4",
        "url": "https://drive.google.com/file/d/1Vng3ppOkerpEnfNuNPk3owNnm8v6PKTl/view"
       },
       "explain": [
        {
         "t": "h2",
         "x": "١) المصطلحات والقواعد"
        },
        {
         "t": "term",
         "en": "AC Generator (Dynamo)",
         "ar": "جهاز بيحوّل الطاقة الميكانيكية لطاقة كهربائية، وبيشتغل على مبدأ الحث الكهرومغناطيسي (الحث المتبادل)."
        },
        {
         "t": "term",
         "en": "Frequency",
         "ar": "عدد الدورات الكاملة للتيار المتردد في الثانية. وحدتها الهرتز (Hz)."
        },
        {
         "t": "term",
         "en": "Fleming's Right-Hand Rule",
         "ar": "قاعدة بتُستخدم لتحديد اتجاه التيار المستحث في سلك متحرك داخل مجال مغناطيسي."
        },
        {
         "t": "note",
         "k": "ok",
         "x": "<b>قاعدة اليد اليمنى (Fleming):</b> الإبهام = اتجاه الحركة، السبابة = اتجاه المجال المغناطيسي، الوسطى = اتجاه التيار المستحث."
        },
        {
         "t": "fig",
         "svg": "<svg viewBox=\"0 0 420 180\" role=\"img\" aria-label=\"المولد الكهربائي\">\n<defs><marker id=\"p4\" markerWidth=\"8\" markerHeight=\"8\" refX=\"6\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L8,4 L0,8 z\" fill=\"#2563eb\"/></marker></defs>\n<rect x=\"20\" y=\"50\" width=\"34\" height=\"70\" rx=\"5\" fill=\"#dc2626\"/><text x=\"37\" y=\"90\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#fff\">N</text>\n<rect x=\"196\" y=\"50\" width=\"34\" height=\"70\" rx=\"5\" fill=\"#2563eb\"/><text x=\"213\" y=\"90\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#fff\">S</text>\n<rect x=\"96\" y=\"42\" width=\"58\" height=\"86\" rx=\"6\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"2.5\"/>\n<text x=\"125\" y=\"88\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#b45309\">Coil</text>\n<line x1=\"125\" y1=\"128\" x2=\"125\" y2=\"146\" stroke=\"#b45309\" stroke-width=\"2\"/>\n<circle cx=\"125\" cy=\"152\" r=\"7\" fill=\"#f6f8fc\" stroke=\"#5b6478\"/>\n<text x=\"125\" y=\"172\" text-anchor=\"middle\" font-size=\"9\" fill=\"#5b6478\">Rotation</text>\n<path d=\"M 250 85 C 285 40, 340 40, 375 85 C 340 130, 285 130, 250 85\" fill=\"none\" stroke=\"#059669\" stroke-width=\"2\"/>\n<text x=\"312\" y=\"24\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#059669\">emf</text>\n<text x=\"312\" y=\"150\" text-anchor=\"middle\" font-size=\"9\" fill=\"#5b6478\">موجة جيبية</text>\n<text x=\"312\" y=\"166\" text-anchor=\"middle\" font-size=\"9\" fill=\"#5b6478\">emf = NABω sin(ωt)</text>\n</svg>",
         "cap": "المولد: ملف بيلف في مجال مغناطيسي، فالفيض بيتغيّر والـ emf بيتولّد كموجة جيبية"
        },
        {
         "t": "h2",
         "x": "٢) السلك المتحرك في مجال مغناطيسي"
        },
        {
         "t": "note",
         "k": "ok",
         "x": "<b>الصيغة:</b> <span class='en'>emf = B · l · v · sinθ</span><br>B = كثافة الفيض (T)، l = طول السلك (m)، v = السرعة (m/s)، θ = الزاوية بين اتجاه الحركة واتجاه المجال."
        },
        {
         "t": "ul",
         "x": [
          "السلك بيتحرك <b>عمودي</b> على المجال ← sinθ = 1 ← أقصى emf = B·l·v.",
          "السلك بيتحرك <b>موازي</b> للمجال ← sinθ = 0 ← الـ emf = صفر.",
          "اتجاه التيار المستحث بيتحدد بقاعدة فليمنج لليد اليمنى."
         ]
        },
        {
         "t": "h3",
         "x": "مثال محلول ١"
        },
        {
         "t": "p",
         "x": "سلك مستقيم طوله 1 m بيتحرك في مجال كثافة فيضه 0.1 T بسرعة 10 m/s، وفرق الجهد المستحث بين طرفيه 0.5 V. احسب الزاوية بين اتجاه الحركة واتجاه المجال."
        },
        {
         "t": "code",
         "x": "emf = B·l·v·sinθ\n0.5 = 0.1 × 1 × 10 × sinθ\n0.5 = 1 × sinθ\nsinθ = 0.5\nθ = 30°"
        },
        {
         "t": "h2",
         "x": "٣) المولد المتردد (AC Generator)"
        },
        {
         "t": "p",
         "x": "ملف مستطيل بيلف في مجال مغناطيسي منتظم، فالفيض المغناطيسي اللي بيعدّي خلاله بيتغيّر باستمرار، فيتولّد emf مستحث."
        },
        {
         "t": "note",
         "k": "ok",
         "x": "<b>الصيغة:</b> <span class='en'>emf = N·A·B·ω·sin(ωt)</span> — وأقصى قيمة <span class='en'>emf(max) = N·A·B·ω</span>، حيث ω = 2πf."
        },
        {
         "t": "tbl",
         "head": [
          "وضع الملف",
          "الفيض",
          "الـ emf"
         ],
         "rows": [
          [
           "مستوى الملف عمودي على المجال",
           "أقصى قيمة",
           "صفر (لحظيًا)"
          ],
          [
           "مستوى الملف موازي للمجال",
           "صفر",
           "أقصى قيمة"
          ]
         ]
        },
        {
         "t": "ul",
         "x": [
          "اتجاه الـ emf المستحث بيتغيّر كل <b>نص دورة</b> (half cycle).",
          "لو عدد لفات الملف اتضاعف والظروف ثابتة، أقصى emf بيتضاعف.",
          "لو تردد الدوران اتضاعف، الـ emf بيتضاعف (لأن ω = 2πf)."
         ]
        },
        {
         "t": "h3",
         "x": "مثال محلول ٢"
        },
        {
         "t": "p",
         "x": "مولد بسيط بيدّي قيمة لحظية للـ emf = 100 V لما الملف يكون موازي للمجال. لو تردد الدوران اتضاعف، إيه القيمة اللحظية في نفس الوضع؟"
        },
        {
         "t": "code",
         "x": "emf(max) = N·A·B·ω   و ω = 2πf\nلو f اتضاعفت ← ω اتضاعفت ← emf(max) اتضاعف\n\nemf = 100 × 2 = 200 V"
        },
        {
         "t": "h2",
         "x": "٤) مكونات المولد ومبدأ عمله"
        },
        {
         "t": "tbl",
         "head": [
          "الجزء",
          "وظيفته"
         ],
         "rows": [
          [
           "الملف (Armature)",
           "بيلف في المجال، وفيه بيتولّد الـ emf المستحث"
          ],
          [
           "المغناطيس (Field)",
           "بيوفّر المجال المغناطيسي"
          ],
          [
           "حلقات الانزلاق (Slip rings)",
           "بتوصل الملف بالدائرة الخارجية في المولد المتردد"
          ],
          [
           "الفرش (Brushes)",
           "بتلامس الحلقات وتنقل التيار للدائرة"
          ]
         ]
        },
        {
         "t": "tbl",
         "head": [
          "",
          "AC Generator",
          "DC Generator"
         ],
         "rows": [
          [
           "نوع التيار",
           "متردد (بيغيّر اتجاهه)",
           "مستمر في اتجاه واحد"
          ],
          [
           "الموصّل الدوّار",
           "حلقات انزلاق (slip rings)",
           "مُبدّل (split ring / commutator)"
          ]
         ]
        },
        {
         "t": "note",
         "k": "warn",
         "x": "<b>تصحيح خطأ شائع:</b> الـ emf المستحث في ملف بيلف في مجال مغناطيسي <b>ما بيبقاش صفر</b> لما مستوى الملف يكون موازي للمجال — ده الوضع اللي بيبقى فيه <b>أقصى</b>، والصفر بيحصل لما المستوى يبقى عمودي على المجال."
        }
       ],
       "summary": {
        "points": [
         "المولد (الدينامو) بيحوّل الطاقة الميكانيكية لكهربائية على مبدأ الحث الكهرومغناطيسي.",
         "قاعدة فليمنج لليد اليمنى بتحدد اتجاه التيار المستحث في سلك متحرك.",
         "emf = B·l·v·sinθ للسلك المتحرك؛ أقصى قيمة لما الحركة عمودية على المجال، وصفر لما موازية.",
         "في المولد: emf = N·A·B·ω·sin(ωt) وأقصى قيمة N·A·B·ω مع ω = 2πf.",
         "اتجاه الـ emf بيتغيّر كل نص دورة.",
         "مضاعفة عدد اللفات أو التردد بتضاعف أقصى emf.",
         "الفيض أقصى لما المستوى عمودي على المجال، والـ emf أقصى لما المستوى موازي للمجال.",
         "AC بيستخدم حلقات انزلاق، وDC بيستخدم مُبدّل (commutator)."
        ],
        "key": [
         "emf = B l v sinθ",
         "emf(max) = N A B ω ، ω = 2πf",
         "التردد بوحدة الهرتز = عدد الدورات في الثانية.",
         "قاعدة اليد اليمنى: حركة / مجال / تيار."
        ]
       },
       "quiz": [
        {
         "q": "Write the scientific term: a device used for converting mechanical energy into electrical energy based on electromagnetic induction.",
         "opts": [
          "Transformer",
          "AC generator (dynamo)",
          "Galvanometer",
          "Rheostat"
         ],
         "a": 1,
         "why": "ده تعريف المولد (الدينامو)."
        },
        {
         "q": "The direction of the induced current in a moving wire is determined by:",
         "opts": [
          "Fleming's right-hand rule",
          "Lenz's law only",
          "Ohm's law",
          "Coulomb's law"
         ],
         "a": 0,
         "why": "قاعدة فليمنج لليد اليمنى مخصوصة للسلك المتحرك في مجال."
        },
        {
         "q": "When a coil rotates in a magnetic field, the direction of the induced emf changes each:",
         "opts": [
          "1/4 cycle",
          "1/2 cycle",
          "1 cycle",
          "3/4 cycle"
         ],
         "a": 1,
         "why": "التيار المتردد بيغيّر اتجاهه كل نص دورة."
        },
        {
         "q": "When the number of turns in the dynamo's coil is doubled (other factors constant), the maximum emf:",
         "opts": [
          "increases to the double",
          "decreases to half",
          "remains constant",
          "increases three times"
         ],
         "a": 0,
         "why": "emf(max) = NABω، فعلاقة طردية مع N."
        },
        {
         "q": "A straight wire 1 m long moves in a field of 0.1 T at 10 m/s; the induced emf is 0.5 V. The angle between motion and field is:",
         "opts": [
          "0°",
          "30°",
          "60°",
          "90°"
         ],
         "a": 1,
         "why": "sinθ = emf/(Blv) = 0.5/1 = 0.5 ← θ = 30°."
        },
        {
         "q": "The instantaneous emf of a generator is 100 V when the coil is parallel to the field. If the frequency is doubled, the value at the same position becomes:",
         "opts": [
          "50 V",
          "100 V",
          "200 V",
          "400 V"
         ],
         "a": 2,
         "why": "ω = 2πf، فمضاعفة التردد بتضاعف أقصى emf ← 200 V."
        },
        {
         "q": "A straight wire moving parallel to a magnetic field produces:",
         "opts": [
          "maximum emf",
          "zero emf",
          "half the maximum emf",
          "an alternating emf"
         ],
         "a": 1,
         "why": "sinθ = 0 لما الحركة موازية للمجال، فالـ emf = صفر."
        },
        {
         "q": "The emf induced in a rectangular coil rotating in a magnetic field is maximum when the coil's plane is:",
         "opts": [
          "parallel to the field",
          "perpendicular to the field",
          "at 45° to the field",
          "at rest"
         ],
         "a": 0,
         "why": "لما المستوى موازي للمجال، الفيض صفر ومعدل تغيّره أقصى، فالـ emf أقصى."
        },
        {
         "q": "The AC generator uses ______ to connect the rotating coil to the external circuit.",
         "opts": [
          "a commutator",
          "slip rings",
          "a rheostat",
          "a galvanometer"
         ],
         "a": 1,
         "why": "AC بيستخدم حلقات انزلاق، وDC بيستخدم مُبدّل."
        },
        {
         "q": "Write the scientific term: currents circulating in closed paths in a solid conductor due to a change in magnetic flux, associated with a heating effect.",
         "opts": [
          "Eddy currents",
          "Induced currents in a coil",
          "Mutual induction",
          "Self induction"
         ],
         "a": 0,
         "why": "دي التيارات الدوامية (eddy currents)."
        },
        {
         "q": "The frequency of an alternating current is:",
         "opts": [
          "the number of complete cycles per second",
          "the maximum value of the current",
          "the time of one cycle",
          "the resistance of the coil"
         ],
         "a": 0,
         "why": "التردد = عدد الدورات الكاملة في الثانية، ووحدته الهرتز."
        }
       ],
       "game": {
        "items": [
         [
          "المولد بيحوّل طاقة ميكانيكية لكهربائية",
          true
         ],
         [
          "قاعدة فليمنج لليد اليمنى بتحدد اتجاه التيار المستحث في سلك متحرك",
          true
         ],
         [
          "emf = B·l·v·sinθ للسلك المتحرك",
          true
         ],
         [
          "السلك اللي بيتحرك موازي للمجال بيدّي أقصى emf",
          false
         ],
         [
          "أقصى emf = N·A·B·ω",
          true
         ],
         [
          "ω = 2πf",
          true
         ],
         [
          "اتجاه التيار المتردد بيتغيّر كل نص دورة",
          true
         ],
         [
          "مضاعفة عدد اللفات بتنصّف أقصى emf",
          false
         ],
         [
          "الفيض أقصى لما مستوى الملف موازي للمجال",
          false
         ],
         [
          "الـ emf أقصى لما مستوى الملف موازي للمجال",
          true
         ],
         [
          "المولد المتردد بيستخدم حلقات انزلاق",
          true
         ],
         [
          "التردد بوحدة الهرتز",
          true
         ]
        ]
       }
      },
      {
       "n": 5,
       "id": "p5",
       "ar": "الدرس 5: المحوّل الكهربائي",
       "en": "Lesson 5 — The Electric Transformer",
       "drive": {
        "label": "ملخص المدرس + بنك أسئلة الوحدة",
        "url": "https://drive.google.com/file/d/1o4xNptG-RsS3hsyv1GyHkBmuW1Th-_YX/view"
       },
       "explain": [
        {
         "t": "h2",
         "x": "١) المصطلح والمبدأ"
        },
        {
         "t": "term",
         "en": "Electric Transformer",
         "ar": "جهاز بيُستخدم لرفع أو خفض فرق الجهد المتردد، وبيشتغل على مبدأ الحث المتبادل بين ملفين على قلب حديدي مشترك."
        },
        {
         "t": "fig",
         "svg": "<svg viewBox=\"0 0 420 170\" role=\"img\" aria-label=\"المحوّل\">\n<defs><marker id=\"p5\" markerWidth=\"8\" markerHeight=\"8\" refX=\"6\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L8,4 L0,8 z\" fill=\"#2563eb\"/></marker></defs>\n<rect x=\"120\" y=\"20\" width=\"180\" height=\"130\" rx=\"6\" fill=\"#f1f5ff\" stroke=\"#c7d2fe\"/>\n<rect x=\"150\" y=\"40\" width=\"30\" height=\"90\" rx=\"4\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\"/>\n<text x=\"165\" y=\"150\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#2563eb\">Primary</text>\n<rect x=\"240\" y=\"40\" width=\"30\" height=\"90\" rx=\"4\" fill=\"none\" stroke=\"#059669\" stroke-width=\"2.5\"/>\n<text x=\"255\" y=\"150\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#059669\">Secondary</text>\n<text x=\"210\" y=\"88\" text-anchor=\"middle\" font-size=\"9\" fill=\"#5b6478\">Core</text>\n<line x1=\"30\" y1=\"85\" x2=\"146\" y2=\"85\" stroke=\"#2563eb\" stroke-width=\"2\" marker-end=\"url(#p5)\"/>\n<text x=\"86\" y=\"76\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#2563eb\">Vp , Ip</text>\n<line x1=\"274\" y1=\"85\" x2=\"390\" y2=\"85\" stroke=\"#059669\" stroke-width=\"2\" marker-end=\"url(#p5)\"/>\n<text x=\"332\" y=\"76\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#059669\">Vs , Is</text>\n</svg>",
         "cap": "المحوّل: ملف ابتدائي (primary) وملف ثانوي (secondary) على قلب حديدي"
        },
        {
         "t": "tbl",
         "head": [
          "الجزء",
          "وظيفته"
         ],
         "rows": [
          [
           "الملف الابتدائي (Primary)",
           "بياخد الجهد الداخل Vp والتيار Ip"
          ],
          [
           "الملف الثانوي (Secondary)",
           "بيطلّع الجهد Vs والتيار Is"
          ],
          [
           "القلب الحديدي (Core)",
           "بينقل الفيض المغناطيسي بين الملفين، وبيقلل الفقد"
          ]
         ]
        },
        {
         "t": "h2",
         "x": "٢) القوانين الأساسية"
        },
        {
         "t": "note",
         "k": "ok",
         "x": "<b>نسبة الجهد:</b> <span class='en'>Vs / Vp = Ns / Np</span><br><b>التيار:</b> <span class='en'>Vp · Ip = Vs · Is</span> (في المحوّل المثالي) فـ <span class='en'>Is / Ip = Np / Ns</span>"
        },
        {
         "t": "note",
         "k": "ok",
         "x": "<b>الكفاءة:</b> <span class='en'>η = (output power) / (input power) = (Vs · Is) / (Vp · Ip)</span><br>ومعامل التحويل <span class='en'>K = Ns / Np = Vs / Vp</span>"
        },
        {
         "t": "tbl",
         "head": [
          "النوع",
          "N",
          "V",
          "I",
          "K"
         ],
         "rows": [
          [
           "Step-up (رافع)",
           "Ns > Np",
           "Vs > Vp",
           "Is < Ip",
           "K > 1"
          ],
          [
           "Step-down (خافض)",
           "Ns < Np",
           "Vs < Vp",
           "Is > Ip",
           "K < 1"
          ]
         ]
        },
        {
         "t": "note",
         "x": "<b>ملاحظة مهمة:</b> المحوّل بيرفع الجهد وبينزّل التيار (والعكس)، لأن القدرة محفوظة تقريبًا: <span class='en'>Vp Ip = Vs Is</span>. يعني مش بيولّد طاقة، هو بس بيغيّر النسبة بين الجهد والتيار."
        },
        {
         "t": "h3",
         "x": "مثال محلول ١"
        },
        {
         "t": "p",
         "x": "محوّل ملفه الابتدائي 200 لفة وثانويه 1000 لفة، والجهد الابتدائي 220 V. احسب جهد الثانوي ونوع المحوّل."
        },
        {
         "t": "code",
         "x": "Vs / Vp = Ns / Np\nVs = Vp × (Ns/Np)\n   = 220 × (1000/200)\n   = 220 × 5\n   = 1100 V\n\nK = Ns/Np = 5 > 1  ← محوّل رافع (step-up)"
        },
        {
         "t": "h3",
         "x": "مثال محلول ٢"
        },
        {
         "t": "p",
         "x": "محوّل مثالي قدرته الداخلة 500 W، وجهد الثانوي 100 V. احسب تيار الثانوي."
        },
        {
         "t": "code",
         "x": "في المحوّل المثالي: input power = output power\n500 = Vs × Is\n500 = 100 × Is\nIs  = 5 A"
        },
        {
         "t": "h3",
         "x": "مثال محلول ٣"
        },
        {
         "t": "p",
         "x": "محوّل كفاءته 90%، قدرته الداخلة 400 W. احسب القدرة الخارجة."
        },
        {
         "t": "code",
         "x": "η = output / input\n0.90 = output / 400\noutput = 360 W"
        },
        {
         "t": "h2",
         "x": "٣) الفقد في المحوّل والتيارات الدوامية"
        },
        {
         "t": "term",
         "en": "Eddy Currents",
         "ar": "تيارات مستحثة بتدور في مسارات مقفولة جوه الموصل الصلب بسبب تغيّر الفيض المغناطيسي، وبيصاحبها تأثير حراري (تسخين) وده فقد في الطاقة."
        },
        {
         "t": "ul",
         "x": [
          "القلب الحديدي بيتعمل من شرائح معزولة (laminated core) لتقليل التيارات الدوامية والفقد الحراري.",
          "من أسباب الفقد كمان: مقاومة الأسلاك، والتسرب المغناطيسي.",
          "المحوّل المثالي كفاءته η = 1، والعملي دايمًا η < 1."
         ]
        },
        {
         "t": "note",
         "k": "warn",
         "x": "<b>تصحيح خطأ شائع:</b> في محوّل step-down، اللي بيزيد هو <b>التيار</b> (Is > Ip)، والجهد بيقل. الطلبة بيعكسوا كتير."
        }
       ],
       "summary": {
        "points": [
         "المحوّل بيرفع أو يخفض الجهد المتردد على مبدأ الحث المتبادل.",
         "Vs/Vp = Ns/Np، وفي المحوّل المثالي Vp·Ip = Vs·Is.",
         "Step-up: Ns>Np و Vs>Vp و Is<Ip و K>1.",
         "Step-down: Ns<Np و Vs<Vp و Is>Ip و K<1.",
         "الكفاءة η = القدرة الخارجة ÷ القدرة الداخلة = VsIs / VpIp.",
         "المحوّل المثالي η = 1، والعملي أقل من 1.",
         "التيارات الدوامية بتسبب فقد حراري، وبتتقلل بالقلب الشرائحي.",
         "المحوّل بيغيّر النسبة بين الجهد والتيار، مش بيولّد طاقة."
        ],
        "key": [
         "Vs/Vp = Ns/Np = K",
         "Vp Ip = Vs Is (مثالي)",
         "η = VsIs / VpIp",
         "step-down: جهد أقل وتيار أكبر."
        ]
       },
       "quiz": [
        {
         "q": "Write the scientific term: a device used to step-up or step-down voltage.",
         "opts": [
          "Dynamo",
          "Transformer",
          "Rheostat",
          "Galvanometer"
         ],
         "a": 1,
         "why": "المحوّل هو جهاز رفع/خفض الجهد المتردد."
        },
        {
         "q": "In the transformer, the ratio of output electric power to input electric power is called:",
         "opts": [
          "efficiency",
          "turns ratio",
          "transformation factor",
          "frequency"
         ],
         "a": 0,
         "why": "الكفاءة η = القدرة الخارجة ÷ القدرة الداخلة."
        },
        {
         "q": "For a step-down transformer, the number of turns is greater in:",
         "opts": [
          "primary coil",
          "secondary coil",
          "both",
          "neither"
         ],
         "a": 0,
         "why": "step-down: Ns < Np، فعدد لفات الابتدائي أكبر."
        },
        {
         "q": "For a step-down transformer, the current is greater in:",
         "opts": [
          "primary coil",
          "secondary coil",
          "both",
          "neither"
         ],
         "a": 1,
         "why": "الجهد بيقل والتيار بيزيد في الثانوي للحفاظ على القدرة."
        },
        {
         "q": "For a step-down transformer, the value of K (Ns/Np) is:",
         "opts": [
          "=1",
          "<1",
          ">1",
          "not equal to 1"
         ],
         "a": 1,
         "why": "Ns<Np فالنسبة أقل من واحد."
        },
        {
         "q": "In an ideal transformer, the efficiency η equals:",
         "opts": [
          "=1",
          "<1",
          ">1",
          "0"
         ],
         "a": 0,
         "why": "المثالي مفيش فيه فقد، فالقدرة الداخلة = الخارجة."
        },
        {
         "q": "In a step-up transformer, the voltage increases by:",
         "opts": [
          "increasing the current",
          "decreasing the current",
          "keeping the current constant",
          "increasing the resistance"
         ],
         "a": 1,
         "why": "Vs > Vp معناها Is < Ip، فالجهد بيزيد والتيار بيقل."
        },
        {
         "q": "A transformer has 200 primary turns and 1000 secondary turns with Vp = 220 V. Vs equals:",
         "opts": [
          "44 V",
          "220 V",
          "1100 V",
          "5000 V"
         ],
         "a": 2,
         "why": "Vs = 220 × (1000/200) = 220 × 5 = 1100 V."
        },
        {
         "q": "Eddy currents in a transformer core cause:",
         "opts": [
          "a heating effect and energy loss",
          "an increase in efficiency",
          "an increase in output voltage",
          "no effect"
         ],
         "a": 0,
         "why": "التيارات الدوامية بتسبب تسخين وفقد في الطاقة."
        },
        {
         "q": "A transformer has input power 500 W and secondary voltage 100 V (ideal). The secondary current is:",
         "opts": [
          "0.2 A",
          "5 A",
          "50 A",
          "500 A"
         ],
         "a": 1,
         "why": "500 = 100 × Is ← Is = 5 A."
        },
        {
         "q": "The induced voltage produced from a transformer depends on:",
         "opts": [
          "the ratio of the number of turns between the two coils",
          "the colour of the core",
          "the length of the connecting wires only",
          "the resistance of the load only"
         ],
         "a": 0,
         "why": "Vs/Vp = Ns/Np، فالنسبة بين اللفات هي العامل."
        },
        {
         "q": "A transformer with 90% efficiency and 400 W input has an output power of:",
         "opts": [
          "36 W",
          "360 W",
          "400 W",
          "440 W"
         ],
         "a": 1,
         "why": "0.9 × 400 = 360 W."
        }
       ],
       "game": {
        "items": [
         [
          "المحوّل بيشتغل بمبدأ الحث المتبادل",
          true
         ],
         [
          "المحوّل بيولّد طاقة كهربائية من الصفر",
          false
         ],
         [
          "Vs/Vp = Ns/Np",
          true
         ],
         [
          "في المحوّل المثالي Vp·Ip = Vs·Is",
          true
         ],
         [
          "المحوّل الرافع بيقلل الجهد",
          false
         ],
         [
          "في step-down التيار في الثانوي أكبر",
          true
         ],
         [
          "المحوّل الرافع K أكبر من واحد",
          true
         ],
         [
          "الكفاءة = القدرة الخارجة ÷ القدرة الداخلة",
          true
         ],
         [
          "المحوّل المثالي كفاءته أقل من واحد",
          false
         ],
         [
          "التيارات الدوامية بتسبب فقد حراري",
          true
         ],
         [
          "القلب الشرائحي بيقلل التيارات الدوامية",
          true
         ],
         [
          "المحوّل بيغيّر النسبة بين الجهد والتيار",
          true
         ]
        ]
       }
      }
     ]
    }
   ]
  },
  {
   "id": "prog",
   "icon": "💻",
   "ar": "برمجة وتطوير ويب",
   "en": "Web Development & Programming",
   "units": [
    {
     "id": "u17",
     "ar": "الوحدة 17 — ReactJS",
     "lessons": [
      {
       "n": 1,
       "id": "r1",
       "ar": "الدرس 1: مقدمة في React",
       "en": "Lesson 1 — Introduction to React",
       "drive": {
        "label": "دليل الطالب — React.js Student's Guide (الدرس الأول)",
        "url": "https://drive.google.com/file/d/1EmGCLyf4Ng7zbxLvhxSHb_ivQMJPnQoe/view"
       },
       "explain": [
        {
         "t": "h2",
         "x": "١) مقدمة في ReactJS"
        },
        {
         "t": "term",
         "en": "React.js (ReactJS)",
         "ar": "مكتبة JavaScript مفتوحة المصدر، بتديرها Facebook ومجتمع كبير من المطورين، وبتُستخدم أساسًا في بناء واجهات المستخدم (UI) لتطبيقات الصفحة الواحدة (SPA)، ومبنية على فكرة المكوّنات القابلة لإعادة الاستخدام."
        },
        {
         "t": "p",
         "x": "React واحدة من أكتر مكتبات JavaScript استخدامًا في بناء تطبيقات الويب من ناحية الواجهة الأمامية (front-end). بدأت من Facebook، واتستخدمت في بناء Instagram وغيره."
        },
        {
         "t": "term",
         "en": "Single-Page Application (SPA)",
         "ar": "تطبيق صفحة واحدة: التطبيق بيتحمّل مرة واحدة، وبعد كده بيتغيّر المحتوى جواه من غير ما الصفحة كلها تتعاد من السيرفر."
        },
        {
         "t": "h3",
         "x": "ليه نختار React؟ (المميزات الأساسية)"
        },
        {
         "t": "tbl",
         "head": [
          "الميزة",
          "يعني إيه"
         ],
         "rows": [
          [
           "Component-Based Architecture — مبنية على المكوّنات",
           "تبني مكوّنات واجهة قابلة لإعادة الاستخدام وتجمّعها لتكوين تطبيق معقّد؛ ده بيسهّل الصيانة ويسرّع التطوير"
          ],
          [
           "Virtual DOM",
           "بيحدّث الأجزاء اللي محتاجة تحديث بس، فالنتيجة عرض أسرع وأداء أحسن"
          ],
          [
           "Declarative Syntax — صياغة تعريفية",
           "بتكتب الكود اللي بيوصف شكل الواجهة المفروض تكون إيه، بدل ما تتلاعب بالـ DOM بإيدك"
          ],
          [
           "Server-Side Rendering (جديد في React 19)",
           "React بيشتغل على الكلاينت، لكن ممكن كمان يشتغل على السيرفر ويولّد HTML قبل ما يوصل للمتصفح، فالصفحة تفتح أسرع وتظهر أحسن في محركات البحث"
          ],
          [
           "Large Ecosystem — نظام بيئي كبير",
           "أدوات وإضافات ومكتبات طرف ثالث كتير، فمناسب لأي مشروع مهما كان حجمه"
          ]
         ]
        },
        {
         "t": "note",
         "x": "شركات كبرى بتستخدم React: <b>Facebook وInstagram وNetflix</b> وغيرهم."
        },
        {
         "t": "h2",
         "x": "٢) الـ Virtual DOM"
        },
        {
         "t": "term",
         "en": "Virtual DOM",
         "ar": "نسخة خفيفة في الذاكرة (in-memory) من الـ DOM الحقيقي للصفحة، بتستخدمها أطر حديثة زي React وVue لتحسين العرض."
        },
        {
         "t": "h3",
         "x": "بيشتغل إزاي؟ أربع خطوات"
        },
        {
         "t": "ul",
         "x": [
          "<b>First Render:</b> React بيعمل نسخة من الواجهة في الذاكرة اسمها الـ virtual DOM.",
          "<b>State/Props Change:</b> لما البيانات تتغيّر، React بيحدّث الـ virtual DOM.",
          "<b>Compare Changes:</b> بيقارن الـ virtual DOM القديم بالجديد ويعرف إيه اللي اتغيّر (diffing).",
          "<b>Update the Page:</b> بيحدّث الأجزاء اللي محتاجة تتغيّر بس في الصفحة الحقيقية."
         ]
        },
        {
         "t": "fig",
         "svg": "<svg viewBox=\"0 0 420 200\" role=\"img\" aria-label=\"كيف يعمل الـ Virtual DOM\">\n<defs><marker id=\"a3\" markerWidth=\"8\" markerHeight=\"8\" refX=\"6\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L8,4 L0,8 z\" fill=\"#2563eb\"/></marker></defs>\n<rect x=\"8\" y=\"70\" width=\"104\" height=\"52\" rx=\"9\" fill=\"#eef2ff\" stroke=\"#c7d2fe\"/>\n<text x=\"60\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#3730a3\">Virtual DOM</text>\n<text x=\"60\" y=\"108\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#5b6478\">نسخة في الذاكرة</text>\n<rect x=\"158\" y=\"70\" width=\"104\" height=\"52\" rx=\"9\" fill=\"#ecfdf5\" stroke=\"#a7f3d0\"/>\n<text x=\"210\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">Compare</text>\n<text x=\"210\" y=\"108\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#5b6478\">قارن القديم بالجديد</text>\n<rect x=\"308\" y=\"70\" width=\"104\" height=\"52\" rx=\"9\" fill=\"#fff7ed\" stroke=\"#fed7aa\"/>\n<text x=\"360\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#b45309\">Real DOM</text>\n<text x=\"360\" y=\"108\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#5b6478\">الأجزاء المتغيرة بس</text>\n<line x1=\"112\" y1=\"96\" x2=\"154\" y2=\"96\" stroke=\"#2563eb\" stroke-width=\"1.6\" marker-end=\"url(#a3)\"/>\n<line x1=\"262\" y1=\"96\" x2=\"304\" y2=\"96\" stroke=\"#2563eb\" stroke-width=\"1.6\" marker-end=\"url(#a3)\"/>\n<text x=\"210\" y=\"34\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#101828\">State / Props اتغيرت ← React يعمل نسخة جديدة ويقارن</text>\n<text x=\"210\" y=\"172\" text-anchor=\"middle\" font-size=\"10\" fill=\"#5b6478\">النتيجة: تحديث أسرع، لأن الصفحة كلها ما بتتعادش من الأول</text>\n</svg>",
         "cap": "دورة عمل الـ Virtual DOM: نسخة في الذاكرة ← مقارنة ← تحديث الجزء المتغيّر فقط في الـ DOM الحقيقي"
        },
        {
         "t": "h3",
         "x": "مزايا الـ Virtual DOM"
        },
        {
         "t": "tbl",
         "head": [
          "الميزة",
          "التفسير"
         ],
         "rows": [
          [
           "Performance — الأداء",
           "تقليل التلاعب المباشر بالـ DOM الحقيقي بيحسّن أداء العرض، خصوصًا مع الواجهات المعقّدة"
          ],
          [
           "Declarative Programming",
           "المطوّر بيركّز على وصف الحالة المطلوبة للواجهة، والإطار بيتولّى التحديث بكفاءة"
          ],
          [
           "Cross-Platform Compatibility",
           "نفس الفكرة تستخدم لعرض واجهات على الويب والموبايل وسطح المكتب"
          ]
         ]
        },
        {
         "t": "h2",
         "x": "٣) البداية مع ReactJS"
        },
        {
         "t": "h3",
         "x": "تثبيت Node و npm"
        },
        {
         "t": "p",
         "x": "قبل ما نبدأ، لازم يكون عندك Node.js و npm (Node Package Manager) مثبّتين. تنزّلهم من موقع Node.js الرسمي."
        },
        {
         "t": "h3",
         "x": "إنشاء تطبيق React جديد بـ Vite"
        },
        {
         "t": "term",
         "en": "Vite",
         "ar": "أداة حديثة بتوفّر سيرفر تطوير سريع جدًا، ومجتمع JavaScript بيعتبرها الخيار الأمثل. ومش خاصة بـ React، فأي حاجة تتعلمها فيها تنفع مع أطر تانية زي Svelte وVue."
        },
        {
         "t": "code",
         "x": "# ١) ادخل فولدر المشاريع\ncd ~/dev\n\n# ٢) اعمل المشروع\nnpm create vite@latest\n# اختار اسم المشروع (هو نفسه اسم الفولدر) — مثال: test\n# اختار Framework: React\n# اختار JavaScript أو TypeScript\n\n# ٣) ادخل المشروع وثبّت الحزم\ncd test\nnpm install\n\n# ٤) شغّل سيرفر التطوير\nnpm run dev\n# التطبيق بيشتغل على http://localhost:5173 (المنفذ ممكن يختلف لو مستخدم)"
        },
        {
         "t": "note",
         "x": "ميزة Vite: أي ملف تضيفه بيتعرّف عليه أوتوماتيك من غير ما تعيد تشغيل <span class='en'>npm run dev</span>، وأول ما تحفظ مكوّن بيتحدّث في المتصفح على طول."
        },
        {
         "t": "h2",
         "x": "٤) أول تطبيق Hello World"
        },
        {
         "t": "p",
         "x": "افتح ملف <span class='en'>src/App.jsx</span> واستبدل محتواه بالكود ده:"
        },
        {
         "t": "code",
         "x": "import React from 'react';\n\nexport default function App() {\n  return (\n    <div>\n      <h1>Hello World</h1>\n    </div>\n  );\n}",
         "note": "الكود ده بيعمل مكوّن دالة اسمه App بيرسم عنوان بسيط مكتوب فيه Hello World."
        },
        {
         "t": "term",
         "en": "export default",
         "ar": "بيخلي المكوّن متاح إنه يتعمله import في ملفات تانية — من غيرها المكوّن يبقى محبوس في ملفه."
        },
        {
         "t": "h2",
         "x": "٥) JSX في React"
        },
        {
         "t": "term",
         "en": "JSX (JavaScript XML)",
         "ar": "امتداد للصياغة في JavaScript بيسمح تكتب كود شبه HTML جوه ملفات JS. هو مش لغة قوالب (template language)، لكنه معالج مبدئي (preprocessor) بيتحوّل لكود JavaScript عادي قبل التنفيذ."
        },
        {
         "t": "fig",
         "svg": "<svg viewBox=\"0 0 420 150\" role=\"img\" aria-label=\"JSX إلى JavaScript\">\n<defs><marker id=\"a4\" markerWidth=\"8\" markerHeight=\"8\" refX=\"6\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L8,4 L0,8 z\" fill=\"#2563eb\"/></marker></defs>\n<rect x=\"10\" y=\"46\" width=\"170\" height=\"60\" rx=\"9\" fill=\"#eef2ff\" stroke=\"#c7d2fe\"/>\n<text x=\"95\" y=\"70\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#3730a3\">JSX</text>\n<text x=\"95\" y=\"88\" text-anchor=\"middle\" font-size=\"10\" fill=\"#5b6478\">&lt;h1&gt;Hello&lt;/h1&gt;</text>\n<rect x=\"240\" y=\"46\" width=\"170\" height=\"60\" rx=\"9\" fill=\"#ecfdf5\" stroke=\"#a7f3d0\"/>\n<text x=\"325\" y=\"70\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#047857\">JavaScript</text>\n<text x=\"325\" y=\"88\" text-anchor=\"middle\" font-size=\"10\" fill=\"#5b6478\">React.createElement(...)</text>\n<line x1=\"180\" y1=\"76\" x2=\"236\" y2=\"76\" stroke=\"#2563eb\" stroke-width=\"1.8\" marker-end=\"url(#a4)\"/>\n<text x=\"208\" y=\"66\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#5b6478\">تحويل</text>\n<text x=\"210\" y=\"130\" text-anchor=\"middle\" font-size=\"10\" fill=\"#5b6478\">المتصفح ما بيفهمش JSX — بيتحوّل لكود JS عادي قبل التشغيل</text>\n</svg>",
         "cap": "JSX بيتحوّل لكود JavaScript عادي قبل ما المتصفح يشغّله"
        },
        {
         "t": "h3",
         "x": "خصائص JSX"
        },
        {
         "t": "ul",
         "x": [
          "<b>HTML-like Syntax:</b> صياغة شبه HTML، فكتابة مكوّنات الواجهة وفهمها أسهل.",
          "<b>Embedding Expressions:</b> تقدر تحط تعبيرات JavaScript جوه الـ JSX بين أقواس معقّرة <span class='en'>{ }</span>، فتعرض محتوى ديناميكي على حسب البيانات.",
          "<b>JSX Fragments:</b> لو عايز ترجّع أكتر من عنصر من غير عنصر أب واحد، استخدم <span class='en'>&lt;&gt; ... &lt;/&gt;</span>.",
          "<b>Conditional Rendering:</b> تعرض عناصر مختلفة على حسب شرط، باستخدام تعبيرات JS جوه الـ JSX.",
          "<b>List Rendering:</b> تعرض قائمة عناصر باختصار باستخدام <span class='en'>map()</span>."
         ]
        },
        {
         "t": "code",
         "x": "// تعبير جوه JSX\nconst name = \"Ali\";\n<h1>Hello, {name}!</h1>\n\n// عرض شرطي\n{isLoggedIn ? <Dashboard /> : <Login />}\n\n// عرض قائمة\n{students.map(s => <li key={s.id}>{s.name}</li>)}"
        },
        {
         "t": "note",
         "k": "ok",
         "x": "<b>مصطلحات الدرس:</b> React.js مكتبة واجهات، Virtual DOM نسخة في الذاكرة، JSX صياغة شبه HTML بتتحوّل لـ JS، Vite سيرفر تطوير سريع، وDeclarative Programming وصف للواجهة المطلوبة بدل التلاعب المباشر."
        }
       ],
       "summary": {
        "points": [
         "React.js مكتبة JavaScript مفتوحة المصدر من Facebook لبناء واجهات المستخدم في تطبيقات الصفحة الواحدة (SPA).",
         "مميزاتها: مكوّنات قابلة لإعادة الاستخدام، Virtual DOM، صياغة تعريفية، Server-Side Rendering في React 19، ونظام بيئي كبير.",
         "Virtual DOM نسخة في الذاكرة من الـ DOM؛ React بيقارن القديم بالجديد ويحدّث المتغيّر بس، فالعرض أسرع.",
         "لازم Node.js و npm، وبعدين npm create vite@latest لإنشاء مشروع React، ثم npm install و npm run dev.",
         "أول تطبيق: مكوّن App في src/App.jsx بيرجّع <h1>Hello World</h1>.",
         "JSX صياغة شبه HTML جوه JS، وبيتحوّل لكود JS قبل التنفيذ — مش لغة قوالب.",
         "خصائص JSX: صياغة شبه HTML، تعبيرات بين { }، Fragments، عرض شرطي، وعرض قوائم بـ map()."
        ],
        "key": [
         "Virtual DOM = نسخة في الذاكرة، والتحديث للجزء المتغيّر فقط.",
         "npm create vite@latest ← اختار React ← cd ← npm install ← npm run dev.",
         "JSX ≠ HTML: className مش class، والتعبيرات بين { }.",
         "export default بيسمح بعمل import للمكوّن في ملف تاني."
        ]
       },
       "quiz": [
        {
         "q": "ReactJS is a back-end JavaScript framework.",
         "opts": [
          "True",
          "False"
         ],
         "a": 1,
         "why": "False — React مكتبة front-end لبناء واجهات المستخدم، مش إطار back-end."
        },
        {
         "q": "React uses a Virtual DOM to optimize performance.",
         "opts": [
          "True",
          "False"
         ],
         "a": 0,
         "why": "True — الـ Virtual DOM بيقلل التلاعب المباشر بالـ DOM الحقيقي فيحسّن الأداء."
        },
        {
         "q": "JSX is a template language that compiles directly to HTML.",
         "opts": [
          "True",
          "False"
         ],
         "a": 1,
         "why": "False — JSX مش لغة قوالب؛ هو preprocessor بيتحوّل لكود JavaScript عادي."
        },
        {
         "q": "React components can be reused across an application.",
         "opts": [
          "True",
          "False"
         ],
         "a": 0,
         "why": "True — إعادة استخدام المكوّنات هي أساس فكرة React."
        },
        {
         "q": "Server-side rendering is a new feature introduced in React 19.",
         "opts": [
          "True",
          "False"
         ],
         "a": 0,
         "why": "True — الكتاب بيذكر SSR كخاصية جديدة في React 19."
        },
        {
         "q": "The Virtual DOM updates the entire real DOM whenever a change occurs.",
         "opts": [
          "True",
          "False"
         ],
         "a": 1,
         "why": "False — بيحدّث الأجزاء اللي اتغيرت بس."
        },
        {
         "q": "Vite is a React-specific tool that cannot be used with other frameworks.",
         "opts": [
          "True",
          "False"
         ],
         "a": 1,
         "why": "False — Vite مش خاصة بـ React، وتنفع مع Svelte وVue وغيرهم."
        },
        {
         "q": "JSX allows embedding JavaScript expressions using curly braces {}.",
         "opts": [
          "True",
          "False"
         ],
         "a": 0,
         "why": "True — أي تعبير JS بين { } بيتنفّذ ويتعرض نتيجته."
        },
        {
         "q": "ReactJS is primarily used for:",
         "opts": [
          "Backend development",
          "Database management",
          "Building user interfaces",
          "Server configuration"
         ],
         "a": 2,
         "why": "React مكتبة واجهات مستخدم (UI) لتطبيقات الويب."
        },
        {
         "q": "Which company maintains React.js?",
         "opts": [
          "Google",
          "Microsoft",
          "Facebook",
          "Amazon"
         ],
         "a": 2,
         "why": "React بدأت وبتُدار من Facebook (Meta) ومجتمع المطورين."
        },
        {
         "q": "What does the Virtual DOM do?",
         "opts": [
          "Replaces the real DOM entirely",
          "Updates only the changed parts of the real DOM",
          "Slows down rendering performance",
          "Converts JSX to HTML"
         ],
         "a": 1,
         "why": "بيقارن النسخ في الذاكرة ويحدّث الجزء المتغيّر بس في الـ DOM الحقيقي."
        },
        {
         "q": "Which tool is recommended for creating a React app with fast development speed?",
         "opts": [
          "Webpack",
          "Gulp",
          "Grunt",
          "Vite"
         ],
         "a": 3,
         "why": "Vite سيرفر تطوير سريع، والكتاب بيعتبره الخيار الأمثل."
        },
        {
         "q": "What is JSX?",
         "opts": [
          "A JavaScript testing framework",
          "A syntax extension for JavaScript that allows HTML-like code",
          "A database query language",
          "A state management library"
         ],
         "a": 1,
         "why": "JSX امتداد صياغة بيسمح بكود شبه HTML جوه JavaScript."
        },
        {
         "q": "Which command starts a React development server after creating a project with Vite?",
         "opts": [
          "npm start",
          "npm serve",
          "npm build",
          "npm run dev"
         ],
         "a": 3,
         "why": "npm run dev هو اللي بيشغّل سيرفر التطوير على localhost:5173 عادةً."
        },
        {
         "q": "What is the main advantage of React's component-based architecture?",
         "opts": [
          "Slower development time",
          "Reusable and modular UI components",
          "Incompatibility with other libraries",
          "Increased server load"
         ],
         "a": 1,
         "why": "المكوّنات قابلة لإعادة الاستخدام ومستقلة، فبتسهّل الصيانة وتسرّع التطوير."
        },
        {
         "q": "What does npm install do in a React project?",
         "opts": [
          "Starts the development server",
          "Builds the production app",
          "Installs project dependencies",
          "Deletes node_modules"
         ],
         "a": 2,
         "why": "npm install بيثبّت الحزم (dependencies) المذكورة في package.json."
        },
        {
         "q": "What is the purpose of export default in a React component?",
         "opts": [
          "To make the component private",
          "To allow importing the component in other files",
          "To delete the component",
          "To style the component"
         ],
         "a": 1,
         "why": "export default بيصدّر المكوّن فيقدر ملف تاني يعمل له import."
        },
        {
         "q": "Which of these is a benefit of React's Virtual DOM?",
         "opts": [
          "Slower updates",
          "More memory usage",
          "Faster rendering performance",
          "No need for JavaScript"
         ],
         "a": 2,
         "why": "تقليل تحديثات الـ DOM الحقيقي بيخلّي العرض أسرع."
        }
       ],
       "game": {
        "items": [
         [
          "React مكتبة JavaScript لبناء واجهات المستخدم",
          true
         ],
         [
          "React إطار عمل للـ back-end",
          false
         ],
         [
          "Virtual DOM نسخة في الذاكرة من الـ DOM الحقيقي",
          true
         ],
         [
          "الـ Virtual DOM بيحدّث الصفحة كلها من الأول كل مرة",
          false
         ],
         [
          "JSX بيتحوّل لكود JavaScript قبل التنفيذ",
          true
         ],
         [
          "JSX لغة قوالب بتتحوّل لـ HTML مباشرة",
          false
         ],
         [
          "Vite أداة تطوير سريعة وتنفع مع أطر غير React",
          true
         ],
         [
          "npm run dev بيشغّل سيرفر التطوير",
          true
         ],
         [
          "npm install بيبني نسخة الإنتاج",
          false
         ],
         [
          "export default بيسمح بعمل import للمكوّن",
          true
         ],
         [
          "React بتُدار من Google",
          false
         ],
         [
          "المكوّنات في React قابلة لإعادة الاستخدام",
          true
         ]
        ]
       }
      },
      {
       "n": 2,
       "id": "r2",
       "ar": "الدرس 2: بناء واجهة المستخدم في React",
       "en": "Lesson 2 — Rendering UI with React",
       "drive": {
        "label": "سلايدات المدرس الأصلية — React - Lesson 2",
        "url": "https://drive.google.com/file/d/1c9KcalY_IE7WhnLBVMp11B4oXd3onbEF/view"
       },
       "explain": [
        {
         "t": "h2",
         "x": "١) المكوّنات — Components"
        },
        {
         "t": "term",
         "en": "Component",
         "ar": "المكوّن: أصغر وحدة بناء في تطبيق React، بيعمل جزء واحد من الشاشة، وبيتقدر تعيد استخدامه في أي مكان."
        },
        {
         "t": "p",
         "x": "المكوّنات هي حجر الأساس في أي تطبيق React. فكّرها زي قطع الليجو: القطعة لوحدها بسيطة، لكن لما تجمّعهم مع بعض تطلع حاجة كبيرة ومفيدة. كل مكوّن بيشتغل لوحده، وتقدر تجمّعهم جوه مكوّن أب واحد، والنتيجة النهائية هي التطبيق."
        },
        {
         "t": "p",
         "x": "الفرق عن HTML: في HTML بتحط كل حاجة في صفحة واحدة طويلة. في React بتقسّم الصفحة لمكوّنات صغيرة، تشتغل على كل واحد لوحده، وبعدين تجمّعهم."
        },
        {
         "t": "fig",
         "svg": "<svg viewBox=\"0 0 420 240\" role=\"img\" aria-label=\"شجرة المكونات\">\n<defs><marker id=\"ar\" markerWidth=\"8\" markerHeight=\"8\" refX=\"6\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L8,4 L0,8 z\" fill=\"#2563eb\"/></marker></defs>\n<rect x=\"150\" y=\"10\" width=\"120\" height=\"42\" rx=\"9\" fill=\"#2563eb\" opacity=\".12\" stroke=\"#2563eb\"/>\n<text x=\"210\" y=\"30\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#2563eb\">App (Parent)</text>\n<text x=\"210\" y=\"44\" text-anchor=\"middle\" font-size=\"10\" fill=\"#5b6478\">المكوّن الأب</text>\n<line x1=\"210\" y1=\"52\" x2=\"210\" y2=\"70\" stroke=\"#2563eb\" stroke-width=\"1.5\" marker-end=\"url(#ar)\"/>\n<rect x=\"20\" y=\"74\" width=\"110\" height=\"40\" rx=\"9\" fill=\"#eef2ff\" stroke=\"#c7d2fe\"/>\n<text x=\"75\" y=\"92\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#3730a3\">Navbar</text>\n<text x=\"75\" y=\"106\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#5b6478\">قائمة التنقل</text>\n<rect x=\"155\" y=\"74\" width=\"110\" height=\"40\" rx=\"9\" fill=\"#eef2ff\" stroke=\"#c7d2fe\"/>\n<text x=\"210\" y=\"92\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#3730a3\">ProductCard</text>\n<text x=\"210\" y=\"106\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#5b6478\">كارت المنتج</text>\n<rect x=\"290\" y=\"74\" width=\"110\" height=\"40\" rx=\"9\" fill=\"#eef2ff\" stroke=\"#c7d2fe\"/>\n<text x=\"345\" y=\"92\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#3730a3\">Comments</text>\n<text x=\"345\" y=\"106\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#5b6478\">التعليقات</text>\n<line x1=\"210\" y1=\"114\" x2=\"210\" y2=\"132\" stroke=\"#2563eb\" stroke-width=\"1.3\" marker-end=\"url(#ar)\"/>\n<line x1=\"210\" y1=\"132\" x2=\"120\" y2=\"152\" stroke=\"#2563eb\" stroke-width=\"1.3\" marker-end=\"url(#ar)\"/>\n<line x1=\"210\" y1=\"132\" x2=\"300\" y2=\"152\" stroke=\"#2563eb\" stroke-width=\"1.3\" marker-end=\"url(#ar)\"/>\n<rect x=\"60\" y=\"156\" width=\"120\" height=\"38\" rx=\"9\" fill=\"#f6f8fc\" stroke=\"#e2e8f2\"/>\n<text x=\"120\" y=\"173\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#101828\">ProductImage</text>\n<text x=\"120\" y=\"186\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#5b6478\">صورة المنتج</text>\n<rect x=\"240\" y=\"156\" width=\"120\" height=\"38\" rx=\"9\" fill=\"#f6f8fc\" stroke=\"#e2e8f2\"/>\n<text x=\"300\" y=\"173\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#101828\">BuyButton</text>\n<text x=\"300\" y=\"186\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#5b6478\">زر الشراء</text>\n<text x=\"210\" y=\"222\" text-anchor=\"middle\" font-size=\"10\" fill=\"#5b6478\">كل مكوّن لوحده، والأب بيجمّعهم — Props بتنزل من فوق لتحت</text>\n</svg>",
         "cap": "شجرة مكوّنات صفحة منتج: الأب App بيجمّع Navbar و ProductCard و Comments، و ProductCard نفسه فيه ProductImage و BuyButton"
        },
        {
         "t": "h3",
         "x": "ليه بنستخدم المكوّنات؟"
        },
        {
         "t": "tbl",
         "head": [
          "السبب",
          "يعني إيه عمليًا"
         ],
         "rows": [
          [
           "Reusability — إعادة الاستخدام",
           "تكتب الزر مرة واحدة وتستخدمه ١٠٠ مرة في كل صفحة"
          ],
          [
           "Easy maintenance — سهولة الصيانة",
           "لو فيه خطأ في زر، تصلحه في مكان واحد بس، مش في كل صفحة"
          ],
          [
           "Organized code — كود منظم",
           "بدل ملف عملاق واحد، كل مكوّن في ملف صغير وواضح"
          ],
          [
           "Teamwork — العمل الجماعي",
           "كل واحد في الفريق يشتغل على مكوّن بتاعه من غير تعارض"
          ]
         ]
        },
        {
         "t": "h2",
         "x": "٢) أنواع المكوّنات — Component Types"
        },
        {
         "t": "term",
         "en": "Functional Component",
         "ar": "مكوّن دالة: دالة JavaScript عادية، بتاخد بيانات (Props) كمدخل، وبترجّع عنصر React (JSX) بيتعرض على الشاشة. ده النوع اللي هنستخدمه طول السنة."
        },
        {
         "t": "code",
         "x": "function DemoComponent() {\n  return (\n    <h1>Welcome Message!</h1>\n  );\n}",
         "note": "زي أي دالة اتعلمتها، الفرق الوحيد إنها بترجّع JSX بدل رقم أو نص."
        },
        {
         "t": "term",
         "en": "Class Component",
         "ar": "مكوّن كلاس: مبني على كلاسات ES6، لازم يحتوي على extends React.Component، ولازم فيه ميثود اسمها render بترجّع الواجهة."
        },
        {
         "t": "code",
         "x": "class DemoComponent extends React.Component {\n  render() {\n    return (\n      <h1>Welcome Message!</h1>\n    );\n  }\n}",
         "note": "نفس النتيجة بالظبط، بس بكود أطول وأعقد."
        },
        {
         "t": "tbl",
         "head": [
          "وجه المقارنة",
          "Functional",
          "Class"
         ],
         "enCols": [
          1,
          2
         ],
         "rows": [
          [
           "الشكل (Shape)",
           "دالة JS عادية",
           "كلاس ES6"
          ],
          [
           "الكود (Code)",
           "قصير وبسيط",
           "أطول وأعقد"
          ],
          [
           "الكفاءة (Efficiency)",
           "أسرع وأخف",
           "أقل كفاءة"
          ],
          [
           "الاستخدام الأمثل (Best use)",
           "واجهات بسيطة ومكوّنات عرض",
           "حالات قديمة أو معقدة جدًا"
          ],
          [
           "رأي الكتاب",
           "الاختيار الأساسي",
           "مش للاستخدام العام"
          ]
         ]
        },
        {
         "t": "note",
         "k": "ok",
         "x": "<b>الخلاصة:</b> Functional أبسط وأسرع، والكتاب بينصح ما نستخدمش Class في الاستخدام العام."
        },
        {
         "t": "h2",
         "x": "٣) العرض (Rendering) والعلاقة بين الأب والابن"
        },
        {
         "t": "term",
         "en": "Rendering",
         "ar": "العرض: تحويل كود المكوّن لواجهة حقيقية المستخدم بيشوفها على الشاشة."
        },
        {
         "t": "term",
         "en": "ReactDOM.render()",
         "ar": "الدالة اللي بتوصل React بالـ DOM بتاع المتصفح: بتاخد عنصر React، تحوّله لعنصر DOM، وتحطه جوه صفحة HTML. هي حلقة الوصل بين الاتنين."
        },
        {
         "t": "code",
         "x": "// تمرير عنصر من المكوّن\nconst element = <MyComponent />;\nReactDOM.render(element, root);\n\n// أو تمرير المكوّن مباشرة\nReactDOM.render(<MyComponent />, root);"
        },
        {
         "t": "note",
         "x": "افتكر الـ <b>Virtual DOM</b> من الدرس الأول؟ React بيحدّث الأجزاء اللي اتغيرت بس، فالعرض يفضل سريع جدًا."
        },
        {
         "t": "p",
         "x": "المكوّنات بتتداخل جوه بعض وتكوّن شجرة: أب وابن. الأب بيبعت بيانات للابن عن طريق الـ Props."
        },
        {
         "t": "term",
         "en": "Props",
         "ar": "الخصائص: بيانات بتبعت من المكوّن الأب للمكوّن الابن، والابن بيستخدمها إنه يرسم واجهته."
        },
        {
         "t": "ul",
         "x": [
          "<b>اتجاه واحد:</b> من الأب للابن بس (one-way, top-down).",
          "<b>غير قابلة للتغيير (Immutable):</b> الابن ما يقدرش يعدّلها.",
          "<b>الابن بيستخدمها للعرض:</b> بترسم الواجهة على أساسها."
         ]
        },
        {
         "t": "code",
         "x": "function Greeting(props) {\n  return <h1>Hello, {props.name}!</h1>;\n}\n\nfunction WelcomeMessage(props) {\n  return (\n    <div>\n      <Greeting name={props.name} />\n      <p>Welcome to our website!</p>\n    </div>\n  );\n}",
         "note": "WelcomeMessage هو الأب، بيبعت prop اسمها name للابن Greeting. زي فلوس الجيب من مامتك: القرار بينزل من فوق لتحت بس."
        },
        {
         "t": "fig",
         "svg": "<svg viewBox=\"0 0 400 130\" role=\"img\" aria-label=\"Props من الأب للابن\">\n<defs><marker id=\"ar2\" markerWidth=\"8\" markerHeight=\"8\" refX=\"6\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L8,4 L0,8 z\" fill=\"#059669\"/></marker></defs>\n<rect x=\"12\" y=\"42\" width=\"140\" height=\"46\" rx=\"9\" fill=\"#eef2ff\" stroke=\"#c7d2fe\"/>\n<text x=\"82\" y=\"61\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#3730a3\">WelcomeMessage</text>\n<text x=\"82\" y=\"76\" text-anchor=\"middle\" font-size=\"10\" fill=\"#5b6478\">الأب (Parent)</text>\n<rect x=\"248\" y=\"42\" width=\"140\" height=\"46\" rx=\"9\" fill=\"#ecfdf5\" stroke=\"#a7f3d0\"/>\n<text x=\"318\" y=\"61\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#047857\">Greeting</text>\n<text x=\"318\" y=\"76\" text-anchor=\"middle\" font-size=\"10\" fill=\"#5b6478\">الابن (Child)</text>\n<line x1=\"152\" y1=\"65\" x2=\"244\" y2=\"65\" stroke=\"#059669\" stroke-width=\"2\" marker-end=\"url(#ar2)\"/>\n<text x=\"198\" y=\"56\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#059669\">name=\"Ali\"</text>\n<text x=\"198\" y=\"86\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#5b6478\">اتجاه واحد فقط</text>\n<text x=\"200\" y=\"118\" text-anchor=\"middle\" font-size=\"10\" fill=\"#5b6478\">الابن ما يقدرش يغيّر الـ Props — للقراءة فقط</text>\n</svg>",
         "cap": "Props بتنزل من الأب للابن في اتجاه واحد، والابن ما يقدرش يغيّرها"
        },
        {
         "t": "h2",
         "x": "٤) تنسيق المكوّنات — Styling Components"
        },
        {
         "t": "h3",
         "x": "الطريقة ١: Inline style (ستايل مباشر)"
        },
        {
         "t": "code",
         "x": "function MyComponent() {\n  return (\n    <div style={{ color: 'red', fontSize: '24px' }}>\n      My Component\n    </div>\n  );\n}"
        },
        {
         "t": "h3",
         "x": "الطريقة ٢: Style object (كائن ستايل)"
        },
        {
         "t": "code",
         "x": "function MyComponent() {\n  const style = {\n    color: \"red\",\n    backgroundColor: \"yellow\"\n  };\n  return <h1 style={style}>Welcome From Component</h1>;\n}"
        },
        {
         "t": "note",
         "k": "warn",
         "x": "<b>خد بالك من حاجتين:</b> الأسماء بتتكتب <b>camelCase</b> زي fontSize مش font-size، والقيم بتتكتب بين علامات تنصيص زي 'red'."
        },
        {
         "t": "h3",
         "x": "الطريقة ٣: Global styles (ستايل عام)"
        },
        {
         "t": "p",
         "x": "لو عايز تنسيق للمشروع كله، اعمل ملف CSS عادي. الخطوتين: (١) اعمل ملف CSS فيه الستايل العام، (٢) اعمل import للملف في الملف الرئيسي."
        },
        {
         "t": "code",
         "x": "/* style.css */\nh1 { color: navy; }\n\n/* main.jsx */\nimport './style.css';"
        },
        {
         "t": "tbl",
         "head": [
          "الحالة",
          "استخدم إيه"
         ],
         "rows": [
          [
           "تجربة سريعة أو تعديل صغير",
           "Inline"
          ],
          [
           "ستايل مكوّن واحد كبير",
           "Style object"
          ],
          [
           "ستايل المشروع كله",
           "Global CSS file"
          ]
         ]
        },
        {
         "t": "h2",
         "x": "٥) Bootstrap و Tailwind — تصميم جاهز وسريع"
        },
        {
         "t": "h3",
         "x": "Bootstrap"
        },
        {
         "t": "term",
         "en": "Bootstrap",
         "ar": "مكتبة تصميم جاهزة: أزرار وكروت وألوان حلوة من غير ما تكتب CSS بنفسك. فيه طريقتين لإضافتها: CDN أو Package Manager."
        },
        {
         "t": "code",
         "x": "<!-- ١) CDN في index.html -->\n<link rel=\"stylesheet\" href=\".../bootstrap.min.css\">\n<script src=\".../bootstrap.bundle.min.js\"></script>\n\n// ٢) npm\n// Terminal:\nnpm install bootstrap\n// main.js:\nimport 'bootstrap/dist/css/bootstrap.min.css';\nimport \"bootstrap/dist/js/bootstrap.bundle\";"
        },
        {
         "t": "h3",
         "x": "Tailwind CSS"
        },
        {
         "t": "term",
         "en": "Tailwind CSS",
         "ar": "إطار Utility-first: بتكتب التصميم بكلاسات صغيرة جاهزة جوه العنصر نفسه، من غير ما تسيب الملف."
        },
        {
         "t": "p",
         "x": "خطوات التركيب مع Vite:"
        },
        {
         "t": "ul",
         "x": [
          "<span class='en'>npm install tailwindcss @tailwindcss/vite</span>",
          "ضيف <span class='en'>tailwindcss()</span> في الـ plugins جوه <span class='en'>vite.config.js</span>",
          "اكتب <span class='en'>@import \"tailwindcss\";</span> في <span class='en'>index.css</span>"
         ]
        },
        {
         "t": "code",
         "x": "// App.jsx\nexport default function App() {\n  return (\n    <h1 className='text-3xl bg-red-600 text-white'>\n      Using tailwindcss\n    </h1>\n  );\n}\n\n// text-3xl  = خط كبير\n// bg-red-600 = خلفية حمرا\n// text-white = لون النص أبيض"
        },
        {
         "t": "tbl",
         "head": [
          "المكتبة",
          "الفكرة",
          "مناسبة لمين"
         ],
         "rows": [
          [
           "Bootstrap",
           "مكوّنات جاهزة (زر، كارت، نافبار)",
           "اللي عايز شكل كامل بسرعة"
          ],
          [
           "Tailwind",
           "كلاسات صغيرة للتصميم جوه العنصر",
           "اللي عايز تحكم دقيق من غير CSS منفصل"
          ]
         ]
        },
        {
         "t": "note",
         "x": "<b>الواجب اللي في آخر الدرس:</b> اعمل مكوّنين، أب وابن، الأب يبعت prop اسمها name، ونسّقهم بـ Tailwind."
        }
       ],
       "summary": {
        "points": [
         "Component = قطعة ليجو: كل جزء من الشاشة مكوّن لوحده، وتجمّعهم جوه مكوّن أب.",
         "مزايا المكوّنات: إعادة استخدام، صيانة سهلة، كود منظم، وشغل فريق من غير تعارض.",
         "Functional Component = دالة JS بترجّع JSX، وهو النوع الموصى به.",
         "Class Component = كلاس ES6 فيه extends React.Component وميثود render، أطول وأقل كفاءة.",
         "Rendering = تحويل الكود لواجهة حقيقية، وبطله ReactDOM.render(element, root).",
         "Props = بيانات من الأب للابن، اتجاه واحد، وغير قابلة للتغيير من الابن.",
         "التنسيق ٣ طرق: Inline، Style object، Global CSS — والأسماء camelCase والقيم بين تنصيص.",
         "Bootstrap مكوّنات جاهزة (CDN أو npm)، وTailwind كلاسات Utility جوه العنصر."
        ],
        "key": [
         "ReactDOM.render(element, root) — دي اللي بتحط المكوّن في الصفحة.",
         "props.name — القراءة بس، ممنوع التعديل من الابن.",
         "style={{ fontSize: '24px' }} — camelCase مش font-size.",
         "import './style.css' — الستايل العام بيتعمل import في الملف الرئيسي."
        ]
       },
       "quiz": [
        {
         "q": "المكوّنات (Components) في React هي…",
         "opts": [
          "ملفات صور للموقع",
          "قطع بناء قابلة لإعادة الاستخدام",
          "لغة برمجة جديدة",
          "نوع من قواعد البيانات"
         ],
         "a": 1,
         "why": "المكوّن هو وحدة بناء بتعمل جزء من الشاشة، وتقدر تستخدمه في أكتر من مكان."
        },
        {
         "q": "عشان أعمل Class component لازم أكتب…",
         "opts": [
          "extends React.Component",
          "new Component()",
          "import bootstrap",
          "function render()"
         ],
         "a": 0,
         "why": "الكلاس لازم يورّث من React.Component، ويكون فيه ميثود render."
        },
        {
         "q": "الأب بيبعت بيانات للابن عن طريق…",
         "opts": [
          "State",
          "Refs",
          "Props",
          "Context"
         ],
         "a": 2,
         "why": "Props هي قناة البيانات من الأب للابن، وباتجاه واحد بس."
        },
        {
         "q": "الـ Inline styling في React بيتكتب…",
         "opts": [
          "نص عادي زي HTML",
          "JavaScript object بأسماء camelCase",
          "في ملف خارجي بس",
          "مش مسموح في React"
         ],
         "a": 1,
         "why": "الستايل في React كائن JS: الأسماء camelCase والقيم بين تنصيص."
        },
        {
         "q": "Tailwind CSS هي…",
         "opts": [
          "مكتبة إدارة حالة",
          "React Hook",
          "إطار CSS يعتمد على Utility classes",
          "متصفح ويب"
         ],
         "a": 2,
         "why": "Tailwind إطار Utility-first: كلاسات صغيرة جاهزة جوه العنصر نفسه."
        },
        {
         "q": "أي جملة صح عن الـ Props؟",
         "opts": [
          "الابن يقدر يعدّلها",
          "بتتحرك من الابن للأب",
          "بتتحرك من الأب للابن ومش بتتغير",
          "بتتحرك في الاتجاهين"
         ],
         "a": 2,
         "why": "Props أحادية الاتجاه (من الأب للابن) وغير قابلة للتغيير (immutable)."
        },
        {
         "q": "الدالة اللي بتحوّل عنصر React لعنصر DOM وتحطه في الصفحة هي…",
         "opts": [
          "ReactDOM.render()",
          "React.create()",
          "render()",
          "React.mount()"
         ],
         "a": 0,
         "why": "ReactDOM.render(element, root) هي حلقة الوصل بين React والـ DOM."
        },
        {
         "q": "لو عايز ستايل لكل المشروع، الأنسب…",
         "opts": [
          "Inline style في كل عنصر",
          "Style object لكل مكوّن",
          "ملف CSS عام وبتعمله import في الملف الرئيسي",
          "مفيش طريقة لكده"
         ],
         "a": 2,
         "why": "الستايل العام بيتحط في ملف CSS عادي ويتعمل له import مرة واحدة في main."
        }
       ],
       "game": {
        "items": [
         [
          "Component = وحدة بناء قابلة لإعادة الاستخدام في React",
          true
         ],
         [
          "Functional component لازم يحتوي على extends React.Component",
          false
         ],
         [
          "Props بتنزل من الأب للابن بس",
          true
         ],
         [
          "الابن يقدر يغيّر قيمة الـ Props اللي جاته",
          false
         ],
         [
          "Inline style بيتكتب بأسماء camelCase زي fontSize",
          true
         ],
         [
          "font-size صح كاسم خاصية في Inline style بتاع React",
          false
         ],
         [
          "Tailwind CSS إطار Utility-first",
          true
         ],
         [
          "Bootstrap لازم يتنزّل بـ npm بس ومينفعش CDN",
          false
         ],
         [
          "ReactDOM.render بتحط المكوّن جوه عنصر root في الصفحة",
          true
         ],
         [
          "Class components أسرع وأخف من Functional",
          false
         ],
         [
          "Virtual DOM بيخلي React يحدّث الأجزاء اللي اتغيرت بس",
          true
         ],
         [
          "الـ Style object في React لازم يكون نص عادي",
          false
         ]
        ]
       }
      },
      {
       "n": 3,
       "id": "r3",
       "ar": "الدرس 3: إدارة الحالة (State)",
       "en": "Lesson 3 — State Management",
       "drive": {
        "label": "سلايدات المدرس الأصلية — React - Lesson 3",
        "url": "https://drive.google.com/file/d/1k7hkBqhr7sFOzBryhXDFhm9VK3XpzUAs/view"
       },
       "explain": [
        {
         "t": "h2",
         "x": "١) إيه هي الـ State؟"
        },
        {
         "t": "term",
         "en": "State",
         "ar": "بيانات بتخص مكوّن واحد، وبتتغيّر مع الوقت. لما الـ state يتغيّر، React بيعيد رسم المكوّن بالقيمة الجديدة."
        },
        {
         "t": "p",
         "x": "مثال لوحة النتيجة في لعبة: النتيجة 0، وأول ما تكسب نقطة تبقى 1. لوحة النتيجة هي الواجهة (UI)، والنتيجة هي الـ state. الـ state بيتستخدم للمحتوى الديناميكي: اللي المستخدم بيكتبه أو بيدوس عليه أو بيختاره."
        },
        {
         "t": "h3",
         "x": "إيه اللي بيحصل لما تدوس؟"
        },
        {
         "t": "ul",
         "x": [
          "الـ state بيتغيّر (النتيجة من 0 لـ 1).",
          "React بيلاحظ التغيير.",
          "React بيعيد عرض المكوّن بالقيمة الجديدة.",
          "المستخدم بيشوف Score: 1."
         ]
        },
        {
         "t": "note",
         "x": "<b>القاعدة الذهبية:</b> الـ state الأول، والشاشة بعدين. عمرك ما تعدّل الشاشة بإيدك."
        },
        {
         "t": "h3",
         "x": "ليه محتاجين إدارة حالة (State Management)؟"
        },
        {
         "t": "p",
         "x": "في التطبيقات الصغيرة كل مكوّن بيدير حالته لوحده، سهل. لكن في التطبيقات الكبيرة مكوّنات كتير بتشترك في نفس البيانات، فالموضوع بيلخبط. مثال: تشتري منتج واحد من متجر — لازم يتضاف لقائمة المشتريات، ويتضاف لسجل العميل، ويتحدّث عدد المنتجات المشتراة. من غير تنظيم، صعب تلاقي الخطأ لما يحصل."
        },
        {
         "t": "term",
         "en": "State Management",
         "ar": "إدارة الحالة: تنظيم البيانات المشتركة وتحديثها بشكل يخلّي التطبيق سهل الفهم."
        },
        {
         "t": "h2",
         "x": "٢) useState والمكوّنات الكلاس"
        },
        {
         "t": "term",
         "en": "useState",
         "ar": "هوك (Hook) بيدي المكوّن ذاكرة: بيرجّع قيمتين — القيمة الحالية، ودالة بتحدّثها. وبتاخد القيمة الابتدائية كوسيط."
        },
        {
         "t": "code",
         "x": "import { useState } from \"react\";\n\nfunction Counter() {\n  const [count, setCount] = useState(0);\n\n  const increment = () => {\n    setCount(count + 1);\n  };\n\n  return (\n    <div>\n      <p>Clicked {count} times</p>\n      <button onClick={increment}>Click me</button>\n    </div>\n  );\n}\n\n// count    = متغيّر الحالة (القيمة)\n// setCount = الدالة اللي بتحدّثها\n// useState(0) = القيمة الابتدائية صفر"
        },
        {
         "t": "note",
         "k": "warn",
         "x": "<b>عشان تغيّر الحالة، نادي دالة التحديث دايمًا.</b> عمرك ما تغيّر المتغيّر مباشرة."
        },
        {
         "t": "h3",
         "x": "صحّح الخطأ (Fix the bug)"
        },
        {
         "t": "p",
         "x": "طالب كتب <span class='en'>count = count + 1</span> جوه دالة الكليك، والرقم على الشاشة ما بيتغيّرش. ليه؟"
        },
        {
         "t": "note",
         "k": "warn",
         "x": "<b>الإجابة:</b> التغيير المباشر للمتغيّر ما بيقولش لـ React حاجة، فمفيش إعادة عرض. الحل: <span class='en'>setCount(count + 1)</span> — نداء دالة التحديث هو اللي بيقول لـ React: «اعرض تاني»."
        },
        {
         "t": "fig",
         "svg": "<svg viewBox=\"0 0 420 150\" role=\"img\" aria-label=\"دورة تحديث الحالة\">\n<defs><marker id=\"a5\" markerWidth=\"8\" markerHeight=\"8\" refX=\"6\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L8,4 L0,8 z\" fill=\"#2563eb\"/></marker></defs>\n<rect x=\"6\" y=\"46\" width=\"92\" height=\"54\" rx=\"9\" fill=\"#eef2ff\" stroke=\"#c7d2fe\"/><text x=\"52\" y=\"70\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#3730a3\">١. كليك</text><text x=\"52\" y=\"86\" text-anchor=\"middle\" font-size=\"9\" fill=\"#5b6478\">setCount</text>\n<rect x=\"112\" y=\"46\" width=\"92\" height=\"54\" rx=\"9\" fill=\"#eef2ff\" stroke=\"#c7d2fe\"/><text x=\"158\" y=\"70\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#3730a3\">٢. React يستنى</text><text x=\"158\" y=\"86\" text-anchor=\"middle\" font-size=\"9\" fill=\"#5b6478\">batch</text>\n<rect x=\"218\" y=\"46\" width=\"92\" height=\"54\" rx=\"9\" fill=\"#ecfdf5\" stroke=\"#a7f3d0\"/><text x=\"264\" y=\"70\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#047857\">٣. إعادة عرض</text><text x=\"264\" y=\"86\" text-anchor=\"middle\" font-size=\"9\" fill=\"#5b6478\">re-render</text>\n<rect x=\"324\" y=\"46\" width=\"92\" height=\"54\" rx=\"9\" fill=\"#fff7ed\" stroke=\"#fed7aa\"/><text x=\"370\" y=\"70\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#b45309\">٤. الشاشة</text><text x=\"370\" y=\"86\" text-anchor=\"middle\" font-size=\"9\" fill=\"#5b6478\">القيمة الجديدة</text>\n<line x1=\"98\" y1=\"73\" x2=\"108\" y2=\"73\" stroke=\"#2563eb\" stroke-width=\"1.6\" marker-end=\"url(#a5)\"/>\n<line x1=\"204\" y1=\"73\" x2=\"214\" y2=\"73\" stroke=\"#2563eb\" stroke-width=\"1.6\" marker-end=\"url(#a5)\"/>\n<line x1=\"310\" y1=\"73\" x2=\"320\" y2=\"73\" stroke=\"#2563eb\" stroke-width=\"1.6\" marker-end=\"url(#a5)\"/>\n<text x=\"210\" y=\"128\" text-anchor=\"middle\" font-size=\"10\" fill=\"#5b6478\">الحالة الأول، وبعدين الشاشة — عمرك ما تعدّل الشاشة بإيدك</text>\n</svg>",
         "cap": "دورة تحديث الحالة: كليك ← React يستنى ويجمّع التحديثات ← إعادة عرض ← الشاشة تتحدّث"
        },
        {
         "t": "note",
         "x": "تحديث الحالة <b>غير متزامن (asynchronous)</b>: القيمة الجديدة مش متاحة في السطر اللي بعده على طول؛ React بيحدّث بعد ما الدالة بتاعتك تخلص."
        },
        {
         "t": "h3",
         "x": "الحالة في المكوّنات الكلاس"
        },
        {
         "t": "code",
         "x": "class Counter extends React.Component {\n  state = { count: 0 };\n\n  increment = () => {\n    this.setState({ count: this.state.count + 1 });\n  };\n\n  render() {\n    return (\n      <button onClick={this.increment}>\n        {this.state.count}\n      </button>\n    );\n  }\n}"
        },
        {
         "t": "tbl",
         "head": [
          "",
          "Function component",
          "Class component"
         ],
         "rows": [
          [
           "الطريقة",
           "بيستخدم هوك useState",
           "بيستخدم this.state"
          ],
          [
           "التهيئة",
           "const [count, setCount] = useState(0)",
           "state = { count: 0 }"
          ],
          [
           "التحديث",
           "setCount(...)",
           "this.setState(...)"
          ],
          [
           "الأسلوب",
           "قصير وحديث",
           "أطول وأقدم — موجود في مشاريع قديمة"
          ]
         ]
        },
        {
         "t": "note",
         "x": "المكوّنات الكلاس فيها ميثودز دورة حياة زي <span class='en'>componentDidMount</span> و<span class='en'>componentDidUpdate</span>. قبل الهوكس كانت دي الطريقة الأساسية، والنهاردة بتستخدم أقل، لكن هتقابلها في مشاريع قديمة."
        },
        {
         "t": "h2",
         "x": "٣) الـ Props"
        },
        {
         "t": "term",
         "en": "Props",
         "ar": "اختصار properties: بتبعت بيانات من المكوّن الأب للابن. بتتكتب زي خصائص HTML، وبتكون للقراءة فقط (read-only): الابن بيستخدمها لكن ما يقدرش يغيّرها."
        },
        {
         "t": "p",
         "x": "فايدتها: نفس المكوّن يتعاد استخدامه ببيانات مختلفة — نفس الكارت، اسم طالب مختلف."
        },
        {
         "t": "code",
         "x": "function Child(props) {\n  return <p>{props.name} is {props.age}</p>;\n}\n\nfunction Parent() {\n  return <Child name=\"Shams\" age={14} />;\n}\n\n// ١. الأب بيكتب name و age كأنهم خصائص\n// ٢. الابن بيستقبلهم في وسيط props\n// ٣. الابن بيقرأ props.name و props.age"
        },
        {
         "t": "p",
         "x": "الـ Props ممكن تكون نصوص أو أرقام أو booleans أو objects أو دوال أو حتى مكوّنات تانية. ولو الأب غيّر prop، الابن بيتعاد عرضه بالقيمة الجديدة أوتوماتيك."
        },
        {
         "t": "h2",
         "x": "٤) State مقابل Props"
        },
        {
         "t": "tbl",
         "head": [
          "",
          "State",
          "Props"
         ],
         "rows": [
          [
           "ملك مين",
           "بتخص المكوّن نفسه",
           "بتبعت من الأب"
          ],
          [
           "التغيير",
           "بتتغيّر بـ setState / دالة التحديث",
           "للقراءة فقط، الابن ما يقدرش يغيّرها"
          ],
          [
           "الاستخدام",
           "بيانات بتتغيّر مع الوقت",
           "بيانات بتتنقل لتحت"
          ],
          [
           "مثال",
           "النتيجة في لعبة",
           "اسم اللاعب"
          ]
         ]
        },
        {
         "t": "note",
         "k": "ok",
         "x": "<b>حيلة الحفظ:</b> State = بياناتي أنا. Props = بيانات اتقالت لي."
        },
        {
         "t": "h2",
         "x": "٥) رفع الحالة لفوق (Lift State Up)"
        },
        {
         "t": "p",
         "x": "لو مكوّنين إخوات محتاجين نفس البيانات، حرّك الـ state لفوق عند أقرب أب مشترك بينهم."
        },
        {
         "t": "ul",
         "x": [
          "الأب بيمسك الـ state مرة واحدة.",
          "بيبعت القيمة للاتنين كـ props.",
          "الاتنين دايمًا بيوروا نفس البيانات المحدّثة."
         ]
        },
        {
         "t": "fig",
         "svg": "<svg viewBox=\"0 0 420 200\" role=\"img\" aria-label=\"Lift state up\">\n<defs><marker id=\"a6\" markerWidth=\"8\" markerHeight=\"8\" refX=\"6\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L8,4 L0,8 z\" fill=\"#059669\"/></marker></defs>\n<rect x=\"140\" y=\"10\" width=\"140\" height=\"46\" rx=\"9\" fill=\"#2563eb\" opacity=\".12\" stroke=\"#2563eb\"/>\n<text x=\"210\" y=\"30\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#2563eb\">Parent — state: count = 5</text>\n<text x=\"210\" y=\"45\" text-anchor=\"middle\" font-size=\"9\" fill=\"#5b6478\">مصدر الحقيقة الوحيد</text>\n<line x1=\"180\" y1=\"56\" x2=\"110\" y2=\"92\" stroke=\"#059669\" stroke-width=\"1.6\" marker-end=\"url(#a6)\"/>\n<line x1=\"240\" y1=\"56\" x2=\"310\" y2=\"92\" stroke=\"#059669\" stroke-width=\"1.6\" marker-end=\"url(#a6)\"/>\n<text x=\"120\" y=\"80\" font-size=\"9\" fill=\"#059669\">props</text><text x=\"285\" y=\"80\" font-size=\"9\" fill=\"#059669\">props</text>\n<rect x=\"30\" y=\"96\" width=\"150\" height=\"48\" rx=\"9\" fill=\"#ecfdf5\" stroke=\"#a7f3d0\"/>\n<text x=\"105\" y=\"116\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">Display A</text>\n<text x=\"105\" y=\"132\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#5b6478\">بيوري 5</text>\n<rect x=\"240\" y=\"96\" width=\"150\" height=\"48\" rx=\"9\" fill=\"#ecfdf5\" stroke=\"#a7f3d0\"/>\n<text x=\"315\" y=\"116\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">Display B</text>\n<text x=\"315\" y=\"132\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#5b6478\">بيوري 5</text>\n<text x=\"210\" y=\"176\" text-anchor=\"middle\" font-size=\"10\" fill=\"#5b6478\">غيّر الـ count في الأب ← الاتنين بيتحدّثوا مع بعض</text>\n</svg>",
         "cap": "Lift state up: الأب هو مصدر الحقيقة الوحيد، والاتنين بيتحدّثوا مع بعض"
        },
        {
         "t": "term",
         "en": "Prop Drilling",
         "ar": "تمرير البيانات عبر طبقات كتير عشان توصل لمكوّن عميق محتاجها، والطبقات اللي في النص مش محتاجاها أصلًا."
        },
        {
         "t": "p",
         "x": "المشكلة: الكود بيطول ويبقى صعب يتقري ويتصان. الحل: Context API (أو مكتبة زي Redux) تشارك البيانات من مكان مركزي واحد."
        },
        {
         "t": "h3",
         "x": "كلمات لازم تفتكرها"
        },
        {
         "t": "tbl",
         "head": [
          "المصطلح",
          "المعنى"
         ],
         "rows": [
          [
           "State",
           "بيانات في المكوّن بتتغيّر وبتأثر على العرض"
          ],
          [
           "State management",
           "إدارة وتحديث الحالة عبر المكوّنات"
          ],
          [
           "Props",
           "بيانات للقراءة فقط من الأب للابن"
          ],
          [
           "Prop drilling",
           "تمرير البيانات عبر طبقات كتير للوصول لمكوّن عميق"
          ],
          [
           "Context API",
           "مشاركة البيانات مركزيًا وتجنّب prop drilling"
          ]
         ]
        }
       ],
       "summary": {
        "points": [
         "State = بيانات مكوّن واحد بتتغيّر مع الوقت، وبتعيد عرض المكوّن لما تتغيّر.",
         "الترتيب دايمًا: الحالة تتغيّر ← React يلاحظ ← إعادة عرض ← الشاشة تتحدّث.",
         "useState بيرجّع [القيمة, دالة التحديث] وبياخد القيمة الابتدائية.",
         "التغيير المباشر للمتغيّر ما بيعملش إعادة عرض؛ لازم تنادي دالة التحديث.",
         "تحديث الحالة غير متزامن، والقيمة الجديدة مش متاحة في السطر اللي بعده.",
         "في الكلاس: this.state و this.setState، وفيه ميثودز دورة حياة.",
         "Props للقراءة فقط، من الأب للابن، وبتخلّي المكوّن يتعاد استخدامه ببيانات مختلفة.",
         "Lift state up = ترفع الحالة لأقرب أب مشترك؛ وprop drilling بتحلّه بـ Context API."
        ],
        "key": [
         "const [count, setCount] = useState(0) — القيمة الابتدائية صفر.",
         "setCount(count + 1) مش count = count + 1.",
         "State بتتغيّر، Props لأ.",
         "الأب = مصدر الحقيقة الوحيد لما ترفع الحالة لفوق."
        ]
       },
       "quiz": [
        {
         "q": "State in React is immutable and cannot be changed.",
         "opts": [
          "True",
          "False"
         ],
         "a": 1,
         "why": "False — الـ state بيتغيّر، والتغيير هو اللي بيخلّي React يعيد العرض. الـ Props هي اللي للقراءة فقط."
        },
        {
         "q": "Props are read-only for the child component.",
         "opts": [
          "True",
          "False"
         ],
         "a": 0,
         "why": "True — الابن بيقرأ الـ props لكن ما يقدرش يعدّلها."
        },
        {
         "q": "Lifting state up means moving state to a parent to share it with its children.",
         "opts": [
          "True",
          "False"
         ],
         "a": 0,
         "why": "True — بترفع الحالة لأقرب أب مشترك عشان الاتنين يشتركوا فيها."
        },
        {
         "q": "In useState(0), what is 0?",
         "opts": [
          "The name of the component",
          "The starting value of the state",
          "The number of clicks allowed",
          "An error"
         ],
         "a": 1,
         "why": "useState(0) بيدي الحالة قيمة ابتدائية 0، والعدّاد يبدأ من 0 لحد ما نحدّثه."
        },
        {
         "q": "How do you update state in a function component?",
         "opts": [
          "this.setState()",
          "useReducer()",
          "The update function from useState",
          "props.update()"
         ],
         "a": 2,
         "why": "مع useState بتاخد اتنين: القيمة ودالة تحديثها زي setCount."
        },
        {
         "q": "What is the correct way to pass a prop?",
         "opts": [
          "<Child {name: \"Shams\"} />",
          "<Child name=\"Shams\" />",
          "<Child props={name: \"Shams\"} />",
          "<Child => name=\"Shams\" />"
         ],
         "a": 1,
         "why": "الـ props بتتكتب زي خصائص HTML: <Child name=\"Shams\" />."
        },
        {
         "q": "\"The number of clicks on a button\" — is it state or props?",
         "opts": [
          "State",
          "Props"
         ],
         "a": 0,
         "why": "بيتغيّر جوه المكوّن مع كليكات المستخدم، فهو state."
        },
        {
         "q": "\"A user name sent from a parent to a child\" — state or props?",
         "opts": [
          "State",
          "Props"
         ],
         "a": 1,
         "why": "بيجي من الأب والابن ما يقدرش يغيّره، فهو prop."
        },
        {
         "q": "Why does count = count + 1 fail to update the screen?",
         "opts": [
          "Because React never re-renders when the variable is changed directly",
          "Because count is a constant",
          "Because useState is broken",
          "Because the button is not connected"
         ],
         "a": 0,
         "why": "التغيير المباشر ما بيقولش لـ React حاجة، فمفيش إعادة عرض. الصح setCount(count + 1)."
        },
        {
         "q": "What problem does the Context API solve?",
         "opts": [
          "Prop drilling",
          "Syntax errors in JSX",
          "Slow npm install",
          "CSS conflicts"
         ],
         "a": 0,
         "why": "Context بيشارك البيانات مركزيًا فيمنع تمريرها عبر طبقات كتير."
        }
       ],
       "game": {
        "items": [
         [
          "State بيانات بتتغيّر مع الوقت جوه المكوّن",
          true
         ],
         [
          "Props الابن يقدر يغيّرها",
          false
         ],
         [
          "setCount بتحدّث الحالة وتعمل إعادة عرض",
          true
         ],
         [
          "count = count + 1 كافية لتحديث الشاشة",
          false
         ],
         [
          "تحديث الحالة غير متزامن",
          true
         ],
         [
          "useState(0) معناها القيمة الابتدائية صفر",
          true
         ],
         [
          "في الكلاس بنستخدم this.setState",
          true
         ],
         [
          "Props بتيجي من الابن للأب",
          false
         ],
         [
          "Lift state up = نرفع الحالة لأقرب أب مشترك",
          true
         ],
         [
          "Prop drilling مشكلة بيحلها Context API",
          true
         ],
         [
          "State و Props نفس الحاجة بالظبط",
          false
         ],
         [
          "المكوّن اللي بيستقبل props بيقرأها من وسيط props",
          true
         ]
        ]
       }
      },
      {
       "n": 4,
       "id": "r4",
       "ar": "الدرس 4: الهوكس (Hooks)",
       "en": "Lesson 4 — Hooks",
       "drive": {
        "label": "سلايدات المدرس الأصلية — React - Lesson 4 (Hooks)",
        "url": "https://drive.google.com/file/d/1AZyDBE6fGfn0E4Y69E-Tsz4Gtbrj3ALu/view"
       },
       "explain": [
        {
         "t": "h2",
         "x": "الجزء ١: مقدمة في الهوكس"
        },
        {
         "t": "term",
         "en": "Hooks",
         "ar": "دوال خاصة ظهرت في React 16.8، بتسمح للمكوّن الدالة (function component) يستخدم الحالة (state) ويتعامل مع الآثار الجانبية وغيرها — من غير أي مكوّن كلاس."
        },
        {
         "t": "p",
         "x": "React فيها هوكس جاهزة، وتقدر كمان تعمل هوكس خاصة بيك (custom Hooks). والهوكس سهلة تشاركها بين المكوّنات."
        },
        {
         "t": "fig",
         "svg": "<svg viewBox=\"0 0 420 170\" role=\"img\" aria-label=\"خريطة الهوكس\">\n<rect x=\"140\" y=\"8\" width=\"140\" height=\"38\" rx=\"9\" fill=\"#2563eb\" opacity=\".12\" stroke=\"#2563eb\"/>\n<text x=\"210\" y=\"26\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#2563eb\">Hooks</text>\n<text x=\"210\" y=\"40\" text-anchor=\"middle\" font-size=\"9\" fill=\"#5b6478\">React 16.8+</text>\n<rect x=\"6\" y=\"66\" width=\"96\" height=\"44\" rx=\"8\" fill=\"#eef2ff\" stroke=\"#c7d2fe\"/><text x=\"54\" y=\"84\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#3730a3\">useState</text><text x=\"54\" y=\"99\" text-anchor=\"middle\" font-size=\"8.5\" fill=\"#5b6478\">حالة بسيطة</text>\n<rect x=\"110\" y=\"66\" width=\"96\" height=\"44\" rx=\"8\" fill=\"#eef2ff\" stroke=\"#c7d2fe\"/><text x=\"158\" y=\"84\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#3730a3\">useReducer</text><text x=\"158\" y=\"99\" text-anchor=\"middle\" font-size=\"8.5\" fill=\"#5b6478\">حالة معقّدة</text>\n<rect x=\"214\" y=\"66\" width=\"96\" height=\"44\" rx=\"8\" fill=\"#ecfdf5\" stroke=\"#a7f3d0\"/><text x=\"262\" y=\"84\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#047857\">useContext</text><text x=\"262\" y=\"99\" text-anchor=\"middle\" font-size=\"8.5\" fill=\"#5b6478\">مشاركة بيانات</text>\n<rect x=\"318\" y=\"66\" width=\"96\" height=\"44\" rx=\"8\" fill=\"#fff7ed\" stroke=\"#fed7aa\"/><text x=\"366\" y=\"84\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#b45309\">useEffect</text><text x=\"366\" y=\"99\" text-anchor=\"middle\" font-size=\"8.5\" fill=\"#5b6478\">آثار جانبية</text>\n<text x=\"210\" y=\"140\" text-anchor=\"middle\" font-size=\"10\" fill=\"#5b6478\">كل هوك بيعمل شغلة واحدة — وكلهم بيتنادوا في المستوى الأعلى للمكوّن بس</text>\n</svg>",
         "cap": "الهوكس الأساسية: useState للحالة البسيطة، useReducer للحالة المعقّدة، useContext للمشاركة، useEffect للآثار الجانبية"
        },
        {
         "t": "h3",
         "x": "الهوكس بتخلّي الكود أقصر"
        },
        {
         "t": "code",
         "x": "// قبل: كلاس\nclass Counter extends React.Component {\n  state = { count: 0 };\n  render() {\n    return <p>{this.state.count}</p>;\n  }\n}\n\n// بعد: دالة + هوك\nfunction Counter() {\n  const [count, setCount] = useState(0);\n  return <p>{count}</p>;\n}",
         "note": "نفس النتيجة بكود أقل بكتير — دي قوة الهوكس."
        },
        {
         "t": "h3",
         "x": "قاعدتين الهوكس"
        },
        {
         "t": "tbl",
         "head": [
          "القاعدة",
          "التفصيل"
         ],
         "rows": [
          [
           "Rule 1 — المستوى الأعلى بس",
           "نادي الهوك في المستوى الأعلى من دالة المكوّن. ممنوع جوه if أو loops أو دوال متداخلة."
          ],
          [
           "Rule 2 — جوه مكوّن أو هوك مخصص بس",
           "ممنوع في دالة JavaScript عادية."
          ]
         ]
        },
        {
         "t": "p",
         "x": "لو كسرت قاعدة، React بيطلعلك رسالة تحذير. والسبب في القاعدة الأولى: الهوكس لازم تتنفّذ بنفس الترتيب في كل عرض."
        },
        {
         "t": "code",
         "x": "// ✓ صح\nfunction Comp() {\n  const [name, setName] = useState(\"\");\n  if (isOn) { /* ... */ }\n}\n\n// ✗ غلط — هوك جوه if\nfunction Comp({ isOn }) {\n  if (isOn) {\n    const [name, setName] = useState(\"\"); // WRONG\n  }\n}\n\n// ✗ غلط — دالة عادية مش مكوّن\nfunction getTotal() {\n  const [x, setX] = useState(0); // breaks Rule 2\n  return x;\n}"
        },
        {
         "t": "h2",
         "x": "الجزء ٢: إدارة الحالة في React"
        },
        {
         "t": "p",
         "x": "من غير حالة: صفحة ثابتة، شكلها زي ما هو دايمًا ومش بتتفاعل مع المستخدم. مع الحالة: تطبيق حي — لوحات نتائج، سلات شراء، وضع ليلي، لايكات."
        },
        {
         "t": "term",
         "en": "State management",
         "ar": "التعامل مع حالة التطبيق بأفضل طريقة ممكنة — جزء مهم جدًا في بناء التطبيقات."
        },
        {
         "t": "note",
         "x": "<b>الواجهة دالة في الحالة:</b> State ← React يحدّث ← UI. المستخدم بيدوس، الحالة تتغيّر، React بيعيد رسم الشاشة. إنت بتغيّر الحالة بس، وReact بيتولّى الباقي."
        },
        {
         "t": "tbl",
         "head": [
          "الأداة",
          "الاستخدام"
         ],
         "rows": [
          [
           "useState",
           "حالة بسيطة: رقم، اسم، true/false"
          ],
          [
           "useReducer",
           "حالة معقّدة بأنواع تحديث كتير"
          ],
          [
           "Context API + useContext",
           "مشاركة الحالة بين مكوّنات كتير"
          ]
         ]
        },
        {
         "t": "code",
         "x": "function Counter() {\n  const [count, setCount] = useState(0);\n  return (\n    <button onClick={() => setCount(count + 1)}>\n      Clicked {count} times\n    </button>\n  );\n}\n\n// count    = القيمة الحالية\n// setCount = بتغيّر القيمة\n// 0        = القيمة الابتدائية"
        },
        {
         "t": "h2",
         "x": "الجزء ٣: الهوك useReducer"
        },
        {
         "t": "tbl",
         "head": [
          "",
          "useState",
          "useReducer"
         ],
         "rows": [
          [
           "مناسب لـ",
           "حالة بسيطة: رقم، نص، true/false",
           "حالة معقّدة أو كائن حالة كبير"
          ],
          [
           "التحديثات",
           "شوية تحديثات سهلة: setCount(5)",
           "أنواع تحديث كتير: dispatch({ type: 'RESET' })"
          ]
         ]
        },
        {
         "t": "note",
         "k": "ok",
         "x": "شغل بسيط؟ useState. شغل معقّد؟ useReducer."
        },
        {
         "t": "term",
         "en": "useReducer(reducerFunc, initialState)",
         "ar": "بيرجّع قيمتين: [state, dispatch]. الـ state هي القيمة الحالية، والـ dispatch دالة بتبعت actions."
        },
        {
         "t": "fig",
         "svg": "<svg viewBox=\"0 0 420 140\" role=\"img\" aria-label=\"دورة useReducer\">\n<defs><marker id=\"a7\" markerWidth=\"8\" markerHeight=\"8\" refX=\"6\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L8,4 L0,8 z\" fill=\"#2563eb\"/></marker></defs>\n<rect x=\"6\" y=\"44\" width=\"104\" height=\"46\" rx=\"9\" fill=\"#eef2ff\" stroke=\"#c7d2fe\"/><text x=\"58\" y=\"63\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#3730a3\">dispatch</text><text x=\"58\" y=\"78\" text-anchor=\"middle\" font-size=\"8.5\" fill=\"#5b6478\">action</text>\n<rect x=\"158\" y=\"44\" width=\"104\" height=\"46\" rx=\"9\" fill=\"#ecfdf5\" stroke=\"#a7f3d0\"/><text x=\"210\" y=\"63\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#047857\">reducer</text><text x=\"210\" y=\"78\" text-anchor=\"middle\" font-size=\"8.5\" fill=\"#5b6478\">switch(type)</text>\n<rect x=\"310\" y=\"44\" width=\"104\" height=\"46\" rx=\"9\" fill=\"#fff7ed\" stroke=\"#fed7aa\"/><text x=\"362\" y=\"63\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#b45309\">new state</text><text x=\"362\" y=\"78\" text-anchor=\"middle\" font-size=\"8.5\" fill=\"#5b6478\">إعادة عرض</text>\n<line x1=\"112\" y1=\"67\" x2=\"154\" y2=\"67\" stroke=\"#2563eb\" stroke-width=\"1.6\" marker-end=\"url(#a7)\"/>\n<line x1=\"264\" y1=\"67\" x2=\"306\" y2=\"67\" stroke=\"#2563eb\" stroke-width=\"1.6\" marker-end=\"url(#a7)\"/>\n<text x=\"210\" y=\"120\" text-anchor=\"middle\" font-size=\"10\" fill=\"#5b6478\">dispatch بيبعت action ← الـ reducer يقرر ← يرجع الحالة الجديدة</text>\n</svg>",
         "cap": "dispatch بيبعت action ← الـ reducer يقرر ← بيرجّع الحالة الجديدة ← الشاشة تتحدّث"
        },
        {
         "t": "code",
         "x": "function reducerFunc(state, action) {\n  switch (action.type) {\n    case 'INCREMENT': return state + 1;\n    case 'DECREMENT': return state - 1;\n    case 'RESET':     return 0;\n    case 'SET':       return action.val;\n  }\n}\n\n// الـ reducer بياخد الحالة الحالية و action\n// بيبص على action.type\n// بيرجّع الحالة الجديدة\n// كل case = نوع تحديث واحد"
        },
        {
         "t": "h3",
         "x": "الخطوات الثلاثة بالتفصيل"
        },
        {
         "t": "ul",
         "x": [
          "<b>١) كليك:</b> المستخدم بيدوس + ، والزرار بينادي <span class='en'>dispatch({ type: 'INCREMENT' })</span> — الحالة الحالية 0.",
          "<b>٢) الـ reducer يشتغل:</b> React بينادي الـ reducer، الحالة 0 و action.type = 'INCREMENT'، فينفّذ <span class='en'>return state + 1</span>.",
          "<b>٣) حالة جديدة:</b> الـ reducer رجّع 1، React بيحفظها كحالة جديدة، والشاشة بتعرض 1."
         ]
        },
        {
         "t": "note",
         "x": "<b>مثال محلول:</b> الحالة 5 وجالك <span class='en'>dispatch({ type: 'RESET' })</span> — الحالة الجديدة 0، لأن case RESET بترجّع 0 مهما كانت الحالة القديمة."
        },
        {
         "t": "code",
         "x": "const [state, dispatch] = useReducer(reducerFunc, 0);\n\n// dispatch({ type: 'INCREMENT' })  → 1\n// dispatch({ type: 'DECREMENT' })  → 0\n// dispatch({ type: 'RESET' })      → 0"
        },
        {
         "t": "h2",
         "x": "الجزء ٤: الهوك useContext"
        },
        {
         "t": "p",
         "x": "مشكلة الـ prop drilling: مكوّن Button محتاج theme=\"dark\"، لكنه جوّه خمس طبقات. كل الطبقات اللي في النص لازم تمرّر الـ prop، رغم إنها مش محتاجاها — كتابة أطول وكود أصعب في القراءة."
        },
        {
         "t": "term",
         "en": "Context",
         "ar": "بيشارك بيانات «عامة» لشجرة كاملة من المكوّنات: المستخدم الحالي، الثيم (فاتح/غامق)، اللغة. وuseContext هو الهوك اللي بيقرأ البيانات المشتركة دي."
        },
        {
         "t": "tbl",
         "head": [
          "من غير Context",
          "بـ useContext"
         ],
         "rows": [
          [
           "تمرير props عبر طبقات كتير",
           "قراءة البيانات مباشرة"
          ],
          [
           "props أكتر تتكتب",
           "props أقل"
          ],
          [
           "كود أصعب في القراءة",
           "أنضف وأكفأ"
          ]
         ]
        },
        {
         "t": "h3",
         "x": "Context في ٣ خطوات"
        },
        {
         "t": "code",
         "x": "// ١) اعمل الـ context\nconst ThemeContext = createContext(\"light\");\n\n// ٢) لفّ المكوّنات بـ Provider وحدّد القيمة\n<ThemeContext.Provider value=\"dark\">\n  <App />\n</ThemeContext.Provider>\n\n// ٣) استخدمها في أي مكان جوه الشجرة\nconst theme = useContext(ThemeContext);"
        },
        {
         "t": "note",
         "x": "<b>مثال محلول:</b> Button جوّه ٥ مستويات ومحتاج الثيم — الحل: Context + useContext، فالـ Button يقرأ الثيم مباشرة من غير تمرير عبر ٥ مستويات."
        },
        {
         "t": "h2",
         "x": "الجزء ٥: الهوك useEffect"
        },
        {
         "t": "term",
         "en": "useEffect",
         "ar": "بيسمح بعمل آثار جانبية (side effects) في المكوّن الدالة: جلب بيانات من API، تعديل الـ DOM بإيدك، إعداد اشتراكات أو مؤقتات، والتنظيف لما المكوّن يتشال."
        },
        {
         "t": "fig",
         "svg": "<svg viewBox=\"0 0 420 130\" role=\"img\" aria-label=\"مراحل حياة المكوّن\">\n<defs><marker id=\"a8\" markerWidth=\"8\" markerHeight=\"8\" refX=\"6\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L8,4 L0,8 z\" fill=\"#2563eb\"/></marker></defs>\n<rect x=\"8\" y=\"34\" width=\"118\" height=\"52\" rx=\"9\" fill=\"#eef2ff\" stroke=\"#c7d2fe\"/><text x=\"67\" y=\"55\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#3730a3\">Mounting</text><text x=\"67\" y=\"70\" text-anchor=\"middle\" font-size=\"9\" fill=\"#5b6478\">أول ظهور</text>\n<rect x=\"151\" y=\"34\" width=\"118\" height=\"52\" rx=\"9\" fill=\"#ecfdf5\" stroke=\"#a7f3d0\"/><text x=\"210\" y=\"55\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">Updating</text><text x=\"210\" y=\"70\" text-anchor=\"middle\" font-size=\"9\" fill=\"#5b6478\">state/props اتغيّرت</text>\n<rect x=\"294\" y=\"34\" width=\"118\" height=\"52\" rx=\"9\" fill=\"#fff7ed\" stroke=\"#fed7aa\"/><text x=\"353\" y=\"55\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#b45309\">Unmounting</text><text x=\"353\" y=\"70\" text-anchor=\"middle\" font-size=\"9\" fill=\"#5b6478\">اتشال من الشاشة</text>\n<line x1=\"128\" y1=\"60\" x2=\"147\" y2=\"60\" stroke=\"#2563eb\" stroke-width=\"1.6\" marker-end=\"url(#a8)\"/>\n<line x1=\"271\" y1=\"60\" x2=\"290\" y2=\"60\" stroke=\"#2563eb\" stroke-width=\"1.6\" marker-end=\"url(#a8)\"/>\n<text x=\"210\" y=\"112\" text-anchor=\"middle\" font-size=\"10\" fill=\"#5b6478\">useEffect بيشتغل بعد العرض، وcleanup بيتنفّذ قبل الأثر اللي بعده أو عند الإزالة</text>\n</svg>",
         "cap": "مراحل حياة المكوّن الثلاثة: Mounting وUpdating وUnmounting"
        },
        {
         "t": "code",
         "x": "useEffect(() => {\n  // بيشتغل بعد العرض\n  return () => {\n    // cleanup\n  };\n}, [count]);\n\n// من غير مصفوفة: بيشتغل بعد كل عرض\n// [ ]: بيشتغل مرة واحدة بعد أول عرض\n// [count]: بيشتغل لما count تتغيّر\n// الـ return: cleanup — قبل الأثر اللي بعده أو عند إزالة المكوّن"
        },
        {
         "t": "p",
         "x": "الجزء الأخير <span class='en'>[ ]</span> اسمه مصفوفة الاعتماديات (dependency array)."
        },
        {
         "t": "h3",
         "x": "مثال: مؤقت (Timer)"
        },
        {
         "t": "code",
         "x": "useEffect(() => {\n  const id = setInterval(() => {\n    setSeconds(s => s + 1);\n  }, 1000);\n\n  return () => clearInterval(id); // cleanup: وقّف المؤقت\n}, []);",
         "note": "[ ] معناها: اعمل الإعداد مرة واحدة. الـ cleanup بيوقّف المؤقت لما المكوّن يتشال، فمافيش حاجة شغالة من غير داعي."
        },
        {
         "t": "note",
         "k": "warn",
         "x": "<b>مش من استخدامات useEffect:</b> تعديل الـ props مباشرة — الـ props للقراءة فقط، وعمرك ما تعدّلها."
        },
        {
         "t": "h3",
         "x": "أي هوك أستخدم؟"
        },
        {
         "t": "tbl",
         "head": [
          "الحالة",
          "الهوك"
         ],
         "rows": [
          [
           "زرار ON/OFF واحد",
           "useState"
          ],
          [
           "فورم فيه حقول كتير وأكشنات كتير",
           "useReducer"
          ],
          [
           "وضع ليلي للتطبيق كله",
           "useContext"
          ],
          [
           "مؤقت أو جلب بيانات",
           "useEffect"
          ]
         ]
        }
       ],
       "summary": {
        "points": [
         "الهوكس دوال خاصة من React 16.8 بتخلي المكوّن الدالة يستخدم الحالة والآثار الجانبية من غير كلاس.",
         "قاعدة ١: الهوكس في المستوى الأعلى بس — لا if ولا loops ولا دوال متداخلة.",
         "قاعدة ٢: جوه مكوّن React أو هوك مخصص بس — مش في دالة عادية.",
         "الواجهة دالة في الحالة: غيّر الحالة وReact يعيد رسم الشاشة.",
         "useState للحالة البسيطة، useReducer للحالة المعقّدة بأنواع تحديث كتير.",
         "useReducer(reducerFunc, initialState) بيرجّع [state, dispatch]، والـ reducer بيرجّع الحالة الجديدة حسب action.type.",
         "useContext بيقرأ بيانات مشتركة (مستخدم، ثيم، لغة) ويمنع prop drilling — ٣ خطوات: createContext، Provider، useContext.",
         "useEffect للآثار الجانبية؛ مصفوفة الاعتماديات تحدّد إمتى يشتغل، والـ cleanup بيتنفّذ قبل الأثر اللي بعده أو عند الإزالة."
        ],
        "key": [
         "الهوكس: top level only + جوه مكوّن أو هوك مخصص.",
         "const [state, dispatch] = useReducer(reducerFunc, 0)",
         "الـ reducer: switch(action.type) ويرجّع الحالة الجديدة.",
         "useEffect(fn, []) = مرة واحدة؛ useEffect(fn) = بعد كل عرض.",
         "cleanup = return () => { ... }"
        ]
       },
       "quiz": [
        {
         "q": "Which of these is NOT a rule of Hooks?",
         "opts": [
          "Only call Hooks at the top level",
          "Only call Hooks inside React components or custom Hooks",
          "Hooks can be called inside loops",
          "Hooks cannot be called conditionally"
         ],
         "a": 2,
         "why": "الهوكس ممنوعة جوه الـ loops — لازم تتنادى في المستوى الأعلى للمكوّن."
        },
        {
         "q": "You can call Hooks inside loops or nested functions.",
         "opts": [
          "True",
          "False"
         ],
         "a": 1,
         "why": "False — المستوى الأعلى بس، ولا if ولا loops ولا دوال متداخلة."
        },
        {
         "q": "Hooks can be called inside regular JavaScript functions.",
         "opts": [
          "True",
          "False"
         ],
         "a": 1,
         "why": "False — قاعدة ٢: مكوّن React أو هوك مخصص بس."
        },
        {
         "q": "Hooks can only be used in class components.",
         "opts": [
          "True",
          "False"
         ],
         "a": 1,
         "why": "False — العكس: الهوكس اتعملت أصلًا للمكوّنات الدالة."
        },
        {
         "q": "What makes a React app dynamic and interactive?",
         "opts": [
          "Comments",
          "State",
          "The file name",
          "Only CSS"
         ],
         "a": 1,
         "why": "من غير حالة التطبيق يبقى ثابت ومش بيتفاعل مع المستخدم."
        },
        {
         "q": "In React, the UI is a function of the ______.",
         "opts": [
          "props only",
          "server",
          "state",
          "browser"
         ],
         "a": 2,
         "why": "غيّر الحالة وReact بيحدّث الواجهة."
        },
        {
         "q": "Which Hook is best for simple state management?",
         "opts": [
          "useReducer",
          "useState",
          "useEffect",
          "useContext"
         ],
         "a": 1,
         "why": "useState للحالة البسيطة، وuseReducer للمعقّدة."
        },
        {
         "q": "useState is suitable for complex state management.",
         "opts": [
          "True",
          "False"
         ],
         "a": 1,
         "why": "False — useReducer أنسب للحالة المعقّدة."
        },
        {
         "q": "useReducer is better than useState for handling large state objects.",
         "opts": [
          "True",
          "False"
         ],
         "a": 0,
         "why": "True — useReducer مثالي للتحديثات المعقّدة وأكائن الحالة الكبيرة."
        },
        {
         "q": "What does useReducer return?",
         "opts": [
          "Current state and a setter function",
          "Current state and a dispatch function",
          "Only the current state",
          "Only a dispatch function"
         ],
         "a": 1,
         "why": "بيرجّع [state, dispatch]."
        },
        {
         "q": "What does the dispatch function do in useReducer?",
         "opts": [
          "Updates the state directly",
          "Triggers an action for the reducer",
          "Replaces useState",
          "Cleans up effects"
         ],
         "a": 1,
         "why": "dispatch بيبعت action للـ reducer، والـ reducer بيرجّع الحالة الجديدة."
        },
        {
         "q": "What is the correct syntax for useReducer?",
         "opts": [
          "useReducer(reducerFunc, initialState)",
          "useReducer(initialState, reducerFunc)",
          "useReducer(reducerFunc)",
          "useReducer(initialState)"
         ],
         "a": 0,
         "why": "دالة الـ reducer الأول، وبعدها الحالة الابتدائية."
        },
        {
         "q": "Which Hook is ideal for avoiding prop drilling?",
         "opts": [
          "useState",
          "useEffect",
          "useContext",
          "useReducer"
         ],
         "a": 2,
         "why": "useContext بيخلي المكوّنات العميقة تقرأ البيانات المشتركة من غير تمرير props."
        },
        {
         "q": "Context can only be used for managing local component state.",
         "opts": [
          "True",
          "False"
         ],
         "a": 1,
         "why": "False — Context بيشارك بيانات عامة زي المستخدم والثيم واللغة عبر شجرة كاملة."
        },
        {
         "q": "useEffect runs after every render by default.",
         "opts": [
          "True",
          "False"
         ],
         "a": 0,
         "why": "True — من غير مصفوفة اعتماديات بيشتغل بعد كل عرض."
        },
        {
         "q": "What is the main purpose of useEffect?",
         "opts": [
          "To manage state",
          "To perform side effects",
          "To avoid prop drilling",
          "To replace Redux"
         ],
         "a": 1,
         "why": "useEffect للآثار الجانبية زي جلب البيانات والمؤقتات."
        },
        {
         "q": "When does the cleanup function in useEffect run?",
         "opts": [
          "Before the component mounts",
          "Before the next effect or when the component unmounts",
          "Only when the component unmounts",
          "Only when the state changes"
         ],
         "a": 1,
         "why": "بيتنفّذ قبل الأثر اللي بعده، وكمان عند إزالة المكوّن."
        },
        {
         "q": "Which is NOT a valid use case for useEffect?",
         "opts": [
          "Fetching API data",
          "Updating the document title",
          "Directly modifying props",
          "Adding event listeners"
         ],
         "a": 2,
         "why": "الـ props للقراءة فقط، وعمرك ما تعدّلها."
        }
       ],
       "game": {
        "items": [
         [
          "الهوكس ظهرت في React 16.8",
          true
         ],
         [
          "الهوكس بتشتغل جوه المكوّنات الكلاس بس",
          false
         ],
         [
          "الهوكس تتنادى في المستوى الأعلى للمكوّن",
          true
         ],
         [
          "مسموح تنادي هوك جوه if",
          false
         ],
         [
          "useState للحالة البسيطة",
          true
         ],
         [
          "useReducer بيرجّع [state, dispatch]",
          true
         ],
         [
          "dispatch بيعدّل الحالة مباشرة",
          false
         ],
         [
          "الـ reducer بيرجّع الحالة الجديدة حسب action.type",
          true
         ],
         [
          "useContext بيمنع prop drilling",
          true
         ],
         [
          "Context للبيانات العامة زي الثيم والمستخدم",
          true
         ],
         [
          "useEffect بيشتغل بعد العرض",
          true
         ],
         [
          "من غير مصفوفة اعتماديات useEffect بيشتغل مرة واحدة بس",
          false
         ],
         [
          "cleanup بيتنفّذ عند إزالة المكوّن",
          true
         ],
         [
          "تعديل الـ props من useEffect مسموح",
          false
         ]
        ]
       }
      },
      {
       "n": 5,
       "id": "r5",
       "ar": "الدرس 5: التنقل بين الصفحات — React Router",
       "en": "Lesson 5 — Manage App Location with React Router",
       "drive": {
        "label": "دليل الطالب — React.js Student's Guide (الدرس الخامس)",
        "url": "https://drive.google.com/file/d/1EmGCLyf4Ng7zbxLvhxSHb_ivQMJPnQoe/view"
       },
       "explain": [
        {
         "t": "h2",
         "x": "١) مقدمة في التوجيه (Routing)"
        },
        {
         "t": "term",
         "en": "React Router",
         "ar": "مكتبة توجيه قوية لـ React، بتفعّل التنقل من ناحية الكلاينت (client-side navigation) في تطبيقات الصفحة الواحدة (SPA)."
        },
        {
         "t": "term",
         "en": "Single-Page Application (SPA)",
         "ar": "تطبيق ويب بيتحمّل مرة واحدة، وبيحدّث المحتوى ديناميكيًا من غير إعادة تحميل كاملة للصفحة."
        },
        {
         "t": "term",
         "en": "Client-side Routing",
         "ar": "التنقل بيتعمل بـ JavaScript (React Router) بدل ما كل نقلة تروح للسيرفر وتجيب صفحة جديدة."
        },
        {
         "t": "fig",
         "svg": "<svg viewBox=\"0 0 420 175\" role=\"img\" aria-label=\"React Router\">\n<rect x=\"8\" y=\"8\" width=\"404\" height=\"34\" rx=\"8\" fill=\"#2563eb\" opacity=\".1\" stroke=\"#2563eb\"/>\n<text x=\"210\" y=\"30\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#2563eb\">BrowserRouter — بيربط التطبيق بعنوان المتصفح</text>\n<rect x=\"8\" y=\"56\" width=\"180\" height=\"34\" rx=\"8\" fill=\"#eef2ff\" stroke=\"#c7d2fe\"/>\n<text x=\"98\" y=\"78\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#3730a3\">/ → Home</text>\n<rect x=\"8\" y=\"98\" width=\"180\" height=\"34\" rx=\"8\" fill=\"#eef2ff\" stroke=\"#c7d2fe\"/>\n<text x=\"98\" y=\"120\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#3730a3\">/about → About</text>\n<rect x=\"8\" y=\"140\" width=\"180\" height=\"30\" rx=\"8\" fill=\"#fff7ed\" stroke=\"#fed7aa\"/>\n<text x=\"98\" y=\"160\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#b45309\">* → NotFound (404)</text>\n<rect x=\"216\" y=\"56\" width=\"196\" height=\"72\" rx=\"8\" fill=\"#ecfdf5\" stroke=\"#a7f3d0\"/>\n<text x=\"314\" y=\"78\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">/user/:id → User</text>\n<text x=\"314\" y=\"96\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#5b6478\">useParams() بيرجّع { id }</text>\n<text x=\"314\" y=\"114\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#5b6478\">/user/123 ← id = \"123\"</text>\n<rect x=\"216\" y=\"140\" width=\"196\" height=\"30\" rx=\"8\" fill=\"#f6f8fc\" stroke=\"#e2e8f2\"/>\n<text x=\"314\" y=\"160\" text-anchor=\"middle\" font-size=\"10\" fill=\"#5b6478\">&lt;Routes&gt; بيحتوي على &lt;Route&gt; كتير</text>\n</svg>",
         "cap": "خريطة الراوتس: كل مسار مرتبط بمكوّن، والـ BrowserRouter بيربطهم بعنوان المتصفح"
        },
        {
         "t": "h3",
         "x": "التركيب والإعداد"
        },
        {
         "t": "code",
         "x": "npm install react-router-dom"
        },
        {
         "t": "term",
         "en": "<BrowserRouter>",
         "ar": "المكوّن الأعلى اللي بيربط تطبيقك بعنوان المتصفح باستخدام HTML5 History API."
        },
        {
         "t": "code",
         "x": "// main.jsx\nimport { BrowserRouter } from \"react-router-dom\";\nimport ReactDOM from 'react-dom/client';\nimport App from './App';\n\nReactDOM.createRoot(document.getElementById('root')).render(\n  <BrowserRouter>\n    <App />\n  </BrowserRouter>\n);"
        },
        {
         "t": "h2",
         "x": "٢) إنشاء صفحات بسيطة وتعريف المسارات"
        },
        {
         "t": "code",
         "x": "// Home.jsx\nexport default function Home() {\n  return <h1>Home Page</h1>;\n}\n\n// About.jsx\nexport default function About() {\n  return <h1>About Page</h1>;\n}"
        },
        {
         "t": "term",
         "en": "<Routes>",
         "ar": "حاوية (container) بتشيل كذا مكوّن <Route>."
        },
        {
         "t": "term",
         "en": "<Route>",
         "ar": "بعرّف الربط بين مسار URL (path) ومكوّن React (element)."
        },
        {
         "t": "code",
         "x": "// App.jsx\nimport { Routes, Route } from 'react-router-dom';\nimport Home from './Home';\nimport About from './About';\n\nexport default function App() {\n  return (\n    <Routes>\n      <Route path=\"/\" element={<Home />} />\n      <Route path=\"/about\" element={<About />} />\n    </Routes>\n  );\n}"
        },
        {
         "t": "h2",
         "x": "٣) روابط التنقل"
        },
        {
         "t": "term",
         "en": "<Link>",
         "ar": "مكوّن للتنقل بيمنع إعادة تحميل الصفحة الكاملة — زي <a> بس مخصوص للـ SPA."
        },
        {
         "t": "term",
         "en": "<NavLink>",
         "ar": "نوع خاص من <Link> بيضيف ستايل (active class) للرابط النشط حاليًا."
        },
        {
         "t": "code",
         "x": "import { Link, NavLink } from 'react-router-dom';\n\nfunction Navbar() {\n  return (\n    <nav>\n      <NavLink to=\"/\">Home</NavLink> |\n      <NavLink to=\"/about\">About</NavLink>\n    </nav>\n  );\n}\n\n// وحط <Navbar /> جوه App قبل <Routes>\nexport default function App() {\n  return (\n    <>\n      <Navbar />\n      <Routes>\n        <Route path=\"/\" element={<Home />} />\n        <Route path=\"/about\" element={<About />} />\n      </Routes>\n    </>\n  );\n}"
        },
        {
         "t": "h3",
         "x": "التوجيه الديناميكي بـ useParams"
        },
        {
         "t": "term",
         "en": "useParams()",
         "ar": "هوك بيستخرج الباراميترات الديناميكية من العنوان، مثال: /users/:id ← { id: '123' }."
        },
        {
         "t": "code",
         "x": "// App.jsx\n<Route path=\"/user/:id\" element={<User />} />\n\n// User.jsx\nimport { useParams } from \"react-router-dom\";\n\nexport default function User() {\n  const { id } = useParams();\n  return <h2>User ID: {id}</h2>;\n}"
        },
        {
         "t": "h2",
         "x": "٤) التنقل البرمجي بـ useNavigate"
        },
        {
         "t": "term",
         "en": "useNavigate()",
         "ar": "هوك بيتنقل برمجيًا لمسار تاني — مثلًا بعد إتمام تسجيل دخول أو إرسال فورم."
        },
        {
         "t": "code",
         "x": "import { useNavigate } from \"react-router-dom\";\n\nexport default function Login() {\n  const navigate = useNavigate();\n\n  const handleLogin = () => {\n    // mock login\n    navigate(\"/about\");\n  };\n\n  return <button onClick={handleLogin}>Login</button>;\n}"
        },
        {
         "t": "h2",
         "x": "٥) المسارات غير الموجودة (صفحة 404)"
        },
        {
         "t": "code",
         "x": "// NotFound.jsx\nexport default function NotFound() {\n  return <h1>404 - Page Not Found</h1>;\n}\n\n// في App.jsx — آخر راوت جوه <Routes>\n<Route path=\"*\" element={<NotFound />} />"
        },
        {
         "t": "h2",
         "x": "٦) المسارات المتداخلة (Nested Routes)"
        },
        {
         "t": "p",
         "x": "المسارات المتداخلة بتخليك تعرض مكوّنات ابن جوه مسارات الأب، وده مفيد لما صفحات كتير بتشترك في نفس التصميم — زي داشبورد فيه تابات وأقسام."
        },
        {
         "t": "term",
         "en": "Parent Route / Child Route",
         "ar": "مسار الأب بيشيل التصميم أو المحتوى المشترك، ومسار الابن بيتعرض جواه."
        },
        {
         "t": "term",
         "en": "<Outlet />",
         "ar": "مكوّن خاص بيقول لـ React Router يعرض مسار الابن فين بالظبط جوه الأب."
        },
        {
         "t": "code",
         "x": "// Dashboard.jsx — الأب\nimport { NavLink, Outlet } from 'react-router-dom';\n\nexport default function Dashboard() {\n  return (\n    <div>\n      <h1>Dashboard</h1>\n      <nav>\n        <NavLink to=\"profile\">Profile</NavLink> |\n        <NavLink to=\"settings\">Settings</NavLink>\n      </nav>\n      <Outlet />   {/* هنا بيتعرض مسار الابن */}\n    </div>\n  );\n}\n\n// App.jsx\n<Routes>\n  <Route path=\"/dashboard\" element={<Dashboard />}>\n    <Route path=\"profile\" element={<Profile />} />\n    <Route path=\"settings\" element={<Settings />} />\n  </Route>\n</Routes>\n\n// لما تزور /dashboard/profile: Dashboard يظهر، وجواه Profile في مكان <Outlet />"
        },
        {
         "t": "note",
         "k": "ok",
         "x": "<b>خطواتك بعد الوحدة:</b> Redux لإدارة الحالة المركزية في التطبيقات الكبيرة، وNext.js للـ Server-Side Rendering والتوجيه المبني على الملفات."
        }
       ],
       "summary": {
        "points": [
         "React Router مكتبة توجيه للتنقل من ناحية الكلاينت في SPA.",
         "SPA بيتحمّل مرة واحدة وبيحدّث المحتوى من غير إعادة تحميل كاملة.",
         "التركيب: npm install react-router-dom، والـ <BrowserRouter> بيلف التطبيق في main.jsx.",
         "<Routes> حاوية، و<Route path element> بيربط المسار بالمكوّن.",
         "<Link> بيمنع إعادة التحميل، و<NavLink> بيضيف ستايل للرابط النشط.",
         "useParams() بيستخرج الباراميترات: /user/:id ← { id }.",
         "useNavigate() للتنقل البرمجي بعد حدث زي تسجيل الدخول.",
         "صفحة 404: <Route path=\"*\" element={<NotFound />} /> في آخر الـ Routes.",
         "المسارات المتداخلة: مسار أب + أبناء بيتعرضوا في <Outlet />."
        ],
        "key": [
         "npm install react-router-dom",
         "<BrowserRouter> في main.jsx حوالين <App />.",
         "<Route path=\"/about\" element={<About />} />",
         "useParams() للـ :id، وuseNavigate() للتنقل بالكود.",
         "path=\"*\" = صفحة 404."
        ]
       },
       "quiz": [
        {
         "q": "React Router enables server-side navigation in React applications.",
         "opts": [
          "True",
          "False"
         ],
         "a": 1,
         "why": "False — React Router بيعمل تنقل من ناحية الكلاينت (client-side)، مش من السيرفر."
        },
        {
         "q": "A Single-Page Application (SPA) reloads the entire page when navigating.",
         "opts": [
          "True",
          "False"
         ],
         "a": 1,
         "why": "False — SPA بيتحمّل مرة واحدة وبيحدّث المحتوى من غير إعادة تحميل كاملة."
        },
        {
         "q": "<BrowserRouter> syncs the UI with the browser's URL using the HTML5 History API.",
         "opts": [
          "True",
          "False"
         ],
         "a": 0,
         "why": "True — ده بالظبط دور BrowserRouter."
        },
        {
         "q": "<Link> in React Router behaves exactly like an <a> tag in HTML.",
         "opts": [
          "True",
          "False"
         ],
         "a": 1,
         "why": "False — شبهه في الشكل، لكنه بيمنع إعادة تحميل الصفحة الكاملة."
        },
        {
         "q": "<NavLink> automatically adds an active class to the currently active link.",
         "opts": [
          "True",
          "False"
         ],
         "a": 0,
         "why": "True — ده الفرق الأساسي بينه وبين Link."
        },
        {
         "q": "Dynamic routes in React Router use the :param syntax (e.g., /user/:id).",
         "opts": [
          "True",
          "False"
         ],
         "a": 0,
         "why": "True — النقطتين بتعرّفوا باراميتر ديناميكي في المسار."
        },
        {
         "q": "Which hook extracts dynamic parameters from the URL?",
         "opts": [
          "useNavigate",
          "useParams",
          "useContext",
          "useReducer"
         ],
         "a": 1,
         "why": "useParams() بيرجّع object فيه الباراميترات، مثال { id: '123' }."
        },
        {
         "q": "Which component tells React Router where to render child routes?",
         "opts": [
          "<Routes>",
          "<Route>",
          "<Outlet />",
          "<Link>"
         ],
         "a": 2,
         "why": "<Outlet /> هو المكان اللي بيتعرض فيه مسار الابن جوه الأب."
        },
        {
         "q": "How do you handle a non-existent route?",
         "opts": [
          "<Route path=\"*\" element={<NotFound />} />",
          "<Route path=\"404\" element={<NotFound />} />",
          "<Route path=\"/\" element={<NotFound />} />",
          "useParams()"
         ],
         "a": 0,
         "why": "path=\"*\" بتمسك أي مسار مش معرّف، وبتتحط آخر الـ Routes."
        },
        {
         "q": "Which hook navigates programmatically, e.g. after a form submit?",
         "opts": [
          "useParams",
          "useNavigate",
          "useEffect",
          "useState"
         ],
         "a": 1,
         "why": "useNavigate() بيرجّع دالة تنقّل تناديها في الكود."
        },
        {
         "q": "What does npm install react-router-dom do?",
         "opts": [
          "Creates the router",
          "Installs the routing library into the project",
          "Starts the dev server",
          "Deletes routes"
         ],
         "a": 1,
         "why": "بينزّل مكتبة react-router-dom في المشروع."
        }
       ],
       "game": {
        "items": [
         [
          "React Router للتنقل من ناحية الكلاينت",
          true
         ],
         [
          "React Router بيعمل تنقل من السيرفر",
          false
         ],
         [
          "SPA بيتحمّل مرة واحدة",
          true
         ],
         [
          "BrowserRouter بيربط الواجهة بعنوان المتصفح",
          true
         ],
         [
          "Link بيعيد تحميل الصفحة كلها",
          false
         ],
         [
          "NavLink بيضيف ستايل للرابط النشط",
          true
         ],
         [
          "useParams بيستخرج الباراميترات من العنوان",
          true
         ],
         [
          "المسار الديناميكي بيتكتب بـ :param",
          true
         ],
         [
          "useNavigate للتنقل البرمجي",
          true
         ],
         [
          "path=\"*\" بتمسك المسارات غير الموجودة",
          true
         ],
         [
          "Outlet بيحدد مكان عرض مسار الابن",
          true
         ],
         [
          "Routes حاوية بتشيل كذا Route",
          true
         ]
        ]
       }
      }
     ]
    }
   ]
  }
 ]
};
