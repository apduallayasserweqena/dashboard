/* Social studies: the topics in the exam scope, on a bench in the map house.
   A picker bench lists the seven topics and runs each lesson's own questions;
   a second bench walks his true/false sentences. Every card carries the lesson
   title and its source, a wrong answer explains and lets him retry.
   Items come from w2-social-data.js. */
(function(){
"use strict";
var W = window.W2, D = window.W2SOCIAL;
if(!W || !D) return;
var S = W.scenes.map; if(!S) return;
var AR = W.AR;

var css = document.createElement("style");
css.textContent =
  "#scp{position:fixed;inset:0;z-index:70;display:none;align-items:flex-start;justify-content:center;background:rgba(3,6,12,.72);padding:calc(env(safe-area-inset-top,0px) + 8px) 10px 10px;overflow:auto}" +
  "#scp.on{display:flex}" +
  "#scp .sb{width:100%;max-width:520px;background:#0f1a2e;border:2px solid #475569;border-radius:20px;padding:12px}" +
  "#scp h3{margin:0 0 4px;font-size:15.5px;line-height:1.5}" +
  "#scp .tk{background:#1b2740;border:1px solid rgba(251,191,36,.45);border-radius:14px;padding:9px 11px;font-size:14px;font-weight:800;line-height:1.7;color:#fde68a;margin:6px 0}" +
  "#scp .qq{background:#1b2740;border:1px solid rgba(147,197,253,.35);border-radius:14px;padding:10px 12px;font-size:15px;font-weight:800;line-height:1.7;color:#e8f1ff;margin:6px 0;direction:ltr;text-align:left;unicode-bidi:isolate}" +
  "#scp .qq.ar{direction:rtl;text-align:right}" +
  "#scp .op{display:block;width:100%;min-height:50px;margin:7px 0;padding:8px 12px;border-radius:14px;border:1px solid rgba(147,197,253,.4);background:#16243b;color:#dbeafe;font-size:14.5px;font-weight:800;font-family:inherit;direction:ltr;text-align:left;unicode-bidi:isolate}" +
  "#scp .op.ar{direction:rtl;text-align:right}" +
  "#scp .les{display:block;width:100%;min-height:56px;margin:8px 0;padding:10px 12px;border-radius:14px;border:1px solid rgba(147,197,253,.4);background:#16243b;color:#dbeafe;font-size:14.5px;font-weight:800;font-family:inherit;text-align:right;line-height:1.6}" +
  "#scp .les small{display:block;font-size:11.5px;color:#9db0d0;font-weight:700;margin-top:3px}" +
  "#scp .uh{font-size:13px;font-weight:800;color:#fbbf24;margin:10px 2px 2px}" +
  "#scp .fb{margin-top:8px;border-radius:14px;padding:10px 12px;font-size:14.5px;line-height:1.85;background:#16243b}" +
  "#scp .fb.good{border:1px solid #22c55e}#scp .fb.bad{border:1px solid #f59e0b}" +
  "#scp .en{direction:ltr;unicode-bidi:isolate;font-weight:800;color:#7dd3fc}" +
  "#scp .rf{font-size:11.5px;color:#9db0d0;margin-top:8px;border-top:1px solid #243049;padding-top:7px;line-height:1.7}" +
  "#scp .go{width:100%;min-height:48px;margin-top:8px;border-radius:14px;border:1px solid rgba(251,191,36,.7);background:rgba(40,28,6,.95);color:#fde68a;font-weight:800;font-size:15px;font-family:inherit}" +
  "#scp .cl{width:100%;min-height:44px;margin-top:6px;border-radius:14px;border:1px solid rgba(147,197,253,.3);background:#16243b;color:#dbeafe;font-weight:800;font-size:14px;font-family:inherit}";
document.head.appendChild(css);
var panel = document.createElement("div"); panel.id = "scp"; document.body.appendChild(panel);

function esc(s){ return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
function isEn(s){ return /[A-Za-z]{2}/.test(s); }
function shuffle(a){ a = a.slice(); for(var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

function openP(){ panel.classList.add("on"); }
function closeP(){ panel.classList.remove("on"); panel.innerHTML = ""; panel.onclick = null; }

function picker(){
  openP();
  var h = '<div class="sb"><h3>📝 أسئلة الدراسات الاجتماعية</h3>' +
    '<div class="tk">المواضيع اللي في نطاق الامتحان: الجبس والملح، الطاقة، البترول، الغاز، الفحم، والنقل. اختار موضوع، وكل كارت مكتوب عليه اسم الدرس ومصدره. لو غلطت هيشرحلك وترجع تجرّب تاني.</div>';
  D.units.forEach(function(u, ui){
    h += '<div class="uh">' + esc(u.ar) + '</div>';
    u.lessons.forEach(function(l, li){
      h += '<button class="les" data-u="' + ui + '" data-l="' + li + '">' + esc(l.ar) +
        '<small>الدرس من ' + esc(l.src) + ' · ' + AR(l.quiz.length) + ' أسئلة تدريب</small></button>';
    });
  });
  h += '<button class="cl">قفل</button></div>';
  panel.innerHTML = h;
  panel.onclick = function(e){
    var b = e.target.closest("button"); if(!b) return;
    if(b.classList.contains("cl")){ closeP(); return; }
    W.sTap();
    if(b.dataset.u !== undefined){
      var u = D.units[+b.dataset.u], l = u.lessons[+b.dataset.l];
      quiz(u, l);
    }
  };
}

function quiz(u, l){
  var items = shuffle(l.quiz), i = 0;
  openP();
  function render(){
    var it = items[i], opts = shuffle(it.opts);
    panel.innerHTML = '<div class="sb"><h3>' + esc(l.ar) + ' · ' + AR(i + 1) + ' من ' + AR(items.length) + '</h3>' +
      '<div class="qq' + (isEn(it.q) ? "" : " ar") + '">' + esc(it.q) + '</div>' +
      opts.map(function(o, k){ return '<button class="op' + (isEn(o) ? "" : " ar") + '" data-k="' + k + '">' + esc(o) + '</button>'; }).join("") +
      '<div id="scfb"></div>' +
      '<div class="rf">📖 الدرس من: ' + esc(l.src) + '<br>📖 ' + esc(l.ar) + '<br>✍️ الأسئلة والشرح: تدريب مكتوب ليك، مش نص من الكتاب</div>' +
      '<button class="cl">قفل</button><button class="cl" data-back="1">رجوع للدروس</button></div>';
    panel._m = {it: it, opts: opts};
  }
  panel.onclick = function(e){
    var b = e.target.closest("button"); if(!b) return;
    if(b.dataset.back){ W.sTap(); picker(); return; }
    if(b.classList.contains("cl")){ closeP(); return; }
    W.sTap();
    if(b.dataset.k !== undefined){
      var m = panel._m, right = m.it.opts[m.it.a], fb = document.getElementById("scfb");
      if(m.opts[+b.dataset.k] === right){
        fb.innerHTML = '<div class="fb good">صح: <span class="en">' + esc(right) + '</span>' +
          '<button class="go" data-next="1">' + (i < items.length - 1 ? "اللي بعده" : "خلصت، تمام") + '</button></div>';
        W.sGood();
      } else {
        fb.innerHTML = '<div class="fb bad">لأ. الصح: <span class="en">' + esc(right) + '</span>' +
          (m.it.e ? '<div>' + esc(m.it.e) + '</div>' : '') + '<div>اقراها وجرّب تاني.</div></div>';
        W.sBad();
      }
    } else if(b.dataset.next){
      if(i < items.length - 1){ i++; render(); } else closeP();
    }
  };
  render();
}

S.items.push({x: 600, y: 1180, r: 78, label: "أسئلة الدراسات 🗺️", fn: picker});
/* ---------- true / false, walked like the math and economics benches ---------- */
var tfTurn = 0, tfState = null;
function tfPool(){
  var all = [];
  D.units.forEach(function(u){ u.lessons.forEach(function(l){ (l.tf || []).forEach(function(p){ all.push({u: u, l: l, s: p.s, t: p.t}); }); }); });
  return all;
}
function tfClear(){
  if(!tfState) return;
  [tfState.yes, tfState.no].forEach(function(it){
    var i = S.items.indexOf(it); if(i >= 0) S.items.splice(i, 1);
  });
  tfState = null;
}
function tfBench(){
  tfClear();
  var all = tfPool();
  if(!all.length){ W.toast("مفيش جمل في المواضيع دي"); return; }
  var st = {q: [], i: 0, total: 3, cur: null};
  var start = tfTurn % all.length;
  for(var k = 0; k < st.total; k++) st.q.push(all[(start + k) % all.length]);
  tfTurn = (start + st.total) % all.length;
  st.yes = {x: 560, y: 1330, r: 76, label: "صح ✓", fn: function(){ tfAns(true); }};
  st.no = {x: 940, y: 1330, r: 76, label: "غلط ✗", fn: function(){ tfAns(false); }};
  S.items.push(st.yes); S.items.push(st.no);
  tfState = st;
  tfAsk();
}
function tfAsk(){
  var st = tfState; if(!st) return;
  if(st.i >= st.total){ tfDone(); return; }
  st.cur = st.q[st.i];
  W.say("صح ولا غلط", [st.cur.s, "امشي للوحة «صح ✓» لو الجملة صح، أو «غلط ✗» لو غلط."]);
}
function tfAns(v){
  var st = tfState; if(!st || !st.cur) return;
  var it = st.cur;
  if(v === it.t){
    W.sGood(); st.i++;
    if(st.i >= st.total){ W.say("تمام", ["صح. " + it.s, "خلصت " + AR(st.total) + " جمل من " + it.l.ar + ". افتح البنش تاني لمجموعة جديدة."]); tfDone(); }
    else { W.say("صح", ["صح. " + it.s, "باقي " + AR(st.total - st.i) + " جملة."]); tfAsk(); }
  } else {
    W.sBad();
    W.say("مش كده", ["لأ، الجملة دي " + (it.t ? "صح" : "غلط") + ".", "من درس: " + it.l.ar + " (الدرس من " + it.l.src + ")", "جرّب تاني، اللوحتين زي ما هما."]);
  }
}
function tfDone(){ tfClear(); }

S.items.push({x: 900, y: 1180, r: 78, label: "صح ولا غلط · الدراسات ✓✗", fn: tfBench});

})();
