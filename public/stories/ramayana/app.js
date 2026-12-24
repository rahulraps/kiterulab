(()=>{
const $=s=>document.querySelector(s),q=new URLSearchParams(location.search),TEST=q.has('t');
let L=0; try{L=+(localStorage.getItem('rmL')||0)}catch(e){}
if(q.has('hi'))L=1;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k;
/* phase 1 is written by hand; phases 2 to 12 are described in story.js */
const ONE={beats:BEATS,gates:[9.9,27.6],end:37.4,scenes:SCENES,ch:[],fx:[]};PD[1]=ONE;
let PH=1,D=ONE,END=37.4,GATES=ONE.gates,BE=BEATS,ANS=[],keep=0;const NP=12,num=n=>L?'एक,दो,तीन,चार,पाँच,छह,सात,आठ,नौ,दस,ग्यारह,बारह'.split(',')[n-1]:'one,two,three,four,five,six,seven,eight,nine,ten,eleven,twelve'.split(',')[n-1];
const ORD='पहला,दूसरा,तीसरा,चौथा,पाँचवाँ,छठा,सातवाँ,आठवाँ,नौवाँ,दसवाँ,ग्यारहवाँ,बारहवाँ'.split(',');const phName=n=>(L?ORD[n-1]+' पड़ाव: ':'Phase '+num(n)+': ')+PHASES[n-1][L];
let gate=TEST?9:0,sawHuman=false,named=new Set(),immortalAsked=false,shareStep=0,entered=false;

/* ---------- text ---------- */
const T=k=>TX[k][L],HTML=e=>{document.querySelectorAll('[data-t]').forEach(e=>e.textContent=T(e.dataset.t));document.querySelectorAll('[data-h]').forEach(e=>e.innerHTML=T(e.dataset.h))};
const lab=(id,k)=>{const e=$(id);e.setAttribute('aria-label',T(k));e.title=T(k)};
function text(){document.documentElement.lang=L?'hi':'en';HTML();$('#lang').setAttribute('aria-checked',!!L);
 sndText();playText();lab('#nx','nextb');lab('#mapb','map');lab('#close','close');boonUI();shareUI();endUI();askUI();$('#mapp').textContent=phName(PH);titleUI();
 $('#phases').innerHTML=PHASES.map((p,i)=>{const go=`<button data-ph="${i+1}" aria-label="${phName(i+1)}"></button>`;return`<li${i+1==PH?' class="now"':''} style="--im:url(img/c${i+1}.jpg)"><i>${i+1}</i>${i+1==PH?`<em>${T('here')}</em>`:''}<b>${p[L]}</b><span>${p[2+L]}</span>${go}</li>`}).join('');
 $('#scenes').innerHTML=D.scenes.map((s,i)=>`<button class="sc" data-go="${i}" style="background-image:url(img/t${PH}_${i+1}.jpg)"><span>${s[2+L]}</span></button>`).join('');capKey=null}
/* jump straight to a scene, with the choices before it already made */
function jump(i){const[t,g]=D.scenes[i];closeMap(1);if(!entered)enter(true);hush();gl=null;
 document.body.classList.add('jump');setTimeout(()=>{setAt(t,g);document.body.classList.remove('jump')},RM?0:360)}
function setAt(t,g){gl=null;gate=g;reply='';immortalAsked=PH==1&&g>0;named.clear();if(immortalAsked)for(let k=0;k<6;k++)named.add(k);shareStep=PH==1&&g>1?4:0;ANS=D.ch.map((c,i)=>i<g?{p:1,ps:1,n:9,done:1,at:0}:{p:0,ps:0,n:0,at:0});
 boonUI();shareUI();askUI();endUI();size();scrollTo(0,t*U());cur=tgt=pt=t;pf=0;relit.fill(g>0?1:0);spoken=null;lastOn='';SHEETS.forEach(x=>$('#'+x).classList.remove('on'));auto=true;playText()}
const SHEETS=['boon','share','ask','end'];
function setPhase(n){PH=n;D=PD[n];END=D.end;GATES=D.gates;BE=D.beats;stops=mkStops();VT=n==1?VC:D.segs.slice(0,-1).map((g,i)=>[g.b,FOGN[D.segs[i+1].k]||[.05,.04,.035]]);sawHuman=false;
 try{localStorage.setItem('rmP',n)}catch(e){}try{history.replaceState(null,'',location.pathname+location.search+(n>1?'#phase-'+n:''))}catch(e){}}
/* move to another phase: the scene fades, its pictures arrive, and the story begins */
let busy=0;async function go(n,i=0){if(busy)return;busy=1;closeMap(1);if(!entered)enter(true,1);hush();gl=null;document.body.classList.add('jump');$('#dock').classList.add('away');SHEETS.forEach(x=>$('#'+x).classList.remove('on'));lastOn='';wait=1;
 const slow=setTimeout(()=>{$('#ld b').textContent=phName(n);$('#ld').classList.remove('away')},350);await new Promise(f=>setTimeout(f,RM?0:380));
 setPhase(n);text();try{await load(n,1)}catch(e){console.error(e)}
 clearTimeout(slow);$('#ld').classList.add('away');const[t,g]=D.scenes[i];setAt(i?t:0,g);wait=0;busy=0;document.body.classList.remove('jump');if(!i)glide(n==1?.9:.75,1800)}
const sceneAt=t=>{let k=0;D.scenes.forEach((s,i)=>{if(t>=s[0]-(PH==1&&i!=1?1.3:.5))k=i});return k};
function titleUI(){$('#lt').textContent=PH==1?T('intro'):phName(PH);$('#ent').textContent=T(PH==1?'enter':'cont');$('#ld b').textContent=phName(PH)}
function endUI(){const e=D.e,h=x=>x[L];$('#endh').textContent=e?h(e.q):T(sawHuman?'endh2':'endh');$('#endp').textContent=e?h(e.p):T('endp');$('#enda').innerHTML=e?`<b>${L?'आज:':'Today:'}</b> ${h(e.a)}`:T('enda');$('#endmap').textContent=PH<NP?(L?'आगे: ':'Next: ')+PHASES[PH][L]:T('all')}
$('#lang').onclick=()=>{L=1-L;try{localStorage.setItem('rmL',L)}catch(e){}hush();text();spoken=null};
document.querySelectorAll('.glass').forEach(g=>g.addEventListener('pointermove',e=>{const r=g.getBoundingClientRect();g.style.setProperty('--gx',e.clientX-r.left+'px');g.style.setProperty('--gy',e.clientY-r.top+'px')}));
$('#brand').onclick=e=>{if(!window.STORIES_HOME){e.preventDefault();return}};if(window.STORIES_HOME)$('#brand').href=window.STORIES_HOME;

/* ---------- caption dock ---------- */
let capKey=null,capW=[];const capEl=$('#cap'),probe=document.createElement('p');
function caption(key,html,big,cls){if(key===capKey)return;capKey=key;
 if(!html){capEl.style.setProperty('--w','0px');capEl.style.height='';capW=[];capEl.innerHTML='';return}
 capEl.classList.toggle('big',!!big);const max=Math.min(big?560:640,innerWidth-24-16-2*$('#play').offsetWidth-8);
 capEl.innerHTML=`<p class="${cls||''}">${html}</p>`;const p=capEl.firstChild;p.style.cssText='position:absolute;visibility:hidden;width:max-content;max-width:'+max+'px;text-wrap:wrap';const w=Math.ceil(Math.min(max,p.getBoundingClientRect().width))+2;p.style.cssText='';
 capEl.style.setProperty('--w',w+'px');capW=[...capEl.querySelectorAll('w')]}
const words=(s,o=0)=>s.split(' ').map((w,i)=>`<w style="--i:${i+o}">${w} </w>`).join('');
function sayCap(i){const b=BE[i],big=b[2].includes('big');caption('b'+i+L,big?`<b>${words(b[3+L])}</b><span class="sm">${words(b[5+L],2)}</span>`:words(b[3+L]),big);if(!capW.length)return}
function light(k){let n=0,tot=0;const len=capW.map(w=>tot+=w.textContent.length+2);capW.forEach((w,i)=>w.classList.toggle('on',(i?len[i-1]:0)<=k*tot+.01))}

/* ---------- who is speaking ---------- */
const ring=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''),FL='c3.2 4.4 4 6.4 4 8.4a4 4 0 0 1-8 0c0-2 .8-4 4-8.4z';
const EMB={n:`<path class="f" d="M24 7${FL}"/><path d="M9 27h30c-1 8-7 12-15 12S10 35 9 27zM18 42h12"/>`,
 b:`<g class="t">${ring(8,i=>`<path transform="rotate(${i*45} 24 24)" d="M24 5c4 5 4 9 0 13-4-4-4-8 0-13z"/>`)}</g><circle class="p" cx="24" cy="24" r="4.6" style="fill:#ffd89c"/>`,
 r:ring(10,i=>`<g transform="rotate(${-85+i*18.9} 24 34)"><path class="f" d="M24 12c1.9 2.8 2.4 4 2.4 5.2a2.4 2.4 0 0 1-4.8 0c0-1.2.5-2.4 2.4-5.2z"/></g>`)+'<path d="M12 40h24"/>',
 g:[[24,14,6],[12,31,4.6],[36,31,4.6]].map(([x,y,k])=>`<g class="p"><circle cx="${x}" cy="${y}" r="${k*.42}" style="fill:#ffd89c"/>${ring(8,i=>`<path transform="rotate(${i*45} ${x} ${y})" d="M${x} ${y-k*.8}v${-k*.75}"/>`)}</g>`).join(''),
 k:`<circle class="p" cx="24" cy="24" r="8" style="fill:#ffc36d"/><g class="t">${ring(12,i=>`<path transform="rotate(${i*30} 24 24)" d="M24 11.5V${i%2?7:4}"/>`)}</g>`,
 m:`<path d="M10 25h28c0 9-6 13-14 13s-14-4-14-13zM19 42h10"/><g class="p">${ring(5,i=>`<path transform="rotate(${-50+i*25} 24 25)" d="M24 19V8"/>`)}</g>`,
 R:`<path d="M15 6c17 5 17 31 0 36M15 6v36"/><g class="p"><path d="M9 24h29M33 19l6 5-6 5M9 24l-3-3M9 24l-3 3"/></g>`,
 s:`<g class="p"><path d="M24 11c5 6 5 13 0 20-5-7-5-14 0-20z" style="fill:#ffc36d"/><path d="M13 16c7 2 10 8 11 15-8 0-13-6-11-15zM35 16c-7 2-10 8-11 15 8 0 13-6 11-15zM6 26c7-2 13 1 18 5-6 4-14 3-18-5zM42 26c-7-2-13 1-18 5 6 4 14 3 18-5z"/></g><path d="M14 40h20"/>`,
 l:`<g class="p"><path d="M12 40 36 12M29 12h7v7M10 42l1-6M12 40l-6 1M36 40 12 12M19 12h-7v7M38 42l-1-6M36 40l6 1"/></g>`,
 h:`<g class="p"><circle cx="33" cy="14" r="8" style="fill:#ffc36d"/><path d="M27.5 19.5 11 37M33 6V3M41 14h3M8 34l6 6"/></g>`,
 v:`<path d="M15 20h18l3 12c0 7-6 9-12 9s-12-2-12-9zM18 20v-5h12v5M17 15c0-10 14-10 14 0"/><circle class="p" cx="24" cy="31" r="3" style="fill:#ffd89c"/>`,
 j:`<path d="M6 16c12-2 18 4 20 14l10 8H22l-5-9M26 30 40 10"/><circle class="p" cx="40" cy="9" r="2.5" style="fill:#ffd89c"/>`,
 kk:`<path d="M8 16l8 8 8-14 8 14 8-8-3 20H11z"/><circle class="p" cx="24" cy="29" r="3.5" style="fill:#ffc36d"/>`,
 mt:`<path class="p" d="M31 8a17 17 0 1 0 8 25A15 15 0 0 1 31 8z"/>`,
 bh:`<g class="p"><path d="M13 8c6 0 7 6 6 13s-1 18-6 18-6-10-6-18 1-13 6-13zM35 8c6 0 6 5 6 13s-1 18-6 18-5-11-6-18 0-13 6-13z"/><circle cx="13" cy="15" r="2" style="fill:#ffd89c"/><circle cx="35" cy="15" r="2" style="fill:#ffd89c"/></g>`,
 gu:`<path d="M5 26c8 4 30 4 38 0-3 8-9 11-19 11S8 34 5 26zM6 43c4-3 8 3 12 0s8 3 12 0 8 3 12 0"/><path class="p" d="M24 26V8l11 13z"/>`,
 mr:`<path d="M24 42c-6-3-8-9-7-15h14c1 6-1 12-7 15z"/><path class="p" d="M19 27C10 25 8 17 9 8M12 18c-4 0-6-3-7-6M29 27c9-2 11-10 10-19M36 18c4 0 6-3 7-6"/>`,
 ja:`<path class="p" d="M24 30C16 14 9 12 3 13c2 10 9 16 21 17 12-1 19-7 21-17-6-1-13 1-21 17zM24 30v11M20 38l4 4 4-4"/>`,
 sh:`<path d="M7 26h34c0 9-7 14-17 14S7 35 7 26z"/><g class="p">${[[16,20],[24,17],[32,20],[20,12],[28,12]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" style="fill:#ffc36d"/>`).join('')}</g>`,
 vl:`<g class="t">${ring(12,i=>`<circle cx="24" cy="8" r="3" transform="rotate(${i*30} 24 24)"/>`)}</g><circle class="p" cx="24" cy="24" r="5" style="fill:#ffc36d"/>`,
 jb:`<path d="M4 40 18 16l7 11 5-7 14 20z"/><circle class="p" cx="33" cy="10" r="3.5" style="fill:#ffd89c"/>`,
 vb:`<path d="M24 6v34M12 40h24M10 13h28M10 13 4 27h12zM38 13l-6 14h12z"/><circle class="p" cx="24" cy="10" r="3" style="fill:#ffc36d"/>`,
 oc:`<g class="p">${[14,24,34].map(y=>`<path d="M4 ${y}c5-6 9-6 13 0s9 6 13 0 9-6 14 0"/>`).join('')}</g>`,
 su:`<path d="M6 40 24 10l18 30z"/><path d="M17 40c0-10 14-10 14 0"/><circle class="p" cx="24" cy="23" r="3" style="fill:#ffd89c"/>`,
 an:`<path d="M12 43V6"/><path class="p" d="M12 8c10-5 16 5 28 0-4 6-4 9 0 15-12 5-18-5-28 0z" style="fill:#ffc36d"/>`,
 ku:`<ellipse cx="24" cy="13" rx="15" ry="6"/><path d="M9 13v20c0 8 30 8 30 0V13M9 20l10 18 5-19 5 19 10-18"/><ellipse class="p" cx="24" cy="13" rx="6" ry="2.2" style="fill:#ffc36d"/>`,
 ma:`<circle cx="24" cy="24" r="17"/><g class="t">${ring(8,i=>`<path transform="rotate(${i*45} 24 24)" d="M24 20V7"/>`)}</g><circle class="p" cx="24" cy="24" r="4" style="fill:#ffc36d"/>`,
 ag:`<path class="f" d="M24 4c10 11 14 18 14 26a14 14 0 0 1-28 0c0-5 3-9 6-12 1 4 2 5 4 6 1-7 1-13 4-20z"/>`,
 ct:`<path d="M6 40V22l9-8 9 8v18M24 40V26l9-7 9 7v14M4 40h40"/><path class="p" d="M13 40v-9h5v9M31 40v-7h5v7" style="fill:#ffc36d"/>`,
 lk:`<path d="M10 40 38 10"/><circle cx="13" cy="37" r="7.5"/><circle class="p" cx="35" cy="13" r="5.5" style="fill:#ffc36d"/><path d="M17 40 41 14M9 31 32 7"/>`};
let line=null,wk='',lv=0;
function who(){const el=$('#who'),c=line&&CAST[L?'hi':'en'][line],go=vo||voEnd;let k='';if(c&&go){const f=vo?(vo.duration?vo.currentTime/vo.duration:0):(performance.now()-voT)/voDur;for(const x of c)if(f>=x[1]-.004)k=x[0];
  const e=vo&&LOUD[L?'hi':'en'][line];lv+=((e?(+e[Math.floor(vo.currentTime*12)]||0)/9:.35+.25*Math.sin(performance.now()/260))-lv)*(RM?.05:.3)}else lv*=.9;
 el.style.setProperty('--lv',lv.toFixed(3));el.classList.toggle('away',!k||map.classList.contains('on'));if(k){if(k+L!==wk){wk=k+L;el.querySelector('span').innerHTML=`<svg viewBox="0 0 48 48">${EMB[k]}</svg>`;el.querySelector('b').textContent=WHO[k][L]}
  const h=document.querySelector('.sheet.on')||$('#dock');el.style.bottom=innerHeight-h.offsetTop+12+'px'}}

/* ---------- voice ---------- */
let auto=true,spoken=null,vo=null,voT=0,voDur=1,voEnd=null,voMute=0;
function hush(){clearTimeout(voMute);if(vo){const a=vo;vo=null;a.onended=null;a.pause()}voEnd=null;if(ch.duck)ch.duck.gain.setTargetAtTime(1,AC.currentTime,.4)}
function say(id,txt,done){hush();line=id;voT=performance.now();voEnd=done||null;const dur=900+txt.length*(L?78:62);voDur=dur;
 const fin=()=>{light(1);const d=voEnd;voEnd=null;vo=null;if(ch.duck)ch.duck.gain.setTargetAtTime(1,AC.currentTime,.6);d&&d()};
 if(on){const a=new Audio(`voice/${L?'hi':'en'}/${id}.mp3`);vo=a;a.volume=1;a.onended=fin;a.onerror=()=>{if(vo===a){vo=null;voMute=setTimeout(fin,dur)}};a.play().then(()=>{if(ch.duck)ch.duck.gain.setTargetAtTime(.38,AC.currentTime,.25)}).catch(()=>{if(vo===a){vo=null;voMute=setTimeout(fin,dur)}})}else voMute=setTimeout(fin,dur)}
const voK=()=>vo?(vo.duration?vo.currentTime/vo.duration*1.06:0):voEnd?(performance.now()-voT)/voDur:1;
function playText(){lab('#play',auto?'pauseb':'playb');$('#pp').setAttribute('d',auto?'M7 5.2h3.4v13.6H7zM13.6 5.2H17v13.6h-3.4z':'M8 4.9v14.2c0 .7.8 1.1 1.4.7l10.4-7.1c.5-.3.5-1.1 0-1.4L9.4 4.2C8.8 3.8 8 4.2 8 4.9z')}
$('#play').onclick=()=>{auto=!auto;playText();if(!auto){gl=null;if(vo)vo.pause();clearTimeout(voMute)}else if(vo)vo.play();else{spoken=null;if(!beatAt(tgt))next()}};
$('#nx').onclick=()=>next();
function beatAt(t){for(let i=BE.length-1;i>=0;i--){const b=BE[i];if(t>=b[0]&&t<b[1]+.33)return i+1}return 0}

/* ---------- choices ---------- */
function sub(el,k,said){el.textContent=T(k);el.classList.remove('said');if(said){void el.offsetWidth;el.classList.add('said')}}
let reply='';
function boonUI(){const n=$('#names');$('#boonq').textContent=T(immortalAsked?'boon1':'boon0');sub($('#boons'),reply||(immortalAsked?'boon1s':'boon0s'),!!reply);n.innerHTML='';
 if(!immortalAsked){const b=document.createElement('button');b.className='nm';b.textContent=T('never');b.onclick=()=>{immortalAsked=true;bell(98);boonUI();say('boon1',T('boon1'));$('#names button').focus({preventScroll:true})};n.append(b)}
 else NAMES.forEach((x,i)=>{const b=document.createElement('button');b.className='nm';b.textContent=x[L];b.setAttribute('aria-pressed',named.has(i));b.onclick=()=>{if(named.has(i))return;named.add(i);b.setAttribute('aria-pressed','true');bell([130.8,146.8,164.8,196,220,261.6][named.size-1]);reply=named.size==6?'r2':'r1';sub($('#boons'),reply,1);if(named.size==6)say('r2',T('r2'));seal()};n.append(b)});
 $('#human').style.display=immortalAsked?'':'none';$('#human').textContent=T('human');$('#boongo').textContent=T('seal');seal()}
function seal(){const g=$('#boongo'),r=named.size==6;if(r&&g.classList.contains('wait'))g.classList.add('pop');g.classList.toggle('wait',!r)}
$('#human').onclick=()=>{sawHuman=true;reply='humanr';sub($('#boons'),reply,1);$('#endh').textContent=T('endh2');thud();say('humanr',T('humanr'))};
$('#boongo').onclick=()=>pass(0,12.9);
const ORDER=[0,1,2,1],GAVE=[['½'],['¼','⅛'],['⅛']];
function shareUI(){$('#shq').textContent=T('shq');sub($('#shr'),'sh'+shareStep,shareStep>0);const g=$('#shgo');g.textContent=T('shgo');if(shareStep>3&&g.classList.contains('wait'))g.classList.add('pop');g.classList.toggle('wait',shareStep<4);$('#shrow').style.display=shareStep<4?'none':'';
 $('#bar').querySelectorAll('i').forEach((e,i)=>e.classList.toggle('gone',i<shareStep));
 const w=$('#queens');w.innerHTML='';QUEENS.forEach((x,i)=>{const got=ORDER.slice(0,shareStep).filter(o=>o==i).length,b=document.createElement('button');b.className='q'+(ORDER[shareStep]===i?' next':'');b.disabled=ORDER[shareStep]!==i;
  b.innerHTML=`<b>${x[L]}</b><span>${GAVE[i].slice(0,got).join(' + ')||'&nbsp;'}</span>${got==GAVE[i].length?`<em>${x[2].map(s=>s[L]).join(', ')}</em>`:''}`;
  b.onclick=()=>{shareStep++;bell([196,220,261.6,293.7][shareStep-1]);shareUI();say('sh'+shareStep,T('sh'+shareStep));const nx=$('.q.next')||$('#shgo');nx.focus({preventScroll:true})};w.append(b)})}
$('#shgo').onclick=()=>pass(1,30.8);
/* ---------- choices in phases 2 to 12 ---------- */
const askI=()=>D.ch.length?Math.min(gate,D.ch.length-1):-1;
function answer(i,txt,id,cb){const a=ANS[i];a.rep=txt;const e=$('#asks');e.textContent=txt;e.classList.remove('said');void e.offsetWidth;e.classList.add('said');say(id,txt,cb)}
function askUI(){const i=askI();if(i<0)return;const c=D.ch[i],a=ANS[i]||(ANS[i]={p:0,ps:0,n:0,at:0}),w=$('#asko'),g=$('#askgo');$('#askq').textContent=c.q[L];$('#asks').textContent=a.rep!=null?a.rep:c.s[L];w.innerHTML='';
 const mk=(t,f,cl='nm')=>{const b=document.createElement('button');b.className=cl;b.textContent=t;if(f)b.onclick=f;w.append(b);return b};
 const fin=()=>{a.done=1;ready()},ready=()=>{const was=g.classList.contains('wait');g.classList.toggle('wait',!a.done);if(a.done&&was)g.classList.add('pop')};
 if(c.kind=='pick')c.o.forEach((o,k)=>{const b=mk(o[L],()=>{a.sel=k;w.querySelectorAll('button').forEach((x,j)=>x.setAttribute('aria-pressed',j==k));if(c.need==null||c.need===k){a.p=1;burst(c.fx);fin()}bell(k==c.need?196:146.8);answer(i,o[2+L],c.id+'r'+k)});b.setAttribute('aria-pressed',a.sel===k)});
 if(c.kind=='seq'&&!a.done){const o=c.o[a.n];if(o)mk(o[L],()=>{const k=a.n++;a.p=a.n/c.o.length;a.at=performance.now();if(c.snd)thud();else bell([146.8,130.8,110,98,196][k]);if(c.relight&&a.n==c.o.length)burst(c.fx);answer(i,o[2+L],c.id+'r'+k);if(a.n==c.o.length)a.done=1;askUI();const f=w.querySelector('button');f?f.focus({preventScroll:true}):g.focus({preventScroll:true})},'nm next');
  if(c.stop&&a.n>0&&a.n<c.o.length)mk(c.stop[L],()=>{a.done=1;answer(i,c.stop[2+L],c.id+'s');askUI();g.focus({preventScroll:true})})}
 if(c.kind=='hold'&&!a.done){const b=mk(c.o[0][L],null,'nm next holdb');a.finish=()=>{a.done=1;a.hold=0;a.p=1;burst(c.fx);thud();answer(i,c.o[0][2+L],c.id+'r0');askUI();g.focus({preventScroll:true})};
  const dn=e=>{if(e.type=='keydown'&&!['Enter',' '].includes(e.key))return;e.preventDefault();if(!a.hold){a.hold=1;if(on)string(65.4,AC.currentTime,.16)}},up=()=>{a.hold=0};b.addEventListener('pointerdown',dn);b.addEventListener('keydown',dn);['pointerup','pointerleave','pointercancel','keyup','blur'].forEach(x=>b.addEventListener(x,up));b.addEventListener('contextmenu',e=>e.preventDefault());b.addEventListener('click',e=>{if(e.detail===0&&!a.hold)a.auto=1})}
 g.textContent=c.go[L];ready()}
$('#askgo').onclick=()=>{const i=askI();ANS[i].p=1;ANS[i].n=9;const t=stops.find(x=>x>GATES[i]+.3)??END;hush();auto=true;playText();gate=i+1;size();glide(t,2600);setTimeout(askUI,900)};
function tickAsk(dt){ANS.forEach((a,i)=>{const c=D.ch[i];if(c.kind=='hold'&&!a.done){a.p=cl(a.p+(a.hold||a.auto?dt/2300:-dt/1500));const b=document.querySelector('.holdb');if(b&&i==gate)b.style.setProperty('--h',a.p);if(a.p>=1)a.finish()}a.ps+=(a.p-a.ps)*(1-Math.exp(-dt/(c.kind=='hold'?90:420)))})}
let flashT=-9;function burst(k){if(!k)return;const n=performance.now()/1000;if(k=='bolt'){flashT=n;boom()}else if(k=='thud')thud();else{const e=$('#flash');e.classList.remove('go');void e.offsetWidth;e.classList.add('go');thud();bell(98)}}
function pass(i,to){hush();auto=true;playText();gate=Math.max(gate,i+1);size();glide(to,3000)}
$('#again').onclick=()=>{hush();sawHuman=false;setAt(0,0);text();glide(PH==1?.9:.75,1200)};
const map=$('#map');let back;map.addEventListener('click',e=>{const b=e.target.closest('[data-go]'),h=e.target.closest('[data-ph]');if(b)jump(+b.dataset.go);if(h)go(+h.dataset.ph)});const openMap=e=>{back=e.currentTarget;setTimeout(()=>{const n=$('#phases .now'),u=$('#phases');if(n)u.scrollLeft=n.offsetLeft-u.offsetLeft-22},30);const k=entered?sceneAt(cur):-1;document.querySelectorAll('.sc').forEach((b,i)=>i==k?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));map.classList.add('on');$('#scrim').classList.add('on');$('#close').focus({preventScroll:true});if(vo)vo.pause()},closeMap=j=>{map.classList.remove('on');$('#scrim').classList.remove('on');back&&back.focus({preventScroll:true});if(j===1)return;if(vo&&auto)vo.play();else if(auto&&!lastOn&&!voEnd)spoken=null};
$('#mapb').onclick=openMap;$('#endmap').onclick=()=>go(PH<NP?PH+1:1);$('#close').onclick=closeMap;$('#scrim').onclick=closeMap;
addEventListener('keydown',e=>{if(map.classList.contains('on')){if(e.key=='Escape')closeMap();if(e.key=='Tab'){const f=[...map.querySelectorAll('button,a')],a=f.indexOf(document.activeElement);if(e.shiftKey?a<=0:a==f.length-1){e.preventDefault();f[e.shiftKey?f.length-1:0].focus()}}return}
 if(!entered||e.target.closest('button')&&(e.key==' '||e.key=='Enter'))return;if(['ArrowDown','ArrowRight','PageDown'].includes(e.key)){e.preventDefault();next()}if(e.key==' '){e.preventDefault();$('#play').click()}if(['ArrowUp','ArrowLeft','PageUp'].includes(e.key)){e.preventDefault();prev()}});

/* ---------- scroll = time ---------- */
const U=()=>innerHeight*.62; let cur=0,tgt=0,gl=null;
const maxT=()=>gate<GATES.length?GATES[gate]:END;
function size(){$('#tall').style.height=(maxT()*U()+innerHeight)+'px'}
function glide(to,ms=1900){to=Math.min(to,maxT());gl={a:scrollY,b:to*U(),s:performance.now(),ms:RM?1:ms}}
const mkStops=()=>[...BE.map(b=>(b[0]+b[1])/2),...GATES,END].sort((a,b)=>a-b);let stops=mkStops();
function next(){const s=stops.find(s=>s>tgt+.25);if(s!=null)glide(s,Math.max(1500,(s-tgt)*(PH==1&&tgt<5&&s>7?1500:950)))}
function prev(){const s=[...stops].reverse().find(s=>s<tgt-.25);glide(s??0,1400)}
['wheel','touchstart'].forEach(e=>addEventListener(e,()=>gl=null,{passive:true}));
$('#c').style.pointerEvents='auto';let dn=null;addEventListener('pointerdown',e=>dn=[e.clientX,e.clientY,scrollY]);
addEventListener('click',e=>{if(!entered||e.target.closest('button,a,.glass,#scrim,#load')||!dn)return;if(Math.hypot(e.clientX-dn[0],e.clientY-dn[1])<8&&Math.abs(scrollY-dn[2])<4)next()});
addEventListener('resize',()=>{const t=tgt;size();scrollTo(0,t*U());fit()});
let mx=0,my=0,cx=0,cy=0;addEventListener('pointermove',e=>{if(e.pointerType!='touch'){mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1}});

/* ---------- renderer ---------- */
const cv=$('#c'),gl2=cv.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'});const G=gl2;
const SC={fires:{p:['base',...Array.from({length:10},(_,i)=>'f'+i),'br'],near:3,far:900,cam:[[0,-9.6,2.55],[0,6,1.55],62],sea:-99},
 lanka:{p:['night','lamps','dusk'],near:12,far:1200,cam:[[-10,-118,10],[0,120,37],50],sea:0},
 yajna:{p:['base','fire','god'],near:2.5,far:120,cam:[[.25,-3.2,2.05],[0,9.5,2.5],64],sea:-99},
 ayodhya:{p:['night','lamps','dawn'],near:4,far:900,cam:[[0,-15,4.2],[0,60,16.5],58],sea:0}};
const FI=Array.from({length:10},(_,i)=>{const a=(-43+86*i/9)*Math.PI/180;return[10.4*Math.sin(a),-1.5+10.4*Math.cos(a)*.92,.6]});
SC.fires.fl=FI.map(p=>[...p,1.5]);SC.yajna.fl=[[0,9.2,1.12,2.7],[-2.6,7.2,1.42,.42],[2.6,7.2,1.42,.42],[-2.7,11.3,1.42,.42],[2.7,11.3,1.42,.42]];SC.lanka.fl=[];SC.ayodhya.fl=[];
for(const k in SCN)SC[k]={...SCN[k],sea:{ganga:0,ganga2:0,kish:-.05,shore:0,setu:0}[k]??-99};
SC.lanka.fl=[[-30,138,20],[16,132,18],[52,142,17],[-62,150,17],[2,150,20],[34,162,17],[-20,168,18],[80,168,14],[-88,172,13],[-46,136,14],[66,134,13]].map(([x,y,z])=>{const t=Math.max(0,1-(x/118)**2-((y-190)/80)**2);return[x,y,24*Math.min(1,3.2*t)+56*t**1.5+5,z]});
const FOGN={ayodhya:[.10,.08,.08],yajna:[.07,.045,.03],lanka:[.05,.04,.06],fires:[.03,.025,.03],forest:[.035,.045,.035],bow:[.10,.07,.045],chamber:[.05,.035,.03],ganga:[.06,.07,.10],ganga2:[.09,.07,.08],hut:[.10,.09,.07],hut2:[.11,.10,.07],hut3:[.12,.08,.055],hut4:[.04,.045,.06],paduka:[.08,.055,.035],kish:[.10,.08,.07],shore:[.13,.13,.13],ashoka:[.025,.035,.04],sabha:[.05,.028,.02],setu:[.09,.11,.14],field:[.10,.065,.045],field2:[.10,.07,.055],herbs:[.05,.07,.10],sky:[.26,.16,.12]};
const NOI=`float h(vec2 p){uvec2 q=uvec2(ivec2(floor(p)))*uvec2(1597334677u,3812015801u);uint m=(q.x^q.y)*1597334677u;m^=m>>15;m*=2246822519u;m^=m>>13;return float(m>>8)/16777216.;}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.03+17.;a*=.5;}return s;}`;
const VS=`#version 300 es
precision highp float;in vec2 a;uniform sampler2D Z;uniform vec2 tn,nf;uniform vec3 mv;uniform vec2 rot;uniform vec4 pr;out vec2 uv;out float zz;out vec3 vp;
void main(){uv=a;float d=textureLod(Z,vec2(a.x,1.-a.y),0.).r;zz=d;float D=1./mix(1./nf.y,1./nf.x,d);vec3 p=vec3((a*2.-1.)*tn*D,-D);vp=p;p-=mv;p.xz=mat2(cos(rot.x),sin(rot.x),-sin(rot.x),cos(rot.x))*p.xz;p.yz=mat2(cos(rot.y),sin(rot.y),-sin(rot.y),cos(rot.y))*p.yz;float w=-p.z;gl_Position=vec4(p.xy*pr.xy+pr.zw*w,(w*(3000.+.1)-2.*3000.*.1)/(3000.-.1),w);}`;
const FS=(N)=>`#version 300 es
precision highp float;precision highp int;in vec2 uv;in float zz;in vec3 vp;out vec4 o;uniform sampler2D ${Array.from({length:N},(_,i)=>'P'+i).join(',')};uniform vec3 W[${N}];uniform float t,fogA,lampF,wz,fcap;uniform vec3 fogC,cu,cw;uniform vec2 nf;
${NOI}
vec3 aces(vec3 x){x*=.92;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec2 u=vec2(uv.x,1.-uv.y);float D=1./mix(1./nf.y,1./nf.x,zz);
float hz=dot(vp,cu)+cw.z;float sea=wz>-50.?(1.-smoothstep(.15,.9+D*.012,abs(hz)))*step(.004,1./D)*smoothstep(.0,.03,-dot(normalize(vp),cu)):0.;
if(sea>.01){float k=clamp(D*.02,.35,5.);vec2 w=vec2(vp.x/k*.12,D/k*.42);u+=sea*vec2((n(w*1.7+vec2(t*.22,t*.35))-.5)*.0042,(n(w*2.6+vec2(-t*.3,t*.55))-.5)*.0062);}
vec3 c=vec3(0);
${Array.from({length:N},(_,i)=>`c+=texture(P${i},u).rgb*W[${i}]${''}*(${i}==1&&lampF>0.?mix(1.,.72+.56*n(uv*vec2(210.,130.)+vec2(0.,t*1.6)),lampF):1.);`).join('\n')}
float f=1.-exp(-D*fogA);f*=.75+.5*fb(uv*vec2(3.,6.)+vec2(t*.03,0.));c=mix(c,fogC,clamp(f,0.,fcap));
c=aces(c);o=vec4(pow(c,vec3(1./2.2)),1.);}`;
const VF=`#version 300 es
precision highp float;in vec2 a;uniform vec3 P;uniform vec2 S;uniform vec3 mv;uniform vec2 rot;uniform vec4 pr;out vec2 q;void main(){q=a*2.-1.;vec3 p=P;p.z+=.35;p.xy+=q*S;p-=mv;p.xz=mat2(cos(rot.x),sin(rot.x),-sin(rot.x),cos(rot.x))*p.xz;p.yz=mat2(cos(rot.y),sin(rot.y),-sin(rot.y),cos(rot.y))*p.yz;float w=-p.z;gl_Position=vec4(p.xy*pr.xy+pr.zw*w,(w*(3000.+.1)-2.*3000.*.1)/(3000.-.1),w);}`;
const FF=`#version 300 es
precision highp float;precision highp int;in vec2 q;out vec4 o;uniform float t,sd,I,gd;${NOI}
void main(){vec2 p=q;float y=(p.y+.52)/1.35;float g=exp(-dot(p*vec2(1.25,1.),p*vec2(1.25,1.))*3.2)*.30;
vec2 w=vec2(p.x*2.6+sd*7.,p.y*2.1-t*1.75+sd*3.);float n1=fb(w),n2=fb(w*2.1+vec2(n1*1.8,-t*.9));
float x=p.x+(n1-.5)*.62*max(y,0.)+(n(vec2(sd,t*1.3))-.5)*.16*max(y,0.);
float wd=.30*pow(max(1.-y,0.),.75)*smoothstep(-.04,.14,y)+.002;float b=1.-smoothstep(wd*.15,wd*1.25,abs(x));b*=smoothstep(-.06,.06,y)*(1.-smoothstep(.42,1.05,y+(n2-.5)*1.15));
float k=b*(.45+n2*1.25);vec3 c=mix(vec3(.85,.10,.01),vec3(1.,.42,.07),smoothstep(.08,.5,k));c=mix(c,vec3(1.,.80,.36),smoothstep(.42,.95,k));c=mix(c,vec3(1.,.96,.80),smoothstep(.85,1.35,k)*(1.-y));
c=mix(c,mix(vec3(1.,.72,.30),vec3(1.,.97,.85),smoothstep(.3,1.,k)),gd);float ed=1.-smoothstep(.75,1.,max(abs(q.x),abs(q.y)));
o=vec4((c*smoothstep(.03,.62,k)*1.15+mix(vec3(1.,.36,.09),vec3(1.,.74,.36),gd)*g)*I*ed,1.);}`;
const VE=`#version 300 es
precision highp float;in vec4 a;uniform vec3 O;uniform vec4 B;uniform float t,ds;uniform vec3 mv;uniform vec4 pr;out float al;void main(){float l=fract(a.w+t*(.05+a.y*.07));vec3 p=O+vec3((a.x-.5)*B.x+sin(t*.8+a.z*40.+l*6.)*.25*B.w,l*B.y,(a.z-.5)*B.z);p-=mv;float w=-p.z;gl_Position=vec4(p.xy*pr.xy+pr.zw*w,0.,w);gl_PointSize=ds*(.5+a.y)/w;al=smoothstep(0.,.08,l)*(1.-smoothstep(.5,1.,l))*(.5+.5*sin(t*7.+a.x*90.));}`;
const FE=`#version 300 es
precision highp float;in float al;out vec4 o;uniform vec4 C;void main(){float d=length(gl_PointCoord-.5)*2.;o=vec4(C.rgb*C.a*al*(exp(-d*d*5.)*(1.-smoothstep(.8,1.,d))),1.);}`;
const VQ=`#version 300 es
in vec2 a;out vec2 q;void main(){q=a;gl_Position=vec4(a*2.-1.,0.,1.);}`;
const FQ=`#version 300 es
precision highp float;precision highp int;in vec2 q;out vec4 o;uniform float t,v,asp,dk;uniform vec3 C;${NOI}
void main(){vec2 p=vec2((q.x-.5)*asp,q.y-.5);float n1=fb(p*2.2+vec2(t*.07,-t*.05)),n2=fb(p*4.6-vec2(t*.05,t*.09)+n1*1.6);float s=smoothstep(1.-v*1.55,1.55-v*1.55,n1*.55+n2*.55+.12);s=mix(s,1.,smoothstep(.82,1.,v));
float vg=smoothstep(.35,1.15,length(p*vec2(.82/max(asp,.8)*1.5,1.12)))*.62;vec3 c=C*(.55+n2*.9);float a=clamp(s,0.,1.);float gr=(h(gl_FragCoord.xy*.71+fract(t)*91.)-.5)*.035;
float A=1.-(1.-a)*(1.-vg)*(1.-dk);o=vec4(c*a*(1.-vg*.5)+gr*.5+.018*(1.-A),A);}`;
let P={},M={},grid,quad,emb,loaded=0,need=0,wait=0;
function prog(v,f){const p=G.createProgram();for(const[t,s]of[[G.VERTEX_SHADER,v],[G.FRAGMENT_SHADER,f]]){const h=G.createShader(t);G.shaderSource(h,s);G.compileShader(h);if(!G.getShaderParameter(h,G.COMPILE_STATUS))throw Error(G.getShaderInfoLog(h));G.attachShader(p,h)}
 G.bindAttribLocation(p,0,'a');G.linkProgram(p);if(!G.getProgramParameter(p,G.LINK_STATUS))throw Error(G.getProgramInfoLog(p));const u={};const n=G.getProgramParameter(p,G.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=G.getActiveUniform(p,i).name.replace('[0]','');u[a]=G.getUniformLocation(p,a)}return{p,u}}
const small=Math.min(screen.width,screen.height)<700;
function vecs(c){const[o,l]=c;let f=l.map((x,i)=>x-o[i]);const m=Math.hypot(...f);f=f.map(x=>x/m);let r=[f[1],-f[0],0];const k=Math.hypot(...r);r=r.map(x=>x/k);const u=[r[1]*f[2]-r[2]*f[1],r[2]*f[0]-r[0]*f[2],r[0]*f[1]-r[1]*f[0]];return{o,f,r,u}}
const toCam=(v,p)=>{const d=p.map((x,i)=>x-v.o[i]),dt=a=>a[0]*d[0]+a[1]*d[1]+a[2]*d[2];return[dt(v.r),dt(v.u),-dt(v.f)]};
function img(src){return new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>no(Error('image '+src));i.src=src})}
async function tex(src,z){const i=await img(src);let s=i;if(!z&&small){const c=document.createElement('canvas');c.width=1024;c.height=640;c.getContext('2d').drawImage(i,0,0,1024,640);s=c}
 const t=G.createTexture();G.bindTexture(G.TEXTURE_2D,t);G.pixelStorei(G.UNPACK_COLORSPACE_CONVERSION_WEBGL,G.NONE);if(z)G.texImage2D(G.TEXTURE_2D,0,G.RGBA8,G.RGBA,G.UNSIGNED_BYTE,s);else{G.texImage2D(G.TEXTURE_2D,0,G.SRGB8_ALPHA8,G.RGBA,G.UNSIGNED_BYTE,s);G.generateMipmap(G.TEXTURE_2D)}
 G.texParameteri(G.TEXTURE_2D,G.TEXTURE_MIN_FILTER,z?G.LINEAR:G.LINEAR_MIPMAP_LINEAR);G.texParameteri(G.TEXTURE_2D,G.TEXTURE_MAG_FILTER,G.LINEAR);G.texParameteri(G.TEXTURE_2D,G.TEXTURE_WRAP_S,G.CLAMP_TO_EDGE);G.texParameteri(G.TEXTURE_2D,G.TEXTURE_WRAP_T,G.CLAMP_TO_EDGE);loaded++;pct();return t}
function pct(){const k=loaded/need;$('#pb i').style.width=$('#ld i').style.width=k*100+'%'}
async function init(){
 G.getExtension('EXT_texture_filter_anisotropic');
 const nx=small?448:640,ny=small?280:400,v=new Float32Array((nx+1)*(ny+1)*2),ix=new Uint32Array(nx*ny*6);let k=0;for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){v[k++]=i/nx;v[k++]=j/ny}k=0;for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i;ix.set([a,a+1,a+nx+1,a+1,a+nx+2,a+nx+1],k);k+=6}
 const mk=(d,n,idx)=>{const o=G.createVertexArray();G.bindVertexArray(o);G.bindBuffer(G.ARRAY_BUFFER,G.createBuffer());G.bufferData(G.ARRAY_BUFFER,d,G.STATIC_DRAW);G.enableVertexAttribArray(0);G.vertexAttribPointer(0,n,G.FLOAT,false,0,0);if(idx){G.bindBuffer(G.ELEMENT_ARRAY_BUFFER,G.createBuffer());G.bufferData(G.ELEMENT_ARRAY_BUFFER,idx,G.STATIC_DRAW)}G.bindVertexArray(null);return o};
 grid=mk(v,2,ix);grid.n=ix.length;quad=mk(new Float32Array([0,0,1,0,0,1,1,1]),2);let sd=7;const r=()=>(sd=sd*16807%2147483647)/2147483647;emb=mk(new Float32Array(900*4).map(r),4);
 P.fl=prog(VF,FF);P.em=prog(VE,FE);P.qd=prog(VQ,FQ);
 for(const k in SC){const n=SC[k].p.length;M[n]??=prog(VS,FS(n));SC[k].pg=M[n];SC[k].v=vecs(SC[k].cam)}
 await load(PH)}
const kin=n=>n==1?['fires','lanka','yajna','ayodhya']:[...new Set(PD[n].segs.map(g=>g.k))];
/* bring in the pictures a phase needs, and let go of the ones it does not */
async function load(n,clean){if(!G)return;const ks=kin(n);loaded=need=0;const jobs=ks.map(k=>{const s=SC[k];if(s.job)return s.job;need+=s.p.length+1;return s.job=(async()=>{const z=await tex(`img/${k}_z.webp`,1),t=await Promise.all(s.p.map(p=>tex(`img/${k}_${p}.webp`)));s.z=z;s.t=t})().catch(e=>{s.job=null;throw e})});await Promise.all(jobs);
 if(clean)for(const k in SC)if(!ks.includes(k)&&SC[k].t){SC[k].t.concat(SC[k].z).forEach(x=>G.deleteTexture(x));SC[k].t=SC[k].z=SC[k].job=null}}
let dpr=1,qual=1;function fit(){dpr=Math.min(devicePixelRatio||1,small?1.6:1.5)*qual;cv.width=Math.round(innerWidth*dpr);cv.height=Math.round(innerHeight*dpr)}

/* what each moment looks like */
const relit=Array(10).fill(0);let fireS=Array(10).fill(1);
function look(t,clk){const fk=(i,a=.16)=>RM?1:1-a+a*2*(.5+.5*Math.sin(clk*(5.1+i*.7)+i*9)*Math.sin(clk*(3.3+i*.31)+i*4))+(Math.sin(clk*17+i*5)*.03);
 if(t<11.5){const s=SC.fires,I=[];for(let i=0;i<10;i++){const ord=[0,9,1,8,2,7,3,6,4,5].indexOf(i);let a=ord==9?1:1-ss(5+ord*.27,5.18+ord*.27,t);if(ord<9){const goal=gate>0?1:named.size/6*9>ord+.01?1:0;relit[i]+=((TEST?goal:goal)-relit[i])*(TEST?1:.03);if(t>8.2)a=Math.max(a,relit[i])}else a*=1-.55*ss(7.4,8.3,t)*(1-Math.max(ss(8.7,9.6,t)))*1;I.push(a)}
  fireS=I;const br=ss(8.8,9.7,t)*(1-.55*ss(10.2,11.4,t));const w=[[1.25,1.25,1.25],...I.map((a,i)=>{const k=a*fk(i)*.62;return[k,k,k]}),[br*.62,br*.56,br*.5]];
  const zoom=t<10?ss(0,9.5,t):1+ss(10.1,11.6,t)*1.5;return{s,w,mv:[Math.sin(t*.35)*.12,.05+.25*ss(3,9,t),-.95*zoom],rot:[0,.0],pan:t<5?mix(-.9,0,ss(0,3.4,t)):t<7.6?mix(-.8,.0,ss(5,7.4,t)):0,fog:[.0022+.02*ss(10.6,11.5,t),br>.05?[.30*br+.02,.17*br+.02,.08*br+.03]:[.012,.018,.032],mix(.34,.9,ss(10.8,11.5,t))],fl:I.map((a,i)=>[a*fk(i,.08),a]),gd:br*.35,em:[Math.max(.12,I.reduce((a,b)=>a+b)/10),[0,4.5,.6],[17,6,8,1]]}}
 if(t<20.3){const s=SC.lanka,k=ss(14.6,17,t),hm=ss(17.3,18.2,t);const d=mix(1,.06,k)*(1-hm),l=mix(.55,1.5,k)*(1-.86*hm);return{s,w:[[1,1,1].map(x=>x*mix(.35,1.5,k)),[l,l,l],[d,d,d]],lf:.8,mv:[mix(-4,5,ss(11.5,20.3,t)),mix(0,3.5,ss(11.5,20,t)),-mix(0,26,ss(11.5,20.3,t))],rot:[0,0],pan:0,fog:[mix(.00075,.0005,k)+.006*ss(19.4,20.3,t),[mix(.30,.012,k),mix(.10,.014,k),mix(.05,.03,k)]],fl:[],gd:0,em:[.0,[0,0,0],[1,1,1,1]]}}
 if(t<29.3){const s=SC.yajna,g=ss(24.7,26.1,t)*(1-.45*ss(26.6,27.6,t)),f=.75*fk(0,.12)*(1-.25*g);return{s,w:[[1.1,1.1,1.1],[f,f,f],[g*.5,g*.46,g*.4]],mv:[mix(.09,-.07,ss(20.3,28,t)),mix(-.05,.1,ss(21,27,t)),-mix(0,.42,ss(20.3,29.3,t))],rot:[0,0],pan:0,fog:[.004+.03*g*.35+.09*ss(28.4,29.3,t),[.10+.3*g,.055+.19*g,.03+.09*g],mix(.3,.95,ss(28.5,29.3,t))],fl:[[fk(0,.06)*(1+.1*g),1+.55*g],...[1,2,3,4].map(i=>[fk(i,.1)*.9,1])],gd:g,vessel:g,em:[.6+g*1.2,toCam(s.v,[0,9.2,1.1]),[2.6+4*g,5.5,2.6+3*g,.5]]}}
 const s=SC.ayodhya,d=ss(31.9,35.2,t);return{s,w:[[1,1,1].map(x=>x*mix(1.6,.2,d)),[1,1,1].map(x=>x*mix(1.35,.35,d)),[d*1.02,d*1.02,d*1.02]],lf:.8,mv:[mix(-.9,.7,ss(29.3,37,t)),mix(-.1,1.1,ss(30,37,t)),-mix(0,4,ss(29.3,37.4,t))],rot:[0,0],pan:0,fog:[mix(.0006,.0009,d)+.012*(1-ss(29.3,30.4,t)),[mix(.012,.46,d),mix(.02,.27,d),mix(.036,.15,d)]],fl:[],gd:0,em:[ss(33.4,35,t)*.55,[0,16,-34],[60,-22,40,3]],petal:1}}
/* phases 2 to 12: lights are mixed from what the story asks for at each moment */
const CZ={forest:.9,bow:1,chamber:.5,ganga:1.8,ganga2:1.8,hut:1.2,hut2:1.2,hut3:1.2,hut4:1,paduka:1.1,kish:1.1,shore:.9,ashoka:1.2,sabha:1,setu:1.5,field:1.1,field2:1,herbs:1.3,sky:1.1,ayodhya:3.4,lanka:18,yajna:.42,fires:.95};
const EX={yajna:{god:.5},fires:{f:.62,br:.6},forest:{night:2.3,day:.95,glow:1.7},bow:{base:1.25,day:1.1,flash:.8},chamber:{base:2.5,l0:1.15,l1:1.15,l2:1.15,l3:1.15,dawn:1.2},paduka:{lamps:1.15,dawn:1.2},sabha:{lamps:1.35,base:.8},ashoka:{night:1.8,lamps:1.5,dawn:1.5},shore:{day:.62,night:1.1,dusk:.85},setu:{day:.66,night:1.1,dusk:.95},sky:{dawn:.55,dusk:.95,night:1},hut:{night:1.2,day:.95,dusk:1.4,fire:1.3},hut4:{night:1.3,dusk:1.4,day:1,fire:1.3},hut2:{day:1.05,dusk:1.4,fire:1.3},hut3:{day:1.05,dusk:1.4,fire:1.3,night:1.2},kish:{day:.8,dusk:1.3,night:1.1},herbs:{dawn:.75,night:.75,glow:.9},field:{day:1.05,night:.95,bolt:.7,gold:.8,fire:1.4},field2:{day:1.05,night:.95,gold:.8,fire:1.3,x:1.1},ganga:{dawn:.85,night:1.1},ganga2:{dawn:.85,night:1.1}};
const AIR={night:[.022,.032,.06],day:[.42,.45,.42],dusk:[.46,.21,.12],dawn:[.62,.42,.33],gold:[.72,.46,.27],glow:[.10,.08,.03],bolt:[.35,.42,.6],lamps:[.05,.025,.01],fire:[.05,.025,.01],base:[.02,.02,.025],god:[.4,.25,.12],br:[.32,.19,.09]};
const DENS={forest:.007,bow:.002,chamber:.002,paduka:.0035,sabha:.005,hut:.0018,hut2:.0018,hut3:.0026,hut4:.0030,ashoka:.003,ganga:.0004,ganga2:.0007,kish:.0011,shore:.0004,setu:.0009,field:.0010,field2:.001,herbs:.0007,sky:.0012,ayodhya:.0008,lanka:.0006,yajna:.004,fires:.003};
const EMS={forest:(w)=>[.10+.8*(w.glow||0),[0,13,.3],[17,4.5,16,1],[1,.8,.35],.075],bow:()=>[.16,[0,8,.3],[8,5,10,.6],[1,.8,.5],.05],sabha:()=>[.22,[0,9,.3],[8,5,12,.6],[1,.55,.2],.06],paduka:()=>[.16,[0,8,.3],[8,5,10,.6],[1,.8,.5],.05],chamber:()=>[.08,[0,5,.3],[7,4,6,.6],[1,.75,.45],.04],hut:w=>[(w.fire||0)*.5,[-1.5,9.2,.3],[.9,3.2,.9,.4],[1,.5,.16],.06],field:w=>[.12+(w.fire||0)*.5,[0,16,0],[24,10,20,2],[1,.5,.18],.09],herbs:w=>[(w.glow||0)*.85,[0,17,-.6],[28,3.6,26,1],[.62,1,.72],.09],ashoka:()=>[.2,[0,12,8.5],[15,-8.4,10,2],[.95,.34,.14],.10],kish:w=>[.10+.2*(w.dusk||0),[0,26,.4],[28,6,24,1],[1,.75,.4],.09],lanka:w=>[w.x||0,[0,165,20],[170,70,80,8],[1,.45,.13],.9]};EMS.hut2=EMS.hut3=EMS.hut4=EMS.hut;EMS.field2=EMS.field;
for(const o of [FOGN,CZ,EX,DENS,EMS])o.hut5=o.hut6=o.hut7=o.hut4||o.hut;
const kv=(k)=>{const[,w,c,x]=k;if(c==null)return w;const a=ANS[c]||{ps:0,n:0},q=D.ch[c],o={},l2=x.l2;for(const n of new Set([...Object.keys(w),...Object.keys(l2)]))o[n]=mix(w[n]||0,l2[n]||0,a.ps);if(q.lamps){const n=a.ps*q.lamps;for(let i=0;i<4;i++)o['l'+i]=(w['l'+i]||0)*(1-ss(0,.9,n-i))}if(q.relight&&!TEST){o.f=null;o.ask=a}return o};
function look2(t,clk){let gi=D.segs.findIndex(g=>t<g.b);if(gi<0)gi=D.segs.length-1;const g=D.segs[gi],s=SC[g.k],K=g.K,u=cl((t-g.a)/(g.b-g.a));let i=0;while(i<K.length-1&&K[i+1][0]<=t)i++;const A=kv(K[i]),B=i<K.length-1?kv(K[i+1]):A,q=B===A?0:ss(K[i][0]+.1,K[i+1][0]-.05,t),W={};
 for(const n of new Set([...Object.keys(A),...Object.keys(B)]))if(n!='ask')W[n]=mix(A[n]||0,B[n]||0,q);
 const fk=(i,a=.14)=>RM?1:1-a+a*2*(.5+.5*Math.sin(clk*(5.1+i*.7)+i*9)*Math.sin(clk*(3.3+i*.31)+i*4))+Math.sin(clk*17+i*5)*.03,ex=EX[g.k]||{};
 if(W.bolt){const e=(clk%4.3),d=performance.now()/1000-flashT;W.bolt*=RM?.35:.07+.75*Math.exp(-e*4)+(e>.35?.35*Math.exp(-(e-.35)*6):0)+(d<2?.8*Math.exp(-d*3):0)}
 const FI2=n=>{const a=A.ask||B.ask;if(!a||!a.ps&&!a.n)return a?1:W.f||0;const d=(performance.now()-a.at)/1000,k=n*.07;if(a.n<=2)return a.n?1-ss(k,.5+k,d)+ss(1.6+k,2.6+k,d):1;return a.n==3?.8:1-ss(k,.6+k,d)};
 const val=n=>n[0]=='f'&&g.k=='fires'?FI2(+n[1])*fk(+n[1]):W[n]||0;
 const lamp=n=>/^(lamps|fire|x|l\d)$/.test(n)||n=='base'&&g.k=='bow';
 const w=s.p.map((n,i)=>{const k=val(n)*(ex[n]??(g.k=='fires'&&n[0]=='f'?ex.f:1))*(lamp(n)&&g.k!='lanka'&&g.k!='ayodhya'?fk(i,.07):1);return[k,k,k]});
 let sw=1e-4;const c=[0,0,0];for(const n in W){const a=AIR[n];if(a&&W[n]>0){sw+=W[n];a.forEach((x,j)=>c[j]+=x*W[n])}}const fc=c.map(x=>x/Math.max(.55,sw));
 const nF=s.fl.length,fl=s.fl.map((_,i)=>{const k=g.k=='chamber'?W['l'+i]:g.k=='bow'?W.base:g.k=='lanka'?W.x*ss(i*.06,.3+i*.06,W.x):g.k=='field2'&&i==5?W.x:g.k=='yajna'?W.fire*(i?1:1.1):g.k=='fires'?FI2(i):/^(sabha|paduka|ashoka)$/.test(g.k)?W.lamps:W.fire;return[(k>1?1:k||0)*fk(i,.08),cl(k||0)*.85+.15]});
 if(g.k=='fires')fireS=s.fl.map((_,i)=>FI2(i));fireQ=g.k=='fires'?fireS.reduce((a,b)=>a+b)/10:fl.length?Math.min(1,fl.reduce((a,b)=>a+b[0],0)/2*(/sabha|paduka|ashoka|bow|chamber/.test(g.k)?.25:1)):0;airQ=g.k;nightQ=(W.night||0)>.5;
 const e=K[i][3]||{},gd=(e.gd||0)*ss(.2,1,u),pk=ANS.length&&g.K.find(k=>k[2]!=null&&D.ch[k[2]].push),ph=pk?ANS[pk[2]].ps:0,cz=CZ[g.k];let den=DENS[g.k]||.002;const fg=g.K.find(k=>k[3]&&k[3].fog2!=null);if(g.fog!=null)den=fg?g.fog*Math.pow(fg[3].fog2/g.fog,ANS[fg[2]]?ANS[fg[2]].ps:0):g.fog;
 const E=EMS[g.k],em=E?E(W):null,side=gi%2?-1:1;
 return{s,w,lf:g.k=='lanka'||g.k=='ayodhya'?.8:0,mv:[side*mix(-.09,.09,u)*s.near*.55,mix(-.02,.05,u)*s.near+ph*.16,-cz*mix(0,1,ss(0,1,u)*.6+u*.4)+ph*.25],rot:[0,0],pan:0,fog:[den,fc,g.fog!=null?.93:.42],fl,gd,em:e.petal?[.6,[0,16,-34],[60,-22,40,3]]:em?[em[0],toCam(s.v,em[1]),em[2]]:[0,[0,0,0],[1,1,1,1]],emc:e.petal?null:em&&em[3],ems:em&&em[4],petal:e.petal?1:0}}
let fireQ=0,airQ='',nightQ=false,VT;
const VC=[[11.5,[.62,.27,.10]],[20.3,[.028,.024,.036]],[29.3,[.80,.55,.27]]];
function draw(t,clk){const W=cv.width,H=cv.height,A=W/H,k=PH==1?look(t,clk):look2(t,clk),s=k.s;if(!s.t)return;G.viewport(0,0,W,H);G.clearColor(0,0,0,1);G.clear(G.COLOR_BUFFER_BIT|G.DEPTH_BUFFER_BIT);G.enable(G.DEPTH_TEST);G.disable(G.BLEND);
 const th=Math.tan(s.cam[2]*Math.PI/360),tv=th/1.6,z=1.13,fv=Math.max(1/tv,A/th)*z,fh=fv/A;const slack=Math.max(0,fh*th-1.1);
 const pr=[fh,fv,-(k.pan||0)*Math.min(slack,2.4)*.86*(slack>.4?1:0),SCN[Object.keys(SC).find(x=>SC[x]===s)]?Math.max(0,fv*tv-1.06)*.8:0];const sc=s.near*.045,mv=[k.mv[0]*(RM?0:1)+cx*sc,k.mv[1]*(RM?0:1)-cy*sc*.5,k.mv[2]*(RM?.3:1)],rot=[0,0];
 const set=(p)=>{G.useProgram(p.p);G.uniform3fv(p.u.mv,mv);if(p.u.rot)G.uniform2fv(p.u.rot,rot);G.uniform4fv(p.u.pr,pr);G.uniform1f(p.u.t,clk)};
 let p=s.pg;set(p);G.uniform2f(p.u.tn,th,tv);G.uniform2f(p.u.nf,s.near,s.far);s.t.forEach((x,i)=>{G.activeTexture(G.TEXTURE0+i+1);G.bindTexture(G.TEXTURE_2D,x);G.uniform1i(p.u['P'+i],i+1)});G.activeTexture(G.TEXTURE0);G.bindTexture(G.TEXTURE_2D,s.z);G.uniform1i(p.u.Z,0);
 G.uniform3fv(p.u.W,k.w.flat());G.uniform1f(p.u.fogA,k.fog[0]);G.uniform1f(p.u.fcap,k.fog[2]??.38);G.uniform3fv(p.u.fogC,k.fog[1]);G.uniform1f(p.u.lampF,k.lf||0);G.uniform1f(p.u.wz,s.sea);const v=s.v;G.uniform3f(p.u.cu,v.r[2],v.u[2],-v.f[2]);G.uniform3fv(p.u.cw,v.o);
 G.bindVertexArray(grid);G.drawElements(G.TRIANGLES,grid.n,G.UNSIGNED_INT,0);
 G.enable(G.BLEND);G.blendFunc(G.ONE,G.ONE);G.depthMask(false);
 if(k.fl.length){p=P.fl;set(p);G.bindVertexArray(quad);G.uniform1f(p.u.gd,k.gd);k.fl.forEach(([I,h],i)=>{if(I<.02)return;const f=s.fl[i],c=toCam(s.v,f),S=f[3]*(.35+.65*h);G.uniform3f(p.u.P,c[0],c[1]+S*.42,c[2]);G.uniform2f(p.u.S,S*.92,S);G.uniform1f(p.u.sd,i+1.3);G.uniform1f(p.u.I,cl(I,0,1.3));G.drawArrays(G.TRIANGLE_STRIP,0,4)})}
 if(k.em[0]>.02&&!RM){p=P.em;set(p);const o=k.petal||k.emc?k.em[1]:s===SC.fires&&PH==1?toCam(s.v,k.em[1]):k.em[1];G.uniform3fv(p.u.O,o);G.uniform4fv(p.u.B,k.em[2]);G.uniform1f(p.u.ds,H*(k.petal?.55:k.ems||.075));const c=k.petal?[1,.62,.42]:k.emc?k.emc:k.gd>.3?[1,.8,.45]:[1,.45,.13];G.uniform4f(p.u.C,...c,Math.min(1,k.em[0]));G.bindVertexArray(emb);G.disable(G.DEPTH_TEST);G.drawArrays(G.POINTS,0,Math.round((small?260:k.petal?300:560)*Math.min(1,k.em[0])))}
 G.disable(G.DEPTH_TEST);G.depthMask(true);G.blendFunc(G.ONE,G.ONE_MINUS_SRC_ALPHA);p=P.qd;G.useProgram(p.p);let vv=0,vc=[0,0,0];for(const[b,c]of VT){const x=1-Math.abs(t-b)/.95;if(x>vv){vv=x;vc=c}}vv=ss(0,.82,vv);
 G.uniform1f(p.u.v,vv);G.uniform3fv(p.u.C,vc);G.uniform1f(p.u.t,clk);G.uniform1f(p.u.asp,A);G.uniform1f(p.u.dk,entered?0:.0);G.bindVertexArray(quad);G.drawArrays(G.TRIANGLE_STRIP,0,4);G.bindVertexArray(null)}

/* ---------- page state ---------- */
let lastOn='',deb=0;
function ui(t){const on=!entered||wait?'':PH>1?(gate<GATES.length?(t>GATES[gate]-.4?'ask':''):t>END-.5?'end':''):gate<1&&t>GATES[0]-.45?'boon':gate==1&&t>GATES[1]-.45?'share':t>END-.5?'end':'';
 if(on!=lastOn){if(on=='ask')askUI();if(on=='end'&&PH<NP&&!wait&&!TEST)load(PH+1).catch(()=>{});SHEETS.forEach(i=>$('#'+i).classList.toggle('on',i==on));lastOn=on;hush();spoken=null;if(on&&!TEST)setTimeout(()=>{if(lastOn!=on)return;if(PH>1){const c=on=='ask'?D.ch[gate]:0,e=D.e;if(c){if(!ANS[gate].done&&!ANS[gate].rep)say(c.id,c.q[L])}else say(e.id,e.q[L]+e.p[L]+e.a[L])}else say(on=='boon'?(immortalAsked?'boon1':'boon0'):on=='share'?'shq':sawHuman?'end2':'end1',on=='end'?T('endh')+T('endp')+T('enda').replace(/<[^>]+>/g,''):T(on=='boon'?'boon0':'shq'))},500)}
 $('#dock').classList.toggle('away',!entered||!!on||!!wait);if(wait)return;
 const yr=PH==1&&t>5&&t<7.6,i=on||yr?0:beatAt(t);
 if(yr){const n=Math.min(9,1+Math.floor((t-5)/.27));caption('yr'+L,`<span class="yr"></span>`);const y=$('.yr');if(y)y.textContent=(n*1000).toLocaleString(L?'hi-IN':'en-US')+(L?' वर्ष':' years');capEl.style.setProperty('--w','170px')}
 else if(i)sayCap(i-1);else caption(null,'');if(!i&&!yr)caption(0,'');
 if(!TEST){if(i&&i!==spoken){if(!deb)deb=performance.now();if(performance.now()-deb>220&&(!gl||performance.now()-gl.s>gl.ms*.7)){deb=0;spoken=i;const b=BE[i-1];say((PH>1?'p'+String(PH).padStart(2,'0'):'')+'b'+String(i).padStart(2,'0'),b[3+L]+(b[5+L]||''),()=>{setTimeout(()=>{if(auto&&spoken===i&&!map.classList.contains('on'))next()},650)})}}else deb=0;
  if(!i&&!on&&spoken){hush();spoken=null}}
 light(TEST?.6:spoken===i?voK():0);if(!TEST)who();
 $('#arc').setAttribute('stroke-dasharray',(t/END*100).toFixed(1)+' 100')}
let clk0=performance.now(),lt=0,slow=0,fr=0;
function frame(now){requestAnimationFrame(frame);if(document.hidden)return;const dt=now-lt;lt=now;
 if(gl){const k=cl((now-gl.s)/gl.ms);scrollTo(0,mix(gl.a,gl.b,k*k*(3-2*k)));if(k==1)gl=null}
 tgt=cl(scrollY/U(),0,maxT());cur+=(tgt-cur)*(1-Math.exp(-Math.min(dt,100)/(RM?1:170)));if(Math.abs(cur-tgt)<.0005)cur=tgt;cx+=(mx-cx)*.04;cy+=(my-cy)*.04;if(RM)cx=cy=0;
 if(PH>1&&!wait)tickAsk(Math.min(dt,80));ui(cur);if(G)draw(cur,(now-clk0)/1000);else flat(cur);sound(cur);
 if(++fr>40&&G){if(dt>30&&dt<400)slow++;else slow=Math.max(0,slow-.5);if(slow>50&&qual>.5){qual*=.8;slow=0;fr=0;fit()}}}
function flat(t){const k=PH>1?(D.segs.find(g=>t<g.b)||D.segs[D.segs.length-1]).k:t<11.5?'fires':t<20.3?'lanka':t<29.3?'yajna':'ayodhya';if(cv.dataset.k!=k){cv.dataset.k=k;document.body.style.background=`#0b0908 url(img/flat_${k}.jpg) center/cover fixed`}}

