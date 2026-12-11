/* English house, Unit 2 (The Power of Machines).
   Three new benches: carry the word to its meaning, carry the word to the situation,
   and put the reported-speech sentence in order. Plus a Unit 2 question bench.
   Items come from w2-eng2-data.js (decrypted lesson pack). */
(function(){
"use strict";
var W = window.W2, E2 = window.W2ENG2;
if(!W || !E2) return;
var S = W.scenes.eng; if(!S) return;
var AR = W.AR, rr = W.rr;

/* ---------- panel chrome (also lifts every room panel above the small lock button) ---------- */
var css = document.createElement("style");
css.textContent =
  "#stn,#mcq,#rx,#e2p{z-index:70 !important;background:rgba(3,6,12,.94) !important}" +
  "#e2p{position:fixed;inset:0;z-index:70;display:none;align-items:flex-start;justify-content:center;background:rgba(3,6,12,.72);padding:calc(env(safe-area-inset-top,0px) + 8px) 10px 10px;overflow:auto}" +
  "#e2p.on{display:flex}" +
  "#e2p .sb{width:100%;max-width:520px;background:#0f1a2e;border:2px solid #475569;border-radius:20px;padding:12px}" +
  "#e2p h3{margin:0 0 4px;font-size:15.5px;line-height:1.5}" +
  "#e2p .tk{background:#1b2740;border:1px solid rgba(251,191,36,.45);border-radius:14px;padding:9px 11px;font-size:15px;font-weight:800;line-height:1.7;color:#fde68a;margin:6px 0}" +
  "#e2p .qq{background:#1b2740;border:1px solid rgba(147,197,253,.35);border-radius:14px;padding:10px 12px;font-size:15px;font-weight:800;line-height:1.7;color:#e8f1ff;margin:6px 0;direction:ltr;text-align:left;unicode-bidi:isolate}" +
  "#e2p .qq.ar{direction:rtl;text-align:right}" +
  "#e2p .op{display:block;width:100%;min-height:50px;margin:7px 0;padding:8px 12px;border-radius:14px;border:1px solid rgba(147,197,253,.4);background:#16243b;color:#dbeafe;font-size:14.5px;font-weight:800;font-family:inherit;direction:ltr;text-align:left;unicode-bidi:isolate}" +
  "#e2p .op.ar{direction:rtl;text-align:right}" +
  "#e2p .line{direction:ltr;text-align:left;unicode-bidi:isolate;min-height:50px;background:#e9eef5;color:#0f172a;border-radius:12px;padding:10px;font-size:15px;font-weight:800;line-height:1.6}" +
  "#e2p .tok{display:inline-block;min-height:44px;margin:4px;padding:6px 12px;border-radius:12px;border:1px solid rgba(147,197,253,.4);background:#16243b;color:#dbeafe;font-size:14.5px;font-weight:800;font-family:ui-monospace,Menlo,monospace;direction:ltr}" +
  "#e2p .ctl{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0;justify-content:center}" +
  "#e2p .ctl button{min-height:46px;padding:0 14px;border-radius:13px;border:1px solid rgba(147,197,253,.4);background:#16243b;color:#dbeafe;font-size:14px;font-weight:800;font-family:inherit}" +
  "#e2p .go{width:100%;min-height:48px;margin-top:8px;border-radius:14px;border:1px solid rgba(251,191,36,.7);background:rgba(40,28,6,.95);color:#fde68a;font-weight:800;font-size:15px;font-family:inherit}" +
  "#e2p .fb{margin-top:8px;border-radius:14px;padding:10px 12px;font-size:14.5px;line-height:1.85;background:#16243b}" +
  "#e2p .fb.good{border:1px solid #22c55e}#e2p .fb.bad{border:1px solid #f59e0b}" +
  "#e2p .en{direction:ltr;unicode-bidi:isolate;font-weight:800;color:#7dd3fc}" +
  "#e2p .tm{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}#e2p .tm span{background:#1e293b;border-radius:10px;padding:4px 8px;font-size:12.5px}#e2p .tm b{color:#7dd3fc;direction:ltr;unicode-bidi:isolate}" +
  "#e2p .rf{font-size:11.5px;color:#9db0d0;margin-top:8px;border-top:1px solid #243049;padding-top:7px;line-height:1.7}" +
  "#e2p .cl{width:100%;min-height:44px;margin-top:6px;border-radius:14px;border:1px solid rgba(147,197,253,.3);background:#16243b;color:#dbeafe;font-weight:800;font-size:14px;font-family:inherit}";
document.head.appendChild(css);
var panel = document.createElement("div"); panel.id = "e2p"; document.body.appendChild(panel);
function esc(s){ return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
function isEn(s){ return /[A-Za-z]{2}/.test(s); }
function shuffle(a){ a = a.slice(); for(var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function tm(list){ return '<div class="tm">' + list.map(function(x){ return '<span><b>' + esc(x[0]) + '</b> · ' + x[1] + '</span>'; }).join("") + '</div>'; }
/* titles as the lesson pack has them (الوحدة ٢ — The Power of Machines) */
var TITLES = {
  eng2v: {ar: "الوحدة ٢ — كلمات الكتاب: الآلات والدعم الفني", en: "Unit 2 — The book's own words: machines & tech support",
          src: "كتاب الوزارة — English, Secondary Schools Year Three, Term 1 (2025-2026)"},
  eng2g: {ar: "الوحدة ٢ — قواعد: الكلام المنقول", en: "Unit 2 — Grammar: Reported statements & commands",
          src: "كتاب الوزارة — English, Secondary Schools Year Three, Term 1 (2025-2026)"},
  eng2s: {ar: "الوحدة ٢ — المهارات والامتحان (الكتابة)", en: "Unit 2 — Skills & exam practice: narrative & descriptive writing",
          src: "كتاب الوزارة — English, Secondary Schools Year Three, Term 1 (2025-2026)"}
};
function refs(ids){
  return '<div class="rf">📖 ' + ids.map(function(id){
    var l = TITLES[id] || W.lesson("eng", "u2", id);
    return l ? (l.ar + " · " + l.en + (l.src ? " · المصدر: " + l.src : "")) : id;
  }).join("<br>📖 ") + '</div>';
}
function openP(){ panel.classList.add("on"); }
function closeP(){ panel.classList.remove("on"); panel.innerHTML = ""; }

/* ================= carry game: word -> meaning pad on the floor ================= */
var G = {items: [], active: null}, wordTurn = 0, sitTurn = 0;
function addItem(o){ S.items.push(o); G.items.push(o); return o; }
function delItem(it){ var i = S.items.indexOf(it); if(i >= 0) S.items.splice(i, 1); var j = G.items.indexOf(it); if(j >= 0) G.items.splice(j, 1); }
function clearGame(){ G.items.forEach(function(it){ var i = S.items.indexOf(it); if(i >= 0) S.items.splice(i, 1); }); G.items = []; G.active = null; }

function carry(kind){
  clearGame();
  var pool = kind === "w" ? E2.words : E2.sits;
  var start = kind === "w" ? wordTurn : sitTurn;
  var n = Math.min(3, pool.length), set = [];
  for(var i = 0; i < n; i++) set.push(pool[(start + i) % pool.length]);
  if(kind === "w") wordTurn = (start + n) % pool.length; else sitTurn = (start + n) % pool.length;
  var st = {carried: null, done: 0, total: n, kind: kind, chips: {}};
  G.active = st;
  var PX = [210, 450, 690], CY = 330, PY = 590;
  shuffle(set).forEach(function(w, k){
    var pad = addItem({x: PX[k], y: PY, r: 78, label: "حطّ هنا", fn: function(){ drop(w, pad); }});
    pad.kind = "pad"; pad.w = w;
  });
  set.forEach(function(w, k){
    var chip = addItem({x: PX[k], y: CY, r: 66, label: "شيل " + w.w, fn: function(){ pick(w); }});
    chip.kind = "chip"; chip.w = w; st.chips[w.w] = chip;
  });
  W.sTap();
  W.say(kind === "w" ? "كلمات الوحدة ٢" : "تعبيرات ومواقف", kind === "w"
    ? ["شيل كلمة من الرف اللي فوق، وامشي بيها للوحة اللي فيها معناها الصح، واضغط «حطّ هنا».",
       "لو المعنى غلط هقولك وجرّب تاني. مفيش درجات."]
    : ["شيل الكلمة أو التعبير من الرف، وامشي للموقف اللي بيوصفه، واضغط «حطّ هنا».",
       "المواقف بالعربي، والتعبير بالإنجليزي. جرّب براحتك."]);
}
function pick(w){
  var st = G.active; if(!st) return;
  st.carried = w; W.sTap();
  W.toast("شايل: " + w.w + " — امشي للوحة المعنى");
}
function drop(w, pad){
  var st = G.active; if(!st) return;
  if(!st.carried){ W.toast("شيل كلمة من الرف الأول"); W.sBad(); return; }
  if(st.carried.w === w.w){
    st.done++; W.sGood();
    delItem(pad);
    if(st.chips[w.w]) delItem(st.chips[w.w]);
    var line = st.kind === "w" ? (w.w + " = " + w.gl) : (w.w + " = " + w.gl + " · " + w.sit);
    st.carried = null;
    if(st.done >= st.total){
      W.say("خلصت المجموعة", ["تمام. " + line, "المجموعة اللي بعدها هتلاقيها لما تفتح البنش تاني."]);
      clearGame();
    } else {
      W.say("صح", [line, "باقي " + AR(st.total - st.done) + " من " + AR(st.total)]);
    }
  } else {
    W.sBad();
    W.toast("لأ. «" + st.carried.w + "» مش معناها كده. اقرا اللوحة تاني وجرّب.");
  }
}
/* draw the chips, pads and the carried word */
S.head2 = true;   /* this house draws its own wall header below */
var oldDraw = S.draw;
S.draw = function(t){
  oldDraw(t);
  var c = W.ctx(), st = G.active;
  /* the house now holds Unit 1 and Unit 2, so the wall header says both */
  /* the band follows the camera across the wall, so the full title is on screen at any width */
  var mt = c.getTransform(), za = mt.a || 1, camx = (-mt.e + c.canvas.width / 2) / za;
  c.fillStyle = "#2b3442"; c.fillRect(camx - 1400, 40, 2800, 154);
  c.fillStyle = "#334155"; c.fillRect(camx - 1400, 188, 2800, 8);
  c.textAlign = "center"; c.textBaseline = "alphabetic";
  c.fillStyle = "#e2e8f0"; c.font = "800 22px system-ui,sans-serif";
  c.fillText("إنجليزي", camx, 96);
  c.fillStyle = "#cbd5e1"; c.font = "800 17px system-ui,sans-serif";
  c.fillText("الوحدة ١ والوحدة ٢", camx, 124);
  c.fillStyle = "#94a3b8"; c.font = "700 13px system-ui,sans-serif";
  c.fillText("Unit 1 & Unit 2", camx, 148);
  c.font = "700 11px system-ui,sans-serif"; c.fillStyle = "#7c8aa0";
  c.fillText("Inside the World of Care · The Power of Machines", camx, 168);
  if(!st) return;
  G.items.forEach(function(it){
    var near = Math.hypot(W.P.x - it.x, W.P.y - it.y) < it.r + 60;
    if(it.kind === "chip"){
      var held = st.carried && st.carried.w === it.w.w;
      c.fillStyle = held ? "rgba(253,230,138,.92)" : "rgba(15,23,42,.92)";
      rr(c, it.x - 75, it.y - 26, 150, 52, 12); c.fill();
      c.strokeStyle = near ? "#fde68a" : "rgba(147,197,253,.6)"; c.lineWidth = 2; c.stroke();
      c.fillStyle = held ? "#111827" : "#e8f1ff"; c.font = "800 16px ui-monospace,Menlo,monospace";
      c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(it.w.w, it.x, it.y + 1);
    } else {
      c.fillStyle = "rgba(233,238,245,.96)";
      rr(c, it.x - 84, it.y - 46, 168, 92, 14); c.fill();
      c.strokeStyle = near ? "#f59e0b" : "rgba(30,41,59,.45)"; c.lineWidth = near ? 4 : 2; c.stroke();
      c.fillStyle = "#0f172a"; c.textAlign = "center"; c.textBaseline = "middle";
      var text = st.kind === "w" ? it.w.gl : it.w.sit;
      var lines = wrap(text, 20);
      c.font = "800 15px system-ui,sans-serif";
      var y0 = it.y - (lines.length - 1) * 10;
      lines.forEach(function(l, i){ c.fillText(l, it.x, y0 + i * 20); });
      c.font = "800 12px system-ui,sans-serif"; c.fillStyle = "#64748b";
      c.fillText(st.kind === "w" ? "المعنى" : "الموقف", it.x, it.y + 36);
    }
  });
  /* the lesson this set comes from, on the board */
  var tt = TITLES.eng2v;
  c.fillStyle = "rgba(255,255,255,.82)"; rr(c, 318, 216, 464, 86, 12); c.fill();
  c.strokeStyle = "rgba(30,41,59,.3)"; c.lineWidth = 2; c.stroke();
  c.textAlign = "center"; c.textBaseline = "alphabetic";
  c.fillStyle = "#0f172a"; c.font = "800 13px system-ui,sans-serif";
  c.fillText(tt.ar, 550, 240);
  c.fillStyle = "#475569"; c.font = "700 10.5px system-ui,sans-serif";
  wrap("المصدر: " + tt.src, 60).slice(0, 2).forEach(function(ln, k){ c.fillText(ln, 550, 262 + k * 15); });
  if(st.carried){
    var px = W.P.x, py = W.P.y - 96;
    c.fillStyle = "rgba(253,230,138,.95)"; rr(c, px - 70, py - 20, 140, 40, 10); c.fill();
    c.fillStyle = "#111827"; c.font = "800 16px ui-monospace,Menlo,monospace";
    c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(st.carried.w, px, py);
  }
};
function wrap(s, n){
  var out = [], cur = "";
  s.split(" ").forEach(function(w){
    if((cur + " " + w).trim().length > n && cur){ out.push(cur); cur = w; } else { cur = (cur + " " + w).trim(); }
  });
  if(cur) out.push(cur);
  return out.slice(0, 3);
}

/* ================= sentence order: reported speech ================= */
function orderBench(){
  var items = shuffle(E2.order), i = 0;
  openP();
  function render(){
    var it = items[i], toks = shuffle(it.target.replace(/\.$/, "").split(" "));
    panel.innerHTML = '<div class="sb"><h3>🧩 رتّب الجملة · ' + AR(i + 1) + ' من ' + AR(items.length) + '</h3>' +
      '<div class="tk">حوّل الكلام المباشر لكلام منقول: دوس على الكلمات بالترتيب.</div>' +
      '<div class="qq">' + esc(it.direct) + '</div>' +
      '<div class="line" id="e2line">—</div>' +
      '<div id="e2toks">' + toks.map(function(w, k){ return '<button class="tok" data-k="' + k + '">' + esc(w) + '</button>'; }).join("") + '</div>' +
      '<div class="ctl"><button data-reset="1">امسح</button></div>' +
      '<button class="go" data-chk="1">اتأكد</button><div id="e2fb"></div>' +
      refs(["eng2g"]) + '<button class="cl">قفل</button></div>';
    panel._st = {it: it, toks: toks, built: []};
  }
  function line(){
    var st = panel._st, el = document.getElementById("e2line");
    el.textContent = st.built.length ? st.built.map(function(k){ return st.toks[k]; }).join(" ") + "." : "—";
  }
  panel.onclick = function(e){
    var b = e.target.closest("button"); if(!b) return;
    if(b.classList.contains("cl")){ closeP(); return; }
    W.sTap();
    var st = panel._st;
    if(b.dataset.k !== undefined && !b.disabled){
      st.built.push(+b.dataset.k); b.disabled = true; b.style.opacity = ".35"; line(); return;
    }
    if(b.dataset.reset){ render(); return; }
    if(b.dataset.chk){
      var made = st.built.map(function(k){ return st.toks[k]; }).join(" ");
      var want = st.it.target.replace(/\.$/, "");
      var fb = document.getElementById("e2fb");
      if(made === want){
        fb.innerHTML = '<div class="fb good">صح: <span class="en">' + esc(st.it.target) + '</span>' +
          tm([["Reported speech", "الكلام المنقول"], ["backshift", "الزمن بيرجع خطوة"]]) +
          '<button class="go" data-next="1">' + (i < items.length - 1 ? "اللي بعده" : "خلصت، تمام") + '</button></div>';
        W.sGood();
      } else {
        fb.innerHTML = '<div class="fb bad">لسه مش مظبوطة. ' + st.it.hint + ' جرّب تاني.</div>';
        W.sBad();
      }
    }
    if(b.dataset.next){
      if(i < items.length - 1){ i++; render(); } else closeP();
    }
  };
  render();
}

/* ================= Unit 2 questions ================= */
function mcqBench(){
  var items = shuffle(E2.mc), i = 0;
  openP();
  function render(){
    var it = items[i], opts = shuffle(it.opts);
    panel.innerHTML = '<div class="sb"><h3>الوحدة ٢ · قواعد ومهارات · ' + AR(i + 1) + ' من ' + AR(items.length) + '</h3>' +
      '<div class="qq' + (isEn(it.q) ? "" : " ar") + '">' + esc(it.q) + '</div>' +
      opts.map(function(o, k){ return '<button class="op' + (isEn(o) ? "" : " ar") + '" data-k="' + k + '">' + esc(o) + '</button>'; }).join("") +
      '<div id="e2mfb"></div>' + refs(it.src === "g" ? ["eng2g"] : ["eng2s"]) + '<button class="cl">قفل</button></div>';
    panel._m = {it: it, opts: opts};
  }
  panel.onclick = function(e){
    var b = e.target.closest("button"); if(!b) return;
    if(b.classList.contains("cl")){ closeP(); return; }
    W.sTap();
    if(b.dataset.k !== undefined){
      var m = panel._m, right = m.it.opts[m.it.a], fb = document.getElementById("e2mfb");
      if(m.opts[+b.dataset.k] === right){
        fb.innerHTML = '<div class="fb good">صح: <span class="en">' + esc(right) + '</span><div>' + m.it.why + '</div>' +
          '<button class="go" data-next="1">' + (i < items.length - 1 ? "اللي بعده" : "خلصت، تمام") + '</button></div>';
        W.sGood();
      } else {
        fb.innerHTML = '<div class="fb bad">لأ، الصح: <span class="en">' + esc(right) + '</span><div>' + m.it.why + '</div><div>اقراها وجرّب تاني.</div></div>';
        W.sBad();
      }
    } else if(b.dataset.next){
      if(i < items.length - 1){ i++; render(); } else closeP();
    }
  };
  render();
}

/* ================= three more places in the English house ================= */
S.items.push({x: 150, y: 470, r: 72, label: "شيل الكلمة للمعنى 🧺", fn: function(){ carry("w"); }});
S.items.push({x: 950, y: 470, r: 72, label: "طابق التعبير بالموقف 🗂", fn: function(){ carry("s"); }});
S.items.push({x: 550, y: 215, r: 84, label: "رتّب الجملة (الوحدة ٢) 🧩", fn: orderBench});
S.items.push({x: 550, y: 640, r: 74, label: "أسئلة الوحدة ٢ 📝", fn: mcqBench, alt: true});

/* leaving the room drops an unfinished carry game */
var exitItem = S.items.filter(function(it){ return it.label === "اخرج للشارع"; })[0];
if(exitItem){
  var oldFn = exitItem.fn;
  exitItem.fn = function(){ clearGame(); oldFn(); };
}
})();
