/* English house and React house. Items come from the decrypted lesson packs
   (eng unit 1 — كتاب الوزارة; prog unit 17 — React slides/guide), see w2-rooms-data.js. */
(function(){
"use strict";
var W = window.W2; if(!W) return;
var AR = W.AR, ctxf = W.ctx;
var E = window.W2ENG, P = window.W2PROG;

/* ---------- shared multiple-choice bench ---------- */
var css = document.createElement("style");
css.textContent =
  "#mcq{position:fixed;inset:0;z-index:10;display:none;align-items:flex-start;justify-content:center;background:rgba(3,6,12,.72);padding:calc(env(safe-area-inset-top,0px) + 8px) 10px 10px;overflow:auto}" +
  "#mcq.on{display:flex}" +
  "#mcq .sb{width:100%;max-width:520px;background:#0f1a2e;border:2px solid #475569;border-radius:20px;padding:12px}" +
  "#mcq h3{margin:0 0 4px;font-size:15.5px;line-height:1.5}" +
  "#mcq .qq{background:#1b2740;border:1px solid rgba(147,197,253,.35);border-radius:14px;padding:10px 12px;font-size:15.5px;font-weight:800;line-height:1.7;color:#e8f1ff;margin:6px 0;direction:ltr;text-align:left;unicode-bidi:isolate}" +
  "#mcq .qq.ar{direction:rtl;text-align:right}" +
  "#mcq .op{display:block;width:100%;min-height:52px;margin:7px 0;padding:8px 12px;border-radius:14px;border:1px solid rgba(147,197,253,.4);background:#16243b;color:#dbeafe;font-size:15px;font-weight:800;font-family:inherit;direction:ltr;text-align:left;unicode-bidi:isolate}" +
  "#mcq .op.ar{direction:rtl;text-align:right}" +
  "#mcq .fb{margin-top:8px;border-radius:14px;padding:10px 12px;font-size:14.5px;line-height:1.85;background:#16243b}" +
  "#mcq .fb.good{border:1px solid #22c55e}#mcq .fb.bad{border:1px solid #f59e0b}" +
  "#mcq .fb .en{direction:ltr;unicode-bidi:isolate;font-weight:800;color:#7dd3fc}" +
  "#mcq .rf{font-size:11.5px;color:#9db0d0;margin-top:8px;border-top:1px solid #243049;padding-top:7px;line-height:1.7}" +
  "#mcq .go{width:100%;min-height:50px;margin-top:8px;border-radius:14px;border:1px solid rgba(251,191,36,.7);background:rgba(40,28,6,.95);color:#fde68a;font-weight:800;font-size:15px;font-family:inherit}" +
  "#mcq .cl{width:100%;min-height:46px;margin-top:6px;border-radius:14px;border:1px solid rgba(147,197,253,.3);background:#16243b;color:#dbeafe;font-weight:800;font-size:14px;font-family:inherit}";
document.head.appendChild(css);
var panel = document.createElement("div"); panel.id = "mcq"; document.body.appendChild(panel);

function shuffled(a){ a = a.slice(); for(var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function isEn(s){ return /[A-Za-z]{2}/.test(s); }

/* cfg: {title, items:[{q,opts,a,gloss}], refs:[{ar,en,src}], saveKey, ar:false} */
function mcq(cfg){
  var items = shuffled(cfg.items), i = 0, done = 0;
  panel.classList.add("on");
  function refs(){
    return '<div class="rf">📖 ' + cfg.refs.map(function(r){
      return r.ar + " · " + r.en + (r.src ? " · المصدر: " + r.src : "");
    }).join("<br>📖 ") + '</div>';
  }
  function render(){
    var it = items[i], opts = shuffled(it.opts), cls = isEn(it.q) ? "" : " ar";
    var h = '<div class="sb"><h3>' + cfg.title + ' · ' + AR(i + 1) + ' من ' + AR(items.length) + '</h3>' +
      '<div class="qq' + cls + '">' + it.q + '</div>' +
      opts.map(function(o, k){ return '<button class="op' + (isEn(o) ? "" : " ar") + '" data-k="' + k + '">' + o + '</button>'; }).join("") +
      '<div id="mfb"></div>' + refs() + '<button class="cl">قفل</button></div>';
    panel.innerHTML = h;
    panel._cur = {it: it, opts: opts};
  }
  function fb(good, text){
    var h = '<div class="fb ' + (good ? "good" : "bad") + '">' + text;
    if(good) h += '<button class="go" data-next="1">' + (i < items.length - 1 ? "اللي بعده" : "خلصت، تمام") + '</button>';
    else h += '<button class="go" data-retry="1">جرّب تاني</button>';
    h += '</div>';
    document.getElementById("mfb").innerHTML = h;
    good ? W.sGood() : W.sBad();
  }
  panel.onclick = function(e){
    var b = e.target.closest("button"); if(!b) return;
    if(b.classList.contains("cl")){ close(); return; }
    W.sTap();
    if(b.dataset.k !== undefined){
      var cur = panel._cur, right = cur.it.opts[cur.it.a];
      if(cur.opts[+b.dataset.k] === right){
        var g = cur.it.gloss ? '<div>' + cur.it.gloss + '</div>' : "";
        fb(true, '<div>صح: <span class="en">' + right + '</span></div>' + g);
      } else {
        fb(false, '<div>لأ، مش هي. الصح: <span class="en">' + right + '</span></div>' + (cur.it.gloss ? '<div>' + cur.it.gloss + '</div>' : "") + '<div>اقراها وجرّب تاني.</div>');
      }
    } else if(b.dataset.retry){ render(); }
    else if(b.dataset.next){
      if(i < items.length - 1){ i++; render(); } else close();
    }
  };
  function close(){ panel.classList.remove("on"); panel.innerHTML = ""; }
  render();
}

/* ---------- a room shell so both rooms look like places ---------- */
function room(id, name, title, sub, tint, decor, stations, npcName, npcLines){
  var S = {id: id, name: name, W: 1100, H: 760, solids: [], items: [], npcs: [], pins: []};
  S.spawn = {x: 550, y: 660};
  S.solids.push({x: 120, y: 120, w: 300, h: 70});
  S.solids.push({x: 680, y: 120, w: 300, h: 70});
  S.items.push({x: 550, y: 730, r: 90, label: "اخرج للشارع", alt: true, fn: function(){ W.leave(); }});
  stations.forEach(function(st){ S.items.push({x: st.x, y: st.y, r: 90, label: st.label, fn: st.fn}); });
  if(npcName) S.npcs.push({x: 560, y: 500, name: npcName, look: {skin: 1, hair: 1, hairCol: 3, shirt: 6, pants: 1}, face: "down",
    talk: function(){ W.say(npcName, npcLines); }});
  S.draw = function(t){
    var c = ctxf();
    c.fillStyle = tint[0]; c.fillRect(0, 0, S.W, S.H);
    c.fillStyle = tint[1];
    for(var x = 0; x < S.W; x += 80) for(var y = 0; y < S.H; y += 80) if(((x + y) / 80) % 2 === 0) c.fillRect(x, y, 80, 80);
    var mt0 = c.getTransform(), za0 = mt0.a || 1, camx0 = (-mt0.e + c.canvas.width / 2) / za0;
    c.fillStyle = "#2b3442"; c.fillRect(camx0 - 1400, 0, 2800, 110);
    c.fillStyle = "#334155"; c.fillRect(camx0 - 1400, 100, 2800, 12);
    c.textAlign = "center"; c.fillStyle = "#e2e8f0"; c.font = "800 26px system-ui,sans-serif";
    if(!S.head2) c.fillText(title, camx0, 52);
    c.font = "700 14px system-ui,sans-serif"; c.fillStyle = "#94a3b8";
    if(!S.head2) c.fillText(sub, camx0, 78);
    bench(c, 120, 120); bench(c, 680, 120);
    decor(c, t);
    c.font = "800 15px system-ui,sans-serif"; c.fillStyle = "#1e293b";
    stations.forEach(function(st){ c.fillText(st.sign, st.x, 215); });
    c.fillStyle = "rgba(253,230,138,.5)"; c.beginPath(); c.ellipse(550, 735, 80, 24, 0, 0, 7); c.fill();
    c.font = "800 15px system-ui,sans-serif"; c.fillStyle = "#92400e"; c.fillText("باب الخروج", 550, 740);
  };
  function bench(c, x, y){
    c.fillStyle = "rgba(0,0,0,.2)"; c.fillRect(x + 8, y + 10, 300, 70);
    c.fillStyle = "#8a5a2b"; c.fillRect(x, y, 300, 70); c.fillStyle = "#a9743a"; c.fillRect(x, y, 300, 16);
  }
  return S;
}

/* ---------- English house: the ward of Unit 1 ---------- */
var engS = room("eng", "بيت الإنجليزي", "وحدة ١ · Inside the World of Care", "Unit 1 — care and emergencies", ["#e6edf6", "#d3dce8"], function(c, t){
  /* hospital beds */
  [[250, 300], [850, 300]].forEach(function(p){
    c.fillStyle = "#e2e8f0"; c.fillRect(p[0] - 70, p[1], 140, 90);
    c.fillStyle = "#93c5fd"; c.fillRect(p[0] - 70, p[1], 140, 26);
    c.fillStyle = "#fff"; c.fillRect(p[0] - 58, p[1] + 30, 60, 34);
    c.strokeStyle = "#94a3b8"; c.lineWidth = 3; c.strokeRect(p[0] - 70, p[1], 140, 90);
  });
  /* monitor with a heartbeat line */
  c.fillStyle = "#0f172a"; c.fillRect(470, 300, 160, 90);
  c.strokeStyle = "#34d399"; c.lineWidth = 3; c.beginPath(); c.moveTo(482, 345);
  for(var i = 0; i < 9; i++){ c.lineTo(482 + i * 17, 345 + (i % 3 === 1 ? -22 : 0)); }
  c.stroke();
  c.fillStyle = "#e2e8f0"; c.font = "800 12px system-ui"; c.textAlign = "center"; c.fillText("المستشفى", 550, 315);
}, [
  {x: 270, y: 228, label: "كلمات المستشفى 🏥", sign: "كلمات المستشفى", fn: function(){
    mcq({title: "كلمات الوحدة ١", items: E.vocab, refs: [
      {ar: "الوحدة ١ — كلمات الكتاب: الرعاية والطوارئ", en: "Unit 1 — The book's own words", src: E.src}]});
  }},
  {x: 830, y: 228, label: "قواعد: المضارع التام ⏳", sign: "المضارع التام", fn: function(){
    mcq({title: "قواعد الوحدة ١", items: E.gram, refs: [
      {ar: "الوحدة ١ — قواعد: المضارع التام والتام المستمر", en: "Unit 1 — Grammar: Present Perfect & Present Perfect Continuous", src: E.srcG}]});
  }}
], "أ. هدى", [
  "أهلًا. ده قسم الطوارئ في كتاب الوزارة، الوحدة الأولى: Inside the World of Care.",
  "على اليسار كلمات المستشفى (تعريفات الكتاب نفسها)، وعلى اليمين قواعد المضارع التام. اختار البنش اللي عايزه."
]);
W.addRoom("eng", engS, "إنجليزي");

/* ---------- React house: the workshop ---------- */
var progS = room("prog", "بيت البرمجة", "React · الوحدة ١٧", "Unit 17 — React.js", ["#dde6f2", "#c9d5e6"], function(c, t){
  [[250, 300], [850, 300]].forEach(function(p){
    c.fillStyle = "#334155"; c.fillRect(p[0] - 80, p[1] + 60, 160, 14);
    c.fillStyle = "#0f172a"; c.fillRect(p[0] - 70, p[1], 140, 74);
    c.fillStyle = "rgba(56,189,248," + (0.55 + 0.35 * Math.sin(t * 3 + p[0])) + ")";
    for(var i = 0; i < 5; i++) c.fillRect(p[0] - 58, p[1] + 12 + i * 12, 40 + ((i * 37) % 60), 5);
    c.strokeStyle = "#64748b"; c.lineWidth = 3; c.strokeRect(p[0] - 70, p[1], 140, 74);
  });
  c.fillStyle = "#0f172a"; c.fillRect(470, 300, 160, 80);
  c.fillStyle = "#7dd3fc"; c.font = "800 16px ui-monospace,monospace"; c.textAlign = "center";
  c.fillText("npm run dev", 550, 330); c.fillStyle = "#34d399"; c.font = "800 12px ui-monospace,monospace"; c.fillText("ready in 300 ms", 550, 352);
}, [
  {x: 270, y: 228, label: "الدرس ١ · مقدمة React ⚛", sign: "مقدمة React", fn: function(){
    mcq({title: "الدرس ١ — مقدمة في React", items: P.r1, refs: [
      {ar: "الدرس ١: مقدمة في React", en: "Lesson 1 — Introduction to React", src: P.src1}]});
  }},
  {x: 830, y: 228, label: "الدرس ٣ · الحالة State 🧩", sign: "إدارة الحالة", fn: function(){
    mcq({title: "الدرس ٣ — إدارة الحالة (State)", items: P.r3, refs: [
      {ar: "الدرس ٣: إدارة الحالة (State)", en: "Lesson 3 — State Management", src: P.src3}]});
  }}
], "م. كريم", [
  "أهلًا في ورشة React، الوحدة ١٧.",
  "بنش الدرس الأول فيه مقدمة React والـ Virtual DOM وJSX، وبنش الدرس التالت فيه الـ state والـ props. كل سؤال من سلايدات/دليل الطالب نفسه."
]);
W.addRoom("prog", progS, "برمجة");
})();
