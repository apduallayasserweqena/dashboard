/* Egypt map: shared renderer + full screen view. Data in egypt.js */
(function(){
  var E = window.EGY || {regions:[], aspect:0.89};
  var R = E.regions || [], ASP = E.aspect || 0.89;
  var GC = {
    "الدلتا":"#3d6b48", "الساحل":"#6a5f3e", "القاهرة الكبرى":"#7a6330",
    "القناة":"#584a6b", "سيناء":"#6b4738", "الصعيد":"#486b3a",
    "الصحراء الشرقية":"#4a5f52", "الصحراء الغربية":"#5a6a42"
  };

  function fit(x,y,w,h){
    var sc = Math.min(w/1, h/ASP);
    return {sc:sc, ox:x+(w-sc)/2, oy:y+(h-sc*ASP)/2};
  }

  function drawEgypt(ctx,x,y,w,h,opt){
    opt = opt||{};
    var f = fit(x,y,w,h), sc = f.sc;
    ctx.save();
    ctx.beginPath(); ctx.rect(x,y,w,h); ctx.clip();
    var g = ctx.createLinearGradient(x,y,x,y+h);
    g.addColorStop(0,"#0d2133"); g.addColorStop(1,"#091722");
    ctx.fillStyle = g; ctx.fillRect(x,y,w,h);
    /* neighbouring land hint */
    ctx.fillStyle = "rgba(90,110,80,.10)"; ctx.fillRect(x,y,w,h);
    for(var i=0;i<R.length;i++){
      var r = R[i], p = r.r, on = (opt.sel === r.n);
      ctx.beginPath();
      for(var k=0;k<p.length;k+=2){
        var px = f.ox + p[k]*sc, py = f.oy + p[k+1]*sc;
        if(k) ctx.lineTo(px,py); else ctx.moveTo(px,py);
      }
      ctx.closePath();
      ctx.fillStyle = on ? "#e9b64c" : (GC[r.g] || "#3f5a4a");
      ctx.fill();
      ctx.strokeStyle = on ? "#fff3cf" : "rgba(222,238,255,.55)";
      ctx.lineWidth = Math.max(0.8, sc*0.0022);
      ctx.stroke();
    }
    /* the Nile */
    function line(arr, wid, col){
      if(!arr) return;
      ctx.beginPath();
      for(var k=0;k<arr.length;k+=2){
        var px=f.ox+arr[k]*sc, py=f.oy+arr[k+1]*sc;
        if(k) ctx.lineTo(px,py); else ctx.moveTo(px,py);
      }
      ctx.strokeStyle=col; ctx.lineWidth=Math.max(1,sc*wid); ctx.lineCap="round"; ctx.stroke();
    }
    line(E.nile, 0.0042, "rgba(120,200,240,.85)");
    line(E.nileD, 0.0034, "rgba(120,200,240,.8)");
    line(E.nileM, 0.0034, "rgba(120,200,240,.8)");
    /* labels */
    if(opt.labels){
      ctx.textAlign="center"; ctx.textBaseline="middle";
      var fs = Math.max(9, Math.min(14, sc*0.019));
      ctx.font = "700 " + fs.toFixed(1) + "px ui-sans-serif,system-ui,sans-serif";
      /* biggest regions get their name first; small crowded ones wait for a tap */
      var list = [];
      for(var j=0;j<R.length;j++){
        var rr=R[j], pp=rr.r, cx=0, cy=0, n=pp.length/2, ar=0;
        for(var q=0;q<pp.length;q+=2){ cx+=pp[q]; cy+=pp[q+1]; }
        for(var q2=0;q2<pp.length;q2+=2){
          var q3=(q2+2)%pp.length;
          ar += pp[q2]*pp[q3+1] - pp[q3]*pp[q2+1];
        }
        list.push({r:rr, x:f.ox+(cx/n)*sc, y:f.oy+(cy/n)*sc, a:(rr.n==='Cairo'?1e9:Math.abs(ar))});
      }
      list.sort(function(A,B){ return B.a-A.a; });
      var placed=[];
      for(var k2=0;k2<list.length;k2++){
        var it=list[k2], on2 = (opt.sel===it.r.n);
        var w2 = ctx.measureText(it.r.ar).width, h2 = fs*1.15;
        var box=[it.x-w2/2-2, it.y-h2/2, w2+4, h2];
        var clash=false;
        for(var m=0;m<placed.length;m++){
          var p2=placed[m];
          if(box[0] < p2[0]+p2[2] && box[0]+box[2] > p2[0] && box[1] < p2[1]+p2[3] && box[1]+box[3] > p2[1]){ clash=true; break; }
        }
        if(clash && !on2) continue;
        placed.push(box);
        if(on2){
          ctx.fillStyle="rgba(12,16,20,.55)";
          ctx.fillRect(box[0], box[1], box[2], box[3]);
        }
        ctx.fillStyle = on2 ? "#fff8e6" : "rgba(240,248,255,.95)";
        ctx.fillText(it.r.ar, it.x, it.y);
      }
    }
    ctx.restore();
  }

  function inside(p, px, py){
    var hit=false;
    for(var i=0,j=p.length-2;i<p.length;j=i,i+=2){
      var xi=p[i], yi=p[i+1], xj=p[j], yj=p[j+1];
      if(((yi>py)!==(yj>py)) && (px < (xj-xi)*(py-yi)/(yj-yi)+xi)) hit=!hit;
    }
    return hit;
  }

  var ov=null, cv=null, info=null, sel=null, shown=false, rect=null;

  function build(){
    ov = document.createElement("div");
    ov.className = "mapv";
    ov.innerHTML = '<div class="mh"><b>خريطة مصر</b><span>Egypt · 27 governorates</span></div>'
      + '<canvas class="mc"></canvas>'
      + '<div class="mi" id="mi">دوس على أي محافظة</div>'
      + '<div class="mcr">' + (E.src||"") + '</div>'
      + '<button class="mx">رجوع للفصل</button>';
    document.body.appendChild(ov);
    cv = ov.querySelector(".mc");
    info = ov.querySelector("#mi");
    ov.querySelector(".mx").onclick = close;
    cv.addEventListener("click", tap);
    window.addEventListener("resize", function(){ if(shown) size(); });
  }

  function size(){
    var dpr = Math.min(2, window.devicePixelRatio||1);
    var w = cv.clientWidth, h = cv.clientHeight;
    cv.width = Math.round(w*dpr); cv.height = Math.round(h*dpr);
    var ctx = cv.getContext("2d");
    ctx.setTransform(dpr,0,0,dpr,0,0);
    rect = {w:w, h:h};
    paint(ctx);
  }

  function paint(ctx){
    var w=rect.w, h=rect.h;
    ctx.clearRect(0,0,w,h);
    drawEgypt(ctx, 0, 0, w, h, {labels:true, sel:sel});
  }

  function redraw(){
    if(!cv) return;
    var ctx = cv.getContext("2d");
    ctx.save(); ctx.setTransform(Math.min(2,window.devicePixelRatio||1),0,0,Math.min(2,window.devicePixelRatio||1),0,0);
    paint(ctx); ctx.restore();
  }

  function tap(e){
    var b = cv.getBoundingClientRect();
    var px = (e.clientX-b.left)/b.width, py = (e.clientY-b.top)/b.height;
    var f = fit(0,0,rect.w,rect.h);
    var nx = (px*rect.w - f.ox)/f.sc, ny = (py*rect.h - f.oy)/f.sc;
    var found = null;
    for(var i=0;i<R.length;i++){ if(inside(R[i].r, nx, ny)){ found=R[i]; break; } }
    if(!found) return;
    sel = found.n;
    redraw();
    info.innerHTML = '<b>' + found.ar + '</b><span>' + found.n + ' Governorate</span>'
      + '<i>العاصمة: ' + found.cap + '</i><i>المنطقة: ' + found.g + '</i>';
    info.className = "mi on";
  }

  function open(){
    if(!ov) build();
    sel = null; info.className="mi"; info.textContent = "دوس على أي محافظة";
    ov.classList.add("on"); shown = true;
    size();
  }
  function close(){
    if(!ov) return;
    ov.classList.remove("on"); shown = false;
  }

  window.drawEgypt = drawEgypt;
  window.Map = {open:open, close:close, isOpen:function(){ return shown; }};
})();
