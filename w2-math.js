/* بيت الرياضيات: جناح الجبر (الوحدة ١٠) وجناح التفاضل (الوحدة ٩).
   كل بند من w2-math-data.js — من درس حقيقي في دليل الطالب، ومكتوب عليه اسم الدرس والمصدر.
   الألعاب: صح/غلط بالمشي، ضرب مصفوفات بالمشي، محدد 2×2 بالمشي، عداد تباديل/توافيق،
   بنش المنحنى والنقاط الحرجة، وأسئلة أي درس من الـ14. */
(function(){
"use strict";
var W = window.W2, M = window.W2MATH;
if(!W || !M) return;
var AR = W.AR, rr = W.rr, UNITS = M.units;

function unitById(id){ return UNITS.filter(function(u){ return u.id === id; })[0]; }
function esc(s){ return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
function shuffle(a){ a = a.slice(); for(var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function isEn(s){ return /[A-Za-z]{2}/.test(s); }
function wrap(s, n){
  var out = [], cur = "";
  String(s).split(/\s+/).forEach(function(w){
    if((cur + " " + w).trim().length > n && cur){ out.push(cur); cur = w; } else { cur = (cur + " " + w).trim(); }
  });
  if(cur) out.push(cur);
  return out;
}
function fact(n){ var r = 1; for(var i = 2; i <= n; i++) r *= i; return r; }
function nPr(n, r){ var v = 1; for(var i = 0; i < r; i++) v *= (n - i); return v; }
function nCr(n, r){ return Math.round(nPr(n, r) / fact(r)); }

/* ================= panel ================= */
var css = document.createElement("style");
css.textContent =
  "#mp{position:fixed;inset:0;z-index:70;display:none;align-items:flex-start;justify-content:center;background:rgba(3,6,12,.94);padding:calc(env(safe-area-inset-top,0px) + 8px) 10px 10px;overflow:auto}" +
  "#mp.on{display:flex}" +
  "#mp .sb{width:100%;max-width:520px;background:#0f1a2e;border:2px solid #475569;border-radius:20px;padding:12px}" +
  "#mp h3{margin:0 0 4px;font-size:15.5px;line-height:1.5}" +
  "#mp .tk{background:#1b2740;border:1px solid rgba(251,191,36,.45);border-radius:14px;padding:9px 11px;font-size:14.5px;font-weight:800;line-height:1.7;color:#fde68a;margin:6px 0}" +
  "#mp .qq{background:#1b2740;border:1px solid rgba(147,197,253,.35);border-radius:14px;padding:10px 12px;font-size:15.5px;font-weight:800;line-height:1.7;color:#e8f1ff;margin:6px 0;direction:ltr;text-align:left;unicode-bidi:isolate}" +
  "#mp .qq.ar{direction:rtl;text-align:right}" +
  "#mp .op{display:block;width:100%;min-height:52px;margin:7px 0;padding:8px 12px;border-radius:14px;border:1px solid rgba(147,197,253,.4);background:#16243b;color:#dbeafe;font-size:15px;font-weight:800;font-family:inherit;direction:ltr;text-align:left;unicode-bidi:isolate}" +
  "#mp .op.ar{direction:rtl;text-align:right}" +
  "#mp .fb{margin-top:8px;border-radius:14px;padding:10px 12px;font-size:14.5px;line-height:1.85;background:#16243b}" +
  "#mp .fb.good{border:1px solid #22c55e}#mp .fb.bad{border:1px solid #f59e0b}" +
  "#mp .en{direction:ltr;unicode-bidi:isolate;font-weight:800;color:#7dd3fc}" +
  "#mp .mono{direction:ltr;unicode-bidi:isolate;font-family:ui-monospace,Menlo,monospace;font-weight:800;color:#fde68a}" +
  "#mp .rf{font-size:11.5px;color:#9db0d0;margin-top:8px;border-top:1px solid #243049;padding-top:7px;line-height:1.7}" +
  "#mp .go{width:100%;min-height:50px;margin-top:8px;border-radius:14px;border:1px solid rgba(251,191,36,.7);background:rgba(40,28,6,.95);color:#fde68a;font-weight:800;font-size:15px;font-family:inherit}" +
  "#mp .cl{width:100%;min-height:46px;margin-top:6px;border-radius:14px;border:1px solid rgba(147,197,253,.3);background:#16243b;color:#dbeafe;font-weight:800;font-size:14px;font-family:inherit}" +
  "#mp .les{display:block;width:100%;min-height:54px;margin:7px 0;padding:8px 12px;border-radius:14px;border:1px solid rgba(147,197,253,.35);background:#16243b;color:#dbeafe;font-size:14px;font-weight:800;font-family:inherit;text-align:right}" +
  "#mp .les small{display:block;font-size:11px;color:#9db0d0;font-weight:700;margin-top:3px}" +
  "#mp .uh{font-size:12.5px;color:#fcd34d;font-weight:800;margin:10px 0 2px}" +
  "#mp .stp{display:flex;align-items:center;justify-content:center;gap:14px;margin:8px 0}" +
  "#mp .stp button{width:52px;height:52px;border-radius:16px;border:1px solid rgba(147,197,253,.4);background:#16243b;color:#dbeafe;font-size:22px;font-weight:800;font-family:inherit}" +
  "#mp .stp span{font-size:20px;font-weight:800;color:#e8f1ff;min-width:60px;text-align:center}" +
  "#mp .stp em{font-style:normal;font-size:13px;color:#9db0d0;font-weight:800}" +
  "#mp .out{background:#0b1526;border:1px solid rgba(147,197,253,.3);border-radius:14px;padding:10px;margin:6px 0;font-size:14px;line-height:2;color:#dbeafe}" +
  "#mp .cv{display:block;width:100%;max-width:340px;margin:8px auto;background:#0b1526;border-radius:14px;border:1px solid rgba(147,197,253,.3)}";
document.head.appendChild(css);
/* every room panel starts below the top bar, so a card never slides under it */
var css2 = document.createElement("style");
css2.textContent = "#stn,#mcq,#e2p,#mp{padding-top:calc(env(safe-area-inset-top,0px) + 66px) !important}";
document.head.appendChild(css2);
var panel = document.createElement("div"); panel.id = "mp"; document.body.appendChild(panel);
function openP(){ panel.classList.add("on"); }
function closeP(){ panel.classList.remove("on"); panel.innerHTML = ""; panel.onclick = null; }

/* ================= lesson picker -> that lesson's questions ================= */
function picker(){
  openP();
  var h = '<div class="sb"><h3>📝 أسئلة الدروس</h3><div class="tk">اختار درس. كل كارت فيه اسم الدرس ومصدره، ولو غلطت هيقولك القاعدة من الدرس نفسه وتجرّب تاني.</div>';
  UNITS.forEach(function(u){
    h += '<div class="uh">' + esc(u.ar) + '</div>';
    u.lessons.forEach(function(l, k){
      h += '<button class="les" data-u="' + u.id + '" data-l="' + k + '">' + esc(l.ar) + '<small>' + esc(l.src) + ' · ' + AR(l.q.length) + ' أسئلة</small></button>';
    });
  });
  h += '<button class="cl">قفل</button></div>';
  panel.innerHTML = h;
  panel.onclick = function(e){
    var b = e.target.closest("button"); if(!b) return;
    if(b.classList.contains("cl")){ closeP(); return; }
    W.sTap();
    if(b.dataset.u !== undefined){
      var u = unitById(b.dataset.u), l = u.lessons[+b.dataset.l];
      quiz(l, u);
    }
  };
}

function quiz(l, u){
  var items = shuffle(l.q), i = 0;
  openP();
  function refs(){
    return '<div class="rf">📖 ' + esc(u.ar) + '<br>📖 ' + esc(l.ar) + (l.src ? '<br>📖 المصدر: ' + esc(l.src) : '') + '</div>';
  }
  function render(){
    var it = items[i], opts = shuffle(it.o);
    panel.innerHTML = '<div class="sb"><h3>' + esc(l.ar) + ' · ' + AR(i + 1) + ' من ' + AR(items.length) + '</h3>' +
      '<div class="qq' + (isEn(it.q) ? "" : " ar") + '">' + esc(it.q) + '</div>' +
      opts.map(function(o, k){ return '<button class="op' + (isEn(o) ? "" : " ar") + '" data-k="' + k + '">' + esc(o) + '</button>'; }).join("") +
      '<div id="mpfb"></div>' + refs() + '<button class="cl">قفل</button><button class="cl" data-back="1">رجوع للدروس</button></div>';
    panel._m = {it: it, opts: opts};
  }
  panel.onclick = function(e){
    var b = e.target.closest("button"); if(!b) return;
    if(b.dataset.back){ W.sTap(); picker(); return; }
    if(b.classList.contains("cl")){ closeP(); return; }
    W.sTap();
    if(b.dataset.k !== undefined){
      var m = panel._m, right = m.it.o[m.it.a], fb = document.getElementById("mpfb");
      if(m.opts[+b.dataset.k] === right){
        fb.innerHTML = '<div class="fb good">صح: <span class="en">' + esc(right) + '</span>' +
          '<button class="go" data-next="1">' + (i < items.length - 1 ? "اللي بعده" : "خلصت، تمام") + '</button></div>';
        W.sGood();
      } else {
        fb.innerHTML = '<div class="fb bad">لأ. الصح: <span class="en">' + esc(right) + '</span>' +
          '<div>القاعدة من الدرس: ' + esc(AR(l.rule)) + '</div><div>جرّب تاني.</div></div>';
        W.sBad();
      }
    } else if(b.dataset.next){
      if(i < items.length - 1){ i++; render(); } else closeP();
    }
  };
  render();
}

/* ================= walk-and-do games in the room ================= */
var G = {items: [], active: null};
function addItem(o){ S.items.push(o); G.items.push(o); return o; }
function delItem(it){ var i = S.items.indexOf(it); if(i >= 0) S.items.splice(i, 1); var j = G.items.indexOf(it); if(j >= 0) G.items.splice(j, 1); }
function clearGame(){
  G.items.forEach(function(it){ var i = S.items.indexOf(it); if(i >= 0) S.items.splice(i, 1); });
  G.items = []; G.active = null;
}
function near(it){ return Math.hypot(W.P.x - it.x, W.P.y - it.y) < it.r + 55; }

/* one pad on the floor: round, with a value in the middle */
function pad(x, y, txt, val, fn, big, col, rad){
  var it = addItem({x: x, y: y, r: rad || 88, label: big ? ("اختار " + txt) : txt, fn: fn});
  it.k = "pad"; it.txt = txt; it.big = !!big; it.col = col || null;
  return it;
}

/* ---------- true / false by walking ---------- */
var tfTurn = {m10: 0, m9: 0};
function tfWalk(uid){
  clearGame();
  var u = unitById(uid), all = [];
  u.lessons.forEach(function(l){ (l.tf || []).forEach(function(p){ all.push({l: l, s: p[0], t: p[1]}); }); });
  if(!all.length){ W.toast("مفيش بنود في الوحدة دي"); return; }
  var st = {kind: "tf", q: [], i: 0, total: 3, cur: null, solved: 0};
  var start = tfTurn[uid] % all.length;
  for(var k = 0; k < st.total; k++) st.q.push(all[(start + k) % all.length]);
  tfTurn[uid] = (start + st.total) % all.length;
  G.active = st;
  st.pads = [pad(560, 428, "صح ✓", true, function(){ tfAns(true); }, false, "#22c55e", 78), pad(840, 428, "غلط ✗", false, function(){ tfAns(false); }, false, "#f59e0b", 78)];
  nextTf();
  W.sTap();
  W.say(uid === "m10" ? "جناح الجبر" : "جناح التفاضل", [
    "الجملة اللي على السبورة. لو صح امشي للوحة «صح ✓»، ولو غلط امشي للوحة «غلط ✗».",
    "مفيش درجات. لو غلطت هقولك ليه من الدرس وجرّب تاني."
  ]);
}
function nextTf(){
  var st = G.active; if(!st) return;
  if(st.i >= st.total){ doneTf(); return; }
  st.cur = st.q[st.i];
}
function tfAns(v){
  var st = G.active; if(!st || !st.cur) return;
  var it = st.cur;
  if(v === it.t){
    W.sGood(); st.solved++; st.i++;
    var ok = "صح. " + it.s;
    if(st.i >= st.total){ W.say("تمام", [ok, "خلصت " + AR(st.total) + " جمل من " + it.l.ar + ". تقدر تبدأ مجموعة تانية من نفس البنش."]); doneTf(); }
    else { W.say("صح", [ok, "باقي " + AR(st.total - st.i) + " جملة."]); nextTf(); }
  } else {
    W.sBad();
    W.say("مش كده", ["لأ، الجملة دي " + (it.t ? "صح" : "غلط") + ".", "القاعدة من الدرس: " + it.l.rule, "جرّب تاني، اللوحتين زي ما هما."]);
  }
}
function doneTf(){ clearGame(); }

/* ---------- matrix multiplication by walking ---------- */
var MAT = [
  {a: [[2, 3], [1, 4]], b: [[5, 6], [7, 8]]},
  {a: [[1, 2], [3, 4]], b: [[0, 1], [2, 3]]},
  {a: [[3, -1], [2, 5]], b: [[1, 4], [2, 0]]}
];
var matTurn = 0, matCell = 0;
function prodCell(ex, i, j){ return ex.a[i][0] * ex.b[0][j] + ex.a[i][1] * ex.b[1][j]; }
function matWalk(){
  clearGame();
  var ex = MAT[matTurn % MAT.length], cell = [[0, 0], [0, 1], [1, 0], [1, 1]][matCell % 4];
  matTurn++; matCell++;
  var i = cell[0], j = cell[1], ans = prodCell(ex, i, j);
  var work = AR(ex.a[i][0]) + "×" + AR(ex.b[0][j]) + " + " + AR(ex.a[i][1]) + "×" + AR(ex.b[1][j]) + " = " + AR(ans);
  var others = [];
  for(var p = 0; p < 2; p++) for(var q = 0; q < 2; q++){ var v = prodCell(ex, p, q); if(v !== ans && others.indexOf(v) < 0) others.push(v); }
  var first = ex.a[i][0] * ex.b[0][j];
  if(others.indexOf(first) < 0 && first !== ans) others.push(first);
  others = others.slice(0, 3);
  var fill = ans + 5;
  while(others.length < 3){ if(others.indexOf(fill) < 0 && fill !== ans) others.push(fill); fill++; }
  var st = {kind: "mat", ex: ex, cell: cell, ans: ans, work: work, done: false};
  G.active = st;
  var xs = [520, 630, 740, 850];
  shuffle([ans].concat(others)).forEach(function(v, k){
    pad(xs[k], 428, AR(v), v, function(){ matAns(v); }, true, null, 54);
  });
  W.sTap();
  W.say("ضرب المصفوفات", [
    "على السبورة A و B. احسب الحد اللي في الصف " + AR(i + 1) + " والعمود " + AR(j + 1) + " من A × B.",
    "امشي للوحة اللي فيها الرقم الصح واضغطها."
  ]);
}
function matAns(v){
  var st = G.active; if(!st || st.kind !== "mat") return;
  if(v === st.ans){
    W.sGood();
    W.say("صح", ["تمام: " + st.work, "الطريقة: صف من A × عمود من B — كل عنصر في الصف بيتضرب في اللي قصاده في العمود والنتايج بتتجمع."]);
    clearGame();
  } else {
    W.sBad();
    W.say("مش الرقم ده", ["الحد اللي عايزينه = (صف A) × (عمود B) عنصر بعنصر، وبعدين نجمع.", "يعني " + st.work + " — جرّب تاني على لوحة تانية."]);
  }
}

/* ---------- 2x2 determinant by walking ---------- */
var DET = [[[2, 5], [3, 9]], [[2, 4], [3, 6]], [[2, -3], [3, 0]], [[1, 7], [2, 4]]];
var detTurn = 0;
function detWalk(){
  clearGame();
  var m = DET[detTurn % DET.length]; detTurn++;
  var ad = m[0][0] * m[1][1], bc = m[0][1] * m[1][0], ans = ad - bc;
  var work = "(" + AR(m[0][0]) + "×" + AR(m[1][1]) + ") − (" + AR(m[0][1]) + "×" + AR(m[1][0]) + ") = " + AR(ad) + " − " + AR(bc) + " = " + AR(ans);
  var cands = [ans, ad + bc, -ans, ans + 2];
  var uniq = [];
  cands.forEach(function(v){ if(uniq.indexOf(v) < 0) uniq.push(v); });
  var n = ans + 3; while(uniq.length < 3){ if(uniq.indexOf(n) < 0) uniq.push(n); n++; }
  var st = {kind: "det", m: m, ans: ans, work: work};
  G.active = st;
  var xs = [520, 630, 740, 850];
  shuffle(uniq.slice(0, 4)).forEach(function(v, k){ pad(xs[k], 428, AR(v), v, function(){ detAns(v); }, true, null, 54); });
  W.sTap();
  W.say("المحدد 2×2", [
    "المصفوفة على السبورة. احسب المحدد |A|.",
    "القاعدة: القطر الرئيسي ناقص القطر الفرعي. امشي للرقم الصح."
  ]);
}
function detAns(v){
  var st = G.active; if(!st || st.kind !== "det") return;
  if(v === st.ans){
    W.sGood();
    W.say("صح", ["|A| = " + st.work, "يعني (فوق شمال × تحت يمين) − (فوق يمين × تحت شمال)."]);
    clearGame();
  } else {
    W.sBad();
    W.say("لأ", ["القاعدة: القطر الرئيسي ناقص القطر الفرعي.", "يعني " + st.work + ". جرّب تاني."]);
  }
}

/* ================= permutations / combinations counter ================= */
var CHAL = [
  {q: "لجنة من ٣ طلاب من ٧ طلاب", n: 7, r: 3, kind: "C", why: "الترتيب مش مهم في اللجنة، فتوافيق: 7C3 = 35."},
  {q: "اختيار رئيس ونائب رئيس من ١٢ عضو", n: 12, r: 2, kind: "P", why: "المنصب مهم، فالترتيب مهم: 12P2 = 132."},
  {q: "ترتيب ٥ كتب على رف", n: 5, r: 5, kind: "P", why: "ترتيب كل الكتب: 5! = 120."},
  {q: "رقم سري من رقمين مختلفين من ١ إلى ٥", n: 5, r: 2, kind: "P", why: "الترتيب بيفرق في الرقم السري: 5P2 = 20."}
];
var chIdx = 0;
function counterBench(){
  var n = 7, r = 3;
  openP();
  function draw(){
    var P = nPr(n, r), C = nCr(n, r);
    var pExp = []; for(var i = 0; i < r; i++) pExp.push(AR(n - i));
    var c = CHAL[chIdx % CHAL.length];
    var correct = c.kind === "P" ? nPr(c.n, c.r) : nCr(c.n, c.r);
    var other = c.kind === "P" ? nCr(c.n, c.r) : nPr(c.n, c.r);
    var cand = [other, correct + c.n, Math.max(1, correct - c.r), correct + 2];
    var wrong = [];
    cand.forEach(function(v){ if(v !== correct && wrong.indexOf(v) < 0 && wrong.length < 2) wrong.push(v); });
    var opts = shuffle([correct].concat(wrong));
    panel.innerHTML = '<div class="sb"><h3>🔢 عداد التباديل والتوافيق</h3>' +
      '<div class="tk">nPr = ترتيب (الترتيب مهم) · nCr = اختيار (الترتيب مش مهم) · nCr = nPr ÷ r!</div>' +
      '<div class="stp"><em>n</em><button data-n="-1">−</button><span>' + AR(n) + '</span><button data-n="1">+</button>' +
      '<em>r</em><button data-r="-1">−</button><span>' + AR(r) + '</span><button data-r="1">+</button></div>' +
      '<div class="out"><div>تبديل: <span class="mono">' + AR(n) + 'P' + AR(r) + ' = ' + (pExp.length ? pExp.join("×") : "1") + ' = ' + AR(P) + '</span></div>' +
      '<div>توفيق: <span class="mono">' + AR(n) + 'C' + AR(r) + ' = ' + AR(P) + ' ÷ ' + AR(r) + '! = ' + AR(C) + '</span></div></div>' +
      '<div class="uh">جرّب مسألة من الدرس</div>' +
      '<div class="qq ar">' + esc(c.q) + '</div>' +
      opts.slice(0, 3).map(function(v, k){ return '<button class="op" data-v="' + v + '">' + AR(v) + '</button>'; }).join("") +
      '<div id="mpcf"></div><div class="rf">📖 ' + esc(unitById("m10").lessons[0].ar) + ' · ' + esc(unitById("m10").lessons[1].ar) + '<br>📖 المصدر: ' + esc(unitById("m10").lessons[1].src) + '</div>' +
      '<button class="cl">قفل</button></div>';
    panel._c = {c: c, correct: correct};
  }
  panel.onclick = function(e){
    var b = e.target.closest("button"); if(!b) return;
    if(b.classList.contains("cl")){ closeP(); return; }
    W.sTap();
    if(b.dataset.n){ n = Math.max(1, Math.min(10, n + (+b.dataset.n))); r = Math.min(r, n); draw(); return; }
    if(b.dataset.r){ r = Math.max(0, Math.min(n, r + (+b.dataset.r))); draw(); return; }
    if(b.dataset.v !== undefined){
      var st = panel._c, v = +b.dataset.v, fb = document.getElementById("mpcf");
      if(v === st.correct){
        fb.innerHTML = '<div class="fb good">صح: ' + AR(st.correct) + '<div>' + esc(AR(st.c.why)) + '</div>' +
          '<button class="go" data-next="1">مسألة تانية</button></div>';
        W.sGood();
      } else {
        fb.innerHTML = '<div class="fb bad">لأ. الصح: ' + AR(st.correct) + '<div>' + esc(AR(st.c.why)) + '</div><div>جرّب تاني.</div></div>';
        W.sBad();
      }
    } else if(b.dataset.next){ chIdx++; draw(); }
  };
  draw();
}

/* ================= curve bench: mark the critical points ================= */
function curveBench(){
  var f = function(x){ return x * x * x - 3 * x * x + 4; };
  var crit = [0, 2], found = {0: false, 2: false}, mark = null, tried = 0;
  openP();
  function render(){
    panel.innerHTML = '<div class="sb"><h3>📈 المنحنى والنقاط الحرجة</h3>' +
      '<div class="tk">دوس على المنحنى عند المكان اللي فيه خط المماس أفقي (f′(x) = 0). هاتلاقي نقطتين.</div>' +
      '<canvas class="cv" id="mpcv" width="340" height="240"></canvas>' +
      '<div class="out" id="mpcout">' + (mark === null ? "لسه ما اخترتش نقطة." : "اخترت x = " + AR(mark.toFixed(1))) + '</div>' +
      '<button class="go" data-chk="1">اتأكد</button><div id="mpcf2"></div>' +
      '<div class="rf">📖 ' + esc(unitById("m9").lessons[1].ar) + ' · ' + esc(unitById("m9").lessons[5].ar) + '<br>📖 المصدر: ' + esc(unitById("m9").lessons[1].src) + '</div>' +
      '<button class="cl">قفل</button></div>';
    paint();
  }
  function paint(){
    var cv = document.getElementById("mpcv"); if(!cv) return;
    var c = cv.getContext("2d"), Wd = cv.width, Ht = cv.height;
    var x0 = -1.4, x1 = 3.6, y0 = -6, y1 = 12;
    function X(x){ return 30 + (x - x0) / (x1 - x0) * (Wd - 50); }
    function Y(y){ return Ht - 26 - (y - y0) / (y1 - y0) * (Ht - 44); }
    c.clearRect(0, 0, Wd, Ht);
    /* axes */
    c.strokeStyle = "rgba(147,197,253,.35)"; c.lineWidth = 1;
    c.beginPath(); c.moveTo(X(x0), Y(0)); c.lineTo(X(x1), Y(0)); c.stroke();
    c.beginPath(); c.moveTo(X(0), Y(y0)); c.lineTo(X(0), Y(y1)); c.stroke();
    /* curve */
    c.strokeStyle = "#7dd3fc"; c.lineWidth = 3; c.beginPath();
    for(var i = 0; i <= 120; i++){ var x = x0 + (x1 - x0) * i / 120, px = X(x), py = Y(f(x)); i ? c.lineTo(px, py) : c.moveTo(px, py); }
    c.stroke();
    /* marked critical points found so far */
    crit.forEach(function(cx){
      if(found[cx]){
        c.fillStyle = "#22c55e"; c.beginPath(); c.arc(X(cx), Y(f(cx)), 6, 0, 7); c.fill();
        c.font = "800 11px system-ui,sans-serif"; c.textAlign = "center"; c.textBaseline = "alphabetic";
        c.fillText("(" + AR(cx) + ", " + AR(f(cx)) + ")", X(cx), Y(f(cx)) - 12);
      }
    });
    if(mark !== null){
      c.strokeStyle = "#f59e0b"; c.lineWidth = 2; c.setLineDash([5, 5]);
      c.beginPath(); c.moveTo(X(mark), 10); c.lineTo(X(mark), Ht - 26); c.stroke(); c.setLineDash([]);
      c.fillStyle = "#f59e0b"; c.beginPath(); c.arc(X(mark), Y(f(mark)), 5, 0, 7); c.fill();
    }
    c.fillStyle = "#9db0d0"; c.font = "800 11px system-ui,sans-serif"; c.textAlign = "left";
    c.fillText("y = x³ − 3x² + 4", 8, 16);
  }
  panel.onclick = function(e){
    var b = e.target.closest("button"); if(!b) return;
    if(b.classList.contains("cl")){ closeP(); return; }
    W.sTap();
    if(b.dataset.chk){
      var fb = document.getElementById("mpcf2");
      if(mark === null){ fb.innerHTML = '<div class="fb bad">دوس على المنحنى الأول عند النقطة اللي عايز تختارها.</div>'; return; }
      var hit = null;
      crit.forEach(function(cx){ if(Math.abs(mark - cx) <= 0.22) hit = cx; });
      if(hit !== null){
        found[hit] = true; W.sGood();
        var left = crit.filter(function(cx){ return !found[cx]; }).length;
        if(left === 0){
          fb.innerHTML = '<div class="fb good">تمام. النقطتين الحرجة (٠, ٤) و(٢, ٠).' +
            '<div>f′(x) = 3x² − 6x = 3x(x − 2)، وبنساويها بصفر: x = ' + AR(0) + ' أو x = ' + AR(2) + '.</div>' +
            '<div>عند x = ' + AR(0) + ' المنحنى قمة محلية (' + AR(4) + ')، وعند x = ' + AR(2) + ' قاع محلي (' + AR(0) + ').</div>' +
            '<button class="go" data-reset="1">جرّب تاني</button></div>';
        } else {
          fb.innerHTML = '<div class="fb good">صح: x = ' + AR(hit) + ' نقطة حرجة.' +
            '<div>باقي نقطة واحدة. دوّر على المكان التاني اللي المماس فيه أفقي.</div></div>';
        }
      } else {
        W.sBad(); tried++;
        fb.innerHTML = '<div class="fb bad">مش هنا. المماس هنا مش أفقي.' +
          '<div>فكّر: f′(x) = 3x² − 6x = 3x(x − 2). عايزين f′(x) = ' + AR(0) + '.</div><div>جرّب تاني.</div></div>';
      }
      paint(); return;
    }
    if(b.dataset.reset){ found = {0: false, 2: false}; mark = null; render(); return; }
  };
  /* tap on the canvas picks the x */
  panel.onclick = (function(prev){
    return function(e){
      var cv = document.getElementById("mpcv");
      if(cv && e.target === cv){
        var rc = cv.getBoundingClientRect();
        var px = (e.clientX - rc.left) * (cv.width / rc.width);
        var x0 = -1.4, x1 = 3.6, x = x0 + (px - 30) / (cv.width - 50) * (x1 - x0);
        if(x < x0) x = x0; if(x > x1) x = x1;
        mark = Math.round(x * 10) / 10;
        W.sTap();
        var out = document.getElementById("mpcout");
        if(out) out.textContent = "اخترت x = " + AR(mark.toFixed(1)) + " — دوس «اتأكد».";
        paint();
        return;
      }
      prev(e);
    };
  })(panel.onclick);
  render();
}

/* ================= the room ================= */
var S = {id: "math", name: "رياضيات", W: 1400, H: 560, solids: [], items: [], npcs: [], pins: []};
S.spawn = {x: 700, y: 460};
S.items.push({x: 700, y: 535, r: 84, label: "اخرج للشارع", alt: true, fn: function(){ clearGame(); W.leave(); }});

var stations = [
  {x: 700, y: 240, signBelow: true, sign: "ضرب المصفوفات ✖️", label: "ضرب المصفوفات (امشي) ✖️", fn: function(){ matWalk(); }},
  {x: 200, y: 300, sign: "صح/غلط · الجبر", label: "صح ولا غلط · الجبر 🚶", fn: function(){ tfWalk("m10"); }},
  {x: 1200, y: 300, sign: "صح/غلط · التفاضل", label: "صح ولا غلط · التفاضل 🚶", fn: function(){ tfWalk("m9"); }},
  {x: 200, y: 470, sign: "المحدد 2×2", label: "المحدد 2×2 (امشي) 🧮", fn: function(){ detWalk(); }},
  {x: 1200, y: 470, sign: "المنحنى والنقاط الحرجة", label: "المنحنى والنقاط الحرجة 📈", fn: function(){ curveBench(); }},
  {x: 450, y: 520, sign: "تباديل وتوافيق", label: "عداد التباديل والتوافيق 🔢", fn: function(){ counterBench(); }},
  {x: 950, y: 520, sign: "أسئلة الدروس", label: "أسئلة الدروس 📝", fn: function(){ picker(); }}
];
stations.forEach(function(st){ S.items.push({x: st.x, y: st.y, r: 74, label: st.label, fn: st.fn}); });
S.npcs.push({x: 980, y: 372, name: "أ. سمير", look: {skin: 2, hair: 1, hairCol: 2, shirt: 4, pants: 1}, face: "down",
  talk: function(){
    W.say("أ. سمير", [
      "أهلًا. البيت ده للرياضيات: شمال جناح الجبر — الوحدة ١٠ (تباديل، توافيق، ذات الحدين، محددات، مصفوفات).",
      "ويمين جناح التفاضل — الوحدة ٩ (المشتقات العليا، النقاط الحرجة، القيم العظمى والصغرى، التقعر، رسم المنحنيات).",
      "البنشات اللي مكتوب عليها «امشي» بتلعبها بمشي الشخصية: الجملة أو المسألة على السبورة، وامشي للوحة الجواب الصح.",
      "و«أسئلة الدروس» فيه الـ١٤ درس كلهم — كل كارت مكتوب عليه اسم الدرس والمصدر. مفيش درجات، ولو غلطت هقولك القاعدة وجرّب تاني."
    ]);
  }});

S.draw = function(t){
  var c = W.ctx();
  /* the room is shorter than a tall phone screen, so fill around it instead of showing black */
  c.fillStyle = "#2b3442"; c.fillRect(-3000, -3000, S.W + 6000, 3000);
  c.fillStyle = "#efe7d8"; c.fillRect(-3000, S.H, S.W + 6000, 3000);
  /* floor */
  c.fillStyle = "#efe7d8"; c.fillRect(0, 0, S.W, S.H);
  c.fillStyle = "#e4dac7";
  for(var x = -2400; x < S.W + 2400; x += 80) for(var y = 170; y < S.H + 2400; y += 80) if(((x + y) / 80) % 2 === 0) c.fillRect(x, y, 80, 80);
  /* the wall header, tall enough to stay clear of the top bar on a phone */
  c.fillStyle = "#2b3442"; c.fillRect(0, 0, S.W, 170);
  c.fillStyle = "#334155"; c.fillRect(0, 160, S.W, 12);
  c.textAlign = "center"; c.textBaseline = "alphabetic";
  c.fillStyle = "#e2e8f0"; c.font = "800 26px system-ui,sans-serif";
  c.fillText("رياضيات", 700, 118);
  c.font = "700 14px system-ui,sans-serif"; c.fillStyle = "#94a3b8";
  c.fillText("الوحدة ١٠ جبر ٢ · الوحدة ٩ تفاضل", 700, 146);
  /* the two wings */
  c.strokeStyle = "rgba(100,116,139,.45)"; c.lineWidth = 3; c.setLineDash([10, 10]);
  c.beginPath(); c.moveTo(700, 175); c.lineTo(700, S.H - 8); c.stroke(); c.setLineDash([]);
  c.font = "800 15px system-ui,sans-serif"; c.fillStyle = "#64748b";
  c.fillText("جناح الجبر · الوحدة ١٠", 430, 196);
  c.fillText("جناح التفاضل · الوحدة ٩", 970, 196);
  /* chalkboards */
  board(c, 60, 206, 240, 84);
  c.fillStyle = "#e8f1ff"; c.font = "800 15px ui-monospace,Menlo,monospace"; c.textAlign = "center";
  c.fillText("A = (a b; c d)", 180, 240); c.fillStyle = "#fde68a";
  c.fillText("|A| = ad − bc", 180, 268);
  board(c, 1100, 206, 240, 84);
  c.strokeStyle = "#7dd3fc"; c.lineWidth = 3; c.beginPath();
  for(var i = 0; i <= 60; i++){ var u = i / 60, px = 1115 + u * 210, py = 248 - Math.sin(u * 6.2) * 20 + u * 16; i ? c.lineTo(px, py) : c.moveTo(px, py); }
  c.stroke();
  c.fillStyle = "#9db0d0"; c.font = "800 12px system-ui,sans-serif"; c.textAlign = "center"; c.fillText("f′(x) = 0", 1220, 284);
  /* signs over the stations */
  c.font = "800 14px system-ui,sans-serif"; c.fillStyle = "#1e293b"; c.textAlign = "center";
  if(!G.active) stations.forEach(function(st){ c.fillText(st.sign, st.x, st.y + (st.signBelow ? 96 : -86)); });
  /* exit */
  c.fillStyle = "rgba(253,230,138,.5)"; c.beginPath(); c.ellipse(700, 535, 78, 20, 0, 0, 7); c.fill();
  c.font = "800 14px system-ui,sans-serif"; c.fillStyle = "#92400e"; c.fillText("باب الخروج", 700, 539);
  /* the running walk game */
  drawGame(c, t);
};
function board(c, x, y, w, h){
  c.fillStyle = "rgba(0,0,0,.18)"; rr(c, x + 6, y + 8, w, h, 10); c.fill();
  c.fillStyle = "#1f3d33"; rr(c, x, y, w, h, 10); c.fill();
  c.strokeStyle = "#8a6a3a"; c.lineWidth = 4; rr(c, x, y, w, h, 10); c.stroke();
}

function drawGame(c, t){
  var st = G.active; if(!st) return;
  /* the statement board */
  if(st.kind === "tf" && st.cur){
    var it = st.cur;
    box(c, 700, 265, 470, 150);
    c.textAlign = "center"; c.textBaseline = "alphabetic";
    c.fillStyle = "#fcd34d"; c.font = "800 12.5px system-ui,sans-serif";
    c.fillText("جملة " + AR(st.i + 1) + " من " + AR(st.total) + " · " + it.l.ar, 700, 214);
    var lines = wrap(it.s, 30).slice(0, 4);
    c.fillStyle = "#e8f1ff"; c.font = "800 17px system-ui,sans-serif";
    var y0 = 268 - (lines.length - 1) * 12;
    lines.forEach(function(ln, k){ c.fillText(ln, 700, y0 + k * 24); });
  }
  if(st.kind === "mat"){
    box(c, 700, 265, 470, 160);
    c.textAlign = "center"; c.textBaseline = "alphabetic";
    c.fillStyle = "#fcd34d"; c.font = "800 12.5px system-ui,sans-serif";
    c.fillText("احسب الحد اللي في الصف " + AR(st.cell[0] + 1) + " والعمود " + AR(st.cell[1] + 1) + " من A × B", 700, 208);
    matrix(c, st.ex.a, 600, 272, st.cell, "A");
    matrix(c, st.ex.b, 800, 272, null, "B");
    c.fillStyle = "#e8f1ff"; c.font = "800 24px system-ui,sans-serif"; c.fillText("×", 700, 280);
    c.fillStyle = "#9db0d0"; c.font = "800 11.5px system-ui,sans-serif";
    c.fillText("صف من A × عمود من B، اضرب وجمع", 700, 340);
  }
  if(st.kind === "det"){
    box(c, 700, 265, 420, 160);
    c.textAlign = "center"; c.textBaseline = "alphabetic";
    c.fillStyle = "#fcd34d"; c.font = "800 12.5px system-ui,sans-serif";
    c.fillText("احسب |A| — المحدد من الرتبة التانية", 700, 212);
    matrix(c, st.m, 700, 272, null, "A");
    c.fillStyle = "#9db0d0"; c.font = "800 11.5px system-ui,sans-serif";
    c.fillText("القطر الرئيسي ناقص القطر الفرعي", 700, 344);
  }
  /* pads */
  G.items.forEach(function(it){
    if(it.k !== "pad") return;
    var nn = near(it);
    c.beginPath(); c.arc(it.x, it.y, it.r, 0, 7);
    c.fillStyle = nn ? "rgba(253,230,138,.95)" : (it.col ? "rgba(12,26,20,.94)" : "rgba(15,23,42,.92)"); c.fill();
    c.strokeStyle = nn ? "#fde68a" : (it.col || "rgba(147,197,253,.55)"); c.lineWidth = nn ? 5 : 3; c.stroke();
    c.fillStyle = nn ? "#111827" : (it.col || "#e8f1ff");
    c.textAlign = "center"; c.textBaseline = "middle";
    c.font = (it.big ? "800 26px" : "800 22px") + " system-ui,sans-serif";
    c.fillText(it.txt, it.x, it.y + 1);
    c.textBaseline = "alphabetic";
  });
}
function box(c, cx, cy, w, h){
  c.fillStyle = "rgba(11,21,38,.96)"; rr(c, cx - w / 2, cy - h / 2, w, h, 18); c.fill();
  c.strokeStyle = "rgba(147,197,253,.45)"; c.lineWidth = 3; c.stroke();
}
function matrix(c, m, cx, cy, hl, name){
  var cw = 62, ch = 54, x0 = cx - cw, y0 = cy - ch;
  c.fillStyle = "#0b1526"; rr(c, x0, y0, cw * 2, ch * 2, 10); c.fill();
  for(var i = 0; i < 2; i++) for(var j = 0; j < 2; j++){
    var px = x0 + j * cw, py = y0 + i * ch;
    if(hl && hl[0] === i && hl[1] === j){ c.fillStyle = "rgba(253,230,138,.22)"; c.fillRect(px, py, cw, ch); }
    c.strokeStyle = "rgba(125,211,252,.35)"; c.lineWidth = 1; c.strokeRect(px, py, cw, ch);
    c.fillStyle = "#e8f1ff"; c.font = "800 21px system-ui,sans-serif"; c.textAlign = "center"; c.textBaseline = "middle";
    c.fillText(AR(m[i][j]), px + cw / 2, py + ch / 2 + 1);
  }
  c.textBaseline = "alphabetic"; c.fillStyle = "#fcd34d"; c.font = "800 14px system-ui,sans-serif";
  c.fillText(name, cx, y0 - 10);
}

W.addRoom("math", S, "رياضيات");
})();