/* ---------- sound, all synthesised ---------- */
let AC,mas,on=false,ch={};
function sndText(){lab('#snd',on?'sndon':'sndoff');$('#snd').innerHTML='<svg viewBox="0 0 24 24"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="'+(on?'M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11':'M16 9.5l5 5M21 9.5l-5 5')+'"/></svg>'}
function startAudio(){if(AC)return;AC=new(window.AudioContext||webkitAudioContext)();mas=AC.createGain();mas.gain.value=0;const cp=AC.createDynamicsCompressor();const dk=AC.createGain();ch.duck=dk;mas.connect(dk).connect(cp).connect(AC.destination);
 const N=AC.sampleRate*4,b=AC.createBuffer(1,N,AC.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<N;i++){l=(l+.02*(Math.random()*2-1))/1.02;d[i]=l*3.2}
 const cr=AC.createBuffer(1,N,AC.sampleRate),e=cr.getChannelData(0);for(let k=0;k<70;k++){const s=Math.random()*(N-3000)|0,a=.2+Math.random()*.8,m=200+Math.random()*1200;for(let i=0;i<m;i++)e[s+i]+=(Math.random()*2-1)*a*Math.exp(-i/m*6)}
 const loop=(buf,type,f,name)=>{const s=AC.createBufferSource();s.buffer=buf;s.loop=true;const fl=AC.createBiquadFilter();fl.type=type;fl.frequency.value=f;const g=AC.createGain();g.gain.value=0;s.connect(fl).connect(g).connect(mas);s.start();ch[name]=g};
 loop(b,'lowpass',420,'rumble');loop(cr,'highpass',900,'crackle');loop(b,'bandpass',520,'sea');const lf=AC.createOscillator(),lg=AC.createGain();lf.frequency.value=.11;lg.gain.value=.05;lf.connect(lg).connect(ch.sea.gain);lf.start();ch.nb=b;{const o=AC.createOscillator(),a=AC.createGain(),m=AC.createOscillator(),d=AC.createGain(),g=AC.createGain();o.frequency.value=4150;m.type='square';m.frequency.value=13;d.gain.value=.5;a.gain.value=.5;g.gain.value=0;m.connect(d).connect(a.gain);o.connect(a).connect(g).connect(mas);o.start();m.start();ch.cric=g}
 // reverb
 const ir=AC.createBuffer(2,AC.sampleRate*3.5,AC.sampleRate);for(let c=0;c<2;c++){const x=ir.getChannelData(c);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*Math.pow(1-i/x.length,2.6)}const cv2=AC.createConvolver();cv2.buffer=ir;const rg=AC.createGain();rg.gain.value=.32;cv2.connect(rg).connect(mas);ch.rev=cv2;
 let step=0;const pluck=()=>{if(on&&AC.state=='running'&&!document.hidden){const f=[98,130.81,130.81,65.41][step++%4];string(f,AC.currentTime+.02,.10)}setTimeout(pluck,1150)};pluck()}
