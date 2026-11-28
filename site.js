{
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Web3Forms access key: paste it between the quotes. Leave empty to fall back to opening the visitor's email app. */
const FORM_KEY='09eb2b0b-ab3e-4038-9db3-0e914d421e62';
const CFG=window.UA||{};const B=CFG.base||'';

/* conversion events for Google Tag Manager / gtag */
window.dataLayer=window.dataLayer||[];
const fire=(ev,extra)=>{try{window.dataLayer.push(Object.assign({event:ev,page_type:CFG.pageType||'home'},extra||{}));if(typeof window.gtag==='function')window.gtag('event',ev,extra||{})}catch(e){}};
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;const h=a.getAttribute('href')||'';
  if(h.startsWith('https://wa.me'))fire('lead_whatsapp_click');else if(h.startsWith('tel:'))fire('lead_call_click');else if(h.startsWith('mailto:'))fire('lead_email_click')});
if($('#top')){
/* header */
const top=$('#top');const onScroll=()=>top.classList.toggle('solid',scrollY>40);addEventListener('scroll',onScroll,{passive:true});onScroll();
const menu=$('#menu'),burger=$('#burger');
const setMenu=o=>{menu.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''};
burger.addEventListener('click',()=>setMenu(true));$('#menuClose').addEventListener('click',()=>setMenu(false));
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));

}
if($('#slides')){
/* hero */
const HERO=CFG.hero||[["palm-island-flipped","Secret, can't tell you where this is..."],["boat-side-flipped","Cruising the Panhandle."],["elephant-drinking","Elephant on the floodplain"],["camper-boat-6","Miss Elly at first light"],["dsc6117","Hippo, up close"],["dji_0021","Miss Elly from above."],["dscn2528","Grey-headed kingfisher"],["igp1924","Little bee-eater"],["20200126_220716","Verreaux's eagle-owl"],["img_0189","Okavango water lily"]];
const slides=$('#slides'),dots=$('#dots'),cap=$('#cap');
slides.innerHTML=HERO.map(([f,c],i)=>`<img src="${B}img/hero/${f}.jpg" alt="${esc(c)}" ${i?'loading="lazy"':''}>`).join('');
dots.innerHTML=HERO.map((h,i)=>`<button type="button" aria-label="Show photo ${i+1}"><span></span></button>`).join('');
let hi=0,timer;const imgs=slides.children,dbs=dots.children;
const show=i=>{hi=(i+HERO.length)%HERO.length;[...imgs].forEach((im,k)=>im.classList.toggle('on',k===hi));[...dbs].forEach((d,k)=>d.classList.toggle('on',k===hi));cap.textContent=HERO[hi][1]};
const play=()=>{clearInterval(timer);timer=setInterval(()=>{if(!document.body.classList.contains('editing'))show(hi+1)},reduce?9000:6500)};
[...dbs].forEach((d,k)=>d.addEventListener('click',()=>{show(k);play()}));
show(0);play();
window.UA_heroIndex=()=>hi;window.UA_heroShow=show;

}
if($('#parts')){
/* Miss Elly parts */
const PARTS=[
 {n:1,t:"Clam-shell rooftop tents",d:"Two queen-size tents with white cotton sheets, pillows and blankets. 100% waterproof and insect-proof, with charging points inside.",x:225,y:116,u:[215,40],l:null},
 {n:2,t:"Upper viewing deck",d:"Sits above the papyrus and reeds for spotting game and birds. The best seat for photography, and for sundowners.",x:545,y:120,u:[545,150],l:null},
 {n:3,t:"Solar power",d:"Solar panels and batteries run everything on board. Phone and camera charging in the tents and hull, plus an 800 W inverter for laptops and other 220 V devices.",x:75,y:110,u:[44,30],l:null},
 {n:4,t:"Galley & fridge-freezer",d:"An equipped kitchenette with fridge and freezer. John cooks three meals a day; one guest is welcome to help, and self-catering is possible on request.",x:337,y:236,u:null,l:[330,105]},
 {n:5,t:"Shower & flush toilet",d:"An enclosed ablution cabin with a hot and cold shower and an electric flush toilet.",x:170,y:282,u:null,l:[153,150]},
 {n:6,t:"Lounge & dining deck",d:"Shaded living space with roll-down canvas sides that completely waterproof the boat in bad weather.",x:578,y:240,u:null,l:[575,110]},
 {n:7,t:"Crew bunks & storage",d:"The skipper and assistant sleep on two bunks in the hull. Soft bags stow beneath them, with ammo boxes under the tents for clothes and toiletries.",x:795,y:300,u:null,l:[810,160]},
 {n:8,t:"Twin 60hp engines",d:"Two 60 hp outboards and built-in aluminium fuel tanks give a week of cruising. Top speed is about 40 km/h.",x:56,y:214,u:null,l:[42,110]}
];
const parts=$('#parts'),hots=$('#hots');
parts.innerHTML=PARTS.map(p=>`<li data-n="${p.n}"><button type="button"><span class="n">${p.n}</span><span><b>${esc(p.t)}</b><span class="d">${esc(p.d)}</span></span></button></li>`).join('');
hots.innerHTML=PARTS.map(p=>`<g class="hs" data-n="${p.n}" tabindex="-1"><circle cx="${p.x}" cy="${p.y}" r="15"/><text x="${p.x}" y="${p.y}">${p.n}</text></g>`).join('');
const plu=$('#planU .pl'),pll=$('#planL .pl');
plu.innerHTML=PARTS.filter(p=>p.u).map(p=>`<g class="hs" data-n="${p.n}"><circle cx="${p.u[0]}" cy="${p.u[1]}" r="17"/><text x="${p.u[0]}" y="${p.u[1]}" style="font-size:15px">${p.n}</text></g>`).join('');
pll.innerHTML=PARTS.filter(p=>p.l).map(p=>`<g class="hs" data-n="${p.n}"><circle cx="${p.l[0]}" cy="${p.l[1]}" r="17"/><text x="${p.l[0]}" y="${p.l[1]}" style="font-size:15px">${p.n}</text></g>`).join('');
const pick=n=>{document.querySelectorAll('[data-n]').forEach(e=>e.classList.toggle('on',e.dataset.n==n))};
parts.querySelectorAll('li').forEach(li=>li.querySelector('button').addEventListener('click',()=>pick(li.dataset.n)));
document.querySelectorAll('.hs').forEach(g=>g.addEventListener('click',()=>pick(g.dataset.n)));
pick(1);

}
if($('#tentA')){
/* tents open / close */
const tents=[{g:$('#tentA'),hx:330,hy:160,ex:120,max:30},{g:$('#tentB'),hx:600,hy:160,ex:810,max:-30}];
let open=0,target=1,raf=null;
const drawT=()=>{tents.forEach(t=>{const a=t.max*open;t.g.querySelector('.lid').setAttribute('transform',`rotate(${a} ${t.hx} ${t.hy})`);
  const r=a*Math.PI/180,dx=t.ex-t.hx;const px=t.hx+dx*Math.cos(r),py=t.hy+dx*Math.sin(r);
  t.g.querySelector('.canvas').setAttribute('points',`${t.hx},${t.hy} ${px.toFixed(1)},${py.toFixed(1)} ${t.ex},${t.hy}`)})};
const anim=()=>{const d=target-open;if(Math.abs(d)<.005){open=target;drawT();raf=null;return}open+=d*.08;drawT();raf=requestAnimationFrame(anim)};
const setTents=v=>{target=v;$('#tentBtn').textContent=v?'Close the tents':'Open the tents';if(reduce){open=v;drawT();return}if(!raf)raf=requestAnimationFrame(anim)};
open=1;drawT();
$('#tentBtn').addEventListener('click',()=>setTents(target?0:1));
if(!reduce&&'IntersectionObserver' in window){open=0;target=0;drawT();$('#tentBtn').textContent='Open the tents';
  const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){setTimeout(()=>setTents(1),400);io.disconnect()}})},{threshold:.45});io.observe($('#boat'))}

}
if($('#mapbox')){
/* map */
const P={base:[21.92,-18.45]};
const PLACES=CFG.places||[
 {id:"vf",n:"Victoria Falls",pos:"r",ll:[25.84,-17.93],note:"The Smoke that Thunders, on the Zambezi in Zimbabwe and Zambia. An easy pairing via Kasane."},
 {id:"maun",n:"Maun",ll:[23.42,-19.98],note:"Gateway to the Okavango Delta. Fly from Maun to Shakawe airstrip and we'll transfer you to the boat in about 20 minutes."},
 {id:"kas",n:"Kasane",pos:"t",ll:[25.15,-17.80],note:"Botswana's gateway to Chobe National Park and its famous elephant herds."},
 {id:"cap",n:"Caprivi Strip",pos:"tl",ll:[21.55,-18.10],note:"Namibia's Zambezi Region and Bwabwata National Park, just across the Mohembo bridge."},
 {id:"eto",n:"Etosha",ll:[16.30,-18.85],note:"Namibia's great salt-pan national park."},
 {id:"swa",n:"Swakopmund",ll:[14.53,-22.68],note:"Namibia's Atlantic coast town, between desert and sea."},
 {id:"skc",n:"Skeleton Coast",ll:[13.03,-19.99],note:"Namibia's wild north-west coast (Terrace Bay)."},
 {id:"sha",n:"Shakawe",ll:[21.84,-18.36],note:"Nearest village and airstrip. Self-drive is possible with no 4×4 needed, about 5 hours' drive."}
];
const COUNTRIES=[
 {n:"ANGOLA",c:[17.2,-15.6],p:[[11.75,-17.25],[11.8,-16.5],[12.2,-15.2],[12.6,-13.0],[13.6,-10.0],[24.0,-10.0],[24.0,-13.0],[22.0,-13.0],[22.0,-16.2],[23.45,-17.62],[21.0,-17.95],[20.3,-17.88],[19.4,-17.86],[18.45,-17.39],[13.95,-17.42],[13.5,-17.0],[13.0,-16.97]]},
 {n:"ZAMBIA",c:[25.6,-15.4],p:[[23.45,-17.62],[22.0,-16.2],[22.0,-13.0],[24.0,-13.0],[24.0,-10.0],[33.0,-10.0],[33.0,-15.6],[29.0,-15.9],[27.8,-16.5],[27.0,-17.0],[25.85,-17.92],[25.26,-17.78],[24.27,-17.48]]},
 {n:"ZIMBABWE",c:[28.6,-19.2],p:[[25.26,-17.78],[25.85,-17.92],[27.0,-17.0],[27.8,-16.5],[29.0,-15.9],[33.0,-15.6],[33.0,-22.4],[29.4,-22.2],[28.0,-21.5],[27.7,-21.0],[27.2,-20.0],[26.17,-19.55],[25.65,-18.5]]},
 {n:"NAMIBIA",c:[17.4,-20.6],p:[[11.75,-17.25],[13.0,-16.97],[13.5,-17.0],[13.95,-17.42],[18.45,-17.39],[19.4,-17.86],[20.3,-17.88],[21.0,-17.95],[23.45,-17.62],[24.27,-17.48],[25.26,-17.78],[24.7,-17.92],[24.0,-18.05],[23.4,-18.35],[21.78,-18.28],[21.0,-18.32],[21.0,-22.0],[20.0,-22.0],[20.0,-24.75],[20.0,-28.4],[16.5,-28.6],[15.2,-27.0],[14.9,-25.5],[14.6,-24.0],[14.5,-22.9],[14.4,-22.3],[13.9,-21.5],[13.2,-20.2],[12.6,-19.0],[12.0,-18.0]]},
 {n:"BOTSWANA",c:[24.4,-21.6],p:[[20.0,-24.75],[20.0,-22.0],[21.0,-22.0],[21.0,-18.32],[21.78,-18.28],[23.4,-18.35],[24.0,-18.05],[24.7,-17.92],[25.26,-17.78],[25.65,-18.5],[26.17,-19.55],[27.2,-20.0],[27.7,-21.0],[28.0,-21.5],[29.4,-22.2],[28.0,-22.6],[26.9,-23.6],[25.8,-24.6],[25.0,-25.7],[23.0,-25.4],[21.8,-26.8],[20.8,-26.8],[20.0,-24.75]]},
 {n:"SOUTH AFRICA",c:[24.0,-27.2],p:[[20.0,-28.4],[20.0,-24.75],[20.8,-26.8],[21.8,-26.8],[23.0,-25.4],[25.0,-25.7],[25.8,-24.6],[26.9,-23.6],[28.0,-22.6],[29.4,-22.2],[33.0,-22.4],[33.0,-30.0],[16.0,-30.0],[16.5,-28.6]]}
];
const OKAVANGO=[[16.9,-14.3],[17.3,-15.3],[17.8,-16.4],[18.45,-17.39],[19.1,-17.8],[19.77,-17.92],[20.4,-17.9],[21.0,-17.97],[21.58,-18.07],[21.78,-18.27],[21.84,-18.36],[21.92,-18.45],[22.1,-18.6],[22.3,-18.75],[22.45,-18.86]];
const ZAMBEZI=[[23.0,-14.3],[23.2,-15.6],[23.5,-16.6],[24.0,-17.3],[24.27,-17.48],[25.26,-17.78],[25.85,-17.92],[26.6,-17.3],[27.8,-16.4]];
const CHOBE=[[22.6,-16.4],[23.45,-17.62],[23.35,-18.25],[24.0,-18.05],[24.7,-17.92],[25.26,-17.78]];
const DELTA=[[22.45,-18.86],[22.75,-18.95],[23.25,-19.15],[23.65,-19.5],[23.6,-19.95],[23.15,-20.1],[22.75,-19.85],[22.45,-19.45],[22.3,-19.1]];
const MEANDER=[[21.84,-18.36],[21.92,-18.45],[22.1,-18.6]];
const MINOR=CFG.minor||[["Shakawe",[21.84,-18.36],"t"],["Rundu",[19.77,-17.92],"b"],["Windhoek",[17.08,-22.56],"r"]];
const hav=(a,b)=>{const R=6371,t=Math.PI/180,dLa=(b[1]-a[1])*t,dLo=(b[0]-a[0])*t;const h=Math.sin(dLa/2)**2+Math.cos(a[1]*t)*Math.cos(b[1]*t)*Math.sin(dLo/2)**2;return 2*R*Math.asin(Math.sqrt(h))};
PLACES.forEach(p=>p.km=Math.round(hav(P.base,p.ll)/5)*5||Math.round(hav(P.base,p.ll)));
let sel=(CFG.dest||"vf");
const map=$('#map'),box=$('#mapbox');
const drawMap=()=>{const W=box.clientWidth,H=box.clientHeight;if(!W)return;
  const narrow=W<560;
  const rb=narrow?{l:[19.2,26.4],t:-16.2,b:-20.6}:{l:[12.4,27.9],t:-14.8,b:-23.2};
  const k=Math.cos(19*Math.PI/180);const s=Math.min(W/((rb.l[1]-rb.l[0])*k),H/(rb.t-rb.b));
  const cl=(rb.l[0]+rb.l[1])/2,ca=(rb.t+rb.b)/2;
  const pr=([lo,la])=>[W/2+(lo-cl)*k*s,H/2-(la-ca)*s];
  const path=(pts,close)=>pts.map((p,i)=>(i?'L':'M')+pr(p).map(v=>v.toFixed(1)).join(' ')).join('')+(close?'Z':'');
  const smooth=pts=>{const q=pts.map(pr);let d=`M${q[0][0].toFixed(1)} ${q[0][1].toFixed(1)}`;for(let i=1;i<q.length;i++){const m=[(q[i-1][0]+q[i][0])/2,(q[i-1][1]+q[i][1])/2];d+=` Q${q[i-1][0].toFixed(1)} ${q[i-1][1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}`}const l=q[q.length-1];return d+` L${l[0].toFixed(1)} ${l[1].toFixed(1)}`};
  const B=pr(P.base),D=PLACES.find(p=>p.id===sel);let T=pr(D.ll);
  const pad=26,inside=q=>q[0]>=pad&&q[0]<=W-pad&&q[1]>=pad&&q[1]<=H-pad;let off=false;
  if(!inside(T)){off=true;let t=1;const dx=T[0]-B[0],dy=T[1]-B[1];[[pad-B[0],dx],[W-pad-B[0],dx],[pad-B[1],dy],[H-pad-B[1],dy]].forEach(([n,d])=>{if(d){const u=n/d;if(u>0&&u<t)t=u}});T=[B[0]+dx*t,B[1]+dy*t]}
  const dist=Math.hypot(T[0]-B[0],T[1]-B[1]);const bend=off?0:Math.min(110,dist*.25);
  const mx=(B[0]+T[0])/2,my=(B[1]+T[1])/2-bend;
  const px=.25*B[0]+.5*mx+.25*T[0],py=.25*B[1]+.5*my+.25*T[1];
  const pill=dist<70?[T[0],T[1]-30]:[px,py];
  let svg=`<rect width="${W}" height="${H}" fill="#1a2b2e"/>`;
  svg+=COUNTRIES.map(c=>`<path d="${path(c.p,true)}" fill="${c.n==='BOTSWANA'?'#33321f':'#2a291c'}" stroke="#555039" stroke-width="1"/>`).join('');
  svg+=`<path d="${path(DELTA,true)}" fill="#33452f" stroke="#4e6845" stroke-width="1"/>`;
  svg+=`<path d="${smooth(ZAMBEZI)}" fill="none" stroke="#5f8e9c" stroke-width="2"/><path d="${smooth(CHOBE)}" fill="none" stroke="#5f8e9c" stroke-width="1.5"/>`;
  svg+=`<path d="${smooth(OKAVANGO)}" fill="none" stroke="#7fb2c2" stroke-width="3" stroke-linecap="round"/>`;
  svg+=`<path d="${smooth(MEANDER)}" fill="none" stroke="#c38c5c" stroke-width="6" stroke-linecap="round" opacity=".55"/>`;
  svg+=COUNTRIES.filter(c=>!(narrow&&c.n==='SOUTH AFRICA')).map(c=>{const q=pr(c.c);return `<text x="${q[0]}" y="${q[1]}" fill="#6b665a" font-family="Inter" font-size="${narrow?11:13}" letter-spacing="3" text-anchor="middle">${c.n}</text>`}).join('');
  const sea=pr([12.4,-21.8]);svg+=`<text x="${sea[0]}" y="${sea[1]}" fill="#4f7480" font-family="Newsreader" font-style="italic" font-size="15" text-anchor="middle" transform="rotate(-62 ${sea[0]} ${sea[1]})">Atlantic Ocean</text>`;
  const src=narrow?pr([18.45,-17.0]):pr([17.0,-14.6]);svg+=`<text x="${src[0]+8}" y="${src[1]+16}" fill="#9cc3cf" font-family="Newsreader" font-style="italic" font-size="${narrow?13:15}">${narrow?'↑ from Angola, ~1,300 km':'↑ Okavango rises in the Angolan highlands, ~1,300 km'}</text>`;
  const dl=pr([23.0,-19.55]);svg+=`<text x="${dl[0]}" y="${dl[1]}" fill="#9db48f" font-family="Newsreader" font-style="italic" font-size="${narrow?12:14}" text-anchor="middle">Okavango Delta</text>`;
  if(!narrow)svg+=MINOR.map(([n,ll,pos])=>{const q=pr(ll);const tx=pos==='r'?q[0]+8:q[0],ty=pos==='r'?q[1]+4:pos==='b'?q[1]+16:q[1]-8;return `<circle cx="${q[0]}" cy="${q[1]}" r="2.5" fill="#8a846f"/><text x="${tx}" y="${ty}" fill="#8a846f" font-family="Inter" font-size="12" text-anchor="${pos==='r'?'start':'middle'}">${n}</text>`}).join('');
  svg+=`<path id="route" d="M${B[0]} ${B[1]} Q${mx} ${my} ${T[0]} ${T[1]}" fill="none" stroke="#e7c39c" stroke-width="2" stroke-dasharray="6 6"/>`;
  svg+=PLACES.map(p=>{const q=pr(p.ll),on=p.id===sel;if(!inside(q))return '';let pos=p.pos||(q[0]>W-120?'l':'r');if(q[0]>W-110&&pos==='r')pos='l';
    const tx=pos==='r'?q[0]+11:pos==='l'?q[0]-11:pos==='tl'?q[0]-6:q[0],ty=pos==='t'||pos==='tl'?q[1]-12:q[1]+4,an=pos==='r'?'start':pos==='l'||pos==='tl'?'end':'middle';
    return `<g class="mp" data-id="${p.id}" style="cursor:pointer"><circle cx="${q[0]}" cy="${q[1]}" r="${on?7:5}" fill="${on?'#e7c39c':'#efe8da'}" stroke="#1a2b2e" stroke-width="2"/><circle cx="${q[0]}" cy="${q[1]}" r="20" fill="transparent"/>${(on||!narrow)&&p.id!=='sha'?`<text x="${tx}" y="${ty}" fill="${on?'#e7c39c':'#efe8da'}" font-family="Inter" font-size="${on?14:13}" font-weight="${on?600:400}" text-anchor="${an}" paint-order="stroke" stroke="#1a2b2e" stroke-width="4">${esc(p.n)}</text>`:''}</g>`}).join('');
  if(off){const ang=Math.atan2(T[1]-B[1],T[0]-B[0]);const a1=ang+2.6,a2=ang-2.6;svg+=`<path d="M${T[0]} ${T[1]} L${T[0]+12*Math.cos(a1)} ${T[1]+12*Math.sin(a1)} M${T[0]} ${T[1]} L${T[0]+12*Math.cos(a2)} ${T[1]+12*Math.sin(a2)}" stroke="#e7c39c" stroke-width="2.5"/>`;
    const lx=T[0]<W/2?Math.max(8,T[0]-6):Math.min(W-8,T[0]+6),ly=T[1]>H-60?T[1]-16:T[1]+26;svg+=`<text x="${lx}" y="${ly}" fill="#e7c39c" font-family="Inter" font-size="14" font-weight="600" text-anchor="${T[0]<W/2?'start':'end'}" paint-order="stroke" stroke="#1a2b2e" stroke-width="4">${esc(D.n)} · ${D.km.toLocaleString()} km</text>`}
  const lab=`${D.km.toLocaleString()} km`;const lw=lab.length*8.4+22;
  if(!off)svg+=`<g><rect x="${pill[0]-lw/2}" y="${pill[1]-14}" width="${lw}" height="28" rx="14" fill="#c38c5c"/><text x="${pill[0]}" y="${pill[1]+5}" fill="#1b120a" font-family="Inter" font-size="14" font-weight="600" text-anchor="middle">${lab}</text></g>`;
  svg+=`<g><circle cx="${B[0]}" cy="${B[1]}" r="16" fill="#c38c5c" opacity=".25"><animate attributeName="r" values="10;22;10" dur="3s" repeatCount="indefinite"/></circle><circle cx="${B[0]}" cy="${B[1]}" r="8" fill="#c38c5c" stroke="#fff" stroke-width="2"/><text x="${narrow?B[0]+14:B[0]-12}" y="${narrow?B[1]-14:B[1]+28}" fill="#fff" font-family="Newsreader" font-style="italic" font-size="${narrow?15:18}" text-anchor="${narrow?'start':'end'}" paint-order="stroke" stroke="#1a2b2e" stroke-width="5">Miss Elly</text></g>`;
  map.setAttribute('viewBox',`0 0 ${W} ${H}`);map.innerHTML=svg;
  const r=map.querySelector('#route');if(r&&!reduce){const L=r.getTotalLength();r.style.strokeDasharray=`${L}`;r.style.strokeDashoffset=L;r.getBoundingClientRect();r.style.transition='stroke-dashoffset .9s ease';r.style.strokeDashoffset=0;setTimeout(()=>{r.style.transition='';r.style.strokeDasharray='6 6'},950)}
  map.querySelectorAll('.mp').forEach(g=>g.addEventListener('click',()=>choose(g.dataset.id)));
};
const dest=$('#dest'),readout=$('#readout');
dest.innerHTML=PLACES.map(p=>`<li><button type="button" data-id="${p.id}"><span>${esc(p.n)}</span><span>${p.km.toLocaleString()} km</span></button></li>`).join('');
const choose=id=>{sel=id;const D=PLACES.find(p=>p.id===id);
  readout.innerHTML=`<div class="lab">From Miss Elly to</div><h3 style="margin-top:6px">${esc(D.n)}</h3><div class="km">${D.km.toLocaleString()} km</div><p>${esc(D.note)}</p>`;
  dest.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.id===id));drawMap()};
