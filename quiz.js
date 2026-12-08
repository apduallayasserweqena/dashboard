/* Questions the rooms ask. One small card, three answers, right or wrong. */
(function(){
  var BANK = {
    shop: [
      {q:"3 علب × 4 جنيه = كام؟", en:"3 × 4 = ?", a:12, opts:[7,12,34], why:"3 × 4 = 12 جنيه"},
      {q:"معاك 20 جنيه وشريت حاجة ب 13، الباقي كام؟", en:"20 − 13 = ?", a:7, opts:[7,9,17], why:"20 − 13 = 7 جنيه"},
      {q:"كيلو الطماطم ب 8 جنيه، ونص كيلو بكام؟", en:"half of 8", a:4, opts:[4,8,16], why:"نص الكيلو = 8 ÷ 2 = 4 جنيه"},
      {q:"5 علب × 6 جنيه = كام؟", en:"5 × 6 = ?", a:30, opts:[11,30,56], why:"5 × 6 = 30 جنيه"}
    ],
    bakery: [
      {q:"6 أرغفة على 2 رف، كل رف كام رغيف؟", en:"6 ÷ 2 = ?", a:3, opts:[2,3,4], why:"6 ÷ 2 = 3 أرغفة"},
      {q:"الرغيف بيزيد حجمه في الفرن. وزنه بيزيد؟", en:"mass vs volume", a:1, opts:[0,1], optsTxt:["أيوه بيزيد","لأ، الوزن زي ما هو"], why:"الحجم بيزيد بالخميرة، والوزن تقريبًا زي ما هو"},
      {q:"لو الرغيف ب 2 جنيه، 7 أرغفة بكام؟", en:"7 × 2 = ?", a:14, opts:[9,14,21], why:"7 × 2 = 14 جنيه"}
    ],
    pharmacy: [
      {q:"الدوا مرتين في اليوم، يعنى كام مرة في 3 أيام؟", en:"2 × 3 = ?", a:6, opts:[3,6,9], why:"2 × 3 = 6 مرات"},
      {q:"الجرعة 5 مل، و3 جرعات في اليوم. كام مل في اليوم؟", en:"5 × 3 = ?", a:15, opts:[8,15,20], why:"5 × 3 = 15 مل"},
      {q:"العلبة فيها 12 قرص وبتاخد 2 في اليوم. تكفي كام يوم؟", en:"12 ÷ 2 = ?", a:6, opts:[4,6,10], why:"12 ÷ 2 = 6 أيام"}
    ],
    school: [
      {q:"عربية مشيت 100 متر في 20 ثانية. سرعتها؟", en:"speed = distance / time", a:5, opts:[2,5,20], why:"100 ÷ 20 = 5 متر في الثانية"},
      {q:"القوة = الكتلة × العجلة. كتلة 2 كجم وعجلة 3؟", en:"F = m × a", a:6, opts:[5,6,9], why:"2 × 3 = 6 نيوتن"},
      {q:"10 كجم وبتتحرك بعجلة 2. القوة كام؟", en:"F = m × a", a:20, opts:[5,12,20], why:"10 × 2 = 20 نيوتن"}
    ],
    lab: [
      {q:"بندول طويل وخيطه أطول. الدورة T بتزيد ولا بتقل؟", en:"T = 2pi sqrt(L/g)", a:1, opts:[0,1], optsTxt:["بتقل","بتزيد"], why:"كل ما الخيط يطول، الدورة تطول"},
      {q:"كرة بتنزل منحدر وعجلتها 2 م/ث². بعد 3 ثواني سرعتها؟", en:"v = u + a t", a:6, opts:[3,6,9], why:"v = 0 + 2 × 3 = 6 م/ث"},
      {q:"نفس الكرة، بعد 4 ثواني سرعتها؟", en:"v = u + a t", a:8, opts:[4,8,16], why:"v = 0 + 2 × 4 = 8 م/ث"}
    ]
  };
  var ov=null, card=null, kindNow=null, idx=0;

  function build(){
    ov = document.createElement("div");
    ov.className = "qz";
    ov.innerHTML = '<div class="qcard">'
      + '<div class="qq" id="qq"></div>'
      + '<div class="qe" id="qe"></div>'
      + '<div class="qopts" id="qopts"></div>'
      + '<div class="qwhy" id="qwhy"></div>'
      + '<button class="qnext" id="qnext">سؤال تاني</button>'
      + '<button class="qx">قفل</button>'
      + '</div>';
    document.body.appendChild(ov);
    ov.querySelector(".qx").onclick = close;
    ov.querySelector("#qnext").onclick = function(){ idx = (idx+1) % BANK[kindNow].length; render(); };
  }

  function render(){
    var list = BANK[kindNow] || [], it = list[idx % list.length];
    if(!it) return;
    ov.querySelector("#qq").textContent = it.q;
    ov.querySelector("#qe").textContent = it.en;
    ov.querySelector("#qwhy").textContent = "";
    ov.querySelector("#qwhy").className = "qwhy";
    var box = ov.querySelector("#qopts");
    box.innerHTML = "";
    var order = it.opts.slice();
    for(var i=0;i<order.length;i++){
      (function(val, i){
        var b = document.createElement("button");
        b.textContent = it.optsTxt ? it.optsTxt[i] : String(val);
        b.onclick = function(){
          var right = (val === it.a);
          b.className = right ? "good" : "bad";
          var why = ov.querySelector("#qwhy");
          why.textContent = (right ? "صح. " : "لأ. ") + it.why;
          why.className = "qwhy " + (right ? "good" : "bad");
          var bs = box.querySelectorAll("button");
          for(var j=0;j<bs.length;j++) bs[j].disabled = true;
        };
        box.appendChild(b);
      })(order[i], i);
    }
  }

  function open(kind){
    if(!BANK[kind]) return;
    if(!ov) build();
    kindNow = kind; idx = 0;
    ov.classList.add("on");
    render();
  }
  function close(){ if(ov) ov.classList.remove("on"); }

  window.Quiz = {open:open, close:close, has:function(k){ return !!BANK[k]; }};
})();
