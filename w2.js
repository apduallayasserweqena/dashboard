/* ===== العالم v2: a top-down world you drive ===== */
(function(){
"use strict";
var D = window.W2DATA, E = window.EGY;
var cv = document.getElementById("cv"), cx = cv.getContext("2d");
var $ = function(id){ return document.getElementById(id); };
var AR = function(n){ return String(n).replace(/\d/g, function(d){ return "٠١٢٣٤٥٦٧٨٩"[d]; }); };
var navCss = document.createElement("style");
navCss.textContent = "#w2nav{position:fixed;left:8px;right:8px;bottom:calc(env(safe-area-inset-bottom,0px) + 8px);z-index:7;display:none;gap:6px;overflow-x:auto;padding:6px;background:rgba(8,14,26,.9);border:1px solid rgba(147,197,253,.42);border-radius:14px;-webkit-overflow-scrolling:touch}" +
  "#w2nav button{flex:0 0 auto;min-height:40px;padding:0 12px;border-radius:11px;border:1px solid rgba(147,197,253,.45);background:#16243b;color:#dbeafe;font:800 12.5px system-ui,sans-serif;white-space:nowrap;font-family:inherit}" +
  "#w2nav button:active{transform:scale(.96)}" +
  "body.w2nav #acts{bottom:calc(env(safe-area-inset-bottom,0px) + 76px)}" +
  "body.w2nav #dlg{bottom:calc(env(safe-area-inset-bottom,0px) + 76px)}";
document.head.appendChild(navCss);

/* ---------- saved choices (own keys, nothing of the dashboard is touched) ---------- */
function load(k, def){ try{ var v = JSON.parse(localStorage.getItem(k)); return v || def; }catch(e){ return def; } }
function save(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }
var look = load("w2-look", {skin:1, hair:0, hairCol:0, shirt:3, pants:1});
var prog = load("w2-prog", {airports:{}, routes:{}});
prog.ports = prog.ports || {}; prog.trade = prog.trade || {};

var SKIN = ["#f5d3b3","#e0ac84","#c68b5e","#9a6a43","#6b4528"];
var HAIRC = ["#1c1410","#4a2c17","#8a5a2b","#c9a15a","#a8321f","#6b7280"];
var SHIRT = ["#ef4444","#f97316","#eab308","#22c55e","#06b6d4","#3b82f6","#8b5cf6","#ec4899","#f8fafc","#334155"];
var PANTS = ["#1e293b","#1d4ed8","#4b5563","#78350f","#14532d"];
var HAIRN = ["قصير","طويل","طاقية","مفيش"];

/* ---------- input: keyboard + floating touch joystick ---------- */
var keys = {}, joy = {on:false, id:null, ox:0, oy:0, x:0, y:0};
addEventListener("keydown", function(e){
  var k = e.key.toLowerCase();
  if(["arrowup","arrowdown","arrowleft","arrowright"," "].indexOf(k) >= 0) e.preventDefault();
  keys[k] = true;
  if(k === "e" || k === " " || k === "enter"){ if(!uiOpen()) doAct(1); }
  if(k === "q"){ if(!uiOpen()) doAct(2); }
});
addEventListener("keyup", function(e){ keys[e.key.toLowerCase()] = false; });
addEventListener("blur", function(){ keys = {}; joy.on = false; });
cv.addEventListener("pointerdown", function(e){
  if(uiOpen()) return;
  if(joy.on) return;
  joy.on = true; joy.id = e.pointerId; joy.ox = e.clientX; joy.oy = e.clientY; joy.x = 0; joy.y = 0;
  try{ cv.setPointerCapture(e.pointerId); }catch(_){}
  tapT = {t: performance.now(), x: e.clientX, y: e.clientY, moved: false};
  tapTarget = null;
  ensureAudio();
});
cv.addEventListener("pointermove", function(e){
  if(!joy.on || e.pointerId !== joy.id) return;
  if(tapT && Math.hypot(e.clientX - tapT.x, e.clientY - tapT.y) > 12) tapT.moved = true;
  var dx = e.clientX - joy.ox, dy = e.clientY - joy.oy, R = 56, d = Math.hypot(dx, dy);
  if(d > R){ joy.ox += dx / d * (d - R); joy.oy += dy / d * (d - R); dx = dx / d * R; dy = dy / d * R; d = R; }
  joy.x = dx / R; joy.y = dy / R;
});
var tapT = null, tapTarget = null, view = {x: 0, y: 0, z: 1};
function endJoy(e){
  if(joy.on && e.pointerId === joy.id){
    joy.on = false; joy.x = joy.y = 0;
    if(tapT && !tapT.moved && performance.now() - tapT.t < 350 && e.type === "pointerup"){
      tapTarget = {x: view.x + (e.clientX - vw / 2) / view.z, y: view.y + (e.clientY - vh / 2) / view.z, t: 0};
    }
    tapT = null;
  }
}
cv.addEventListener("pointerup", endJoy); cv.addEventListener("pointercancel", endJoy);

/* ---------- tiny sound ---------- */
var AC = null;
function ensureAudio(){ try{ if(!AC) AC = new (window.AudioContext || window.webkitAudioContext)(); if(AC.state === "suspended") AC.resume(); }catch(e){} }
function blip(f, t, v, type){
  if(!AC) return;
  var o = AC.createOscillator(), g = AC.createGain(), n = AC.currentTime;
  o.type = type || "sine"; o.frequency.value = f; g.gain.setValueAtTime(v || .08, n);
  g.gain.exponentialRampToValueAtTime(.0001, n + t); o.connect(g); g.connect(AC.destination); o.start(n); o.stop(n + t);
}
function sGood(){ blip(660, .12); setTimeout(function(){ blip(880, .2); }, 110); }
function sBad(){ blip(220, .22, .07, "triangle"); }
function sTap(){ blip(520, .06, .05); }

/* ---------- drawing an avatar (player and people share it) ---------- */
function drawPerson(c, x, y, lk, face, step, s){
  s = s || 1;
  var sw = Math.sin(step) * 4 * s;
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = "rgba(0,0,0,.28)"; c.beginPath(); c.ellipse(0, 3, 13, 5, 0, 0, 7); c.fill();
  /* legs */
  c.fillStyle = PANTS[lk.pants % PANTS.length];
  c.fillRect(-7, -12, 6, 14 + sw * .6); c.fillRect(1, -12, 6, 14 - sw * .6);
  c.fillStyle = "#111827";
  c.fillRect(-7, 1 + sw * .6, 6, 3); c.fillRect(1, 1 - sw * .6, 6, 3);
  /* body */
  c.fillStyle = SHIRT[lk.shirt % SHIRT.length];
  rr(c, -10, -30, 20, 20, 6); c.fill();
  var sk = SKIN[lk.skin % SKIN.length];
  c.fillStyle = sk;
  c.fillRect(-14, -28, 4, 13 + sw * .4); c.fillRect(10, -28, 4, 13 - sw * .4);
  /* head */
  c.beginPath(); c.arc(0, -39, 10, 0, 7); c.fill();
  var hc = HAIRC[lk.hairCol % HAIRC.length], hs = lk.hair % 4;
  c.fillStyle = hc;
  if(hs === 0 || hs === 1){
    c.beginPath(); c.arc(0, -42, 10.4, Math.PI, 0); c.fill();
    if(face === "up"){ c.beginPath(); c.arc(0, -39, 10.4, 0, 7); c.fill(); }
    if(hs === 1){ c.fillRect(-11, -42, 4, 16); c.fillRect(7, -42, 4, 16); if(face === "up") c.fillRect(-10, -42, 20, 18); }
  }
  if(hs === 2){
    var cap = SHIRT[(lk.shirt + 4) % SHIRT.length];
    c.fillStyle = cap; c.beginPath(); c.arc(0, -42, 10.6, Math.PI, 0); c.fill();
    c.fillRect(face === "left" ? -17 : face === "right" ? 4 : -9, -43, face === "left" || face === "right" ? 13 : 18, 3);
    if(face === "up"){ c.beginPath(); c.arc(0, -39, 10.6, 0, 7); c.fill(); }
  }
  /* face */
  if(face !== "up"){
    c.fillStyle = "#111827";
    var ex = face === "left" ? -4 : face === "right" ? 4 : 0;
    if(face === "down"){ c.fillRect(-5, -40, 2.4, 3); c.fillRect(2.6, -40, 2.4, 3); }
    else { c.fillRect(ex + (face === "left" ? -2 : 1), -40, 2.4, 3); }
  }
  c.restore();
}
function rr(c, x, y, w, h, r){
  c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
}

/* ---------- geometry helpers ---------- */
function inPoly(px, py, p){
  var ins = false;
  for(var i = 0, j = p.length - 2; i < p.length; j = i, i += 2){
    var xi = p[i], yi = p[i + 1], xj = p[j], yj = p[j + 1];
    if(((yi > py) !== (yj > py)) && (px < (xj - xi) * (py - yi) / (yj - yi) + xi)) ins = !ins;
  }
  return ins;
}
function distSeg(px, py, ax, ay, bx, by){
  var dx = bx - ax, dy = by - ay, l = dx * dx + dy * dy, t = l ? ((px - ax) * dx + (py - ay) * dy) / l : 0;
  t = Math.max(0, Math.min(1, t)); return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}
function distPoly(px, py, p){
  var m = 1e9;
  for(var i = 0; i < p.length; i += 2){ var j = (i + 2) % p.length; m = Math.min(m, distSeg(px, py, p[i], p[i + 1], p[j], p[j + 1])); }
  return m;
}

/* ---------- scenes ---------- */
var scenes = {}, scene = null;
var P = {x: 200, y: 520, face: "down", step: 0, moving: false};
var cam = {x: 0, y: 0};
var talking = null;

/* ===== street ===== */
function buildStreet(){
  var S = {id: "street", name: "الشارع", W: 2700, H: 1000, solids: [], items: [], npcs: [], decor: []};
  var defs = [
    {x: 150,  side: "n", col: "#4f6ea8", name: "إنجليزي",   en: "English",      soon: "كتاب الوزارة، دروس الوحدة الأولى. البيت ده بيتجهز في الدفعة الجاية."},
    {x: 720,  side: "n", col: "#2f7d5b", name: "بيت الخريطة", en: "Social Studies", room: "map", door: true},
    {x: 1290, side: "n", col: "#8a5a9e", name: "فيزياء",    en: "Physics",      soon: "الوحدة الثانية. البيت ده بيتجهز في الدفعة الجاية."},
    {x: 1860, side: "n", col: "#b07a2a", name: "برمجة",     en: "React · Unit 17", soon: "الوحدة ١٧. البيت ده بيتجهز في الدفعة الجاية."},
    {x: 430,  side: "s", col: "#a8503f", name: "اقتصاد",    en: "Economics",    soon: "البيت ده بيتجهز في الدفعة الجاية."},
    {x: 1100, side: "s", col: "#3d8aa0", name: "رياضيات",   en: "Mathematics",  soon: "البيت ده بيتجهز في الدفعة الجاية."}
  ];
  defs.forEach(function(d){
    var w = 430, h = 270, y = d.side === "n" ? 70 : 660;
    var b = {x: d.x, y: y, w: w, h: h, col: d.col, name: d.name, en: d.en, side: d.side, room: d.room, soon: d.soon};
    S.solids.push({x: d.x, y: y, w: w, h: h});
    var dx = d.x + w / 2, dy = d.side === "n" ? y + h : y;
    b.door = {x: dx, y: dy};
    S.decor.push({t: "bld", b: b});
    var it = {x: dx, y: dy + (d.side === "n" ? 38 : -38), r: 70, label: d.room ? "ادخل " + d.name : "افتح الباب"};
    it.fn = function(){ if(b.room){ enter(b.room); } else { say(d.name + " · " + d.en, [d.soon]); } };
    S.items.push(it); (S.bmap = S.bmap || {})[d.name] = {b: b, it: it};
  });
  /* trees and lamps */
  for(var i = 0; i < 14; i++){
    var tx = 90 + i * 190, ty = (i % 2) ? 372 : 625;
    S.solids.push({x: tx - 10, y: ty - 10, w: 20, h: 20});
    S.decor.push({t: "tree", x: tx, y: ty});
  }
  /* people */
  S.npcs.push({x: 560, y: 450, name: "الكابتن سامي", look: {skin: 1, hair: 2, hairCol: 5, shirt: 8, pants: 0}, face: "down",
    lines: [
      "أنا طيار. مصر عندها مكانة رائدة في النقل الجوي في الشرق الأوسط.",
      "روح بيت الخريطة (ثاني بيت من الشمال). هناك خريطة مصر على الأرض، وتمشي عليها وتهبط على المطارات."
    ]});
  S.npcs.push({x: 1500, y: 560, name: "أبو كريم", look: {skin: 2, hair: 0, hairCol: 1, shirt: 2, pants: 3}, face: "left", walk: {x0: 1250, x1: 1900, sp: 34, dir: 1},
    lines: ["البيوت هنا كل واحد لمادة. دلوقتي بيت الخريطة بس هو اللي مفتوح."]});
  S.npcs.push({x: 2050, y: 440, name: "نادين", look: {skin: 0, hair: 1, hairCol: 3, shirt: 7, pants: 1}, face: "right", walk: {x0: 1700, x1: 2450, sp: 28, dir: -1},
    lines: ["عايز تغيّر شكلك؟ دوس على 👕 فوق.", "ممكن تلبس أي لون وتغيّر الشعر، وهيفضل محفوظ."]});
  S.cars = [{x: 100, y: 470, sp: 160, c: "#e11d48"}, {x: 1200, y: 470, sp: 120, c: "#0ea5e9"}, {x: 2200, y: 530, sp: -140, c: "#facc15"}, {x: 600, y: 530, sp: -110, c: "#10b981"}];
  S.spawn = {x: 700, y: 520};
  S.draw = drawStreet;
  scenes.street = S;
}

function drawStreet(t){
  var S = scene;
  cx.fillStyle = "#6f9a6a"; cx.fillRect(0, 0, S.W, S.H);
  /* pavement and road */
  cx.fillStyle = "#b9b4a6"; cx.fillRect(0, 340, S.W, 320);
  cx.fillStyle = "#3a3f4b"; cx.fillRect(0, 410, S.W, 180);
  cx.fillStyle = "#e5e7eb";
  for(var x = 0; x < S.W; x += 90) cx.fillRect(x, 497, 48, 6);
  cx.fillStyle = "rgba(0,0,0,.12)"; cx.fillRect(0, 340, S.W, 6); cx.fillRect(0, 654, S.W, 6);
  /* buildings */
  S.decor.forEach(function(d){
    if(d.t !== "bld") return;
    var b = d.b, n = b.side === "n";
    cx.fillStyle = "rgba(0,0,0,.25)"; cx.fillRect(b.x + 8, b.y + 10, b.w, b.h);
    cx.fillStyle = b.col; cx.fillRect(b.x, b.y, b.w, b.h);
    cx.fillStyle = "rgba(255,255,255,.12)"; cx.fillRect(b.x, b.y, b.w, 18);
    cx.fillStyle = "rgba(0,0,0,.18)";
    for(var wx = b.x + 30; wx < b.x + b.w - 60; wx += 90){ cx.fillRect(wx, n ? b.y + 40 : b.y + 70, 54, 40); }
    var dx = b.door.x, dy = b.door.y;
    cx.fillStyle = b.room ? "#fde68a" : "#3b2f1f";
    cx.fillRect(dx - 28, n ? dy - 62 : dy, 56, 62);
    cx.fillStyle = b.room ? "#92400e" : "#1f160c"; cx.fillRect(dx - 22, n ? dy - 56 : dy + 6, 44, 50);
    /* sign */
    cx.fillStyle = "rgba(10,14,24,.85)"; rr(cx, b.x + b.w / 2 - 110, n ? dy - 130 : dy + 80, 220, 52, 10); cx.fill();
    cx.fillStyle = "#fff"; cx.textAlign = "center"; cx.textBaseline = "middle";
    cx.font = "800 22px system-ui,sans-serif"; cx.fillText(b.name, b.x + b.w / 2, n ? dy - 112 : dy + 98);
    cx.font = "700 12px system-ui,sans-serif"; cx.fillStyle = b.room ? "#fde68a" : "#94a3b8";
    cx.fillText(b.room ? b.en + "  ·  مفتوح" : b.en + "  ·  قريبًا", b.x + b.w / 2, n ? dy - 90 : dy + 120);
    if(b.room){
      /* glowing mat at the door */
      cx.fillStyle = "rgba(253,230,138," + (0.25 + 0.15 * Math.sin(t * 3)) + ")";
      cx.beginPath(); cx.ellipse(dx, n ? dy + 30 : dy - 30, 60, 22, 0, 0, 7); cx.fill();
    }
  });
  S.decor.forEach(function(d){
    if(d.t !== "tree") return;
    cx.fillStyle = "rgba(0,0,0,.25)"; cx.beginPath(); cx.ellipse(d.x + 6, d.y + 12, 22, 9, 0, 0, 7); cx.fill();
    cx.fillStyle = "#5b3a1e"; cx.fillRect(d.x - 4, d.y - 4, 8, 16);
    cx.fillStyle = "#2f6b3b"; cx.beginPath(); cx.arc(d.x, d.y - 16, 22, 0, 7); cx.fill();
    cx.fillStyle = "#3f8a4d"; cx.beginPath(); cx.arc(d.x - 6, d.y - 22, 12, 0, 7); cx.fill();
  });
  /* cars */
  S.cars.forEach(function(c){
    cx.fillStyle = "rgba(0,0,0,.3)"; cx.fillRect(c.x - 36, c.y + 14, 76, 8);
    cx.fillStyle = c.c; rr(cx, c.x - 38, c.y - 14, 76, 30, 8); cx.fill();
    cx.fillStyle = "rgba(190,230,255,.85)"; cx.fillRect(c.sp > 0 ? c.x + 4 : c.x - 24, c.y - 10, 20, 22);
  });
}

/* ===== the map room: the floor is the map of Egypt ===== */
var MW = 1400, MX0 = 300, MY0 = 300, MROOM = {W: 2000, H: 1846};
function mp(nx, ny){ return [MX0 + nx * MW, MY0 + ny * MW]; }
var GC = {"الدلتا":"#4f8a5a","الساحل":"#8a7d50","القاهرة الكبرى":"#a8843a","القناة":"#7a62a0","سيناء":"#9a6046","الصعيد":"#6aa04c","الصحراء الشرقية":"#6b8a78","الصحراء الغربية":"#8a9a5a"};
var regs = [];
function prepRegions(){
  regs = E.regions.map(function(r){
    var p = [], cxs = 0, cys = 0, n = r.r.length / 2, ar = 0;
    for(var i = 0; i < r.r.length; i += 2){ var q = mp(r.r[i], r.r[i + 1]); p.push(q[0], q[1]); cxs += q[0]; cys += q[1]; }
    for(var k = 0; k < p.length; k += 2){ var m = (k + 2) % p.length; ar += p[k] * p[m + 1] - p[m] * p[k + 1]; }
    return {n: r.n, ar: r.ar, cap: r.cap, g: r.g, p: p, cx: cxs / n, cy: cys / n, area: Math.abs(ar) / 2};
  });
}
function regionAt(x, y){ for(var i = 0; i < regs.length; i++){ if(inPoly(x, y, regs[i].p)) return regs[i]; } return null; }
function regByName(n){ for(var i = 0; i < regs.length; i++){ if(regs[i].n === n) return regs[i]; } return null; }

function buildMap(){
  var S = {id: "map", name: "بيت الخريطة", W: MROOM.W, H: MROOM.H, solids: [], items: [], npcs: [], pins: []};
  S.spawn = {x: 330, y: 1700};
  S.items.push({x: 200, y: 1790, r: 90, label: "اخرج للشارع", alt: true, fn: function(){ leave(); }});
  S.npcs.push({x: 430, y: 1690, name: "أبلة منى", look: {skin: 0, hair: 1, hairCol: 1, shirt: 4, pants: 2}, face: "right",
    talk: function(){ teacherTalk(); }});
  S.draw = drawMap;
  scenes.map = S;
}

function drawMap(t){
  var S = scene;
  cx.fillStyle = "#12304a"; cx.fillRect(0, 0, S.W, S.H);
  cx.fillStyle = "rgba(255,255,255,.04)";
  for(var y = 40; y < S.H; y += 60) cx.fillRect(0, y + Math.sin(t + y) * 4, S.W, 3);
  var tgt = mission && mission.type === "airports" && mission.cur ? regByName(mission.cur.reg) : null;
  var hint = tgt && mission.hintUntil > t;
  var under = regionAt(P.x, P.y);
  for(var i = 0; i < regs.length; i++){
    var r = regs[i], p = r.p, on = under === r;
    cx.beginPath();
    for(var k = 0; k < p.length; k += 2){ if(k) cx.lineTo(p[k], p[k + 1]); else cx.moveTo(p[k], p[k + 1]); }
    cx.closePath();
    cx.fillStyle = GC[r.g] || "#5a7a5a"; cx.fill();
    if(on){ cx.fillStyle = "rgba(253,230,138,.28)"; cx.fill(); }
    cx.strokeStyle = "rgba(240,248,255,.7)"; cx.lineWidth = 2; cx.stroke();
  }
  function line(arr, w){
    cx.beginPath();
    for(var k = 0; k < arr.length; k += 2){ var q = mp(arr[k], arr[k + 1]); if(k) cx.lineTo(q[0], q[1]); else cx.moveTo(q[0], q[1]); }
    cx.strokeStyle = "rgba(120,200,240,.95)"; cx.lineWidth = w; cx.lineCap = "round"; cx.lineJoin = "round"; cx.stroke();
  }
  line(E.nile, 7); line(E.nileD, 5); line(E.nileM, 5);
  if(hint){
    var a = 0.5 + 0.4 * Math.sin(t * 8);
    cx.beginPath();
    for(var h = 0; h < tgt.p.length; h += 2){ if(h) cx.lineTo(tgt.p[h], tgt.p[h + 1]); else cx.moveTo(tgt.p[h], tgt.p[h + 1]); }
    cx.closePath(); cx.strokeStyle = "rgba(253,224,71," + a + ")"; cx.lineWidth = 6; cx.stroke();
    cx.fillStyle = "rgba(253,224,71," + (a * .35) + ")"; cx.fill();
  }
  /* names: the big governorates always, small ones when you are near */
  cx.textAlign = "center"; cx.textBaseline = "middle";
  for(var j = 0; j < regs.length; j++){
    var rg = regs[j], near = Math.hypot(P.x - rg.cx, P.y - rg.cy) < 120;
    if(rg.area < 14000 && !near) continue;
    var big = rg.area > 14000;
    cx.font = "800 " + (big ? 22 : 15) + "px system-ui,sans-serif";
    cx.lineWidth = 4; cx.strokeStyle = "rgba(6,12,20,.8)"; cx.strokeText(rg.ar, rg.cx, rg.cy);
    cx.fillStyle = "#fff"; cx.fillText(rg.ar, rg.cx, rg.cy);
  }
  /* sea labels */
  cx.font = "800 26px system-ui,sans-serif"; cx.fillStyle = "rgba(180,220,255,.5)";
  cx.fillText("البحر المتوسط", 760, 190);
  cx.save(); cx.translate(1745, 1000); cx.rotate(Math.PI / 2.2); cx.fillText("البحر الأحمر", 0, 0); cx.restore();
  /* landed pins */
  scene.pins.forEach(function(pn){
    cx.fillStyle = "#fde047"; cx.beginPath(); cx.arc(pn.x, pn.y, 9, 0, 7); cx.fill();
    cx.strokeStyle = "#78350f"; cx.lineWidth = 3; cx.stroke();
    cx.font = "800 15px system-ui,sans-serif"; cx.lineWidth = 4; cx.strokeStyle = "rgba(6,12,20,.9)";
    var pt = (pn.type === "ports" ? "⚓ " : "✈ ") + pn.t; cx.strokeText(pt, pn.x, pn.y - 20); cx.fillStyle = pn.type === "ports" ? "#7dd3fc" : "#fde047"; cx.fillText(pt, pn.x, pn.y - 20);
  });
  /* flight gates around the map */
  var showGates = mission && mission.type === "routes", showPads = mission && mission.type === "trade";
  D.routes.concat(D.pads).forEach(function(g){
    var isPad = !!g.sub, show = isPad ? showPads : showGates;
    var on = show && (isPad ? mission.cur.kind === g.id : mission.cur === g);
    var pulse = on ? 6 * Math.sin(t * 6) : 0;
    cx.fillStyle = show ? (isPad ? "rgba(251,191,36,.30)" : "rgba(56,189,248,.28)") : "rgba(56,189,248,.14)";
    cx.beginPath(); cx.arc(g.gate[0], g.gate[1], 78 + pulse, 0, 7); cx.fill();
    cx.strokeStyle = "rgba(125,211,252,.9)"; cx.lineWidth = 4; cx.setLineDash([12, 10]); cx.stroke(); cx.setLineDash([]);
    cx.font = "800 20px system-ui,sans-serif"; cx.fillStyle = "#e0f2fe"; cx.strokeStyle = "rgba(6,12,20,.9)"; cx.lineWidth = 4;
    var lab = g.ar.length > 14 ? "عواصم عربية وإسلامية" : g.ar;
    cx.strokeText(lab, g.gate[0], g.gate[1] - 108); cx.fillText(lab, g.gate[0], g.gate[1] - 108);
    cx.font = "700 14px system-ui,sans-serif"; cx.fillStyle = "#7dd3fc"; cx.fillText((isPad ? "📦 " : "✈ ") + g.en + (isPad ? " · " + g.sub : ""), g.gate[0], g.gate[1] - 86);
  });
  /* compass */
  cx.font = "800 18px system-ui,sans-serif"; cx.fillStyle = "rgba(255,255,255,.55)"; cx.fillText("شمال ↑", 1000, 24);
  /* exit mat */
  cx.fillStyle = "rgba(253,230,138,.35)"; cx.beginPath(); cx.ellipse(200, 1790, 80, 30, 0, 0, 7); cx.fill();
  cx.font = "800 16px system-ui,sans-serif"; cx.fillStyle = "#fde68a"; cx.fillText("باب الخروج", 200, 1814);
}

/* ---------- movement and collision ---------- */
function blocked(x, y){
  var r = 11;
  if(x < r || y < r + 30 || x > scene.W - r || y > scene.H - r) return true;
  var S = scene.solids;
  for(var i = 0; i < S.length; i++){
    var s = S[i];
    if(x + r > s.x && x - r < s.x + s.w && y + 4 > s.y && y - 14 < s.y + s.h) return true;
  }
  for(var j = 0; j < scene.npcs.length; j++){
    var n = scene.npcs[j]; if(Math.hypot(x - n.x, (y - n.y) * 1.2) < 20) return true;
  }
  return false;
}
function updatePlayer(dt){
  var dx = 0, dy = 0;
  if(keys.arrowleft || keys.a) dx -= 1; if(keys.arrowright || keys.d) dx += 1;
  if(keys.arrowup || keys.w) dy -= 1; if(keys.arrowdown || keys.s) dy += 1;
  if(joy.on && Math.hypot(joy.x, joy.y) > .12){ dx += joy.x; dy += joy.y; }
  var m = Math.hypot(dx, dy);
  if(m > .08) tapTarget = null;
  if(tapTarget && m <= .08){
    var tx2 = tapTarget.x - P.x, ty2 = tapTarget.y - P.y, td = Math.hypot(tx2, ty2);
    if(td < 8 || tapTarget.t > 6){ tapTarget = null; }
    else { dx = tx2 / td; dy = ty2 / td; m = 1; tapTarget.t += dt; var bx = P.x, by = P.y; tapTarget.bx = bx; tapTarget.by = by; }
  }
  P.moving = false;
  if(m > .08){
    if(m > 1){ dx /= m; dy /= m; m = 1; }
    var sp = (scene.id === "map" ? 330 : 240) * m;
    var nx = P.x + dx / m * sp * dt, ny = P.y + dy / m * sp * dt;
    if(!blocked(nx, P.y)) P.x = nx;
    if(!blocked(P.x, ny)) P.y = ny;
    if(tapTarget && Math.hypot(P.x - tapTarget.bx, P.y - tapTarget.by) < 0.2) tapTarget = null;
    P.moving = true; P.step += dt * 11;
    P.face = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? "left" : "right") : (dy < 0 ? "up" : "down");
  }
}
function updateNpcs(dt){
  scene.npcs.forEach(function(n){
    if(n.walk && talking !== n){
      var w = n.walk; n.x += w.dir * w.sp * dt;
      if(n.x > w.x1){ w.dir = -1; } if(n.x < w.x0){ w.dir = 1; }
      n.face = w.dir > 0 ? "right" : "left"; n.step = (n.step || 0) + dt * 8;
    }
  });
  if(scene.cars) scene.cars.forEach(function(c){ c.x += c.sp * dt; if(c.x > scene.W + 100) c.x = -100; if(c.x < -100) c.x = scene.W + 100; });
}

/* ---------- interaction ---------- */
var act1 = $("act1"), act2 = $("act2"), cur1 = null, cur2 = null;
function nearestItem(){
  var best = null, bd = 1e9;
  scene.items.forEach(function(it){ var d = Math.hypot(P.x - it.x, P.y - it.y); if(d < it.r && d < bd){ bd = d; best = it; } });
  var np = null, nd = 1e9;
  scene.npcs.forEach(function(n){ var d = Math.hypot(P.x - n.x, P.y - n.y); if(d < 74 && d < nd){ nd = d; np = n; } });
  return {item: best, npc: np, bd: bd, nd: nd};
}
function refreshActs(){
  var r = nearestItem(), a = null, b = null;
  if(mission && scene.id === "map" && !uiOpen()){
    var mt = MT[mission.type];
    if(mt.kind === "land") a = {label: mt.btn, fn: landHere};
    else { var g = gateAt(); if(g) a = {label: mt.btn, fn: function(){ arriveGate(g); }}; }
  }
  if(r.npc && (!r.item || r.nd < r.bd)){
    var cand = {label: "اتكلم مع " + r.npc.name, fn: function(){ talkTo(r.npc); }};
    if(a) b = cand; else a = cand;
  } else if(r.item){
    var cand2 = {label: r.item.label, fn: r.item.fn};
    if(a || r.item.alt) { if(!b) b = cand2; } else a = cand2;
  }
  cur1 = a; cur2 = b;
  if(uiOpen()){ cur1 = cur2 = null; }
  setBtn(act1, a); setBtn(act2, b);
}
function setBtn(el, a){
  if(!a){ el.classList.add("hidden"); return; }
  el.classList.remove("hidden"); if(el.textContent !== a.label) el.textContent = a.label;
}
function doAct(n){ var a = n === 1 ? cur1 : cur2; if(a){ sTap(); a.fn(); } }
act1.addEventListener("click", function(){ ensureAudio(); doAct(1); });
act2.addEventListener("click", function(){ ensureAudio(); doAct(2); });

function uiOpen(){ return $("dlg").classList.contains("on") || $("card").classList.contains("on") || $("cust").classList.contains("on"); }

/* dialog: lines then optional choices */
function say(name, lines, choices, onEnd){
  var i = 0, d = $("dlg");
  function show(){
    var last = i >= lines.length - 1;
    var html = '<div class="dn">' + name + '</div><div class="dt">' + lines[i] + '</div><div class="dc">';
    if(!last) html += '<button class="dnext" data-n="1">التالي</button>';
    else if(choices && choices.length){ choices.forEach(function(c, k){ html += '<button data-c="' + k + '">' + c.t + '</button>'; }); }
    else html += '<button class="dnext" data-x="1">تمام</button>';
    html += '</div>';
    d.innerHTML = html; d.classList.add("on");
  }
  d.onclick = function(e){
    var b = e.target.closest("button"); if(!b) return;
    sTap();
    if(b.dataset.n){ i++; show(); return; }
    d.classList.remove("on"); talking = null;
    if(b.dataset.c){ choices[+b.dataset.c].fn(); }
    else if(onEnd) onEnd();
  };
  show();
}
function talkTo(n){
  talking = n;
  if(n.talk){ n.talk(); return; }
  say(n.name, n.lines);
}
function toast(msg){
  var t = $("toast"); t.textContent = msg; t.style.display = "block";
  clearTimeout(toast.t); toast.t = setTimeout(function(){ t.style.display = "none"; }, 1800);
}

/* ---------- scene changes ---------- */
var lastStreet = null;
function go(id, spawn, after){
  var f = $("fade"); f.classList.add("on");
  setTimeout(function(){
    tapTarget = null; scene = scenes[id]; P.x = spawn.x; P.y = spawn.y; cam.x = P.x; cam.y = P.y; snapCam = true;
    $("place").textContent = scene.name;
    if(after) after();
    navChips();
    setTimeout(function(){ f.classList.remove("on"); }, 60);
  }, 260);
}
function enter(room){
  lastStreet = {x: P.x, y: P.y + (P.y < 500 ? 20 : -20)};
  go(room, scenes[room].spawn, function(){
    mission = null; renderMission();
    /* on a phone the room is wider than the screen: land him at a bench, not on an empty floor */
    if(innerWidth < 620){
      var sc = scenes[room];
      var st = (sc.items || []).filter(function(it){ return it.label && !it.alt && !it.k; })[0];
      if(st){ P.x = st.x; P.y = Math.min(sc.H - 16, st.y + 66); cam.x = P.x; cam.y = P.y; snapCam = true; }
    }
  });
}
function leave(){ var s = lastStreet || scenes.street.spawn; mission = null; renderMission();
  go("street", s, function(){
    /* on a phone, come out of a house facing the row of doors */
    if(innerWidth < 620){ P.x = 720; P.y = 520; cam.x = P.x; cam.y = P.y; snapCam = true; }
  });
}

/* ---------- phone: a one-line strip of what this place has, so it never reads as empty ---------- */
var navEl = null;
function navChips(){
  if(!navEl){ navEl = document.createElement("div"); navEl.id = "w2nav"; document.body.appendChild(navEl); }
  var items = (scene.items || []).filter(function(it){ return it.label && !it.k; });
  if(!(innerWidth < 620) || !items.length || items.length > 12){
    navEl.style.display = "none"; document.body.classList.remove("w2nav"); return;
  }
  navEl.style.display = "flex"; document.body.classList.add("w2nav");
  navEl.innerHTML = "";
  items.forEach(function(it){
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = String(it.label).replace(/^ادخل /, "");
    b.onclick = function(e){ if(e && e.stopPropagation) e.stopPropagation(); goTo(it); };
    navEl.appendChild(b);
  });
}
function goTo(it){
  var f = $("fade"); f.classList.add("on");
  setTimeout(function(){
    P.x = it.x; P.y = Math.min(scene.H - 12, it.y + 56); cam.x = P.x; cam.y = P.y; snapCam = true;
    setTimeout(function(){ f.classList.remove("on"); }, 60);
    try{ if(it.fn) it.fn(); }catch(e){}
  }, 260);
}

/* ---------- missions ---------- */
var mission = null;
var L10 = D.lessons.s5l10;
function lessonTitle(){
  try{
    var s = window.LESSONS.subjects.filter(function(x){ return x.id === "social"; })[0];
    var u = s.units.filter(function(x){ return x.id === "s5"; })[0];
    var l = u.lessons.filter(function(x){ return x.id === "s5l10"; })[0];
    return l ? l.en : L10.en;
  }catch(e){ return L10.en; }
}
function shuffle(a){ a = a.slice(); for(var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
/* mission kinds: "land" = walk to a governorate and press the button; "gate" = walk onto a pad and press the button */
var MT = {
  airports: {kind: "land", title: "المطارات", list: function(){ return D.airports; }, key: "airports", btn: "اهبط هنا ✈", pin: "✈ ",
    prompt: function(c){ return "اهبط على مطار " + c.ar; }},
  ports: {kind: "land", title: "الموانئ", list: function(){ return D.ports; }, key: "ports", btn: "ارسي هنا ⚓", pin: "⚓ ",
    prompt: function(c){ return c.q; }},
  routes: {kind: "gate", title: "خطوط الرحلات", list: function(){ return D.routes; }, key: "routes", btn: "وصّل الرحلة ✈",
    prompt: function(c){ return "طيارة مصر للطيران رايحة: " + c.ar + " (" + c.en + ")"; }},
  trade: {kind: "gate", title: "الصادرات والواردات", list: function(){ return D.trade; }, key: "trade", btn: "سلّم الشحنة 📦",
    prompt: function(c){ return "الشحنة دي: " + c.ar + " (" + c.en + "). صادرات ولا واردات؟ وصّلها للمنصة الصح"; }}
};
function gatesFor(type){ return type === "routes" ? D.routes : type === "trade" ? D.pads : []; }

function doneCount(type){ return MT[type].list().filter(function(a){ return prog[MT[type].key][a.id]; }).length; }
function teacherTalk(){
  function lab(ic, name, type){ var n = MT[type].list().length; return ic + " " + name + " (" + AR(doneCount(type)) + "/" + AR(n) + ")"; }
  say("أبلة منى", [
    "أهلًا. الخريطة اللي تحت رجلك هي مصر. درس النقل الجوي والموانئ والتجارة الخارجية (الدرس ١٠، دليل الطالب ص٤١–٤٣) هنشتغله بالمشي على الخريطة.",
    "اختار مهمة:"
  ], [
    {t: lab("✈", "المطارات العشرة", "airports"), fn: function(){ startMission("airports"); }},
    {t: lab("🌍", "خطوط الرحلات", "routes"), fn: function(){ startMission("routes"); }},
    {t: lab("⚓", "الموانئ", "ports"), fn: function(){ startMission("ports"); }},
    {t: lab("📦", "الصادرات والواردات", "trade"), fn: function(){ startMission("trade"); }}
  ]);
}
function startMission(type){
  var m = MT[type], key = m.key;
  var todo = m.list().filter(function(a){ return !prog[key][a.id]; });
  if(!todo.length){ prog[key] = {}; save("w2-prog", prog); if(m.kind === "land") scene.pins = scene.pins.filter(function(p){ return p.type !== type; }); todo = m.list().slice(); }
  tapTarget = null;
  mission = {type: type, queue: shuffle(todo), total: m.list().length, hintUntil: 0};
  mission.cur = mission.queue[0];
  renderMission();
  toast(m.kind === "land" ? "تمشي على الخريطة بالجويستيك أو بلمسة على الشاشة" : (type === "routes" ? "اطلع بره حدود مصر ناحية الاتجاه المطلوب" : "امشي للمنصة على يسار الخريطة"));
}
function renderMission(){
  var el = $("mission");
  if(!mission){ el.classList.remove("on"); el.innerHTML = ""; return; }
  var m = MT[mission.type], done = mission.total - mission.queue.length;
  el.innerHTML = '<div class="mt">المهمة: ' + m.title + ' (الدرس ١٠)</div><div class="mq">' + m.prompt(mission.cur) + '</div>' +
    '<div class="mr"><span>' + AR(done) + ' من ' + AR(mission.total) + ' · ' + L10.ref + '</span></div>' +
    '<div class="mb">' + (m.kind === "land" ? '<button class="sm" id="mhint">تلميح</button>' : '') +
    '<button class="sm" id="mstop">وقّف المهمة</button></div>';
  el.classList.add("on");
  var h = $("mhint"); if(h) h.onclick = function(){
    var rg = regByName(mission.cur.reg); mission.hintUntil = nowT + 5;
    toast("هو في محافظة " + rg.ar + " (بتلمع على الخريطة)");
  };
  $("mstop").onclick = function(){ mission = null; renderMission(); };
}

function terms(list){
  return '<div class="terms">' + list.map(function(x){ return '<span><b>' + x[0] + '</b> · ' + x[1] + '</span>'; }).join("") + '</div>';
}
function card(kind, title, body, buttons){
  var c = $("card"); c.className = "on " + (kind || "");
  c.querySelector(".cb").innerHTML = '<h3>' + title + '</h3>' + body +
    '<div class="row">' + buttons.map(function(b, i){ return '<button class="' + (b.g ? "g" : "") + '" data-i="' + i + '">' + b.t + '</button>'; }).join("") + '</div>';
  c.onclick = function(e){
    var b = e.target.closest("button"); if(!b) return; sTap();
    c.className = ""; var f = buttons[+b.dataset.i].fn; if(f) f();
  };
}
var REFLINE = function(){ return '<div class="ref">📖 ' + L10.ar + ' · ' + lessonTitle() + '<br>' + L10.ref + '</div>'; };

/* what to offer after a mission is finished */
var NEXT = {airports: "routes", routes: "ports", ports: "trade", trade: "airports"};
var NEXTN = {airports: "خطوط الرحلات", routes: "الموانئ", ports: "الصادرات والواردات", trade: "المطارات"};
function finishButtons(type){
  return [{t: NEXTN[type], fn: function(){ startMission(NEXT[type]); }}, {t: "كمّل مشي", g: 1, fn: function(){ mission = null; renderMission(); }}];
}
var SUMMARY = {
  airports: '<p>خلصت المطارات العشرة اللي في الدليل: القاهرة القديم والجديد، الإسكندرية، مرسى مطروح، العريش، بور سعيد، المنيا، الخارجة، الغردقة، الأقصر، أسوان.</p><p>ومصر ليها مكانة رائدة في النقل الجوي في الشرق الأوسط، وأسطولها من الأسبق في المنطقة.</p>' + terms([["Fleet", "الأسطول الجوي، طائرات الشركة"]]),
  routes: '<p>كده عرفت الخمس اتجاهات: أوروبا، العالم الجديد، الشرق الأقصى، أفريقيا، وعواصم الدول العربية والإسلامية (برحلات مكثفة).</p>',
  ports: '<p>الإسكندرية الميناء الرئيسي (٤٨ رصيفًا)، والسويس وبور سعيد موانئ أخرى، ودمياط الجديد اتعمل لتخفيف الضغط عن الإسكندرية، ونويبع للعابرين من الأردن والعراق والكويت والسعودية عبر العقبة.</p>',
  trade: '<p>التجارة الخارجية = صادرات + واردات. والفرق بينهم هو <b>الميزان التجاري</b>:</p><p style="direction:ltr;text-align:center;font-weight:800">Trade balance = Exports − Imports</p><p>لو الصادرات أكبر من الواردات يبقى الميزان في صالح الدولة، والعكس صحيح.</p>' + terms([["Trade balance", "الميزان التجاري، الفرق بين قيمة الصادرات وقيمة الواردات"], ["Exports", "الصادرات، ما تبيعه الدولة للخارج"], ["Imports", "الواردات، ما تشتريه الدولة من الخارج"]])
};
function succeed(type, title, body){
  var last = mission.queue.length === 0;
  if(last){ card("good", "✔ " + title + " (خلصت كلها)", body + SUMMARY[type] + REFLINE(), finishButtons(type)); }
  else { card("good", "✔ " + title, body + REFLINE(), [{t: "اللي بعده", fn: function(){ mission.cur = mission.queue[0]; renderMission(); }}]); }
}

function landHere(){
  if(!mission || MT[mission.type].kind !== "land") return;
  var type = mission.type, tg = mission.cur; if(!tg) return; var rg = regByName(tg.reg);
  var ok = inPoly(P.x, P.y, rg.p) || distPoly(P.x, P.y, rg.p) < 16;
  var at = regionAt(P.x, P.y);
  if(ok){
    sGood();
    prog[MT[type].key][tg.id] = true; save("w2-prog", prog);
    scene.pins.push({x: rg.cx, y: rg.cy + (type === "ports" ? 14 : 0), t: tg.ar.split(" ")[0], type: type});
    mission.queue.shift();
    var body;
    if(type === "airports"){
      body = '<p>مطار ' + tg.ar + ' في محافظة <b>' + rg.ar + '</b> (' + rg.g + '). ' + (tg.id === "cairo" ? "الدليل بيقول مطار القاهرة القديم والجديد." : "") + '</p>' +
        '<p>الدليل بيعدّه من أكبر المطارات المصرية، وكلها صالحة لاستقبال الملاحة الجوية.</p>' + terms([["Airport", "مطار"]]);
    } else {
      body = '<p>ميناء ' + tg.ar + ' في محافظة <b>' + rg.ar + '</b> (' + rg.g + ').</p><p>' + tg.why + '</p>' + terms([["Port", "ميناء"]]);
    }
    succeed(type, type === "airports" ? "صح" : "صح، الميناء ده", body);
  } else {
    sBad();
    var where = at ? "أنت دلوقتي في محافظة <b>" + at.ar + "</b>." : "أنت بره حدود مصر (بحر أو دولة مجاورة).";
    var dxm = rg.cx - P.x, dym = rg.cy - P.y, dir = [];
    if(Math.abs(dym) > 60) dir.push(dym < 0 ? "شمال" : "جنوب");
    if(Math.abs(dxm) > 60) dir.push(dxm < 0 ? "غرب" : "شرق");
    var what = type === "airports" ? "مطار " + tg.ar : "ميناء " + tg.ar;
    card("bad", "لسه، حاول تاني",
      '<p>' + where + '</p><p>' + what + ' في محافظة ' + rg.ar + (dir.length ? "، ناحية ال" + dir.join(" و") + " منك." : ".") + '</p>' + REFLINE(),
      [{t: "كمّل مشي", fn: null}, {t: "تلميح", g: 1, fn: function(){ mission.hintUntil = nowT + 5; }}]);
  }
}

function gateAt(){
  if(!mission) return null;
  var L = gatesFor(mission.type);
  for(var i = 0; i < L.length; i++){ var g = L[i]; if(Math.hypot(P.x - g.gate[0], P.y - g.gate[1]) < 82) return g; }
  return null;
}
function arriveGate(g){
  var type = mission.type, tg = mission.cur;
  if(type === "routes"){
    if(g === tg){
      sGood(); prog.routes[g.id] = true; save("w2-prog", prog); mission.queue.shift();
      succeed("routes", g.ar, '<p>' + g.why + '</p>' + terms([["Route", "خط الرحلة"]]));
    } else {
      sBad();
      card("bad", "دي رحلة ثانية",
        '<p>البوابة دي رايحة <b>' + g.ar + '</b> (' + g.en + '). المطلوب: <b>' + tg.ar + '</b>.</p><p>' + g.why + '</p>' + REFLINE(), [{t: "كمّل طيران", fn: null}]);
    }
  } else if(type === "trade"){
    if(g.id === tg.kind){
      sGood(); prog.trade[tg.id] = true; save("w2-prog", prog); mission.queue.shift();
      var nm = tg.kind === "exp" ? "صادرات" : "واردات";
      succeed("trade", tg.ar + ": " + nm, '<p>' + tg.why + '</p>' + terms(tg.kind === "exp" ? [["Exports", "الصادرات، ما تبيعه الدولة للخارج"]] : [["Imports", "الواردات، ما تشتريه الدولة من الخارج"]]));
    } else {
      sBad();
      card("bad", "جرّب المنصة التانية",
        '<p>المنصة دي <b>' + g.ar + '</b> (' + g.en + ') يعني ' + g.sub + '.</p><p>' + tg.ar + ' (' + tg.en + ') ' + (tg.kind === "exp" ? "حاجة مصر بتبيعها للخارج" : "حاجة مصر بتشتريها من الخارج") + '. الدليل ص٤١–٤٣ بيقسم السلع كده.</p>' + REFLINE(), [{t: "كمّل مشي", fn: null}]);
    }
  }
}

/* ---------- customize ---------- */
var pv = null;
function openCust(){
  var c = $("cust"); c.classList.add("on");
  function row(lbl, key, arr, kind){
    var h = '<div class="opt"><label>' + lbl + '</label><div class="sw">';
    arr.forEach(function(v, i){
      h += '<button data-k="' + key + '" data-i="' + i + '" class="' + (look[key] === i ? "sel" : "") + '" style="background:' + (kind === "txt" ? "#1e293b" : v) + '">' + (kind === "txt" ? v : "") + '</button>';
    });
    return h + '</div></div>';
  }
  c.querySelector(".cb").innerHTML = '<h3>شكلي</h3><canvas id="pvc" width="200" height="190"></canvas>' +
    row("لون البشرة", "skin", SKIN) + row("الشعر", "hair", HAIRN, "txt") + row("لون الشعر", "hairCol", HAIRC) +
    row("القميص", "shirt", SHIRT) + row("البنطلون", "pants", PANTS) + '<button class="done" id="cdone">تمام</button>';
  function paint(){
    var p = $("pvc").getContext("2d"); p.clearRect(0, 0, 200, 190); drawPerson(p, 100, 165, look, "down", 0, 3);
  }
  paint();
  c.onclick = function(e){
    var b = e.target.closest("button"); if(!b) return;
    if(b.id === "cdone"){ c.classList.remove("on"); save("w2-look", look); return; }
    look[b.dataset.k] = +b.dataset.i; save("w2-look", look); sTap();
    var sib = b.parentNode.children; for(var i = 0; i < sib.length; i++) sib[i].classList.remove("sel"); b.classList.add("sel"); paint();
  };
}
$("bcust").addEventListener("click", function(){ ensureAudio(); openCust(); });

/* ---------- render ---------- */
var snapCam = true, nowT = 0, zoom = 1, vw = 0, vh = 0, dpr = 1;
function resize(){
  dpr = Math.min(2, window.devicePixelRatio || 1);
  vw = innerWidth; vh = innerHeight;
  cv.width = Math.round(vw * dpr); cv.height = Math.round(vh * dpr);
}
addEventListener("resize", resize); resize();

function render(t){
  zoom = vw < vh ? vw / (scene.id === "map" ? 640 : 480) : vh / (scene.id === "map" ? 860 : 560);
  var tx = P.x, ty = P.y - 20;
  if(snapCam){ cam.x = tx; cam.y = ty; snapCam = false; }
  cam.x += (tx - cam.x) * Math.min(1, 6 * frameDt); cam.y += (ty - cam.y) * Math.min(1, 6 * frameDt);
  var halfW = vw / zoom / 2, halfH = vh / zoom / 2;
  var cxp = Math.max(halfW, Math.min(scene.W - halfW, cam.x)), cyp = Math.max(halfH, Math.min(scene.H - halfH, cam.y));
  if(scene.W < halfW * 2) cxp = scene.W / 2; if(scene.H < halfH * 2) cyp = scene.H / 2;
  cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  cx.fillStyle = "#05080f"; cx.fillRect(0, 0, vw, vh);
  view.x = cxp; view.y = cyp; view.z = zoom;
  cx.save();
  cx.translate(vw / 2, vh / 2); cx.scale(zoom, zoom); cx.translate(-cxp, -cyp);
  scene.draw(t);
  /* people, sorted by depth */
  var list = scene.npcs.map(function(n){ return {y: n.y, n: n}; });
  list.push({y: P.y, p: 1});
  list.sort(function(a, b){ return a.y - b.y; });
  list.forEach(function(o){
    if(o.p){ drawPerson(cx, P.x, P.y, look, P.face, P.moving ? P.step : 0); }
    else {
      var n = o.n; drawPerson(cx, n.x, n.y, n.look, n.face || "down", n.walk && talking !== n ? (n.step || 0) : 0);
      cx.font = "800 12px system-ui,sans-serif"; cx.textAlign = "center"; cx.fillStyle = "#fff";
      cx.lineWidth = 3; cx.strokeStyle = "rgba(6,12,20,.85)"; cx.strokeText(n.name, n.x, n.y - 60); cx.fillText(n.name, n.x, n.y - 60);
    }
  });
  if(tapTarget){ cx.strokeStyle = "rgba(253,230,138,.9)"; cx.lineWidth = 3; cx.beginPath(); cx.arc(tapTarget.x, tapTarget.y, 10 + 3 * Math.sin(t * 8), 0, 7); cx.stroke(); }
  /* item rings for doors / exits when near */
  scene.items.forEach(function(it){
    var d = Math.hypot(P.x - it.x, P.y - it.y);
    if(d < it.r){ cx.strokeStyle = "rgba(253,230,138,.8)"; cx.lineWidth = 3; cx.beginPath(); cx.arc(it.x, it.y, 18 + 3 * Math.sin(t * 6), 0, 7); cx.stroke(); }
  });
  cx.restore();
  /* night tint from the real clock (street only) */
  if(scene.id === "street"){
    var hr = new Date().getHours();
    var dark = hr >= 19 || hr < 5 ? .38 : (hr >= 17 ? .16 : 0);
    if(dark){ cx.fillStyle = "rgba(8,14,40," + dark + ")"; cx.fillRect(0, 0, vw, vh); }
  }
  /* joystick */
  if(joy.on){
    cx.fillStyle = "rgba(255,255,255,.10)"; cx.strokeStyle = "rgba(255,255,255,.45)"; cx.lineWidth = 3;
    cx.beginPath(); cx.arc(joy.ox, joy.oy, 56, 0, 7); cx.fill(); cx.stroke();
    cx.fillStyle = "rgba(255,255,255,.55)"; cx.beginPath(); cx.arc(joy.ox + joy.x * 56, joy.oy + joy.y * 56, 24, 0, 7); cx.fill();
  }
  /* under-foot label in the map room */
  if(scene.id === "map" && !uiOpen()){
    var u = regionAt(P.x, P.y);
    var lab = u ? "تحتك: " + u.ar : "بره حدود مصر";
    cx.font = "800 13px system-ui,sans-serif"; cx.textAlign = "left";
    var w = cx.measureText(lab).width + 22;
    cx.fillStyle = "rgba(10,18,32,.8)"; rr(cx, 62, vh - 60, w, 34, 17); cx.fill();
    cx.fillStyle = "#fde68a"; cx.textBaseline = "middle"; cx.fillText(lab, 73, vh - 43);
  }
}

var last = 0, frameDt = .016;
function frame(ts){
  var dt = Math.min(.05, (ts - last) / 1000 || .016); last = ts; frameDt = dt; nowT = ts / 1000;
  if(!uiOpen()) { updatePlayer(dt); updateNpcs(dt); }
  else { P.moving = false; }
  refreshActs();
  render(nowT);
  requestAnimationFrame(frame);
}

/* ---------- start ---------- */
prepRegions(); buildStreet(); buildMap();
/* later room files (w2-phys.js ...) hook in through window.W2 */
scene = scenes.street; P.x = scene.spawn.x; P.y = scene.spawn.y;
$("place").textContent = scene.name;
/* restore pins of airports already landed on */
D.airports.forEach(function(a){ if(prog.airports[a.id]){ var r = regByName(a.reg); scenes.map.pins.push({x: r.cx, y: r.cy, t: a.ar.split(" ")[0], type: "airports"}); } });
D.ports.forEach(function(a){ if(prog.ports[a.id]){ var r = regByName(a.reg); scenes.map.pins.push({x: r.cx, y: r.cy + 14, t: a.ar, type: "ports"}); } });
window.W2 = {scenes: scenes, say: say, toast: toast, sGood: sGood, sBad: sBad, sTap: sTap, AR: AR, P: P, uiOpen: uiOpen, enter: enter, leave: leave,
  drawPerson: drawPerson, rr: rr, ctx: function(){ return cx; },
  addRoom: function(id, scn, buildingName){ scenes[id] = scn; var m = scenes.street.bmap[buildingName]; if(m){ m.b.room = id; m.it.label = "ادخل " + buildingName; } },
  lesson: function(subj, unit, id){
    try{ var s = window.LESSONS.subjects.filter(function(x){ return x.id === subj; })[0];
      var u = s.units.filter(function(x){ return x.id === unit; })[0]; var l = u.lessons.filter(function(x){ return x.id === id; })[0];
      return {ar: l.ar, en: l.en, src: l.drive && l.drive.label}; }catch(e){ return null; } }};
window.__w2 = {inside: function(r){ for(var d=0;d<200;d+=6) for(var a=0;a<6.3;a+=.4){ var x=r.cx+Math.cos(a)*d,y=r.cy+Math.sin(a)*d; if(inPoly(x,y,r.p)) return [x,y]; } return [r.cx,r.cy]; }, P: P, get scene(){ return scene; }, scenes: scenes, enter: enter, leave: leave, startMission: startMission, regs: regs,
  get mission(){ return mission; }, landHere: landHere, arriveGate: arriveGate, gateAt: gateAt, prog: prog};
navChips();
requestAnimationFrame(frame);
})();
