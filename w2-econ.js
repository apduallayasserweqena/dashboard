/* بيت الاقتصاد: ٤ وحدات · ١٦ درس من مقرر الاقتصاد (دليل الطالب).
   كل بند من w2-econ-data.js — من درس حقيقي، ومكتوب عليه اسم الدرس والمصدر.
   الألعاب: صح/غلط بالمشي لكل وحدة (ومجموعة مخلوطة من كل الوحدات)،
   بنش «شرح الدرس» بيقرا شرح الدرس من الدليل، وأسئلة أي درس من الـ١٦. */
(function(){
"use strict";
var W = window.W2, M = window.W2ECON;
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
function allLessons(){
  var all = [];
  UNITS.forEach(function(u){ u.lessons.forEach(function(l){ all.push(l); }); });
  return all;
}

/* ================= panel ================= */
var css = document.createElement("style");
css.textContent =
  "#ep{position:fixed;inset:0;z-index:90;display:none;align-items:flex-start;justify-content:center;background:rgba(3,6,12,.985);padding:calc(env(safe-area-inset-top,0px) + 8px) 10px 10px;overflow:auto}" +
  "#ep.on{display:flex}" +
  "#ep .sb{width:100%;max-width:560px;background:#0f1a2e;border:2px solid #475569;border-radius:20px;padding:12px}" +
  "#ep h3{margin:0 0 4px;font-size:15.5px;line-height:1.5}" +
  "#ep .tk{background:#1b2740;border:1px solid rgba(251,191,36,.45);border-radius:14px;padding:9px 11px;font-size:14.5px;font-weight:800;line-height:1.7;color:#fde68a;margin:6px 0}" +
  "#ep .qq{background:#1b2740;border:1px solid rgba(147,197,253,.35);border-radius:14px;padding:10px 12px;font-size:15.5px;font-weight:800;line-height:1.7;color:#e8f1ff;margin:6px 0;direction:ltr;text-align:left;unicode-bidi:isolate}" +
  "#ep .qq.ar{direction:rtl;text-align:right}" +
  "#ep .op{display:block;width:100%;min-height:52px;margin:7px 0;padding:8px 12px;border-radius:14px;border:1px solid rgba(147,197,253,.4);background:#16243b;color:#dbeafe;font-size:15px;font-weight:800;font-family:inherit;direction:ltr;text-align:left;unicode-bidi:isolate}" +
  "#ep .op.ar{direction:rtl;text-align:right}" +
  "#ep .fb{margin-top:8px;border-radius:14px;padding:10px 12px;font-size:14.5px;line-height:1.85;background:#16243b}" +
  "#ep .fb.good{border:1px solid #22c55e}#ep .fb.bad{border:1px solid #f59e0b}" +
  "#ep .en{direction:ltr;unicode-bidi:isolate;font-weight:800;color:#7dd3fc}" +
  "#ep .rf{font-size:11.5px;color:#9db0d0;margin-top:8px;border-top:1px solid #243049;padding-top:7px;line-height:1.7}" +
  "#ep .go{width:100%;min-height:50px;margin-top:8px;border-radius:14px;border:1px solid rgba(251,191,36,.7);background:rgba(40,28,6,.95);color:#fde68a;font-weight:800;font-size:15px;font-family:inherit}" +
  "#ep .cl{width:100%;min-height:46px;margin-top:6px;border-radius:14px;border:1px solid rgba(147,197,253,.3);background:#16243b;color:#dbeafe;font-weight:800;font-size:14px;font-family:inherit}" +
  "#ep .les{display:block;width:100%;min-height:54px;margin:7px 0;padding:8px 12px;border-radius:14px;border:1px solid rgba(147,197,253,.35);background:#16243b;color:#dbeafe;font-size:14px;font-weight:800;font-family:inherit;text-align:right}" +
  "#ep .les small{display:block;font-size:11px;color:#9db0d0;font-weight:700;margin-top:3px}" +
  "#ep .uh{font-size:12.5px;color:#fcd34d;font-weight:800;margin:10px 0 2px}" +
  "#ep .eh2{font-size:15px;font-weight:800;color:#fcd34d;margin:14px 0 4px;line-height:1.6}" +
  "#ep .eh3{font-size:14px;font-weight:800;color:#7dd3fc;margin:10px 0 3px;line-height:1.6}" +
  "#ep .ep2{font-size:14px;line-height:1.95;color:#dbeafe;margin:6px 0}" +
  "#ep .ent{font-size:13.5px;line-height:1.9;color:#fde68a;background:rgba(251,191,36,.08);border:1px solid rgba(251,191,36,.35);border-radius:12px;padding:8px 10px;margin:8px 0}" +
  "#ep .etm{background:#16243b;border:1px solid rgba(147,197,253,.3);border-radius:12px;padding:8px 10px;margin:8px 0;font-size:14px;line-height:1.9;color:#dbeafe}" +
  "#ep .etm .en2{direction:ltr;unicode-bidi:isolate;text-align:left;color:#7dd3fc;font-weight:800;margin-bottom:3px}" +
  "#ep .eul{margin:6px 18px 6px 0;padding:0;font-size:14px;line-height:1.9;color:#dbeafe}" +
  "#ep .eul li{margin:4px 0}" +
  "#ep .etw{overflow-x:auto;margin:8px 0}" +
  "#ep table{width:100%;border-collapse:collapse;font-size:12.5px;line-height:1.7}" +
  "#ep th,#ep td{border:1px solid rgba(147,197,253,.3);padding:6px 7px;text-align:right;vertical-align:top;color:#dbeafe}" +
  "#ep th{background:#1b2740;color:#fcd34d;font-weight:800}" +
  "#ep .efg{margin:10px 0;background:#0b1526;border:1px solid rgba(147,197,253,.25);border-radius:12px;padding:8px}" +
  "#ep .efg svg{display:block;width:100%;max-width:100%;height:auto}" +
  "#ep .efc{font-size:11.5px;color:#9db0d0;margin-top:6px;text-align:center}";
document.head.appendChild(css);
/* every room panel starts below the top bar, so a card never slides under it */
var css2 = document.createElement("style");
css2.textContent = "#ep{padding-top:calc(env(safe-area-inset-top,0px) + 66px) !important}";
document.head.appendChild(css2);
var panel = document.createElement("div"); panel.id = "ep"; document.body.appendChild(panel);

function openP(){ panel.classList.add("on"); }
function closeP(){ panel.classList.remove("on"); panel.innerHTML = ""; panel.onclick = null; }

/* ================= lesson picker -> that lesson's questions ================= */
function picker(){
  openP();
  var h = '<div class="sb"><h3>أسئلة الدروس</h3><div class="tk">اختار درس. كل كارت فيه اسم الدرس ومصدره، ولو غلطت هيقولك ليه من الدرس نفسه وتجرّب تاني.</div>';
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
    return '<div class="rf">' + esc(u.ar) + '<br>' + esc(l.ar) + (l.src ? '<br>المصدر: ' + esc(l.src) : '') + '</div>';
  }
  function render(){
    var it = items[i], opts = shuffle(it.opts);
    panel.innerHTML = '<div class="sb"><h3>' + esc(l.ar) + ' · ' + AR(i + 1) + ' من ' + AR(items.length) + '</h3>' +
      '<div class="qq' + (isEn(it.q) ? "" : " ar") + '">' + esc(it.q) + '</div>' +
      opts.map(function(o, k){ return '<button class="op' + (isEn(o) ? "" : " ar") + '" data-k="' + k + '">' + esc(o) + '</button>'; }).join("") +
      '<div id="epfb"></div>' + refs() + '<button class="cl">قفل</button><button class="cl" data-back="1">رجوع للدروس</button></div>';
    panel._m = {it: it, opts: opts};
  }
  panel.onclick = function(e){
    var b = e.target.closest("button"); if(!b) return;
    if(b.dataset.back){ W.sTap(); picker(); return; }
    if(b.classList.contains("cl")){ closeP(); return; }
    W.sTap();
    if(b.dataset.k !== undefined){
      var m = panel._m, right = m.it.opts[m.it.a], fb = document.getElementById("epfb");
      if(m.opts[+b.dataset.k] === right){
        fb.innerHTML = '<div class="fb good">صح: <span class="en">' + esc(right) + '</span>' +
          '<button class="go" data-next="1">' + (i < items.length - 1 ? "اللي بعده" : "خلصت، تمام") + '</button></div>';
        W.sGood();
      } else {
        fb.innerHTML = '<div class="fb bad">لأ. الصح: <span class="en">' + esc(right) + '</span>' +
          (m.it.e ? '<div>' + esc(m.it.e) + '</div>' : '') +
          (l.rule ? '<div>ومن الدرس: ' + esc(l.rule) + '</div>' : '') + '<div>جرّب تاني.</div></div>';
        W.sBad();
      }
    } else if(b.dataset.next){
      if(i < items.length - 1){ i++; render(); } else closeP();
    }
  };
  render();
}

/* ================= read a lesson's own explanation ================= */
function reader(){
  openP();
  var h = '<div class="sb"><h3>شرح الدرس</h3><div class="tk">اختار درس تقرا شرحه من الدليل نفسه. كل بند مكتوب عليه اسم الدرس والمصدر.</div>';
  UNITS.forEach(function(u){
    h += '<div class="uh">' + esc(u.ar) + '</div>';
    u.lessons.forEach(function(l, k){
      h += '<button class="les" data-ru="' + u.id + '" data-rl="' + k + '">' + esc(l.ar) + '<small>' + esc(l.src) + ' · ' + AR(l.ex.length) + ' فقرة</small></button>';
    });
  });
  h += '<button class="cl">قفل</button></div>';
  panel.innerHTML = h;
  panel.onclick = function(e){
    var b = e.target.closest("button"); if(!b) return;
    if(b.classList.contains("cl")){ closeP(); return; }
    W.sTap();
    if(b.dataset.ru !== undefined){ var u = unitById(b.dataset.ru); readLesson(u, u.lessons[+b.dataset.rl]); }
  };
}

function readLesson(u, l){
  openP();
  var h = '<div class="sb"><h3>' + esc(l.ar) + '</h3>' + (l.en ? '<div class="tk">' + esc(l.en) + '</div>' : '');
  l.ex.forEach(function(e){
    if(e.t === "h2") h += '<div class="eh2">' + esc(e.x) + '</div>';
    else if(e.t === "h3") h += '<div class="eh3">' + esc(e.x) + '</div>';
    else if(e.t === "p") h += '<div class="ep2">' + esc(e.x) + '</div>';
    else if(e.t === "note") h += '<div class="ent">' + esc(e.x) + '</div>';
    else if(e.t === "term") h += '<div class="etm"><div class="en2">' + esc(e.en) + '</div><div>' + esc(e.ar) + '</div></div>';
    else if(e.t === "ul") h += '<ul class="eul">' + e.items.map(function(i){ return '<li>' + esc(i) + '</li>'; }).join("") + '</ul>';
    else if(e.t === "tbl") h += '<div class="etw"><table><thead><tr>' + e.head.map(function(c){ return '<th>' + esc(c) + '</th>'; }).join("") + '</tr></thead><tbody>' +
      e.rows.map(function(r){ return '<tr>' + r.map(function(c){ return '<td>' + esc(c) + '</td>'; }).join("") + '</tr>'; }).join("") + '</tbody></table></div>';
    else if(e.t === "fig") h += '<div class="efg">' + (e.svg || "") + (e.cap ? '<div class="efc">' + esc(e.cap) + '</div>' : "") + '</div>';
  });
  h += '<div class="rf">' + esc(u.ar) + '<br>المصدر: ' + esc(l.src) + '</div>' +
    '<button class="cl" data-back="1">رجوع للدروس</button><button class="cl">قفل</button></div>';
  panel.innerHTML = h;
  panel.onclick = function(e){
    var b = e.target.closest("button"); if(!b) return;
    W.sTap();
    if(b.dataset.back) reader(); else closeP();
  };
}

/* ================= walk-and-do games in the room ================= */
var G = {items: [], active: null};
function addItem(o){ S.items.push(o); G.items.push(o); return o; }
function clearGame(){
  G.items.forEach(function(it){ var i = S.items.indexOf(it); if(i >= 0) S.items.splice(i, 1); });
  G.items = []; G.active = null;
}
function near(it){ return Math.hypot(W.P.x - it.x, W.P.y - it.y) < it.r + 55; }

function pad(x, y, txt, val, fn, big, col, rad){
  var it = addItem({x: x, y: y, r: rad || 88, label: big ? ("اختار " + txt) : txt, fn: fn});
  it.k = "pad"; it.txt = txt; it.big = !!big; it.col = col || null;
  return it;
}

/* ---------- true / false by walking ---------- */
var tfTurn = {};
function tfUnit(uid){
  if(uid === "all") return {id: "all", ar: "كل الوحدات", lessons: allLessons()};
  return unitById(uid);
}
function tfWalk(uid){
  clearGame();
  var u = tfUnit(uid), all = [];
  if(!u) return;
  u.lessons.forEach(function(l){ (l.tf || []).forEach(function(p){ all.push({l: l, s: p[0], t: p[1]}); }); });
  if(!all.length){ W.toast("مفيش بنود في الوحدة دي"); return; }
  var st = {kind: "tf", q: [], i: 0, total: 3, cur: null, solved: 0, u: u};
  var start = (tfTurn[uid] || 0) % all.length;
  for(var k = 0; k < st.total; k++) st.q.push(all[(start + k) % all.length]);
  tfTurn[uid] = (start + st.total) % all.length;
  G.active = st;
  st.pads = [pad(560, 428, "صح ✓", true, function(){ tfAns(true); }, false, "#22c55e", 78), pad(840, 428, "غلط ✗", false, function(){ tfAns(false); }, false, "#f59e0b", 78)];
  nextTf();
  W.sTap();
  W.say(u.ar, [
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
    W.say("مش كده", ["لأ، الجملة دي " + (it.t ? "صح" : "غلط") + ".", "من الدرس: " + it.l.rule, "جرّب تاني، اللوحتين زي ما هما."]);
  }
}
function doneTf(){ clearGame(); }

/* ================= the room ================= */
var S = {id: "econ", name: "اقتصاد", W: 1400, H: 560, solids: [], items: [], npcs: [], pins: []};
S.spawn = {x: 700, y: 460};
S.items.push({x: 700, y: 535, r: 84, label: "اخرج للشارع", alt: true, fn: function(){ clearGame(); W.leave(); }});

var stations = [
  {x: 700, y: 240, signBelow: true, sign: "شرح الدرس", label: "شرح الدرس من الدليل", fn: function(){ reader(); }},
  {x: 200, y: 300, sign: "صح/غلط · الوحدة ١", label: "صح ولا غلط · الاقتصاد وسوق العمل", fn: function(){ tfWalk("e1"); }},
  {x: 1200, y: 300, sign: "صح/غلط · الوحدة ٢", label: "صح ولا غلط · النشاط الاقتصادي", fn: function(){ tfWalk("e2"); }},
  {x: 200, y: 470, sign: "صح/غلط · الوحدة ٣", label: "صح ولا غلط · دراسات الجدوى", fn: function(){ tfWalk("e3"); }},
  {x: 1200, y: 470, sign: "صح/غلط · الوحدة ٤", label: "صح ولا غلط · المالية العامة والبنوك", fn: function(){ tfWalk("e4"); }},
  {x: 450, y: 520, sign: "أسئلة الدروس", label: "أسئلة الدروس", fn: function(){ picker(); }},
  {x: 950, y: 520, sign: "صح/غلط · كل الوحدات", label: "صح ولا غلط · كل الوحدات", fn: function(){ tfWalk("all"); }}
];
stations.forEach(function(st){ S.items.push({x: st.x, y: st.y, r: 74, label: st.label, fn: st.fn}); });
S.npcs.push({x: 980, y: 372, name: "أ. طارق", look: {skin: 3, hair: 1, hairCol: 1, shirt: 2, pants: 4}, face: "down",
  talk: function(){
    W.say("أ. طارق", [
      "أهلًا. البيت ده للاقتصاد: ٤ وحدات و١٦ درس من دليل الطالب.",
      "الوحدة ١ الاقتصاد وسوق العمل، والوحدة ٢ النشاط الاقتصادي — شمال.",
      "والوحدة ٣ دراسات الجدوى، والوحدة ٤ المالية العامة والبنوك — يمين.",
      "البنشات اللي مكتوب عليها «امشي» بتلعبها بمشي الشخصية: الجملة على السبورة، وامشي للوحة الجواب الصح.",
      "و«شرح الدرس» بتقرا شرح الدرس من الدليل، و«أسئلة الدروس» فيه الـ١٦ درس كلهم. مفيش درجات، ولو غلطت هقولك ليه وتجرّب تاني."
    ]);
  }});

S.draw = function(t){
  var c = W.ctx();
  /* the room is shorter than a tall phone screen, so fill around it instead of showing black */
  c.fillStyle = "#3a3130"; c.fillRect(-3000, -3000, S.W + 6000, 3000);
  c.fillStyle = "#efe7d8"; c.fillRect(-3000, S.H, S.W + 6000, 3000);
  /* floor */
  c.fillStyle = "#efe7d8"; c.fillRect(0, 0, S.W, S.H);
  c.fillStyle = "#e4dac7";
  for(var x = -2400; x < S.W + 2400; x += 80) for(var y = 170; y < S.H + 2400; y += 80) if(((x + y) / 80) % 2 === 0) c.fillRect(x, y, 80, 80);
  /* the wall header, tall enough to stay clear of the top bar on a phone */
  c.fillStyle = "#3a3130"; c.fillRect(0, 0, S.W, 170);
  c.fillStyle = "#4a3d3a"; c.fillRect(0, 160, S.W, 12);
  c.textAlign = "center"; c.textBaseline = "alphabetic";
  c.fillStyle = "#f3e8dc"; c.font = "800 26px system-ui,sans-serif";
  c.fillText("اقتصاد", 700, 118);
  c.font = "700 14px system-ui,sans-serif"; c.fillStyle = "#c3ab98";
  c.fillText("٤ وحدات · ١٦ درس — مقرر الاقتصاد (دليل الطالب)", 700, 146);
  /* the two sides */
  c.strokeStyle = "rgba(120,113,108,.45)"; c.lineWidth = 3; c.setLineDash([10, 10]);
  c.beginPath(); c.moveTo(700, 175); c.lineTo(700, S.H - 8); c.stroke(); c.setLineDash([]);
  var kz = c.getTransform().a, visW = kz ? c.canvas.width / kz : S.W;
  if(visW > 900){
    c.font = "800 15px system-ui,sans-serif"; c.fillStyle = "#8a7f78";
    c.fillText("الوحدات ١ و٢", 430, 196);
    c.fillText("الوحدات ٣ و٤", 970, 196);
  }
  /* chalkboards — drawn only when both fit in the view, so no half-board at a screen edge */
  var mt = c.getTransform(), za = mt.a || 1, xL0 = -mt.e / za, xR0 = (c.canvas.width - mt.e) / za;
  if(xL0 <= 380 && xR0 >= 1020){
    board(c, 380, 206, 240, 84);
    c.fillStyle = "#e8f1ff"; c.font = "800 15px system-ui,sans-serif"; c.textAlign = "center";
    c.fillText("الندرة ← الاختيار", 500, 240); c.fillStyle = "#fde68a";
    c.fillText("تكلفة الفرصة البديلة", 500, 268);
    board(c, 780, 206, 240, 84);
    c.strokeStyle = "#7dd3fc"; c.lineWidth = 3;
    c.beginPath(); c.moveTo(800, 278); c.lineTo(1000, 222); c.stroke();          /* العرض */
    c.strokeStyle = "#fca5a5";
    c.beginPath(); c.moveTo(800, 222); c.lineTo(1000, 278); c.stroke();          /* الطلب */
    c.fillStyle = "#9db0d0"; c.font = "800 11px system-ui,sans-serif"; c.textAlign = "center";
    c.fillText("العرض ∩ الطلب", 900, 288);
  }
  /* signs over the stations */
  c.font = "800 14px system-ui,sans-serif"; c.fillStyle = "#1e293b"; c.textAlign = "center";
  var m2 = c.getTransform(), aa = m2.a || 1, xL = -m2.e / aa, xR = (c.canvas.width - m2.e) / aa;
  if(!G.active) stations.forEach(function(st){
    if(st.x < xL + 95 || st.x > xR - 95) return;
    c.fillText(st.sign, st.x, st.y + (st.signBelow ? 96 : -86));
  });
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

W.addRoom("econ", S, "اقتصاد");
})();
