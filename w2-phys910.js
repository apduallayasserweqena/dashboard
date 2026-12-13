/* Physics summary book (Units 9 & 10 = the school's Units 1 & 2): law sheet, problem map,
   common mistakes and final checklist for each unit, plus the two solved MCQ sheets.
   Text from w2-phys910-data.js, which comes from the Classroom summary "تلخيص شامل".
   Anything I wrote myself (the Arabic wording and the ordering) is labelled من عندي. */
(function(){
"use strict";
var W = window.W2, D = window.W2P910;
if(!W || !D) return;
var S = W.scenes.phys; if(!S) return;
var AR = W.AR;

var css = document.createElement("style");
css.textContent =
  "#p910p{position:fixed;inset:0;z-index:70;display:none;align-items:flex-start;justify-content:center;background:rgba(3,6,12,.78);padding:calc(env(safe-area-inset-top,0px) + 8px) 10px 10px;overflow:auto;-webkit-overflow-scrolling:touch}" +
  "#p910p.on{display:flex}" +
  "#p910p .sb{width:100%;max-width:540px;background:#0f1a2e;border:2px solid #475569;border-radius:20px;padding:12px}" +
  "#p910p h3{margin:0 0 6px;font-size:15.5px;line-height:1.5}" +
  "#p910p .tk{background:#1b2740;border:1px solid rgba(251,191,36,.45);border-radius:14px;padding:9px 11px;font-size:13.5px;font-weight:800;line-height:1.75;color:#fde68a;margin:6px 0}" +
  "#p910p .les{display:block;width:100%;min-height:54px;margin:8px 0;padding:10px 12px;border-radius:14px;border:1px solid rgba(147,197,253,.4);background:#16243b;color:#dbeafe;font-size:15px;font-weight:800;font-family:inherit;text-align:right;line-height:1.6}" +
  "#p910p .les small{display:block;font-size:11.5px;color:#9db0d0;font-weight:700;margin-top:3px}" +
  "#p910p .cd{background:#16243b;border:1px solid rgba(147,197,253,.3);border-radius:14px;padding:10px 12px;margin:8px 0}" +
  "#p910p .cd b{display:block;font-size:14.5px;color:#e8f1ff;line-height:1.6;margin-bottom:4px}" +
  "#p910p .fm{direction:ltr;unicode-bidi:isolate;text-align:center;font-family:ui-monospace,Menlo,monospace;font-size:16px;font-weight:800;color:#7dd3fc;background:#0b1526;border:1px solid rgba(147,197,253,.4);border-radius:11px;padding:8px 6px;margin:5px 0;line-height:1.6}" +
  "#p910p .wh{font-size:13px;line-height:1.8;color:#cbd5e1}" +
  "#p910p .un{display:inline-block;font-size:11.5px;font-weight:800;color:#fbbf24;background:rgba(251,191,36,.12);border:1px solid rgba(251,191,36,.4);border-radius:8px;padding:1px 7px;margin:2px 0}" +
  "#p910p .rf{font-size:11px;color:#9db0d0;margin-top:7px;border-top:1px solid #243049;padding-top:6px;line-height:1.7}" +
  "#p910p .qq{background:#1b2740;border:1px solid rgba(147,197,253,.35);border-radius:14px;padding:10px 12px;font-size:14.5px;font-weight:800;line-height:1.7;color:#e8f1ff;margin:6px 0;direction:ltr;text-align:left;unicode-bidi:isolate}" +
  "#p910p .op{display:block;width:100%;min-height:50px;margin:7px 0;padding:8px 12px;border-radius:14px;border:1px solid rgba(147,197,253,.4);background:#16243b;color:#dbeafe;font-size:14px;font-weight:800;font-family:inherit;direction:ltr;text-align:left;unicode-bidi:isolate}" +
  "#p910p .fb{margin-top:8px;border-radius:14px;padding:10px 12px;font-size:14px;line-height:1.85;background:#16243b}" +
  "#p910p .fb.good{border:1px solid #22c55e}#p910p .fb.bad{border:1px solid #f59e0b}" +
  "#p910p .en{direction:ltr;unicode-bidi:isolate;font-weight:800;color:#7dd3fc;display:block;margin:4px 0}" +
  "#p910p .go{width:100%;min-height:48px;margin-top:8px;border-radius:14px;border:1px solid rgba(251,191,36,.7);background:rgba(40,28,6,.95);color:#fde68a;font-weight:800;font-size:15px;font-family:inherit}" +
  "#p910p .cl{width:100%;min-height:44px;margin-top:6px;border-radius:14px;border:1px solid rgba(147,197,253,.3);background:#16243b;color:#dbeafe;font-weight:800;font-size:14px;font-family:inherit}" +
  "#p910p .ok{background:#0d2b1c;border-color:#22c55e;color:#bbf7d0}" +
  "#p910p .num{display:inline-block;min-width:22px;height:22px;line-height:22px;text-align:center;border-radius:7px;background:rgba(251,191,36,.16);color:#fbbf24;font-size:12px;font-weight:800;margin-left:6px}";
document.head.appendChild(css);
var panel = document.createElement("div"); panel.id = "p910p"; document.body.appendChild(panel);

function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }
function openP(){ panel.classList.add("on"); }
function closeP(){ panel.classList.remove("on"); panel.innerHTML = ""; panel.onclick = null; }
var SRC = "📖 تلخيص شامل — كلاسروم الفيزياء";
var MINE = "✍️ الصياغة بالعربي والترتيب: من عندي، والنص العلمي من الملخص";

function home(u){
  var U = D[u];
  openP();
  panel.innerHTML = '<div class="sb"><h3>📜 ' + esc(U.title) + '</h3>' +
    '<div class="tk">أربع حاجات بالترتيب: القوانين كلها في مكان واحد، خريطة المسائل، الغلطات اللي بتضيّع درجات، وقائمة المراجعة قبل الامتحان.</div>' +
    '<button class="les" data-go="laws">📐 كل القوانين<small>' + AR(U.laws.length) + ' قانون، ومع كل واحد امتى تستخدمه</small></button>' +
    '<button class="les" data-go="map">🗺️ خريطة المسائل<small>' + AR(U.map.length) + ' نوع مسألة: لو السؤال بيقول كذا، اعمل كذا</small></button>' +
    '<button class="les" data-go="traps">⚠️ الغلطات اللي بتضيّع درجات<small>' + AR(U.traps.length) + ' غلطة</small></button>' +
    '<button class="les" data-go="check">✅ قائمة المراجعة قبل الامتحان<small>' + AR(U.check.length) + ' بند، علّم على اللي عارفه</small></button>' +
    '<button class="cl">قفل</button></div>';
  panel.onclick = function(ev){
    var b = ev.target.closest("button"); if(!b) return;
    if(b.classList.contains("cl")){ closeP(); return; }
    W.sTap();
    if(b.dataset.go === "laws") laws(u);
    else if(b.dataset.go === "map") map(u);
    else if(b.dataset.go === "traps") traps(u);
    else if(b.dataset.go === "check") check(u);
  };
}

function laws(u){
  var U = D[u];
  openP();
  var h = '<div class="sb"><h3>📐 كل القوانين — ' + esc(U.title) + '</h3>' +
    '<div class="tk">القانون وجنبه امتى تستخدمه. لو السؤال لفظي، غالبًا بيتحل من السطر الصح في الجدول ده.</div>';
  U.laws.forEach(function(l, i){
    h += '<div class="cd"><b><span class="num">' + AR(i + 1) + '</span>' + esc(l[0]) + '</b>' +
      '<div class="fm">' + esc(l[1]) + '</div>' +
      '<div class="wh">📌 امتى: ' + esc(l[3]) + '</div>' +
      '<span class="un">' + esc(l[2]) + '</span></div>';
  });
  h += '<div class="rf">' + SRC + ' · صفحة القوانين<br>' + MINE + '</div>' +
    '<button class="cl" data-back="1">رجوع</button><button class="cl">قفل</button></div>';
  panel.innerHTML = h;
  panel.onclick = function(ev){
    var b = ev.target.closest("button"); if(!b) return;
    if(b.dataset.back){ W.sTap(); home(u); return; }
    if(b.classList.contains("cl")){ closeP(); return; }
  };
}

function map(u){
  var U = D[u];
  openP();
  var h = '<div class="sb"><h3>🗺️ خريطة المسائل — ' + esc(U.title) + '</h3>' +
    '<div class="tk">اقرا أول سطر في السؤال، وشوف هو من أنهي نوع، وبعدين امشي على الخطوة.</div>';
  U.map.forEach(function(m, i){
    h += '<div class="cd"><b><span class="num">' + AR(i + 1) + '</span>لو السؤال بيقول: ' + esc(m[0]) + '</b>' +
      '<div class="wh">🎯 المطلوب: ' + esc(m[1]) + '</div>' +
      '<div class="wh">🛠️ اعمل: ' + esc(m[2]) + '</div></div>';
  });
  h += '<div class="rf">' + SRC + ' · خريطة المسائل<br>' + MINE + '</div>' +
    '<button class="cl" data-back="1">رجوع</button><button class="cl">قفل</button></div>';
  panel.innerHTML = h;
  panel.onclick = function(ev){
    var b = ev.target.closest("button"); if(!b) return;
    if(b.dataset.back){ W.sTap(); home(u); return; }
    if(b.classList.contains("cl")){ closeP(); return; }
  };
}

function traps(u){
  var U = D[u];
  openP();
  var h = '<div class="sb"><h3>⚠️ الغلطات اللي بتضيّع درجات — ' + esc(U.title) + '</h3>' +
    '<div class="tk">مش القانون اللي بيضيّع الدرجات، الغلطات دي. راجعها قبل أي مسألة.</div>';
  U.traps.forEach(function(t, i){
    h += '<div class="cd"><div class="wh"><span class="num">' + AR(i + 1) + '</span>' + esc(t) + '</div></div>';
  });
  h += '<div class="rf">' + SRC + ' · الغلطات الشائعة<br>' + MINE + '</div>' +
    '<button class="cl" data-back="1">رجوع</button><button class="cl">قفل</button></div>';
  panel.innerHTML = h;
  panel.onclick = function(ev){
    var b = ev.target.closest("button"); if(!b) return;
    if(b.dataset.back){ W.sTap(); home(u); return; }
    if(b.classList.contains("cl")){ closeP(); return; }
  };
}

function check(u){
  var U = D[u];
  openP();
  function render(){
    var h = '<div class="sb"><h3>✅ قائمة المراجعة قبل الامتحان — ' + esc(U.title) + '</h3>' +
      '<div class="tk">دوس على البند اللي عارفه. مفيش درجات هنا، دي قايمة تشوف بيها نفسك.</div>';
    U.check.forEach(function(c, i){
      var on = panel._t && panel._t[i];
      h += '<button class="les' + (on ? ' ok' : '') + '" data-i="' + i + '">' + esc(c) + '<small>' + (on ? "✓ عارفها" : "لسه محتاج مراجعة") + '</small></button>';
    });
    h += '<div class="rf">' + SRC + ' · قائمة المراجعة<br>' + MINE + '</div>' +
      '<button class="cl" data-back="1">رجوع</button><button class="cl">قفل</button></div>';
    panel.innerHTML = h;
  }
  panel._t = panel._t || {};
  render();
  panel.onclick = function(ev){
    var b = ev.target.closest("button"); if(!b) return;
    if(b.dataset.back){ W.sTap(); home(u); return; }
    if(b.classList.contains("cl")){ closeP(); return; }
    if(b.dataset.i !== undefined){ panel._t[+b.dataset.i] = !panel._t[+b.dataset.i]; W.sTap(); render(); }
  };
}

/* ---------- the two solved MCQ sheets ---------- */
function shuffle(a){ a = a.slice(); for(var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function mcq(id){
  var sh = D.mcq.filter(function(m){ return m.id === id; })[0];
  if(!sh) return;
  var items = shuffle(sh.items), i = 0;
  openP();
  function render(){
    var it = items[i], opts = shuffle(it.opts);
    panel.innerHTML = '<div class="sb"><h3>' + esc(sh.title) + ' · ' + AR(i + 1) + ' من ' + AR(items.length) + '</h3>' +
      '<div class="qq">' + esc(it.q) + '</div>' +
      opts.map(function(o, k){ return '<button class="op" data-k="' + k + '">' + esc(o) + '</button>'; }).join("") +
      '<div id="p910fb"></div>' +
      '<div class="rf">' + SRC + ' · ' + esc(sh.sub) + '<br>' + MINE + '</div>' +
      '<button class="cl" data-menu="1">رجوع للقايمة</button><button class="cl">قفل</button></div>';
    panel._m = {it: it, opts: opts};
  }
  panel.onclick = function(ev){
    var b = ev.target.closest("button"); if(!b) return;
    if(b.dataset.menu){ W.sTap(); closeP(); return; }
    if(b.classList.contains("cl")){ closeP(); return; }
    W.sTap();
    if(b.dataset.k !== undefined){
      var m = panel._m, right = m.it.opts[m.it.a], fb = document.getElementById("p910fb");
      if(m.opts[+b.dataset.k] === right){
        fb.innerHTML = '<div class="fb good">صح: <span class="en">' + esc(right) + '</span>' +
          '<div class="en">' + esc(m.it.why) + '</div>' +
          (m.it.whyAr ? '<div>' + esc(m.it.whyAr) + '</div>' : '') +
          '<button class="go" data-next="1">' + (i < items.length - 1 ? "اللي بعده" : "خلصت الشيت") + '</button></div>';
        W.sGood();
      } else {
        fb.innerHTML = '<div class="fb bad">لأ. الإجابة الصح: <span class="en">' + esc(right) + '</span>' +
          '<div class="en">' + esc(m.it.why) + '</div>' +
          (m.it.whyAr ? '<div>' + esc(m.it.whyAr) + '</div>' : '') +
          '<div>اقراها وجرّب تاني.</div></div>';
        W.sBad();
      }
    } else if(b.dataset.next){
      if(i < items.length - 1){ i++; render(); } else { closeP(); }
    }
  };
  render();
}

S.items.push({x: 430, y: 690, r: 78, label: "ملخص الوحدة ٩ 📜", fn: function(){ home("u9"); }});
S.items.push({x: 700, y: 690, r: 78, label: "ملخص الوحدة ١٠ 📜", fn: function(){ home("u10"); }});
S.items.push({x: 970, y: 690, r: 78, label: "شيت اختيار ١ ✍️", fn: function(){ mcq("m1"); }});
S.items.push({x: 430, y: 900, r: 78, label: "شيت اختيار ٢ ✍️", fn: function(){ mcq("m2"); }});
})();