function string(f,t,v){const o=AC.createGain();o.gain.setValueAtTime(0,t);o.gain.linearRampToValueAtTime(v,t+.02);o.gain.exponentialRampToValueAtTime(.0004,t+5);const fl=AC.createBiquadFilter();fl.type='lowpass';fl.frequency.setValueAtTime(900,t);fl.frequency.linearRampToValueAtTime(2600,t+.5);fl.frequency.exponentialRampToValueAtTime(500,t+4);fl.Q.value=2;
 [1,1.0015,2.001].forEach((m,i)=>{const s=AC.createOscillator();s.type='sawtooth';s.frequency.value=f*m;const g=AC.createGain();g.gain.value=[.5,.4,.12][i];s.connect(g).connect(fl);s.start(t);s.stop(t+5.1)});fl.connect(o);o.connect(mas);o.connect(ch.rev)}
function bell(f){if(!on)return;const t=AC.currentTime;[1,2.76,5.4,8.9].forEach((m,i)=>{const s=AC.createOscillator(),g=AC.createGain();s.frequency.value=f*2*m;g.gain.setValueAtTime(.16/(i+1),t);g.gain.exponentialRampToValueAtTime(.0002,t+3.6/(i*.6+1));s.connect(g);g.connect(mas);g.connect(ch.rev);s.start(t);s.stop(t+4)})}
function thud(){if(!on)return;const t=AC.currentTime,s=AC.createOscillator(),g=AC.createGain();s.frequency.setValueAtTime(110,t);s.frequency.exponentialRampToValueAtTime(38,t+.5);g.gain.setValueAtTime(.5,t);g.gain.exponentialRampToValueAtTime(.001,t+1.2);s.connect(g).connect(mas);g.connect(ch.rev);s.start(t);s.stop(t+1.3)}
function boom(){if(!on)return;const t=AC.currentTime,s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=ch.nb;f.type='lowpass';f.frequency.setValueAtTime(900,t);f.frequency.exponentialRampToValueAtTime(70,t+2.6);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.8,t+.05);g.gain.exponentialRampToValueAtTime(.001,t+3.4);s.connect(f).connect(g);g.connect(mas);g.connect(ch.rev);s.start(t,Math.random()*2,3.5)}
const SEA={shore:.30,setu:.28,ganga:.16,ganga2:.16,kish:.09,lanka:.24,ayodhya:.12,sky:.14,herbs:.12,field:.07,field2:.07,forest:.06,hut:.05,hut2:.05,hut3:.05,hut4:.06,ashoka:.05,hut5:.06,hut6:.06,hut7:.06};
let pf=0,pt=0;function sound(t){if(PH>1){for(const[x,k]of D.fx)if(pt<x&&t>=x&&t-pt<2)burst(k);pt=t}if(!AC)return;const n=AC.currentTime,set=(k,v)=>ch[k].gain.setTargetAtTime(v,n,.35);
 if(PH>1){set('rumble',fireQ*.26);set('crackle',fireQ*.2);set('sea',SEA[airQ]||0);set('cric',nightQ&&/forest|hut|ashoka|ganga|kish/.test(airQ)?.016:0);return}set('cric',0);const fire=t<11.5?fireS.reduce((a,b)=>a+b)/10:t>20.3&&t<29.3?1:0,sea=t<11.5?.10:t<20.3?.24:t>29.3?.12:0;set('rumble',fire*.28);set('crackle',fire*.20);set('sea',sea);
 const o=t>5&&t<7.6?Math.floor((t-5)/.27):-1;if(o>pf&&o<9)thud();pf=o;for(const x of[12.2,17.8,25,34.3])if(pt<x&&t>=x)bell(x==17.8?65.4:x==34.3?196:98);pt=t}
