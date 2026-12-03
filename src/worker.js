const app = function app() {
  const PHONE = "03 000 00 00";
  const MAIL = "info@gieldelaet.be";

  const css = `
:root{--ink:#0F2A3D;--text:#3B5263;--muted:#6B7F8D;--frost:#EEF3F6;--paper:#fff;--line:#D3DDE4;--copper:#A4522A;--copper-2:#8C4220;--warm:#E07A3F;--cool:#3E8FBE;--r:6px}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}
body{margin:0;font-family:"Archivo",system-ui,sans-serif;font-stretch:100%;font-size:1.0625rem;line-height:1.7;color:var(--text);background:var(--paper)}
img,svg{display:block;max-width:100%}
a{color:var(--ink);text-underline-offset:3px}
:focus-visible{outline:3px solid var(--cool);outline-offset:3px;border-radius:2px}
h1,h2,h3{font-family:"Archivo",sans-serif;color:var(--ink);font-stretch:125%;font-weight:800;line-height:1.05;letter-spacing:-.01em;margin:0}
h1{font-size:clamp(2.6rem,6.4vw,5rem)}
h2{font-size:clamp(1.9rem,3.6vw,2.75rem)}
h3{font-size:1.375rem;line-height:1.2}
p{margin:0 0 1.15em;max-width:62ch}
.wrap{width:min(1160px,100% - 4rem);margin-inline:auto}
.skip{position:absolute;left:-999px}.skip:focus{left:1rem;top:1rem;background:#fff;padding:.5rem 1rem;z-index:10}
.demo{background:var(--ink);color:#C9D7E1;font-size:.8125rem;text-align:center;padding:.4rem 1rem}
header.site{border-bottom:1px solid var(--line);background:#fff;position:sticky;top:0;z-index:5}
.bar{display:flex;align-items:center;gap:2.5rem;min-height:88px}
.logo{display:flex;align-items:baseline;gap:.55rem;text-decoration:none;margin-right:auto;white-space:nowrap}
.logo b{display:inline-flex;align-items:baseline;font-stretch:125%;font-weight:900;font-size:1.45rem;color:var(--ink);letter-spacing:-.02em}
.logo span{font-size:.875rem;color:var(--muted)}
.logo i{display:inline-block;width:.55rem;height:.55rem;border-radius:50%;background:var(--copper);margin-left:.1rem;font-style:normal}
nav.main ul{display:flex;gap:2.25rem;list-style:none;margin:0;padding:0}
nav.main a{text-decoration:none;font-weight:500;color:var(--text);padding:.4rem 0;border-bottom:2px solid transparent}
nav.main a:hover{color:var(--ink)}
nav.main a[aria-current=page]{color:var(--ink);border-color:var(--copper)}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:.5rem;font:inherit;font-weight:600;text-decoration:none;border-radius:var(--r);padding:.85rem 1.35rem;border:2px solid transparent;cursor:pointer;line-height:1.2}
.btn-primary{background:var(--copper);color:#fff}.btn-primary:hover{background:var(--copper-2)}
.btn-ghost{border-color:var(--ink);color:var(--ink);background:transparent}.btn-ghost:hover{background:var(--frost)}
.btn-call{background:var(--ink);color:#fff;padding:.65rem 1rem;font-size:.9375rem}.btn-call:hover{background:#1c4361}
.nav-call{display:none}
.menu-toggle{display:none;background:none;border:1px solid var(--line);border-radius:var(--r);padding:.5rem .8rem;font:inherit;font-weight:600;color:var(--ink)}
@media (max-width:860px){
 .menu-toggle{display:block}.btn-call{display:none}
 nav.main{position:absolute;left:0;right:0;top:100%;background:#fff;border-bottom:1px solid var(--line);display:none}
 nav.main.open{display:block}
 nav.main ul{flex-direction:column;gap:0;padding:.5rem 1.5rem 1rem}
 nav.main a{display:block;padding:.75rem 0;border:0}
 nav.main a[aria-current=page]{color:var(--copper)}
 .nav-call{display:block;padding-top:.75rem}
 nav.main .nav-call a{display:flex;color:#fff;padding:.85rem 1rem}
}
section{padding:clamp(5.5rem,10vw,9rem) 0}
.lede{font-size:1.25rem;color:var(--text);max-width:52ch}
.hero{padding-top:clamp(4.5rem,8vw,7.5rem);background:linear-gradient(180deg,var(--frost),#fff 85%)}
.hero-grid{display:grid;grid-template-columns:1.25fr 1fr;gap:clamp(3rem,6vw,6.5rem);align-items:center}
.hero h1{margin-bottom:1.75rem}
.hero .lede{margin-bottom:2.5rem}
.actions{display:flex;flex-wrap:wrap;gap:.75rem}
@media (max-width:900px){.hero-grid{grid-template-columns:1fr}}
.dial{background:#fff;border:1px solid var(--line);border-radius:16px;padding:2.25rem;box-shadow:0 30px 60px -30px rgba(15,42,61,.35);max-width:440px;width:100%;justify-self:end}
@media (max-width:900px){.dial{justify-self:start}}
.dial-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:.5rem}
.dial-head p{margin:0;font-size:.9375rem;color:var(--muted)}
.seg{display:inline-flex;background:var(--frost);border-radius:999px;padding:4px}
.seg button{font:inherit;font-size:.875rem;font-weight:600;border:0;background:transparent;color:var(--text);padding:.4rem .9rem;border-radius:999px;cursor:pointer}
.seg button[aria-pressed=true]{background:#fff;color:var(--ink);box-shadow:0 1px 3px rgba(15,42,61,.2)}
.gauge{position:relative;margin:.5rem auto 0;width:min(320px,100%)}
.gauge-read{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding-top:1rem}
.temp{font-stretch:125%;font-weight:800;font-size:4.5rem;line-height:1;color:var(--ink);font-variant-numeric:tabular-nums}
.temp sup{font-size:.45em;vertical-align:top;position:relative;top:.35em;margin-left:.05em}
.mode{font-size:.875rem;line-height:1.3;color:var(--muted);margin-top:.4rem;max-width:9.5rem;text-align:center}
#arc{transition:stroke-dashoffset .9s cubic-bezier(.3,.7,.2,1),stroke .6s}
.dial-foot{border-top:1px solid var(--line);margin-top:1rem;padding-top:1rem;font-size:.9375rem}
.dial-foot p{margin:0}
.facts{display:grid;grid-template-columns:repeat(3,1fr);gap:0 2.5rem;border-top:1px solid var(--line);margin-top:clamp(4.5rem,8vw,7rem)}
.facts div{padding:1.75rem 0 0}
.facts dt{font-weight:700;color:var(--ink)}
.facts dd{margin:.2rem 0 0;font-size:.9375rem;color:var(--muted)}
.head-row{display:flex;justify-content:space-between;align-items:end;gap:2rem;margin-bottom:3.5rem;flex-wrap:wrap}
.head-row p{margin:0}
.svc-wrap{display:grid;grid-template-columns:5fr 7fr;gap:clamp(3rem,7vw,7rem);align-items:start}
.svc-wrap .ph{position:sticky;top:120px;aspect-ratio:4/5}
.svc-wrap .head-row{display:block;margin-bottom:2.5rem}
.svc-wrap .head-row h2{margin-bottom:1rem}
.svc-list{border-top:1px solid var(--line)}
.svc{display:grid;grid-template-columns:1fr auto;gap:.6rem 2rem;align-items:center;padding:2rem 0;border-bottom:1px solid var(--line);text-decoration:none;color:inherit}
.svc h3{font-size:1.45rem;grid-column:1}
.svc p{margin:0;grid-column:1;max-width:48ch}
.svc .go{grid-column:2;grid-row:1/3;font-weight:600;color:var(--copper);white-space:nowrap}
a.svc:hover h3{color:var(--copper)}
@media (max-width:900px){.svc-wrap{grid-template-columns:1fr}.svc-wrap .ph{position:static;aspect-ratio:16/10}}
@media (max-width:600px){.svc{grid-template-columns:1fr}.svc .go{grid-column:1;grid-row:auto}}
.ph{position:relative;border-radius:16px;overflow:hidden;background:linear-gradient(135deg,#DCE6EC,#F1F5F8);display:grid;place-items:center;text-align:center;color:var(--muted);font-size:.875rem;min-height:240px}
.ph::after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(135deg,transparent 0 22px,rgba(15,42,61,.035) 22px 23px);pointer-events:none}
.ph span{position:relative;z-index:1;display:grid;justify-items:center;gap:.6rem;padding:1.5rem}
.ph svg{width:44px;height:44px;opacity:.55}
.band{background:var(--frost)}
.steps{display:grid;grid-template-columns:repeat(4,1fr);gap:2.75rem;list-style:none;padding:0;margin:3.5rem 0 0;counter-reset:s}
.steps li{counter-increment:s;border-top:1px solid #B9C8D3;padding-top:1.5rem}
.steps li::before{content:counter(s);display:block;font-stretch:125%;font-weight:800;font-size:2.25rem;color:var(--copper);line-height:1;margin-bottom:.75rem}
.steps h3{font-size:1.2rem;margin-bottom:.5rem}
.steps p{font-size:.9375rem;margin:0}
@media (max-width:860px){.steps{grid-template-columns:1fr 1fr}}
@media (max-width:520px){.steps{grid-template-columns:1fr}}
.split{display:grid;grid-template-columns:1fr 1fr;gap:clamp(3rem,7vw,7rem);align-items:start}
@media (max-width:860px){.split{grid-template-columns:1fr}}
.checks{list-style:none;padding:0;margin:1.5rem 0 0}
.checks li{position:relative;padding:.85rem 0 .85rem 2.1rem;border-bottom:1px solid var(--line)}
.checks li::before{content:"";position:absolute;left:0;top:1.3rem;width:.9rem;height:.5rem;border-left:2.5px solid var(--copper);border-bottom:2.5px solid var(--copper);transform:rotate(-45deg)}
.cta{background:var(--ink);color:#C9D7E1}
.cta h2{color:#fff;margin-bottom:1.25rem}
.cta .wrap{display:flex;justify-content:space-between;align-items:center;gap:2rem;flex-wrap:wrap}
.cta p{margin:0}
.cta .btn-ghost{border-color:#fff;color:#fff}.cta .btn-ghost:hover{background:rgba(255,255,255,.08)}
.page-head{background:var(--frost);padding:clamp(4.5rem,9vw,7.5rem) 0 clamp(3.5rem,6vw,5rem)}
.page-head h1{font-size:clamp(2.4rem,5.4vw,4.2rem);margin-bottom:1.5rem}
.crumb{font-size:.875rem;color:var(--muted);margin-bottom:1.5rem}
.crumb a{color:var(--muted)}
.detail{display:grid;grid-template-columns:minmax(240px,1fr) 2fr;gap:clamp(2.5rem,6vw,6rem);padding:5rem 0;border-bottom:1px solid var(--line)}
.detail:first-child{padding-top:0}
.detail h2{font-size:clamp(1.7rem,3vw,2.3rem);margin-bottom:.75rem}
.detail .for{color:var(--muted);font-size:.9375rem}
.meta{display:flex;flex-wrap:wrap;gap:.5rem 2rem;margin-top:2rem;font-size:.9375rem}
.meta span b{color:var(--ink)}
@media (max-width:760px){.detail{grid-template-columns:1fr;gap:1rem}}
.team{display:grid;grid-template-columns:repeat(3,1fr);gap:3rem;margin-top:3.5rem}
.person{border-top:1px solid #B9C8D3;padding-top:1.5rem}
.mono{width:56px;height:56px;border-radius:50%;background:var(--frost);color:var(--ink);display:grid;place-items:center;font-stretch:125%;font-weight:800;margin-bottom:1rem}
.person h3{font-size:1.2rem}
.person .role{color:var(--copper);font-weight:600;font-size:.9375rem;margin:.2rem 0 .6rem}
.person p{font-size:.9375rem}
@media (max-width:860px){.team{grid-template-columns:1fr}}
.timeline{list-style:none;margin:3rem 0 0;padding:0;border-left:2px solid var(--line)}
.timeline li{padding:0 0 2rem 1.75rem;position:relative}
.timeline li::before{content:"";position:absolute;left:-7px;top:.45rem;width:12px;height:12px;border-radius:50%;background:#fff;border:2px solid var(--copper)}
.timeline b{display:block;color:var(--ink);font-stretch:125%;font-weight:800;font-size:1.15rem}
.towns{display:flex;flex-wrap:wrap;gap:.6rem;list-style:none;padding:0;margin:2rem 0 0}
.about{display:grid;grid-template-columns:5fr 7fr;gap:clamp(3rem,7vw,7rem);align-items:start}
.about .ph{aspect-ratio:4/5;position:sticky;top:120px}
@media (max-width:860px){.about{grid-template-columns:1fr}.about .ph{position:static;aspect-ratio:1/1;max-width:420px}}
.values{display:grid;grid-template-columns:5fr 7fr;gap:clamp(3rem,7vw,7rem);align-items:start}
.values .checks{margin-top:0}
@media (max-width:860px){.values{grid-template-columns:1fr}}
.area{display:grid;grid-template-columns:5fr 7fr;gap:clamp(3rem,7vw,7rem);align-items:center}
.map{position:relative;border-radius:16px;overflow:hidden;border:1px solid var(--line);background:#E8EEF2;aspect-ratio:4/3;z-index:0}
.map .leaflet-tile-pane{filter:grayscale(1) contrast(.9) brightness(1.06)}
.map .leaflet-control-attribution{font-size:.6875rem}
@media (max-width:860px){.area{grid-template-columns:1fr}}
.towns li{border:1px solid var(--line);border-radius:999px;padding:.3rem .85rem;font-size:.9375rem;background:#fff}
form{display:grid;gap:1.5rem}
.row2{display:grid;grid-template-columns:1fr 1fr;gap:1.25rem}
@media (max-width:600px){.row2{grid-template-columns:1fr}}
label{display:block;font-weight:600;color:var(--ink);margin-bottom:.35rem;font-size:.9375rem}
label small{font-weight:400;color:var(--muted)}
input,select,textarea{width:100%;font:inherit;color:var(--ink);background:#fff;border:1.5px solid #B9C8D3;border-radius:var(--r);padding:.75rem .85rem}
input:focus,select:focus,textarea:focus{outline:none;border-color:var(--cool);box-shadow:0 0 0 3px rgba(62,143,190,.25)}
textarea{min-height:150px;resize:vertical}
.aside{background:var(--frost);border-radius:16px;padding:2.5rem}
.aside h2{font-size:1.5rem;margin-bottom:1.25rem}
.aside dl{margin:0}
.aside dt{font-weight:700;color:var(--ink);margin-top:1.35rem}
.aside dd{margin:.15rem 0 0}
.notice{background:#fff;border:1.5px solid var(--cool);border-radius:var(--r);padding:1rem 1.25rem}
footer.site{border-top:1px solid var(--line);padding:5rem 0 2.5rem;font-size:.9375rem}
.foot{display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:3rem}
.foot h2{font-size:1rem;font-stretch:100%;font-weight:700;margin-bottom:.75rem}
.foot ul{list-style:none;padding:0;margin:0}.foot li{margin:.3rem 0}
.foot a{color:var(--text)}
.legal{margin-top:4rem;padding-top:1.5rem;border-top:1px solid var(--line);color:var(--muted);display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap}
@media (max-width:860px){.foot{grid-template-columns:1fr 1fr}}
.band .mono{background:#fff}
@media (max-width:900px) and (min-width:601px){
 .dial{max-width:none;justify-self:stretch;display:grid;grid-template-columns:minmax(220px,300px) 1fr;column-gap:2.5rem;align-items:center}
 .dial-head{grid-column:1/-1}
 .dial-foot{border-top:0;margin-top:0;padding-top:0;padding-left:2rem;border-left:1px solid var(--line);font-size:1rem}
}
@media (max-width:600px){
 section{padding:4.5rem 0}
 .wrap{width:min(1160px,100% - 2.5rem)}
 .hero{padding-top:3.5rem}
 .lede{font-size:1.125rem}
 .actions{flex-direction:column}
 .actions .btn{width:100%}
 .dial{padding:1.25rem}
 .dial-head{flex-direction:column;align-items:flex-start;gap:.75rem}
 .seg{width:100%}.seg button{flex:1}
 .temp{font-size:3.75rem}
 .facts{grid-template-columns:1fr;margin-top:3.5rem}
 .facts div{padding:1.25rem 0;border-bottom:1px solid var(--line)}
 .head-row{margin-bottom:2rem}
 .svc{padding:1.5rem 0}.svc h3{font-size:1.3rem}
 .steps{margin-top:2.5rem;gap:2rem}
 .detail{padding:3.5rem 0}
 .team{gap:1.5rem}
 .aside{padding:1.75rem}
 .foot{grid-template-columns:1fr 1fr;row-gap:2.25rem}
 .foot>div:first-child{grid-column:1/-1}
 .foot li{overflow-wrap:anywhere}
 .legal{flex-direction:column;gap:.25rem;margin-top:2rem}
}
@media (max-width:520px){.logo span{display:none}}
@media (max-width:350px){.foot{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
`;

  const nav = [["/", "Home"], ["/diensten", "Diensten"], ["/over-mij", "Over mij"], ["/contact", "Contact"]];

  let h = 0; for (const ch of css) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const CSS_V = h.toString(36);

  const ph = (label) => `<div class="ph" role="img" aria-label="Plaatshouder voor foto: ${label}"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6.5" width="18" height="13" rx="2"/><circle cx="12" cy="13" r="3.5"/><path d="M8.5 6.5 10 4h4l1.5 2.5"/></svg>Foto: ${label}</span></div>`;

  function layout(path, title, desc, body, head = "", scripts = "") {
    const links = nav.map(([h, l]) => `<li><a href="${h}"${h === path ? ' aria-current="page"' : ""}>${l}</a></li>`).join("");
    return `<!DOCTYPE html><html lang="nl-BE"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${desc}"><meta name="robots" content="noindex">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,400..900&display=swap" rel="stylesheet">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%230F2A3D'/%3E%3Ccircle cx='16' cy='16' r='6' fill='%23A4522A'/%3E%3C/svg%3E">
<link rel="stylesheet" href="/style.css?v=${CSS_V}">${head}</head><body>
<a class="skip" href="#inhoud">Naar de inhoud</a>
<div class="demo">Demosite: gegevens en formulier zijn nog niet echt.</div>
<header class="site"><div class="wrap bar">
<a class="logo" href="/" aria-label="Giel De Laet, naar home"><b>Giel De Laet<i></i></b><span>klimaattechniek</span></a>
<button class="menu-toggle" aria-expanded="false" aria-controls="menu">Menu</button>
<nav class="main" id="menu" aria-label="Hoofdmenu"><ul>${links}<li class="nav-call"><a class="btn btn-call" href="tel:+3230000000">Bel ${PHONE}</a></li></ul></nav>
<a class="btn btn-call" href="tel:+3230000000">Bel ${PHONE}</a>
</div></header>
<main id="inhoud">${body}</main>
<footer class="site"><div class="wrap">
<div class="foot">
<div><a class="logo" href="/"><b>Giel De Laet<i></i></b><span>klimaattechniek</span></a><p style="margin-top:1rem">Warmtepompen, airco en ventilatie voor woningen en kleine bedrijven in de Noorderkempen.</p></div>
<div><h2>Diensten</h2><ul><li><a href="/diensten#warmtepompen">Warmtepompen</a></li><li><a href="/diensten#airco">Airconditioning</a></li><li><a href="/diensten#ventilatie">Ventilatie</a></li><li><a href="/diensten#onderhoud">Onderhoud</a></li></ul></div>
<div><h2>Bedrijf</h2><ul><li><a href="/over-mij">Over mij</a></li><li><a href="/over-mij#werkgebied">Werkgebied</a></li><li><a href="/contact">Contact</a></li></ul></div>
<div><h2>Contact</h2><ul><li>Ambachtsweg 14<br>2910 Essen</li><li><a href="tel:+3230000000">${PHONE}</a></li><li>${MAIL}</li></ul></div>
</div>
<div class="legal"><span>© 2026 Giel De Laet</span><span>Ontwerp: Billie Branding</span></div>
</div></footer>
<script>
const t=document.querySelector('.menu-toggle'),m=document.getElementById('menu');
t.addEventListener('click',()=>{const o=m.classList.toggle('open');t.setAttribute('aria-expanded',o);t.textContent=o?'Sluiten':'Menu'});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&m.classList.contains('open')){m.classList.remove('open');t.setAttribute('aria-expanded',false);t.textContent='Menu';t.focus()}});
</script>
${path === "/" ? dialScript : ""}${scripts}
</body></html>`;
  }

  const dialScript = `<script>
(function(){
 const arc=document.getElementById('arc'),num=document.getElementById('tnum'),mode=document.getElementById('tmode'),note=document.getElementById('tnote'),btns=document.querySelectorAll('.seg button');
 const L=arc.getTotalLength?arc.getTotalLength():565;arc.style.strokeDasharray=L;
 const min=10,max=30;
 const modes={winter:{t:21,c:'#E07A3F',m:'Verwarmen met warmtepomp',n:'Een warmtepomp haalt warmte uit de buitenlucht, ook bij vriesweer. Wij dimensioneren hem op jouw woning, niet op een catalogus.'},
              zomer:{t:24,c:'#3E8FBE',m:'Koelen met airco',n:'Dezelfde warmtepomp kan vaak ook koelen. Zo niet, dan plaatsen we een stille split-airco in de kamers die het warmst worden.'}};
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let cur=16;
 function set(v){arc.style.strokeDashoffset=L*(1-(v-min)/(max-min))}
 function count(to){if(reduce){num.textContent=to;cur=to;return}
  const from=cur,start=performance.now();
  (function step(n){const p=Math.min(1,(n-start)/900),e=1-Math.pow(1-p,3);num.textContent=Math.round(from+(to-from)*e);if(p<1)requestAnimationFrame(step);else cur=to})(start)}
 function go(k){const d=modes[k];btns.forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));arc.style.stroke=d.c;set(d.t);count(d.t);mode.textContent=d.m;note.textContent=d.n}
 set(16);
 btns.forEach(b=>b.addEventListener('click',()=>go(b.dataset.k)));
 const month=new Date().getMonth();
 requestAnimationFrame(()=>requestAnimationFrame(()=>go(month>=4&&month<=8?'zomer':'winter')));
})();
</script>`;

  const mapScript = `<script src="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js" crossorigin></script>
<script>
(function(){
 if(!window.L)return;
 const essen=[51.4686,4.4669];
 const map=L.map('map',{scrollWheelZoom:false,zoomControl:true,attributionControl:true});
 map.fitBounds(L.latLng(essen).toBounds(52000),{padding:[16,16]});
 L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:16,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map);
 const c=L.circle(essen,{radius:25000,color:'#A4522A',weight:2,fillColor:'#A4522A',fillOpacity:.08}).addTo(map);
 L.circleMarker(essen,{radius:7,color:'#fff',weight:2,fillColor:'#A4522A',fillOpacity:1}).addTo(map).bindTooltip('Essen',{permanent:true,direction:'right',offset:[8,0]});
})();
</script>`;

  const home = layout("/", "Giel De Laet | Warmtepompen, airco en ventilatie in Essen", "Giel De Laet installeert en onderhoudt warmtepompen, airco en ventilatie in de Noorderkempen. Vaste prijs vooraf, vaste technicus per woning.", `
<section class="hero"><div class="wrap">
<div class="hero-grid">
<div>
<h1>Warm in januari. Koel in juli.</h1>
<p class="lede">Giel De Laet installeert en onderhoudt warmtepompen, airco en ventilatie in de Noorderkempen. Je krijgt een vaste prijs vooraf en één vaste technicus die je woning kent.</p>
<div class="actions"><a class="btn btn-primary" href="/contact">Plan een gratis plaatsbezoek</a><a class="btn btn-ghost" href="/diensten">Bekijk onze diensten</a></div>
</div>
<div class="dial" aria-labelledby="dial-title">
<div class="dial-head"><p id="dial-title">Eén installatie, twee seizoenen</p>
<div class="seg" role="group" aria-label="Kies een seizoen"><button type="button" data-k="winter" aria-pressed="true">Winter</button><button type="button" data-k="zomer" aria-pressed="false">Zomer</button></div></div>
<div class="gauge">
<svg viewBox="0 0 240 240" aria-hidden="true">
<g stroke="#D3DDE4" stroke-width="2">${Array.from({ length: 41 }, (_, i) => { const a = (135 + i * 6.75) * Math.PI / 180; const r1 = 112, r2 = i % 5 ? 106 : 100; return `<line x1="${(120 + r1 * Math.cos(a)).toFixed(1)}" y1="${(120 + r1 * Math.sin(a)).toFixed(1)}" x2="${(120 + r2 * Math.cos(a)).toFixed(1)}" y2="${(120 + r2 * Math.sin(a)).toFixed(1)}"/>`; }).join("")}</g>
<path d="M 52.8 187.2 A 95 95 0 1 1 187.2 187.2" fill="none" stroke="#EEF3F6" stroke-width="12" stroke-linecap="round"/>
<path id="arc" d="M 52.8 187.2 A 95 95 0 1 1 187.2 187.2" fill="none" stroke="#E07A3F" stroke-width="12" stroke-linecap="round"/>
</svg>
<div class="gauge-read"><div class="temp" aria-live="polite"><span id="tnum">21</span><sup>°C</sup></div><div class="mode" id="tmode">Verwarmen met warmtepomp</div></div>
</div>
<div class="dial-foot"><p id="tnote">Een warmtepomp haalt warmte uit de buitenlucht, ook bij vriesweer. Wij dimensioneren hem op jouw woning, niet op een catalogus.</p></div>
</div>
</div>
<dl class="facts">
<div><dt>Erkend technicus</dt><dd>F-gassen en gasvormige brandstoffen</dd></div>
<div><dt>5 jaar garantie</dt><dd>op elke installatie, onderdelen en werkuren</dd></div>
<div><dt>Sinds 2009 in Essen</dt><dd>ruim 2.400 installaties geplaatst</dd></div>
</dl>
</div></section>

<section><div class="wrap svc-wrap">
${ph("technicus aan het werk bij een installatie")}
<div>
<div class="head-row"><h2>Wat we doen</h2><p>Van de eerste berekening tot het jaarlijkse onderhoud.</p></div>
<div class="svc-list">
<a class="svc" href="/diensten#warmtepompen"><h3>Warmtepompen</h3><p>Lucht-water en hybride warmtepompen voor nieuwbouw en renovatie, berekend op het warmteverlies van je woning.</p><span class="go">Meer info</span></a>
<a class="svc" href="/diensten#airco"><h3>Airconditioning</h3><p>Stille split- en multisplit-systemen die koelen in de zomer en bijverwarmen in het tussenseizoen.</p><span class="go">Meer info</span></a>
<a class="svc" href="/diensten#ventilatie"><h3>Ventilatie</h3><p>Systeem C en D met warmterecuperatie, zodat je frisse lucht binnenhaalt zonder warmte te verliezen.</p><span class="go">Meer info</span></a>
<a class="svc" href="/diensten#onderhoud"><h3>Onderhoud en herstelling</h3><p>Jaarlijks nazicht, wettelijke attesten en snelle hulp bij storing, ook voor toestellen die wij niet plaatsten.</p><span class="go">Meer info</span></a>
</div>
</div>
</div></section>

<section class="band"><div class="wrap">
<h2>Zo verloopt een installatie</h2>
<ol class="steps">
<li><h3>Plaatsbezoek</h3><p>We meten je woning op, bekijken isolatie en radiatoren en luisteren naar wat je wilt bereiken. Gratis en vrijblijvend.</p></li>
<li><h3>Offerte met vaste prijs</h3><p>Binnen vijf werkdagen krijg je een duidelijke offerte. De prijs die erop staat, is de prijs die je betaalt.</p></li>
<li><h3>Installatie</h3><p>Meestal in één tot drie dagen. We werken netjes, dekken af en nemen alle verpakking mee.</p></li>
<li><h3>Opvolging</h3><p>Na zes weken komen we terug om de instellingen te verfijnen. Daarna zien we je bij het jaarlijkse onderhoud.</p></li>
</ol>
</div></section>

<section><div class="wrap split">
<div><h2>Waarom mensen voor Giel De Laet kiezen</h2><p class="lede" style="margin-top:1.25rem">We zijn een klein team. Dat betekent dat de persoon die je offerte maakt, ook weet hoe je installatie werkt.</p></div>
<ul class="checks">
<li>Eén vaste technicus per klant, die je dossier kent</li>
<li>Vaste prijs vooraf, zonder verrassingen achteraf</li>
<li>Advies over premies en hulp bij de aanvraag</li>
<li>We plaatsen enkel merken waarvoor we onderdelen op voorraad hebben</li>
<li>Duidelijke uitleg bij oplevering, ook over het gebruik</li>
</ul>
</div></section>

<section class="cta"><div class="wrap">
<div><h2>Twijfel je welk systeem bij je woning past?</h2><p>Een plaatsbezoek is gratis. Je weet daarna precies wat mogelijk is en wat het kost.</p></div>
<div class="actions"><a class="btn btn-primary" href="/contact">Plan een plaatsbezoek</a><a class="btn btn-ghost" href="tel:+3230000000">Bel ${PHONE}</a></div>
</div></section>`);

  const diensten = layout("/diensten", "Diensten | Giel De Laet", "Warmtepompen, airconditioning, ventilatie en onderhoud door Giel De Laet in Essen en omgeving.", `
<div class="page-head"><div class="wrap">
<p class="crumb"><a href="/">Home</a> / Diensten</p>
<h1>Diensten</h1>
<p class="lede">Verwarmen, koelen en ventileren hangen samen. Daarom bekijken we je woning altijd als geheel, ook als je maar voor één ding belt.</p>
</div></div>
<section><div class="wrap">
<article class="detail" id="warmtepompen">
<div><h2>Warmtepompen</h2><p class="for">Voor nieuwbouw, renovatie en wie van gas of stookolie af wil.</p></div>
<div>
<p>Een warmtepomp is zo zuinig als de berekening erachter. We bepalen het warmteverlies per ruimte en kiezen pas daarna een toestel. Zo draait je installatie rustig en lang, in plaats van te groot en te vaak aan en uit.</p>
<ul class="checks">
<li>Lucht-waterwarmtepompen voor vloerverwarming en radiatoren</li>
<li>Hybride warmtepompen die samenwerken met je bestaande ketel</li>
<li>Warmtepompboilers voor sanitair warm water</li>
<li>Hulp bij de premieaanvraag en het nodige attest</li>
</ul>
<div class="meta"><span><b>Plaatsing:</b> 2 tot 3 dagen</span><span><b>Garantie:</b> 5 jaar</span></div>
</div>
</article>
<article class="detail" id="airco">
<div><h2>Airconditioning</h2><p class="for">Voor slaapkamers, thuiskantoren en ruimtes onder het dak.</p></div>
<div>
<p>Een goede airco hoor je niet en merk je nauwelijks op. We kiezen de plaats van binnen- en buitenunit samen met jou, en leggen de leidingen zo onzichtbaar mogelijk.</p>
<ul class="checks">
<li>Single split voor één ruimte, multisplit voor meerdere</li>
<li>Koelen in de zomer, efficiënt bijverwarmen in het tussenseizoen</li>
<li>Bediening via afstandsbediening of app</li>
<li>Geplaatst door erkend F-gassentechnicus</li>
</ul>
<div class="meta"><span><b>Plaatsing:</b> meestal 1 dag</span><span><b>Garantie:</b> 5 jaar</span></div>
</div>
</article>
<article class="detail" id="ventilatie">
<div><h2>Ventilatie</h2><p class="for">Voor wie goed isoleert en gezonde lucht wil houden.</p></div>
<div>
<p>Hoe beter een woning geïsoleerd is, hoe belangrijker ventilatie wordt. We ontwerpen het kanalennet, plaatsen het systeem en regelen het in op de juiste debieten per ruimte.</p>
<ul class="checks">
<li>Systeem C met vraaggestuurde afvoer</li>
<li>Systeem D met warmterecuperatie</li>
<li>Inregeling en meetrapport voor je EPB-dossier</li>
<li>Filtervervanging in het onderhoudscontract</li>
</ul>
<div class="meta"><span><b>Plaatsing:</b> 2 tot 4 dagen</span><span><b>Garantie:</b> 5 jaar</span></div>
</div>
</article>
<article class="detail" id="onderhoud">
<div><h2>Onderhoud en herstelling</h2><p class="for">Voor elke installatie, ook als wij ze niet plaatsten.</p></div>
<div>
<p>Regelmatig onderhoud houdt je installatie zuinig en voorkomt pannes in het slechtste seizoen. Met een onderhoudscontract plannen wij het nazicht in en krijg je voorrang bij storingen.</p>
<ul class="checks">
<li>Jaarlijks nazicht van warmtepomp, airco of ketel</li>
<li>Lekdichtheidscontrole en wettelijke attesten</li>
<li>Binnen 24 uur ter plaatse bij storing</li>
<li>Herstelling van de meeste gangbare merken</li>
</ul>
<div class="meta"><span><b>Interventie:</b> binnen 24 uur</span><span><b>Contract:</b> jaarlijks opzegbaar</span></div>
</div>
</article>
</div></section>
<section class="cta"><div class="wrap">
<div><h2>Niet zeker wat je nodig hebt?</h2><p>Vertel ons wat er schort of wat je wilt bereiken. Wij zoeken de juiste oplossing.</p></div>
<div class="actions"><a class="btn btn-primary" href="/contact">Stel je vraag</a></div>
</div></section>`);

  const over = layout("/over-mij", "Over mij | Giel De Laet", "Giel De Laet is een familiebedrijf uit Essen met een klein team van erkende technici.", `
<div class="page-head"><div class="wrap">
<p class="crumb"><a href="/">Home</a> / Over mij</p>
<h1>Over mij</h1>
<p class="lede">Giel De Laet begon in 2009 met één bestelwagen en een eenvoudig principe: doe het werk zoals je het in je eigen huis zou willen.</p>
</div></div>
<section><div class="wrap about">
${ph("Giel De Laet, zaakvoerder")}
<div>
<h2>Klein gebleven, met opzet</h2>
<p style="margin-top:1.25rem">Giel De Laet startte zijn zaak na twaalf jaar als technicus bij een grote installateur. Hij zag te vaak installaties die te groot waren gekozen, haastig geplaatst en daarna nooit meer bekeken.</p>
<p>Vandaag werken we met zeven mensen vanuit onze werkplaats in Essen. We groeien bewust langzaam, zodat elke klant een vaste technicus houdt en we nooit werk aannemen dat we niet goed kunnen opvolgen.</p>
<ol class="timeline">
<li><b>2009</b>Giel start als zelfstandige verwarmingstechnicus.</li>
<li><b>2013</b>Erkenning als koeltechnicus. De eerste airco's en warmtepompen worden geplaatst.</li>
<li><b>2018</b>Verhuis naar de werkplaats aan de Ambachtsweg. Het team telt vijf technici.</li>
<li><b>2024</b>Ventilatie wordt een eigen afdeling, met meetapparatuur voor EPB-rapporten.</li>
<li><b>2026</b>Meer dan 2.400 installaties in de Noorderkempen.</li>
</ol>
</div>
</div></section>
<section class="band"><div class="wrap">
<h2>Wie je over de vloer krijgt</h2>
<div class="team">
<div class="person"><div class="mono" aria-hidden="true">GD</div><h3>Giel De Laet</h3><p class="role">Zaakvoerder en technicus</p><p>Doet zelf nog de meeste plaatsbezoeken en berekeningen. Ruim 25 jaar ervaring met verwarming en koeling.</p></div>
<div class="person"><div class="mono" aria-hidden="true">LV</div><h3>Lotte Verbist</h3><p class="role">Planning en klantendienst</p><p>Plant je afspraak in, volgt je premiedossier op en is je eerste aanspreekpunt aan de telefoon.</p></div>
<div class="person"><div class="mono" aria-hidden="true">JM</div><h3>Jonas Mertens</h3><p class="role">Ventilatie en metingen</p><p>Ontwerpt ventilatiesystemen, regelt ze in en maakt de meetrapporten voor je EPB-dossier.</p></div>
</div>
</div></section>
<section><div class="wrap values">
<h2>Waar we voor staan</h2>
<ul class="checks">
<li>We adviseren wat je woning nodig heeft, ook als dat goedkoper is</li>
<li>Een offerte is een belofte: de prijs ligt vast</li>
<li>We laten een werf achter zoals we ze aantroffen</li>
<li>Je kunt ons bellen, ook jaren na de plaatsing</li>
</ul>
</div></section>
<section class="band" id="werkgebied"><div class="wrap area">
<div>
<h2>Werkgebied</h2>
<p style="margin-top:1.25rem">We werken binnen een straal van ongeveer 25 kilometer rond Essen, zodat we bij een storing snel ter plaatse zijn.</p>
<ul class="towns"><li>Essen</li><li>Kalmthout</li><li>Wuustwezel</li><li>Brecht</li><li>Kapellen</li><li>Stabroek</li><li>Brasschaat</li><li>Schoten</li><li>Malle</li><li>Hoogstraten</li></ul>
</div>
<div class="map" id="map" role="img" aria-label="Kaart van het werkgebied: een straal van ongeveer 25 kilometer rond Essen"></div>
</div></section>
<section class="cta"><div class="wrap">
<div><h2>Kennismaken?</h2><p>Kom langs in de werkplaats of plan een plaatsbezoek bij je thuis.</p></div>
<div class="actions"><a class="btn btn-primary" href="/contact">Neem contact op</a></div>
</div></section>`, `<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css" crossorigin>`, mapScript);

  function contact(sent) {
    return layout("/contact", "Contact | Giel De Laet", "Neem contact op met Giel De Laet in Essen voor een gratis plaatsbezoek of bij storing.", `
<div class="page-head"><div class="wrap">
<p class="crumb"><a href="/">Home</a> / Contact</p>
<h1>Contact</h1>
<p class="lede">Vraag een gratis plaatsbezoek aan of stel je vraag. We antwoorden binnen één werkdag.</p>
</div></div>
<section><div class="wrap split">
<div>
${sent ? `<div class="notice" role="status"><p><b>Bedankt.</b> Dit is een demosite, dus je bericht werd niet verstuurd of bewaard.</p></div>` : ""}
<form method="post" action="/contact" ${sent ? 'style="margin-top:1.5rem"' : ""}>
<div class="row2">
<div><label for="naam">Naam</label><input id="naam" name="naam" autocomplete="name" required></div>
<div><label for="gemeente">Gemeente</label><input id="gemeente" name="gemeente" autocomplete="address-level2"></div>
</div>
<div class="row2">
<div><label for="email">E-mailadres</label><input id="email" name="email" type="email" autocomplete="email" required></div>
<div><label for="tel">Telefoon <small>(optioneel)</small></label><input id="tel" name="tel" type="tel" autocomplete="tel"></div>
</div>
<div><label for="onderwerp">Waarover gaat het?</label>
<select id="onderwerp" name="onderwerp"><option>Plaatsbezoek warmtepomp</option><option>Plaatsbezoek airco</option><option>Ventilatie</option><option>Onderhoud of onderhoudscontract</option><option>Storing of herstelling</option><option>Andere vraag</option></select></div>
<div><label for="bericht">Je bericht</label><textarea id="bericht" name="bericht" required></textarea></div>
<div><button class="btn btn-primary" type="submit">Verstuur bericht</button></div>
</form>
</div>
<aside class="aside">
<h2>Giel De Laet</h2>
<dl>
<dt>Adres</dt><dd>Ambachtsweg 14<br>2910 Essen</dd>
<dt>Telefoon</dt><dd><a href="tel:+3230000000">${PHONE}</a></dd>
<dt>E-mail</dt><dd>${MAIL}</dd>
<dt>Kantoor</dt><dd>Maandag tot vrijdag, 8 tot 17 uur</dd>
</dl>
</aside>
</div></section>`);
  }

  const notFound = layout("", "Pagina niet gevonden | Giel De Laet", "Deze pagina bestaat niet.", `
<div class="page-head"><div class="wrap"><h1>Deze pagina bestaat niet</h1><p class="lede">Misschien is de link verouderd. Ga terug naar de homepagina of bekijk onze diensten.</p>
<div class="actions"><a class="btn btn-primary" href="/">Naar home</a><a class="btn btn-ghost" href="/diensten">Bekijk diensten</a></div></div></div>`);

  const html = (b, s = 200) => new Response(b, { status: s, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=300", "x-content-type-options": "nosniff", "referrer-policy": "strict-origin-when-cross-origin" } });

  return {
    async fetch(request) {
      const url = new URL(request.url);
      let p = url.pathname.replace(/\/+$/, "") || "/";
      if (p.endsWith(".html")) p = p.slice(0, -5).replace(/\/index$/, "") || "/";
      if (p === "/style.css") return new Response(css, { headers: { "content-type": "text/css; charset=utf-8", "cache-control": "public, max-age=3600" } });
      if (p === "/") return html(home);
      if (p === "/diensten") return html(diensten);
      if (p === "/over-mij") return html(over);
      if (p === "/over-ons") return Response.redirect(url.origin + "/over-mij", 301);
      if (p === "/contact") return html(contact(request.method === "POST"));
      return html(notFound, 404);
    }
  };
};
export default app();