dest.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>choose(b.dataset.id)));
const mro=new ResizeObserver(()=>drawMap());mro.observe(box);
choose(CFG.dest||PLACES[0].id);

}
if($('#season')){
/* seasons */
const M=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const SEAS=[
 ["Rainy season",[11,12,1,2,3,4],"#5f8e9c"],
 ["Coolest months",[5,6,7,8,9],"#9cb6c0"],
 ["Hottest (up to ~45°C)",[10],"#d07a4c"],
 ["High water at Mohembo",[2,3,4,5,6,7],"#7fb2c2"],
 ["Fishing season",[3,4,5,6,7,8,9,10,11,12],"#7f9a6a"],
 ["Best tiger & bream",[9,10],"#c38c5c"],
 ["Barbel run (usually)",[10,11,12],"#b8a06a"],
 ["Migrant birds",[10,11,12,1,2,3,4],"#d9b77a"]
];
const nowM=new Date().getMonth()+1;
$('#season').innerHTML=`<thead><tr><th scope="col"></th>${M.map((m,i)=>`<th scope="col" class="${i+1===nowM?'now':''}">${m}</th>`).join('')}</tr></thead><tbody>${SEAS.map(([n,ms,c])=>`<tr><td>${esc(n)}</td>${M.map((m,i)=>`<td class="c ${i+1===nowM?'now':''}">${ms.includes(i+1)?`<i style="--c:${c}" title="${esc(n)}: ${m}"></i>`:''}</td>`).join('')}</tr>`).join('')}</tbody>`;

}
if($('#gal')){
/* gallery */
const GAL=CFG.gal||[["elephant","Elephant on the floodplain","Wildlife"],["hippo","Hippo, up close","Wildlife"],["fish-eagle","African fish eagle","Birdlife"],["palm-island","Palm islands at dusk","The river"],["little-bee-eater","Little bee-eater","Birdlife"],["sundowners","Sundowners on deck","On board"],["elephant-swim","Elephant crossing","Wildlife"],["eagle-owl","Verreaux's eagle-owl","Birdlife"],["channel","Papyrus channels","The river"],["boat-wide","Miss Elly at anchor","On board"],["grey-headed-kingfisher","Grey-headed kingfisher","Birdlife"],["floodplain-sunset","Floodplain sunset","The river"]];
$('#gal').innerHTML=GAL.map(([f,t,c],i)=>`<button type="button" data-i="${i}"><div class="ph"><img src="${B}img/g/${f}.jpg" alt="${esc(t)}" loading="lazy"></div><b>${esc(t)}</b><small>${esc(c)}</small></button>`).join('');
const lb=$('#lb');let li=0;
const lbShow=i=>{li=(i+GAL.length)%GAL.length;$('#lbImg').src=`${B}img/g/${GAL[li][0]}.jpg`;$('#lbImg').alt=GAL[li][1];$('#lbCap').textContent=GAL[li][1]};
$('#gal').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{lbShow(+b.dataset.i);lb.classList.add('open');$('#lbX').focus()}));
$('#lbX').addEventListener('click',()=>lb.classList.remove('open'));
$('#lbP').addEventListener('click',()=>lbShow(li-1));$('#lbN').addEventListener('click',()=>lbShow(li+1));
addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;if(e.key==='Escape')lb.classList.remove('open');if(e.key==='ArrowLeft')lbShow(li-1);if(e.key==='ArrowRight')lbShow(li+1)});
lb.addEventListener('click',e=>{if(e.target===lb)lb.classList.remove('open')});

}
if($('#faqlist')){
/* FAQs (from the current site) */
const FAQ_ALL=[
 ["How to get to Miss Elly?","The boat is based 10 kilometres downriver from Shakawe. Self-drive to Shakawe is possible and no 4×4 required. Driving time is approx. 5 hours from Maun or roughly half an hour from Mohembo border post. Guests may fly to Shakawe airstrip and we'll arrange a road transfer to Miss Elly (approx. 20 mins)."],
 ["What are the sleeping arrangements?","The clam shell tents are fitted with Queen Size mattresses with a white cotton sheet, pillows and blankets. Two bunk beds in the hull of the boat sleep the skipper and assistant."],
 ["Can we bring our children?","The boat is hired as a unit and children over the age of twelve are welcome provided they are happy to share a tent."],
 ["What is the maximum number of guests to sleep on the boat?","The boat sleeps 4 people sharing the 2 roof top tents with the skipper and assistant sleeping on the lower deck bunks. On request, we can accommodate a maximum of six guests, where the skipper and assistant will occupy a tent on land."],
 ["How much luggage can I bring and where can I store it?","Luggage should be limited to the bare minimum and contained in soft bags, storage space is available beneath the bunk beds in the hull. There is also storage in easy access “ammo” boxes, beneath the roof top tents, for smaller clothes and toiletries."],
 ["How fast can the boat go?","Maximum speed is 40kph."],
 ["Can I keep the fish I catch?","Wouldn't it be great! Unfortunately, we practice a catch-and-release where ever possible. Still, that doesn't stop a great day of angling."],
 ["Can we cater for ourselves?","Guests may participate and assist with catering although limited to one person as the galley is small. Self-catering options on request. Storage space is limited, hence we're happy to work with you to plan a menu to assist with storage of food items."],
 ["How hot does it get?","October can normally be assessed as the hottest month with temperatures in the 45 degrees Celsius range. During daylight the boat is normally moving constantly which offers a cooling breeze to the occupants."],
 ["What is the best time for the boat excursion?","The boat is available all year. The rainy season is considered to be from November to April. The boat is equipped with roll down canvas cover to waterproof the boat and the rooftop tents are waterproof and insect proof. The coolest months are from May to September. The annual fishing season runs from 1st March to 31st December. September and October are considered to be the best months to catch tiger and bream. Birding is best when the summer migrants start to arrive around October to breed here, returning to their home county around April."],
 ["What can we see/view from the boat?","Viewing from the upper deck allows guests to see above the papyrus and reeds for ease of spotting game and birds and makes for an excellent photography spot."],
 ["Can we charge our phones?","All electrical appliances are powered by on-board solar panels and batteries, cell phone and camera charging points are available in the tents and in the hull. An 800 watt inverter is available for charging lap tops and other 220 volt appliances."],
 ["Are we able to fish from the boat?","The boat will accommodate two anglers in the space available however, for serious anglers, an accompanying tender boat is available, for fishing excursions as an additional option. Please refer to our itineraries for further information."],
 ["How do I tip the crew?","On a voluntary basis with whatever amount you feel comfortable."]
];
const FAQ=CFG.faqExtra?CFG.faqExtra.concat(CFG.faqPick?FAQ_ALL.filter((f,i)=>CFG.faqPick.includes(i)):FAQ_ALL):FAQ_ALL;
$('#faqlist').innerHTML=FAQ.map(([q,a])=>`<details><summary><h3>${esc(q)}</h3></summary><div class="ans"><p>${esc(a)}</p></div></details>`).join('');


}
if($('#qform')){
/* enquiry */
document.querySelectorAll('[data-trip]').forEach(el=>el.addEventListener('click',()=>{const t=$('#f-trip');if(t)[...t.options].forEach(o=>{if(o.text===el.dataset.trip)o.selected=true})}));
if(CFG.trip){const t=$('#f-trip');[...t.options].forEach(o=>{if(o.text===CFG.trip)o.selected=true})}
const val=id=>$('#'+id).value.trim();
const body=()=>`Name: ${val('f-name')}\nEmail: ${val('f-email')}\nTrip: ${val('f-trip')}\nGuests: ${val('f-guests')}\nNights: ${val('f-nights')}\nDates: ${val('f-dates')}\n\n${val('f-msg')}`;
const ok=()=>{if(!val('f-name')||!/^\S+@\S+\.\S+$/.test(val('f-email'))){$('#sent').textContent='Please add your name and a valid email so John can reply.';return false}return true};
$('#qform').addEventListener('submit',async e=>{e.preventDefault();if(!ok())return;
  const form=$('#qform'),btn=form.querySelector('button[type=submit]');
  if(form.querySelector('[name=botcheck]')?.checked)return;
  if(!FORM_KEY){fire('lead_form_email');location.href=`mailto:info@uniqueadventuresbotswana.com?subject=${encodeURIComponent('Quote request: '+val('f-trip'))}&body=${encodeURIComponent(body())}`;
    $('#sent').textContent='Your email app should open with the details filled in. If it doesn\'t, email info@uniqueadventuresbotswana.com.';return}
  btn.disabled=true;const label=btn.textContent;btn.textContent='Sending…';$('#sent').textContent='';
  const data={access_key:FORM_KEY,subject:`Website enquiry: ${val('f-trip')} (${val('f-name')})`,from_name:'Unique Adventures website',replyto:val('f-email'),
    name:val('f-name'),email:val('f-email'),trip:val('f-trip'),guests:val('f-guests'),nights:val('f-nights'),dates:val('f-dates')||'(not given)',message:val('f-msg')||'(no message)',page:location.href.split('#')[0]};
  try{const r=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)});
    const j=await r.json().catch(()=>({}));
    if(!r.ok||j.success===false)throw new Error(j.message||('HTTP '+r.status));
    fire('lead_form_submit',{trip:val('f-trip')});
    const name=val('f-name').split(' ')[0];
    form.innerHTML=`<div class="full thanks" role="status"><div class="lab">Message sent</div><h3 style="font-size:32px;margin:10px 0 12px">Thank you, ${esc(name)}.</h3><p style="color:#cfc7b8">John has your enquiry and will reply to ${esc(data.email)}. If you'd like a quicker chat, message him on <a href="https://wa.me/26772544173" style="color:var(--gold)">WhatsApp</a>.</p></div>`;
  }catch(err){btn.disabled=false;btn.textContent=label;
    $('#sent').innerHTML='Sorry, that didn\'t send. Please try again, or email <a href="mailto:info@uniqueadventuresbotswana.com" style="color:var(--gold)">info@uniqueadventuresbotswana.com</a> or use WhatsApp.'}
});
$('#waSend').addEventListener('click',()=>{if(!ok())return;const u=`https://wa.me/26772544173?text=${encodeURIComponent('Hi John, quote request for Miss Elly:\n'+body())}`;fire('lead_form_whatsapp');const a=document.createElement('a');a.href=u;a.target='_blank';a.rel='noopener';document.body.appendChild(a);a.click();a.remove();
  $('#sent').textContent='WhatsApp should open with your message ready to send.'});
}

