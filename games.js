/* ===== ساحة الألعاب — games module (additive) ===== */
(function(){
"use strict";

/* ---------- store ---------- */
function ST(){ try{ return (typeof S!=="undefined") ? S : null; }catch(e){ return null; } }
function persist(){ try{ if(typeof save==="function") save(); }catch(e){} }
function grantXP(n){ n = Math.max(0, Math.round(n||0)); if(!n) return; try{ if(typeof addXP==="function") addXP(n); }catch(e){} }
function GS(){
  const s = ST();
  if(!s) return {best:{}, plays:0, daily:{}, total:0};
  if(!s.games || typeof s.games!=="object") s.games = {};
  const g = s.games;
  if(!g.best) g.best = {};
  if(!g.daily) g.daily = {};
  if(typeof g.plays!=="number") g.plays = 0;
  if(typeof g.total!=="number") g.total = 0;
  return g;
}
function dkey(d){ const p=n=>String(n).padStart(2,"0"); return d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate()); }
function playStreak(){
  const g = GS(); let n = 0; const d = new Date();
  if(!g.daily[dkey(d)]) d.setDate(d.getDate()-1);
  for(let i=0;i<400;i++){ if(g.daily[dkey(d)]){ n++; d.setDate(d.getDate()-1); } else break; }
  return n;
}
function markPlay(){
  const g = GS(); const k = dkey(new Date());
  g.daily[k] = (g.daily[k]||0) + 1; g.plays++; persist();
}
function bestOf(id){ const b = GS().best[id]; return (b && b.score) || 0; }
function saveBest(id, score, extra){
  const g = GS(); const cur = g.best[id] || {score:0};
  const isNew = score > (cur.score||0);
  if(isNew) g.best[id] = Object.assign({}, cur, extra||{}, {score:score, at:Date.now()});
  g.total = (g.total||0) + score;
  persist();
  return isNew;
}

/* ---------- daily challenge ---------- */
function hashStr(str){ let h=2166136261; for(let i=0;i<str.length;i++){ h^=str.charCodeAt(i); h=(h*16777619)>>>0; } return h>>>0; }
function chalSubjects(){
  const L = window.LESSONS, out = [];
  if(!L || !L.subjects) return out;
  L.subjects.forEach(function(s){
    let n = 0;
    (s.units||[]).forEach(function(u){ (u.lessons||[]).forEach(function(l){
      n += (l.quiz||[]).length;
      n += (l.explain||[]).filter(function(b){ return b.t === "term"; }).length;
    }); });
    if(n >= 8) out.push({id:s.id, ar:s.ar || s.id});
  });
  return out;
}
function subCounts(sub){
  const p = buildPool();
  const items = p.items.filter(function(x){ return x.sub === sub; });
  const terms = p.terms.filter(function(x){ return x.sub === sub; });
  const gate = items.filter(function(it){
    return it.q.length <= 120 && it.a.length <= 20 && it.wrong.filter(function(w){ return w.length <= 20; }).length >= 2;
  });
  return {items:items.length, terms:terms.length, gate:gate.length, termq:p.termq.filter(function(x){ return x.sub === sub; }).length};
}
function subOKFor(sub, id){
  if(!sub) return false;
  const c = subCounts(sub);
  if(id === "runner") return c.gate >= 6;
  if(id === "cannon") return (c.termq + c.gate) >= 6;
  if(id === "memory" || id === "connect") return c.terms >= 6;
  return false;
}
function chalToday(){
  const g = GS(); const d = dkey(new Date());
  if(g.chal && g.chal.d === d) return g.chal;
  const h = hashStr("chal-"+d);
  const subs = chalSubjects();
  const gm = GAMES.length ? GAMES[h % GAMES.length] : null;
  const sb0 = subs.length ? subs[(h>>>9) % subs.length] : null;
  const sb = (gm && sb0 && subOKFor(sb0.id, gm.id)) ? sb0 : null;
  g.chal = {d:d, id: gm ? gm.id : "", sub: sb ? sb.id : "", subAr: sb ? sb.ar : "", score:0, done:false};
  persist();
  return g.chal;
}
function tillMidnight(){
  const now = new Date();
  const t = new Date(now.getFullYear(), now.getMonth(), now.getDate()+1, 0, 0, 0);
  const ms = t - now, hh = Math.floor(ms/3600000), mm = Math.floor((ms%3600000)/60000);
  return "باقي " + hh + " ساعة و" + (mm<10?"0":"") + mm + " دقيقة";
}
function chalCard(){
  const c = chalToday(); const gm = gameById(c.id);
  if(!gm) return "";
  let h = '<div class="gm-daily'+(c.done?" done":"")+'">';
  h += '<div class="hd"><span class="lb">تحدي النهاردة</span><span class="cl">'+esc(tillMidnight())+'</span></div>';
  h += '<div class="tt">'+esc(gm.name)+(c.subAr? ' · '+esc(c.subAr) : '')+'</div>';
  if(c.done){
    h += '<div class="st">نتيجتك <b>'+c.score+'</b> نقطة. محاولة واحدة كل يوم — تحدي جديد بكرة الصبح.</div>';
    h += '<div class="bt"><span class="got">خلصت محاولة النهاردة ✓</span></div>';
  } else {
    h += '<div class="st">لعبة النهاردة'+(c.subAr? ' من '+esc(c.subAr) : '')+' — محاولة واحدة بس، و+30 نقطة زيادة لو خلصتها.</div>';
    h += '<div class="bt"><button id="gmChalBtn">ابدأ التحدي</button></div>';
  }
  h += '</div>';
  return h;
}

/* ---------- personal record board ---------- */
function board(){
  const g = GS(), hist = g.hist || [], now = Date.now(), wk = 7*86400000;
  let cur = 0, prev = 0;
  hist.forEach(function(x){ const a = now - x.t; if(a < wk) cur += x.s; else if(a < 2*wk) prev += x.s; });
  const mx = Math.max(cur, prev, 1);
  let dl;
  if(!prev && !cur) dl = "لسه مفيش لعب مسجّل";
  else if(!prev) dl = "أول أسبوع ليك — خلّي الرقم ده يكبر";
  else if(cur > prev) dl = "+"+Math.round((cur-prev)/prev*100)+"% أحسن من الأسبوع اللي فات";
  else if(cur === prev) dl = "نفس رقم الأسبوع اللي فات";
  else dl = "أقل من الأسبوع اللي فات بـ "+Math.round((prev-cur)/prev*100)+"%";
  let h = '<div class="gm-sec">سجلّي</div><div class="gm-board">';
  h += '<div class="wk"><div class="ttl">الأسبوع ده ضد الأسبوع اللي فات</div>'+
    '<div class="row"><span>الأسبوع ده</span><div class="bar"><i style="width:'+Math.round(cur/mx*100)+'%"></i></div><b>'+cur+'</b></div>'+
    '<div class="row pr"><span>اللي فات</span><div class="bar"><i style="width:'+Math.round(prev/mx*100)+'%"></i></div><b>'+prev+'</b></div>'+
    '<div class="dl">'+esc(dl)+'</div></div>';
  h += '<div class="tbl">';
  GAMES.forEach(function(gm){
    const b = g.best[gm.id] || {}, plays = hist.filter(function(x){ return x.id === gm.id; }).length;
    h += '<div class="rw"><span class="nm">'+esc(gm.name)+'</span><span class="pl">'+plays+' مرة</span><b>'+(b.score||0)+'</b></div>';
  });
  h += '</div></div>';
  return h;
}

/* ---------- small utils ---------- */
const $ = (s,r) => (r||document).querySelector(s);
const $$ = (s,r) => Array.from((r||document).querySelectorAll(s));
const esc = s => String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
function shuffle(a){ a = a.slice(); for(let i=a.length-1;i>0;i--){ const j = Math.floor(Math.random()*(i+1)); const t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
function pick(a){ return a[Math.floor(Math.random()*a.length)]; }
function clamp(v,a,b){ return v<a?a:(v>b?b:v); }
function trunc(s,n){ s = String(s||""); return s.length>n ? s.slice(0,n-1)+"…" : s; }

/* ---------- question fuel from his lessons ---------- */
let POOL = null;
function lessonsList(){
  const out = [];
  const L = window.LESSONS; if(!L || !L.subjects) return out;
  L.subjects.forEach(s => (s.units||[]).forEach(u => (u.lessons||[]).forEach(l => out.push({s:s, u:u, l:l}))));
  return out;
}
/* items: {q, a, wrong:[..], why, sub, subAr, lesson, kind} */
function buildPool(){
  if(POOL) return POOL;
  const items = [], terms = [];
  lessonsList().forEach(function(row){
    const l = row.l, subAr = row.s.ar || "", subId = row.s.id || "";
    (l.quiz||[]).forEach(function(q){
      const opts = (q.opts||[]).map(String);
      if(!opts.length || typeof q.a !== "number") return;
      const correct = opts[q.a]; if(!correct) return;
      const wrong = opts.filter((o,i)=>i!==q.a);
      items.push({q:String(q.q||""), a:correct, wrong:wrong, why:String(q.why||""),
        sub:subId, subAr:subAr, lesson:l.ar||"", lessonId:l.id, kind:"quiz"});
    });
    (l.explain||[]).forEach(function(b){
      if(b.t === "term" && b.en && b.ar){
        terms.push({en:String(b.en), ar:String(b.ar), sub:subId, subAr:subAr, lesson:l.ar||"", lessonId:l.id});
      }
    });
  });
  /* gate-friendly: short question + short options */
  const gate = items.filter(function(it){
    return it.q.length <= 120 && it.a.length <= 20 && it.wrong.filter(w=>w.length<=20).length >= 2;
  }).map(function(it){
    return {q:it.q, a:it.a, wrong:shuffle(it.wrong.filter(w=>w.length<=20)).slice(0,2), why:it.why,
      sub:it.sub, subAr:it.subAr, lesson:it.lesson, kind:it.kind};
  });
  /* term pool: prompt = Arabic meaning, answer = English term */
  const tpool = [];
  if(terms.length >= 4){
    terms.forEach(function(t){
      const others = shuffle(terms.filter(x=>x.en!==t.en)).slice(0,3).map(x=>x.en);
      if(others.length < 2) return;
      tpool.push({q:"إيه المصطلح الإنجليزي لـ: "+trunc(t.ar, 110), a:t.en, wrong:others,
        why:t.en+" — "+trunc(t.ar,90), sub:t.sub, subAr:t.subAr, lesson:t.lesson, kind:"term"});
    });
  }
  POOL = {items:items, terms:terms, gate:gate.length>=6?gate:[], termq:tpool};
  return POOL;
}
function poolView(){
  const p = buildPool();
  const sub = (window.GM && window.GM.day && window.GM.day.sub) || "";
  if(!sub) return p;
  const f = function(arr){ const x = (arr||[]).filter(function(it){ return it.sub === sub; }); return x.length ? x : (arr||[]); };
  return {items:f(p.items), terms:f(p.terms), gate:f(p.gate), termq:f(p.termq)};
}
function questionMix(kind){
  const p = poolView();
  let arr = [];
  if(kind === "physics" || kind === "prog"){
    arr = p.termq.concat(p.items).filter(x=>x.sub===kind);
  } else {
    arr = p.termq.concat(p.items);
  }
  if(!arr.length) arr = p.items.concat(p.termq);
  if(!arr.length){ const raw = buildPool(); arr = raw.items.concat(raw.termq); }
  return shuffle(arr);
}

/* ---------- module css ---------- */
const CSS = `
#tab-games{padding:0}
.gm-hero{background:linear-gradient(135deg,#1d4ed8,#0ea5e9 60%,#22d3ee);color:#fff;border-radius:18px;padding:16px;box-shadow:var(--shadow);position:relative;overflow:hidden}
.gm-hero::after{content:"";position:absolute;inset:auto -30px -60px auto;width:160px;height:160px;border-radius:50%;background:rgba(255,255,255,.14)}
.gm-hero h2{font-size:19px;font-weight:800;letter-spacing:-.3px}
.gm-hero p{font-size:12.5px;opacity:.92;margin-top:3px}
.gm-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:12px;position:relative;z-index:1}
.gm-stat{background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.22);border-radius:12px;padding:7px 9px}
.gm-stat b{display:block;font-size:16px;font-weight:800;font-variant-numeric:tabular-nums}
.gm-stat span{font-size:10.5px;opacity:.9;font-weight:700}
.gm-sec{font-size:13px;font-weight:800;color:var(--tx2);margin:16px 0 8px}
.gm-daily{margin-top:14px;background:linear-gradient(135deg,#7c3aed,#2563eb);color:#fff;border-radius:18px;padding:14px;box-shadow:var(--shadow);position:relative;overflow:hidden}
.gm-daily.done{background:linear-gradient(135deg,#0f766e,#059669)}
.gm-daily .hd{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11.5px;font-weight:800}
.gm-daily .hd .lb{background:rgba(255,255,255,.22);padding:3px 10px;border-radius:999px}
.gm-daily .cl{font-variant-numeric:tabular-nums;opacity:.92}
.gm-daily .tt{font-size:18px;font-weight:800;margin-top:9px;line-height:1.35}
.gm-daily .st{font-size:12px;opacity:.94;margin-top:5px;line-height:1.65}
.gm-daily .bt{margin-top:12px}
.gm-daily button{background:#fff;color:#1e3a8a;border:0;border-radius:12px;padding:11px 20px;font-size:13.5px;font-weight:800;cursor:pointer;font-family:inherit}
.gm-daily .got{display:inline-block;background:rgba(255,255,255,.2);border:1px solid rgba(255,255,255,.38);border-radius:999px;padding:6px 12px;font-size:12px;font-weight:800}
.gm-board{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:13px;box-shadow:var(--shadow)}
.gm-board .wk .ttl{font-size:12px;font-weight:800;color:var(--tx2);margin-bottom:8px}
.gm-board .row{display:flex;align-items:center;gap:8px;font-size:11.5px;font-weight:700;margin-top:7px}
.gm-board .row span{width:76px;flex:0 0 76px;color:var(--tx2)}
.gm-board .bar{flex:1;height:10px;border-radius:999px;background:var(--soft);overflow:hidden;border:1px solid var(--line)}
.gm-board .bar i{display:block;height:100%;background:linear-gradient(90deg,#2563eb,#22d3ee)}
.gm-board .row.pr .bar i{background:linear-gradient(90deg,#94a3b8,#cbd5e1)}
.gm-board .row b{width:46px;text-align:left;font-variant-numeric:tabular-nums;font-size:12px}
.gm-board .dl{font-size:11.5px;color:var(--tx2);margin-top:9px;font-weight:700}
.gm-board .tbl{margin-top:12px;border-top:1px solid var(--line);padding-top:6px}
.gm-board .rw{display:flex;align-items:center;gap:8px;padding:7px 0;font-size:12.5px;border-bottom:1px solid var(--line)}
.gm-board .rw:last-child{border-bottom:0}
.gm-board .rw .nm{flex:1;font-weight:800}
.gm-board .rw .pl{font-size:11px;color:var(--tx2);font-weight:700}
.gm-board .rw b{font-variant-numeric:tabular-nums;font-size:13px;color:var(--accent)}
.gm-cards{display:grid;grid-template-columns:1fr;gap:10px;align-items:stretch}
@media(min-width:680px){.gm-cards{grid-template-columns:1fr 1fr}}
@media(min-width:1000px){.gm-cards{grid-template-columns:repeat(3,1fr)}}
.gm-card{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:13px;box-shadow:var(--shadow);display:flex;gap:12px;align-items:flex-start;cursor:pointer;height:100%}
.gm-card:active{transform:scale(.99)}
.gm-card .ic{width:48px;height:48px;flex:0 0 48px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:23px;background:var(--soft);border:1px solid var(--line)}
.gm-card .tx{flex:1;min-width:0;display:flex;flex-direction:column;height:100%}
.gm-card h3{font-size:14.5px;font-weight:800;line-height:1.3}
.gm-card .ds{font-size:12px;color:var(--tx2);margin-top:2px;line-height:1.55}
.gm-card .mt{display:flex;gap:6px;flex-wrap:wrap;margin-top:7px}
.gm-tag{font-size:10.5px;font-weight:800;padding:3px 8px;border-radius:999px;background:var(--soft);border:1px solid var(--line);color:var(--tx2)}
.gm-tag.b{background:var(--chip);color:var(--chip-tx);border-color:transparent}
.gm-tag.g{background:rgba(5,150,105,.12);color:var(--ok);border-color:transparent}
.gm-play{margin-top:auto;padding-top:9px;display:inline-flex;align-items:center;gap:6px;font-size:12.5px;font-weight:800;color:var(--accent)}
.gm-play span{background:var(--soft);border:1px solid var(--line);border-radius:999px;padding:4px 11px}
/* game shell */
.gm-bar{display:flex;align-items:center;gap:8px;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:8px 10px;margin-bottom:8px;box-shadow:var(--shadow)}
.gm-bar .bk{border:1px solid var(--line);background:var(--card2);border-radius:10px;padding:5px 10px;font-size:12px;font-weight:800;cursor:pointer}
.gm-bar .nm{font-size:12.5px;font-weight:800;flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.gm-bar .bk{padding:5px 8px}
.gm-hud{flex:0 0 auto}
.gm-hud{display:flex;gap:6px;align-items:center}
.gm-pill{font-size:11.5px;font-weight:800;background:var(--card2);border:1px solid var(--line);border-radius:999px;padding:4px 9px;font-variant-numeric:tabular-nums;white-space:nowrap}
.gm-pill.life{color:var(--danger)}
.gm-stage{position:relative;background:#0a0f1c;border-radius:16px;overflow:hidden;border:1px solid var(--line);box-shadow:var(--shadow);touch-action:none;user-select:none;-webkit-user-select:none}
.gm-stage canvas{display:block;width:100%;height:100%}
.gm-ov{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center;padding:20px;background:rgba(6,11,22,.82);backdrop-filter:blur(3px);color:#e9eefb;z-index:5}
.gm-ov h3{font-size:20px;font-weight:800}
.gm-ov p{font-size:13px;line-height:1.7;max-width:34ch;opacity:.92}
.gm-ov .big{font-size:34px;font-weight:800;font-variant-numeric:tabular-nums;line-height:1}
.gm-ov .btns{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:4px}
.gm-ov .btn{background:#fff;color:#0a0f1c}
.gm-ov .btn.ghost{background:rgba(255,255,255,.14);color:#fff;border:1px solid rgba(255,255,255,.3)}
.gm-keys{font-size:11px;opacity:.75;margin-top:2px}
.gm-toast{position:absolute;left:50%;transform:translateX(-50%);bottom:12px;max-width:88%;background:rgba(5,150,105,.94);color:#fff;font-size:12.5px;font-weight:800;padding:7px 12px;border-radius:999px;z-index:4;opacity:0;transition:opacity .18s;pointer-events:none;text-align:center;line-height:1.4}
.gm-toast.bad{background:rgba(220,38,38,.95)}
.gm-hint{font-size:11.5px;color:var(--tx2);text-align:center;margin-top:8px;line-height:1.6}
.gm-lvl{display:flex;align-items:center;gap:8px;margin-top:10px;font-size:11.5px;font-weight:800;color:var(--tx2)}
.gm-lvl .b{flex:1;height:8px;border-radius:999px;background:var(--card2);border:1px solid var(--line);overflow:hidden}
.gm-lvl .b i{display:block;height:100%;background:linear-gradient(90deg,#2563eb,#22d3ee);border-radius:999px}
/* dom games */
.gm-dom{background:#0a0f1c;color:#e9eefb;border-radius:16px;padding:14px;border:1px solid var(--line);min-height:420px;position:relative;touch-action:manipulation}
.gm-dom .qm{font-size:14px;font-weight:800;line-height:1.65;margin-bottom:12px;direction:ltr;text-align:left;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);border-radius:12px;padding:10px 12px}
.gm-dom .qm.ar{direction:rtl;text-align:right}
.gm-dom .gm-pill{background:rgba(255,255,255,.13);border-color:rgba(255,255,255,.24);color:#e9eefb}
.gm-dom .gm-pill.life{color:#fca5a5}
.gm-dom .qm small{display:block;font-size:11px;opacity:.7;font-weight:700;margin-top:5px;direction:rtl;text-align:right}
.gm-tiles{display:grid;gap:8px}
.gm-tile{background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.18);border-radius:12px;padding:11px 12px;font-size:13.5px;font-weight:700;cursor:pointer;direction:ltr;text-align:left;line-height:1.45;font-family:ui-monospace,Menlo,Consolas,monospace}
.gm-tile:active{transform:scale(.99)}
.gm-tile.ok{background:rgba(5,150,105,.85);border-color:transparent;color:#fff}
.gm-tile.bad{background:rgba(220,38,38,.9);border-color:transparent;color:#fff;animation:gmsh .3s}
.gm-tile.used{opacity:.35;pointer-events:none}
@keyframes gmsh{0%,100%{transform:translateX(0)}25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
.gm-fb{margin-top:10px;font-size:12.5px;line-height:1.6;border-radius:10px;padding:8px 10px;background:rgba(255,255,255,.08);display:none}
.gm-fb.on{display:block}
.gm-mem{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.gm-mc{aspect-ratio:1/1.15;border-radius:12px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.18);display:flex;align-items:center;justify-content:center;text-align:center;padding:7px;font-size:11.5px;font-weight:700;cursor:pointer;line-height:1.35;overflow:hidden;word-break:break-word}
.gm-mc.up{background:rgba(37,99,235,.9);border-color:transparent}
.gm-mc.done{background:rgba(5,150,105,.75);border-color:transparent;opacity:.65;pointer-events:none}
.gm-mc .bk{font-size:22px;opacity:.5}
.gm-mc.en{font-family:ui-monospace,Menlo,Consolas,monospace;direction:ltr}
.gm-track{position:relative;height:56px;border-radius:14px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);margin:6px 0 14px;overflow:hidden}
.gm-zone{position:absolute;top:0;bottom:0;background:rgba(16,185,129,.5);border-left:2px solid #10b981;border-right:2px solid #10b981}
.gm-marker{position:absolute;top:-3px;bottom:-3px;width:4px;margin-left:-2px;background:#fff;box-shadow:0 0 12px rgba(255,255,255,.9);border-radius:2px}
.gm-tapzone{height:104px;border-radius:18px;display:flex;align-items:center;justify-content:center;font-size:21px;font-weight:800;background:linear-gradient(135deg,#2563eb,#7c3aed);color:#fff;cursor:pointer;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;transition:transform .08s,background .15s}
.gm-tapzone.ok{background:linear-gradient(135deg,#059669,#10b981)}
.gm-tapzone.bad{background:linear-gradient(135deg,#b91c1c,#ef4444)}
.gm-tapzone:active{transform:scale(.985)}
.gm-tip{font-size:12px;opacity:.72;text-align:center;margin-top:12px;line-height:1.65}
.gm-conn{position:relative;display:grid;grid-template-columns:1fr 1fr;gap:10px 14px;margin-bottom:6px}
.gm-lines{position:absolute;inset:0;pointer-events:none;z-index:0;overflow:visible}
.gm-col{display:flex;flex-direction:column;gap:10px;position:relative;z-index:1}
.gm-chip{min-height:52px;display:flex;align-items:center;justify-content:center;text-align:center;padding:9px 10px;border-radius:12px;font-size:12.5px;font-weight:700;line-height:1.4;background:rgba(255,255,255,.1);border:1.5px solid rgba(255,255,255,.18);cursor:pointer;transition:background .12s,border-color .12s,transform .1s;-webkit-tap-highlight-color:transparent;word-break:break-word}
.gm-chip:active{transform:scale(.985)}
.gm-chip.sel{background:rgba(37,99,235,.55);border-color:#60a5fa}
.gm-chip.done{background:rgba(5,150,105,.45);border-color:#10b981;opacity:.85}
.gm-chip.bad{background:rgba(185,28,28,.5);border-color:#ef4444}
.gm-mid{display:flex;flex-direction:column;justify-content:center}
`;

/* ---------- nav + panel ---------- */
function buildShell(){
  const nav = $("#nav"); if(!nav) return null;
  if($("#nav-games")) return $("#tab-games");
  const btn = document.createElement("button");
  btn.dataset.tab = "games"; btn.id = "nav-games";
  btn.innerHTML = '<svg viewBox="0 0 24 24"><rect x="2.5" y="7" width="19" height="10.5" rx="5"/><path d="M7 12.2h3M8.5 10.7v3M15.6 11.6h.01M18 13.4h.01"/></svg><span>الألعاب</span>';
  const lessonsBtn = $("#nav-lessons");
  if(lessonsBtn && lessonsBtn.nextSibling) nav.insertBefore(btn, lessonsBtn.nextSibling);
  else nav.appendChild(btn);
  nav.style.gridTemplateColumns = "repeat("+nav.children.length+",1fr)";
  nav.style.fontSize = "10px";
  const sec = document.createElement("section");
  sec.id = "tab-games"; sec.className = "panel";
  sec.innerHTML = '<div class="wrap" style="padding:14px 13px 10px"><div id="gmHost"></div></div>';
  const anchor = $("#tab-lessons") || $("#tab-today");
  anchor.parentNode.insertBefore(sec, anchor.nextSibling);
  return sec;
}

/* ---------- registry ---------- */
const GAMES = [];
function register(def){ GAMES.push(def); }
function gameById(id){ return GAMES.filter(g=>g.id===id)[0]; }

/* ---------- hub ---------- */
const host = () => $("#gmHost");
function hub(){
  const g = GS();
  const lvl = Math.floor(((ST()&&ST().xp)||0)/150)+1;
  let h = '<div class="gm-hero"><h2>ساحة الألعاب</h2><p>أسئلة دروسك بقت لعبة. العب، اكسب نقط، وارجع للدرس وانت فاكره.</p>'+
    '<div class="gm-stats">'+
      '<div class="gm-stat"><b>'+lvl+'</b><span>مستواك</span></div>'+
      '<div class="gm-stat"><b>'+playStreak()+'</b><span>يوم لعب متواصل</span></div>'+
      '<div class="gm-stat"><b>'+(g.total||0)+'</b><span>إجمالي النقط</span></div>'+
    '</div></div>';
  h += chalCard();
  if(window.GM.ach) h += window.GM.ach.html();
  h += '<div class="gm-sec">اختار لعبة</div><div class="gm-cards">';
  GAMES.forEach(function(gm){
    const b = bestOf(gm.id);
    h += '<div class="gm-card" data-game="'+gm.id+'">'+
      '<div class="ic">'+gm.icon+'</div>'+
      '<div class="tx"><h3>'+esc(gm.name)+'</h3><div class="ds">'+esc(gm.desc)+'</div>'+
      '<div class="mt">'+gm.tags.map((t,i)=>'<span class="gm-tag'+(i===0?" b":"")+'">'+esc(t)+'</span>').join("")+
      (b? '<span class="gm-tag g">أحسن: '+b+'</span>':'')+'</div>'+
      '<div class="gm-play"><span>العب اللعبة</span></div></div></div>';
  });
  h += '</div>';
  h += board();
  h += '<div class="gm-hint">كل لعبة ليها وضع «ساحة» من غير أسئلة لو عايز تلعب على المهارة بس.</div>';
  host().innerHTML = h;
  $$("#gmHost [data-game]").forEach(function(el){ el.onclick = function(){ openGame(el.dataset.game); }; });
  const cb = $("#gmChalBtn"); if(cb) cb.onclick = function(){ openGame(chalToday().id, {chal:true}); };
}

/* ---------- game shell ---------- */
let CUR = null;   /* {def, raf, cleanup, el} */
function openGame(id, opts){
  const gm = gameById(id); if(!gm) return;
  const chal = !!(opts && opts.chal);
  const c0 = chal ? chalToday() : null;
  window.GM.day = chal ? {sub:c0.sub, chal:true} : null;
  const h = host(); if(!h) return;
  h.innerHTML = '<div class="gm-bar"><button class="bk" id="gmBack">← رجوع</button>'+
    '<div class="nm">'+esc(gm.name)+'</div>'+
    '<div class="gm-hud" id="gmHud"></div></div>'+
    '<div id="gmStageHost"></div>';
  $("#gmBack").onclick = function(){ closeGame(); };
  const stageHost = $("#gmStageHost");
  const api = {
    hud: function(html){ const el = $("#gmHud"); if(el) el.innerHTML = html; },
    pill: function(txt, cls){ return '<span class="gm-pill'+(cls?" "+cls:"")+'">'+esc(txt)+'</span>'; },
    toast: function(msg, bad){ toast(msg, bad); },
    over: function(opts){ overlay(opts); },
    clearOverlay: function(){ const o = $(".gm-ov"); if(o) o.remove(); },
    exit: function(){ closeGame(); },
    stat: function(o){ try{ if(window.GM.ach) window.GM.ach.stat(o); }catch(e){} },
    award: function(score, extra){
      const isNew = saveBest(gm.id, score, extra||{});
      const g2 = GS();
      g2.hist = g2.hist || [];
      g2.hist.push({t:Date.now(), id:gm.id, s:Math.round(score)||0});
      if(g2.hist.length > 400) g2.hist = g2.hist.slice(-400);
      let bonus = 0, chalDone = false;
      if(chal){
        const c = chalToday();
        if(!c.done){ c.score = Math.round(score)||0; c.done = true; c.at = Date.now(); bonus = 30; chalDone = true; }
      }
      const gain = Math.max(1, Math.round(score/4)) + (isNew?15:0) + bonus;
      grantXP(gain);
      markPlay();
      try{ if(window.GM.ach) window.GM.ach.check(); }catch(e){}
      return {gain:gain, isNew:isNew, chal:chalDone, bonus:bonus};
    }
  };
  CUR = {def:gm, api:api, chal:chal};
  document.body.classList.add("gm-playing");
  window.scrollTo(0,0);
  gm.mount(stageHost, api);
}
function toast(msg, bad){
  const st = $(".gm-stage") || $(".gm-dom"); if(!st) return;
  let el = $(".gm-toast", st.parentNode) || $(".gm-toast");
  if(!el){ el = document.createElement("div"); el.className = "gm-toast"; (st.parentNode||st).appendChild(el); }
  el.className = "gm-toast"+(bad?" bad":"");
  el.textContent = msg; el.style.opacity = "1";
  clearTimeout(el.__t); el.__t = setTimeout(function(){ el.style.opacity = "0"; }, 1500);
}
function overlay(o){
  const st = $(".gm-stage") || $(".gm-dom"); if(!st) return;
  const old = $(".gm-ov", st.parentNode); if(old) old.remove();
  const ov = document.createElement("div"); ov.className = "gm-ov";
  ov.innerHTML = '<h3>'+esc(o.title||"خلصت")+'</h3>'+
    (o.big!=null?'<div class="big">'+esc(String(o.big))+'</div>':'')+
    (o.line?'<p>'+o.line+'</p>':'')+
    '<div class="btns">'+(o.buttons||[]).map(function(b,i){
      return '<button class="btn'+(b.ghost?" ghost":"")+'" data-i="'+i+'">'+esc(b.label)+'</button>';
    }).join("")+'</div>'+
    (o.keys?'<div class="gm-keys">'+esc(o.keys)+'</div>':'');
  (st.parentNode||st).appendChild(ov);
  $$("[data-i]", ov).forEach(function(b){
    b.onclick = function(){ const spec = (o.buttons||[])[+b.dataset.i]; if(spec && spec.fn) spec.fn(); };
  });
}
function closeGame(){
  window.GM.day = null;
  if(CUR && CUR.def && CUR.def.destroy){ try{ CUR.def.destroy(); }catch(e){} }
  CUR = null; document.body.classList.remove("gm-playing"); hub();
  try{ if(typeof goTab==="function") goTab("games"); }catch(e){}
}
function stageSize(cv, maxH){
  const rect = cv.getBoundingClientRect();
  const w = Math.max(240, Math.round(rect.width));
  const h = Math.max(260, Math.round(rect.height));
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  cv.width = Math.round(w*dpr); cv.height = Math.round(h*dpr);
  const ctx = cv.getContext("2d");
  ctx.setTransform(dpr,0,0,dpr,0,0);
  return {w:w, h:h, ctx:ctx};
}
function stageBox(hostEl, cssHeight){
  hostEl.innerHTML = '<div class="gm-stage" style="height:'+(cssHeight||"62vh")+';max-height:560px;min-height:360px"><canvas id="gmCv"></canvas></div>';
  return $("#gmCv", hostEl);
}

/* ---------- init ---------- */
function init(){
  const style = document.createElement("style"); style.id = "gmStyles"; style.textContent = CSS;
  document.head.appendChild(style);
  const sec = buildShell(); if(!sec) return;
  const btn = $("#nav-games");
  if(btn) btn.onclick = function(){ if(typeof goTab==="function") goTab("games"); hub(); };
  hub();
  const hh = (location.hash||"").replace("#","");
  const wantGames = (hh === "games" || hh.indexOf("games/") === 0) ||
    (function(){ try{ return S && S.lastTab === "games"; }catch(e){ return false; } })();
  if(wantGames && typeof goTab === "function") goTab("games");
}
window.GM = {register:register, init:init, openGame:openGame, pool:poolView, state:{GS:GS, persist:persist, streak:playStreak, xp:function(){ return (ST()&&ST().xp)||0; }}, utils:{shuffle:shuffle, pick:pick, clamp:clamp, esc:esc, trunc:trunc}};
})();

/* ===== extra css ===== */
(function(){
  const s = document.createElement("style"); s.textContent = `
#gmStageHost{position:relative}
body.gm-playing .hero{display:none!important}
body.gm-playing .foot{display:none!important}
.gm-qbar{position:absolute;left:8px;right:8px;top:8px;background:rgba(8,13,24,.9);border:1px solid rgba(255,255,255,.18);border-radius:12px;padding:8px 11px;font-size:12.5px;font-weight:800;line-height:1.5;color:#fff;z-index:3;text-align:center}
.gm-qbar.warn{border-color:rgba(248,113,113,.75);background:rgba(60,10,14,.92)}
.gm-qbar.ok{border-color:rgba(52,211,153,.75);background:rgba(6,40,30,.92)}
.gm-qbar small{display:block;font-weight:700;font-size:11px;opacity:.78;margin-top:3px;line-height:1.5}
`;
  document.head.appendChild(s);
})();

/* ===== 1) عدّاء البايت ===== */
(function(){
  const U = window.GM.utils, esc = U.esc, clamp = U.clamp;
  let raf = 0;

  function mount(hostEl, api){
    hostEl.innerHTML = '<div class="gm-stage" style="height:calc(100vh - 175px);min-height:340px;max-height:640px"><canvas></canvas></div>';
    const stage = hostEl.querySelector(".gm-stage");
    const cv = stage.querySelector("canvas");
    const qbar = document.createElement("div"); qbar.className = "gm-qbar"; qbar.style.display = "none";
    stage.appendChild(qbar);

    let W = 300, H = 400, ctx = null;
    function size(){
      const r = stage.getBoundingClientRect();
      W = Math.max(240, Math.round(r.width)); H = Math.max(300, Math.round(r.height));
      const dpr = Math.min(2, window.devicePixelRatio||1);
      cv.width = Math.round(W*dpr); cv.height = Math.round(H*dpr);
      ctx = cv.getContext("2d"); ctx.setTransform(dpr,0,0,dpr,0,0);
    }
    size();
    const onResize = function(){ size(); };
    window.addEventListener("resize", onResize);

    const LANES = 3;
    let laneW = W/LANES;
    function laneX(i){ return laneW*(i+0.5); }
    const P = {lane:1, x:laneX(1), vy:0, jump:0, tilt:0};
    let ents = [], dist = 0, speed = 0, lives = 3, score = 0, combo = 0, bestCombo = 0;
    let spawnIn = 0, gateIn = 0, correctCount = 0, wrongCount = 0;
    let freeze = 0, mode = "quiz", paused = false, over = false, started = false;
    let pool = [], poolIdx = 0, flashG = 0, flashR = 0, tsec = 0, last = 0, running = true;
    const playerY = () => H - Math.max(92, H*0.19);

    function drawHud(){
      api.hud(api.pill("نقط "+score) + api.pill("❤".repeat(Math.max(0,lives)), "life") +
        (combo>1 ? api.pill("×"+combo) : "") + api.pill(mode==="quiz"?"أسئلة":"ساحة"));
    }
    function reset(){
      ents = []; dist = 0; speed = 235; lives = 3; score = 0; combo = 0; bestCombo = 0;
      spawnIn = 0.5; gateIn = 1.4; correctCount = 0; wrongCount = 0;
      freeze = 0; paused = false; over = false; started = true; flashG = 0; flashR = 0;
      P.lane = 1; P.x = laneX(1); P.vy = 0; P.jump = 0; P.tilt = 0;
      pool = U.shuffle(window.GM.pool().gate); poolIdx = 0;
      if(!pool.length) mode = "arcade";
      qbar.style.display = "none"; api.clearOverlay(); drawHud();
    }
    function nextQuestion(){
      if(!pool.length) return null;
      if(poolIdx >= pool.length){ pool = U.shuffle(pool); poolIdx = 0; }
      return pool[poolIdx++];
    }
    function showQ(txt, note, cls){
      qbar.style.display = "block"; qbar.setAttribute("dir","auto");
      qbar.className = "gm-qbar" + (cls ? " "+cls : "");
      qbar.innerHTML = esc(U.trunc(txt, 150)) + (note ? "<small>"+esc(note)+"</small>" : "");
    }
    function spawnObstacle(){
      const l = Math.floor(Math.random()*LANES);
      if(Math.random() < 0.3){ ents.push({t:"coin", lane:l, y:-40, r:11}); return; }
      ents.push({t:"bar", lane:l, y:-50, h:Math.max(28, H*0.05), w:laneW*0.66});
      if(Math.random() < 0.35) ents.push({t:"coin", lane:(l+1+Math.floor(Math.random()*2))%LANES, y:-100, r:11});
    }
    function spawnGate(){
      const q = nextQuestion(); if(!q){ mode = "arcade"; return; }
      const opts = U.shuffle([q.a].concat(q.wrong.slice(0,2)));
      ents.push({t:"gate", y:-(H*1.45), opts:opts, correct:opts.indexOf(q.a), q:q, resolved:false, hit:false});
      showQ(q.q, "كون في مسار الإجابة الصح قبل البوابة");
    }
    function moveLane(d){
      if(!started || paused || over) return;
      const nl = clamp(P.lane + d, 0, LANES-1);
      if(nl !== P.lane){ P.lane = nl; P.tilt = d; }
    }
    function doJump(){
      if(!started || paused || over) return;
      if(P.jump <= 0.5) P.vy = -Math.max(430, H*0.95);
    }

    let sx = 0, sy = 0, fired = false, tracking = false;
    stage.addEventListener("pointerdown", function(e){ tracking = true; fired = false; sx = e.clientX; sy = e.clientY; }, {passive:true});
    stage.addEventListener("pointermove", function(e){
      if(!tracking || fired) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if(Math.abs(dx) > 24 && Math.abs(dx) > Math.abs(dy)){ moveLane(dx > 0 ? 1 : -1); fired = true; }
      else if(dy < -28 && Math.abs(dy) > Math.abs(dx)){ doJump(); fired = true; }
    }, {passive:true});
    stage.addEventListener("pointerup", function(){ if(tracking && !fired) doJump(); tracking = false; }, {passive:true});

    function onKey(e){
      const k = e.key;
      if(k === "ArrowLeft" || k === "a" || k === "A"){ moveLane(-1); e.preventDefault(); }
      else if(k === "ArrowRight" || k === "d" || k === "D"){ moveLane(1); e.preventDefault(); }
      else if(k === "ArrowUp" || k === "w" || k === "W" || k === " "){ doJump(); e.preventDefault(); }
      else if(k === "p" || k === "P" || k === "Escape"){ if(started && !over) togglePause(); }
    }
    window.addEventListener("keydown", onKey);

    function togglePause(){
      paused = !paused;
      if(paused){
        api.over({title:"وقفة", big:score, line:"كمّل من مكانك.",
          buttons:[{label:"كمّل", fn:function(){ paused = false; api.clearOverlay(); }},
                   {label:"من الأول", ghost:true, fn:startMenu}]});
      } else api.clearOverlay();
    }
    function hit(){
      lives--; flashR = 0.4;
      if(lives <= 0){ lives = 0; gameOver(); } else api.toast("خسرت قلب", true);
      drawHud();
    }
    function gameOver(){
      over = true; started = false;
      if(correctCount >= 10 && wrongCount === 0) api.stat({clean:1});
      const res = api.award(score, {combo:bestCombo, correct:correctCount});
      api.over({title:"خلصت اللعبة", big:score,
        line:(res.isNew ? "<b>رقم قياسي جديد</b><br>" : "") + "صح: "+correctCount+" · غلط: "+wrongCount+" · أعلى سلسلة: "+bestCombo+"<br>+"+res.gain+" نقطة في مستواك",
        buttons:[{label:"العب تاني", fn:startMenu},{label:"الساحة", ghost:true, fn:function(){ api.exit(); }}]});
    }
    function startMenu(){
      over = false; started = false; paused = false;
      api.clearOverlay(); qbar.style.display = "none"; drawHud();
      api.over({title:"عدّاء البايت",
        line:"3 مسارات جري. اسحب يمين/شمال تغيّر المسار، ودوس تنطّ. البوابة فيها 3 إجابات: لازم تكون في مسار الإجابة الصح.<br>كيبورد: ← → مسار · مسافة نطّ · P وقفة",
        buttons:[{label:"بالأسئلة", fn:function(){ mode = "quiz"; reset(); }},
                 {label:"ساحة حرة", ghost:true, fn:function(){ mode = "arcade"; reset(); }}]});
    }

    function update(dt){
      tsec += dt;
      if(freeze > 0){ freeze -= dt; }
      else { speed = Math.min(640, speed + dt*9); dist += speed*dt; }
      P.x += (laneX(P.lane) - P.x) * Math.min(1, dt*14);
      P.tilt *= Math.max(0, 1-dt*6);
      if(P.vy !== 0 || P.jump > 0){
        P.vy += 1500*dt; P.jump -= P.vy*dt;
        if(P.jump <= 0){ P.jump = 0; P.vy = 0; }
      }
      const frozen = freeze > 0, py = playerY();
      for(let i=ents.length-1;i>=0;i--){
        const e = ents[i];
        if(!frozen) e.y += speed*dt;
        if(e.t === "coin"){
          if(Math.abs(e.y-py) < 26 && Math.abs(laneX(e.lane)-P.x) < laneW*0.4 && P.jump < 40){ ents.splice(i,1); score += 8; flashG = 0.2; continue; }
          if(e.y > H+40) ents.splice(i,1);
        } else if(e.t === "bar"){
          if(Math.abs(e.y-py) < e.h/2+16 && Math.abs(laneX(e.lane)-P.x) < laneW*0.42 && P.jump < e.h*0.8){ ents.splice(i,1); hit(); continue; }
          if(e.y > H+60) ents.splice(i,1);
        } else if(e.t === "gate"){
          if(!e.resolved && e.y > py-6 && e.y < py+34){
            e.resolved = true;
            if(P.lane === e.correct){
              e.hit = true; correctCount++; combo++; bestCombo = Math.max(bestCombo, combo);
              api.stat({correct:1, combo:combo});
              score += 25 + Math.min(40, combo*5); flashG = 0.45;
              api.toast("صح ✓ " + e.opts[e.correct] + (combo>1 ? "  ×"+combo : ""));
              showQ(e.q.q, "✓ "+e.opts[e.correct], "ok");
              setTimeout(function(){ if(qbar.className.indexOf("ok") > -1) qbar.style.display = "none"; }, 900);
            } else {
              combo = 0; wrongCount++; freeze = 1.7; api.stat({wrong:1});
              showQ("✗ "+e.opts[P.lane]+" — الصح: "+e.opts[e.correct], e.q.why || "", "warn");
              hit();
            }
          }
          if(e.y > H+80) ents.splice(i,1);
        }
      }
      if(!frozen){
        spawnIn -= dt; gateIn -= dt;
        const gateOn = ents.some(function(e){ return e.t === "gate" && e.y < H*0.9; });
        if(mode === "quiz"){
          if(!gateOn && gateIn <= 0){ spawnGate(); gateIn = 5.4 + Math.random()*2.2; spawnIn = Math.max(spawnIn, 2.4); }
          else if(!gateOn && spawnIn <= 0){ spawnObstacle(); spawnIn = Math.max(0.55, 1.35-dist/2600)*(0.75+Math.random()*0.6); }
        } else if(spawnIn <= 0){ spawnObstacle(); spawnIn = Math.max(0.5, 1.15-dist/3200)*(0.7+Math.random()*0.6); }
      }
      if(flashG > 0) flashG -= dt;
      if(flashR > 0) flashR -= dt;
      score = Math.max(score, Math.floor(dist/22) + correctCount*30);
      drawHud();
    }

    function roundRect(c, x, y, w, h, r){
      r = Math.min(r, w/2, h/2);
      c.beginPath(); c.moveTo(x+r,y); c.lineTo(x+w-r,y); c.quadraticCurveTo(x+w,y,x+w,y+r);
      c.lineTo(x+w,y+h-r); c.quadraticCurveTo(x+w,y+h,x+w-r,y+h);
      c.lineTo(x+r,y+h); c.quadraticCurveTo(x,y+h,x,y+h-r);
      c.lineTo(x,y+r); c.quadraticCurveTo(x,y,x+r,y); c.closePath();
    }
    function wrapText(c, text, maxW){
      const words = String(text||"").split(/\s+/), lines = []; let cur = "";
      words.forEach(function(w){
        const t = cur ? cur+" "+w : w;
        if(c.measureText(t).width > maxW && cur){ lines.push(cur); cur = w; } else cur = t;
      });
      if(cur) lines.push(cur);
      return lines;
    }
    function draw(){
      if(!ctx) return;
      const py = playerY();
      ctx.clearRect(0,0,W,H);
      const g = ctx.createLinearGradient(0,0,0,H);
      g.addColorStop(0,"#07101f"); g.addColorStop(.55,"#0b1a30"); g.addColorStop(1,"#061019");
      ctx.fillStyle = g; ctx.fillRect(0,0,W,H);
      const rg = ctx.createRadialGradient(W/2, H*0.06, 10, W/2, H*0.06, W*0.95);
      rg.addColorStop(0,"rgba(34,211,238,.20)"); rg.addColorStop(1,"rgba(34,211,238,0)");
      ctx.fillStyle = rg; ctx.fillRect(0,0,W,H*0.62);
      ctx.strokeStyle = "rgba(148,163,184,.16)"; ctx.lineWidth = 1;
      const off = (dist*0.6) % 46;
      for(let i=1;i<LANES;i++){
        ctx.beginPath();
        for(let y=-46+off; y<H+46; y+=46){ ctx.moveTo(laneW*i, y); ctx.lineTo(laneW*i, y+22); }
        ctx.stroke();
      }
      ctx.strokeStyle = "rgba(34,211,238,.32)"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(1,0); ctx.lineTo(1,H); ctx.moveTo(W-1,0); ctx.lineTo(W-1,H); ctx.stroke();

      ents.forEach(function(e){
        if(e.y < -300 || e.y > H+120) return;
        if(e.t === "coin"){
          const x = laneX(e.lane);
          ctx.save(); ctx.shadowColor = "rgba(250,204,21,.85)"; ctx.shadowBlur = 14;
          ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.arc(x, e.y, e.r, 0, Math.PI*2); ctx.fill(); ctx.restore();
          ctx.fillStyle = "rgba(120,53,15,.9)"; ctx.font = "bold 11px system-ui"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
          ctx.fillText("+", x, e.y+1);
        } else if(e.t === "bar"){
          const x = laneX(e.lane)-e.w/2, y = e.y-e.h/2;
          ctx.save(); ctx.fillStyle = "#b91c1c";
          roundRect(ctx, x, y, e.w, e.h, 8); ctx.fill();
          ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.lineWidth = 2;
          roundRect(ctx, x+2, y+2, e.w-4, e.h-4, 6); ctx.stroke();
          ctx.fillStyle = "rgba(255,255,255,.6)"; ctx.font = "bold 13px system-ui"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
          ctx.fillText("▲", laneX(e.lane), e.y+1); ctx.restore();
        } else if(e.t === "gate"){
          const gh = Math.max(92, H*0.19);
          for(let i=0;i<LANES;i++){
            const x = laneW*i+3, w = laneW-6, isC = (i === e.correct);
            ctx.save();
            if(e.resolved && e.hit && isC){ ctx.fillStyle = "rgba(5,150,105,.42)"; ctx.strokeStyle = "rgba(52,211,153,.95)"; }
            else if(e.resolved && !isC){ ctx.fillStyle = "rgba(30,41,59,.3)"; ctx.strokeStyle = "rgba(148,163,184,.3)"; }
            else { ctx.fillStyle = "rgba(37,99,235,.22)"; ctx.strokeStyle = "rgba(96,165,250,.85)"; }
            ctx.lineWidth = 2;
            roundRect(ctx, x, e.y-gh/2, w, gh, 12); ctx.fill(); ctx.stroke();
            const label = e.opts[i] || "";
            ctx.fillStyle = "#e9eefb"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
            ctx.direction = "rtl";
            let fs = 13;
            ctx.font = "800 "+fs+"px system-ui,sans-serif";
            let lines = wrapText(ctx, label, w-14);
            if(lines.length > 3){ fs = 11; ctx.font = "800 "+fs+"px system-ui,sans-serif"; lines = wrapText(ctx, label, w-14); }
            const lh = fs+3;
            lines.slice(0,4).forEach(function(ln, k){
              ctx.fillText(ln, laneW*i+laneW/2, e.y-(Math.min(lines.length,4)-1)*lh/2 + k*lh);
            });
            ctx.restore();
          }
        }
      });

      const pw = Math.min(laneW*0.62, 60), ph = pw*0.9, yy = py - P.jump;
      ctx.save(); ctx.fillStyle = "rgba(0,0,0,.35)";
      ctx.beginPath(); ctx.ellipse(P.x, py+ph*0.55, pw*0.42*(1-Math.min(.6,P.jump/260)), 6, 0, 0, Math.PI*2); ctx.fill(); ctx.restore();
      ctx.save();
      ctx.translate(P.x, yy); ctx.rotate(P.tilt*0.12);
      ctx.shadowColor = "rgba(56,189,248,.9)"; ctx.shadowBlur = 18;
      const pg = ctx.createLinearGradient(0,-ph/2,0,ph/2);
      pg.addColorStop(0,"#67e8f9"); pg.addColorStop(1,"#2563eb");
      ctx.fillStyle = pg; roundRect(ctx, -pw/2, -ph/2, pw, ph, 12); ctx.fill();
      ctx.shadowBlur = 0;
      ctx.fillStyle = "#06101c";
      ctx.beginPath(); ctx.arc(-pw*0.16, -ph*0.12, 3.2, 0, Math.PI*2); ctx.fill();
      ctx.beginPath(); ctx.arc(pw*0.16, -ph*0.12, 3.2, 0, Math.PI*2); ctx.fill();
      ctx.strokeStyle = "rgba(6,16,28,.8)"; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(0, ph*0.1, pw*0.16, 0.15*Math.PI, 0.85*Math.PI); ctx.stroke();
      ctx.restore();

      if(flashG > 0){ ctx.fillStyle = "rgba(5,150,105,"+(flashG*0.4)+")"; ctx.fillRect(0,0,W,H); }
      if(flashR > 0){ ctx.fillStyle = "rgba(220,38,38,"+(flashR*0.45)+")"; ctx.fillRect(0,0,W,H); }
      if(speed > 380){
        ctx.strokeStyle = "rgba(148,163,184,.16)"; ctx.lineWidth = 1;
        for(let i=0;i<6;i++){
          const x = (i*97 + (tsec*160)%97) % W, y = (tsec*520 + i*140) % H;
          ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x,y+40); ctx.stroke();
        }
      }
    }
    function loop(ts){
      if(!running) return;
      const dt = last ? Math.min(0.05, (ts-last)/1000) : 0;
      last = ts;
      if(started && !paused && !over) update(dt);
      draw();
      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);
    startMenu(); drawHud();

    window.__runnerCleanup = function(){
      running = false; cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }

  window.GM.register({
    id:"runner", name:"عدّاء البايت",
    icon:'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="14.5" cy="4.5" r="2"/><path d="M13 8.5 9 11l1.5 4-3.5 5"/><path d="M13 8.5 16.5 12l3 1"/><path d="M10.5 15 15 17l1 4.5"/></svg>',
    desc:"جري مستمر في 3 مسارات. البوابة بتحمل 3 إجابات، والمسار اللي تختاره هو إجابتك.",
    tags:["حركة ومهارة","أسئلة من دروسك","ساحة حرة"],
    mount: mount,
    destroy: function(){ if(window.__runnerCleanup) window.__runnerCleanup(); }
  });
})();

/* ===== boot ===== */
setTimeout(function(){
  try{
    window.GM.init();
    const h = (location.hash||"").replace("#","");
    if(h.indexOf("games/") === 0){
      const id = h.split("/")[1];
      if(id) window.GM.openGame(id);
    }
  }catch(e){ if(window.console) console.error("games init", e); }
}, 0);

/* ===== 2) مدفع المصطلحات ===== */
(function(){
  const U = window.GM.utils, esc = U.esc;
  let raf = 0;
  function mount(hostEl, api){
    hostEl.innerHTML = '<div class="gm-stage" style="height:calc(100vh - 175px);min-height:340px;max-height:640px"><canvas></canvas></div>';
    const stage = hostEl.querySelector(".gm-stage"), cv = stage.querySelector("canvas");
    const qbar = document.createElement("div"); qbar.className="gm-qbar"; qbar.style.display="none"; stage.appendChild(qbar);
    let W=300,H=400,ctx=null;
    function size(){
      const r = stage.getBoundingClientRect();
      W=Math.max(240,Math.round(r.width)); H=Math.max(300,Math.round(r.height));
      const dpr=Math.min(2,window.devicePixelRatio||1);
      cv.width=Math.round(W*dpr); cv.height=Math.round(H*dpr);
      ctx=cv.getContext("2d"); ctx.setTransform(dpr,0,0,dpr,0,0);
    }
    size();
    const onResize=()=>size(); window.addEventListener("resize",onResize);
    let bubbles=[], bullet=null, score=0, lives=3, timeLeft=60, mode="quiz", started=false, over=false;
    let pool=[], pi=0, q=null, flash=0, flashBad=false, running=true, last=0, aim=-Math.PI/2, parts=[];
    const cannon=()=>({x:W/2,y:H-26});
    function drawHud(){
      api.hud(api.pill(score)+api.pill("❤".repeat(Math.max(0,lives)),"life")+api.pill(Math.ceil(timeLeft)+"ث"));
    }
    function showQ(t,note,cls){
      qbar.style.display="block"; qbar.setAttribute("dir","auto");
      qbar.className="gm-qbar"+(cls?" "+cls:"");
      qbar.innerHTML=esc(U.trunc(t,140))+(note?"<small>"+esc(U.trunc(note,120))+"</small>":"");
    }
    function build(){
      const opts=U.shuffle([q.a].concat(q.wrong.slice(0,2))).slice(0,3);
      bubbles=opts.map(function(t,i){
        const w=Math.max(70,Math.min(W*0.6,26+t.length*7.5));
        return {x:20+Math.random()*(W-40), y:135+i*(H-250)/3+Math.random()*6,
          vx:(Math.random()<.5?-1:1)*(28+Math.random()*34), vy:(Math.random()-.5)*16,
          w:w,h:34,t:t,ok:(t===q.a),dead:false};
      });
    }
    function nextQ(){
      if(!pool.length) return;
      if(pi>=pool.length){ pool=U.shuffle(pool); pi=0; }
      q=pool[pi++]; build(); showQ(q.q,"اضرب الإجابة الصح");
    }
    function reset(m){
      mode=m; score=0; lives=3; timeLeft=60; over=false; started=true; bullet=null; parts=[]; q=null;
      pool=U.shuffle(window.GM.pool().termq.concat(window.GM.pool().gate)); pi=0; api.clearOverlay();
      if(mode==="arcade"){
        bubbles=[]; for(let i=0;i<5;i++) bubbles.push({x:20+Math.random()*(W-40),y:100+i*60,
          vx:(Math.random()<.5?-1:1)*50,vy:(Math.random()-.5)*20,w:64,h:34,t:"",ok:true,dead:false});
        qbar.style.display="none";
      } else nextQ();
      drawHud();
    }
    function fire(px,py){
      if(!started||over) return;
      const c=cannon(), dx=px-c.x, dy=py-c.y, d=Math.hypot(dx,dy)||1;
      aim=Math.atan2(dy,dx);
      bullet={x:c.x,y:c.y,vx:dx/d*780,vy:dy/d*780};
    }
    stage.addEventListener("pointerdown",function(e){
      const r=stage.getBoundingClientRect(); fire(e.clientX-r.left, e.clientY-r.top);
    },{passive:true});
    const onKey=function(e){
      if(e.key===" "||e.key==="Enter"){ e.preventDefault(); const b=bubbles.filter(x=>!x.dead)[0]; if(b) fire(b.x,b.y); }
    };
    window.addEventListener("keydown",onKey);
    function pop(b,good){
      b.dead=true;
      for(let i=0;i<10;i++) parts.push({x:b.x,y:b.y,vx:(Math.random()-.5)*260,vy:(Math.random()-.5)*260,life:.6,c:good?"#34d399":"#f87171"});
      if(mode==="arcade"){ score+=good?12:0; return; }
      bubbles.forEach(function(x){ x.dead=true; });
      if(good){
        score+=30; flash=.35; flashBad=false; api.stat({correct:1, cannon:1}); api.toast("صح ✓ "+b.t);
        setTimeout(function(){ if(started&&!over) nextQ(); }, 350);
      } else {
        lives--; flash=.45; flashBad=true; api.stat({wrong:1}); api.toast("غلط",true);
        showQ("✗ "+b.t+" — الصح: "+q.a, q.why||"", "warn");
        if(lives<=0) gameOver();
        else setTimeout(function(){ if(started&&!over) nextQ(); }, 1400);
      }
      drawHud();
    }
    function gameOver(){
      over=true; started=false;
      const res=api.award(score,{});
      api.over({title:"خلصت الجولة", big:score,
        line:(res.isNew?"<b>رقم قياسي جديد</b><br>":"")+"+"+res.gain+" نقطة في مستواك",
        buttons:[{label:"العب تاني", fn:startMenu},{label:"الساحة", ghost:true, fn:function(){api.exit();}}]});
    }
    function startMenu(){
      over=false; started=false; api.clearOverlay(); qbar.style.display="none"; drawHud();
      api.over({title:"مدفع المصطلحات",
        line:"سؤال في فوق، والمصطلحات بتطفو. دوس على الإجابة الصح في المدفع يضربها. 3 قلوب و60 ثانية.<br>كيبورد: مسافة تضرب أول مصطلح",
        buttons:[{label:"بالأسئلة", fn:function(){reset("quiz");}},
                 {label:"ساحة حرة", ghost:true, fn:function(){reset("arcade");}}]});
    }
    function update(dt){
      if(!started||over) return;
      timeLeft-=dt;
      if(timeLeft<=0){ timeLeft=0; gameOver(); return; }
      bubbles.forEach(function(b){
        if(b.dead) return;
        b.x+=b.vx*dt; b.y+=b.vy*dt;
        if(b.x<b.w/2+4){ b.x=b.w/2+4; b.vx=Math.abs(b.vx); }
        if(b.x>W-b.w/2-4){ b.x=W-b.w/2-4; b.vx=-Math.abs(b.vx); }
        if(b.y<130){ b.y=130; b.vy=Math.abs(b.vy); }
        if(b.y>H-70){ b.y=H-70; b.vy=-Math.abs(b.vy); }
      });
      if(bullet){
        bullet.x+=bullet.vx*dt; bullet.y+=bullet.vy*dt;
        for(let i=0;i<bubbles.length;i++){
          const b=bubbles[i];
          if(b.dead) continue;
          if(Math.abs(bullet.x-b.x)<b.w/2+5 && Math.abs(bullet.y-b.y)<b.h/2+5){ pop(b,b.ok); bullet=null; break; }
        }
        if(bullet && (bullet.x<0||bullet.x>W||bullet.y<0||bullet.y>H)) bullet=null;
      }
      parts.forEach(function(p){ p.x+=p.vx*dt; p.y+=p.vy*dt; p.life-=dt; });
      parts=parts.filter(p=>p.life>0);
      if(flash>0) flash-=dt;
      drawHud();
    }
    function rr(c,x,y,w,h,r){ r=Math.min(r,w/2,h/2); c.beginPath();
      c.moveTo(x+r,y); c.lineTo(x+w-r,y); c.quadraticCurveTo(x+w,y,x+w,y+r);
      c.lineTo(x+w,y+h-r); c.quadraticCurveTo(x+w,y+h,x+w-r,y+h);
      c.lineTo(x+r,y+h); c.quadraticCurveTo(x,y+h,x,y+h-r);
      c.lineTo(x,y+r); c.quadraticCurveTo(x,y,x+r,y); c.closePath(); }
    function draw(){
      if(!ctx) return;
      ctx.clearRect(0,0,W,H);
      const g=ctx.createLinearGradient(0,0,0,H);
      g.addColorStop(0,"#0a1224"); g.addColorStop(1,"#06101a");
      ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
      const rg=ctx.createRadialGradient(W/2,H*0.75,10,W/2,H*0.75,W*0.9);
      rg.addColorStop(0,"rgba(56,189,248,.12)"); rg.addColorStop(1,"rgba(56,189,248,0)");
      ctx.fillStyle=rg; ctx.fillRect(0,0,W,H);
      bubbles.forEach(function(b){
        if(b.dead) return;
        ctx.save();
        ctx.fillStyle = mode==="arcade" ? "rgba(250,204,21,.18)" : "rgba(96,165,250,.20)";
        ctx.strokeStyle = mode==="arcade" ? "rgba(250,204,21,.85)" : "rgba(147,197,253,.85)";
        ctx.lineWidth=2;
        rr(ctx,b.x-b.w/2,b.y-b.h/2,b.w,b.h,14); ctx.fill(); ctx.stroke();
        ctx.fillStyle="#eaf1ff"; ctx.textAlign="center"; ctx.textBaseline="middle"; ctx.direction="rtl";
        let fs=12.5; ctx.font="800 "+fs+"px system-ui,sans-serif";
        let t=b.t;
        while(ctx.measureText(t).width>b.w-12 && fs>9){ fs-=1; ctx.font="800 "+fs+"px system-ui,sans-serif"; }
        while(t.length>4 && ctx.measureText(t).width>b.w-12){ t=t.slice(0,-2); }
        if(t!==b.t) t=t.slice(0,-1)+"…";
        ctx.fillText(t,b.x,b.y+1);
        ctx.restore();
      });
      const c=cannon();
      ctx.save(); ctx.translate(c.x,c.y);
      ctx.fillStyle="#1e293b"; ctx.strokeStyle="rgba(148,163,184,.5)"; ctx.lineWidth=2;
      ctx.beginPath(); ctx.arc(0,0,17,Math.PI,0); ctx.fill(); ctx.stroke();
      ctx.rotate(aim+Math.PI/2);
      ctx.fillStyle="#38bdf8"; rr(ctx,-6,-30,12,30,5); ctx.fill();
      ctx.restore();
      if(bullet){
        ctx.save(); ctx.fillStyle="#fbbf24"; ctx.shadowColor="#fbbf24"; ctx.shadowBlur=12;
        ctx.beginPath(); ctx.arc(bullet.x,bullet.y,5,0,Math.PI*2); ctx.fill(); ctx.restore();
      }
      parts.forEach(function(p){ ctx.globalAlpha=Math.max(0,p.life/0.6); ctx.fillStyle=p.c; ctx.fillRect(p.x,p.y,3,3); ctx.globalAlpha=1; });
      if(flash>0){ ctx.fillStyle=flashBad?"rgba(220,38,38,"+(flash*0.4)+")":"rgba(5,150,105,"+(flash*0.35)+")"; ctx.fillRect(0,0,W,H); }
    }
    function loop(ts){
      if(!running) return;
      const dt=last?Math.min(.05,(ts-last)/1000):0; last=ts;
      update(dt); draw();
      raf=requestAnimationFrame(loop);
    }
    raf=requestAnimationFrame(loop);
    startMenu(); drawHud();
    window.__cannonCleanup=function(){ running=false; cancelAnimationFrame(raf);
      window.removeEventListener("keydown",onKey); window.removeEventListener("resize",onResize); };
  }
  window.GM.register({
    id:"cannon", name:"مدفع المصطلحات",
    icon:'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="7" cy="17" r="3"/><path d="M9.5 15 19 5.5"/><path d="M15 4h5v5"/><path d="M4 20h7"/></svg>',
    desc:"مصطلحات بتطفو على الشاشة. سؤال في فوق، ودوس على الإجابة الصح — المدفع بيضربها.",
    tags:["تصويب وسرعة","مصطلحات الدروس","ساحة حرة"],
    mount: mount,
    destroy: function(){ if(window.__cannonCleanup) window.__cannonCleanup(); }
  });
})();

/* ===== 3) ركّب الكود — code ordering ===== */
(function(){
  const U = window.GM.utils, esc = U.esc;
  const SNIPS = [
    {t:"useState counter", ar:"عدّاد بسيط بـ useState", lines:[
      "const [count, setCount] = useState(0);",
      "function handleClick() {",
      "  setCount(count + 1);",
      "}",
      "<button onClick={handleClick}>{count}</button>"]},
    {t:"useEffect fetch", ar:"جلب بيانات أول ما المكوّن يظهر", lines:[
      "const [data, setData] = useState(null);",
      "useEffect(() => {",
      "  fetch('/api/items').then(r => r.json()).then(setData);",
      "}, []);",
      "if (!data) return <p>Loading...</p>;"]},
    {t:"props component", ar:"مكوّن بياخد props", lines:[
      "function Welcome(props) {",
      "  return <h1>Hello {props.name}</h1>;",
      "}",
      "export default Welcome;"]},
    {t:"React Router", ar:"راوتس الصفحات", lines:[
      "import { BrowserRouter, Routes, Route } from 'react-router-dom';",
      "<BrowserRouter>",
      "  <Routes>",
      "    <Route path='/' element={<Home />} />",
      "  </Routes>",
      "</BrowserRouter>"]},
    {t:"custom hook", ar:"هوك مخصص بيرجّع حالة ودالة", lines:[
      "function useCounter() {",
      "  const [n, setN] = useState(0);",
      "  return { n, inc: () => setN(n + 1) };",
      "}"]},
    {t:"Context provider", ar:"مشاركة قيمة بدون props", lines:[
      "const ThemeContext = createContext('light');",
      "<ThemeContext.Provider value='dark'>",
      "  <Toolbar />",
      "</ThemeContext.Provider>"]}
  ];
  let raf = 0;
  function mount(hostEl, api){
    hostEl.innerHTML = '<div class="gm-dom"><div id="csTop" class="gm-hud" style="justify-content:center;margin-bottom:8px"></div>'+
      '<div class="qm ar" id="csQ"></div><div class="gm-tiles" id="csTiles"></div>'+
      '<div class="gm-fb" id="csFb"></div></div>';
    const top=hostEl.querySelector("#csTop"), qel=hostEl.querySelector("#csQ"),
          tel=hostEl.querySelector("#csTiles"), fb=hostEl.querySelector("#csFb");
    let score=0, wrongs=0, timeLeft=120, tiles=[], next=0, idx=0, started=false, over=false, timer=0;
    function hud(){
      top.innerHTML = api.pill("نقط "+score)+api.pill(Math.ceil(timeLeft)+"ث")+api.pill((idx+1)+"/"+SNIPS.length)+api.pill("أخطاء "+wrongs);
    }
    function load(){
      const s = SNIPS[idx % SNIPS.length];
      const correct = s.lines;
      tiles = U.shuffle(correct.map(function(l,i){ return {l:l, i:i}; }));
      next = 0;
      qel.innerHTML = "<b>"+esc(s.t)+"</b><small>"+esc(s.ar)+" — دوس السطور بالترتيب الصح</small>";
      tel.innerHTML = tiles.map(function(t,k){ return '<button class="gm-tile" data-k="'+k+'">'+esc(t.l)+'</button>'; }).join("");
      Array.from(tel.querySelectorAll("[data-k]")).forEach(function(b){ b.onclick=()=>tap(+b.dataset.k, b); });
      fb.className="gm-fb"; fb.textContent="";
      hud();
    }
    function tap(k, btn){
      if(!started||over||btn.classList.contains("used")) return;
      const t = tiles[k];
      if(t.i === next){
        btn.classList.add("ok"); setTimeout(()=>btn.classList.add("used"),150);
        next++; score += 8; api.stat({correct:1, snippet:1});
        if(next >= tiles.length){ score += 30; idx++; setTimeout(load, 450); }
        hud();
      } else {
        btn.classList.add("bad");
        setTimeout(()=>btn.classList.remove("bad"),350);
        wrongs++; timeLeft = Math.max(0, timeLeft-4); api.stat({wrong:1}); hud();
        fb.className="gm-fb on"; fb.textContent="السطر اللي بعده مش ده (-4 ثواني). راجع ترتيب الكود من الأول.";
        if(timeLeft<=0) gameOver();
      }
    }
    function gameOver(){
      over=true; started=false; clearInterval(timer);
      const res = api.award(score,{});
      api.over({title:"خلصت", big:score,
        line:(res.isNew?"<b>رقم قياسي جديد</b><br>":"")+"+"+res.gain+" نقطة في مستواك",
        buttons:[{label:"العب تاني", fn:startMenu},{label:"الساحة", ghost:true, fn:function(){api.exit();}}]});
    }
    function startMenu(){
      over=false; started=false; clearInterval(timer);
      qel.innerHTML=""; tel.innerHTML=""; fb.className="gm-fb";
      api.clearOverlay(); hud();
      api.over({title:"ركّب الكود",
        line:"سطور React مبعترة. دوس على السطر اللي بيجي الأول، وبعده اللي بعده، لحد ما الكود يبقى صح. 120 ثانية، وكل غلطة بتاخد 4 ثواني.",
        keys:"كيبورد: دوس على السطر بالترتيب — الغلط بيرجّع السطر مكانه",
        buttons:[{label:"ابدأ", fn:function(){ score=0; wrongs=0; timeLeft=120; idx=0; over=false; started=true;
          api.clearOverlay(); load();
          clearInterval(timer);
          timer=setInterval(function(){ if(!started||over) return; timeLeft-=0.5;
            if(timeLeft<=0){ timeLeft=0; hud(); gameOver(); return; } hud(); },500);
        }}]});
    }
    startMenu(); hud();
    window.__codeCleanup=function(){ clearInterval(timer); };
  }
  window.GM.register({
    id:"code", name:"ركّب الكود",
    icon:'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 8 5 12l4 4"/><path d="M15 8l4 4-4 4"/><path d="M13 5 11 19"/></svg>',
    desc:"سطور React مبعترة — رتّبها بالترتيب الصح قبل ما الوقت يخلص.",
    tags:["React","تفكير وترتيب"],
    mount: mount,
    destroy: function(){ if(window.__codeCleanup) window.__codeCleanup(); }
  });
})();

/* ===== الأوسمة — achievements across study and play ===== */
(function(){
  const ST = window.GM.state;
  function st(){
    const g = ST.GS();
    if(!g.stats) g.stats = {};
    const d = g.stats;
    ["correct","wrong","clean","snippet","cannon","combo"].forEach(function(k){ if(typeof d[k]!=="number") d[k]=0; });
    if(!g.ach) g.ach = {};
    return {g:g, d:d};
  }
  function studyStreak(){ try{ return (typeof streak==="function") ? streak() : 0; }catch(e){ return 0; } }
  function unitsDone(){
    const L = window.LESSONS, prog = (ST.GS().lessons)||{};
    let n = 0;
    if(!L || !L.subjects) return 0;
    L.subjects.forEach(function(s){
      (s.units||[]).forEach(function(u){
        const ls = u.lessons||[];
        if(ls.length && ls.every(function(l){ return prog[l.id] && prog[l.id].read; })) n++;
      });
    });
    return n;
  }
  const ACH = [
    {id:"first", name:"أول خطوة", desc:"جاوب أول سؤال في أي لعبة", test:function(c){ return c.plays>=1 || c.total>=1; }},
    {id:"week", name:"أسبوع كامل", desc:"7 أيام متواصلة دراسة أو لعب", test:function(c){ return Math.max(c.studyStreak,c.playStreak)>=7; }},
    {id:"combo", name:"سلسلة 10", desc:"10 إجابات صح ورا بعض", test:function(c){ return c.combo>=10; }},
    {id:"hundred", name:"مية سؤال", desc:"100 سؤال في الألعاب", test:function(c){ return c.total>=100; }},
    {id:"clean", name:"جولة نضيفة", desc:"10 صح في عدّاء البايت من غير غلطة", test:function(c){ return c.clean>=1; }},
    {id:"code", name:"مبرمج", desc:"خلّصت 10 سطور كود صح", test:function(c){ return c.snippet>=10; }},
    {id:"sniper", name:"قناص", desc:"25 إصابة صح بالمدفع", test:function(c){ return c.cannon>=25; }},
    {id:"unit", name:"وحدة كاملة", desc:"خلّصت كل دروس وحدة", test:function(c){ return c.units>=1; }},
    {id:"level5", name:"مستوى 5", desc:"وصلت للمستوى الخامس", test:function(c){ return c.level>=5; }},
    {id:"legend", name:"أسطورة", desc:"500 سؤال — نادر", rare:true, test:function(c){ return c.total>=500; }}
  ];
  function ctx(){
    const r = st(), g = r.g, d = r.d;
    return {plays:g.plays||0, playStreak:ST.streak(), studyStreak:studyStreak(),
      combo:d.combo, clean:d.clean, snippet:d.snippet, cannon:d.cannon,
      total:d.correct+d.wrong, units:unitsDone(), level:Math.floor(ST.xp()/150)+1};
  }
  function check(){
    const r = st(), c = ctx(), fresh = [];
    ACH.forEach(function(a){
      if(!r.g.ach[a.id] && a.test(c)){ r.g.ach[a.id] = Date.now(); fresh.push(a); }
    });
    if(fresh.length) ST.persist();
    return fresh;
  }
  function stat(o){
    const r = st(), d = r.d;
    if(o.correct) d.correct += o.correct;
    if(o.wrong) d.wrong += o.wrong;
    if(o.clean) d.clean += o.clean;
    if(o.snippet) d.snippet += o.snippet;
    if(o.cannon) d.cannon += o.cannon;
    if(o.combo && o.combo > d.combo) d.combo = o.combo;
    ST.persist();
    const fresh = check();
    if(fresh.length) announce(fresh);
  }
  function announce(list){
    const el = document.createElement("div");
    el.className = "gm-achpop";
    el.innerHTML = '<b>وسام جديد</b><span>'+list.map(function(a){ return a.name; }).join(" · ")+'</span>';
    document.body.appendChild(el);
    setTimeout(function(){ el.classList.add("out"); }, 2400);
    setTimeout(function(){ el.remove(); }, 3000);
  }
  function html(){
    const r = st(), got = r.g.ach || {};
    const n = ACH.filter(function(a){ return got[a.id]; }).length;
    let h = '<div class="gm-sec" style="display:flex;align-items:center;justify-content:space-between">'+
      '<span>الأوسمة</span><span class="gm-tag g">'+n+" / "+ACH.length+'</span></div>';
    h += '<div class="gm-achgrid">';
    ACH.forEach(function(a){
      const on = !!got[a.id];
      h += '<div class="gm-ach'+(on?" on":"")+(a.rare?" rare":"")+'" title="'+a.desc+'">'+
        '<div class="ic">'+(on?"★":"☆")+'</div><div class="nm">'+a.name+'</div>'+
        '<div class="ds">'+a.desc+'</div></div>';
    });
    h += '</div>';
    return h;
  }
  const css = document.createElement("style");
  css.textContent = `
.gm-achgrid{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}
@media(min-width:680px){.gm-achgrid{grid-template-columns:repeat(5,1fr)}}
@media(max-width:679px){.gm-achgrid{display:flex;overflow-x:auto;gap:8px;padding-bottom:6px;scroll-snap-type:x proximity;-webkit-overflow-scrolling:touch}.gm-ach{flex:0 0 106px;scroll-snap-align:start}}
.gm-ach{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px;text-align:center;opacity:.55}
.gm-ach.on{opacity:1;border-color:rgba(37,99,235,.45);box-shadow:var(--shadow)}
.gm-ach.rare.on{border-color:rgba(217,119,6,.6);background:linear-gradient(180deg,rgba(251,191,36,.12),transparent)}
.gm-ach .ic{font-size:19px;line-height:1;color:var(--tx2)}
.gm-ach.on .ic{color:#f59e0b}
.gm-ach .nm{font-size:12px;font-weight:800;margin-top:5px}
.gm-ach .ds{font-size:10.5px;color:var(--tx2);margin-top:2px;line-height:1.45}
.gm-achpop{position:fixed;left:50%;transform:translateX(-50%);bottom:96px;z-index:70;background:var(--ok);color:#fff;
  padding:10px 16px;border-radius:14px;box-shadow:var(--shadow);text-align:center;font-size:12.5px;transition:opacity .5s}
.gm-achpop b{display:block;font-size:13px}
.gm-achpop.out{opacity:0}
`;
  document.head.appendChild(css);
  window.GM.ach = {check:check, stat:stat, html:html, list:ACH};
  setTimeout(function(){ try{ const f = check(); if(f.length) announce(f); }catch(e){} }, 400);
})();

/* ===== 4) ذاكرة المصطلحات — memory pairs ===== */
(function(){
  const U = window.GM.utils, esc = U.esc;
  function mount(hostEl, api){
    hostEl.innerHTML = '<div class="gm-dom"><div id="mmTop" class="gm-hud" style="justify-content:center;margin-bottom:10px"></div>'+
      '<div class="gm-mem" id="mmGrid"></div></div>';
    const top=hostEl.querySelector("#mmTop"), grid=hostEl.querySelector("#mmGrid");
    let score=0, timeLeft=150, pairs=0, wrongs=0, open=[], lock=false, started=false, over=false, timer=0, terms=[];
    function hud(){
      top.innerHTML = api.pill("نقط "+score)+api.pill(Math.ceil(timeLeft)+"ث")+api.pill("أزواج "+pairs)+api.pill("غلط "+wrongs);
    }
    function pickTerms(){
      const all = (window.GM.pool().terms||[]).filter(function(t){ return t.en.length<=22 && t.ar.length<=90; });
      const sh = U.shuffle(all).slice(0,6);
      return sh.length>=4 ? sh : U.shuffle(all).slice(0,4);
    }
    function deal(){
      terms = pickTerms();
      let cards = [];
      terms.forEach(function(t,i){ cards.push({id:i, kind:"en", face:t.en}); cards.push({id:i, kind:"ar", face:t.ar}); });
      cards = U.shuffle(cards);
      open=[]; lock=false;
      grid.innerHTML = cards.map(function(c,k){
        return '<div class="gm-mc" data-k="'+k+'" data-id="'+c.id+'" data-kind="'+c.kind+'"><span class="bk">?</span></div>';
      }).join("");
      Array.from(grid.children).forEach(function(el){
        const c = cards[+el.dataset.k];
        el.onclick = function(){ flip(el, c); };
      });
      hud();
    }
    function flip(el, c){
      if(!started||over||lock) return;
      if(el.classList.contains("up")||el.classList.contains("done")) return;
      el.classList.add("up");
      el.textContent = U.trunc(c.face, 60);
      if(c.kind==="en") el.classList.add("en");
      open.push({el:el, c:c});
      if(open.length<2) return;
      const a=open[0], b=open[1];
      if(a.c.id===b.c.id && a.c.kind!==b.c.kind){
        a.el.classList.add("done"); b.el.classList.add("done");
        score+=10; pairs++; api.stat({correct:1}); open=[];
        if(pairs % terms.length === 0){ score+=50; setTimeout(deal, 550); }
        hud();
      } else {
        lock=true; wrongs++; api.stat({wrong:1});
        setTimeout(function(){
          a.el.classList.remove("up","en"); b.el.classList.remove("up","en");
          a.el.innerHTML='<span class="bk">?</span>'; b.el.innerHTML='<span class="bk">?</span>';
          open=[]; lock=false; hud();
        }, 750);
        hud();
      }
    }
    function gameOver(){
      over=true; started=false; clearInterval(timer);
      const res=api.award(score,{});
      api.over({title:"خلص الوقت", big:score,
        line:(res.isNew?"<b>رقم قياسي جديد</b><br>":"")+"أزواج: "+pairs+" · أخطاء: "+wrongs+"<br>+"+res.gain+" نقطة في مستواك",
        buttons:[{label:"العب تاني", fn:startMenu},{label:"الساحة", ghost:true, fn:function(){api.exit();}}]});
    }
    function startMenu(){
      over=false; started=false; clearInterval(timer); grid.innerHTML=""; hud();
      api.clearOverlay();
      api.over({title:"ذاكرة المصطلحات",
        line:"كل مصطلح إنجليزي وجنبه معناه بالعربي. اقلب كارتين وطابقهم. 150 ثانية، وكل غلطة بتضيّع وقت.",
        keys:"التحكم: دوس على الكارت — بإصبعك على الموبايل أو بالماوس",
        buttons:[{label:"ابدأ", fn:function(){
          score=0; pairs=0; wrongs=0; timeLeft=150; started=true; over=false;
          api.clearOverlay(); deal();
          clearInterval(timer);
          timer=setInterval(function(){
            if(!started||over) return;
            timeLeft-=0.5;
            if(timeLeft<=0){ timeLeft=0; hud(); gameOver(); return; }
            hud();
          },500);
        }}]});
    }
    startMenu(); hud();
    window.__memCleanup=function(){ clearInterval(timer); };
  }
  window.GM.register({
    id:"memory", name:"ذاكرة المصطلحات",
    icon:'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="8" height="16" rx="2"/><rect x="13" y="4" width="8" height="16" rx="2"/><path d="M6 9h2M6 13h2M16 9h2M16 13h2"/></svg>',
    desc:"مصطلح إنجليزي ومعناه بالعربي — اقلب كارتين وطابقهم قبل الوقت يخلص.",
    tags:["ذاكرة","مصطلحات الدروس"],
    mount: mount,
    destroy: function(){ if(window.__memCleanup) window.__memCleanup(); }
  });
})();

/* ===== 5) المؤشر — reflex timing ===== */
(function(){
  const U = window.GM.utils, esc = U.esc;
  function mount(hostEl, api){
    hostEl.innerHTML = '<div class="gm-dom gm-mid"><div id="tmTop" class="gm-hud" style="justify-content:center;margin-bottom:12px"></div>'+
      '<div class="gm-track" id="tmTrack"><div class="gm-zone" id="tmZone"></div><div class="gm-marker" id="tmMark"></div></div>'+
      '<div class="gm-tapzone" id="tmTap">اضغط</div>'+
      '<div class="gm-tip">اضغط لما المؤشر يبقى جوه المربع الأخضر. كل مرة المربع بيضيق والمؤشر بيسرع.</div></div>';
    const top=hostEl.querySelector("#tmTop"), track=hostEl.querySelector("#tmTrack"),
          zoneEl=hostEl.querySelector("#tmZone"), mark=hostEl.querySelector("#tmMark"), tapz=hostEl.querySelector("#tmTap");
    let score=0, lives=3, timeLeft=60, combo=0, best=0, running=false, over=false, started=false;
    let pos=0, dir=1, speed=0.9, z0=35, z1=65, raf=0, timer=0, lastT=0;
    function hud(){
      top.innerHTML = api.pill("نقط "+score)+api.pill("❤ "+lives)+api.pill(Math.ceil(timeLeft)+"ث")+api.pill("سلسلة "+combo);
    }
    function paintZone(){ zoneEl.style.left=z0+"%"; zoneEl.style.width=(z1-z0)+"%"; }
    function paintMark(){ mark.style.left=pos+"%"; }
    function loop(t){
      if(!running){ return; }
      if(!lastT) lastT=t;
      const dt = Math.min(64, t-lastT); lastT=t;
      pos += dir*speed*dt/16;
      if(pos>=100){ pos=100; dir=-1; } if(pos<=0){ pos=0; dir=1; }
      paintMark();
      raf=requestAnimationFrame(loop);
    }
    function nextRound(hit){
      if(hit){
        combo++; if(combo>best) best=combo;
        score += 10 + Math.min(20, combo*2);
        const w = Math.max(8, (z1-z0)-3.2);
        const c = 20+Math.random()*(60-w);
        z0=Math.max(2,c); z1=Math.min(98,z0+w);
        speed = Math.min(4.2, speed+0.18);
      } else {
        combo=0;
        z0=Math.max(6,z0-1); z1=Math.min(94,z1+1);
        speed = Math.max(0.8, speed-0.12);
      }
      paintZone(); hud();
      if(lives<=0) gameOver();
    }
    function tap(){
      if(!running||over) return;
      const p=pos;
      if(p>=z0 && p<=z1){
        tapz.classList.add("ok"); setTimeout(function(){ tapz.classList.remove("ok"); },180);
        api.stat({correct:1}); nextRound(true);
      } else {
        tapz.classList.add("bad"); setTimeout(function(){ tapz.classList.remove("bad"); },180);
        api.stat({wrong:1}); lives--; nextRound(false);
      }
    }
    tapz.onclick=tap; track.onclick=tap;
    hostEl.onkeydown=function(e){ if(e.key===" "||e.key==="Enter"){ e.preventDefault(); tap(); } };
    hostEl.tabIndex=0;
    function stop(){ running=false; cancelAnimationFrame(raf); clearInterval(timer); }
    function gameOver(){
      over=true; stop();
      const res=api.award(score,{clean:(lives===3)});
      api.over({title:"خلص الوقت", big:score,
        line:(res.isNew?"<b>رقم قياسي جديد</b><br>":"")+"أطول سلسلة: "+best+"<br>+"+res.gain+" نقطة في مستواك",
        buttons:[{label:"العب تاني", fn:startMenu},{label:"الساحة", ghost:true, fn:function(){api.exit();}}]});
    }
    function startMenu(){
      over=false; started=false; stop(); hud(); paintZone(); paintMark();
      api.clearOverlay();
      api.over({title:"المؤشر",
        line:"مؤشر بيتحرك على الشريط. اضغط وهو جوه المربع الأخضر. كل إصابة بتضيّق المربع وتسرّع المؤشر، وكل غلطة بتاخد قلب.",
        keys:"كيبورد: مسافة أو Enter بدل ما تدوس على الزرار",
        buttons:[{label:"ابدأ", fn:function(){
          score=0; lives=3; timeLeft=60; combo=0; best=0; speed=0.9; pos=0; dir=1; z0=35; z1=65;
          started=true; over=false; running=true; lastT=0;
          api.clearOverlay(); hud(); paintZone();
          cancelAnimationFrame(raf); raf=requestAnimationFrame(loop);
          clearInterval(timer);
          timer=setInterval(function(){
            if(!running||over) return;
            timeLeft-=0.5;
            if(timeLeft<=0){ timeLeft=0; hud(); gameOver(); return; }
            hud();
          },500);
          try{ hostEl.focus(); }catch(e){}
        }}]});
    }
    startMenu(); hud(); paintZone(); paintMark();
    window.__gaugeCleanup=stop;
  }
  window.GM.register({
    id:"gauge", name:"المؤشر",
    icon:'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h18"/><rect x="9" y="8" width="6" height="8" rx="1.5"/><path d="M6 12h.01M18 12h.01"/></svg>',
    desc:"مؤشر بيتحرك — اضغط في اللحظة اللي يبقى فيها جوه المربع. سرعة ورد فعل.",
    tags:["سرعة","رد فعل"],
    mount: mount,
    destroy: function(){ if(window.__gaugeCleanup) window.__gaugeCleanup(); }
  });
})();

/* ===== 6) شبّك — connect terms to meanings ===== */
(function(){
  const U = window.GM.utils, esc = U.esc;
  function mount(hostEl, api){
    hostEl.innerHTML = '<div class="gm-dom gm-mid"><div id="cnTop" class="gm-hud" style="justify-content:center;margin-bottom:10px"></div>'+
      '<div class="gm-conn" id="cnWrap"><svg class="gm-lines" id="cnSvg"></svg>'+
      '<div class="gm-col" id="cnLeft"></div><div class="gm-col" id="cnRight"></div></div>'+
      '<div class="gm-tip">اضغط على المصطلح، وبعدين على معناه. لما تخلص الأربعة بيجوا أربعة جداد.</div></div>';
    const top=hostEl.querySelector("#cnTop"), wrap=hostEl.querySelector("#cnWrap"),
          svg=hostEl.querySelector("#cnSvg"), left=hostEl.querySelector("#cnLeft"), right=hostEl.querySelector("#cnRight");
    let score=0, timeLeft=100, done=0, wrongs=0, round=0, sel=null, links=[], started=false, over=false, timer=0, pairs=[];
    function hud(){
      top.innerHTML = api.pill("نقط "+score)+api.pill(Math.ceil(timeLeft)+"ث")+api.pill("وصلات "+done)+api.pill("غلط "+wrongs);
    }
    function pickPairs(){
      const all=(window.GM.pool().terms||[]).filter(function(t){ return t.en.length<=20 && t.ar.length<=110; });
      return U.shuffle(all).slice(0,4);
    }
    function deal(){
      pairs=pickPairs(); sel=null; links=[]; svg.innerHTML="";
      const ls=U.shuffle(pairs.map(function(p,i){ return {i:i, t:p.en, side:"l"}; }));
      const rs=U.shuffle(pairs.map(function(p,i){ return {i:i, t:p.ar, side:"r"}; }));
      left.innerHTML=ls.map(function(x){ return '<div class="gm-chip" data-i="'+x.i+'" data-side="l">'+esc(U.trunc(x.t,40))+'</div>'; }).join("");
      right.innerHTML=rs.map(function(x){ return '<div class="gm-chip" data-i="'+x.i+'" data-side="r">'+esc(U.trunc(x.t,72))+'</div>'; }).join("");
      Array.from(wrap.querySelectorAll(".gm-chip")).forEach(function(el){ el.onclick=function(){ pick(el); }; });
      hud();
    }
    function pick(el){
      if(!started||over) return;
      if(el.classList.contains("done")) return;
      const side=el.dataset.side;
      if(!sel){ sel=el; el.classList.add("sel"); return; }
      if(sel===el){ sel.classList.remove("sel"); sel=null; return; }
      if(sel.dataset.side===side){ sel.classList.remove("sel"); sel=el; el.classList.add("sel"); return; }
      if(sel.dataset.i===el.dataset.i){
        sel.classList.remove("sel"); sel.classList.add("done"); el.classList.add("done");
        links.push({a:sel, b:el}); draw(); done++; score+=15; api.stat({correct:1}); sel=null;
        if(done%pairs.length===0){ score+=40; setTimeout(deal, 600); }
        hud();
      } else {
        const bad=sel; sel=null; bad.classList.remove("sel");
        bad.classList.add("bad"); el.classList.add("bad"); wrongs++; api.stat({wrong:1}); timeLeft=Math.max(0,timeLeft-2);
        setTimeout(function(){ bad.classList.remove("bad"); el.classList.remove("bad"); },500);
        hud();
      }
    }
    function draw(){
      const wr=wrap.getBoundingClientRect();
      svg.setAttribute("viewBox","0 0 "+Math.max(1,wr.width)+" "+Math.max(1,wr.height));
      svg.setAttribute("width",wr.width); svg.setAttribute("height",wr.height);
      svg.innerHTML=links.map(function(l){
        let ra=l.a.getBoundingClientRect(), rb=l.b.getBoundingClientRect();
        if(ra.left+ra.width/2 < rb.left+rb.width/2){ const t=ra; ra=rb; rb=t; }
        const x1=ra.left-wr.left, y1=ra.top+ra.height/2-wr.top;
        const x2=rb.right-wr.left, y2=rb.top+rb.height/2-wr.top;
        const mx=(x1+x2)/2;
        return '<path d="M'+x1+' '+y1+' C'+mx+' '+y1+' '+mx+' '+y2+' '+x2+' '+y2+'" fill="none" stroke="#10b981" stroke-width="2.5" stroke-linecap="round" opacity=".9"/>';
      }).join("");
    }
    window.addEventListener("resize", draw);
    function stop(){ clearInterval(timer); }
    function gameOver(){
      over=true; started=false; stop();
      const res=api.award(score,{});
      api.over({title:"خلص الوقت", big:score,
        line:(res.isNew?"<b>رقم قياسي جديد</b><br>":"")+"وصلات: "+done+" · أخطاء: "+wrongs+"<br>+"+res.gain+" نقطة في مستواك",
        buttons:[{label:"العب تاني", fn:startMenu},{label:"الساحة", ghost:true, fn:function(){api.exit();}}]});
    }
    function startMenu(){
      over=false; started=false; stop(); left.innerHTML=""; right.innerHTML=""; svg.innerHTML=""; hud();
      api.clearOverlay();
      api.over({title:"شبّك",
        line:"المصطلح الإنجليزي في عمود ومعناه العربي في العمود التاني. اضغط على المصطلح وبعدين على معناه. الغلطة بتخصم ثانيتين.",
        keys:"التحكم: دوس على المصطلح الأول وبعده على معناه",
        buttons:[{label:"ابدأ", fn:function(){
          score=0; timeLeft=100; done=0; wrongs=0; started=true; over=false;
          api.clearOverlay(); deal();
          clearInterval(timer);
          timer=setInterval(function(){
            if(!started||over) return;
            timeLeft-=0.5;
            if(timeLeft<=0){ timeLeft=0; hud(); gameOver(); return; }
            hud();
          },500);
        }}]});
    }
    startMenu(); hud();
    window.__connCleanup=function(){ stop(); window.removeEventListener("resize", draw); };
  }
  window.GM.register({
    id:"connect", name:"شبّك",
    icon:'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="7" r="2.4"/><circle cx="5" cy="17" r="2.4"/><circle cx="19" cy="12" r="2.4"/><path d="M7.2 8 16.8 11M7.2 16 16.8 13"/></svg>',
    desc:"وصّل المصطلح بمعناه — خطوط بتتوصل، والسرعة بتحسب.",
    tags:["ربط","مصطلحات الدروس"],
    mount: mount,
    destroy: function(){ if(window.__connCleanup) window.__connCleanup(); }
  });
})();
