/* Playhouse online games — one game per toy. Loaded lazily by index.html (window.PH). No libraries. */
(function(){
"use strict";
const PH = window.PH;
const $ = (t,c,h)=>{const e=document.createElement(t); if(c) e.className=c; if(h!=null) e.innerHTML=h; return e;};
const rnd = n=>Math.random()*n|0;
const shuffle = a=>{a=a.slice(); for(let k=a.length-1;k>0;k--){const j=rnd(k+1); [a[k],a[j]]=[a[j],a[k]];} return a;};
const pick = (a,n)=>shuffle(a).slice(0,n);

/* ---------- style ---------- */
const css = `
.phg{position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;background:linear-gradient(160deg,#fff7d6,#e3f1ff 60%,#ffe3ef);font-family:"Baloo Bhaijaan 2",system-ui,sans-serif;direction:rtl;color:#23324d;user-select:none;-webkit-user-select:none;touch-action:manipulation}
.phg-top{display:flex;align-items:center;gap:10px;padding:8px 12px;background:#1f6fd1;color:#fff;border-bottom:5px solid #ffc928}
.phg-top b{flex:1;font-size:19px;line-height:1.2;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.phg-x{width:44px;height:44px;border-radius:50%;border:0;background:#ef3b3b;color:#fff;font-size:22px;font-weight:700;cursor:pointer;box-shadow:0 3px 0 #b52626;flex:0 0 auto}
.phg-lv{background:#ffc928;color:#23324d;border-radius:999px;padding:2px 12px;font-weight:700;font-size:15px;flex:0 0 auto}
.phg-hint{text-align:center;font-weight:700;font-size:18px;padding:8px 10px 0}
.phg-stage{flex:1;position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:10px;overflow:hidden}
.phg-lbl{font-weight:700;font-size:18px;text-align:center}
.phg-lbl b{color:#ef3b3b;font-size:26px}
.phg-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;border:0;cursor:pointer;font:inherit;font-weight:700;font-size:18px;border-radius:999px;padding:10px 20px;color:#fff;background:#1f6fd1;box-shadow:0 4px 0 #164f99;text-decoration:none}
.phg-btn:active{transform:translateY(3px);box-shadow:0 1px 0 #164f99}
.phg-btn.wa{background:#25d366;box-shadow:0 4px 0 #128c4a;font-size:20px;width:100%}
.phg-btn.call{background:#ff8a1f;box-shadow:0 4px 0 #c45f05;width:100%}
.phg-btn.sm{font-size:16px;padding:8px 14px}
.phg-row{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
.phg-holes,.phg-pieces{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;max-width:640px}
.phg-holes{background:#c98a4b;padding:14px;border-radius:22px;box-shadow:inset 0 4px 10px #0004,0 5px 0 #8b5a2b}
.phg-hole{width:84px;height:84px;border-radius:16px;background:#a86d35;box-shadow:inset 0 5px 8px #0006;display:grid;place-items:center;position:relative}
.phg-hole.ok{background:#b9e8c6}
.phg-hole svg,.phg-piece svg{width:70px;height:70px;display:block}
.phg-piece{width:84px;height:84px;border-radius:16px;background:#fff;box-shadow:0 5px 0 #0002;display:grid;place-items:center;cursor:grab;touch-action:none;position:relative;z-index:1}
.phg-piece.drag{z-index:50;cursor:grabbing;box-shadow:0 14px 24px #0003}
.phg-hole .phg-piece{box-shadow:none;background:transparent}
.phg .em{font-size:52px;line-height:1}
.phg .tx{font-size:52px;font-weight:800;line-height:1}
.phg .ghost{opacity:.28;filter:grayscale(1) brightness(.4)}
.phg .shake{animation:phgShake .35s}
@keyframes phgShake{25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}
.phg-score{font-size:22px;font-weight:700}
.phg-whack{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;width:min(92vw,420px)}
.wh{aspect-ratio:1;border-radius:50%;background:radial-gradient(#5a3a1a 55%,#8b5a2b 56%);position:relative;overflow:hidden;box-shadow:0 6px 0 #6b4320}
.wh .ball{position:absolute;left:15%;width:70%;height:70%;border-radius:50%;top:100%;transition:top .15s;box-shadow:inset -8px -8px 0 #0003;cursor:pointer;touch-action:none}
.wh.up .ball{top:15%}
.wh.hit .ball{top:100%;transition:top .08s}
.phg-string{display:flex;gap:6px;align-items:center;justify-content:center;padding:10px 16px;min-height:62px;flex-wrap:wrap;background:linear-gradient(#0000 47%,#8b5a2b 47%,#8b5a2b 53%,#0000 53%)}
.bead{width:46px;height:46px;border-radius:50%;box-shadow:inset -6px -6px 0 #0003,0 3px 0 #0002;position:relative}
.bead:after{content:"";position:absolute;inset:40%;border-radius:50%;background:#0004}
.bead.sq{border-radius:10px}.bead.empty{background:#fff8;border:3px dashed #8b5a2b88;box-shadow:none}.bead.empty:after{display:none}
.phg-pal{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}
.phg-pal .bead{width:60px;height:60px;cursor:pointer}
.phg-pegs{display:flex;gap:18px;align-items:center;justify-content:center;flex-wrap:wrap}
.pegb{display:grid;gap:5px;background:#f2e1c4;padding:10px;border-radius:16px;box-shadow:0 5px 0 #c9a36a}
.pegb.mini{gap:2px;padding:5px;border-radius:8px}
.peg{width:44px;height:44px;border-radius:50%;background:#d8c09a;box-shadow:inset 0 3px 5px #0003;display:grid;place-items:center;cursor:pointer}
.pegb.mini .peg{width:16px;height:16px;cursor:default}
.peg.on{box-shadow:inset -5px -5px 0 #0003,0 3px 0 #0002}
.peg.star svg{width:100%;height:100%}
.phg-pal .sel{outline:5px solid #23324d;outline-offset:3px}
.phg-tower{display:flex;gap:30px;align-items:flex-end;justify-content:center}
.tw{display:flex;flex-direction:column-reverse;align-items:center;min-height:200px;padding:6px 12px;border-bottom:8px solid #8b5a2b;border-radius:4px}
.tw.zone{background:#fff6;border:3px dashed #8b5a2b88;border-bottom:8px solid #8b5a2b;min-width:120px}
.blk{width:96px;height:38px;border-radius:8px;box-shadow:inset -6px -6px 0 #0002;position:relative;flex:0 0 auto}
.blk.stud:before{content:"";position:absolute;top:-9px;left:16px;width:18px;height:10px;border-radius:4px 4px 0 0;background:inherit;box-shadow:44px 0 0 0 currentColor}
.blk.big{width:110px;height:48px}
.phg-blocks{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}
.phg-blocks .blk{cursor:grab;touch-action:none}
.phg-bolts{display:flex;gap:18px;justify-content:center;flex-wrap:wrap}
.bolt{width:80px;display:flex;flex-direction:column;align-items:center}
.bolt .head svg{width:64px;height:64px}
.bolt .rod{width:22px;height:90px;background:repeating-linear-gradient(#c8ced8 0 6px,#8f99a8 6px 9px);border-radius:0 0 6px 6px;position:relative;display:flex;justify-content:center}
.bolt .slot{width:80px;height:80px;margin-top:-60px;display:grid;place-items:center}
.nut svg{width:66px;height:66px;transition:transform .3s}
.nut{cursor:grab;touch-action:none;width:72px;height:72px;display:grid;place-items:center}
.phg-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:12px;width:min(94vw,620px)}
.tcard{background:#fff;border-radius:18px;padding:10px;text-align:center;box-shadow:0 5px 0 #1f6fd1;border:3px solid #1f6fd1;cursor:pointer;transition:transform .2s}
.tcard .em{font-size:56px}.tcard b{display:block;font-size:20px}.tcard i{display:block;font-style:normal;color:#5b6b85}
.tcard.done{border-color:#2fb35a;box-shadow:0 5px 0 #2fb35a}
.tcard.flip{transform:rotateY(180deg) scale(1.05)}
.phg-cv{position:relative;touch-action:none;border-radius:20px;overflow:hidden;box-shadow:0 6px 0 #0002;background:#fff}
.phg-cv canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none}
.phg-conn{position:relative;display:flex;justify-content:space-between;width:min(92vw,460px);touch-action:none}
.phg-conn svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible}
.cc{display:flex;flex-direction:column;gap:14px}
.ci{width:76px;height:76px;border-radius:18px;background:#fff;display:grid;place-items:center;box-shadow:0 5px 0 #0002;border:3px solid #8b5cf6;touch-action:none;cursor:pointer}
.ci .em{font-size:46px}.ci.ok{border-color:#2fb35a;background:#e8f8ec}
.phg-book{display:flex;flex-direction:column;align-items:center;gap:10px}
.bpage{width:min(90vw,460px);aspect-ratio:1.25;background:#fff;border-radius:24px;box-shadow:0 8px 0 #ff5fa2,0 0 0 4px #ff5fa2 inset;display:flex;align-items:center;justify-content:space-around;padding:10px}
.bpage.bw{box-shadow:0 8px 0 #23324d,0 0 0 4px #23324d inset}
.bitem{display:flex;flex-direction:column;align-items:center;cursor:pointer;transition:transform .2s}
.bitem .em{font-size:90px}.bitem b{font-size:22px}
.bitem.hop{animation:phgHop .5s}
.bitem svg{width:150px;height:150px}
@keyframes phgHop{40%{transform:translateY(-22px) scale(1.12)}}
.phg-win{position:absolute;inset:0;background:#0007;display:grid;place-items:center;z-index:80;animation:phgFade .3s}
@keyframes phgFade{from{opacity:0}}
.phg-card{background:#fff;border-radius:26px;padding:18px;width:min(90vw,380px);text-align:center;display:flex;flex-direction:column;gap:10px;border:5px solid #ffc928;max-height:92vh;overflow:auto}
.phg-big{font-size:34px;font-weight:800;color:#ef3b3b}
.phg-card img{width:100%;max-height:34vh;object-fit:contain;border-radius:16px;background:#fff}
.phg-card p{margin:0;font-size:17px}
.phg-conf{position:fixed;top:-40px;font-size:28px;z-index:10050;pointer-events:none;animation:phgFall linear forwards}
@keyframes phgFall{to{transform:translateY(110vh) rotate(540deg)}}
`;
if(!document.getElementById("phg-css")){ const s=$("style"); s.id="phg-css"; s.textContent=css; document.head.appendChild(s); }

/* ---------- sound + voice ---------- */
let AC;
function tone(f,d,type,v,when){ try{ AC=AC||new (window.AudioContext||window.webkitAudioContext)(); if(AC.state==="suspended") AC.resume();
  const t=AC.currentTime+(when||0), o=AC.createOscillator(), g=AC.createGain(); o.type=type||"sine"; o.frequency.value=f;
  g.gain.setValueAtTime(v||.2,t); g.gain.exponentialRampToValueAtTime(.001,t+(d||.15)); o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t+(d||.15)+.02);}catch(e){} }
const S={ ok:()=>{tone(660,.12);tone(880,.18,"sine",.2,.1);}, bad:()=>tone(170,.25,"square",.07),
  pop:()=>tone(500+Math.random()*250,.08,"triangle",.15), win:()=>[523,659,784,1047].forEach((f,k)=>tone(f,.3,"triangle",.18,k*.13)) };
/* natural recorded voice (audio sprites snd_ar/snd_en.mp3); falls back to browser TTS only for unknown text */
const SPM={"ar":{"دايرة":[0,0.487],"مربع":[0.737,0.651],"مثلث":[1.638,0.574],"نجمة":[2.462,0.622],"قلب":[3.334,0.566],"شكل سداسي":[4.15,1.311],"بيضاوي":[5.711,0.836],"مستطيل":[6.797,0.887],"أ":[7.934,0.583],"ألف":[8.767,0.583],"ب":[9.6,0.585],"باء":[10.435,0.585],"ت":[11.27,0.295],"تاء":[11.814,0.295],"ث":[12.359,0.355],"ثاء":[12.964,0.355],"ج":[13.569,0.595],"جيم":[14.413,0.595],"ح":[15.258,0.28],"حاء":[15.788,0.28],"خ":[16.318,0.372],"خاء":[16.94,0.372],"د":[17.562,0.447],"دال":[18.259,0.447],"ذ":[18.955,0.665],"ذال":[19.871,0.665],"ر":[20.786,0.398],"راء":[21.433,0.398],"ز":[22.081,0.501],"زاي":[22.832,0.501],"س":[23.584,0.617],"سين":[24.45,0.617],"ش":[25.317,0.606],"شين":[26.173,0.606],"ص":[27.029,0.546],"صاد":[27.825,0.546],"ض":[28.621,0.37],"ضاد":[29.241,0.37],"ط":[29.861,0.327],"طاء":[30.438,0.327],"ظ":[31.014,0.499],"ظاء":[31.763,0.499],"ع":[32.513,0.63],"عين":[33.392,0.63],"غ":[34.272,0.572],"غين":[35.095,0.572],"ف":[35.917,0.327],"فاء":[36.494,0.327],"ق":[37.071,0.259],"قاف":[37.58,0.259],"ك":[38.088,0.659],"كاف":[38.997,0.659],"ل":[39.907,0.467],"لام":[40.623,0.467],"م":[41.34,0.53],"ميم":[42.119,0.53],"ن":[42.899,0.537],"نون":[43.686,0.537],"هـ":[44.473,0.432],"هاء":[45.155,0.432],"و":[45.837,0.28],"واو":[46.367,0.28],"ي":[46.897,0.507],"ياء":[47.654,0.507],"واحد":[48.411,0.643],"اتنين":[49.303,0.77],"تلاتة":[50.324,0.541],"أربعة":[51.114,0.667],"خمسة":[52.032,0.536],"ستة":[52.818,0.646],"سبعة":[53.714,0.583],"تمانية":[54.547,0.623],"تسعة":[55.42,0.506],"عشرة":[56.176,0.598],"تفاحة":[57.024,0.68],"موزة":[57.954,0.504],"عنب":[58.708,0.613],"برتقانة":[59.571,0.969],"فراولة":[60.79,0.595],"بطيخة":[61.635,0.726],"جزرة":[62.611,0.623],"طماطماية":[63.484,0.949],"خيارة":[64.683,0.631],"درة":[65.564,0.446],"بتنجان":[66.26,0.88],"بطاطس":[67.391,0.797],"كمترى":[68.438,0.57],"لمونة":[69.257,0.728],"ودن":[70.236,0.607],"مناخير":[71.092,0.734],"بُق":[72.077,0.203],"إيد":[72.53,0.552],"رجل":[73.331,0.595],"سِنّة":[74.176,0.568],"دراع":[74.994,0.482],"مخ":[75.726,0.298],"دكتور":[76.274,0.703],"ظابط شرطة":[77.227,1.097],"مطافي":[78.574,0.786],"طباخ":[79.61,0.609],"مدرّسة":[80.469,0.741],"فلاح":[81.46,0.612],"مهندس":[82.321,0.784],"طيار":[83.356,0.721],"عالمة":[84.327,0.541],"كلب":[85.118,0.555],"هو هو":[85.923,0.66],"قطة":[86.834,0.405],"مياو":[87.489,0.581],"بقرة":[88.319,0.573],"موووو":[89.142,0.478],"خروف":[89.87,0.511],"ماااء":[90.631,0.575],"بطة":[91.456,0.442],"كواك كواك":[92.148,0.768],"ديك":[93.166,0.314],"كوكو كوكو":[93.73,0.945],"أسد":[94.925,0.607],"أاااااه":[95.782,0.809],"فيل":[96.841,0.353],"بررررر":[97.444,0.78],"حصان":[98.474,0.751],"هيهيهي":[99.475,0.729],"ضفدعة":[100.454,0.727],"نق نق":[101.431,0.827],"عربية":[102.507,0.802],"بيب بيب":[103.559,0.723],"أتوبيس":[104.532,0.797],"بيييب":[105.579,0.712],"طيارة":[106.542,0.66],"ززززز":[107.452,0.725],"قطر":[108.427,0.478],"توت توت":[109.155,0.882],"عجلة":[110.287,0.686],"ترن ترن":[111.223,0.767],"مركب":[112.24,0.658],"توووت":[113.148,0.237],"إسعاف":[113.635,0.78],"ويو ويو":[114.665,0.782],"عربية مطافي":[115.697,1.536],"ويووو":[117.483,0.537],"شجرة":[118.27,0.629],"بيت":[119.149,0.652],"وردة":[120.05,0.572],"شمس":[120.873,0.572],"سمكة":[121.694,0.608],"ندفة":[122.553,0.589],"فراشة":[123.391,0.608],"الحيوانات":[124.249,1.145],"المواصلات":[125.644,1.122],"الفواكه والخضار":[127.015,1.75],"الألوان":[129.015,0.916],"أجزاء الجسم":[130.181,1.134],"وش بيضحك":[131.565,1.026],"القرد بياكل موز":[132.841,1.538],"الأرنب بياكل جزر":[134.629,1.993],"الكلب بيحب العضمة":[136.873,1.701],"القطة بتاكل سمك":[138.824,1.962],"النحلة على الوردة":[141.036,1.492],"البقرة بتدينا لبن":[142.778,2.162],"الفرخة بتبيض":[145.19,1.635],"الفار بيحب الجبنة":[147.074,1.641],"الباندا بياكل بامبو":[148.965,1.839],"العصفورة في العش":[151.054,1.613],"دواير":[152.917,0.572],"مربعات":[153.74,1.007],"خطوط":[154.997,0.634],"برافو!":[155.881,0.621],"أحمر":[156.751,0.587],"أزرق":[157.588,0.688],"أصفر":[158.526,0.624],"أخضر":[159.4,0.606],"بنفسجي":[160.256,0.874],"برتقاني":[161.379,0.974],"بمبي":[162.604,0.579],"بني":[163.433,0.667],"برافو، الفار لقى الجبنة":[164.349,2.693],"كلب.. هو هو":[167.293,2.29],"قطة.. مياو":[169.832,1.989],"بقرة.. موووو":[172.072,2.092],"خروف.. ماااء":[174.414,2.218],"بطة.. كواك كواك":[176.883,2.222],"ديك.. كوكو كوكو":[179.355,2.31],"أسد.. أاااااه":[181.915,2.416],"فيل.. بررررر":[184.581,2.305],"حصان.. هيهيهي":[187.136,2.549],"ضفدعة.. نق نق":[189.935,2.709],"عربية.. بيب بيب":[192.895,2.552],"أتوبيس.. بيييب":[195.696,2.586],"طيارة.. ززززز":[198.532,2.42],"قطر.. توت توت":[201.202,2.425],"عجلة.. ترن ترن":[203.877,2.488],"مركب.. توووت":[206.615,2],"إسعاف.. ويو ويو":[208.866,2.618],"عربية مطافي.. ويووو":[211.733,3.109],"ارسم شمس":[215.093,1.053],"ارسم بيت":[216.395,0.987],"ارسم وردة":[217.632,1.013],"ارسم سمكة":[218.896,0.995],"ارسم شجرة":[220.141,0.942],"ارسم عربية":[221.334,1.191],"ارسم وش بيضحك":[222.775,1.615],"ارسم نجمة":[224.64,1.005]},"en":{"Circle":[0,0.693],"Square":[0.943,0.639],"Triangle":[1.833,0.87],"Star":[2.953,0.635],"Heart":[3.838,0.545],"Hexagon":[4.633,0.859],"Oval":[5.742,0.572],"Rectangle":[6.563,0.929],"One":[7.742,0.422],"Two":[8.414,0.375],"Three":[9.04,0.412],"Four":[9.702,0.435],"Five":[10.387,0.458],"Six":[11.095,0.678],"Seven":[12.023,0.644],"Eight":[12.917,0.299],"Nine":[13.466,0.473],"Ten":[14.189,0.451],"Apple":[14.89,0.539],"Banana":[15.68,0.737],"Grapes":[16.666,0.677],"Orange":[17.593,0.673],"Strawberry":[18.516,0.875],"Watermelon":[19.641,0.943],"Carrot":[20.835,0.523],"Tomato":[21.608,0.726],"Cucumber":[22.583,0.843],"Corn":[23.677,0.546],"Eggplant":[24.472,0.857],"Potato":[25.579,0.757],"Pear":[26.587,0.455],"Lemon":[27.292,0.591],"Eye":[28.132,0.37],"Ear":[28.752,0.449],"Nose":[29.452,0.632],"Mouth":[30.333,0.407],"Hand":[30.99,0.522],"Foot":[31.763,0.332],"Tooth":[32.344,0.392],"Arm":[32.987,0.511],"Brain":[33.748,0.521],"Doctor":[34.52,0.684],"Police officer":[35.454,1.23],"Firefighter":[36.933,0.934],"Chef":[38.117,0.507],"Teacher":[38.873,0.618],"Farmer":[39.741,0.618],"Engineer":[40.609,0.786],"Pilot":[41.645,0.52],"Scientist":[42.416,0.911],"Dog":[43.577,0.442],"Cat":[44.268,0.379],"Cow":[44.897,0.397],"Sheep":[45.544,0.382],"Duck":[46.176,0.487],"Rooster":[46.913,0.673],"Lion":[47.836,0.551],"Elephant":[48.637,0.775],"Horse":[49.662,0.628],"Frog":[50.54,0.488],"Car":[51.278,0.483],"Bus":[52.011,0.53],"Airplane":[52.791,0.796],"Train":[53.837,0.566],"Bicycle":[54.653,0.758],"Ship":[55.66,0.373],"Ambulance":[56.283,0.977],"Fire truck":[57.511,0.871],"Circles":[58.632,0.88],"Squares":[59.762,0.832],"Smiley face":[60.844,1.26],"Stripes":[62.353,0.837],"Sun":[63.44,0.515],"Fish":[64.206,0.565],"A":[65.021,0.34],"B":[65.612,0.358],"C":[66.219,0.464],"D":[66.933,0.368],"E":[67.551,0.332],"F":[68.133,0.395],"G":[68.778,0.43],"H":[69.459,0.557],"I":[70.266,0.37],"J":[70.886,0.445],"K":[71.581,0.402],"L":[72.233,0.368],"M":[72.851,0.416],"N":[73.517,0.41],"O":[74.178,0.314],"P":[74.741,0.38],"Q":[75.372,0.473],"R":[76.095,0.4],"S":[76.745,0.489],"T":[77.484,0.4],"U":[78.134,0.396],"V":[78.78,0.371],"W":[79.4,0.668],"X":[80.318,0.554],"Y":[81.123,0.419],"Z":[81.791,0.429],"Bravo!":[82.47,0.701],"Red":[83.422,0.373],"Blue":[84.045,0.435],"Yellow":[84.73,0.558],"Green":[85.538,0.544],"Purple":[86.332,0.584],"Pink":[87.166,0.467],"Brown":[87.883,0.547]}};
let SPR=null, SPRL=null, VSRC=[];
function getAC(){ AC=AC||new (window.AudioContext||window.webkitAudioContext)(); if(AC.state==="suspended") AC.resume(); return AC; }
function loadSpr(){ if(SPRL) return SPRL; const ac=getAC();
  SPRL=Promise.all(["ar","en"].map(l=>fetch("snd_"+l+".mp3?v=1").then(r=>r.arrayBuffer()).then(b=>new Promise((ok,no)=>ac.decodeAudioData(b,ok,no)))))
    .then(([a,e])=>(SPR={ar:a,en:e})).catch(()=>null); return SPRL; }
function stopVoice(){ VSRC.forEach(x=>{try{x.stop();}catch(e){}}); VSRC=[]; try{ speechSynthesis.cancel(); }catch(e){} }
function ttsFallback(parts){ try{ const ss=window.speechSynthesis; if(!ss) return; const vs=ss.getVoices();
  parts.forEach(([l,t])=>{ const lang=l==="ar"?"ar-EG":"en-US"; const u=new SpeechSynthesisUtterance(t); u.lang=lang; const v=vs.find(x=>x.lang&&x.lang.toLowerCase().startsWith(l)); if(v) u.voice=v; u.rate=.9; ss.speak(u); }); }catch(e){} }
function say(ar,en){ try{ stopVoice(); const parts=[]; if(ar) parts.push(["ar",ar]); if(en) parts.push(["en",en]); if(!parts.length) return;
  const play=()=>{ const ac=getAC(); let t=ac.currentTime+.03; const miss=[];
    parts.forEach(([l,txt])=>{ const m=SPM[l]&&SPM[l][txt]; if(!m||!SPR){ miss.push([l,txt]); return; }
      const src=ac.createBufferSource(); src.buffer=SPR[l]; src.connect(ac.destination); src.start(t,Math.max(0,m[0]-.01),m[1]+.02); VSRC.push(src); t+=m[1]+.18; });
    if(miss.length) ttsFallback(miss); };
  if(SPR) play(); else loadSpr().then(play); }catch(e){} }

/* ---------- data ---------- */
const COLORS=[{c:"#ef3b3b",ar:"أحمر",en:"Red"},{c:"#1f6fd1",ar:"أزرق",en:"Blue"},{c:"#ffc21a",ar:"أصفر",en:"Yellow"},{c:"#2fb35a",ar:"أخضر",en:"Green"},
  {c:"#8b5cf6",ar:"بنفسجي",en:"Purple"},{c:"#ff8a1f",ar:"برتقاني",en:"Orange"},{c:"#ff5fa2",ar:"بمبي",en:"Pink"},{c:"#8b5a2b",ar:"بني",en:"Brown"}];
const CM={r:COLORS[0],b:COLORS[1],y:COLORS[2],g:COLORS[3],p:COLORS[4],o:COLORS[5],k:COLORS[6],n:COLORS[7]};
const SH={circle:'<circle cx="50" cy="50" r="42"/>',square:'<rect x="10" y="10" width="80" height="80" rx="6"/>',triangle:'<polygon points="50,8 94,90 6,90"/>',
  star:'<polygon points="50,5 61,38 96,38 68,59 79,93 50,72 21,93 32,59 4,38 39,38"/>',heart:'<path d="M50 90C10 60 2 35 20 20C35 8 48 18 50 28C52 18 65 8 80 20C98 35 90 60 50 90Z"/>',
  hexagon:'<polygon points="27,8 73,8 96,50 73,92 27,92 4,50"/>',oval:'<ellipse cx="50" cy="50" rx="44" ry="30"/>',rect:'<rect x="5" y="25" width="90" height="50" rx="6"/>'};
const svg=(k,fill,extra)=>`<svg viewBox="0 0 100 100"><g fill="${fill}">${SH[k]}</g>${extra||""}</svg>`;
const SHAPES=[["circle","دايرة","Circle"],["square","مربع","Square"],["triangle","مثلث","Triangle"],["star","نجمة","Star"],["heart","قلب","Heart"],["hexagon","شكل سداسي","Hexagon"],["oval","بيضاوي","Oval"],["rect","مستطيل","Rectangle"]]
  .map((s,k)=>({k:s[0],ar:s[1],en:s[2],c:COLORS[k].c}));
const AR=[["أ","ألف"],["ب","باء"],["ت","تاء"],["ث","ثاء"],["ج","جيم"],["ح","حاء"],["خ","خاء"],["د","دال"],["ذ","ذال"],["ر","راء"],["ز","زاي"],["س","سين"],["ش","شين"],["ص","صاد"],["ض","ضاد"],["ط","طاء"],["ظ","ظاء"],["ع","عين"],["غ","غين"],["ف","فاء"],["ق","قاف"],["ك","كاف"],["ل","لام"],["م","ميم"],["ن","نون"],["هـ","هاء"],["و","واو"],["ي","ياء"]].map(a=>({t:a[0],ar:a[1]}));
const EN="ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map(t=>({t,en:t}));
const NUMAR=["واحد","اتنين","تلاتة","أربعة","خمسة","ستة","سبعة","تمانية","تسعة","عشرة"], NUMEN=["One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten"];
const NUM=NUMAR.map((a,k)=>({t:String(k+1),ar:a,en:NUMEN[k]})), NUMI=NUMAR.map((a,k)=>({t:"١٢٣٤٥٦٧٨٩"[k]||"١٠",ar:a}));
const FRUITS=[["🍎","تفاحة","Apple"],["🍌","موزة","Banana"],["🍇","عنب","Grapes"],["🍊","برتقانة","Orange"],["🍓","فراولة","Strawberry"],["🍉","بطيخة","Watermelon"],["🥕","جزرة","Carrot"],["🍅","طماطماية","Tomato"],["🥒","خيارة","Cucumber"],["🌽","درة","Corn"],["🍆","بتنجان","Eggplant"],["🥔","بطاطس","Potato"],["🍐","كمترى","Pear"],["🍋","لمونة","Lemon"]].map(a=>({e:a[0],ar:a[1],en:a[2]}));
const BODY=[["👁️","عين","Eye"],["👂","ودن","Ear"],["👃","مناخير","Nose"],["👄","بُق","Mouth"],["✋","إيد","Hand"],["🦶","رجل","Foot"],["🦷","سِنّة","Tooth"],["💪","دراع","Arm"],["🧠","مخ","Brain"]].map(a=>({e:a[0],ar:a[1],en:a[2]}));
const JOBS=[["👨‍⚕️","دكتور","Doctor"],["👮","ظابط شرطة","Police officer"],["👨‍🚒","مطافي","Firefighter"],["👨‍🍳","طباخ","Chef"],["👩‍🏫","مدرّسة","Teacher"],["👨‍🌾","فلاح","Farmer"],["👷","مهندس","Engineer"],["👨‍✈️","طيار","Pilot"],["👩‍🔬","عالمة","Scientist"]].map(a=>({e:a[0],ar:a[1],en:a[2]}));
const ANIMALS=[["🐶","كلب","Dog","هو هو"],["🐱","قطة","Cat","مياو"],["🐄","بقرة","Cow","موووو"],["🐑","خروف","Sheep","ماااء"],["🦆","بطة","Duck","كواك كواك"],["🐓","ديك","Rooster","كوكو كوكو"],["🦁","أسد","Lion","أاااااه"],["🐘","فيل","Elephant","بررررر"],["🐴","حصان","Horse","هيهيهي"],["🐸","ضفدعة","Frog","نق نق"]].map(a=>({e:a[0],ar:a[1],en:a[2],s:a[3]}));
const VEHICLES=[["🚗","عربية","Car","بيب بيب"],["🚌","أتوبيس","Bus","بيييب"],["✈️","طيارة","Airplane","ززززز"],["🚂","قطر","Train","توت توت"],["🚲","عجلة","Bicycle","ترن ترن"],["🚢","مركب","Ship","توووت"],["🚑","إسعاف","Ambulance","ويو ويو"],["🚒","عربية مطافي","Fire truck","ويووو"]].map(a=>({e:a[0],ar:a[1],en:a[2],s:a[3]}));

/* ---------- shell ---------- */
let ov=null, stage=null, cur=null, lvl=1, cleanup=[], won=false;
function open(i,level){
  const p=PH.P.find(x=>x.i===i), g=G[i]; if(!p||!g) return;
  close(true); loadSpr(); lvl=level||1; won=false; cur={p,g};
  ov=$("div","phg"); ov.innerHTML=`<div class="phg-top"><button class="phg-x" aria-label="إغلاق">✕</button><b>🎮 ${p.n}</b><span class="phg-lv">مستوى ${lvl}</span></div><div class="phg-hint">${g.h}</div><div class="phg-stage"></div>`;
  document.body.appendChild(ov); document.body.style.overflow="hidden";
  stage=ov.querySelector(".phg-stage"); ov.querySelector(".phg-x").onclick=()=>close();
  try{ history.replaceState(null,"","#g"+i); }catch(e){}
  requestAnimationFrame(()=>{ try{ g.run(stage,lvl,g.o||{}); }catch(e){ console.error(e); } });
}
function close(silent){
  cleanup.forEach(f=>{try{f();}catch(e){}}); cleanup=[];
  stopVoice();
  if(ov){ ov.remove(); ov=null; document.body.style.overflow="";
    if(!silent && /^#g\d+$/.test(location.hash)) try{ history.replaceState(null,"",location.pathname+location.search); }catch(e){} }
}
document.addEventListener("keydown",e=>{ if(e.key==="Escape"&&ov) close(); });
function hint(t){ if(ov) ov.querySelector(".phg-hint").innerHTML=t; }
function confetti(){ const em=["🎉","⭐","🎈","✨","💛","💙","🧸","🌈"];
  for(let k=0;k<36;k++){ const s=$("span","phg-conf",em[k%em.length]); s.style.left=Math.random()*100+"vw"; s.style.animationDuration=(1.6+Math.random()*1.6)+"s"; s.style.animationDelay=(Math.random()*.6)+"s"; document.body.appendChild(s); setTimeout(()=>s.remove(),3800); } }
function win(){
  if(won||!ov) return; won=true; S.win(); say("برافو!","Bravo!"); confetti();
  const p=cur.p, host=ov;
  setTimeout(()=>{ if(ov!==host) return;
    const w=$("div","phg-win",`<div class="phg-card"><div class="phg-big">برافو! 🎉</div>
      <img src="${PH.img(p.i)}" alt="${p.n}"><p>دي اللعبة الحقيقية: <b>${p.n}</b></p>
      <a class="phg-btn wa" target="_blank" rel="noopener" href="${PH.waProduct(p)}">عجبتك؟ اطلبها 🟢 واتساب</a>
      <a class="phg-btn call" href="${PH.TEL}">📞 اتصل ${PH.PHONE}</a>
      <div class="phg-row"><button class="phg-btn sm nx">المستوى الجاي ▶</button><button class="phg-btn sm re">🔁 تاني</button></div></div>`);
    host.appendChild(w); w.querySelector(".nx").onclick=()=>open(p.i,lvl+1); w.querySelector(".re").onclick=()=>open(p.i,lvl);
  },900);
}
function shake(el){ el.classList.remove("shake"); void el.offsetWidth; el.classList.add("shake"); }
function drag(el,onDrop,onStart){
  el.style.touchAction="none";
  el.addEventListener("pointerdown",e=>{
    if(el.dataset.done) return; e.preventDefault(); try{el.setPointerCapture(e.pointerId);}catch(_){}
    const sx=e.clientX, sy=e.clientY; el.classList.add("drag"); el.style.transition=""; S.pop(); onStart&&onStart();
    const mv=ev=>{ el.style.transform=`translate(${ev.clientX-sx}px,${ev.clientY-sy}px) scale(1.08)`; };
    const up=()=>{ el.removeEventListener("pointermove",mv); el.removeEventListener("pointerup",up); el.removeEventListener("pointercancel",up); el.classList.remove("drag");
      const r=el.getBoundingClientRect(); const ok=onDrop(r.left+r.width/2,r.top+r.height/2);
      if(!ok){ el.style.transition="transform .3s"; el.style.transform=""; } };
    el.addEventListener("pointermove",mv); el.addEventListener("pointerup",up); el.addEventListener("pointercancel",up);
  });
}
const hitAt=(list,x,y)=>list.find(t=>{const r=t.getBoundingClientRect(); return x>r.left-12&&x<r.right+12&&y>r.top-12&&y<r.bottom+12;});
const fit=(st,max,reserve)=>Math.max(220,Math.min(max,st.clientWidth-16,st.clientHeight-(reserve||0)));

/* ---------- 1. drag into the right hole (shape boxes, wooden boards) ---------- */
function sortGame(st,l,o){
  const pool=o.pool, n=Math.min(pool.length,(o.base||2)+l); const items=o.order?pool.slice(((l-1)*2)%Math.max(1,pool.length-n+1)).slice(0,n):pick(pool,n);
  st.innerHTML='<div class="phg-holes"></div><div class="phg-pieces"></div>'; const H=st.children[0], PC=st.children[1]; let left=n;
  const inner=(it,hole)=>it.k?svg(it.k, hole?(o.colorHoles?it.c:"#5a3a1a"):it.c, "") .replace("<svg",hole&&o.colorHoles?'<svg style="opacity:.45"':"<svg")
    : it.e?`<span class="em${hole?" ghost":""}">${it.e}</span>`:`<span class="tx${hole?" ghost":""}" style="color:${hole?"#000":COLORS[rnd(7)].c}">${it.t}</span>`;
  const holes=items.map((it,k)=>{const h=$("div","phg-hole",inner(it,true)); h.dataset.k=k; H.appendChild(h); return h;});
  shuffle(items.map((_,k)=>k)).forEach(k=>{ const it=items[k], pc=$("div","phg-piece",inner(it,false)); PC.appendChild(pc);
    drag(pc,(x,y)=>{ const h=hitAt(holes,x,y); if(!h||h.classList.contains("ok")) return false;
      if(+h.dataset.k!==k){ S.bad(); shake(h); return false; }
      const sp=$("div","phg-piece"); sp.style.visibility="hidden"; pc.replaceWith(sp);
      h.innerHTML=""; pc.style.transition=""; pc.style.transform=""; pc.dataset.done=1; h.appendChild(pc); h.classList.add("ok"); S.ok(); say(it.ar,it.en);
      if(--left===0) setTimeout(win,1100); return true; }); });
}

/* ---------- 2. whack the ball ---------- */
function whack(st,l){
  const need=5+l*2, life=Math.max(520,1300-l*110); let hits=0, timer=0, alive=true;
  st.innerHTML=`<div class="phg-score">⭐ <b>0</b> / ${need}</div><div class="phg-whack"></div>`;
  const W=st.querySelector(".phg-whack"), sc=st.querySelector(".phg-score b");
  const holes=[...Array(9)].map(()=>{const h=$("div","wh",'<div class="ball"></div>'); W.appendChild(h); return h;});
  holes.forEach(h=>h.firstChild.addEventListener("pointerdown",e=>{ e.preventDefault(); if(!h.classList.contains("up")) return;
    h.classList.remove("up"); h.classList.add("hit"); tone(300,.12,"square",.12); S.pop(); sc.textContent=++hits; setTimeout(()=>h.classList.remove("hit"),220);
    if(hits>=need){ alive=false; win(); } }));
  function next(){ if(!alive) return; const free=holes.filter(h=>!h.classList.contains("up")); const h=free[rnd(free.length)];
    h.firstChild.style.background=COLORS[rnd(7)].c; h.classList.add("up"); setTimeout(()=>h.classList.remove("up"),life);
    timer=setTimeout(next,life*.75+Math.random()*350); }
  timer=setTimeout(next,500); cleanup.push(()=>{alive=false; clearTimeout(timer);});
}

/* ---------- 3. bead necklace: copy the pattern ---------- */
function beads(st,l){
  const n=3+l, cols=pick(COLORS.slice(0,7),Math.min(3+(l>>1),6)), pat=[...Array(n)].map(()=>cols[rnd(cols.length)]); let pos=0;
  const sq=k=>k%3===2?" sq":"";
  st.innerHTML=`<div class="phg-lbl">اعمل عقد زي ده بالظبط 👇</div><div class="phg-string tgt"></div><div class="phg-lbl">عقدك 🧵</div><div class="phg-string mine"></div><div class="phg-pal"></div>`;
  const T=st.querySelector(".tgt"), M=st.querySelector(".mine"), PL=st.querySelector(".phg-pal");
  pat.forEach((c,k)=>T.appendChild($("div","bead"+sq(k))).style.background=c.c);
  const slots=pat.map((_,k)=>{const b=$("div","bead empty"+sq(k)); M.appendChild(b); return b;});
  cols.forEach(c=>{ const b=$("div","bead"); b.style.background=c.c; PL.appendChild(b);
    b.addEventListener("pointerdown",e=>{ e.preventDefault(); if(pos>=n) return;
      if(c!==pat[pos]){ S.bad(); shake(b); hint(`لأ.. دوّر على اللون اللي عليه الدور 👀`); return; }
      slots[pos].classList.remove("empty"); slots[pos].style.background=c.c; pos++; S.ok(); say(c.ar,c.en); hint("شاطر! كمّل 💪");
      if(pos===n) win(); }); });
}

/* ---------- 4. peg board / snowflake: copy the picture ---------- */
const PICS=[["قلب",[".r.r.","rrrrr","rrrrr",".rrr.","..r.."]],["شجرة",["..g..",".ggg.","ggggg","..n..","..n.."]],["بيت",["..r..",".rrr.","rrrrr",".yby.",".yby."]],
  ["مركب",["..r..","..rr.","..r..","bbbbb",".bbb."]],["وردة",["..k..",".kyk.","..k..","..g..",".ggg."]],["شمس",["y.y.y",".yyy.","yyyyy",".yyy.","y.y.y"]],
  ["عربية",[".....",".bb..","bbbbb","bbbbb","n...n"]],["سمكة",[".....",".oo.o","oooo.",".oo.o","....."]]];
const FLAKES=[["ندفة",["b.b.b",".bpb.","bpppb",".bpb.","b.b.b"]],["وردة",["..r..",".ryr.","ryyyr",".ryr.","..r.."]],["نجمة",["..y..","..y..","yyyyy",".y.y.","y...y"]],
  ["فراشة",["p...p","pp.pp","ppbpp","pp.pp","p...p"]],["قلب",[".k.k.","kkkkk","kkkkk",".kkk.","..k.."]],["طيارة",["..b..","bbbbb","..b..",".bbb.","....."]]];
function pegs(st,l,o){
  const list=o.star?FLAKES:PICS, [name,m]=list[(l-1)%list.length], cells=[];
  const used=[...new Set(m.join("").replace(/\./g,""))]; const pal=used.map(x=>CM[x]); let sel=pal[0], left=0;
  st.innerHTML=`<div class="phg-lbl">ارسم <b>${name}</b> زي الصورة الصغيرة 👇</div><div class="phg-pegs"><div class="pegb mini"></div><div class="pegb big"></div></div><div class="phg-pal"></div>`;
  const MI=st.querySelector(".mini"), BG=st.querySelector(".big"), PL=st.querySelector(".phg-pal");
  [MI,BG].forEach(b=>b.style.gridTemplateColumns=`repeat(${m[0].length},auto)`);
  const face=(c)=>o.star?svg("star",c):"";
  m.forEach((row,y)=>row.split("").forEach((ch,x)=>{ const mp=$("div","peg"+(ch!=="."?" on":"")+(o.star?" star":""), ch!=="."?face(CM[ch].c):"");
    if(ch!=="."&&!o.star) mp.style.background=CM[ch].c; if(o.star&&ch===".") mp.style.opacity=".35"; MI.appendChild(mp);
    const c=$("div","peg"+(o.star?" star":"")); BG.appendChild(c); if(ch!==".") left++;
    c.addEventListener("pointerdown",e=>{ e.preventDefault(); if(c.dataset.done) return;
      if(ch==="."||CM[ch]!==sel){ S.bad(); shake(c); hint(ch==="."?"المكان ده فاضي في الصورة 👀":"اختار اللون الصح من تحت 🎨"); return; }
      c.dataset.done=1; c.classList.add("on"); if(o.star) c.innerHTML=face(sel.c); else c.style.background=sel.c; S.pop();
      if(--left===0){ say(name,""); win(); } }); }));
  pal.forEach((c,k)=>{ const b=$("div","bead"+(k?"":" sel")); b.style.background=c.c; PL.appendChild(b);
    b.addEventListener("pointerdown",e=>{ e.preventDefault(); sel=c; PL.querySelectorAll(".bead").forEach(x=>x.classList.remove("sel")); b.classList.add("sel"); S.pop(); say(c.ar,c.en); }); });
}

/* ---------- 5. tower of blocks: copy the tower ---------- */
function tower(st,l,o){
  const n=2+l, cols=pick(COLORS.slice(0,7),Math.min(3+(l>>1),6)), t=[...Array(n)].map(()=>cols[rnd(cols.length)]); let pos=0;
  const cls="blk "+(o.big?"big":"stud");
  st.innerHTML=`<div class="phg-lbl">ابني برج زي ده من تحت لفوق 🧱</div><div class="phg-tower"><div class="tw tgt"></div><div class="tw zone"></div></div><div class="phg-blocks"></div>`;
  const T=st.querySelector(".tgt"), Z=st.querySelector(".zone"), BL=st.querySelector(".phg-blocks");
  const mk=c=>{const b=$("div",cls); b.style.background=c.c; b.style.color=c.c; return b;};
  t.forEach(c=>T.appendChild(mk(c)));
  cols.forEach(c=>{ const b=mk(c); BL.appendChild(b);
    drag(b,(x,y)=>{ if(!hitAt([Z],x,y)) return false;
      if(c!==t[pos]){ S.bad(); shake(Z); hint("بص على البرج كويس.. اللون ده مش دوره 👀"); return false; }
      Z.appendChild(mk(c)); pos++; S.ok(); say(c.ar,c.en); hint("جميل! كمّل البرج 💪"); if(pos===n) win(); return false; }); });
}

/* ---------- 6. nuts and bolts ---------- */
function nuts(st,l){
  const n=Math.min(2+l,5), items=pick(SHAPES.filter(s=>s.k!=="rect"&&s.k!=="oval"),n); let left=n;
  st.innerHTML=`<div class="phg-bolts"></div><div class="phg-pieces"></div>`;
  const B=st.children[0], PC=st.children[1], hole='<circle cx="50" cy="50" r="15" fill="#fff"/>';
  const bolts=items.map((it,k)=>{ const b=$("div","bolt",`<div class="head">${svg(it.k,it.c)}</div><div class="rod"></div><div class="slot"></div>`); b.dataset.k=k; B.appendChild(b); return b;});
  shuffle(items.map((_,k)=>k)).forEach(k=>{ const it=items[k], nu=$("div","nut",svg(it.k,it.c,hole)); PC.appendChild(nu);
    drag(nu,(x,y)=>{ const b=hitAt(bolts,x,y); if(!b||b.dataset.on) return false;
      if(+b.dataset.k!==k){ S.bad(); shake(b); return false; }
      const sp=$("div","nut"); sp.style.visibility="hidden"; nu.replaceWith(sp);
      b.dataset.on=1; nu.dataset.done=1; nu.style.transform=""; nu.style.transition=""; b.querySelector(".slot").appendChild(nu); S.ok(); say(it.ar,it.en);
      hint("لفّ الصامولة: اضغط عليها 3 مرات 🔩"); let turns=0;
      nu.addEventListener("pointerdown",e=>{ e.preventDefault(); if(turns>=3) return; turns++; tone(400+turns*120,.1,"triangle",.15);
        nu.firstChild.style.transform=`rotate(${turns*120}deg)`; nu.style.marginTop=(turns*12)+"px";
        if(turns===3&&--left===0) win(); });
      return true; }); });
}

/* ---------- 7. lion bead maze: slide beads along the wires ---------- */
function beadMaze(st,l){
  const P=["M30 250 C 90 60, 160 300, 210 130 S 300 50, 330 70","M30 200 C 100 110, 130 270, 220 200 S 300 120, 330 170","M30 140 Q 110 20, 170 140 T 330 230","M30 90 Q 90 170, 150 90 T 270 90 T 330 120"];
  const n=Math.min(1+l,4); let left=n;
  st.innerHTML=`<svg viewBox="0 0 360 300" style="width:min(94vw,560px);max-height:62vh;touch-action:none;background:#fff8e6;border-radius:22px;box-shadow:0 6px 0 #ffc928"></svg>`;
  const sv=st.firstChild, NS="http://www.w3.org/2000/svg";
  const el=(t,a)=>{const e=document.createElementNS(NS,t); for(const k in a) e.setAttribute(k,a[k]); sv.appendChild(e); return e;};
  const lion=el("text",{x:180,y:292,"font-size":40,"text-anchor":"middle"}); lion.textContent="🦁";
  P.slice(0,n).forEach((d,w)=>{ const col=COLORS[w].c;
    el("path",{d,fill:"none",stroke:"#ffd27a",["stroke-width"]:12,"stroke-linecap":"round"}); const pth=el("path",{d,fill:"none",stroke:"#d49a2a","stroke-width":5});
    const L=pth.getTotalLength(), N=160, pts=[...Array(N+1)].map((_,k)=>pth.getPointAtLength(L*k/N));
    const end=el("text",{x:pts[N].x,y:pts[N].y+8,"font-size":24,"text-anchor":"middle"}); end.textContent="⭐";
    const bead=el("circle",{cx:pts[0].x,cy:pts[0].y,r:15,fill:col,stroke:"#0003","stroke-width":3}); bead.style.cursor="grab";
    let idx=0, done=false;
    bead.addEventListener("pointerdown",e=>{ if(done) return; e.preventDefault(); try{bead.setPointerCapture(e.pointerId);}catch(_){} S.pop();
      const mv=ev=>{ const m=sv.getScreenCTM().inverse(), p=new DOMPoint(ev.clientX,ev.clientY).matrixTransform(m);
        let best=idx, bd=1e9; for(let k=Math.max(0,idx-12);k<=Math.min(N,idx+12);k++){ const dx=pts[k].x-p.x, dy=pts[k].y-p.y, dd=dx*dx+dy*dy; if(dd<bd){bd=dd;best=k;} }
        if(best!==idx){ if(best>idx&&best%10===0) tone(300+best*3,.04,"triangle",.08); idx=best; bead.setAttribute("cx",pts[idx].x); bead.setAttribute("cy",pts[idx].y); }
        if(idx>=N-2&&!done){ done=true; S.ok(); say(COLORS[w].ar,COLORS[w].en); end.textContent="🌟"; if(--left===0) win(); } };
      const up=()=>{ bead.removeEventListener("pointermove",mv); bead.removeEventListener("pointerup",up); bead.removeEventListener("pointercancel",up); };
      bead.addEventListener("pointermove",mv); bead.addEventListener("pointerup",up); bead.addEventListener("pointercancel",up); }); });
}

/* ---------- 8. talking cards ---------- */
function cards(st,l){
  const sets=[["الحيوانات",ANIMALS.slice(0,8)],["المواصلات",VEHICLES],["الفواكه والخضار",FRUITS.slice(0,8)],["الألوان",COLORS.map(c=>({e:"🎨",ar:c.ar,en:c.en,c:c.c}))],["أجزاء الجسم",BODY.slice(0,8)]];
  const [nm,list]=sets[(l-1)%sets.length]; let left=list.length;
  st.innerHTML=`<div class="phg-lbl">كروت <b>${nm}</b> — دوس على كل كارت واسمعه 🔊</div><div class="phg-cards"></div>`; const C=st.lastChild;
  list.forEach(it=>{ const c=$("div","tcard",`<span class="em">${it.c?`<span style="display:inline-block;width:56px;height:56px;border-radius:50%;background:${it.c}"></span>`:it.e}</span><b>${it.ar}</b><i>${it.en}</i>`); C.appendChild(c);
    c.addEventListener("click",()=>{ c.classList.add("flip"); setTimeout(()=>c.classList.remove("flip"),400); S.pop(); say(it.ar,it.en);
      if(!c.classList.contains("done")){ c.classList.add("done"); if(--left===0) setTimeout(win,1800); } }); });
}

/* ---------- canvas helpers ---------- */
function canvasBox(st,size,h){ const box=$("div","phg-cv"); box.style.width=size+"px"; box.style.height=(h||size)+"px"; st.appendChild(box);
  const mk=()=>{const c=$("canvas"); c.width=size; c.height=h||size; box.appendChild(c); return c;}; return {box,mk}; }
function strokes(cv,onDraw,onUp){ let down=false, last=null;
  const pos=e=>{const r=cv.getBoundingClientRect(); return {x:(e.clientX-r.left)*cv.width/r.width, y:(e.clientY-r.top)*cv.height/r.height};};
  cv.addEventListener("pointerdown",e=>{ e.preventDefault(); down=true; try{cv.setPointerCapture(e.pointerId);}catch(_){} last=pos(e); onDraw(last,last); });
  cv.addEventListener("pointermove",e=>{ if(!down) return; const p=pos(e); onDraw(last,p); last=p; });
  const up=()=>{ if(down){ down=false; onUp&&onUp(); } }; cv.addEventListener("pointerup",up); cv.addEventListener("pointercancel",up); }

/* ---------- 9. magic water book ---------- */
function water(st,l){
  const scenes=[["🐠","🐙","🐳","🦀"],["🌞","🌈","🌷","🦋"],["🚗","🚌","🚦","🌳"],["🍎","🍌","🍇","🍓"],["🐶","🐱","🐰","🐥"]], sc=scenes[(l-1)%scenes.length];
  st.innerHTML=`<div class="phg-lbl">لوّن بالميه 💧 والصورة تظهر.. وبعدين تختفي تاني!</div>`;
  const size=fit(st,460,60), {mk}=canvasBox(st,size), vis=mk();
  const col=document.createElement("canvas"), gray=document.createElement("canvas"), mask=document.createElement("canvas"), tmp=document.createElement("canvas");
  [col,gray,mask,tmp].forEach(c=>{c.width=size;c.height=size;});
  const cx=col.getContext("2d"); cx.fillStyle="#bfe6ff"; cx.fillRect(0,0,size,size/2); cx.fillStyle="#fff1b8"; cx.fillRect(0,size/2,size,size/2);
  cx.textAlign="center"; cx.textBaseline="middle"; cx.font=`${size*.3}px serif`;
  sc.forEach((e,k)=>cx.fillText(e,size*(k%2?.72:.28),size*(k<2?.27:.73)));
  const gd=cx.getImageData(0,0,size,size), d=gd.data; for(let k=0;k<d.length;k+=4){ const v=.3*d[k]+.59*d[k+1]+.11*d[k+2], w=255-(255-v)*.28; d[k]=d[k+1]=d[k+2]=w; }
  gray.getContext("2d").putImageData(gd,0,0);
  const mx=mask.getContext("2d"), tx=tmp.getContext("2d"), vx=vis.getContext("2d"); let alive=true, wonHere=false, t0=0;
  strokes(vis,(a,b)=>{ mx.lineCap="round"; mx.strokeStyle="#000"; mx.lineWidth=size*.12; mx.beginPath(); mx.moveTo(a.x,a.y); mx.lineTo(b.x,b.y); mx.stroke(); if(Math.random()<.15) tone(900+Math.random()*400,.05,"sine",.04); });
  function frame(t){ if(!alive) return;
    mx.globalCompositeOperation="destination-out"; mx.fillStyle="rgba(0,0,0,.006)"; mx.fillRect(0,0,size,size); mx.globalCompositeOperation="source-over";
    vx.drawImage(gray,0,0); tx.clearRect(0,0,size,size); tx.drawImage(col,0,0); tx.globalCompositeOperation="destination-in"; tx.drawImage(mask,0,0); tx.globalCompositeOperation="source-over"; vx.drawImage(tmp,0,0);
    if(!wonHere&&t-t0>600){ t0=t; const md=mx.getImageData(0,0,size,size).data; let on=0,all=0; for(let k=3;k<md.length;k+=4*37){ all++; if(md[k]>90) on++; }
      if(on/all>.6){ wonHere=true; win(); } }
    requestAnimationFrame(frame); }
  requestAnimationFrame(frame); cleanup.push(()=>alive=false);
}

/* ---------- 10. LCD drawing board ---------- */
function lcd(st,l){
  const prompts=[["☀️","شمس"],["🏠","بيت"],["🌸","وردة"],["🐟","سمكة"],["🌳","شجرة"],["🚗","عربية"],["😀","وش بيضحك"],["⭐","نجمة"]], [e,nm]=prompts[(l-1)%prompts.length];
  st.innerHTML=`<div class="phg-lbl">ارسم ${e} <b>${nm}</b> على اللوحة</div>`;
  const size=fit(st,480,140), {box,mk}=canvasBox(st,size,Math.round(size*.75)), cv=mk(), x=cv.getContext("2d");
  box.style.background="#18241d"; box.style.border="10px solid #8b5cf6"; box.style.borderRadius="26px";
  let hue=0, ink=0;
  strokes(cv,(a,b)=>{ hue=(hue+3)%360; x.strokeStyle=`hsl(${hue},95%,62%)`; x.lineWidth=6; x.lineCap="round"; x.beginPath(); x.moveTo(a.x,a.y); x.lineTo(b.x,b.y); x.stroke(); ink+=Math.hypot(b.x-a.x,b.y-a.y); });
  const row=$("div","phg-row",`<button class="phg-btn sm" style="background:#ef3b3b;box-shadow:0 4px 0 #b52626">🗑️ امسح</button><button class="phg-btn sm" style="background:#2fb35a;box-shadow:0 4px 0 #1f7f3f">✔ خلّصت</button>`); st.appendChild(row);
  row.children[0].onclick=()=>{ x.clearRect(0,0,cv.width,cv.height); ink=0; tone(200,.3,"sawtooth",.06); };
  row.children[1].onclick=()=>{ if(ink<150){ hint("ارسم شوية كمان 🖍️"); S.bad(); return; } win(); };
  say("ارسم "+nm,"");
}

/* ---------- 11. trace letters / numbers ---------- */
function trace(st,l,o){
  const list=o.set, it=list[(l-1)%list.length];
  st.innerHTML=`<div class="phg-lbl">مشّي صباعك على ${o.word}: <b>${it.t}</b></div>`;
  const size=fit(st,420,130), {mk}=canvasBox(st,size), base=mk(), ink=mk(), bx=base.getContext("2d"), ix=ink.getContext("2d");
  const font=`800 ${Math.round(size*.72)}px "Baloo Bhaijaan 2", Arial, sans-serif`;
  const tg=document.createElement("canvas"); tg.width=tg.height=size; const tx=tg.getContext("2d");
  const glyph=(c)=>{ c.textAlign="center"; c.textBaseline="middle"; c.font=font; c.fillText(it.t,size/2,size*.55); };
  tx.fillStyle="#000"; glyph(tx);
  const zone=document.createElement("canvas"); zone.width=zone.height=size; const zx=zone.getContext("2d"); zx.fillStyle="#000"; zx.strokeStyle="#000"; zx.lineWidth=size*.1; zx.lineJoin="round";
  glyph(zx); zx.textAlign="center"; zx.textBaseline="middle"; zx.font=font; zx.strokeText(it.t,size/2,size*.55);
  bx.fillStyle="#e6ecf5"; glyph(bx); bx.setLineDash([8,8]); bx.lineWidth=3; bx.strokeStyle="#9aa8bd"; bx.textAlign="center"; bx.textBaseline="middle"; bx.font=font; bx.strokeText(it.t,size/2,size*.55);
  const td=tx.getImageData(0,0,size,size).data, zd=zx.getImageData(0,0,size,size).data;
  const color=COLORS[rnd(7)].c;
  strokes(ink,(a,b)=>{ ix.strokeStyle=color; ix.lineWidth=size*.085; ix.lineCap="round"; ix.lineJoin="round"; ix.beginPath(); ix.moveTo(a.x,a.y); ix.lineTo(b.x,b.y); ix.stroke(); },
    ()=>{ const ud=ix.getImageData(0,0,size,size).data; let tAll=0,tCov=0,uAll=0,uOut=0;
      for(let k=3;k<ud.length;k+=4*5){ const t=td[k]>100, u=ud[k]>100; if(t){tAll++; if(u) tCov++;} if(u){uAll++; if(zd[k]<50) uOut++;} }
      const cov=tCov/Math.max(1,tAll), out=uOut/Math.max(1,uAll);
      if(out>.35){ hint("خلّيك جوه الحرف 😉 امسح وجرّب تاني"); S.bad(); }
      else if(cov>.62){ say(it.ar||"",it.en||""); win(); }
      else if(cov>.2) hint("كمّل.. فاضل شوية 💪"); });
  const row=$("div","phg-row",`<button class="phg-btn sm">🧽 امسح</button><button class="phg-btn sm" style="background:#8b5cf6;box-shadow:0 4px 0 #5b34c4">🔊 اسمع</button>`); st.appendChild(row);
  row.children[0].onclick=()=>{ ix.clearRect(0,0,size,size); hint(cur.g.h); };
  row.children[1].onclick=()=>say(it.ar||"",it.en||"");
  setTimeout(()=>say(it.ar||"",it.en||""),300);
}

/* ---------- 12. connect the pairs ---------- */
function connect(st,l){
  const PAIRS=[["🐒","🍌","القرد بياكل موز"],["🐰","🥕","الأرنب بياكل جزر"],["🐶","🦴","الكلب بيحب العضمة"],["🐱","🐟","القطة بتاكل سمك"],["🐝","🌸","النحلة على الوردة"],["🐄","🥛","البقرة بتدينا لبن"],["🐔","🥚","الفرخة بتبيض"],["🐭","🧀","الفار بيحب الجبنة"],["🐼","🎋","الباندا بياكل بامبو"],["🐦","🪺","العصفورة في العش"]];
  const n=Math.min(2+l,6), items=pick(PAIRS,n); let left=n;
  st.innerHTML=`<div class="phg-lbl">وصّل كل حيوان باللي بيحبه ✏️</div><div class="phg-conn"><div class="cc a"></div><div class="cc b"></div><svg></svg></div>`;
  const W=st.querySelector(".phg-conn"), A=W.querySelector(".a"), B=W.querySelector(".b"), sv=W.querySelector("svg"), NS="http://www.w3.org/2000/svg";
  const right=shuffle(items.map((_,k)=>k)).map(k=>{const c=$("div","ci",`<span class="em">${items[k][1]}</span>`); c.dataset.k=k; B.appendChild(c); return c;});
  const ctr=el=>{const r=el.getBoundingClientRect(), w=W.getBoundingClientRect(); return {x:r.left+r.width/2-w.left, y:r.top+r.height/2-w.top};};
  items.forEach((it,k)=>{ const c=$("div","ci",`<span class="em">${it[0]}</span>`); A.appendChild(c);
    c.addEventListener("pointerdown",e=>{ if(c.classList.contains("ok")) return; e.preventDefault(); try{c.setPointerCapture(e.pointerId);}catch(_){} S.pop();
      const p0=ctr(c), ln=document.createElementNS(NS,"line"); Object.entries({x1:p0.x,y1:p0.y,x2:p0.x,y2:p0.y,stroke:"#8b5cf6","stroke-width":7,"stroke-linecap":"round"}).forEach(([a,v])=>ln.setAttribute(a,v)); sv.appendChild(ln);
      const mv=ev=>{const w=W.getBoundingClientRect(); ln.setAttribute("x2",ev.clientX-w.left); ln.setAttribute("y2",ev.clientY-w.top);};
      const up=ev=>{ c.removeEventListener("pointermove",mv); c.removeEventListener("pointerup",up); c.removeEventListener("pointercancel",up);
        const t=hitAt(right,ev.clientX,ev.clientY);
        if(t&&+t.dataset.k===k&&!t.classList.contains("ok")){ const p1=ctr(t); ln.setAttribute("x2",p1.x); ln.setAttribute("y2",p1.y); ln.setAttribute("stroke","#2fb35a");
          c.classList.add("ok"); t.classList.add("ok"); S.ok(); say(it[2],""); if(--left===0) setTimeout(win,1200); }
        else { ln.remove(); if(t){ S.bad(); shake(t);} } };
      c.addEventListener("pointermove",mv); c.addEventListener("pointerup",up); c.addEventListener("pointercancel",up); }); });
}

/* ---------- 13. mazes ---------- */
function maze(st,l){
  const N=Math.min(4+l*2,16), size=fit(st,460,60), cs=size/N;
  st.innerHTML=`<div class="phg-lbl">ودّي الفار 🐭 للجبنة 🧀 — اسحب بصباعك</div>`;
  const {mk}=canvasBox(st,size), cv=mk(), x=cv.getContext("2d");
  const W=[...Array(N*N)].map(()=>[1,1,1,1]); // top right bottom left
  const seen=new Set([0]), stack=[0];
  while(stack.length){ const c=stack[stack.length-1], cx=c%N, cy=c/N|0;
    const nb=[[0,-1,0,2],[1,0,1,3],[0,1,2,0],[-1,0,3,1]].filter(([dx,dy])=>{const nx=cx+dx, ny=cy+dy; return nx>=0&&ny>=0&&nx<N&&ny<N&&!seen.has(ny*N+nx);});
    if(!nb.length){ stack.pop(); continue; } const [dx,dy,w1,w2]=nb[rnd(nb.length)], n2=(cy+dy)*N+cx+dx; W[c][w1]=0; W[n2][w2]=0; seen.add(n2); stack.push(n2); }
  let p={x:0,y:0}; const trail=[{...p}], goal={x:N-1,y:N-1}; let done=false;
  function draw(){ x.fillStyle="#fff"; x.fillRect(0,0,size,size); x.strokeStyle="#ffd27a"; x.lineWidth=cs*.35; x.lineCap="round"; x.lineJoin="round"; x.beginPath();
    trail.forEach((t,k)=>{const X=(t.x+.5)*cs, Y=(t.y+.5)*cs; k?x.lineTo(X,Y):x.moveTo(X,Y);}); x.stroke();
    x.strokeStyle="#8b5cf6"; x.lineWidth=Math.max(3,cs*.12); x.lineCap="round"; x.beginPath();
    W.forEach((w,c)=>{ const X=(c%N)*cs, Y=(c/N|0)*cs; if(w[0]){x.moveTo(X,Y);x.lineTo(X+cs,Y);} if(w[1]){x.moveTo(X+cs,Y);x.lineTo(X+cs,Y+cs);} if(w[2]){x.moveTo(X,Y+cs);x.lineTo(X+cs,Y+cs);} if(w[3]){x.moveTo(X,Y);x.lineTo(X,Y+cs);} }); x.stroke();
    x.textAlign="center"; x.textBaseline="middle"; x.font=`${cs*.75}px serif`; x.fillText("🧀",(goal.x+.5)*cs,(goal.y+.55)*cs); x.fillText("🐭",(p.x+.5)*cs,(p.y+.55)*cs); }
  function step(dx,dy){ const w=W[p.y*N+p.x], i=dy<0?0:dx>0?1:dy>0?2:3; if(w[i]) return false; p={x:p.x+dx,y:p.y+dy}; trail.push({...p}); tone(500+trail.length*4,.04,"triangle",.06); return true; }
  function toward(tx,ty){ for(let g=0;g<N*2&&!done&&(p.x!==tx||p.y!==ty);g++){ const dx=Math.sign(tx-p.x), dy=Math.sign(ty-p.y);
      const first=Math.abs(tx-p.x)>=Math.abs(ty-p.y)?[[dx,0],[0,dy]]:[[0,dy],[dx,0]]; if(!first.some(([a,b])=>(a||b)&&step(a,b))) break; }
    draw(); if(!done&&p.x===goal.x&&p.y===goal.y){ done=true; say("برافو، الفار لقى الجبنة",""); win(); } }
  let down=false; const cell=e=>{const r=cv.getBoundingClientRect(); return [Math.floor((e.clientX-r.left)/r.width*N),Math.floor((e.clientY-r.top)/r.height*N)];};
  cv.addEventListener("pointerdown",e=>{e.preventDefault(); down=true; try{cv.setPointerCapture(e.pointerId);}catch(_){} toward(...cell(e));});
  cv.addEventListener("pointermove",e=>{ if(down) toward(...cell(e)); }); cv.addEventListener("pointerup",()=>down=false);
  const key=e=>{ const m={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key]; if(m&&!done){ e.preventDefault(); toward(p.x+m[0],p.y+m[1]); } };
  document.addEventListener("keydown",key); cleanup.push(()=>document.removeEventListener("keydown",key)); draw();
}

/* ---------- 14. cloth books ---------- */
const BW=[["دواير","Circles",'<circle cx="50" cy="50" r="44" fill="none" stroke="#000" stroke-width="8"/><circle cx="50" cy="50" r="26" fill="none" stroke="#000" stroke-width="8"/><circle cx="50" cy="50" r="9"/>'],
  ["مربعات","Squares",'<g>'+[0,1,2,3].map(r=>[0,1,2,3].map(c=>(r+c)%2?`<rect x="${10+c*20}" y="${10+r*20}" width="20" height="20"/>`:"").join("")).join("")+'</g><rect x="10" y="10" width="80" height="80" fill="none" stroke="#000" stroke-width="3"/>'],
  ["وش بيضحك","Smiley face",'<circle cx="50" cy="50" r="42" fill="none" stroke="#000" stroke-width="7"/><circle cx="35" cy="40" r="7"/><circle cx="65" cy="40" r="7"/><path d="M30 60 Q50 80 70 60" fill="none" stroke="#000" stroke-width="7" stroke-linecap="round"/>'],
  ["نجمة","Star",'<polygon points="50,5 61,38 96,38 68,59 79,93 50,72 21,93 32,59 4,38 39,38"/>'],
  ["خطوط","Stripes",'<g>'+[0,1,2,3,4].map(k=>`<rect x="8" y="${10+k*17}" width="84" height="9"/>`).join("")+'</g>'],
  ["قلب","Heart",'<path d="M50 90C10 60 2 35 20 20C35 8 48 18 50 28C52 18 65 8 80 20C98 35 90 60 50 90Z"/>'],
  ["شمس","Sun",'<circle cx="50" cy="50" r="20"/><g stroke="#000" stroke-width="6" stroke-linecap="round">'+[0,45,90,135,180,225,270,315].map(a=>`<line x1="${50+30*Math.cos(a*Math.PI/180)}" y1="${50+30*Math.sin(a*Math.PI/180)}" x2="${50+44*Math.cos(a*Math.PI/180)}" y2="${50+44*Math.sin(a*Math.PI/180)}"/>`).join("")+'</g>'],
  ["سمكة","Fish",'<path d="M15 50 Q45 15 75 50 Q45 85 15 50Z"/><polygon points="72,50 95,32 95,68"/><circle cx="32" cy="45" r="5" fill="#fff"/>']];
function book(st,l,o){
  const pages=[]; let all;
  if(o.bw){ all=BW.map(b=>({ar:b[0],en:b[1],svg:b[2]})); for(let k=0;k<all.length;k+=1) pages.push(all.slice(k,k+1)); }
  else { all=(l%2?ANIMALS:VEHICLES).slice(0,8); for(let k=0;k<all.length;k+=2) pages.push(all.slice(k,k+2)); }
  let pg=0, left=all.length; const seen=new Set();
  st.innerHTML=`<div class="phg-book"><div class="bpage${o.bw?" bw":""}"></div><div class="phg-row"><button class="phg-btn sm nx">◀ الصفحة الجاية</button><span class="phg-lbl pn"></span><button class="phg-btn sm pv">اللي فاتت ▶</button></div></div>`;
  const PG=st.querySelector(".bpage"), pn=st.querySelector(".pn");
  function show(){ PG.innerHTML=""; pn.textContent=`${pg+1} / ${pages.length}`;
    pages[pg].forEach(it=>{ const b=$("div","bitem",(it.svg?`<svg viewBox="0 0 100 100">${it.svg}</svg>`:`<span class="em">${it.e}</span>`)+`<b>${it.ar}</b>`); PG.appendChild(b);
      b.addEventListener("click",()=>{ b.classList.remove("hop"); void b.offsetWidth; b.classList.add("hop"); S.pop();
        say(it.s?`${it.ar}.. ${it.s}`:it.ar,it.en); if(!seen.has(it.ar)){ seen.add(it.ar); if(--left===0) setTimeout(win,2000); } }); }); }
  st.querySelector(".nx").onclick=()=>{ if(pg<pages.length-1){pg++; tone(700,.08,"triangle",.1); show();} };
  st.querySelector(".pv").onclick=()=>{ if(pg>0){pg--; tone(600,.08,"triangle",.1); show();} };
  show();
}

/* ---------- which game for which toy ---------- */
const DRAG="اسحب كل قطعة وحطها في مكانها 👆";
const G={
  2:{run:beadMaze,h:"حرّك كل خرزة على السلك لحد النجمة ⭐"},
  3:{run:cards,h:"دوس على الكارت يقولك الكلمة بالعربي والإنجليزي 🔊"},
  4:{run:sortGame,h:DRAG,o:{pool:SHAPES}},
  5:{run:beads,h:"دوس على الخرز بالترتيب عشان تعمل نفس العقد 📿"},
  6:{run:sortGame,h:"حط كل شكل في الفتحة بتاعته 🔷",o:{pool:SHAPES,base:3}},
  7:{run:whack,h:"اخبط الكورة أول ما تطلع! 🔨"},
  8:{run:sortGame,h:"ركّب كل شكل هندسي في مكانه 🔺",o:{pool:SHAPES.slice(0,6)}},
  9:{run:tower,h:"اسحب المكعبات وابني نفس البرج 🧱"},
  10:{run:nuts,h:"حط كل صامولة على المسمار اللي بنفس الشكل واللون 🔩"},
  11:{run:pegs,h:"اختار اللون وركّب القطع زي الشكل ❄️",o:{star:true}},
  12:{run:book,h:"قلّب الكتاب ودوس على كل صورة 🐮"},
  13:{run:tower,h:"اسحب المكعبات الكبيرة وابني نفس البرج 🏗️",o:{big:true}},
  14:{run:pegs,h:"اختار اللون وحط الأوتاد زي الصورة 🎨"},
  15:{run:book,h:"دوس على الرسمة تتنطط وتسمع اسمها ⚫⚪",o:{bw:true}},
  16:{run:water,h:"امسح بصباعك على الصفحة 💧"},
  17:{run:lcd,h:"ارسم بصباعك، وزرار واحد يمسح كل حاجة ✏️"},
  18:{run:sortGame,h:"ركّب كل حرف أو رقم في مكانه 🔤",o:{pool:AR.slice(0,10).concat(EN.slice(0,8),NUM.slice(0,6))}},
  19:{run:trace,h:"مشّي صباعك على الحرف الرمادي ✍️",o:{word:"الحرف",set:[AR[0],EN[0],NUM[0],AR[1],EN[1],NUM[1],AR[2],EN[2],NUM[2],AR[3],EN[3],NUM[3],AR[4],EN[4],NUM[4]]}},
  20:{run:trace,h:"اكتب الرقم بصباعك ✍️",o:{word:"الرقم",set:NUM.slice(0,9).flatMap((n,k)=>[n,NUMI[k]])}},
  21:{run:sortGame,h:"حط كل فاكهة وخضار في مكانها 🍎",o:{pool:FRUITS}},
  22:{run:sortGame,h:"حط كل جزء من الجسم في مكانه 👀",o:{pool:BODY}},
  23:{run:sortGame,h:"حط كل قطعة على نفس لونها 🌈",o:{pool:COLORS.map(c=>({k:"circle",c:c.c,ar:c.ar,en:c.en})),colorHoles:true}},
  24:{run:sortGame,h:"حط كل مهنة في مكانها 👩‍⚕️",o:{pool:JOBS}},
  25:{run:connect,h:"اسحب خط من الحيوان للأكل بتاعه ✏️"},
  26:{run:maze,h:"دوّر على الطريق الصح 🐭"},
  27:{run:trace,h:"اكتب الحرف بصباعك ✍️",o:{word:"الحرف",set:EN}},
  28:{run:trace,h:"اكتب الحرف بصباعك ✍️",o:{word:"الحرف",set:AR}}
};
window.PHG={open,close,has:i=>!!G[i]};
})();