/* ---------- edit mode: add #edit to the address ---------- */
const startEdit=()=>{
  if(document.body.classList.contains('editing'))return;
  document.body.classList.add('editing');
  const st=document.createElement('style');
  st.textContent=`
  body.editing [data-ed]{outline:1px dashed rgba(168,149,106,.55);outline-offset:3px;cursor:text}
  body.editing [data-ed]:hover{outline:2px dashed #a8956a}
  body.editing [data-ed]:focus{outline:2px solid #e7c39c;background:rgba(231,195,156,.08)}
  body.editing [data-ed].chg{outline:2px solid #7f9a6a}
  body.editing img.edimg{cursor:copy}
  body.editing img.edimg:hover{outline:3px dashed #a8956a;outline-offset:-3px}
  body.editing img.chg{outline:3px solid #7f9a6a;outline-offset:-3px}
  .edbar{position:fixed;left:16px;bottom:16px;z-index:200;width:min(360px,calc(100vw - 32px));background:#f3eee2;color:#1c1a16;border:1px solid #c9bea3;box-shadow:0 10px 30px rgba(0,0,0,.35);font:14px/1.45 Inter,system-ui,sans-serif}
  .edbar header{display:flex;justify-content:space-between;align-items:center;padding:10px 14px;background:#1c1a16;color:#f3eee2}
  .edbar header b{font:italic 18px Newsreader,Georgia,serif;font-weight:400}
  .edbar .bd{padding:12px 14px;display:grid;gap:10px}
  .edbar p{margin:0;color:#4a443a;font-size:13px}
  .edbar .row{display:flex;gap:8px;flex-wrap:wrap}
  .edbar button{all:unset;box-sizing:border-box;cursor:pointer;min-height:40px;padding:0 14px;display:inline-flex;align-items:center;border:1px solid #1c1a16;font:600 12px Inter,sans-serif;letter-spacing:.08em;text-transform:uppercase}
  .edbar button.pri{background:#a8956a;border-color:#a8956a}
  .edbar button:focus-visible{outline:2px solid #c38c5c;outline-offset:2px}
  .edbar textarea{width:100%;min-height:140px;font:12px/1.4 ui-monospace,monospace;color:#1c1a16;background:#fff;border:1px solid #c9bea3;padding:8px}
  .edbar .min{all:unset;cursor:pointer;color:#f3eee2;font-size:20px;line-height:1;padding:4px 8px}
  .edbar.small .bd{display:none}
  @media(max-width:900px){.edbar{bottom:86px;left:10px}}`;
  document.head.appendChild(st);
  const changes=new Map();let n=0;
  const secName=el=>{const s=el.closest('section,header,footer');if(!s)return 'Page';const h=s.querySelector('h2,h1');return (s.id?'#'+s.id+' ':'')+(h?'“'+(h.dataset.orig||h.textContent.trim().replace(/\s+/g,' ')).slice(0,50)+'”':'')};
  const clean=t=>t.replace(/\s+/g,' ').trim();
  const SKIP='.top,.menu,.bottombar,form,svg,.lb,.edbar,.dots,.dest,#readout,.season';
  const mark=root=>{root.querySelectorAll('h1,h2,h3,p,li,blockquote,.lab,.btn,.price,.price small,.specs b,.specs span,.parts b,.parts .d,.gal b,.gal small,.card p,.who,.tagline,.lede,figcaption small,summary h3,.ans p,.steps p,.proof b,.proof div').forEach(el=>{
    if(el.closest(SKIP)||el.dataset.ed)return;
    if(el.querySelector('h1,h2,h3,p,li,blockquote,img'))return;
    el.dataset.ed=++n;el.setAttribute('contenteditable','true');el.spellcheck=true;el.dataset.orig=clean(el.textContent)})};
  mark(document);
  document.querySelectorAll('img').forEach(im=>{if(!im.closest('.top,.menu,.edbar,.lb'))im.classList.add('edimg')});
  const count=()=>{bar.querySelector('#edCount').textContent=changes.size?`${changes.size} change${changes.size>1?'s':''} so far`:'No changes yet'};
  document.addEventListener('focusout',e=>{const el=e.target.closest&&e.target.closest('[data-ed]');if(!el)return;const now=clean(el.textContent);
    if(now!==el.dataset.orig){changes.set('t'+el.dataset.ed,{type:'text',where:secName(el),tag:el.tagName.toLowerCase(),from:el.dataset.orig,to:now});el.classList.add('chg')}
    else{changes.delete('t'+el.dataset.ed);el.classList.remove('chg')}count()},true);
  document.addEventListener('keydown',e=>{const el=e.target.closest&&e.target.closest('[data-ed]');if(el&&e.key==='Enter'){e.preventDefault();el.blur()}},true);
  document.addEventListener('paste',e=>{const el=e.target.closest&&e.target.closest('[data-ed]');if(!el)return;e.preventDefault();const t=(e.clipboardData||window.clipboardData).getData('text');document.execCommand('insertText',false,t.replace(/\s+/g,' '))},true);
  const fileIn=document.createElement('input');fileIn.type='file';fileIn.accept='image/*';fileIn.style.display='none';document.body.appendChild(fileIn);let target=null;
  const pickFor=im=>{target=im;fileIn.value='';fileIn.click()};
  fileIn.addEventListener('change',()=>{const f=fileIn.files[0];if(!f||!target)return;const orig=target.dataset.origsrc||target.getAttribute('src');target.dataset.origsrc=orig;
    target.src=URL.createObjectURL(f);target.removeAttribute('loading');target.classList.add('chg');
    changes.set('i'+orig,{type:'image',where:secName(target),from:orig.replace(/^(\.\.\/)+/,''),alt:target.alt,to:f.name});count()});
  document.addEventListener('click',e=>{
    if(e.target.closest('.edbar'))return;
    const im=e.target.closest('img.edimg');
    if(im){e.preventDefault();e.stopPropagation();pickFor(im);return}
    const a=e.target.closest('a,button');
    if(a&&a.closest('[data-ed]')||a&&a.dataset.ed||a&&a.closest('.card,.gal,.tcard')){e.preventDefault();e.stopPropagation()}
    const sm=e.target.closest('summary');if(sm&&e.target.closest('[data-ed]'))e.preventDefault();
  },true);
  const bar=document.createElement('div');bar.className='edbar';bar.setAttribute('role','region');bar.setAttribute('aria-label','Edit mode');
  bar.innerHTML=`<header><b>Edit mode</b><button class="min" type="button" id="edMin" aria-label="Minimise">–</button></header><div class="bd">
   <p>Click any text to type over it. Click any photo to choose a replacement from your computer. Nothing is saved to the website: when you're done, copy your changes and paste them to Claude, attaching any new photos.</p>
   <p id="edCount" style="font-weight:600;color:#1c1a16">No changes yet</p>
   <div class="row"><button class="pri" type="button" id="edCopy">Copy my changes</button><button type="button" id="edHero">Swap hero photo</button></div>
   <div class="row"><button type="button" id="edNew">Show new text</button><button type="button" id="edReset">Start over</button></div>
   <textarea id="edOut" hidden aria-label="Your changes"></textarea></div>`;
  document.body.appendChild(bar);
  const summary=()=>{const L=[`Website changes for: ${document.title}`,`Page: ${(location.pathname.split('/').filter(p=>p&&p!=='index.html').slice(-1)[0]||'home page').replace('unique-adventures-botswana','home page')}`,''];let i=0;
    changes.forEach(c=>{i++;if(c.type==='text'){L.push(`${i}. TEXT in ${c.where} (${c.tag})`,`   FROM: ${c.from}`,`   TO:   ${c.to}`,'')}else{L.push(`${i}. PHOTO in ${c.where}`,`   REPLACE: ${c.from}${c.alt?` (“${c.alt}”)`:''}`,`   WITH:    ${c.to}  ← please attach this photo`,'')}});
    if(!i)L.push('(no changes)');return L.join('\n')};
  const out=bar.querySelector('#edOut');
  bar.querySelector('#edCopy').addEventListener('click',async()=>{document.activeElement&&document.activeElement.blur&&document.activeElement.blur();const t=summary();out.hidden=false;out.value=t;
    try{await navigator.clipboard.writeText(t);bar.querySelector('#edCount').textContent='Copied! Paste it into your chat with Claude.'}catch(err){out.select();bar.querySelector('#edCount').textContent='Select the text below and copy it (Ctrl+C).'}});
  bar.querySelector('#edNew').addEventListener('click',()=>{out.hidden=!out.hidden;out.value=summary()});
  bar.querySelector('#edHero').addEventListener('click',()=>{const imgs=[...document.querySelectorAll('#slides img')];if(!imgs.length)return;const i=window.UA_heroIndex?window.UA_heroIndex():0;pickFor(imgs[i])});
  bar.querySelector('#edReset').addEventListener('click',()=>{location.reload()});
  bar.querySelector('#edMin').addEventListener('click',()=>{bar.classList.toggle('small');bar.querySelector('#edMin').textContent=bar.classList.contains('small')?'+':'–'});
  if(innerWidth<600){bar.classList.add('small');bar.querySelector('#edMin').textContent='+'}
  // content rebuilt by scripts (map readout etc.) is skipped; FAQ answers: open details so they can be edited
  document.querySelectorAll('details').forEach(d=>d.open=true);
};
if(location.hash==='#edit')startEdit();
addEventListener('hashchange',()=>{if(location.hash==='#edit')startEdit()});
}
