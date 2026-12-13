/* Physics Unit 1 (exam scope): the formulas sheet, lesson 4 scientific terms,
   and the school's formative exam model with its official answer key.
   Data: w2-phys1-data.js. Anything marked "من عندي" is written for him, not from the sheet. */
(function(){
"use strict";
var W = window.W2, D = window.W2PHYS1;
if(!W || !D) return;
var S = W.scenes.phys; if(!S) return;
var AR = W.AR;

var css = document.createElement("style");
css.textContent =
  "#p1p{position:fixed;inset:0;z-index:70;display:none;align-items:flex-start;justify-content:center;background:rgba(3,6,12,.75);padding:calc(env(safe-area-inset-top,0px) + 8px) 10px 10px;overflow:auto}" +
  "#p1p.on{display:flex}" +
  "#p1p .sb{width:100%;max-width:540px;background:#0f1a2e;border:2px solid #475569;border-radius:20px;padding:12px}" +
  "#p1p h3{margin:0 0 4px;font-size:15.5px;line-height:1.5}" +
  "#p1p .tk{background:#1b2740;border:1px solid rgba(251,191,36,.45);border-radius:14px;padding:9px 11px;font-size:14px;font-weight:800;line-height:1.7;color:#fde68a;margin:6px 0}" +
  "#p1p .fml{direction:ltr;unicode-bidi:isolate;text-align:center;background:#0b1526;border:1px solid rgba(147,197,253,.5);border-radius:14px;padding:14px 10px;font-size:20px;font-weight:800;color:#e8f1ff;margin:8px 0;font-family:ui-monospace,Menlo,monospace;line-height:1.6}" +
  "#p1p .sym{background:#16243b;border-radius:14px;padding:10px 12px;font-size:13.5px;line-height:1.9;color:#cbd5e1;margin:6px 0}" +
  "#p1p .mine{font-size:11px;color:#fbbf24;font-weight:800;margin:2px 0 0}" +
  "#p1p .qq{background:#1b2740;border:1px solid rgba(147,197,253,.35);border-radius:14px;padding:10px 12px;font-size:15px;font-weight:800;line-height:1.7;color:#e8f1ff;margin:6px 0;direction:ltr;text-align:left;unicode-bidi:isolate}" +
  "#p1p .qq.ar{direction:rtl;text-align:right}" +
  "#p1p .op{display:block;width:100%;min-height:50px;margin:7px 0;padding:8px 12px;border-radius:14px;border:1px solid rgba(147,197,253,.4);background:#16243b;color:#dbeafe;font-size:14.5px;font-weight:800;font-family:inherit;direction:ltr;text-align:left;unicode-bidi:isolate}" +
  "#p1p .op.ar{direction:rtl;text-align:right}" +
  "#p1p .les{display:block;width:100%;min-height:52px;margin:8px 0;padding:10px 12px;border-radius:14px;border:1px solid rgba(147,197,253,.4);background:#16243b;color:#dbeafe;font-size:14.5px;font-weight:800;font-family:inherit;text-align:right;line-height:1.6}" +
  "#p1p .les small{display:block;font-size:11.5px;color:#9db0d0;font-weight:700;margin-top:3px}" +
  "#p1p .fb{margin-top:8px;border-radius:14px;padding:10px 12px;font-size:14.5px;line-height:1.85;background:#16243b}" +
  "#p1p .fb.good{border:1px solid #22c55e}#p1p .fb.bad{border:1px solid #f59e0b}" +
  "#p1p .en{direction:ltr;unicode-bidi:isolate;font-weight:800;color:#7dd3fc}" +
  "#p1p .rf{font-size:11.5px;color:#9db0d0;margin-top:8px;border-top:1px solid #243049;padding-top:7px;line-height:1.7}" +
  "#p1p .go{width:100%;min-height:48px;margin-top:8px;border-radius:14px;border:1px solid rgba(251,191,36,.7);background:rgba(40,28,6,.95);color:#fde68a;font-weight:800;font-size:15px;font-family:inherit}" +
  "#p1p .cl{width:100%;min-height:44px;margin-top:6px;border-radius:14px;border:1px solid rgba(147,197,253,.3);background:#16243b;color:#dbeafe;font-weight:800;font-size:14px;font-family:inherit}" +
  "#p1p .row{display:flex;gap:8px;margin:6px 0}#p1p .row>*{flex:1;min-height:46px;border-radius:13px;border:1px solid rgba(147,197,253,.4);background:#16243b;color:#dbeafe;font-weight:800;font-size:14px;font-family:inherit}" +
  "#p1p table{width:100%;border-collapse:collapse;margin:8px 0;font-size:13px}#p1p td,#p1p th{border:1px solid #2b3a56;padding:6px;line-height:1.6;text-align:right}#p1p th{background:#16243b;color:#fbbf24}";
document.head.appendChild(css);
/* a crowded strip (ten benches in the lab) shrinks its chips so it stays two rows on a phone */
var tightCss = document.createElement("style");
tightCss.textContent = "#w2nav.tight{gap:4px;padding:4px 4px 4px 44px}#w2nav.tight button{font-size:11px;padding:0 8px;min-height:32px;border-radius:9px}@media (max-width:379px){#w2nav.tight button{font-size:10.5px;padding:0 7px}}";
document.head.appendChild(tightCss);
/* the physics lab now holds six benches: on a phone the chip strip wraps into two rows
   and the action pill is lifted above it, so none of the benches hides off the strip */
function navFix(){
  var n = document.getElementById("w2nav"); if(!n) return;
  var a = document.getElementById("acts"), d = document.getElementById("dlg");
  if(n.style.display === "none" || innerWidth >= 620){
    n.style.flexWrap = ""; n.style.justifyContent = "";
    if(a) a.style.bottom = ""; if(d) d.style.bottom = "";
    return;
  }
  n.style.flexWrap = "wrap"; n.style.justifyContent = "center";
  try{ n.classList.toggle("tight", n.children.length > 8); }catch(e){}
  var b = "calc(env(safe-area-inset-bottom,0px) + " + (n.offsetHeight + 12) + "px)";
  if(a) a.style.bottom = b; if(d) d.style.bottom = b;
}
setTimeout(function(){
  var n = document.getElementById("w2nav"); if(!n) return;
  try{ new MutationObserver(function(){ setTimeout(navFix, 30); })
    .observe(n, {childList:true, attributes:true, attributeFilter:["style"]}); }catch(e){}
  navFix();
}, 400);
var panel = document.createElement("div"); panel.id = "p1p"; document.body.appendChild(panel);

function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }
function isEn(s){ return /[A-Za-z]{2}/.test(s); }
function shuffle(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
function openP(){ panel.classList.add("on"); }
function closeP(){ panel.classList.remove("on"); panel.innerHTML=""; panel.onclick=null; }
var SRC_F = "📖 القوانين: " + D.formulas.src + " · شرح الرموز من عندي";
var SRC_T = "📖 المصطلحات: " + D.terms.src;
var SRC_E = "📖 " + D.exam.src;

/* ---------- home ---------- */
function home(){
  openP();
  panel.innerHTML = '<div class="sb"><h3>⚡ الوحدة الأولى — المجال المغناطيسي والحث</h3>' +
    '<div class="tk">تلات حاجات: قوانين الوحدة، مصطلحات الدرس الرابع، ونموذج الامتحان التكويني بأجوبته الرسمية. مفيش درجات، وكل حاجة مكتوب عليها مصدرها.</div>' +
    '<button class="les" data-go="f">📐 قوانين الوحدة ١<small>' + D.formulas.blocks.length + ' قوانين</small></button>' +
    '<button class="les" data-go="t">📘 مصطلحات الدرس الرابع<small>' + D.terms.items.length + ' مصطلحات</small></button>' +
    '<button class="les" data-go="e">📝 نموذج الامتحان التكويني<small>الامتحان وأجوبته الرسمية</small></button>' +
    '<button class="cl">قفل</button></div>';
  panel.onclick = function(ev){
    var b = ev.target.closest("button"); if(!b) return;
    if(b.classList.contains("cl")){ closeP(); return; }
    W.sTap();
    if(b.dataset.go === "f") formulas(0);
    if(b.dataset.go === "t") terms(0);
    if(b.dataset.go === "e") examHome();
  };
}

/* ---------- formulas ---------- */
function formulas(i){
  var B = D.formulas.blocks, b = B[i];
  openP();
  panel.innerHTML = '<div class="sb"><h3>📐 ' + esc(b.h) + ' · ' + AR(i+1) + ' من ' + AR(B.length) + '</h3>' +
    '<div class="fml">' + esc(b.f) + '</div>' +
    (b.sym ? '<div class="sym">' + esc(b.sym) + '</div><div class="mine">الرموز دي شرح من عندي — الشيت بيطبع القانون بس ومش بيحدد معنى الرموز</div>' : '') +
    (b.trap ? '<div class="tk">' + esc(b.trap) + '</div>' : '') +
    '<div class="rf">' + esc(SRC_F) + '</div>' +
    '<div class="row"><button data-p="' + (i-1) + '">اللي قبله</button><button data-p="' + (i+1) + '">اللي بعده</button></div>' +
    '<button class="cl" data-home="1">رجوع</button></div>';
  panel.onclick = function(ev){
    var t = ev.target.closest("button"); if(!t) return;
    W.sTap();
    if(t.dataset.home){ home(); return; }
    if(t.classList.contains("cl")){ closeP(); return; }
    if(t.dataset.p !== undefined){
      var k = +t.dataset.p;
      if(k >= 0 && k < B.length) formulas(k);
    }
  };
}

/* ---------- terms: definition -> pick the term ---------- */
function terms(i){
  var T = D.terms.items, it = T[i];
  var others = shuffle(T.filter(function(x){ return x.t !== it.t; })).slice(0,3).map(function(x){ return x.t; });
  var opts = shuffle([it.t].concat(others));
  openP();
  panel.innerHTML = '<div class="sb"><h3>📘 مصطلحات الدرس الرابع · ' + AR(i+1) + ' من ' + AR(T.length) + '</h3>' +
    '<div class="qq">' + esc(it.d) + '</div>' +
    opts.map(function(o,k){ return '<button class="op" data-k="' + k + '">' + esc(o) + '</button>'; }).join("") +
    '<div id="p1fb"></div><div class="rf">' + esc(SRC_T) + '</div>' +
    '<button class="cl">قفل</button><button class="cl" data-home="1">رجوع</button></div>';
  panel._m = {it: it, opts: opts};
  panel.onclick = function(ev){
    var b = ev.target.closest("button"); if(!b) return;
    if(b.dataset.home){ W.sTap(); home(); return; }
    if(b.classList.contains("cl")){ closeP(); return; }
    W.sTap();
    if(b.dataset.k !== undefined){
      var m = panel._m, right = m.it.t, fb = document.getElementById("p1fb");
      if(m.opts[+b.dataset.k] === right){
        fb.innerHTML = '<div class="fb good">صح: <span class="en">' + esc(right) + '</span>' +
          '<button class="go" data-next="1">' + (i < T.length-1 ? "اللي بعده" : "خلصت، تمام") + '</button></div>';
        W.sGood();
      } else {
        fb.innerHTML = '<div class="fb bad">لأ. الصح: <span class="en">' + esc(right) + '</span><div>' + esc(m.it.d) + '</div><div>جرّب تاني.</div></div>';
        W.sBad();
      }
    } else if(b.dataset.next){
      if(i < T.length-1) terms(i+1); else closeP();
    }
  };
}

/* ---------- exam model ---------- */
function examHome(){
  openP();
  var g = D.exam;
  panel.innerHTML = '<div class="sb"><h3>📝 نموذج الامتحان التكويني — الوحدة ١</h3>' +
    '<div class="tk">الامتحان اللي المدرسة نزلته، وأجوبته من نموذج الإجابة الرسمي. المجموعات اللي فيها اختيار من متعدد هتلعبها بالاختيار، واللي فيها كتابة هتتشال بإجابة النموذج.</div>' +
    '<button class="les" data-g="1">Group 1 — اختيار من متعدد<small>' + g.g1.length + ' أسئلة · من نموذج الإجابة</small></button>' +
    '<button class="les" data-g="2">Group 2 — اذكر المصطلح العلمي<small>' + g.g2.length + ' بنود</small></button>' +
    '<button class="les" data-g="3a">Group 3A — اذكر عامل واحد<small>' + g.g3a.length + ' بنود</small></button>' +
    '<button class="les" data-g="3b">Group 3B — صحّح الكلمة<small>' + g.g3b.length + ' بنود</small></button>' +
    '<button class="les" data-g="4">Group 4 — مسائل محلولة<small>' + g.g4.length + ' مسائل بحل النموذج</small></button>' +
    '<button class="les" data-g="5">Group 5 — قارن بين<small>' + g.g5.length + ' مقارنات</small></button>' +
    '<button class="cl">قفل</button></div>';
  panel.onclick = function(ev){
    var b = ev.target.closest("button"); if(!b) return;
    if(b.classList.contains("cl")){ closeP(); return; }
    W.sTap();
    var k = b.dataset.g;
    if(k === "1") mcq(0);
    if(k === "2") reveal(D.exam.g2, 0, "Group 2 — اذكر المصطلح العلمي");
    if(k === "3a") reveal(D.exam.g3a, 0, "Group 3A — اذكر عامل واحد");
    if(k === "3b") mcq3b(0);
    if(k === "4") reveal(D.exam.g4, 0, "Group 4 — مسائل محلولة");
    if(k === "5") compare();
  };
}

function mcq(i){
  var A = D.exam.g1, it = A[i];
  var opts = shuffle(it.opts.map(function(o,k){ return {t:o, right:k === it.a}; }));
  openP();
  panel.innerHTML = '<div class="sb"><h3>Group 1 · ' + AR(it.n) + ' من ' + AR(A.length) + '</h3>' +
    '<div class="qq">' + esc(it.q) + '</div>' +
    opts.map(function(o,k){ return '<button class="op" data-k="' + k + '">' + esc(o.t) + '</button>'; }).join("") +
    '<div id="p1fb"></div><div class="rf">' + esc(SRC_E) + '</div>' +
    '<button class="cl">قفل</button><button class="cl" data-home="1">رجوع للمجموعات</button></div>';
  panel._m = {opts: opts};
  panel.onclick = function(ev){
    var b = ev.target.closest("button"); if(!b) return;
    if(b.dataset.home){ W.sTap(); examHome(); return; }
    if(b.classList.contains("cl")){ closeP(); return; }
    W.sTap();
    if(b.dataset.k !== undefined){
      var m = panel._m, fb = document.getElementById("p1fb"), chosen = m.opts[+b.dataset.k];
      if(chosen.right){
        fb.innerHTML = '<div class="fb good">صح: <span class="en">' + esc(chosen.t) + '</span><div>الإجابة (' + esc(it.key) + ') من نموذج الإجابة.</div>' +
          '<button class="go" data-next="1">' + (i < A.length-1 ? "السؤال اللي بعده" : "خلصت المجموعة") + '</button></div>';
        W.sGood();
      } else {
        fb.innerHTML = '<div class="fb bad">لأ. الصح: <span class="en">' + esc(it.opts[it.a]) + '</span><div>الإجابة (' + esc(it.key) + ') من نموذج الإجابة.</div><div>جرّب تاني.</div></div>';
        W.sBad();
      }
    } else if(b.dataset.next){
      if(i < A.length-1) mcq(i+1); else examHome();
    }
  };
}

function mcq3b(i){
  var A = D.exam.g3b, it = A[i];
  var opts = shuffle(it.opts.map(function(o,k){ return {t:o, right:k === it.a}; }));
  openP();
  panel.innerHTML = '<div class="sb"><h3>Group 3B · ' + AR(it.n) + ' من ' + AR(A.length) + '</h3>' +
    '<div class="qq">' + esc(it.q) + '</div>' +
    opts.map(function(o,k){ return '<button class="op" data-k="' + k + '">' + esc(o.t) + '</button>'; }).join("") +
    '<div id="p1fb"></div><div class="rf">' + esc(SRC_E) + '</div>' +
    '<button class="cl">قفل</button><button class="cl" data-home="1">رجوع للمجموعات</button></div>';
  panel._m = {opts: opts};
  panel.onclick = function(ev){
    var b = ev.target.closest("button"); if(!b) return;
    if(b.dataset.home){ W.sTap(); examHome(); return; }
    if(b.classList.contains("cl")){ closeP(); return; }
    W.sTap();
    if(b.dataset.k !== undefined){
      var m = panel._m, fb = document.getElementById("p1fb"), chosen = m.opts[+b.dataset.k];
      if(chosen.right){
        fb.innerHTML = '<div class="fb good">صح: <span class="en">' + esc(chosen.t) + '</span><div>من نموذج الإجابة.</div>' +
          '<button class="go" data-next="1">' + (i < A.length-1 ? "اللي بعده" : "خلصت المجموعة") + '</button></div>';
        W.sGood();
      } else {
        fb.innerHTML = '<div class="fb bad">لأ. الصح: <span class="en">' + esc(it.opts[it.a]) + '</span><div>من نموذج الإجابة.</div><div>جرّب تاني.</div></div>';
        W.sBad();
      }
    } else if(b.dataset.next){
      if(i < A.length-1) mcq3b(i+1); else examHome();
    }
  };
}

function reveal(A, i, title){
  var it = A[i];
  var ans = Array.isArray(it.a) ? it.a.map(function(x){ return "• " + x; }).join("<br>") : esc(it.a);
  openP();
  panel.innerHTML = '<div class="sb"><h3>' + esc(title) + ' · ' + AR(i+1) + ' من ' + AR(A.length) + '</h3>' +
    '<div class="qq' + (isEn(it.q) ? "" : " ar") + '">' + esc(it.q) + '</div>' +
    '<div id="p1ans"></div>' +
    '<div class="rf">' + esc(SRC_E) + '</div>' +
    '<button class="cl">قفل</button><button class="cl" data-home="1">رجوع للمجموعات</button></div>';
  panel.onclick = function(ev){
    var b = ev.target.closest("button"); if(!b) return;
    if(b.dataset.home){ W.sTap(); examHome(); return; }
    if(b.classList.contains("cl")){ closeP(); return; }
    W.sTap();
    if(b.dataset.show){
      document.getElementById("p1ans").innerHTML = '<div class="fb good"><div style="font-size:12px;color:#9db0d0;margin-bottom:4px">إجابة نموذج الإجابة:</div>' +
        '<div class="en" style="direction:' + (Array.isArray(it.a) ? "rtl" : "ltr") + '">' + ans + '</div>' +
        '<button class="go" data-next="1">' + (i < A.length-1 ? "اللي بعده" : "خلصت المجموعة") + '</button></div>';
      return;
    }
    if(b.dataset.next){
      if(i < A.length-1) reveal(A, i+1, title); else examHome();
    }
  };
  var host = panel.querySelector("#p1ans");
  host.innerHTML = '<button class="go" data-show="1">شوف إجابة النموذج</button>';
}

function compare(){
  openP();
  var rows = D.exam.g5.map(function(r){
    return '<tr><th>' + esc(r.p) + '</th></tr><tr><td>' + esc(r.one) + '</td></tr><tr><td>' + esc(r.two) + '</td></tr>';
  }).join("");
  panel.innerHTML = '<div class="sb"><h3>Group 5 — قارن بين</h3>' +
    '<table>' + rows + '</table>' +
    '<div class="rf">' + esc(SRC_E) + '</div>' +
    '<button class="cl">قفل</button><button class="cl" data-home="1">رجوع للمجموعات</button></div>';
  panel.onclick = function(ev){
    var b = ev.target.closest("button"); if(!b) return;
    if(b.dataset.home){ W.sTap(); examHome(); return; }
    if(b.classList.contains("cl")){ closeP(); return; }
  };
}

S.items.push({x: 270, y: 560, r: 78, label: "قوانين الوحدة ١ 📐", fn: function(){ formulas(0); }});
S.items.push({x: 550, y: 560, r: 78, label: "مصطلحات الدرس الرابع 📘", fn: function(){ terms(0); }});
S.items.push({x: 830, y: 560, r: 78, label: "نموذج امتحان الوحدة ١ 📝", fn: examHome});
})();
