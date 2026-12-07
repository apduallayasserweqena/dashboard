/* ===== الدروس والمكتبة — extension module ===== */
/* extra lesson packs: loaded in order before this module boots */
(function(){
  /* الحزم بقت مشفّرة: lock.js بيفكها ويشغّلها قبل ما الملف ده يتحمّل، وبيسيب علامة __PACKS_PRELOADED__.
     لو العلامة موجودة منعملش document.write (وده كان هيشيل الصفحة كلها بعد التحميل). */
  if(window.__PACKS_PRELOADED__){ return; }
  var packs=['lessons-econ.js','lessons-math.js','lessons-social.js','lessons-eng.js','lessons-ar.js','lessons-rel.js','lessons-g3.js'];
  for(var i=0;i<packs.length;i++){ document.write('<script src="'+packs[i]+'"><\/script>'); }
})();
(function(){
"use strict";
if(!window.LESSONS){ return; }
const L = window.LESSONS;
const esc2 = s => String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");

/* ---------- styles ---------- */
const css = `
.ls-sub{display:grid;grid-template-columns:1fr 1fr;gap:10px}
@media(min-width:720px){.ls-sub{grid-template-columns:repeat(3,1fr)}}
.ls-subcard{background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:13px;cursor:pointer;box-shadow:var(--shadow);display:flex;flex-direction:column;gap:6px}
.ls-subcard:active{transform:scale(.985)}
.ls-subcard .ic{width:38px;height:38px;border-radius:11px;display:flex;align-items:center;justify-content:center;font-size:18px;background:var(--soft);border:1px solid var(--line)}
.ls-subcard h3{font-size:14px;font-weight:800;line-height:1.3}
.ls-subcard .en{font-size:11.5px;color:var(--tx2);direction:ltr;text-align:right}
.ls-subcard .mt{font-size:11.5px;color:var(--tx2);font-weight:700}
.ls-unit{margin-top:14px}
.ls-unit>h4{font-size:13px;font-weight:800;color:var(--tx2);margin-bottom:8px}
.ls-row{display:flex;align-items:center;gap:10px;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:11px 12px;margin-bottom:8px;cursor:pointer}
.ls-row .n{width:30px;height:30px;flex:0 0 30px;border-radius:9px;background:var(--soft);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:13px}
.ls-row .tx{flex:1;min-width:0}
.ls-row .tx b{display:block;font-size:13.5px;font-weight:800;line-height:1.35}
.ls-row .tx span{display:block;font-size:11.5px;color:var(--tx2);direction:ltr;text-align:right}
.ls-row .st{font-size:11px;font-weight:800;padding:3px 8px;border-radius:999px;background:var(--soft);color:var(--tx2);white-space:nowrap}
.ls-row .st.ok{background:rgba(5,150,105,.12);color:var(--ok)}
.ls-head{display:flex;align-items:center;gap:10px;margin-bottom:10px}
.ls-back{border:1px solid var(--line);background:var(--card2);border-radius:11px;padding:7px 11px;font-size:12.5px;font-weight:800;cursor:pointer}
.ls-seg{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:5px;margin-bottom:12px}
.ls-seg button{border:0;background:transparent;border-radius:10px;padding:8px 2px;font-size:12px;font-weight:800;color:var(--tx2);cursor:pointer}
.ls-seg button.on{background:var(--accent);color:var(--accent-tx)}
.ls-body{background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:15px;box-shadow:var(--shadow)}
.ls-h2{font-size:15px;font-weight:800;margin:16px 0 8px;padding-inline-start:9px;border-inline-start:4px solid var(--accent);line-height:1.4}
.ls-h2:first-child{margin-top:0}
.ls-h3{font-size:13.5px;font-weight:800;margin:13px 0 6px;color:var(--tx)}
.ls-p{font-size:13.5px;line-height:1.85;margin:0 0 9px}
.ls-term{display:grid;grid-template-columns:1fr;gap:2px;background:var(--card2);border:1px solid var(--line);border-radius:12px;padding:10px 12px;margin:0 0 10px}
.ls-term .en{font-weight:800;font-size:13px;color:var(--accent);direction:ltr;text-align:left}
.ls-term .ar{font-size:13px;line-height:1.75}
.ls-code{background:#0b1220;color:#dbe6ff;border-radius:12px;padding:11px 12px;overflow:auto;direction:ltr;text-align:left;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12.2px;line-height:1.65;margin:0 0 10px;white-space:pre}
[data-theme="dark"] .ls-code{background:#060b15;border:1px solid var(--line)}
.ls-note{border-radius:12px;padding:10px 12px;font-size:13px;line-height:1.75;margin:0 0 10px;background:rgba(37,99,235,.08);border:1px solid rgba(37,99,235,.22)}
.ls-note.warn{background:rgba(180,83,9,.1);border-color:rgba(180,83,9,.3)}
.ls-note.ok{background:rgba(5,150,105,.1);border-color:rgba(5,150,105,.28)}
.ls-note b{font-weight:800}
.ls-tbl{width:100%;border-collapse:collapse;font-size:12.5px;margin:0 0 12px;display:block;overflow-x:auto}
.ls-tbl th,.ls-tbl td{border:1px solid var(--line);padding:7px 9px;text-align:right;vertical-align:top}
.ls-tbl th{background:var(--card2);font-weight:800;font-size:12px}
.ls-tbl td.en,.ls-tbl th.en{direction:ltr;text-align:left}
.ltr-run{unicode-bidi:isolate;font-family:"Segoe UI",Roboto,Arial,sans-serif;font-size:.95em}
.ls-fig{background:var(--card2);border:1px solid var(--line);border-radius:12px;padding:10px;margin:0 0 12px;text-align:center}
.ls-fig svg{max-width:100%;height:auto}
.ls-fig .cap{font-size:11.5px;color:var(--tx2);margin-top:6px;font-weight:700}
.ls-ul{margin:0 0 10px;padding-inline-start:20px;font-size:13.5px;line-height:1.85}
.ls-ul li{margin-bottom:4px}
.ls-sum{font-size:13.5px;line-height:1.9}
.ls-sum li{margin-bottom:7px}
.ls-key{background:linear-gradient(180deg,var(--soft),transparent);border:1px solid var(--line);border-radius:12px;padding:11px 13px;margin-top:12px}
.ls-key h5{margin:0 0 7px;font-size:12.5px;font-weight:800;color:var(--accent)}
.ls-key li{font-size:13px;line-height:1.8}
.ls-link{display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:800;background:var(--card2);border:1px solid var(--line);border-radius:11px;padding:9px 11px;margin-top:12px}
.ls-q{border:1px solid var(--line);border-radius:12px;padding:12px;margin-bottom:10px;background:var(--card2)}
.ls-q .qn{font-size:11px;font-weight:800;color:var(--tx2);margin-bottom:5px}
.ls-q .qt{font-size:13.5px;font-weight:700;line-height:1.7;margin-bottom:9px}
.ls-opt{display:block;width:100%;text-align:right;border:1px solid var(--line);background:var(--card);border-radius:10px;padding:9px 11px;font-size:13px;margin-bottom:6px;cursor:pointer;line-height:1.6}
.ls-opt.en{direction:ltr;text-align:left}
.ls-opt:disabled{opacity:1;cursor:default}
.ls-opt.right{border-color:var(--ok);background:rgba(5,150,105,.12);font-weight:800}
.ls-opt.wrong{border-color:var(--danger);background:rgba(220,38,38,.1)}
.ls-fb{font-size:12.5px;line-height:1.75;margin-top:6px;padding:8px 10px;border-radius:10px;background:var(--soft);display:none}
.ls-fb.on{display:block}
.ls-quiztop{display:flex;justify-content:space-between;align-items:center;font-size:12.5px;font-weight:800;color:var(--tx2);margin-bottom:10px}
.ls-bar{height:7px;background:var(--line);border-radius:999px;overflow:hidden;margin-bottom:14px}
.ls-bar i{display:block;height:100%;background:var(--accent);width:0;transition:width .25s}
.ls-game{text-align:center}
.ls-game .tm{font-size:30px;font-weight:800;font-variant-numeric:tabular-nums}
.ls-game .gq{font-size:16px;font-weight:800;line-height:1.6;margin:12px 0 14px;min-height:52px}
.ls-game .row{display:grid;grid-template-columns:1fr 1fr;gap:9px}
.ls-empty{font-size:13px;color:var(--tx2);text-align:center;padding:18px}
`;
const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

/* ---------- nav ---------- */
const nav = document.querySelector("#nav");
const btn = document.createElement("button");
btn.dataset.tab = "lessons";
btn.id = "nav-lessons";
btn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M8 7h7M8 11h5"/></svg><span>الدروس</span>';
nav.insertBefore(btn, nav.children[1]);
nav.style.gridTemplateColumns = "repeat("+nav.children.length+",1fr)";

const sec = document.createElement("section");
sec.id = "tab-lessons"; sec.className = "panel";
sec.innerHTML = '<div id="lsHost"></div>';
document.querySelector("#tab-today").parentNode.appendChild(sec);

/* ---------- state ---------- */
function LP(){ if(!S.lessons) S.lessons = {}; return S.lessons; }
function lpGet(id){ const p = LP()[id] || {}; return {read:!!p.read, quiz:p.quiz||0, game:p.game||0}; }
function lpSet(id, patch){ const p = LP(); p[id] = Object.assign({}, p[id]||{}, patch); if(window.save) save(); }

/* ---------- data helpers ---------- */
const host = () => document.getElementById("lsHost");
function allLessons(){ const out=[]; (L.subjects||[]).forEach(s=>(s.units||[]).forEach(u=>(u.lessons||[]).forEach(l=>out.push({s,u,l})))); return out; }
function subjOf(id){ return (L.subjects||[]).find(s=>s.id===id); }

/* ---------- views ---------- */
let view = {kind:"home", subject:null, lesson:null, tab:"explain"};

function render(){
  const h = host(); if(!h) return;
  if(view.kind==="lesson") return renderLesson();
  if(view.kind==="subject") return renderSubject();
  return renderHome();
}

function renderHome(){
  const subs = L.subjects||[];
  let html = '<div class="card"><div class="sh"><h2>مكتبة المذاكرة</h2><span class="hint">'+allLessons().length+' درس جاهز</span></div>'+
    '<p class="small muted" style="margin-bottom:12px">كل مادة: شرح كامل بالترتيب اللي مدرسك بيدرّس بيه، وملخص سريع للمراجعة قبل الامتحان، وأسئلة متصححة على طول، ولعبة على كل درس. والملفات الأصلية اللي نزلت في الكلاسروم موجودة جوّه كل درس.</p>'+
    '<div class="ls-sub">' + subs.map(s=>{
      const ls = (s.units||[]).reduce((a,u)=>a+(u.lessons||[]).length,0);
      const done = (s.units||[]).reduce((a,u)=>a+(u.lessons||[]).filter(l=>lpGet(l.id).read).length,0);
      return '<div class="ls-subcard" data-sub="'+esc2(s.id)+'">'+
        '<div class="ic">'+esc2(s.icon||"📘")+'</div>'+
        '<h3>'+esc2(s.ar)+'</h3><div class="en">'+esc2(s.en||"")+'</div>'+
        '<div class="mt">'+ls+' درس · خلصت '+done+'</div></div>';
    }).join("") + '</div></div>';
  host().innerHTML = html;
  document.querySelectorAll("#lsHost [data-sub]").forEach(el=>el.onclick=()=>{ view={kind:"subject",subject:el.dataset.sub}; render(); window.scrollTo({top:0}); });
}

function renderSubject(){
  const s = subjOf(view.subject); if(!s) return renderHome();
  let html = '<div class="ls-head"><button class="ls-back" id="lsBack">→ المكتبة</button>'+
    '<div style="flex:1"><div class="eyebrow" style="font-size:11.5px;font-weight:800;color:var(--accent)">'+esc2(s.en||"")+'</div>'+
    '<h2 style="font-size:16px;font-weight:800">'+esc2(s.ar)+'</h2></div></div>';
  (s.units||[]).forEach(u=>{
    html += '<div class="ls-unit"><h4>'+esc2(u.ar)+'</h4>';
    (u.lessons||[]).forEach((l,i)=>{
      const p = lpGet(l.id);
      const stt = p.quiz ? 'امتحان '+p.quiz+'%' : (p.read ? 'قرأته' : 'لسه');
      html += '<div class="ls-row" data-les="'+esc2(l.id)+'">'+
        '<div class="n">'+(i+1)+'</div>'+
        '<div class="tx"><b>'+esc2(l.ar)+'</b><span>'+esc2(l.en||"")+'</span></div>'+
        '<div class="st '+(p.quiz>=60?'ok':'')+'">'+esc2(stt)+'</div></div>';
    });
    html += '</div>';
  });
  if(!(s.units||[]).length) html += '<div class="ls-empty">المادة دي لسه بتتجهز.</div>';
  host().innerHTML = html;
  document.getElementById("lsBack").onclick = ()=>{ view={kind:"home"}; render(); };
  document.querySelectorAll("#lsHost [data-les]").forEach(el=>el.onclick=()=>openLesson(el.dataset.les));
}

function findLesson(id){
  for(const s of (L.subjects||[])) for(const u of (s.units||[])) for(const l of (u.lessons||[])) if(l.id===id) return {s,u,l};
  return null;
}
function showLessons(){
  document.querySelectorAll(".panel").forEach(x=>x.classList.toggle("on", x.id==="tab-lessons"));
  document.querySelectorAll("#nav button").forEach(b=>b.classList.toggle("on", b.dataset.tab==="lessons"));
}
window.addEventListener("hashchange", function(){
  const h = location.hash || "";
  if(h.indexOf("#l=")===0){
    const parts = h.slice(3).split("/");
    openLesson(parts[0]);
    if(parts[1]){ view.tab = parts[1]; renderLesson(); }
  } else if(h === "#lessons"){
    const b = document.getElementById("nav-lessons"); if(b) b.click();
  }
});
function openLesson(id){
  const f = findLesson(id); if(!f) return;
  showLessons();
  view = {kind:"lesson", subject:f.s.id, lesson:id, tab:"explain"};
  render(); window.scrollTo({top:0});
}

function renderLesson(){
  const f = findLesson(view.lesson); if(!f) return renderHome();
  const l = f.l, p = lpGet(l.id);
  let html = '<div class="ls-head"><button class="ls-back" id="lsBack">→ '+esc2(f.s.ar)+'</button>'+
    '<div style="flex:1;min-width:0"><div class="eyebrow" style="font-size:11px;font-weight:800;color:var(--accent)">'+esc2(f.u.ar)+'</div>'+
    '<h2 style="font-size:15.5px;font-weight:800;line-height:1.4">'+esc2(l.ar)+'</h2></div></div>';
  const tabs = [["explain","الشرح"],["summary","الملخص"],["quiz","الأسئلة"],["game","اللعبة"]];
  html += '<div class="ls-seg">'+tabs.map(t=>'<button data-lt="'+t[0]+'" class="'+(view.tab===t[0]?"on":"")+'">'+t[1]+'</button>').join("")+'</div>';
  html += '<div class="ls-body" id="lsBody"></div>';
  host().innerHTML = html;
  document.getElementById("lsBack").onclick = ()=>{ view={kind:"subject",subject:f.s.id}; render(); };
  document.querySelectorAll("#lsHost [data-lt]").forEach(b=>b.onclick=()=>{ view.tab=b.dataset.lt; renderLesson(); });
  renderTab(f);
}

function renderTab(f){
  const l = f.l, box = document.getElementById("lsBody"); if(!box) return;
  if(view.tab==="explain"){ box.innerHTML = renderExplain(l); if(!lpGet(l.id).read) lpSet(l.id,{read:true}); }
  else if(view.tab==="summary"){ box.innerHTML = renderSummary(l); if(!lpGet(l.id).read) lpSet(l.id,{read:true}); }
  else if(view.tab==="quiz"){ box.innerHTML = renderQuizShell(l); startQuizL(l); }
  else { box.innerHTML = renderGameShell(l); startGame(l); }
}

/* ---------- block renderer ---------- */
function mix(t){
  if(!t) return "";
  var s2 = String(t);
  // wrap Latin parenthesised runs so RTL text doesn't flip their brackets
  s2 = s2.replace(/\(([^()]*[A-Za-z][^()]*)\)/g, '<span class="ltr-run" dir="ltr">($1)</span>');
  return s2;
}
function blk(b){
  if(typeof b === "string") return '<p class="ls-p">'+b+'</p>';
  const t = b.t || "p";
  if(t==="h2") return '<h3 class="ls-h2">'+mix(esc2(b.x))+'</h3>';
  if(t==="h3") return '<h4 class="ls-h3">'+mix(esc2(b.x))+'</h4>';
  if(t==="p") return '<p class="ls-p">'+b.x+'</p>';
  if(t==="term") return '<div class="ls-term"><div class="en">'+esc2(b.en)+'</div><div class="ar">'+b.ar+'</div></div>';
  if(t==="code") return '<pre class="ls-code">'+esc2(b.x)+'</pre>'+(b.note?'<p class="ls-p small muted">'+b.note+'</p>':'');
  if(t==="note") return '<div class="ls-note '+(b.k||"")+'">'+b.x+'</div>';
  if(t==="ul") return '<ul class="ls-ul">'+((b.x||b.items||[]).map(i=>'<li>'+i+'</li>').join(""))+'</ul>';
  if(t==="tbl") return '<table class="ls-tbl"><thead><tr>'+b.head.map((h,i)=>'<th class="'+(b.enCols&&b.enCols.indexOf(i)>=0?"en":"")+'">'+esc2(h)+'</th>').join("")+'</tr></thead><tbody>'+
    b.rows.map(r=>'<tr>'+r.map((c,i)=>'<td class="'+(b.enCols&&b.enCols.indexOf(i)>=0?"en":"")+'">'+c+'</td>').join("")+'</tr>').join("")+'</tbody></table>';
  if(t==="fig") return '<div class="ls-fig">'+b.svg+(b.cap?'<div class="cap">'+esc2(b.cap)+'</div>':'')+'</div>';
  return '<p class="ls-p">'+String(b.x||"")+'</p>';
}

function renderExplain(l){
  let html = "";
  (l.explain||[]).forEach(b=>{ html += blk(b); });
  if(l.drive && l.drive.url){
    html += '<a class="ls-link" href="'+esc2(l.drive.url)+'" target="_blank" rel="noopener">📎 '+esc2(l.drive.label||"ملف المدرس الأصلي")+'</a>';
  }
  return html;
}

function renderSummary(l){
  let html = '<h3 class="ls-h2">ملخص الدرس — للمراجعة السريعة</h3>';
  if(l.summary && l.summary.points){
    html += '<ul class="ls-sum ls-ul">'+l.summary.points.map(p=>'<li>'+p+'</li>').join("")+'</ul>';
  }
  if(l.summary && l.summary.key){
    html += '<div class="ls-key"><h5>اللي لازم يكون في دمك</h5><ul class="ls-ul">'+l.summary.key.map(p=>'<li>'+p+'</li>').join("")+'</ul></div>';
  }
  if(l.summary && l.summary.table){
    html += blk(l.summary.table);
  }
  if(l.drive && l.drive.url){
    html += '<a class="ls-link" href="'+esc2(l.drive.url)+'" target="_blank" rel="noopener">📎 '+esc2(l.drive.label||"ملف المدرس الأصلي")+'</a>';
  }
  return html;
}

/* ---------- quiz ---------- */
const Q = {};
function renderQuizShell(l){
  return '<div class="ls-quiztop"><span id="lsqProg">—</span><span id="lsqScore">0 صح</span></div>'+
    '<div class="ls-bar"><i id="lsqBar"></i></div><div id="lsqHost"></div>';
}
function startQuizL(l){
  Q.state = {l, i:0, score:0, answered:false, qs:(l.quiz||[])};
  if(!Q.state.qs.length){ document.getElementById("lsqHost").innerHTML = '<div class="ls-empty">أسئلة الدرس ده لسه بتتجهز.</div>'; return; }
  drawQ();
}
function drawQ(){
  const s = Q.state, q = s.qs[s.i];
  document.getElementById("lsqProg").textContent = (s.i+1)+" / "+s.qs.length;
  document.getElementById("lsqBar").style.width = Math.round(s.i/s.qs.length*100)+"%";
  const isEn = function(t){ return /^[\s\d\W]*[A-Za-z]/.test(t) && !/[\u0600-\u06FF]/.test(t); };
  let html = '<div class="ls-q"><div class="qn">سؤال '+(s.i+1)+'</div><div class="qt'+(isEn(q.q)?" en":"")+'"'+(isEn(q.q)?' dir="ltr" style="text-align:left"':'')+'>'+q.q+'</div>';
  q.opts.forEach((o,i)=>{ const en=isEn(o); html += '<button class="ls-opt'+(en?" en":"")+'"'+(en?' dir="ltr"':'')+' data-o="'+i+'">'+o+'</button>'; });
  html += '<div class="ls-fb" id="lsFb"></div></div>';
  document.getElementById("lsqHost").innerHTML = html;
  document.querySelectorAll("#lsqHost .ls-opt").forEach(b=>b.onclick=()=>answerL(+b.dataset.o));
  s.answered = false;
}
function answerL(i){
  const s = Q.state; if(s.answered) return; s.answered = true;
  const q = s.qs[s.i];
  document.querySelectorAll("#lsqHost .ls-opt").forEach((el,k)=>{
    el.disabled = true;
    if(k===q.a) el.classList.add("right"); else if(k===i) el.classList.add("wrong");
  });
  const fb = document.getElementById("lsFb"); fb.classList.add("on");
  if(i===q.a){ s.score++; fb.innerHTML = '<b>صح ✓</b> — '+(q.why||q.e||''); if(window.addXP) addXP(4); }
  else { fb.innerHTML = '<b>الإجابة الصح: '+q.opts[q.a]+'</b> — '+(q.why||q.e||''); }
  document.getElementById("lsqScore").textContent = s.score+" صح";
  const last = s.i === s.qs.length-1;
  const btn = document.createElement("button");
  btn.className = "btn"; btn.style.marginTop = "10px";
  btn.textContent = last ? "شوف النتيجة" : "السؤال اللي بعده";
  btn.onclick = ()=>{ if(last) finishL(); else { s.i++; drawQ(); } };
  document.getElementById("lsqHost").querySelector(".ls-q").appendChild(btn);
}
function finishL(){
  const s = Q.state, pct = Math.round(s.score/s.qs.length*100);
  const p = lpGet(s.l.id); if(pct > p.quiz) lpSet(s.l.id,{quiz:pct});
  document.getElementById("lsqBar").style.width = "100%";
  document.getElementById("lsqProg").textContent = "النتيجة";
  document.getElementById("lsqScore").textContent = s.score+"/"+s.qs.length;
  document.getElementById("lsqHost").innerHTML = '<div class="ls-q" style="text-align:center">'+
    '<div style="font-size:34px;font-weight:800">'+pct+'%</div>'+
    '<div class="qt">'+(pct>=80?"ممتاز — الدرس ده تمام":(pct>=50?"كويس، راجع اللي غلطت فيه":"محتاج ترجع للشرح تاني"))+'</div>'+
    '<button class="btn" id="lsqAgain">امتحن تاني</button></div>';
  document.getElementById("lsqAgain").onclick = ()=>{ startQuizL(s.l); };
}

/* ---------- game: 60-second true/false on the lesson ---------- */
function renderGameShell(l){
  return '<div class="ls-game" id="lsGame"><div class="ls-quiztop"><span id="lsgScore">0 صح</span><span class="tm" id="lsgTime">60</span></div>'+
    '<div class="gq" id="lsgQ">—</div><div class="row"><button class="btn ok" id="lsgT">صح ✓</button><button class="btn ghost" id="lsgF">غلط ✗</button></div>'+
    '<p class="small muted" style="margin-top:12px" id="lsgHint">60 ثانية — إجابات سريعة على الدرس ده.</p></div>';
}
function startGame(l){
  const items = (l.game && l.game.items || []).slice();
  const hostEl = document.getElementById("lsGame");
  if(!items.length){ hostEl.innerHTML = '<div class="ls-empty">لعبة الدرس ده لسه بتتجهز.</div>'; return; }
  let i = 0, score = 0, left = 60, on = true;
  const tEl = document.getElementById("lsgTime"), sEl = document.getElementById("lsgScore"), qEl = document.getElementById("lsgQ");
  function next(){
    const txt = items[i % items.length][0];
    qEl.textContent = txt; i++;
    const en = /^[\s\d\W]*[A-Za-z]/.test(txt) && !/[\u0600-\u06FF]/.test(txt);
    qEl.setAttribute("dir", en ? "ltr" : "rtl");
  }
  function tick(){ left--; tEl.textContent = left; if(left<=0) stop(); }
  let iv = setInterval(tick, 1000);
  function stop(){
    on = false; clearInterval(iv);
    const p = lpGet(l.id); if(score > p.game) lpSet(l.id,{game:score});
    if(window.addXP) addXP(score*2);
    hostEl.innerHTML = '<div style="padding:14px 4px"><div style="font-size:34px;font-weight:800">'+score+'</div>'+
      '<p class="small muted" style="margin-bottom:12px">إجابة صح في 60 ثانية</p><button class="btn" id="lsgAgain">العب تاني</button></div>';
    document.getElementById("lsgAgain").onclick = ()=>startGame(l);
  }
  function answer(v){
    if(!on) return;
    const truth = items[(i-1+items.length) % items.length][1];
    if(v === truth){ score++; sEl.textContent = score+" صح"; }
    next();
  }
  document.getElementById("lsgT").onclick = ()=>answer(true);
  document.getElementById("lsgF").onclick = ()=>answer(false);
  next();
}

/* ---------- nav wiring ---------- */
btn.onclick = function(){
  if(window.goTab) goTab("lessons"); else { document.querySelectorAll(".panel").forEach(p=>p.classList.toggle("on", p.id==="tab-lessons")); }
  render();
};
window.lsOpen = openLesson;
render();
if((location.hash||"").indexOf("#l=")===0){
  const parts = location.hash.slice(3).split("/");
  openLesson(parts[0]);
  if(parts[1]){ view.tab = parts[1]; renderLesson(); }
}
else if((location.hash||"").replace("#","")==="lessons"){
  document.querySelectorAll(".panel").forEach(x=>x.classList.toggle("on", x.id==="tab-lessons"));
  document.querySelectorAll("#nav button").forEach(b=>b.classList.toggle("on", b.dataset.tab==="lessons"));
}

/* ---------- build stamp: آخر تحديث ---------- */
(function(){
  var BUILD = "2026-12-07T18:15"; /* يتح تحديثه مع كل نشر */
  var MONTHS=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
  function lessonCount(){
    var n=0, subs=(window.LESSONS&&window.LESSONS.subjects)||[];
    for(var i=0;i<subs.length;i++){ var us=subs[i].units||[]; for(var j=0;j<us.length;j++){ n+=(us[j].lessons||[]).length; } }
    return n;
  }
  function fmt(iso){
    var d=new Date(iso);
    if(isNaN(d.getTime())) return iso;
    var h=d.getHours(), m=d.getMinutes(), ap=h<12?"ص":"م", hh=h%12; if(hh===0) hh=12;
    return d.getDate()+" "+MONTHS[d.getMonth()]+" "+hh+":"+(m<10?"0"+m:m)+" "+ap;
  }
  function paint(){
    var f=document.querySelector(".foot"); if(!f) return;
    var el=document.getElementById("buildStamp");
    if(!el){
      el=document.createElement("div");
      el.id="buildStamp";
      el.style.cssText="margin-top:10px;font-size:11px;letter-spacing:.2px;opacity:.6";
      f.appendChild(el);
    }
    el.textContent="آخر تحديث: "+fmt(BUILD)+" · "+lessonCount()+" درس";
  }
  paint();
  window.addEventListener("load", paint);
  setTimeout(paint, 1500);
  setTimeout(paint, 4000);
})();

})();
