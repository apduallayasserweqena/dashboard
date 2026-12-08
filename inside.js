/* ================= INSIDE: a real room in one-point perspective ================= */
(function(){
  const cvs = document.getElementById("ic");
  const ctx = cvs.getContext("2d");
  let W=0,H=0,DPR=1,F2=0,HOR=0;
  const CAMY = 1.55;          /* eye height in the room */
  const ROOM = {x:3.0, y:2.60, z:7.2};
  let kind = null, raf = 0, t0 = 0;

  function resize(){
    DPR = Math.min(2, window.devicePixelRatio || 1);
    W = cvs.clientWidth || window.innerWidth;
    H = cvs.clientHeight || window.innerHeight;
    cvs.width = Math.round(W*DPR); cvs.height = Math.round(H*DPR);
    ctx.setTransform(DPR,0,0,DPR,0,0);
    F2 = Math.min(W*1.06, H*0.88);
    HOR = H*0.47;
  }
  function ip(x,y,z){
    if(z <= 0.05) return null;
    const s = F2/z;
    return {x: W/2 + x*s, y: HOR + (CAMY - y)*s, s: s};
  }
  function quad(a,b,c,d, fill, stroke){
    if(!a||!b||!c||!d) return;
    ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.lineTo(c.x,c.y); ctx.lineTo(d.x,d.y);
    ctx.closePath();
    if(fill){ ctx.fillStyle = fill; ctx.fill(); }
    if(stroke){ ctx.strokeStyle = stroke; ctx.lineWidth = 1; ctx.stroke(); }
  }
  function box(x0,x1,y0,y1,z0,z1, front, top, side){
    const a=ip(x0,y0,z0), b=ip(x1,y0,z0), c=ip(x1,y1,z0), d=ip(x0,y1,z0);
    quad(a,b,c,d, front);
    const e=ip(x0,y1,z1), f=ip(x1,y1,z1);
    quad(d,c,f,e, top);
    if(x1 < 0){ const g=ip(x1,y0,z1), h=ip(x1,y1,z1); quad(b,c,h,g, side); }
    else if(x0 > 0){ const g=ip(x0,y0,z1), h=ip(x0,y1,z1); quad(a,d,h,g, side); }
  }

  const PAL = {
    library: {wall:"#3d3021", wall2:"#2b2116", floor:"#4d3826", floor2:"#2f2216", ceil:"#3a2f22", warm:"rgba(253,214,120,"},
    school:  {wall:"#28374a", wall2:"#1b2634", floor:"#333d52", floor2:"#202836", ceil:"#2b3849", warm:"rgba(190,220,255,"},
    workshop:{wall:"#1f2d3d", wall2:"#152130", floor:"#28384a", floor2:"#19242f", ceil:"#26333f", warm:"rgba(140,200,255,"},
    lab:     {wall:"#1d2e3e", wall2:"#14202b", floor:"#253545", floor2:"#172230", ceil:"#243240", warm:"rgba(160,230,255,"},
    cafe:    {wall:"#3b2a1f", wall2:"#271c14", floor:"#43301f", floor2:"#2a1d12", ceil:"#3a2a1c", warm:"rgba(255,190,120,"},
    bakery:  {wall:"#3d2f20", wall2:"#281e14", floor:"#48371f", floor2:"#2c2014", ceil:"#3c2d1d", warm:"rgba(255,200,130,"},
    shop:    {wall:"#2d363d", wall2:"#1e252a", floor:"#353f47", floor2:"#212a30", ceil:"#2c353a", warm:"rgba(220,230,240,"},
    house:   {wall:"#3a2f36", wall2:"#261e23", floor:"#42323a", floor2:"#2a2025", ceil:"#3a2f36", warm:"rgba(255,200,170,"},
    pharmacy:{wall:"#243636", wall2:"#172525", floor:"#2b3f3f", floor2:"#1a2828", ceil:"#2b3a3a", warm:"rgba(170,255,230,"}
  };

  function figure(x, z2, hgt, coat, armUp){
    const f = ip(x,0,z2), hd = ip(x,hgt,z2);
    if(!f || !hd) return;
    const h = f.y - hd.y, hr = h*0.088;
    ctx.strokeStyle = "#2b3547"; ctx.lineWidth = Math.max(2, h*0.055); ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(f.x - h*0.03, f.y); ctx.lineTo(f.x - h*0.045, f.y - h*0.46); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(f.x + h*0.03, f.y); ctx.lineTo(f.x + h*0.045, f.y - h*0.46); ctx.stroke();
    ctx.fillStyle = coat;
    ctx.beginPath();
    ctx.moveTo(f.x - h*0.085, hd.y + hr*1.55);
    ctx.lineTo(f.x + h*0.085, hd.y + hr*1.55);
    ctx.lineTo(f.x + h*0.075, f.y - h*0.44);
    ctx.lineTo(f.x - h*0.075, f.y - h*0.44);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = coat; ctx.lineWidth = Math.max(2, h*0.045);
    ctx.beginPath(); ctx.moveTo(f.x - h*0.08, hd.y + hr*1.8); ctx.lineTo(f.x - h*0.11, f.y - h*0.52); ctx.stroke();
    if(armUp){
      ctx.beginPath(); ctx.moveTo(f.x + h*0.08, hd.y + hr*1.8); ctx.lineTo(f.x + h*0.17, hd.y + hr*1.0); ctx.stroke();
      ctx.fillStyle = "#f0c9a6";
      ctx.beginPath(); ctx.arc(f.x + h*0.18, hd.y + hr*0.95, Math.max(1.5, h*0.028), 0, 6.2832); ctx.fill();
    }
    ctx.fillStyle = "#f0c9a6";
    ctx.beginPath(); ctx.ellipse(f.x, hd.y + hr*0.9, hr*0.92, hr, 0, 0, 6.2832); ctx.fill();
    ctx.fillStyle = "#1b2231";
    ctx.beginPath(); ctx.arc(f.x, hd.y + hr*0.62, hr*0.98, Math.PI, 2*Math.PI); ctx.fill();
    ctx.fillStyle = "#22293a";
    ctx.beginPath(); ctx.arc(f.x - hr*0.30, hd.y + hr*0.95, Math.max(1, hr*0.12), 0, 6.2832); ctx.fill();
    ctx.beginPath(); ctx.arc(f.x + hr*0.30, hd.y + hr*0.95, Math.max(1, hr*0.12), 0, 6.2832); ctx.fill();
    ctx.strokeStyle = "#8a4a44"; ctx.lineWidth = Math.max(1, hr*0.10);
    ctx.beginPath(); ctx.arc(f.x, hd.y + hr*1.15, hr*0.22, 0.15*Math.PI, 0.85*Math.PI); ctx.stroke();
  }

  function draw(t){
    const p = PAL[kind] || PAL.house;
    const x = ROOM.x, y = ROOM.y, z = ROOM.z;
    /* shell */
    quad(ip(-x,y,0.1), ip(x,y,0.1), ip(x,0,0.1), ip(-x,0,0.1), null); /* noop keeps ctx warm */
    quad(ip(-x,0,z), ip(x,0,z), ip(x,y,z), ip(-x,y,z), p.wall2);              /* back wall */
    quad(ip(-x,0,0.2), ip(-x,0,z), ip(-x,y,z), ip(-x,y,0.2), p.wall);         /* left wall */
    quad(ip(x,0,0.2), ip(x,0,z), ip(x,y,z), ip(x,y,0.2), p.wall);             /* right wall */
    quad(ip(-x,0,0.2), ip(x,0,0.2), ip(x,0,z), ip(-x,0,z), p.floor);          /* floor */
    quad(ip(-x,y,0.2), ip(x,y,0.2), ip(x,y,z), ip(-x,y,z), p.ceil);           /* ceiling */
    /* floorboards */
    for(let bx=-x; bx<x; bx+=0.62){
      const a = ip(bx,0.005,0.3), b = ip(bx+0.62,0.005,0.3), c = ip(bx+0.62,0.005,z), d = ip(bx,0.005,z);
      quad(a,b,c,d, (Math.round(bx*10) % 3 === 0) ? "rgba(255,255,255,.035)" : "rgba(0,0,0,.05)");
      const e = ip(bx,0,0.3), f = ip(bx,0,z);
      if(e&&f){ ctx.strokeStyle = "rgba(0,0,0,.16)"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(e.x,e.y); ctx.lineTo(f.x,f.y); ctx.stroke(); }
    }
    /* wall panel lines */
    ctx.strokeStyle = "rgba(255,255,255,.04)";
    for(let wz=1.2; wz<z; wz+=1.1){
      const a=ip(-x,y,wz), b=ip(-x,0,wz), c=ip(x,y,wz), d=ip(x,0,wz);
      if(a&&b){ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}
      if(c&&d){ctx.beginPath();ctx.moveTo(c.x,c.y);ctx.lineTo(d.x,d.y);ctx.stroke();}
    }
    /* window on the back wall, night outside */
    const plainRoom = (kind==="lab" || kind==="school" || kind==="workshop");
    if(!plainRoom){
    const wx0=0.55, wx1=1.95, wy0=1.30, wy1=2.28, wz=z-0.02;
    quad(ip(wx0,wy0,wz), ip(wx1,wy0,wz), ip(wx1,wy1,wz), ip(wx0,wy1,wz), "#0a1424");
    const mw = ip(wx0+0.35, 2.05, wz), mr = Math.max(4, 0.16*mw.s);
    ctx.fillStyle = "rgba(226,240,255,.85)"; ctx.beginPath(); ctx.arc(mw.x,mw.y,mr,0,6.2832); ctx.fill();
    ctx.strokeStyle = "rgba(147,197,253,.55)"; ctx.lineWidth = Math.max(2, 0.06*(mw.s||1));
    quad(ip(wx0,wy0,wz), ip(wx1,wy0,wz), ip(wx1,wy1,wz), ip(wx0,wy1,wz), null, "rgba(147,197,253,.5)");
    const mx=ip((wx0+wx1)/2,wy0,wz), mx2=ip((wx0+wx1)/2,wy1,wz);
    ctx.beginPath(); ctx.moveTo(mx.x,mx.y); ctx.lineTo(mx2.x,mx2.y); ctx.stroke();
    }

    /* ceiling glow */
    const cg = ip(0, y-0.02, 2.2);
    if(cg){ const g5 = ctx.createRadialGradient(cg.x,cg.y,4,cg.x,cg.y,1.6*cg.s);
      g5.addColorStop(0, p.warm + ".22)"); g5.addColorStop(1, p.warm + "0)");
      ctx.fillStyle = g5; ctx.beginPath(); ctx.arc(cg.x,cg.y,1.6*cg.s,0,6.2832); ctx.fill(); }
    /* hanging lamp + light cone */
    const lampTop = ip(0, y, 2.2), lampBot = ip(0, y-0.45, 2.2);
    if(lampTop && lampBot){
      ctx.strokeStyle="rgba(0,0,0,.6)"; ctx.lineWidth=Math.max(1,0.02*lampTop.s);
      ctx.beginPath(); ctx.moveTo(lampTop.x, lampTop.y); ctx.lineTo(lampBot.x, lampBot.y); ctx.stroke();
      ctx.fillStyle = "#f7d38a";
      ctx.beginPath(); ctx.moveTo(lampBot.x-0.20*lampBot.s, lampBot.y); ctx.lineTo(lampBot.x+0.20*lampBot.s, lampBot.y); ctx.lineTo(lampBot.x+0.10*lampBot.s, lampBot.y-0.17*lampBot.s); ctx.lineTo(lampBot.x-0.10*lampBot.s, lampBot.y-0.17*lampBot.s); ctx.closePath(); ctx.fill();
    }
    const cone = ip(0,0,2.2);
    if(cone){
      const g = ctx.createRadialGradient(cone.x, cone.y-10, 6, cone.x, cone.y-10, 1.9*cone.s);
      g.addColorStop(0, p.warm + ".20)"); g.addColorStop(1, p.warm + "0)");
      ctx.save(); ctx.translate(cone.x, cone.y); ctx.scale(1,0.42); ctx.translate(-cone.x,-cone.y);
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cone.x, cone.y-10, 1.9*cone.s, 0, 6.2832); ctx.fill(); ctx.restore();
    }
    /* warm ambient from the lamp */
    const lp0 = ip(0,0,3.0);
    if(lp0){
      const ag = ctx.createRadialGradient(lp0.x, lp0.y-0.5*lp0.s, 10, lp0.x, lp0.y-0.5*lp0.s, 3.0*lp0.s);
      ag.addColorStop(0, p.warm + ".16)"); ag.addColorStop(1, p.warm + "0)");
      ctx.fillStyle = ag; ctx.fillRect(0,0,W,H);
    }
    /* baseboard */
    const b1 = ip(-x,0.12,z), b2 = ip(x,0.12,z);
    if(b1&&b2){ ctx.strokeStyle = "rgba(255,255,255,.07)"; ctx.lineWidth = Math.max(2, 0.05*b1.s);
      ctx.beginPath(); ctx.moveTo(b1.x,b1.y); ctx.lineTo(b2.x,b2.y); ctx.stroke(); }
    /* framed pictures */
    const fr = [[-2.55,1.65,0.42,0.55],[2.2,1.85,0.5,0.4],[-0.1,1.95,0.6,0.45]];
    for(let i=0; (!plainRoom) && i<fr.length;i++){
      const f = fr[i];
      quad(ip(f[0],f[1],z-0.03), ip(f[0]+f[2],f[1],z-0.03), ip(f[0]+f[2],f[1]+f[3],z-0.03), ip(f[0],f[1]+f[3],z-0.03), "rgba(20,16,12,.9)", "rgba(253,230,138,.35)");
      quad(ip(f[0]+0.05,f[1]+0.05,z-0.04), ip(f[0]+f[2]-0.05,f[1]+0.05,z-0.04), ip(f[0]+f[2]-0.05,f[1]+f[3]-0.05,z-0.04), ip(f[0]+0.05,f[1]+f[3]-0.05,z-0.04), "rgba(120,150,180,.25)");
    }
    /* rug */
    if(!plainRoom){ quad(ip(-1.5,0.01,2.4), ip(1.5,0.01,2.4), ip(1.5,0.01,4.4), ip(-1.5,0.01,4.4), "rgba(126,66,44,.55)");
    quad(ip(-1.3,0.012,2.55), ip(1.3,0.012,2.55), ip(1.3,0.012,4.25), ip(-1.3,0.012,4.25), null, "rgba(253,230,138,.18)"); }

    /* furniture per kind */
    const wood = ["#4a3624","#5d452c","#33241a"];
    if(kind==="library" || kind==="shop" || kind==="pharmacy" || kind==="house"){
      box(-2.92,-1.86,0,2.2,z-0.55,z-0.05, "#3a2b1c","#4b3826","#2a1f14");
      for(let i=0;i<8;i++){
        const by = 0.22 + i*0.255;
        const a=ip(-2.88,by,z-0.06), b=ip(-1.9,by,z-0.06);
        if(a&&b){ ctx.strokeStyle="rgba(0,0,0,.5)"; ctx.lineWidth=Math.max(1,0.02*a.s);
          ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke(); }
        for(let j=0;j<10;j++){
          const bx = -2.86 + j*0.096;
          const hh = 0.16 + ((j*7+i*3) % 5)*0.018;
          const c1=ip(bx,by+0.02,z-0.07), c2=ip(bx+0.05,by+0.02,z-0.07), c3=ip(bx+0.05,by+hh,z-0.07), c4=ip(bx,by+hh,z-0.07);
          const cols=["#8a3b2e","#2e5a8a","#3f7a4a","#8a7a2e","#5a3a7a","#2e6a6a","#a8563a","#3a6a8a"];
          quad(c1,c2,c3,c4, cols[(i*10+j)%8]);
        }
      }
      /* ladder leaning on the shelf */
      ctx.strokeStyle = "#6b5033"; ctx.lineWidth = Math.max(2, 0.035*(ip(0,1,3).s||20));
      const la = ip(-1.95,0,3.2), lb = ip(-2.35,2.0,3.05);
      const lc = ip(-1.75,0,3.2), ld = ip(-2.15,2.0,3.05);
      if(la&&lb&&lc&&ld){
        ctx.beginPath(); ctx.moveTo(la.x,la.y); ctx.lineTo(lb.x,lb.y); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(lc.x,lc.y); ctx.lineTo(ld.x,ld.y); ctx.stroke();
        for(let i=1;i<5;i++){
          const p1 = ip(-1.95 - 0.08*i, 0.35*i, 3.2 - 0.03*i), p2 = ip(-1.75 - 0.08*i, 0.35*i, 3.2 - 0.03*i);
          if(p1&&p2){ ctx.beginPath(); ctx.moveTo(p1.x,p1.y); ctx.lineTo(p2.x,p2.y); ctx.stroke(); }
        }
      }
      /* globe on the desk */
      const gp = ip(-1.2,1.12,3.6);
      if(gp){ ctx.fillStyle = "#2e5a8a"; ctx.beginPath(); ctx.arc(gp.x,gp.y,0.13*gp.s,0,6.2832); ctx.fill();
        ctx.strokeStyle = "#8a7a2e"; ctx.lineWidth = Math.max(1,0.02*gp.s);
        ctx.beginPath(); ctx.arc(gp.x,gp.y,0.13*gp.s,0,6.2832); ctx.stroke(); }
      box(-1.75,-0.65,0,0.74,3.2,3.95, wood[0], wood[1], wood[2]);   /* desk */
      box(-1.78,-0.62,0.74,0.82,3.18,3.97, "#6b533a","#7d6244","#4a3826");
      for(let i=0;i<3;i++){
        const dz1 = 3.28 + i*0.22;
        const d1 = ip(-1.72,0.62,dz1), d2 = ip(-0.68,0.62,dz1);
        if(d1&&d2){ ctx.strokeStyle="rgba(0,0,0,.35)"; ctx.lineWidth=1;
          ctx.beginPath(); ctx.moveTo(d1.x,d1.y); ctx.lineTo(d2.x,d2.y); ctx.stroke(); }
        const k1 = ip(-1.25,0.62,dz1), k2 = ip(-1.05,0.62,dz1);
        if(k1&&k2){ ctx.strokeStyle="rgba(253,230,138,.35)"; ctx.lineWidth=Math.max(1,0.012*k1.s);
          ctx.beginPath(); ctx.moveTo(k1.x,k1.y); ctx.lineTo(k2.x,k2.y); ctx.stroke(); }
      }
      box(-1.6,-1.34,0.82,0.99,3.45,3.72, "#f0f4ff","#dfe8f7","#c8d4e6"); /* paper */
    } else if(kind==="school"){
      box(-1.5,1.5,0.95,2.15,z-0.12,z-0.04, "#12301f","#0d2417","#0a1c12");   /* board */
      const sb = ip(-1.32,1.92,z-0.03);
      if(sb){
        ctx.textAlign="left"; ctx.textBaseline="alphabetic";
        ctx.fillStyle="rgba(240,248,240,.88)";
        ctx.font = "600 " + Math.max(9, 0.14*sb.s).toFixed(1) + "px ui-sans-serif,system-ui,sans-serif";
        ctx.fillText("الحركة والقوة", sb.x, sb.y);
        ctx.font = "600 " + Math.max(8, 0.12*sb.s).toFixed(1) + "px ui-monospace,Menlo,monospace";
        ctx.fillStyle="rgba(253,230,138,.85)";
        ctx.fillText("Speed = distance / time", sb.x, sb.y + 0.30*sb.s);
        ctx.fillText("F = m x a", sb.x, sb.y + 0.55*sb.s);
        ctx.strokeStyle="rgba(253,230,138,.45)"; ctx.lineWidth=Math.max(1,0.014*sb.s);
        const u0=ip(-1.30,1.34,z-0.03), u1=ip(0.62,1.34,z-0.03);
        if(u0&&u1){ ctx.beginPath(); ctx.moveTo(u0.x,u0.y); ctx.lineTo(u1.x,u1.y); ctx.stroke(); }
      }
      /* clock above the board */
      const ck = ip(-2.35,2.36,z-0.05);
      if(ck){ ctx.fillStyle="rgba(15,23,32,.9)"; ctx.beginPath(); ctx.arc(ck.x,ck.y,0.19*ck.s,0,6.2832); ctx.fill();
        ctx.strokeStyle="rgba(226,232,240,.7)"; ctx.lineWidth=Math.max(1,0.02*ck.s); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(ck.x,ck.y); ctx.lineTo(ck.x,ck.y-0.12*ck.s);
        ctx.moveTo(ck.x,ck.y); ctx.lineTo(ck.x+0.09*ck.s,ck.y+0.04*ck.s); ctx.stroke(); }
      /* map of Egypt framed on the back wall, right of the board */
      const mz = z-0.06, mx0 = 1.70, mx1 = 2.88, my0 = 1.02, my1 = 2.20;
      quad(ip(mx0-0.05,my0-0.05,mz), ip(mx1+0.05,my0-0.05,mz), ip(mx1+0.05,my1+0.05,mz), ip(mx0-0.05,my1+0.05,mz), "#2b3a2a", "rgba(253,230,138,.55)");
      { const a = ip(mx0,my1,mz), b = ip(mx1,my0,mz);
        if(a && b && window.drawEgypt){
          const mw = b.x-a.x, mh = b.y-a.y;
          window.drawEgypt(ctx, a.x, a.y, mw, mh, {labels:false});
          ctx.strokeStyle="rgba(0,0,0,.45)"; ctx.lineWidth=Math.max(1,0.02*(a.s||20));
          ctx.strokeRect(a.x, a.y, mw, mh);
        } }
      /* strip of daylight high on the wall, above the board */
      { const w0 = ip(-1.35,2.28,mz), w1 = ip(1.35,2.50,mz);
        if(w0 && w1){
          ctx.fillStyle="#b7d0e4"; ctx.fillRect(w0.x, w1.y, w1.x-w0.x, w0.y-w1.y);
          ctx.strokeStyle="rgba(30,45,60,.55)"; ctx.lineWidth=Math.max(1,0.02*(w0.s||20));
          ctx.strokeRect(w0.x, w1.y, w1.x-w0.x, w0.y-w1.y);
          const mid = ip(0,2.28,mz), mid2 = ip(0,2.50,mz);
          if(mid&&mid2){ ctx.beginPath(); ctx.moveTo(mid.x,mid.y); ctx.lineTo(mid2.x,mid2.y); ctx.stroke(); }
        } }
      /* posters on the right wall */
      for(let pi=0; pi<2; pi++){
        const pz0 = 3.4 + pi*1.5;
        quad(ip(x-0.02,1.35,pz0), ip(x-0.02,1.35,pz0+0.95), ip(x-0.02,2.05,pz0+0.95), ip(x-0.02,2.05,pz0), pi?"rgba(60,90,130,.85)":"rgba(120,80,50,.85)", "rgba(255,255,255,.2)");
      }
      /* desks with students behind them */
      for(let r=0;r<2;r++){
        for(let c=0;c<2;c++){
          const cx=-1.30+c*2.55, cz=3.85+r*1.30;
          figure(cx+0.02, cz+0.60, 1.30, ["#3f6b8a","#7a4a5a","#4a6b4a","#6a5a3a"][(r*2+c)%4], false);
          box(cx-0.32,cx+0.32,0,0.66,cz,cz+0.42, "#3b4a5e","#4a5c72","#2b3646");
          box(cx-0.32,cx+0.32,0.66,0.70,cz-0.04,cz+0.44, "#6b7a8e","#7d8ea3","#4a5666");
        }
      }
      /* the teacher, standing in the clear aisle in front of the board */
      figure(0.72, 6.05, 1.72, "#7a3f4a", true);
      setCapSchool(t);
    } else if(kind==="lab"){
      /* ---- blackboard with the two formulas ---- */
      const bz = z - 0.07;
      box(-1.55,1.55,1.05,2.18,bz-0.03,bz+0.02, "#12301f","#0d2417","#0a1c12");
      quad(ip(-1.5,1.10,bz-0.02), ip(1.5,1.10,bz-0.02), ip(1.5,2.13,bz-0.02), ip(-1.5,2.13,bz-0.02), null, "rgba(253,230,138,.30)");
      const bb = ip(-1.42,1.90,bz-0.03);
      if(bb){
        ctx.fillStyle = "rgba(240,248,240,.86)";
        ctx.textAlign = "left"; ctx.textBaseline = "alphabetic";
        ctx.font = "600 " + Math.max(8, 0.125*bb.s).toFixed(1) + "px ui-monospace,Menlo,monospace";
        ctx.fillText("F = m x a", bb.x, bb.y);
        ctx.fillText("v = u + a t", bb.x, bb.y + 0.235*bb.s);
        ctx.fillText("T = 2pi sqrt(L/g)", bb.x, bb.y + 0.47*bb.s);
        ctx.strokeStyle = "rgba(240,248,240,.5)"; ctx.lineWidth = Math.max(1,0.012*bb.s);
        const c0 = ip(0.55,1.20,bz-0.03), c1 = ip(1.42,1.20,bz-0.03);
        if(c0&&c1){ ctx.beginPath(); ctx.moveTo(c0.x,c0.y); ctx.lineTo(c1.x,c1.y); ctx.stroke(); }
      }
      /* ---- long bench with glassware ---- */
      box(-2.95,-0.85,0,0.88,3.15,5.35, "#333f4e","#3d4a5b","#1e2530");
      box(-2.98,-0.82,0.88,0.95,3.12,5.38, "#5b6a7d","#6b7c92","#3f4b5c");
      const glass = [["#5ec8e0",-2.72],["#e0a24a",-2.28],["#a86ae0",-1.86],["#6ad08a",-1.44]];
      for(let i=0;i<glass.length;i++){
        const gx = glass[i][1], gz = 3.45 + i*0.42, gh = 0.28 + (i%3)*0.08;
        const a0=ip(gx-0.10,0.95,gz-0.10), a1=ip(gx+0.10,0.95,gz-0.10), a2=ip(gx+0.10,0.95+gh,gz-0.10), a3=ip(gx-0.10,0.95+gh,gz-0.10);
        quad(a0,a1,a2,a3, "rgba(210,238,255,.22)", "rgba(210,238,255,.55)");
        const f0=ip(gx-0.09,0.97,gz-0.09), f1=ip(gx+0.09,0.97,gz-0.09), f2=ip(gx+0.09,0.95+gh*0.62,gz-0.09), f3=ip(gx-0.09,0.95+gh*0.62,gz-0.09);
        quad(f0,f1,f2,f3, glass[i][0]);
        const rim = ip(gx,0.95+gh,gz-0.10);
        if(rim){ ctx.strokeStyle="rgba(220,245,255,.75)"; ctx.lineWidth=Math.max(1,0.014*rim.s);
          ctx.beginPath(); ctx.ellipse(rim.x,rim.y,0.10*rim.s,0.035*rim.s,0,0,6.2832); ctx.stroke(); }
      }
      /* ---- shelf of bottles on the left wall ---- */
      for(let sh=0; sh<2; sh++){
        const sy = 1.35 + sh*0.55;
        const q0=ip(-2.99,sy,4.9), q1=ip(-2.35,sy,4.9), q2=ip(-2.35,sy,6.6), q3=ip(-2.99,sy,6.6);
        quad(q0,q1,q2,q3, "#4a3c2c");
        for(let b2=0;b2<6;b2++){
          const bx2 = -2.92 + b2*0.095, bz2 = 5.05 + (b2%3)*0.42;
          const h2 = 0.18 + (b2%3)*0.05;
          const r0=ip(bx2,sy,bz2), r1=ip(bx2+0.07,sy,bz2), r2=ip(bx2+0.07,sy+h2,bz2), r3=ip(bx2,sy+h2,bz2);
          const bcols=["#8a3b2e","#2e5a8a","#3f7a4a","#8a7a2e"];
          quad(r0,r1,r2,r3, bcols[(b2+sh)%4]);
        }
      }
      /* ---- pendulum, swinging for real ---- */
      const PX = 1.62, PZ = 3.30, L = 1.10;
      const pv = ip(PX, y-0.12, PZ);
      const ang = 0.62*Math.sin(t*0.0021);
      const bx3 = PX + L*Math.sin(ang), by3 = (y-0.12) - L*Math.cos(ang);
      const bob = ip(bx3, by3, PZ);
      if(pv && bob){
        ctx.strokeStyle="rgba(226,232,240,.55)"; ctx.lineWidth=Math.max(1,0.012*pv.s);
        ctx.beginPath(); ctx.moveTo(pv.x,pv.y); ctx.lineTo(bob.x,bob.y); ctx.stroke();
        ctx.fillStyle="#94a3b8"; ctx.beginPath(); ctx.arc(bob.x,bob.y,0.13*bob.s,0,6.2832); ctx.fill();
        ctx.fillStyle="rgba(255,255,255,.6)"; ctx.beginPath(); ctx.arc(bob.x-0.04*bob.s,bob.y-0.04*bob.s,0.045*bob.s,0,6.2832); ctx.fill();
        /* faint swing arc */
        ctx.strokeStyle="rgba(147,197,253,.18)"; ctx.setLineDash([4,6]);
        ctx.beginPath();
        for(let k=0;k<=14;k++){ const aa=-0.62+ (1.24*k/14); const px2=PX+L*Math.sin(aa), py2=(y-0.12)-L*Math.cos(aa); const q=ip(px2,py2,PZ); if(k===0)ctx.moveTo(q.x,q.y); else ctx.lineTo(q.x,q.y); }
        ctx.stroke(); ctx.setLineDash([]);
      }
      /* ---- ramp with a ball that accelerates down it ---- */
      const t0=[0.30,0.95,6.15], t1=[2.55,0.05,5.15];
      const ra=ip(t0[0],t0[1],t0[2]), rb=ip(t1[0],t1[1],t1[2]);
      const ra2=ip(t0[0],0.0,t0[2]), rb2=ip(t1[0],0.0,t1[2]);
      if(ra&&rb&&ra2&&rb2){
        quad(ra2,rb2,rb,ra, "#5b4a33");
        quad(ra,rb,ip(t1[0],t1[1]-0.06,t1[2]),ip(t0[0],t0[1]-0.06,t0[2]), "#3f3222");
      }
      const cyc = 2400, tau = (t % cyc)/cyc;
      const prog = tau*tau;               /* accelerating: s = ½at² */
      const bxp = t0[0] + (t1[0]-t0[0])*prog, byp = t0[1] + (t1[1]-t0[1])*prog + 0.15, bzp = t0[2] + (t1[2]-t0[2])*prog;
      const ball = ip(bxp, byp, bzp);
      if(ball){
        ctx.fillStyle="#e6b34a"; ctx.beginPath(); ctx.arc(ball.x,ball.y,0.13*ball.s,0,6.2832); ctx.fill();
        ctx.fillStyle="rgba(255,255,255,.65)"; ctx.beginPath(); ctx.arc(ball.x-0.04*ball.s,ball.y-0.045*ball.s,0.045*ball.s,0,6.2832); ctx.fill();
        if(prog>0.25){ ctx.strokeStyle="rgba(230,179,74,.35)"; ctx.lineWidth=Math.max(1,0.02*ball.s);
          ctx.beginPath(); ctx.moveTo(ball.x-0.5*ball.s,ball.y-0.30*ball.s*prog); ctx.lineTo(ball.x-0.1*ball.s,ball.y-0.05*ball.s); ctx.stroke(); }
      }
      /* the teacher, pointing at the board from the side */
      figure(0.88, 4.45, 1.70, "#2f6f5e", true);
      setCapLab(t);
    } else if(kind==="workshop"){
      /* big screen on the back wall */
      const sz = z - 0.06;
      const sx0=-1.15, sx1=1.15, sy0=0.98, sy1=2.24;
      quad(ip(sx0,sy0,sz), ip(sx1,sy0,sz), ip(sx1,sy1,sz), ip(sx0,sy1,sz), "#050b13", "rgba(120,220,255,.45)");
      const glowp = ip(0, (sy0+sy1)/2, sz);
      if(glowp){ const g6 = ctx.createRadialGradient(glowp.x,glowp.y,4,glowp.x,glowp.y,1.7*glowp.s);
        g6.addColorStop(0,"rgba(90,190,255,.16)"); g6.addColorStop(1,"rgba(90,190,255,0)");
        ctx.fillStyle = g6; ctx.beginPath(); ctx.arc(glowp.x,glowp.y,1.7*glowp.s,0,6.2832); ctx.fill(); }
      drawCode(t);
      /* desk under it */
      box(-2.9,-1.5,0,0.78,3.2,3.9, "#2a3644","#39485a","#1d2632");
      /* workbench on the left with tools */
      box(-2.95,-2.05,0,0.86,3.1,4.3, "#3a2f22","#4a3c2c","#241d15");
      box(-2.95,-2.05,0.86,0.92,3.1,4.3, "#6b533a","#7d6244","#4a3826");
      for(let i=0;i<4;i++){
        const tx = -2.85 + i*0.2;
        box(tx,tx+0.08,0.92,1.06,3.4,3.55, "#8a9aa8","#9fb0bd","#5f6b76");
      }
      /* pegboard with tools */
      quad(ip(1.35,0.95,z-0.05), ip(2.55,0.95,z-0.05), ip(2.55,2.05,z-0.05), ip(1.35,2.05,z-0.05), "rgba(40,32,24,.9)", "rgba(255,255,255,.08)");
      for(let i=0;i<5;i++){
        const hx = 1.5 + i*0.22;
        quad(ip(hx,1.5,z-0.06), ip(hx+0.06,1.5,z-0.06), ip(hx+0.06,1.95,z-0.06), ip(hx,1.95,z-0.06), "#8a9aa8");
      }
      /* stool */
      box(-1.25,-0.85,0,0.48,3.85,4.2, "#3b4658","#4a5670","#28303e");
      /* the one who writes it */
      figure(-0.95, 4.15, 1.66, "#3b6ea8", true);
    } else if(kind==="cafe" || kind==="bakery"){
      box(-3.05,-1.2,0,1.05,z-0.6,z-0.05, "#4a2f1c","#5c3b23","#33200f"); /* counter */
      box(-3.0,-1.25,1.05,1.12,z-0.62,z-0.02, "#7d5a35","#8d6740","#5a3d22");
      for(let i=0;i<3;i++){
        const cx=-2.8+i*0.55;
        box(cx-0.16,cx+0.16,1.12,1.3,z-0.4,z-0.16, "#c9a86a","#d8b97b","#a88b52");
      }
      box(0.9,2.1,0,0.72,2.6,3.3, "#3b2a1c","#4a3524","#2a1d12");          /* table */
      box(0.95,1.35,0,0.45,1.6,1.95, "#2f3a4a","#3a4658","#222a36");        /* chair */
      box(1.7,2.05,0,0.45,2.9,3.25, "#2f3a4a","#3a4658","#222a36");
    }
    /* soft edge darkening */
    const vg = ctx.createRadialGradient(W/2,H*0.5,Math.min(W,H)*0.25,W/2,H/2,Math.max(W,H)*0.72);
    vg.addColorStop(0,"rgba(0,0,0,0)"); vg.addColorStop(1,"rgba(0,0,0,.6)");
    ctx.fillStyle = vg; ctx.fillRect(0,0,W,H);
    /* dust motes in the light */
    for(let i=0;i<26;i++){
      const ph = (t*0.00013 + i*0.37) % 1;
      const px = W/2 + Math.sin(i*2.1 + t*0.0004)*W*0.30;
      const py = H*0.42 + (ph-0.5)*H*0.5;
      ctx.fillStyle = "rgba(255,236,190," + (0.05 + 0.07*Math.abs(Math.sin(i+t*0.0006))).toFixed(3) + ")";
      ctx.beginPath(); ctx.arc(px,py,1.2,0,6.2832); ctx.fill();
    }
  }
  const CODE = ["let x = 5", "let y = x * 2", "print(y)"];
  let capEl = null, capPhase = -1;
  function hideNote(){ const n=document.querySelector(".room .note"); if(n) n.style.display="none"; }
  function setCap(txt, phase){
    hideNote();
    if(phase === capPhase) return;
    capPhase = phase;
    if(!capEl) capEl = document.getElementById("cap");
    if(capEl) capEl.textContent = txt;
  }
  function drawCode(t){
    const z = ROOM.z - 0.07;
    const x0=-1.12, x1=1.12, y0=1.02, y1=2.20;
    const tl = ip(x0,y1,z), br = ip(x1,y0,z);
    if(!tl||!br) return;
    const s = tl.s, w = br.x-tl.x, hgt = br.y-tl.y;
    const cyc = t % 12000;
    let shown = 0;
    if(cyc < 3800) shown = Math.floor(cyc / 3800 * 34);
    else shown = 34;
    const fs = 0.105*s;
    ctx.font = "600 " + fs.toFixed(1) + "px ui-monospace,Menlo,Consolas,monospace";
    ctx.textAlign = "left"; ctx.textBaseline = "top";
    let left = shown, ly = tl.y + hgt*0.09;
    for(let i=0;i<CODE.length;i++){
      const line = CODE[i];
      const part = line.slice(0, Math.max(0, left));
      left -= line.length + 1;
      ctx.fillStyle = i === 2 ? "#8ef0b0" : "#dbeafe";
      ctx.fillText(part, tl.x + w*0.07, ly);
      if(left > -1 && left < line.length){
        const mw = ctx.measureText(part).width;
        ctx.fillStyle = "rgba(180,220,255,.8)";
        ctx.fillRect(tl.x + w*0.07 + mw + 2, ly, Math.max(2, fs*0.45), fs*0.95);
      }
      ly += fs*1.55;
    }
    if(cyc > 3800){
      const by = tl.y + hgt*0.52, bw = w*0.26, bh = hgt*0.20;
      const bx1 = tl.x + w*0.06, bx2 = tl.x + w*0.66;
      const lbl = Math.max(7, fs*0.78);
      ctx.fillStyle = "rgba(30,60,90,.55)"; ctx.strokeStyle = "rgba(140,200,255,.45)"; ctx.lineWidth = 1;
      ctx.fillRect(bx1, by, bw, bh); ctx.strokeRect(bx1, by, bw, bh);
      ctx.fillStyle = "#9db0d0"; ctx.font = "700 " + lbl.toFixed(1) + "px ui-monospace,monospace";
      ctx.fillText("x", bx1+5, by-bh*0.42);
      if(cyc > 4400){ ctx.fillStyle = "#fde68a"; ctx.font = "800 " + (bh*0.62).toFixed(1) + "px ui-monospace,monospace";
        ctx.fillText("5", bx1 + bw*0.34, by + bh*0.20); }
      ctx.fillStyle = "rgba(30,60,90,.55)"; ctx.strokeStyle = "rgba(140,200,255,.45)";
      ctx.fillRect(bx2, by, bw, bh); ctx.strokeRect(bx2, by, bw, bh);
      ctx.fillStyle = "#9db0d0"; ctx.font = "700 " + lbl.toFixed(1) + "px ui-monospace,monospace";
      ctx.fillText("y", bx2+5, by-bh*0.42);
      if(cyc > 6200){ ctx.fillStyle = "#8ef0b0"; ctx.font = "800 " + (bh*0.62).toFixed(1) + "px ui-monospace,monospace";
        ctx.fillText("10", bx2 + bw*0.22, by + bh*0.20); }
      if(cyc > 5200){
        const ay = by + bh*0.5;
        const ax1 = bx1 + bw + 6, ax2 = bx2 - 8;
        const prog = Math.min(1, (cyc-5200)/900);
        const axm = ax1 + (ax2-ax1)*prog;
        ctx.strokeStyle = "rgba(140,200,255,.75)"; ctx.lineWidth = Math.max(1.5, fs*0.12);
        ctx.beginPath(); ctx.moveTo(ax1, ay); ctx.lineTo(axm, ay); ctx.stroke();
        if(prog > 0.95){ ctx.beginPath(); ctx.moveTo(ax2, ay); ctx.lineTo(ax2-6, ay-5); ctx.lineTo(ax2-6, ay+5); ctx.closePath(); ctx.fillStyle = "rgba(140,200,255,.85)"; ctx.fill(); }
        ctx.fillStyle = "#9db0d0"; ctx.font = "700 " + (lbl*0.95).toFixed(1) + "px ui-monospace,monospace";
        ctx.textAlign = "center";
        ctx.fillText("×2", (ax1+ax2)/2, ay - lbl*1.5);
        ctx.textAlign = "left";
      }
    }
    if(cyc < 3800) setCap("بيكتب الأمر سطر سطر · كل سطر اسمه Statement", 0);
    else if(cyc < 5200) setCap("Variable اسمه x وفيه 5 · ده مكان في الذاكرة", 1);
    else if(cyc < 7000) setCap("y = x * 2 · القيمة اتضربت، y بقى 10", 2);
    else setCap("print(y) · النتيجة ظهرت على الشاشة: 10", 3);
  }
  let labPhase = -1;
  const LAB_CAP = [
    "منحدر وكرة: الجاذبية تسحبها لأسفل، وسرعتها تزيد كل لحظة",
    "العجلة a ثابتة، والمسافة تنمو مع مربع الزمن",
    "F = m x a — القوة = الكتلة في العجلة",
    "البندول: كلما طال الخيط، طالت الدورة T"
  ];
  function setCapLab(t){
    hideNote();
    const ph = Math.floor(t/3200) % 4;
    if(ph === labPhase) return;
    labPhase = ph;
    const el = document.getElementById("cap");
    if(el) el.textContent = LAB_CAP[ph];
  }
  let schPhase = -1;
  const SCH_CAP = [
    "السبورة: الدرس النهاردة عن الحركة والقوة",
    "السرعة = المسافة ÷ الزمن",
    "F = m x a — القوة = الكتلة في العجلة",
    "اقعد في أي مقعد، والباب بيوديك للشارع"
  ];
  function setCapSchool(t){
    hideNote();
    const ph = Math.floor(t/3400) % 4;
    if(ph === schPhase) return;
    schPhase = ph;
    const el = document.getElementById("cap");
    if(el) el.textContent = SCH_CAP[ph];
  }
  function loop(now){ if(!kind){ raf=0; return; } draw(now); raf = requestAnimationFrame(loop); }
  window.Room = {
    show: function(k){
      kind = k || "house"; resize();
      const nt = document.querySelector(".room .note");
      if(nt) nt.style.display = (kind === "workshop" || kind === "lab") ? "none" : "block";
      const pl = document.querySelector(".room .plaque");
      if(pl) pl.style.top = (kind === "workshop" || kind === "lab") ? "4%" : "9%";
      cvs.style.display = "block";
      if(!raf){ t0 = performance.now(); raf = requestAnimationFrame(loop); }
    },
    hide: function(){ kind = null; if(raf) cancelAnimationFrame(raf); raf = 0; cvs.style.display = "none"; },
    resize: resize
  };
  window.addEventListener("resize", function(){ if(kind) resize(); });
})();