function setSnd(v){on=v;if(v){startAudio();AC.resume()}if(AC)mas.gain.setTargetAtTime(v?.55:0,AC.currentTime,.3);sndText()}
$('#snd').onclick=()=>{setSnd(!on);if(!on&&vo){const d=voEnd;hush();voEnd=d;voT=performance.now();voDur=2500;voMute=setTimeout(()=>{const f=voEnd;voEnd=null;f&&f()},2500)}else if(on)spoken=null};

/* ---------- start ---------- */
function enter(s,q){setSnd(s);entered=true;$('#load').classList.add('off');document.body.style.overflowY='';if(!q)glide(PH==1?.9:.75,2600)}
$('#ent').onclick=()=>enter(true);$('#entq').onclick=()=>enter(false);
history.scrollRestoration='manual';{const h=+(location.hash.match(/phase-(\d+)/)||[])[1]||+q.get('ph')||0;let p=0;try{p=+localStorage.getItem('rmP')}catch(e){}const n=h||(TEST?1:p)||1;setPhase(n>=1&&n<=NP?n:1);ANS=D.ch.map(()=>({p:0,ps:0,n:0,at:0}))}text();size();fit();if(!TEST){scrollTo(0,0);document.body.style.overflowY='hidden'}
(async()=>{let ok=!!G;try{if(ok)await init()}catch(e){console.error(e);ok=false}
 if(!ok){cv.style.display='none';document.body.style.background='#0b0908';if(G)return fail()}
 $('#load').classList.add('rdy');
 if(TEST){entered=true;const t=+q.get('t');gate=q.has('gate')?+q.get('gate'):GATES.filter(g=>g<t-.001).length;ANS=D.ch.map((c,i)=>i<gate?{p:1,ps:1,n:9,done:1,at:0}:{p:+(q.get('p')||0),ps:+(q.get('p')||0),n:Math.round(+(q.get('p')||0)*c.o.length),at:0});askUI();if(q.has('names')){immortalAsked=true;for(let i=0;i<+q.get('names');i++)named.add(i);boonUI()}shareStep=+(q.get('sh')||0);shareUI();$('#load').style.display='none';size();ui(t);draw(t,+(q.get('c')||3));G.finish();window.__draw=(t,c=3)=>{cur=t;const n=GATES.filter(g=>g<t-.001).length;if(PH>1&&n!=gate){gate=n;ANS=D.ch.map((c,i)=>i<n?{p:1,ps:1,n:9,done:1,at:0}:{p:0,ps:0,n:0,at:0})}ui(t);draw(t,c);G.finish()};document.querySelectorAll('.sheet,#dock').forEach(e=>e.style.transition='none');if(q.has('map'))openMap({currentTarget:$('#mapb')});window.__ready=true}
 else{$('#ent').focus({preventScroll:true});requestAnimationFrame(frame)}})();
function fail(){for(const k in SC)SC[k].dead=1;cv.style.display='none';$('#load').classList.add('rdy');const f=(now)=>{requestAnimationFrame(f);if(gl){const k=cl((now-gl.s)/gl.ms);scrollTo(0,mix(gl.a,gl.b,k));if(k==1)gl=null}tgt=cur=cl(scrollY/U(),0,maxT());ui(cur);flat(cur);sound(cur)};requestAnimationFrame(f)}
window.__go=go;window.__D=()=>({PH,D,ANS,GATES,END});window.__state=()=>({ph:PH,wait,ans:ANS.map(a=>+a.ps.toFixed(2)),cur:+cur.toFixed(2),gate,named:named.size,shareStep,auto,spoken,vo:vo&&vo.src.split('/').slice(-2).join('/')});
})();
