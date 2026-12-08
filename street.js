/* ===== الشارع — a walkable street you stand in ===== */
(function(){
"use strict";

/* ---------- store (same saved data as the rest of the site) ---------- */
const KEY = "life-dash-v2";
let S = {};
try{ S = JSON.parse(localStorage.getItem(KEY)||"{}") || {}; }catch(e){ S = {}; }
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} }
function level(){ return Math.floor(((S.xp||0))/150)+1; }

/* ---------- canvas ---------- */
const cvs = document.getElementById("c");
const ctx = cvs.getContext("2d", {alpha:false});
let W = 0, H = 0, DPR = 1, F = 400, HZ = 0;
const CAM_H = 1.80, CAM_BACK = 5.0;

function resize(){
  DPR = Math.min(2, window.devicePixelRatio || 1);
  W = window.innerWidth; H = window.innerHeight;
  cvs.width = Math.round(W*DPR); cvs.height = Math.round(H*DPR);
  ctx.setTransform(DPR,0,0,DPR,0,0);
  F = W * 1.50;
  HZ = H * 0.38;
}
window.addEventListener("resize", resize);

/* ---------- world state ---------- */
const player = {x:0, z:5, tx:0, tz:5, walking:false, phase:0, speed:2.35, face:1};
const cam = {x:0, z:0};

/* deterministic pseudo-random so the street is the same each visit */
let seed = 20261207;
function rnd(){ seed = (seed*1664525 + 1013904223) & 0x7fffffff; return seed / 0x7fffffff; }

const buildings = [];
const lamps = [];
const npcs = [];
const props = [];
const moving = [];
const KINDS = [
  {k:"library", ar:"مكتبة", en:"Library",  note:"كل مادة ليها رف هنا. تفتح الرف تلاقي الشرح والاختبار."},
  {k:"school",  ar:"مدرسة", en:"School",   note:"فصل فيه سبورة. درس النهاردة بيتكتب عليها."},
  {k:"workshop",ar:"ورشة",  en:"Workshop", note:"ورشة البرمجة. هنا الكود بيتكتب، وبيتحرك، وبتشوف بيعمل ايه."},
  {k:"lab",     ar:"معمل",  en:"Lab",      note:"معمل الفيزياء. التجربة بتحصل قدامك على الحقيقة."},
  {k:"cafe",    ar:"مقهى",  en:"Cafe",     note:"مقهى الشارع. مكان تقرا فيه وتسمع حاجة."},
  {k:"bakery",  ar:"مخبز",  en:"Bakery",   note:"مخبز. العيش بيتخبز قدامك."},
  {k:"shop",    ar:"دكان",  en:"Shop",     note:"دكان. كل حاجة على رفها وسعرها مكتوب."},
  {k:"house",   ar:"بيت",   en:"House",    note:"بيت. غرفة فيها مكتب وسرير وضوء دافي."},
  {k:"pharmacy",ar:"صيدلية",en:"Pharmacy", note:"صيدلية. الدوا على الرفوف مرتّب."}
];
const LINES = [
  "السرعة = Distance ÷ Time",
  "الخريطة ليها Borders",
  "القوة = Mass × Acceleration",
  "الجملة محتاجة Verb",
  "الـ Function ليها Input",
  "الطاقة بتتحول مش بتفنى",
  "الـ Loop بتكرر الخطوة",
  "الماء بيتبخر ويتكاثف",
  "الـ Variable زي الصندوق",
  "Borders و Regions",
  "كل درس ليه Quiz",
  "الضغط = Force ÷ Area"
];
(function buildStreet(){
  let z = 3.5;
  for(let i=0;i<26;i++){
    const side = (i % 2 === 0) ? -1 : 1;
    const depth = 7 + rnd()*3.5;
    const h = 3.4 + rnd()*3.4;
    const b = {
      side: side, z0: z, z1: z + depth, h: h,
      x0: 5.35, x1: 5.35 + 4 + rnd()*4,
      tone: 0.55 + rnd()*0.45,
      doorZ: z + 1.4 + rnd()*(depth-3),
      kind: KINDS[i % KINDS.length],
      wall: ["#39404c","#5a4436","#6b5a44","#474a52","#5c4a3c","#42413a","#4d4640"][Math.floor(rnd()*7)],
      awn: rnd() < 0.55,
      awnCol: ["#7c2d2d","#2d5a4a","#2b4a7c","#6b5220","#4a2d5a"][Math.floor(rnd()*5)],
      shopGlass: (i % KINDS.length === 6) || (i % KINDS.length === 5) || (i % KINDS.length === 4) || (i % KINDS.length === 7),
      balcony: rnd() < 0.5,
      tank: rnd() < 0.6,
      windows: []
    };
    const cols = Math.max(2, Math.round(depth/2.6));
    const rows = Math.max(1, Math.floor((h-1.2)/1.9));
    for(let c=0;c<cols;c++){
      for(let r=0;r<rows;r++){
        b.windows.push({
          z: b.z0 + 0.8 + c*((depth-1.4)/cols),
          w: 0.85,
          y: 1.15 + r*1.85,
          hh: 1.05,
          lit: rnd() < 0.55
        });
      }
    }
    buildings.push(b);
    z += depth + 1.6 + rnd()*2.4;
    if(i % 3 === 1) lamps.push({side: side, z: z - 2.2});
  }
  /* street clutter */
  for(let i=0;i<22;i++){
    const side = i % 2 === 0 ? -1 : 1;
    const z = 4 + i*7 + rnd()*4;
    props.push({t:"bin", x: side*4.85, z: z});
    props.push({t:"bollard", x: side*4.35, z: z + 1.6});
  }
  for(let i=0;i<10;i++){
    const side = rnd() < 0.5 ? -1 : 1;
    props.push({t:"plant", x: side*5.0, z: 6 + i*13 + rnd()*5});
  }
  for(let i=0;i<4;i++) props.push({t:"bench", x: (i%2?1:-1)*4.95, z: 12 + i*31});
  props.push({t:"cart", x: 3.4, z: 26});
  props.push({t:"sign", x: -4.3, z: 9});
  props.push({t:"bench", x:-4.95, z:9});
  props.push({t:"bin", x:4.85, z:8});
  props.push({t:"plant", x:-5.0, z:11});
  props.push({t:"bollard", x:-4.3, z:7});
  props.push({t:"bollard", x:4.3, z:7});
  /* parked cars */
  for(let i=0;i<5;i++){
    props.push({t:"car", x: (i%2?1:-1)*3.15, z: 15 + i*24 + rnd()*6, col:["#8a3b3b","#3b5a8a","#3b6a4a","#6a6a72","#8a7a3b"][i%5]});
  }
  /* one car that drives */
  moving.push({x: 1.9, z: 120, speed: 11, col:"#c9d2dd", lights:true});
  for(let i=0;i<7;i++){
    npcs.push({
      x: (i%2 ? 1 : -1) * (3.35 + rnd()*1.05), z: 7 + i*11 + rnd()*5,
      dir: rnd() < 0.5 ? -1 : 1, phase: rnd()*6.2, speed: 0.5 + rnd()*0.5,
      walker: rnd() < 0.55,
      coat: ["#2b4a7a","#5b3a63","#2f5f57","#6b4a2a","#3a3f63"][Math.floor(rnd()*5)],
      skin: ["#f0c9a6","#d9a878","#c58f63","#f4d7bb"][Math.floor(rnd()*4)],
      line: LINES[i % LINES.length]
    });
  }
})();

/* ---------- time of day ---------- */
function hex2rgb(h){ return [parseInt(h.substr(1,2),16), parseInt(h.substr(3,2),16), parseInt(h.substr(5,2),16)]; }
function mixHex(a,b,t){ const A=hex2rgb(a), B=hex2rgb(b);
  const r=Math.round(A[0]+(B[0]-A[0])*t), g=Math.round(A[1]+(B[1]-A[1])*t), bl=Math.round(A[2]+(B[2]-A[2])*t);
  return "#" + ((1<<24) + (r<<16) + (g<<8) + bl).toString(16).slice(1); }
function mix(a,b,t){ return mixHex(a,b,t); }
function sh(hex,k){ const c=hex2rgb(hex);
  return "rgb(" + Math.min(255,Math.round(c[0]*k)) + "," + Math.min(255,Math.round(c[1]*k)) + "," + Math.min(255,Math.round(c[2]*k)) + ")"; }
