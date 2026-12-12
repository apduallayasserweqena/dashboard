/* Physics lab room. Source: LESSONS.phys1, unit pu2 (electromagnetic induction):
   p1 Faraday's law, p2 Lenz's law, p5 the transformer. The apparatus is the exercise. */
(function(){
"use strict";
var W = window.W2; if(!W) return;
var AR = W.AR, ctxf = W.ctx;

/* ---------- the room ---------- */
var S = {id: "phys", name: "معمل الفيزياء", W: 1100, H: 760, solids: [], items: [], npcs: [], pins: []};
S.spawn = {x: 550, y: 660};
S.solids.push({x: 120, y: 120, w: 300, h: 70});
S.solids.push({x: 680, y: 120, w: 300, h: 70});
S.items.push({x: 550, y: 730, r: 90, label: "اخرج للشارع", alt: true, fn: function(){ W.leave(); }});
S.items.push({x: 270, y: 228, r: 90, label: "المغناطيس والملف 🧲", fn: function(){ openStation(1); }});
S.items.push({x: 830, y: 228, r: 90, label: "المحوّل ⚡", fn: function(){ openStation(2); }});
S.npcs.push({x: 560, y: 360, name: "م. سمير", look: {skin: 2, hair: 0, hairCol: 5, shirt: 8, pants: 0}, face: "down", talk: function(){
  W.say("م. سمير", [
    "أهلًا في معمل الفيزياء. الوحدة الثانية: الحث الكهرومغناطيسي.",
    "على اليسار ملف ومغناطيس (قانون فاراداي ولينز، الدرسين ١ و٢). على اليمين محوّل كهربائي (الدرس ٥). امشي قدام الجهاز واضغط الزرار."
  ]); }});
S.draw = function(t){
  var c = ctxf();
  c.fillStyle = "#cfd6df"; c.fillRect(0, 0, S.W, S.H);
  c.fillStyle = "#bcc4cf";
  for(var x = 0; x < S.W; x += 80) for(var y = 0; y < S.H; y += 80) if(((x + y) / 80) % 2 === 0) c.fillRect(x, y, 80, 80);
  c.fillStyle = "#2b3442"; c.fillRect(0, 0, S.W, 110);
  c.fillStyle = "#334155"; c.fillRect(0, 100, S.W, 12);
  /* the header rides the camera so a 360 phone still reads it whole */
  var hz = c.getTransform(), hcam = (-hz.e + c.canvas.width / 2) / (hz.a || 1);
  c.font = "800 26px system-ui,sans-serif"; c.textAlign = "center"; c.fillStyle = "#e2e8f0";
  c.fillText("معمل الفيزياء", hcam, 52);
  c.font = "700 13px system-ui,sans-serif"; c.fillStyle = "#94a3b8";
  c.fillText("الوحدة ١ المغناطيسية · الوحدة ٢ الحث", hcam, 78);
  bench(c, 120, 120);
  c.strokeStyle = "#b45309"; c.lineWidth = 5;
  for(var i = 0; i < 6; i++){ c.beginPath(); c.ellipse(210 + i * 12, 160, 8, 22, 0, 0, 7); c.stroke(); }
  c.fillStyle = "#ef4444"; c.fillRect(300, 150, 34, 20); c.fillStyle = "#3b82f6"; c.fillRect(334, 150, 34, 20);
  c.fillStyle = "#fff"; c.font = "800 13px system-ui"; c.fillText("N", 317, 165); c.fillText("S", 351, 165);
  c.fillStyle = "#0f172a"; c.beginPath(); c.arc(160, 160, 22, 0, 7); c.fill(); c.strokeStyle = "#94a3b8"; c.lineWidth = 2; c.stroke();
  c.strokeStyle = "#f87171"; c.beginPath(); c.moveTo(160, 160); c.lineTo(168 + 4 * Math.sin(t * 2), 144); c.stroke();
  bench(c, 680, 120);
  c.fillStyle = "#64748b"; c.fillRect(780, 130, 100, 54); c.fillStyle = "#cbd5e1"; c.fillRect(800, 142, 60, 30);
  c.strokeStyle = "#b45309"; c.lineWidth = 6;
  for(var j = 0; j < 4; j++){ c.beginPath(); c.moveTo(784, 136 + j * 12); c.lineTo(800, 136 + j * 12); c.stroke(); }
  c.strokeStyle = "#0ea5e9";
  for(var k = 0; k < 7; k++){ c.beginPath(); c.moveTo(860, 136 + k * 7); c.lineTo(876, 136 + k * 7); c.stroke(); }
  c.fillStyle = "rgba(251,191,36," + (0.45 + 0.25 * Math.sin(t * 5)) + ")"; c.beginPath(); c.arc(930, 160, 12, 0, 7); c.fill();
  c.font = "800 15px system-ui,sans-serif"; c.fillStyle = "#1e293b"; c.fillText("ملف + مغناطيس", 270, 215); c.fillText("محوّل كهربائي", 830, 215);
  c.fillStyle = "rgba(253,230,138,.5)"; c.beginPath(); c.ellipse(550, 735, 80, 24, 0, 0, 7); c.fill();
  c.font = "800 15px system-ui,sans-serif"; c.fillStyle = "#92400e"; c.fillText("باب الخروج", 550, 740);
  function bench(c, x, y){
    c.fillStyle = "rgba(0,0,0,.2)"; c.fillRect(x + 8, y + 10, 300, 70);
    c.fillStyle = "#8a5a2b"; c.fillRect(x, y, 300, 70); c.fillStyle = "#a9743a"; c.fillRect(x, y, 300, 16);
  }
};
W.addRoom("phys", S, "فيزياء");

/* ---------- station panel ---------- */
var css = document.createElement("style");
css.textContent =
  "#stn{position:fixed;inset:0;z-index:10;display:none;align-items:flex-start;justify-content:center;background:rgba(3,6,12,.72);padding:calc(env(safe-area-inset-top,0px) + 8px) 10px 10px;overflow:auto}" +
  "#stn.on{display:flex}" +
  "#stn .sb{width:100%;max-width:520px;background:#0f1a2e;border:2px solid #475569;border-radius:20px;padding:12px}" +
  "#stn h3{margin:0 0 4px;font-size:16px;line-height:1.5}" +
  "#stn .tk{background:#1b2740;border:1px solid rgba(251,191,36,.45);border-radius:14px;padding:9px 11px;font-size:15px;font-weight:800;line-height:1.6;color:#fde68a;margin:6px 0}" +
  "#stn canvas{display:block;width:100%;max-width:360px;margin:6px auto;background:#e9eef5;border-radius:14px}" +
  "#stn .ctl{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0;justify-content:center}" +
  "#stn .ctl button{min-height:50px;padding:0 14px;border-radius:14px;border:1px solid rgba(147,197,253,.4);background:#16243b;color:#dbeafe;font-size:14px;font-weight:800;font-family:inherit}" +
  "#stn .ctl button.on{border-color:#fde68a;background:#2b2410;color:#fde68a}" +
  "#stn .ctl button.go{border-color:rgba(251,191,36,.7);background:rgba(40,28,6,.95);color:#fde68a}" +
  "#stn .lab{font-size:11.5px;color:#9db0d0;font-weight:800;text-align:center;width:100%}" +
  "#stn .ro{font-size:14px;font-weight:800;text-align:center;direction:ltr;color:#7dd3fc;margin:4px 0}" +
  "#stn .fb{margin-top:8px;border-radius:14px;padding:10px 12px;font-size:14.5px;line-height:1.8;background:#16243b}" +
  "#stn .fb.good{border:1px solid #22c55e}#stn .fb.bad{border:1px solid #f59e0b}" +
  "#stn .tm{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}#stn .tm span{background:#1e293b;border-radius:10px;padding:4px 8px;font-size:12.5px}#stn .tm b{color:#7dd3fc;direction:ltr;unicode-bidi:isolate}" +
  "#stn .rf{font-size:11.5px;color:#9db0d0;margin-top:8px;border-top:1px solid #243049;padding-top:7px;line-height:1.7}" +
  "#stn .cl{width:100%;min-height:48px;margin-top:8px;border-radius:14px;border:1px solid rgba(147,197,253,.3);background:#16243b;color:#dbeafe;font-weight:800;font-size:14px;font-family:inherit}";
document.head.appendChild(css);
var panel = document.createElement("div"); panel.id = "stn"; document.body.appendChild(panel);
function refs(ids){
  return '<div class="rf">📖 ' + ids.map(function(id){
    var l = W.lesson("phys1", "pu2", id);
    return l ? (l.ar + " · " + l.en + (l.src ? " · المصدر: " + l.src : "")) : id;
  }).join("<br>📖 ") + '</div>';
}
function tm(list){ return '<div class="tm">' + list.map(function(x){ return '<span><b>' + x[0] + '</b> · ' + x[1] + '</span>'; }).join("") + '</div>'; }
function close(){ panel.classList.remove("on"); panel.innerHTML = ""; if(panel._raf) cancelAnimationFrame(panel._raf); panel._raf = 0; }
function openStation(n){ panel.classList.add("on"); if(n === 1) coil(); else trafo(); }

/* ===== station 1: magnet and coil (Faraday, Lenz) ===== */
function coil(){
  var N = 100, DT = 0.2, DPHI = 0.04;
  var st = {x: 0, tx: 0, dir: 0, needle: 0, inside: false, emf: 0, moving: false};
  var tasks = [
    {p: "خلّي مؤشر الجلفانومتر ينحرف.", ok: function(ev){ return ev.type === "move"; },
      good: "ظاهرة الحث الكهرومغناطيسي: لما المغناطيس يتحرك بيتغيّر الفيض المغناطيسي المرتبط بالملف، فبيتولّد emf وتيار مستحث.",
      terms: [["Electromagnetic induction", "الحث الكهرومغناطيسي"], ["Galvanometer", "جهاز حساس بيكشف التيارات الصغيرة واتجاهها"]], ref: ["p1"]},
    {p: "خلّي المؤشر ينحرف ناحية اليسار.", ok: function(ev){ return ev.type === "move" && ev.dir < 0; },
      bad: "المؤشر بيروح يمين لما المغناطيس يدخل. اعكس الحركة: اسحبه من الملف.",
      good: "لما المغناطيس يتشال من الملف المؤشر بينحرف في الاتجاه المعاكس لما كان بيدخل.",
      terms: [["Induced current", "التيار اللي بيتولّد في دايرة مقفولة بسبب emf مستحثة"]], ref: ["p1"]},
    {p: "المغناطيس جوه الملف. سيبه ساكن وشوف المؤشر.", ok: function(ev){ return ev.type === "still" && st.inside; },
      bad: "المغناطيس لازم يبقى جوه الملف الأول. دوس «ادخل» وبعدين «ساكن».",
      good: "المغناطيس ساكن جوه الملف = مفيش تغيّر في الفيض = مفيش تيار مستحث، فالمؤشر على الصفر.",
      terms: [["Rate of change of magnetic flux", "معدل التغيّر في الفيض ΔΦ/Δt"]], ref: ["p1"]},
    {p: "اعمل emf قيمته ٤٠ فولت أو أكتر. غيّر عدد اللفات أو السرعة، وبعدين حرّك المغناطيس.", ok: function(ev){ return ev.type === "move" && ev.emf >= 40; },
      bad: "لسه أقل من ٤٠ V. emf = N × ΔΦ/Δt: زوّد عدد اللفات N، أو خلّي المغناطيس أسرع (Δt أصغر).",
      good: "ده قانون فاراداي: emf = −N · ΔΦ/Δt. لفات أكتر أو حركة أسرع يدّوا emf أكبر.",
      terms: [["Faraday's law", "emf = −N · ΔΦ/Δt"]], ref: ["p1"]},
    {p: "المغناطيس بيقرّب من الملف بقطب N. القطب اللي بيظهر في وش الملف القريب منه إيه؟", pole: true,
      good: "صح. وش الملف بيبقى قطب N: تنافر، عشان المجال المستحث يعاند الزيادة في الفيض (لينز).",
      terms: [["Lenz's law", "التيار المستحث مجاله بيعاند التغيّر اللي أنتجه"]], ref: ["p2"]}
  ];
  var ti = 0;
  function html(){
    var t = tasks[ti];
    var h = '<div class="sb"><h3>🧲 المغناطيس والملف · ' + AR(ti + 1) + ' من ' + AR(tasks.length) + '</h3>' +
      '<div class="tk">' + t.p + '</div><canvas id="cc" width="360" height="170"></canvas><div class="ro" id="ro">emf = —</div>';
    if(t.pole){
      h += '<div class="ctl"><button data-pole="N">N (شمال)</button><button data-pole="S">S (جنوب)</button></div>';
    } else {
      h += '<div class="lab">عدد اللفات N</div><div class="ctl" id="cN">' + [50, 100, 200].map(function(v){ return '<button data-n="' + v + '" class="' + (v === N ? "on" : "") + '">' + v + '</button>'; }).join("") + '</div>' +
        '<div class="lab">سرعة المغناطيس</div><div class="ctl" id="cS">' + [["بطيء", 0.4], ["عادي", 0.2], ["سريع", 0.1]].map(function(v){ return '<button data-dt="' + v[1] + '" class="' + (v[1] === DT ? "on" : "") + '">' + v[0] + '</button>'; }).join("") + '</div>' +
        '<div class="ctl"><button class="go" data-act="in">ادخل ⬅</button><button class="go" data-act="out">اسحب ➡</button><button class="go" data-act="still">ساكن ⏸</button></div>';
    }
    h += '<div id="fb"></div>' + refs(t.ref) + '<button class="cl">قفل</button></div>';
    return h;
  }
  function render(){ panel.innerHTML = html(); draw(); }
  function feedback(good, text){
    var t = tasks[ti];
    var h = '<div class="fb ' + (good ? "good" : "bad") + '">' + text + (good ? tm(t.terms) : "");
    if(good) h += '<div class="ctl"><button class="go" data-next="1">' + (ti < tasks.length - 1 ? "المهمة اللي بعدها" : "خلصت، تمام") + '</button></div>';
    h += '</div>';
    document.getElementById("fb").innerHTML = h;
    good ? W.sGood() : W.sBad();
  }
  function event(ev){
    var t = tasks[ti]; if(t.pole) return;
    if(t.ok(ev)) feedback(true, t.good);
    else if(t.bad) feedback(false, t.bad);
    else feedback(false, "اقرا المطلوب فوق وجرّب تاني.");
  }
  function move(dir){
    var fbEl = document.getElementById("fb");
    if(st.moving) return;
    if(dir > 0 && st.inside){ fbEl.innerHTML = '<div class="fb bad">المغناطيس جوه الملف بالفعل. اسحبه الأول.</div>'; W.sBad(); return; }
    if(dir < 0 && !st.inside){ fbEl.innerHTML = '<div class="fb bad">المغناطيس برّه الملف. ادخله الأول.</div>'; W.sBad(); return; }
    fbEl.innerHTML = "";
    st.dir = dir; st.tx = dir > 0 ? 1 : 0; st.moving = true; st.dur = DT * 2.2;
    st.emf = N * DPHI / DT; st.t0 = performance.now();
    document.getElementById("ro").textContent = "emf = N × ΔΦ/Δt = " + N + " × " + DPHI + " / " + DT + " = " + st.emf.toFixed(0) + " V";
    st.pending = {type: "move", dir: dir, emf: st.emf};
  }
  panel.onclick = function(e){
    var b = e.target.closest("button"); if(!b) return;
    if(b.classList.contains("cl")){ close(); return; }
    W.sTap();
    if(b.dataset.n){ N = +b.dataset.n; var a = document.querySelectorAll("#cN button"); for(var i = 0; i < a.length; i++) a[i].classList.toggle("on", a[i] === b); return; }
    if(b.dataset.dt){ DT = +b.dataset.dt; var a2 = document.querySelectorAll("#cS button"); for(var j = 0; j < a2.length; j++) a2[j].classList.toggle("on", a2[j] === b); return; }
    if(b.dataset.act === "in") move(1);
    else if(b.dataset.act === "out") move(-1);
    else if(b.dataset.act === "still"){ if(st.moving) return; st.needle = 0; document.getElementById("ro").textContent = "emf = 0 V"; event({type: "still"}); }
    else if(b.dataset.pole){
      var t = tasks[ti];
      if(b.dataset.pole === "N") feedback(true, t.good);
      else feedback(false, "لأ. الفيض بيزيد، فالملف يعاند الزيادة بمجال عكس مجال المغناطيس، يعني يتنافر معاه. القطب اللي بيتنافر مع N هو N. جرّب تاني.");
    }
    else if(b.dataset.next){
      if(ti < tasks.length - 1){ ti++; st.needle = 0; render(); }
      else close();
    }
  };
  function draw(){
    var cv = document.getElementById("cc"); if(!cv) return;
    var c = cv.getContext("2d");
    c.clearRect(0, 0, 360, 170);
    c.strokeStyle = "#b45309"; c.lineWidth = 6;
    for(var i = 0; i < 7; i++){ c.beginPath(); c.ellipse(150 + i * 14, 95, 10, 34, 0, 0, 7); c.stroke(); }
    var mx = 10 + st.x * 150; if(tasks[ti].pole) mx = 40;
    c.fillStyle = "#ef4444"; c.fillRect(mx, 82, 46, 26); c.fillStyle = "#3b82f6"; c.fillRect(mx + 46, 82, 46, 26);
    c.fillStyle = "#fff"; c.font = "800 15px system-ui"; c.textAlign = "center"; c.fillText("N", mx + 23, 101); c.fillText("S", mx + 69, 101);
    c.fillStyle = "#0f172a"; c.beginPath(); c.arc(300, 60, 46, Math.PI, 0); c.lineTo(346, 80); c.lineTo(254, 80); c.closePath(); c.fill();
    c.strokeStyle = "#94a3b8"; c.lineWidth = 2; c.stroke();
    c.strokeStyle = "#f87171"; c.lineWidth = 3; c.beginPath(); c.moveTo(300, 80); var ang = -Math.PI / 2 + st.needle * 0.9; c.lineTo(300 + Math.cos(ang) * 42, 80 + Math.sin(ang) * 42); c.stroke();
    c.fillStyle = "#e2e8f0"; c.font = "800 11px system-ui"; c.fillText("G", 300, 98);
    c.strokeStyle = "#b45309"; c.lineWidth = 2; c.beginPath(); c.moveTo(150, 130); c.lineTo(150, 152); c.lineTo(300, 152); c.lineTo(300, 82); c.stroke();
    if(tasks[ti].pole){ c.fillStyle = "#334155"; c.font = "800 12px system-ui"; c.fillText("يقرّب من الملف ➡", 100, 40); }
  }
  function tick(){
    if(!document.getElementById("cc")) return;
    if(st.moving){
      var f = Math.min(1, (performance.now() - st.t0) / (st.dur * 1000));
      var from = st.dir > 0 ? 0 : 1; st.x = from + (st.tx - from) * f;
      st.needle = st.dir * Math.min(1, st.emf / 60) * Math.sin(Math.PI * f);
      if(f >= 1){ st.moving = false; st.inside = st.dir > 0; st.needle = 0; var ev = st.pending; st.pending = null; event(ev); }
    }
    draw(); panel._raf = requestAnimationFrame(tick);
  }
  render(); panel._raf = requestAnimationFrame(tick);
}

/* ===== station 2: the transformer (lesson 5) ===== */
function trafo(){
  var NP = 200, VP = 220, ns = 200, ti = 0;
  var tasks = [
    {p: "اضبط لفات الثانوي عشان الجهد الخارج يبقى ١١٠٠ فولت.", need: 1100, ok: function(){ return ns * VP / NP === 1100; },
      good: "Vs/Vp = Ns/Np ← Vs = 220 × (1000/200) = 1100 V. K = Ns/Np = 5 أكبر من ١ يعني محوّل رافع (step-up).",
      terms: [["Step-up transformer", "محوّل رافع للجهد (Ns أكبر من Np)"], ["Electric transformer", "جهاز بيرفع أو بيخفض الجهد المتردد بالحث المتبادل"]]},
    {p: "اضبط المحوّل يبقى خافض (step-down) والجهد الخارج ٤٤ فولت.", need: 44, ok: function(){ return ns * VP / NP === 44; },
      good: "Vs = 220 × (40/200) = 44 V. K أصغر من ١ يعني محوّل خافض (step-down).",
      terms: [["Step-down transformer", "محوّل خافض للجهد (Ns أصغر من Np)"]]},
    {p: "المحوّل ده مثالي وقدرته الداخلة ٤٤٠ واط، والجهد الخارج ٤٤ فولت. تيار الثانوي كام؟", amp: true,
      good: "المحوّل المثالي: Vp·Ip = Vs·Is ← ٤٤٠ = ٤٤ × Is ← Is = 10 A. في الـ step-down اللي بيزيد هو التيار والجهد بيقل.",
      terms: [["Ideal transformer", "قدرة الدخل = قدرة الخرج، Vp·Ip = Vs·Is"]]}
  ];
  function vs(){ return ns * VP / NP; }
  function fmt(v){ return v % 1 ? v.toFixed(1) : String(v); }
  function html(){
    var t = tasks[ti];
    var h = '<div class="sb"><h3>⚡ المحوّل · ' + AR(ti + 1) + ' من ' + AR(tasks.length) + '</h3><div class="tk">' + t.p + '</div>' +
      '<canvas id="tc" width="360" height="150"></canvas><div class="ro" id="tro"></div>';
    if(t.amp){
      h += '<div class="ctl">' + [2, 10, 20].map(function(v){ return '<button data-amp="' + v + '">' + v + ' A</button>'; }).join("") + '</div>';
    } else {
      h += '<div class="lab">لفات الثانوي Ns (الابتدائي Np = ' + NP + ' لفة، الجهد الابتدائي Vp = ' + VP + ' V)</div>' +
        '<div class="ctl"><button data-d="-100">−١٠٠</button><button data-d="-20">−٢٠</button><button data-d="20">+٢٠</button><button data-d="100">+١٠٠</button></div>' +
        '<div class="ctl"><button class="go" data-check="1">شغّل المحوّل</button></div>';
    }
    h += '<div id="tfb"></div>' + refs(["p5"]) + '<button class="cl">قفل</button></div>';
    return h;
  }
  function info(){
    var el = document.getElementById("tro"); if(!el) return;
    el.textContent = "Ns = " + ns + "   →   Vs = Vp × Ns/Np = " + fmt(vs()) + " V   (K = " + (ns / NP).toFixed(2) + ")";
  }
  function draw(){
    var cv = document.getElementById("tc"); if(!cv) return;
    var c = cv.getContext("2d"); c.clearRect(0, 0, 360, 150);
    c.fillStyle = "#64748b"; c.fillRect(120, 20, 120, 100); c.fillStyle = "#e9eef5"; c.fillRect(150, 45, 60, 50);
    c.strokeStyle = "#b45309"; c.lineWidth = 5;
    for(var i = 0; i < 6; i++){ c.beginPath(); c.moveTo(114, 28 + i * 16); c.lineTo(150, 28 + i * 16); c.stroke(); }
    c.strokeStyle = "#0ea5e9"; var turns = Math.max(1, Math.min(14, Math.round(ns / 40)));
    for(var k = 0; k < turns; k++){ c.beginPath(); c.moveTo(210, 24 + k * (88 / turns)); c.lineTo(246, 24 + k * (88 / turns)); c.stroke(); }
    c.fillStyle = "#334155"; c.font = "800 13px system-ui"; c.textAlign = "center";
    c.fillText("Np " + NP, 60, 75); c.fillText("Vp " + VP + " V", 60, 95); c.fillText("Ns " + ns, 300, 75);
    var v = vs(); c.fillText("Vs " + fmt(v) + " V", 300, 95);
    c.fillStyle = "rgba(251,191,36," + Math.min(.95, v / 1200 + .15) + ")"; c.beginPath(); c.arc(300, 40, 14, 0, 7); c.fill();
    c.fillStyle = "#0f172a"; c.font = "800 12px system-ui"; c.fillText(ns > NP ? "step-up" : ns < NP ? "step-down" : "K = 1", 180, 140);
  }
  function render(){ panel.innerHTML = html(); info(); draw(); }
  function show(good, text){
    var t = tasks[ti];
    var h = '<div class="fb ' + (good ? "good" : "bad") + '">' + text + (good ? tm(t.terms) : "");
    if(good) h += '<div class="ctl"><button class="go" data-next="1">' + (ti < tasks.length - 1 ? "المهمة اللي بعدها" : "خلصت، تمام") + '</button></div>';
    h += '</div>';
    document.getElementById("tfb").innerHTML = h; good ? W.sGood() : W.sBad();
  }
  panel.onclick = function(e){
    var b = e.target.closest("button"); if(!b) return;
    if(b.classList.contains("cl")){ close(); return; }
    W.sTap();
    if(b.dataset.d){ ns = Math.max(20, Math.min(2000, ns + (+b.dataset.d))); info(); draw(); document.getElementById("tfb").innerHTML = ""; }
    else if(b.dataset.check){
      var t = tasks[ti], v = vs();
      if(t.ok()) show(true, t.good);
      else show(false, "الجهد الخارج دلوقتي " + fmt(v) + " V والمطلوب " + t.need + " V. Vs/Vp = Ns/Np، يعني محتاج لفات " + (v < t.need ? "أكتر" : "أقل") + " في الثانوي. جرّب تاني.");
    }
    else if(b.dataset.amp){
      var t2 = tasks[ti];
      if(+b.dataset.amp === 10) show(true, t2.good);
      else show(false, "لأ. القدرة الخارجة = القدرة الداخلة = ٤٤٠ W، و P = V × I. يعني I = ٤٤٠ ÷ ٤٤. جرّب تاني.");
    }
    else if(b.dataset.next){
      if(ti < tasks.length - 1){ ti++; if(ti === 1) ns = 200; render(); } else close();
    }
  };
  render();
}
})();
