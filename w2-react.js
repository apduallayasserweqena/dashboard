/* React workshop: live things to poke. Source: LESSONS.prog unit u17, lessons r2 (components/props/styling),
   r4 (hooks) and r5 (React Router). Adds three benches to the prog room from w2-rooms.js. */
(function(){
"use strict";
var W = window.W2, S = window.__w2 && window.__w2.scenes.prog; if(!W || !S) return;
var AR = W.AR;
function esc(s){ return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
var css = document.createElement("style");
css.textContent =
 "#rx{position:fixed;inset:0;z-index:10;display:none;align-items:flex-start;justify-content:center;background:rgba(3,6,12,.72);padding:calc(env(safe-area-inset-top,0px) + 8px) 10px 10px;overflow:auto}" +
 "#rx.on{display:flex}#rx .sb{width:100%;max-width:520px;background:#0f1a2e;border:2px solid #475569;border-radius:20px;padding:12px}" +
 "#rx h3{margin:0 0 4px;font-size:15.5px;line-height:1.5}" +
 "#rx .tk{background:#1b2740;border:1px solid rgba(251,191,36,.45);border-radius:14px;padding:9px 11px;font-size:15px;font-weight:800;line-height:1.6;color:#fde68a;margin:6px 0}" +
 "#rx pre{direction:ltr;text-align:left;background:#0a1220;border:1px solid #243049;border-radius:12px;padding:8px 10px;margin:6px 0;font-size:12.5px;line-height:1.55;color:#bae6fd;overflow:auto;white-space:pre-wrap;font-family:ui-monospace,Menlo,monospace}" +
 "#rx .pv{background:#e9eef5;color:#0f172a;border-radius:12px;padding:10px;margin:6px 0;direction:ltr;text-align:left;min-height:48px}" +
 "#rx .ctl{display:flex;flex-wrap:wrap;gap:7px;margin:6px 0;justify-content:center}" +
 "#rx .ctl button{min-height:46px;padding:0 12px;border-radius:13px;border:1px solid rgba(147,197,253,.4);background:#16243b;color:#dbeafe;font-size:13.5px;font-weight:800;font-family:inherit;direction:ltr}" +
 "#rx .ctl button.on{border-color:#fde68a;background:#2b2410;color:#fde68a}" +
 "#rx .lab{font-size:11.5px;color:#9db0d0;font-weight:800;text-align:center}" +
 "#rx .go{width:100%;min-height:48px;margin-top:8px;border-radius:14px;border:1px solid rgba(251,191,36,.7);background:rgba(40,28,6,.95);color:#fde68a;font-weight:800;font-size:15px;font-family:inherit}" +
 "#rx .fb{margin-top:8px;border-radius:14px;padding:10px 12px;font-size:14.5px;line-height:1.8;background:#16243b}" +
 "#rx .fb.good{border:1px solid #22c55e}#rx .fb.bad{border:1px solid #f59e0b}" +
 "#rx .tm{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}#rx .tm span{background:#1e293b;border-radius:10px;padding:4px 8px;font-size:12.5px}#rx .tm b{color:#7dd3fc;direction:ltr;unicode-bidi:isolate}" +
 "#rx .rf{font-size:11.5px;color:#9db0d0;margin-top:8px;border-top:1px solid #243049;padding-top:7px;line-height:1.7}" +
 "#rx .cl{width:100%;min-height:44px;margin-top:6px;border-radius:14px;border:1px solid rgba(147,197,253,.3);background:#16243b;color:#dbeafe;font-weight:800;font-size:14px;font-family:inherit}";
document.head.appendChild(css);
var panel = document.createElement("div"); panel.id = "rx"; document.body.appendChild(panel);
function btns(act, list, cur){ return '<div class="ctl">' + list.map(function(v){ return '<button data-a="' + act + '" data-v="' + esc(v) + '" class="' + (String(v) === String(cur) ? "on" : "") + '">' + esc(v) + '</button>'; }).join("") + '</div>'; }
function tm(list){ return '<div class="tm">' + list.map(function(x){ return '<span><b>' + x[0] + '</b> · ' + x[1] + '</span>'; }).join("") + '</div>'; }

function station(cfg){
  var st = {}, ti = 0;
  function t(){ return cfg.tasks[ti]; }
  function enter(){ st = {}; if(t().init) t().init(st); }
  function refs(){ var l = W.lesson("prog", "u17", cfg.lesson); return '<div class="rf">📖 ' + (l ? l.ar + " · " + l.en + (l.src ? " · المصدر: " + l.src : "") : cfg.lesson) + '</div>'; }
  function render(keepFb){
    var fb = keepFb ? (document.getElementById("rxfb") || {}).innerHTML || "" : "";
    panel.innerHTML = '<div class="sb"><h3>' + cfg.title + ' · ' + AR(ti + 1) + ' من ' + AR(cfg.tasks.length) + '</h3><div class="tk">' + t().p + '</div>' +
      '<div id="rxui">' + t().ui(st) + '</div><button class="go" data-chk="1">اتأكد</button><div id="rxfb">' + fb + '</div>' + refs() + '<button class="cl">قفل</button></div>';
  }
  function onc(e){
    var b = e.target.closest("button"); if(!b) return;
    if(b.classList.contains("cl")){ panel.classList.remove("on"); panel.innerHTML = ""; return; }
    W.sTap();
    var f = document.getElementById("rxfb");
    if(b.dataset.a){ t().act(st, b.dataset.a, b.dataset.v); document.getElementById("rxui").innerHTML = t().ui(st); f.innerHTML = ""; }
    else if(b.dataset.chk){
      if(t().check(st)){ f.innerHTML = '<div class="fb good">' + t().good + tm(t().terms) + '<button class="go" data-next="1">' + (ti < cfg.tasks.length - 1 ? "المهمة اللي بعدها" : "خلصت، تمام") + '</button></div>'; W.sGood(); }
      else { f.innerHTML = '<div class="fb bad">' + t().hint(st) + '</div>'; W.sBad(); }
    }
    else if(b.dataset.next){
      if(ti < cfg.tasks.length - 1){ ti++; enter(); render(); } else { panel.classList.remove("on"); panel.innerHTML = ""; }
    }
  }
  return function(){ ti = 0; enter(); panel.onclick = onc; panel.classList.add("on"); render(); };
}

/* ===== lesson 2: props and styling ===== */
var openProps = station({title: "⚛ المكوّنات والـ Props", lesson: "r2", tasks: [
 {p: "الأب بيبعت اسم للابن. خلّي الابن يقول Hello, Mona!", init: function(s){ s.name = "Shams"; },
  ui: function(s){ return '<pre>' + esc('<Greeting name="' + s.name + '" />') + '</pre><div class="pv"><b>Hello, ' + esc(s.name) + '!</b></div>' + btns("name", ["Shams", "Ali", "Mona"], s.name); },
  act: function(s, a, v){ s.name = v; }, check: function(s){ return s.name === "Mona"; },
  hint: function(s){ return "لسه الـ prop name = " + s.name + ". غيّره من الأب."; },
  good: "الأب بيغيّر قيمة الـ prop والابن بيرسم بيها. الابن بيقرأها بس ومش بيعدّلها.",
  terms: [["Props", "بيانات بتتبعت من الأب للابن"], ["Functional Component", "دالة بتاخد props وترجّع JSX"]]},
 {p: "نسّق العنوان بالـ inline style: لون أحمر وحجم 24px.", init: function(s){ s.c = "black"; s.z = "16px"; },
  ui: function(s){ return '<pre>' + esc("<h1 style={{ color: '" + s.c + "', fontSize: '" + s.z + "' }}>") + '</pre><div class="pv"><span style="color:' + s.c + ';font-size:' + s.z + ';font-weight:800">My Component</span></div>' + '<div class="lab">color</div>' + btns("c", ["black", "red", "blue"], s.c) + '<div class="lab">fontSize</div>' + btns("z", ["16px", "24px", "32px"], s.z); },
  act: function(s, a, v){ s[a] = v; }, check: function(s){ return s.c === "red" && s.z === "24px"; },
  hint: function(s){ return "الحالي: " + s.c + " و " + s.z + ". المطلوب red و 24px."; },
  good: "الـ inline style في React بياخد object جوه {{ }} وأسماء الخصائص camelCase، يعني fontSize مش font-size.",
  terms: [["Inline style", "ستايل مباشر على العنصر"], ["camelCase", "fontSize بدل font-size"]]},
 {p: "الكود ده من أنهي نوع مكوّن؟", init: function(s){ s.k = ""; },
  ui: function(s){ return '<pre>' + esc("class DemoComponent extends React.Component {\n  render() {\n    return <h1>Welcome Message!</h1>;\n  }\n}") + '</pre>' + btns("k", ["Functional", "Class"], s.k); },
  act: function(s, a, v){ s.k = v; }, check: function(s){ return s.k === "Class"; },
  hint: function(){ return "دور على extends React.Component وميثود render. دي علامة الـ Class Component."; },
  good: "ده Class Component: لازم extends React.Component وميثود render. الـ Functional هو اللي بنستخدمه طول السنة.",
  terms: [["Class Component", "مكوّن كلاس فيه render"], ["Rendering", "تحويل الكود لواجهة على الشاشة"]]}
]});

/* ===== lesson 4: hooks ===== */
var openHooks = station({title: "🪝 الهوكس", lesson: "r4", tasks: [
 {p: "useState: دوس على الزرار لحد ما العدّاد يوصل ٣.", init: function(s){ s.n = 0; },
  ui: function(s){ return '<pre>' + esc("const [count, setCount] = useState(0);") + '</pre><div class="ctl"><button data-a="inc">Clicked ' + s.n + ' times</button></div>'; },
  act: function(s){ s.n++; }, check: function(s){ return s.n === 3; },
  hint: function(s){ return "العدّاد دلوقتي " + s.n + (s.n > 3 ? ". عدّى ٣، افتح الدرس من تاني وجرّب." : ". كمّل."); },
  good: "كل ضغطة بتنده setCount بقيمة جديدة، فـ React بيعيد العرض. الـ state بيخلّي الشاشة حيّة.",
  terms: [["useState", "هوك بيرجّع [القيمة, دالة التحديث]"], ["State", "الحالة اللي لما تتغيّر الشاشة تتحدّث"]]},
 {p: "useReducer: ابعت INCREMENT مرتين لحد ما state يبقى ٢، وبعدين ابعت RESET.", init: function(s){ s.n = 0; s.log = []; s.max = 0; },
  ui: function(s){ return '<pre>' + esc("const [state, dispatch] = useReducer(reducerFunc, 0);\n// state = " + s.n) + '</pre><div class="pv">log: ' + (s.log.join(" → ") || "-") + '</div>' + btns("d", ["INCREMENT", "DECREMENT", "RESET"], ""); },
  act: function(s, a, v){ s.log.push(v); s.n = v === "INCREMENT" ? s.n + 1 : v === "DECREMENT" ? s.n - 1 : 0; if(s.n > s.max) s.max = s.n; },
  check: function(s){ return s.max >= 2 && s.log[s.log.length - 1] === "RESET" && s.n === 0; },
  hint: function(s){ return "state = " + s.n + ". محتاج توصل ٢ بـ INCREMENT وآخر action يبقى RESET."; },
  good: "dispatch بيبعت action للـ reducer، والـ reducer بيحدد الـ state الجديد. RESET رجّعه صفر.",
  terms: [["useReducer", "هوك بيرجّع [state, dispatch]"], ["dispatch", "دالة بتبعت action"]]},
 {p: "useEffect: اضبط الـ dependency array بحيث الـ effect يشتغل لما count تتغيّر بس. جرّب «غيّر count» و«غيّر name».", init: function(s){ s.deps = "none"; s.runs = 1; s.cnt = 0; s.nm = 0; },
  ui: function(s){ return '<pre>' + esc("useEffect(() => {\n  /* side effect */\n}, " + (s.deps === "none" ? "/* no array */" : s.deps === "[]" ? "[]" : "[count]") + ");") + '</pre><div class="pv">effect ran: <b>' + s.runs + '</b> time(s)</div>' + '<div class="lab">dependency array</div>' + btns("deps", ["none", "[]", "[count]"], s.deps) + '<div class="ctl"><button data-a="c">غيّر count</button><button data-a="n">غيّر name</button></div>'; },
  act: function(s, a, v){ if(a === "deps"){ s.deps = v; s.runs = 1; s.cnt = 0; s.nm = 0; } else if(a === "c"){ s.cnt++; if(s.deps === "none" || s.deps === "[count]") s.runs++; } else { s.nm++; if(s.deps === "none") s.runs++; } },
  check: function(s){ return s.deps === "[count]" && s.cnt >= 1 && s.nm >= 1 && s.runs === 1 + s.cnt; },
  hint: function(s){ return s.deps !== "[count]" ? "الـ array دلوقتي: " + s.deps + ". من غير array الـ effect بيشتغل بعد كل عرض، و [] بيشتغل مرة واحدة بس. اختار اللي يتابع count." : "جرّب الزرارين: غيّر count وغيّر name، وشوف مين بيزوّد عدد مرات التشغيل."; },
  good: "مع [count] الـ effect بيشتغل بعد أول عرض وبعدين لما count تتغيّر بس. تغيير name ما بيشغّلوش.",
  terms: [["useEffect", "هوك للآثار الجانبية: API، مؤقتات، DOM"], ["Dependency array", "مصفوفة الاعتماديات [ ]"]]},
 {p: "أنهي كود فيه كسر لقواعد الهوكس؟", init: function(s){ s.k = ""; },
  ui: function(s){ return '<pre>A:\n' + esc("function Comp() {\n  const [name, setName] = useState(\"\");\n}") + '</pre><pre>B:\n' + esc("function Comp({ isOn }) {\n  if (isOn) {\n    const [name, setName] = useState(\"\");\n  }\n}") + '</pre>' + btns("k", ["A", "B"], s.k); },
  act: function(s, a, v){ s.k = v; }, check: function(s){ return s.k === "B"; },
  hint: function(){ return "الهوك لازم يتنده في أول الدالة، مش جوه if أو loop."; },
  good: "B غلط: هوك جوه if. الهوكس لازم تتنفّذ بنفس الترتيب في كل عرض، فبتتنده من أول مستوى في المكوّن.",
  terms: [["Rules of Hooks", "قاعدتين: من أول مستوى، ومن جوه مكوّن React"]]}
]});

/* ===== lesson 5: React Router ===== */
var PAGES = ["/", "/about", "/products"];
var openRouter = station({title: "🧭 React Router", lesson: "r5", tasks: [
 {p: "زوّد العدّاد لـ ٣، وبعدين روح /about بـ Link. العدّاد المفروض يفضل ٣.", init: function(s){ s.pg = "/"; s.c = 0; s.loads = 1; s.nav = ""; },
  ui: function(s){ return appUi(s); }, act: appAct,
  check: function(s){ return s.pg === "/about" && s.nav === "link" && s.c === 3; },
  hint: function(s){ return "الصفحة " + s.pg + "، العدّاد " + s.c + ". زوّده لـ ٣ الأول وبعدين استخدم Link ناحية /about."; },
  good: "ده client-side routing: React Router بيبدّل المحتوى من غير إعادة تحميل الصفحة، فالـ state فضلت زي ما هي.",
  terms: [["Client-side Routing", "التنقل بـ JavaScript من غير ما نروح للسيرفر"], ["Single-Page Application (SPA)", "تطبيق بيتحمّل مرة واحدة"]]},
 {p: "دلوقتي روح /products بـ <a> عادي (مش Link). لاحظ العدّاد.", init: function(s){ s.pg = "/"; s.c = 2; s.loads = 1; s.nav = ""; },
  ui: function(s){ return appUi(s); }, act: appAct,
  check: function(s){ return s.pg === "/products" && s.nav === "a" && s.loads >= 2; },
  hint: function(s){ return "الصفحة " + s.pg + ". جرّب زرار <a> بتاع /products."; },
  good: "الـ <a> العادي بيعمل تحميل كامل للصفحة، فالـ state اتصفّرت وعدّاد التحميلات زاد. عشان كده بنستخدم Link في الـ SPA.",
  terms: [["Full page reload", "تحميل كامل من السيرفر، والـ state بتروح"]]},
 {p: "أنهي مكوّن بيربط تطبيقك بعنوان المتصفح (HTML5 History API)؟", init: function(s){ s.k = ""; },
  ui: function(s){ return '<pre>' + esc("npm install react-router-dom\nimport { ??? } from \"react-router-dom\";") + '</pre>' + btns("k", ["BrowserRouter", "useState", "ReactDOM"], s.k); },
  act: function(s, a, v){ s.k = v; }, check: function(s){ return s.k === "BrowserRouter"; },
  hint: function(){ return "هو المكوّن الأعلى اللي بيلفّ التطبيق في main.jsx."; },
  good: "<BrowserRouter> هو المكوّن الأعلى اللي بيربط التطبيق بعنوان المتصفح.",
  terms: [["<BrowserRouter>", "بيربط التطبيق بعنوان المتصفح"], ["React Router", "مكتبة التوجيه"]]}
]});
function appUi(s){
  return '<div class="pv"><b>URL: ' + s.pg + '</b><br>page loads: <b>' + s.loads + '</b> · counter: <b>' + s.c + '</b></div>' +
    '<div class="ctl"><button data-a="inc">+1 counter</button></div><div class="lab">Link to=...</div>' + btns("link", PAGES, "") + '<div class="lab">&lt;a href=...&gt;</div>' + btns("ahref", PAGES, "");
}
function appAct(s, a, v){
  if(a === "inc") s.c++;
  else if(a === "link"){ s.pg = v; s.nav = "link"; }
  else if(a === "ahref"){ s.pg = v; s.nav = "a"; s.c = 0; s.loads++; }
}

/* ---------- three more benches in the room ---------- */
var extra = [
  {x: 170, y: 560, label: "الدرس ٢ · Props والستايل ⚛", sign: "المكوّنات والـ Props", fn: openProps},
  {x: 930, y: 560, label: "الدرس ٤ · الهوكس 🪝", sign: "الهوكس", fn: openHooks},
  {x: 550, y: 250, label: "الدرس ٥ · React Router 🧭", sign: "التنقل بين الصفحات", fn: openRouter}
];
extra.forEach(function(e){ S.items.push({x: e.x, y: e.y, r: 90, label: e.label, fn: e.fn}); });
var old = S.draw;
S.draw = function(t){
  old(t);
  var c = W.ctx();
  c.textAlign = "center";
  extra.forEach(function(e){
    c.fillStyle = "#334155"; c.fillRect(e.x - 70, e.y - 28, 140, 52);
    c.fillStyle = "#0f172a"; c.fillRect(e.x - 62, e.y - 22, 124, 34);
    c.fillStyle = "rgba(56,189,248," + (0.5 + 0.3 * Math.sin(t * 3 + e.x)) + ")"; c.fillRect(e.x - 54, e.y - 14, 70, 5); c.fillRect(e.x - 54, e.y - 4, 44, 5);
    c.font = "800 13px system-ui,sans-serif"; c.fillStyle = "#1e293b"; c.fillText(e.sign, e.x, e.y + 42);
  });
};
})();