const SKY = { top:"#050a16", bot:"#0d1e33", day:0, lamp:1, cloud:0.25 };
function computeSky(){
  const d = new Date(); const h = d.getHours() + d.getMinutes()/60;
  /* 0 = deep night, 1 = full day */
  let day;
  if(h < 5) day = 0;
  else if(h < 7) day = (h-5)/2;
  else if(h < 17) day = 1;
  else if(h < 19.5) day = 1 - (h-17)/2.5;
  else day = 0;
  day = day*day*(3-2*day);
  const Q = (location.search||"") + (location.hash||"");
  const F = Q.indexOf("day")>=0 ? 1 : (Q.indexOf("night")>=0 ? 0 : -1);
  if(F >= 0) day = F;
  SKY.day = day;
  SKY.top = mix("#050a16", "#2f6ea6", day);
  SKY.bot = mix("#12243a", "#a8cfe8", day);
  SKY.lamp = 1 - day*0.9;
  SKY.road = mix("#1b2836", "#77848f", day);
  SKY.road2 = mix("#1a2532", "#65727e", day);
  SKY.pave = mix("#26384c", "#98a2ac", day);
  SKY.kerb = mix("#2f4761", "#adb7c1", day);
}

/* ---------- projection ---------- */
function proj(x, z, y){
  const d = z - cam.z;
  if(d < 0.28) return null;
  const s = F / d;
  return { x: W/2 + (x - cam.x) * s, y: HZ + (CAM_H - (y||0)) * s, s: s, d: d };
}
function quad(a,b,c,d, fill, stroke){
  if(!a||!b||!c||!d) return;
  ctx.beginPath();
  ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.lineTo(c.x,c.y); ctx.lineTo(d.x,d.y);
  ctx.closePath();
  if(fill){ ctx.fillStyle = fill; ctx.fill(); }
  if(stroke){ ctx.strokeStyle = stroke; ctx.lineWidth = 1; ctx.stroke(); }
}

/* ---------- sky ---------- */
const stars = [];
(function makeStars(){
  for(let i=0;i<70;i++) stars.push({x: Math.random(), y: Math.random()*0.46, r: 0.5 + Math.random()*1.3, p: Math.random()*6.2});
})();
function drawSky(t){
  const day = SKY.day;
  const g = ctx.createLinearGradient(0,0,0,HZ+40);
  g.addColorStop(0, SKY.top); g.addColorStop(0.6, mix("#0b1730", "#7fb2d8", day)); g.addColorStop(1, SKY.bot);
  ctx.fillStyle = g; ctx.fillRect(0,0,W,HZ+40);
  /* stars fade out in daylight */
  if(day < 0.85){
    for(let i=0;i<stars.length;i++){
      const s = stars[i];
      const a = (0.22 + 0.5*(0.5 + 0.5*Math.sin(t*0.0011 + s.p))) * (1-day);
      ctx.globalAlpha = a; ctx.fillStyle = "#dbeafe";
      ctx.beginPath(); ctx.arc(s.x*W, s.y*H, s.r, 0, 6.2832); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  /* moon at night, sun by day */
  const mx = W*0.16, my = H*0.12;
  if(day < 0.6){
    const mg = ctx.createRadialGradient(mx,my,2,mx,my,46);
    mg.addColorStop(0,"rgba(253,230,138,"+(0.95*(1-day*1.6)).toFixed(2)+")");
    mg.addColorStop(0.45,"rgba(253,230,138,"+(0.35*(1-day*1.6)).toFixed(2)+")");
    mg.addColorStop(1,"rgba(253,230,138,0)");
    ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(mx,my,46,0,6.2832); ctx.fill();
    ctx.fillStyle = "rgba(253,230,138,"+(1-day*1.5).toFixed(2)+")"; ctx.beginPath(); ctx.arc(mx,my,15,0,6.2832); ctx.fill();
  }
  if(day > 0.25){
    const sx2 = W*0.76, sy2 = H*0.10;
    const sg = ctx.createRadialGradient(sx2,sy2,4,sx2,sy2,120);
    sg.addColorStop(0,"rgba(255,247,214,"+(0.9*day).toFixed(2)+")");
    sg.addColorStop(0.35,"rgba(255,238,170,"+(0.3*day).toFixed(2)+")");
    sg.addColorStop(1,"rgba(255,238,170,0)");
    ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(sx2,sy2,120,0,6.2832); ctx.fill();
  }
  /* clouds */
  if(day > 0.35){
    ctx.globalAlpha = 0.55*day;
    for(let i=0;i<5;i++){
      const cx3 = (W*0.12 + i*W*0.22 + (t*0.004*(1+i%2))) % (W*1.2) - W*0.1;
      const cy3 = H*0.06 + (i%3)*H*0.045;
      const rw = W*0.10 + (i%3)*W*0.03;
      ctx.fillStyle = "#f2f7fc";
      for(let k2=0;k2<4;k2++){
        ctx.beginPath(); ctx.ellipse(cx3 + k2*rw*0.5, cy3 + (k2%2)*6, rw*0.55, rw*0.28, 0, 0, 6.2832); ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  }
  /* glow over the street */
  const vg2 = ctx.createRadialGradient(W/2, HZ + H*0.06, 2, W/2, HZ + H*0.06, W*0.55);
  vg2.addColorStop(0,"rgba(251,191,36,"+(0.16*SKY.lamp).toFixed(2)+")");
  vg2.addColorStop(0.5,"rgba(56,189,248,"+(0.06*(0.4+day)).toFixed(2)+")");
  vg2.addColorStop(1,"rgba(0,0,0,0)");
  ctx.fillStyle = vg2; ctx.fillRect(0, HZ - H*0.1, W, H*0.34);
  /* far skyline */
  ctx.fillStyle = mix("#0a1526", "#8fa8bd", day);
  let sx = -20;
  while(sx < W+20){
    const bw = 24 + ((sx*37)%40+40)%40;
    const bh = 26 + ((sx*53)%60+60)%60;
    ctx.fillRect(sx, HZ - bh, bw, bh+4);
    sx += bw + 6;
  }
}

function drawGround(){
  const near = proj(0, cam.z + 0.6, 0);
  const g = ctx.createLinearGradient(0, HZ, 0, H);
  g.addColorStop(0, SKY.pave); g.addColorStop(0.35, SKY.road); g.addColorStop(1, SKY.road2);
  ctx.fillStyle = g; ctx.fillRect(0, HZ, W, H-HZ);
  /* road */
  const rl = [[-3.7,0],[3.7,0],[3.7,1],[-3.7,1]];
  const far = proj(0, cam.z + 90, 0);
  const l1 = proj(-3.7, cam.z + 0.6, 0), r1 = proj(3.7, cam.z + 0.6, 0);
  const l2 = proj(-3.7, cam.z + 90, 0), r2 = proj(3.7, cam.z + 90, 0);
  if(l1&&r1&&l2&&r2){
    quad(l1,r1,r2,l2, SKY.road2);
    /* kerbs */
    const kl1 = proj(-4.15, cam.z+0.6, 0), kr1 = proj(4.15, cam.z+0.6, 0);
    const kl2 = proj(-4.15, cam.z+90, 0), kr2 = proj(4.15, cam.z+90, 0);
    quad(kl1,l1,l2,kl2, SKY.kerb);
    quad(r1,kr1,kr2,r2, SKY.kerb);
  }
  /* grain */
  ctx.strokeStyle = "rgba(255,255,255,.028)"; ctx.lineWidth = 1;
  for(let i=0;i<26;i++){
    const gz = cam.z + 0.8 + i*2.6;
    const a1 = proj(-3.7, gz, 0.01), b1 = proj(3.7, gz, 0.01);
    if(a1&&b1){ ctx.beginPath(); ctx.moveTo(a1.x,a1.y); ctx.lineTo(b1.x,b1.y); ctx.stroke(); }
  }
  /* dashes */
  const base = Math.floor(cam.z/4)*4;
  for(let i=0;i<16;i++){
    const z0 = base + i*4;
    if(z0 < cam.z + 2.6) continue;
    const a = proj(-0.16, z0, 0), b = proj(0.16, z0, 0);
    const c = proj(0.16, z0 + 1.9, 0), d = proj(-0.16, z0 + 1.9, 0);
    quad(a,b,c,d, "rgba(226,232,240,.30)");
  }
  /* ambient pool of light around him, so the near street is never a void */
  const amb = proj(player.x, player.z, 0);
  if(amb){
    const rr = Math.max(140, 3.2*amb.s);
    const ag = ctx.createRadialGradient(amb.x, amb.y, 8, amb.x, amb.y, rr);
    ag.addColorStop(0,"rgba(190,214,240," + (0.10 + 0.10*(1-SKY.day)).toFixed(2) + ")");
    ag.addColorStop(0.55,"rgba(150,180,215,0.04)");
    ag.addColorStop(1,"rgba(0,0,0,0)");
    ctx.save(); ctx.translate(amb.x, amb.y); ctx.scale(1, 0.42); ctx.translate(-amb.x, -amb.y);
    ctx.fillStyle = ag; ctx.beginPath(); ctx.arc(amb.x, amb.y, rr, 0, 6.2832); ctx.fill(); ctx.restore();
  }
  /* pavements */
  const pl1 = proj(-5.35, cam.z+0.6, 0), pr1 = proj(-4.15, cam.z+0.6, 0);
  const pl2 = proj(-5.35, cam.z+90, 0), pr2 = proj(-4.15, cam.z+90, 0);
  quad(pl1,pr1,pr2,pl2, SKY.pave);
  const ql1 = proj(4.15, cam.z+0.6, 0), qr1 = proj(5.35, cam.z+0.6, 0);
  const ql2 = proj(4.15, cam.z+90, 0), qr2 = proj(5.35, cam.z+90, 0);
  quad(ql1,qr1,qr2,ql2, SKY.pave);
}

/* ---------- buildings ---------- */
function drawBuilding(b){
  const s = b.side;
  const xi = s * b.x0, xo = s * b.x1;
  const zN = b.z0, zF = b.z1;
  const k = 0.6 + b.tone*0.55;
  const base = sh(mixHex(b.wall, "#c4b7a0", SKY.day*0.8), k);
  const face = sh(mixHex(b.wall, "#d2c5ad", SKY.day*0.8), k*1.06);
  /* street-facing side */
  const a = proj(xi, zN, 0), bb = proj(xi, zF, 0), c = proj(xi, zF, b.h), d = proj(xi, zN, b.h);
  quad(a,bb,c,d, face);
  /* front face toward the camera */
  const e = proj(xi, zN, 0), f = proj(xo, zN, 0), g = proj(xo, zN, b.h), h = proj(xi, zN, b.h);
  quad(e,f,g,h, base);
  /* floor lines */
  for(let fy = 1.15; fy < b.h - 0.5; fy += 1.85){
    const f1 = proj(xi, zN, fy), f2 = proj(xi, zF, fy);
    if(f1&&f2){ ctx.strokeStyle = "rgba(6,10,16,.30)"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(f1.x,f1.y); ctx.lineTo(f2.x,f2.y); ctx.stroke(); }
  }
  /* roof line */
  if(d && c){ ctx.strokeStyle = "rgba(147,197,253,.16)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(d.x,d.y); ctx.lineTo(c.x,c.y); ctx.stroke(); }
  /* windows */
  for(let i=0;i<b.windows.length;i++){
    const w = b.windows[i];
    const p1 = proj(xi, w.z, w.y), p2 = proj(xi, w.z + w.w, w.y);
    const p3 = proj(xi, w.z + w.w, w.y + w.hh), p4 = proj(xi, w.z, w.y + w.hh);
    if(!p1||!p2||!p3||!p4) continue;
    if(w.lit){
      const la = (0.25 + 0.7*SKY.lamp);
      const grd = ctx.createLinearGradient(p4.x,p4.y,p1.x,p1.y);
      grd.addColorStop(0,"rgba(253,230,138," + la.toFixed(2) + ")"); grd.addColorStop(1,"rgba(251,191,36," + (la*0.7).toFixed(2) + ")");
      quad(p1,p2,p3,p4, grd);
      if(SKY.lamp > 0.3){
        const wc = {x:(p1.x+p3.x)/2, y:(p1.y+p3.y)/2};
        const rr = Math.max(6, 0.5*(p1.s||1));
        const gl = ctx.createRadialGradient(wc.x,wc.y,1,wc.x,wc.y,rr*1.8);
        gl.addColorStop(0,"rgba(253,230,138," + (0.13*SKY.lamp).toFixed(2) + ")"); gl.addColorStop(1,"rgba(253,230,138,0)");
        ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(wc.x,wc.y,rr*1.8,0,6.2832); ctx.fill();
      }
    } else {
      quad(p1,p2,p3,p4, "rgba(14,22,34,.9)");
    }
    quad(p1,p2,p3,p4, null, "rgba(8,12,20,.55)");
    const s1 = proj(xi, w.z - 0.06, w.y - 0.08), s2 = proj(xi, w.z + w.w + 0.06, w.y - 0.08);
    const s3 = proj(xi, w.z + w.w + 0.06, w.y - 0.02), s4 = proj(xi, w.z - 0.06, w.y - 0.02);
    quad(s1,s2,s3,s4, sh(mixHex(b.wall, "#f4ecdd", SKY.day), k*1.25));
  }
  /* shop window */
  if(b.shopGlass){
    const gz0 = b.doorZ + 1.7, gz1 = Math.min(b.z1 - 0.4, gz0 + 1.9);
    if(gz1 > gz0 + 0.5){
      const q1 = proj(xi, gz0, 0.55), q2 = proj(xi, gz1, 0.55), q3 = proj(xi, gz1, 1.95), q4 = proj(xi, gz0, 1.95);
      if(q1&&q2&&q3&&q4){
        const la = (0.3 + 0.6*SKY.lamp);
        const grd2 = ctx.createLinearGradient(q4.x,q4.y,q1.x,q1.y);
        grd2.addColorStop(0,"rgba(255,232,170," + la.toFixed(2) + ")"); grd2.addColorStop(1,"rgba(214,160,70," + (la*0.75).toFixed(2) + ")");
        quad(q1,q2,q3,q4, grd2, "rgba(10,16,28,.75)");
        for(let i=1;i<3;i++){
          const zz = gz0 + (gz1-gz0)*i/3;
          const a1 = proj(xi, zz, 0.55), a2 = proj(xi, zz, 1.95);
          if(a1&&a2){ ctx.strokeStyle="rgba(20,28,42,.55)"; ctx.lineWidth=Math.max(1,0.05*(a1.s||1));
            ctx.beginPath(); ctx.moveTo(a1.x,a1.y); ctx.lineTo(a2.x,a2.y); ctx.stroke(); }
        }
      }
    }
  }
  /* balcony */
  if(b.balcony){
    const bz0 = b.z0 + 0.6, bz1 = b.z1 - 0.6, by = 2.35;
    const s1 = proj(xi*0.94, bz0, by), s2 = proj(xi*0.94, bz1, by);
    const t1 = proj(xi, bz0, by), t2 = proj(xi, bz1, by);
    quad(t1,t2,s2,s1, sh(mixHex("#2a3a50","#cdc4b0",SKY.day), k*1.1));
    const r1 = proj(xi*0.94, bz0, by+0.5), r2 = proj(xi*0.94, bz1, by+0.5);
    if(r1&&r2){ ctx.strokeStyle="rgba(12,18,30,.55)"; ctx.lineWidth=Math.max(1,0.04*(r1.s||1));
      ctx.beginPath(); ctx.moveTo(r1.x,r1.y); ctx.lineTo(r2.x,r2.y); ctx.stroke();
      for(let i=0;i<=6;i++){ const zz = bz0 + (bz1-bz0)*i/6;
        const p1 = proj(xi*0.94, zz, by), p2 = proj(xi*0.94, zz, by+0.5);
        if(p1&&p2){ ctx.beginPath(); ctx.moveTo(p1.x,p1.y); ctx.lineTo(p2.x,p2.y); ctx.stroke(); } } }
  }
  /* roof tank */
  if(b.tank){
    const tz0 = b.z0 + 1.4, tz1 = tz0 + 1.0;
    const tx = xi*1.06;
    const u1 = proj(tx, tz0, b.h), u2 = proj(tx, tz1, b.h);
    const u3 = proj(tx, tz1, b.h+0.7), u4 = proj(tx, tz0, b.h+0.7);
    quad(u1,u2,u3,u4, sh(mixHex("#31404f","#b9b2a4",SKY.day), k));
  }
  /* awning over the door */
  if(b.awn){
    const az0 = b.doorZ - 0.5, az1 = b.doorZ + 1.85;
    const i1 = proj(xi, az0, 2.95), i2 = proj(xi, az1, 2.95);
    const o1 = proj(xi*0.78, az0, 2.45), o2 = proj(xi*0.78, az1, 2.45);
    quad(i1,i2,o2,o1, sh(b.awnCol, 0.55 + 0.45*SKY.day), "rgba(0,0,0,.35)");
  }
  /* door: lit from inside, with a sign over it */
  const dz = b.doorZ, dw = 1.3;
  const d1 = proj(xi, dz, 0), d2 = proj(xi, dz+dw, 0), d3 = proj(xi, dz+dw, 2.25), d4 = proj(xi, dz, 2.25);
  if(d1&&d2&&d3&&d4){
    /* light on the pavement in front of the door */
    const gp = proj(xi*0.82, dz+dw*0.5, 0);
    if(gp){
      const rr = Math.max(10, 1.5*gp.s);
      const sp = ctx.createRadialGradient(gp.x, gp.y, 1, gp.x, gp.y, rr*2.1);
      sp.addColorStop(0,"rgba(253,214,120,.20)"); sp.addColorStop(1,"rgba(253,214,120,0)");
      ctx.save(); ctx.translate(gp.x, gp.y); ctx.scale(1,0.34);
      ctx.fillStyle = sp; ctx.beginPath(); ctx.arc(0,0,rr*2.1,0,6.2832); ctx.fill(); ctx.restore();
    }
    const dg = ctx.createLinearGradient(d4.x, d4.y, d1.x, d1.y);
    const litDoor = SKY.lamp;
    dg.addColorStop(0, mix("#c9a06a", "#ffe3a3", litDoor));
    dg.addColorStop(0.55, mix("#6b4a2a", "#e8a94a", litDoor));
    dg.addColorStop(1, mix("#3a2614", "#7d4a15", litDoor));
    quad(d1,d2,d3,d4, dg);
    /* dark door leaf inside the frame */
    const lf1 = proj(xi, dz+0.16, 0), lf2 = proj(xi, dz+0.16, 2.1), lf3 = proj(xi, dz+0.9, 2.1), lf4 = proj(xi, dz+0.9, 0);
    quad(lf1,lf4,lf3,lf2, mix("#2a1c10", "#1b1209", 1-SKY.day));
    /* the leaf, open inward */
    const k1 = proj(xi, dz+dw*0.72, 0), k2 = proj(xi, dz+dw*0.72, 2.2);
    if(k1&&k2){ ctx.strokeStyle="rgba(20,14,6,.75)"; ctx.lineWidth=Math.max(1,0.09*(k1.s||1));
      ctx.beginPath(); ctx.moveTo(k1.x,k1.y); ctx.lineTo(k2.x,k2.y); ctx.stroke(); }
    /* frame */
    ctx.strokeStyle = "rgba(10,16,28,.9)"; ctx.lineWidth = Math.max(1.4, 0.14*(d1.s||1));
    ctx.beginPath(); ctx.moveTo(d1.x,d1.y); ctx.lineTo(d4.x,d4.y); ctx.lineTo(d3.x,d3.y); ctx.lineTo(d2.x,d2.y); ctx.stroke();
    /* doormat */
    const m1 = proj(xi*0.94, dz+0.12, 0.02), m2 = proj(xi*0.94, dz+dw-0.12, 0.02);
    const m3 = proj(xi, dz+dw-0.12, 0.02), m4 = proj(xi, dz+0.12, 0.02);
    quad(m1,m2,m3,m4, "rgba(253,214,120,.14)");
    /* sign over the door */
    const g1 = proj(xi, dz-0.25, 2.42), g2 = proj(xi, dz+dw+0.25, 2.42);
    const g3 = proj(xi, dz+dw+0.25, 2.95), g4 = proj(xi, dz-0.25, 2.95);
    if(g1&&g2&&g3&&g4){
      quad(g1,g2,g3,g4, "rgba(9,16,28,.94)", "rgba(251,191,36,.45)");
      const cxp = (g1.x+g2.x+g3.x+g4.x)/4, cyp = (g1.y+g2.y+g3.y+g4.y)/4;
      const fs = Math.max(6, 0.30*(g1.s||1));
      ctx.save(); ctx.textAlign="center"; ctx.textBaseline="middle";
      ctx.font = "800 " + fs.toFixed(1) + "px 'Segoe UI',system-ui,Tahoma,sans-serif";
      ctx.fillStyle = "#fde68a"; ctx.fillText(b.kind.ar, cxp, cyp);
      ctx.restore();
    }
    /* lamp over the door */
    const lp = proj(xi, dz+dw*0.5, 3.05);
    if(lp){ const lr = Math.max(5, 0.42*lp.s);
      const lg = ctx.createRadialGradient(lp.x,lp.y,1,lp.x,lp.y,lr*2.6);
      lg.addColorStop(0,"rgba(253,230,138,.5)"); lg.addColorStop(1,"rgba(253,230,138,0)");
      ctx.fillStyle = lg; ctx.beginPath(); ctx.arc(lp.x,lp.y,lr*2.6,0,6.2832); ctx.fill();
      ctx.fillStyle="#fde68a"; ctx.beginPath(); ctx.arc(lp.x,lp.y,lr*0.4,0,6.2832); ctx.fill(); }
  }
}

/* ---------- lamps ---------- */
function drawLamp(l){
  const x = l.side * 4.35;
  const base = proj(x, l.z, 0), top = proj(x, l.z, 3.15);
  if(!base || !top) return;
  ctx.strokeStyle = "#1b2b44"; ctx.lineWidth = Math.max(1.2, 0.09*base.s);
  ctx.beginPath(); ctx.moveTo(base.x, base.y); ctx.lineTo(top.x, top.y); ctx.stroke();
  const r = Math.max(6, 0.55*base.s);
  const li = SKY.lamp;
  const g = ctx.createRadialGradient(top.x, top.y, 1, top.x, top.y, r*3.2);
  g.addColorStop(0,"rgba(253,230,138," + (0.55*li).toFixed(2) + ")"); g.addColorStop(0.35,"rgba(253,230,138," + (0.16*li).toFixed(2) + ")"); g.addColorStop(1,"rgba(253,230,138,0)");
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(top.x, top.y, r*3.2, 0, 6.2832); ctx.fill();
  ctx.fillStyle = "rgba(253,230,138," + (0.35 + 0.65*li).toFixed(2) + ")"; ctx.beginPath(); ctx.arc(top.x, top.y, r*0.42, 0, 6.2832); ctx.fill();
  /* pool of light on the ground */
  const pool = ctx.createRadialGradient(base.x, base.y, 1, base.x, base.y, r*4);
  pool.addColorStop(0,"rgba(253,230,138," + (0.13*li).toFixed(2) + ")"); pool.addColorStop(1,"rgba(253,230,138,0)");
  ctx.save(); ctx.translate(base.x, base.y); ctx.scale(1, 0.34);
  ctx.fillStyle = pool; ctx.beginPath(); ctx.arc(0, 0, r*4, 0, 6.2832); ctx.fill(); ctx.restore();
}

/* ---------- people ---------- */
function drawPerson(p, o){
  const base = proj(p.x, p.z, 0);
  if(!base) return;
  if(!o || !o.glow){ if(base.d < 2.2) return; }
  const s = base.s;
  const HGT = (o && o.height) || 1.72;
  const h = HGT * s;
  if(h < 5) return;
  const ph = p.phase || 0;
  const moving = !!p.walking || (o && o.moving);
  const swing = Math.sin(ph) * (moving ? 1 : 0.10);
  const bob = Math.abs(Math.cos(ph)) * (moving ? 0.022 : 0.004);
  const feetY = base.y;
  const hipY  = feetY - h*0.47 + bob*h;
  const shY   = feetY - h*0.80 + bob*h;
  const headR = h*0.078;
  const headY = feetY - h*0.905 + bob*h;
  const shW   = h*0.150;
  const coat  = (o && o.coat) || p.coat || "#2f6df6";
  const skin  = (o && o.skin) || p.skin || "#f0c9a6";
  const face  = (o && o.face) || p.face || 1;
  const legW  = Math.max(1.6, h*0.042);
  const armW  = Math.max(1.5, h*0.038);

  /* contact shadow, longer in daylight and cast away from the sun */
  ctx.save(); ctx.translate(base.x, feetY); ctx.scale(1, 0.30);
  const shW2 = shW*1.35;
  const shd = ctx.createRadialGradient(0,0,1,0,0,shW2);
  shd.addColorStop(0,"rgba(2,6,14,.55)"); shd.addColorStop(1,"rgba(2,6,14,0)");
  ctx.fillStyle = shd; ctx.beginPath(); ctx.arc(0,0,shW2,0,6.2832); ctx.fill(); ctx.restore();

  /* legs: thigh, shin, shoe */
  for(let i=0;i<2;i++){
    const dir = i === 0 ? 1 : -1;
    const hipX = base.x + dir*shW*0.34;
    const kneeX = hipX + dir*h*0.012 + swing*dir*h*0.05;
    const footX = hipX + dir*h*0.030 + swing*dir*h*0.10;
    ctx.strokeStyle = "#2f3a4e"; ctx.lineCap = "round"; ctx.lineWidth = legW;
    ctx.beginPath(); ctx.moveTo(hipX, hipY); ctx.lineTo(kneeX, hipY + h*0.24); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(kneeX, hipY + h*0.24); ctx.lineTo(footX, feetY - h*0.035); ctx.stroke();
    ctx.fillStyle = "#12161f";
    ctx.beginPath(); ctx.ellipse(footX + h*0.012, feetY - h*0.014, h*0.040, h*0.020, 0, 0, 6.2832); ctx.fill();
  }
  /* torso with shoulders */
  ctx.fillStyle = coat;
  ctx.beginPath();
  ctx.moveTo(base.x - shW, shY + h*0.012);
  ctx.quadraticCurveTo(base.x - shW*0.98, shY + h*0.12, base.x - shW*0.72, hipY + h*0.005);
  ctx.lineTo(base.x + shW*0.72, hipY + h*0.005);
  ctx.quadraticCurveTo(base.x + shW*0.98, shY + h*0.12, base.x + shW, shY + h*0.012);
  ctx.quadraticCurveTo(base.x, shY - h*0.035, base.x - shW, shY + h*0.012);
  ctx.closePath(); ctx.fill();
  /* shoulder caps */
  ctx.fillStyle = shadeCoat(coat, 1.06);
  for(let i=0;i<2;i++){
    const dir = i === 0 ? -1 : 1;
    ctx.beginPath(); ctx.ellipse(base.x + dir*shW*0.80, shY + h*0.028, h*0.034, h*0.026, 0, 0, 6.2832); ctx.fill();
  }
  /* arms: upper + fore, swinging opposite the legs */
  for(let i=0;i<2;i++){
    const dir = i === 0 ? -1 : 1;
    const sx = base.x + dir*shW*0.80;
    const sw = -swing*dir;
    const elbowX = sx + sw*h*0.05 + dir*h*0.012;
    const elbowY = shY + h*0.16;
    const handX = sx + sw*h*0.10 + dir*h*0.018;
    const handY = hipY + h*0.075;
    ctx.strokeStyle = shadeCoat(coat, 0.92); ctx.lineWidth = armW; ctx.lineCap = "round"; ctx.lineJoin = "round";
    ctx.beginPath(); ctx.moveTo(sx, shY + h*0.03); ctx.lineTo(elbowX, elbowY); ctx.lineTo(handX, handY); ctx.stroke();
    ctx.fillStyle = skin;
    ctx.beginPath(); ctx.arc(handX, handY + h*0.012, Math.max(1, h*0.023), 0, 6.2832); ctx.fill();
  }
  /* neck */
  ctx.strokeStyle = skin; ctx.lineWidth = Math.max(1.4, h*0.036);
  ctx.beginPath(); ctx.moveTo(base.x, shY); ctx.lineTo(base.x, headY + headR*0.72); ctx.stroke();
  /* head */
  ctx.fillStyle = skin;
  ctx.beginPath(); ctx.ellipse(base.x, headY, headR*0.92, headR, 0, 0, 6.2832); ctx.fill();
  /* ears */
  ctx.beginPath(); ctx.ellipse(base.x - headR*0.92, headY + headR*0.06, headR*0.16, headR*0.24, 0, 0, 6.2832); ctx.fill();
  ctx.beginPath(); ctx.ellipse(base.x + headR*0.92, headY + headR*0.06, headR*0.16, headR*0.24, 0, 0, 6.2832); ctx.fill();
  /* hair: cap on top and down the back, a fringe at the front */
  ctx.fillStyle = "#1b2231";
  ctx.beginPath();
  ctx.ellipse(base.x, headY - headR*0.30, headR*1.0, headR*0.80, 0, Math.PI, 2*Math.PI);
  ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.ellipse(base.x + face*headR*0.10, headY - headR*0.62, headR*1.02, headR*0.46, 0, 0, 6.2832); ctx.fill();
  if(h > 34){
    /* face, turned a little toward the direction he walks */
    const fx = base.x + face*headR*0.20;
    const fy = headY + headR*0.10;
    const er = Math.max(1, headR*0.115);
    ctx.fillStyle = "#22293a";
    ctx.beginPath(); ctx.arc(fx - headR*0.26, fy, er, 0, 6.2832); ctx.fill();
    ctx.beginPath(); ctx.arc(fx + headR*0.26, fy, er, 0, 6.2832); ctx.fill();
    /* brows */
    ctx.strokeStyle = "#1b2231"; ctx.lineWidth = Math.max(1, headR*0.10);
    ctx.beginPath(); ctx.moveTo(fx - headR*0.38, fy - headR*0.30); ctx.lineTo(fx - headR*0.14, fy - headR*0.34); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(fx + headR*0.14, fy - headR*0.34); ctx.lineTo(fx + headR*0.38, fy - headR*0.30); ctx.stroke();
    /* nose */
    ctx.strokeStyle = "rgba(150,100,70,.55)"; ctx.lineWidth = Math.max(1, headR*0.07);
    ctx.beginPath(); ctx.moveTo(fx, fy + headR*0.06); ctx.lineTo(fx + headR*0.05, fy + headR*0.24); ctx.stroke();
    /* mouth */
    ctx.strokeStyle = "#8a4a44"; ctx.lineWidth = Math.max(1, headR*0.09);
    ctx.beginPath(); ctx.arc(fx, fy + headR*0.34, headR*0.20, 0.15*Math.PI, 0.85*Math.PI); ctx.stroke();
  }
  /* player marker ring at the feet */
  if(o && o.glow){
    ctx.strokeStyle = "rgba(253,230,138,.5)"; ctx.lineWidth = Math.max(1, h*0.012);
    ctx.save(); ctx.translate(base.x, feetY); ctx.scale(1, 0.34);
    ctx.beginPath(); ctx.arc(0,0,shW*1.45,0,6.2832); ctx.stroke(); ctx.restore();
  }
}
function shadeCoat(hex, k){
  if(!hex || hex[0] !== "#" || hex.length < 7) return hex;
  const c = hex2rgb(hex);
  return "rgb(" + Math.round(c[0]*k) + "," + Math.round(c[1]*k) + "," + Math.round(c[2]*k) + ")";
}
function roundRect(x,y,w,h,r){
  ctx.beginPath();
  ctx.moveTo(x+r,y); ctx.lineTo(x+w-r,y); ctx.quadraticCurveTo(x+w,y,x+w,y+r);
  ctx.lineTo(x+w,y+h-r); ctx.quadraticCurveTo(x+w,y+h,x+w-r,y+h);
  ctx.lineTo(x+r,y+h); ctx.quadraticCurveTo(x,y+h,x,y+h-r);
  ctx.lineTo(x,y+r); ctx.quadraticCurveTo(x,y,x+r,y); ctx.closePath();
}

/* ---------- update ---------- */
/* ---------- doors: find, enter, room ---------- */
const enterBtn = document.getElementById("enterBtn");
const enterName = document.getElementById("enterName");
const fadeEl = document.getElementById("fade");
const insideEl = document.getElementById("inside");
const roomEl = document.getElementById("room");
let nearDoor = null, inside = false, insideKind = null, doorLock = 0, doorHideAt = 0;

function findDoor(){
  let best = null, bd = 9;
  for(let i=0;i<buildings.length;i++){
    const b = buildings[i];
    const cz = b.doorZ + 0.65;
    const dz = Math.abs(player.z - cz);
    const lateral = b.side * player.x;
    if(dz < 2.1 && lateral > 3.0 && dz < bd){ bd = dz; best = b; }
  }
  return best;
}
function refreshDoor(){
  const d = findDoor();
  if(d){
    if(d !== nearDoor){
      nearDoor = d;
      enterName.textContent = "ادخل · " + d.kind.ar;
      enterBtn.classList.remove("hidden");
    }
    doorHideAt = 0;
  } else if(nearDoor){
    /* keep the button tappable for a moment after he steps out of range */
    if(!doorHideAt) doorHideAt = performance.now() + 550;
    else if(performance.now() > doorHideAt){
      nearDoor = null; doorHideAt = 0;
      enterBtn.classList.add("hidden");
    }
  }
  if(nearDoor && !player.walking && !inside && performance.now() > doorLock){
    const dz = Math.abs(player.z - (nearDoor.doorZ + 0.65));
    if(dz < 1.0 && nearDoor.side * player.x > 4.2) enterBuilding(nearDoor);
  }
}
function buildRoom(b){
  const k = b.kind;
  roomEl.innerHTML =
    '<div class="plaque"><b>' + k.ar + '</b><span>' + k.en + '</span></div>' +
    '<div class="note">' + k.note + '</div>' +
    ((window.Quiz && Quiz.has(k.k)) ? '<button class="openquiz">سؤال</button>' : '') +
    (k.k === 'school' ? '<button class="openmap" style="bottom:calc(env(safe-area-inset-bottom,0px) + 208px)">خريطة مصر</button>' : '') +
    '<div class="cap" id="cap"></div>' +
    '<button class="exit">اخرج للشارع</button>';
}
function enterBuilding(b){
  if(inside || !b) return;
  inside = true; insideKind = b.kind.k;
  enterBtn.classList.add("hidden");
  fadeEl.classList.add("on");
  chime();
  setTimeout(function(){
    buildRoom(b);
    if(window.Room) Room.show(b.kind.k);
    insideEl.classList.remove("hidden");
    requestAnimationFrame(function(){ insideEl.classList.add("on"); });
    setTimeout(function(){ fadeEl.classList.remove("on"); }, 80);
  }, 330);
}
function leaveBuilding(){
  if(!inside) return;
  fadeEl.classList.add("on");
  setTimeout(function(){
    insideEl.classList.remove("on");
    setTimeout(function(){
      insideEl.classList.add("hidden");
      if(window.Room) Room.hide();
      fadeEl.classList.remove("on");
      inside = false; insideKind = null; nearDoor = null;
      doorLock = performance.now() + 1800;
      player.tx = player.x - Math.sign(player.x) * 0.9;
      player.tz = player.z + 1.4;
    }, 380);
  }, 240);
}
if(enterBtn) enterBtn.addEventListener("click", function(e){ e.stopPropagation(); if(nearDoor) enterBuilding(nearDoor); });
if(roomEl) roomEl.addEventListener("click", function(e){
  const t = e.target;
  if(t && t.classList && t.classList.contains("exit")) leaveBuilding();
  if(t && t.classList && t.classList.contains("openmap") && window.Map) window.Map.open();
  if(t && t.classList && t.classList.contains("openquiz") && window.Quiz && insideKind) window.Quiz.open(insideKind);
});
function chime(){
  ensureAudio();
  if(!AC || muted) return;
  const o = AC.createOscillator(), g = AC.createGain();
  o.type = "sine"; o.frequency.value = 420;
  o.connect(g); g.connect(master || AC.destination);
  const t = AC.currentTime;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.05, t + 0.03);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
  o.start(t); o.stop(t + 0.5);
}

function update(dt){
  const dx = player.tx - player.x, dz = player.tz - player.z;
  const dist = Math.hypot(dx, dz);
  if(dist > 0.06){
    const step = Math.min(dist, player.speed*dt);
    player.x += dx/dist*step; player.z += dz/dist*step;
    player.walking = true; player.phase += dt*7.4;
    if(Math.abs(dx) > 0.02) player.face = dx > 0 ? 1 : -1;
    footstep();
  } else {
    player.walking = false;
    player.phase += dt*1.6;
  }
  player.x = Math.max(-4.6, Math.min(4.6, player.x));
  player.z = Math.max(1.2, Math.min(150, player.z));
  refreshDoor();
  cam.x += (player.x*0.78 - cam.x) * Math.min(1, dt*4);
  cam.z += ((player.z - CAM_BACK) - cam.z) * Math.min(1, dt*3.4);
  for(let i=0;i<moving.length;i++){
    const m = moving[i];
    m.z -= m.speed*dt;
    if(m.z < cam.z - 8){ m.z = cam.z + 150 + Math.random()*40; m.x = (Math.random()<0.5 ? -1 : 1) * (1.6 + Math.random()*0.6); }
  }
  for(let i=0;i<npcs.length;i++){
    const n = npcs[i];
    if(n.walker){
      n.z += n.speed*dt*n.dir*0.55;
      n.x += Math.sin(n.z*0.3 + n.phase)*dt*0.12;
      n.x = Math.max(-4.6, Math.min(4.6, n.x));
      if(n.z < 2) { n.z = 2; n.dir = 1; }
      if(n.z > 150) { n.z = 150; n.dir = -1; }
    }
    n.phase += dt*(n.walker ? 5.2 : 1.2);
  }
}

/* ---------- street props ---------- */
function pbox(x0,x1,y0,y1,z0,z1, front, top, side){
  const a = proj(x0,y0,z0), b = proj(x1,y0,z0), c = proj(x1,y1,z0), d = proj(x0,y1,z0);
  const e = proj(x0,y1,z1), f = proj(x1,y1,z1);
  const g = proj(x1,y0,z1), hh = proj(x0,y0,z1);
  quad(d,c,f,e, top);
  quad(a,b,c,d, front);
  quad(b,c,f,g, side);
  quad(a,d,hh,g, side);
}
function drawProp(p){
  const b = proj(p.x, p.z, 0);
  if(!b) return;
  const s = b.s;
  if(p.t === "bin"){
    const w = 0.24;
    pbox(p.x-w, p.x+w, 0, 0.92, p.z-w, p.z+w, sh(mixHex("#1d2a38","#5a6470",SKY.day),1), sh(mixHex("#26313f","#6b7580",SKY.day),1), sh(mixHex("#141c26","#4a545e",SKY.day),1));
    const tp = proj(p.x, p.z, 0.95);
    if(tp){ ctx.fillStyle = "#39465a"; ctx.beginPath(); ctx.ellipse(tp.x,tp.y,0.30*s,0.10*s,0,0,6.2832); ctx.fill(); }
  } else if(p.t === "bollard"){
    pbox(p.x-0.09, p.x+0.09, 0, 0.62, p.z-0.09, p.z+0.09, "#39465a", "#4a5a72", "#2b3648");
  } else if(p.t === "plant"){
    pbox(p.x-0.22, p.x+0.22, 0, 0.38, p.z-0.22, p.z+0.22, "#5a3a26", "#6b4a30", "#3d2718");
    const tp = proj(p.x, p.z, 0.62);
    if(tp){ ctx.fillStyle = "#2f6b3f";
      for(let i=0;i<5;i++){ const ang = i*1.25;
        ctx.beginPath(); ctx.arc(tp.x + Math.cos(ang)*0.22*s, tp.y + Math.sin(ang)*0.16*s, 0.20*s, 0, 6.2832); ctx.fill(); } }
  } else if(p.t === "bench"){
    pbox(p.x-0.28, p.x+0.28, 0.42, 0.52, p.z-1.0, p.z+1.0, "#5a4128", "#6b5033", "#3d2b18");
    pbox(p.x-0.28, p.x+0.28, 0.52, 0.95, p.z-1.0, p.z+1.0, "#4a3520", "#5a4128", "#33240f");
    for(let i=-1;i<=1;i+=2) pbox(p.x-0.22, p.x+0.22, 0, 0.42, p.z+i*0.9-0.08, p.z+i*0.9+0.08, "#2b3648","#39465a","#1d2530");
  } else if(p.t === "cart"){
    pbox(p.x-0.7, p.x+0.7, 0.55, 0.75, p.z-1.1, p.z+1.1, "#6b4a2a", "#7d5a35", "#4a3018");
    for(let i=-1;i<=1;i+=2){
      const wp = proj(p.x, p.z + i*0.8, 0.32);
      if(wp){ ctx.fillStyle = "#1d2530"; ctx.beginPath(); ctx.ellipse(wp.x, wp.y, 0.10*s, 0.32*s, 0, 0, 6.2832); ctx.fill();
        ctx.strokeStyle = "#4a5a72"; ctx.lineWidth = Math.max(1, 0.04*s); ctx.stroke(); }
    }
  } else if(p.t === "sign"){
    pbox(p.x-0.05, p.x+0.05, 0, 2.4, p.z-0.05, p.z+0.05, "#39465a", "#4a5a72", "#2b3648");
    const c = proj(p.x, p.z, 2.15);
    if(c){ ctx.fillStyle = "#1e2b3c"; ctx.beginPath(); ctx.ellipse(c.x, c.y, 0.34*s, 0.34*s, 0, 0, 6.2832); ctx.fill();
      ctx.strokeStyle = "#f1f5fb"; ctx.lineWidth = Math.max(1.2, 0.05*s); ctx.stroke();
      ctx.fillStyle = "#f1f5fb"; ctx.beginPath(); ctx.ellipse(c.x, c.y, 0.22*s, 0.22*s, 0, 0, 6.2832); ctx.fill(); }
  } else if(p.t === "car"){
    const L = 2.05, Wd = 0.85;
    pbox(p.x-Wd, p.x+Wd, 0.28, 0.95, p.z-L, p.z+L, sh(p.col,0.85), sh(p.col,1.05), sh(p.col,0.6));
    pbox(p.x-Wd*0.85, p.x+Wd*0.85, 0.95, 1.45, p.z-L*0.55, p.z+L*0.5, sh("#1b2532",1), sh("#2a3646",1), sh("#141c26",1));
    for(let i=-1;i<=1;i+=2){
      const wp = proj(p.x, p.z + i*1.3, 0.30);
      if(wp){ ctx.fillStyle = "#0e141c"; ctx.beginPath(); ctx.ellipse(wp.x, wp.y, 0.16*s, 0.30*s, 0, 0, 6.2832); ctx.fill(); }
    }
    const lp = proj(p.x, p.z + L, 0.6), lp2 = proj(p.x, p.z - L, 0.6);
    if(lp && SKY.lamp > 0.3){
      ctx.fillStyle = "rgba(255,240,190,.85)"; ctx.beginPath(); ctx.arc(lp.x, lp.y, Math.max(1.5,0.10*s), 0, 6.2832); ctx.fill();
    }
    if(lp2){ ctx.fillStyle = "rgba(220,80,70,.85)"; ctx.beginPath(); ctx.arc(lp2.x, lp2.y, Math.max(1.2,0.08*s), 0, 6.2832); ctx.fill(); }
  }
}

function drawBubble(p){
  const b = proj(p.x, p.z, 0);
  if(!b) return;
  const s = b.s, h = 1.72*s;
  const headR = h*0.078;
  let fs = Math.max(9, Math.min(13, 0.095*s));
  ctx.font = "700 " + fs.toFixed(1) + "px 'Segoe UI',system-ui,Tahoma,sans-serif";
  ctx.direction = /[\u0600-\u06FF]/.test(p.line) ? "rtl" : "ltr";
  let tw = ctx.measureText(p.line).width;
  while(tw > W - 70 && fs > 7.5){ fs -= 0.5; ctx.font = "700 " + fs.toFixed(1) + "px 'Segoe UI',system-ui,Tahoma,sans-serif"; tw = ctx.measureText(p.line).width; }
  ctx.direction = "ltr";
  const pad = 8, bw = tw + pad*2, bh = fs + pad*1.6;
  const headY = b.y - h*0.905;
  /* put it on the far side of the player, so it never sits over him */
  const side = (b.x <= playerScreenX()) ? -1 : 1;
  let cx2 = b.x + side*(headR*0.4 + bw/2 + 10);
  let by = headY - headR*2.1 - bh;
  cx2 = Math.max(bw/2 + 8, Math.min(W - bw/2 - 8, cx2));
  by = Math.max(bh + 10, Math.min(H - 40, by));
  const r = bh*0.42;
  ctx.fillStyle = "rgba(10,17,28,.93)"; ctx.strokeStyle = "rgba(147,197,253,.35)"; ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(cx2-bw/2+r, by-bh); ctx.lineTo(cx2+bw/2-r, by-bh);
  ctx.quadraticCurveTo(cx2+bw/2, by-bh, cx2+bw/2, by-bh+r);
  ctx.lineTo(cx2+bw/2, by-r); ctx.quadraticCurveTo(cx2+bw/2, by, cx2+bw/2-r, by);
  ctx.lineTo(cx2-bw/2+r, by); ctx.quadraticCurveTo(cx2-bw/2, by, cx2-bw/2, by-r);
  ctx.lineTo(cx2-bw/2, by-bh+r); ctx.quadraticCurveTo(cx2-bw/2, by-bh, cx2-bw/2+r, by-bh);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  /* tail pointing at the speaker */
  const tailX = b.x + side*headR*0.2;
  const tailY = headY - headR*1.05;
  ctx.beginPath();
  ctx.moveTo(cx2 - side*bw/2, by - bh*0.55);
  ctx.lineTo(tailX, tailY);
  ctx.lineTo(cx2 - side*bw/2, by - bh*0.15);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#e6eefc"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  const isAr = /[\u0600-\u06FF]/.test(p.line);
  if(isAr) ctx.direction = "rtl";
  ctx.fillText(p.line, cx2, by - bh/2);
  ctx.direction = "ltr";
  ctx.textAlign = "start"; ctx.textBaseline = "alphabetic";
}
function playerScreenX(){
  const pp = proj(player.x, player.z, 0);
  return pp ? pp.x : W/2;
}

/* ---------- render ---------- */
let t0 = performance.now();
function frame(now){
  if(inside){ t0 = now; requestAnimationFrame(frame); return; }
  const dt = Math.min(0.05, (now - t0)/1000); t0 = now;
  update(dt);
  drawSky(now);
  drawGround();
  /* long shadows from the buildings, cast away from the sun */
  if(SKY.day > 0.05){
    for(let i=0;i<buildings.length;i++){
      const b = buildings[i];
      if(b.z1 < cam.z + 0.6 || b.z0 > cam.z + 90) continue;
      const xi = b.side * b.x0;
      const far = xi - b.side*1.9;
      const a1 = proj(xi, b.z0, 0.01), a2 = proj(xi, b.z1, 0.01);
      const b1 = proj(far, b.z0, 0.01), b2 = proj(far, b.z1, 0.01);
      if(a1&&a2&&b1&&b2) quad(a1,a2,b2,b1, "rgba(8,14,26," + (0.20*SKY.day).toFixed(2) + ")");
    }
  }
  /* depth sort: buildings far to near, then lamps, then people */
  const items = [];
  for(let i=0;i<buildings.length;i++){
    const b = buildings[i];
    if(b.z1 < cam.z + 0.4) continue;
    if(b.z0 > cam.z + 95) continue;
    items.push({z: b.z0, kind:"b", ref:b});
  }
  for(let i=0;i<lamps.length;i++){
    const l = lamps[i];
    if(l.z < cam.z + 0.6 || l.z > cam.z + 95) continue;
    items.push({z: l.z, kind:"l", ref:l});
  }
  for(let i=0;i<npcs.length;i++){
    const n = npcs[i];
    if(n.z < cam.z + 0.6 || n.z > cam.z + 95) continue;
    items.push({z: n.z, kind:"p", ref:n});
  }
  for(let i=0;i<props.length;i++){
    const o = props[i];
    if(o.z < cam.z + 3.6 || o.z > cam.z + 90) continue;
    if(Math.abs(o.x - cam.x) > 6.5) continue;
    items.push({z: o.z, kind:"o", ref:o});
  }
  for(let i=0;i<moving.length;i++){
    const m = moving[i];
    if(m.z < cam.z + 0.6 || m.z > cam.z + 90) continue;
    items.push({z: m.z, kind:"c", ref:m});
  }

  items.sort(function(a,b){ return b.z - a.z; });
  for(let i=0;i<items.length;i++){
    const it = items[i];
    if(it.kind === "b") drawBuilding(it.ref);
    else if(it.kind === "l") drawLamp(it.ref);
    else if(it.kind === "p"){
      const n = it.ref;
      drawPerson(n, {coat: n.coat, skin: n.skin, moving: n.walker});
      if(Math.abs(player.z - n.z) < 5.5 && Math.abs(player.x - n.x) < 3.2 && n.z > player.z - 1.2) drawBubble(n);
    }
    else if(it.kind === "o") drawProp(it.ref);
    else if(it.kind === "c"){
      const m = it.ref;
      drawProp({t:"car", x:m.x, z:m.z, col:m.col});
      const hp = proj(m.x, m.z - 2.1, 0.55);
      if(hp){ const g3 = ctx.createRadialGradient(hp.x,hp.y,2,hp.x,hp.y,Math.max(20,1.6*hp.s));
        g3.addColorStop(0,"rgba(255,246,210,.30)"); g3.addColorStop(1,"rgba(255,246,210,0)");
        ctx.fillStyle = g3; ctx.beginPath(); ctx.arc(hp.x,hp.y,Math.max(20,1.6*hp.s),0,6.2832); ctx.fill(); }
    }
  }
  drawPerson(player, {coat:"#2f6df6", skin:"#f0c9a6", glow:true});
  /* daylight wash */
  if(SKY.day > 0.02){
    ctx.globalCompositeOperation = "lighter";
    ctx.fillStyle = "rgba(140,165,200," + (0.11*SKY.day).toFixed(3) + ")";
    ctx.fillRect(0,0,W,H);
    ctx.globalCompositeOperation = "source-over";
  }
  /* vignette */
  const vg = ctx.createRadialGradient(W/2, H*0.55, Math.min(W,H)*0.30, W/2, H*0.55, Math.max(W,H)*0.78);
  vg.addColorStop(0,"rgba(0,0,0,0)"); vg.addColorStop(1,"rgba(2,5,12," + (0.55*(1-SKY.day*0.75)).toFixed(2) + ")");
  ctx.fillStyle = vg; ctx.fillRect(0,0,W,H);
  requestAnimationFrame(frame);
}

/* ---------- input ---------- */
function walkTo(cx, cy){
  /* invert the projection at ground level: find z from screen y, then x */
  const dy = cy - HZ;
  if(dy <= 2){ player.tz = cam.z + 60; player.tx = (cx - W/2) / (F/(cam.z + 60 - cam.z)) ; return; }
  const d = (F * CAM_H) / dy;
  const z = cam.z + d;
  const x = (cx - W/2) * d / F + cam.x;
  player.tz = Math.max(cam.z + 3.4, Math.min(cam.z + 60, z));
  player.tx = Math.max(-4.6, Math.min(4.6, x));
}
cvs.addEventListener("pointerdown", function(e){
  ensureAudio();
  /* a tap that lands on the ادخل button belongs to the button, not the street */
  if(enterBtn && !enterBtn.classList.contains("hidden")){
    const r = enterBtn.getBoundingClientRect(), m = 16;
    if(e.clientX >= r.left-m && e.clientX <= r.right+m && e.clientY >= r.top-m && e.clientY <= r.bottom+m){
      hideTip();
      if(nearDoor) enterBuilding(nearDoor);
      return;
    }
  }
  walkTo(e.clientX, e.clientY);
  hideTip();
});

/* ---------- audio: street hum + footsteps ---------- */
let AC = null, amb = null, noiseBuf = null, master = null, pad = null, carTimer = 0;
let muted = !!S.mute;
function ensureAudio(){
  if(AC){ if(AC.state === "suspended") AC.resume(); return; }
  try{
    AC = new (window.AudioContext || window.webkitAudioContext)();
  }catch(e){ return; }
  master = AC.createGain(); master.gain.value = muted ? 0 : 0.9; master.connect(AC.destination);
  const len = Math.floor(AC.sampleRate * 2);
  noiseBuf = AC.createBuffer(1, len, AC.sampleRate);
  const d = noiseBuf.getChannelData(0);
  let last = 0;
  for(let i=0;i<len;i++){
    const white = Math.random()*2 - 1;
    last = (last + 0.02*white) / 1.02;
    d[i] = last * 3.2;
  }
  const src = AC.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
  const lp = AC.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 420;
  const hp = AC.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 70;
  amb = AC.createGain(); amb.gain.value = 0.0;
  src.connect(hp); hp.connect(lp); lp.connect(amb); amb.connect(master);
  src.start();
  amb.gain.linearRampToValueAtTime(0.16, AC.currentTime + 2.5);
  /* layer 2: a warm night pad, two soft notes that drift */
  pad = AC.createGain(); pad.gain.value = 0;
  pad.connect(master);
  const notes = [110, 164.81, 220];
  for(let i=0;i<notes.length;i++){
    const o = AC.createOscillator(); o.type = i === 0 ? "sine" : "triangle";
    o.frequency.value = notes[i];
    const g2 = AC.createGain(); g2.gain.value = i === 0 ? 0.5 : 0.16;
    const lfo = AC.createOscillator(); lfo.frequency.value = 0.05 + i*0.017;
    const lg = AC.createGain(); lg.gain.value = i === 0 ? 2.2 : 1.1;
    lfo.connect(lg); lg.connect(o.frequency);
    o.connect(g2); g2.connect(pad); o.start(); lfo.start();
  }
  pad.gain.linearRampToValueAtTime(0.05, AC.currentTime + 4);
  /* layer 3: a car passing every so often */
  carTimer = setInterval(passingCar, 17000 + Math.random()*14000);
}
function passingCar(){
  if(!AC || muted) return;
  const t = AC.currentTime;
  const src2 = AC.createBufferSource(); src2.buffer = noiseBuf; src2.loop = true;
  const bp = AC.createBiquadFilter(); bp.type = "bandpass"; bp.Q.value = 1.4;
  bp.frequency.setValueAtTime(280, t);
  bp.frequency.linearRampToValueAtTime(900, t + 2.2);
  bp.frequency.linearRampToValueAtTime(240, t + 4.6);
  const g3 = AC.createGain(); g3.gain.setValueAtTime(0.0001, t);
  g3.gain.linearRampToValueAtTime(0.09, t + 2.0);
  g3.gain.linearRampToValueAtTime(0.0001, t + 4.8);
  src2.connect(bp); bp.connect(g3); g3.connect(master);
  src2.start(t); src2.stop(t + 5);
}
let lastStep = 0;
function footstep(){
  if(!AC || muted) return;
  const now = AC.currentTime;
  if(now - lastStep < 0.26) return;
  lastStep = now;
  const s = AC.createBufferSource(); s.buffer = noiseBuf;
  s.playbackRate.value = 1.6;
  const bp = AC.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 900 + Math.random()*260; bp.Q.value = 1.1;
  const g = AC.createGain();
  g.gain.setValueAtTime(0.0001, now);
  g.gain.exponentialRampToValueAtTime(0.10, now + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);
  s.connect(bp); bp.connect(g); g.connect(master);
  s.start(now); s.stop(now + 0.16);
}
const sndBtn = document.getElementById("snd");
function paintSound(){ if(sndBtn) sndBtn.textContent = muted ? "🔇" : "🔈"; }
sndBtn.addEventListener("click", function(e){
  e.stopPropagation();
  muted = !muted; S.mute = muted; save(); paintSound();
  if(master) master.gain.value = muted ? 0 : 0.9;
  if(pad) pad.gain.value = muted ? 0 : 0.05;
  if(!muted) ensureAudio();
});
paintSound();

/* ---------- hud ---------- */
function paintHud(){
  const l = document.getElementById("lvl");
  if(l) l.textContent = "مستوى " + level();
}
paintHud();
let tipTimer = setTimeout(hideTip, 5200);
function hideTip(){ const t = document.getElementById("tip"); if(t){ t.style.opacity = "0"; } clearTimeout(tipTimer); }

/* ---------- go ---------- */
computeSky();
setInterval(computeSky, 60000);
resize();
player.z = 6; player.tz = 6; cam.z = player.z - CAM_BACK; cam.x = player.x*0.78;
requestAnimationFrame(frame);
window.__street = {player: player, cam: cam, walkTo: walkTo, buildings: buildings};
})();
