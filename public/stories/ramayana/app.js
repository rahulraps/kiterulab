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
let fromLink=/phase-\d/.test(location.hash),gate=TEST?9:0,sawHuman=false,named=new Set(),immortalAsked=false,shareStep=0,entered=false;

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
function setPhase(n){for(const x in born)delete born[x];PH=n;D=PD[n];END=D.end;GATES=D.gates;BE=D.beats;stops=mkStops();VT=n==1?VC:D.segs.slice(0,-1).map((g,i)=>[g.b,FOGN[D.segs[i+1].k]||[.05,.04,.035]]);sawHuman=false;
 try{localStorage.setItem('rmP',n)}catch(e){}try{history.replaceState(null,'',location.pathname+location.search+(n>1?'#phase-'+n:''))}catch(e){}}
/* move to another phase: the scene fades, its pictures arrive, and the story begins */
let busy=0;async function go(n,i=0){if(window.PREVIEW&&n>1){window.open('https://www.kiterulab.com/stories/ramayana#phase-'+n,'_blank');return}if(busy)return;busy=1;closeMap(1);if(!entered)enter(snd0,1);hush();gl=null;document.body.classList.add('jump');$('#dock').classList.add('away');SHEETS.forEach(x=>$('#'+x).classList.remove('on'));lastOn='';wait=1;
 const slow=setTimeout(()=>{$('#ld b').textContent=phName(n);$('#ld').classList.remove('away')},350);await new Promise(f=>setTimeout(f,RM?0:380));
 setPhase(n);text();try{await load(n,1)}catch(e){console.error(e)}
 clearTimeout(slow);$('#ld').classList.add('away');const[t,g]=D.scenes[i];setAt(i?t:0,g);wait=0;busy=0;document.body.classList.remove('jump');if(!i)glide(n==1?.9:.75,1800)}
const sceneAt=t=>{let k=0;D.scenes.forEach((s,i)=>{if(t>=s[0]-(PH==1&&i!=1?1.3:.5))k=i});return k};
/* the opening: one button to begin. Phases and reading are inside */
const FEEL=[[7,'Courage','साहस',0],[6,'Friendship','मित्रता',1],[4,'Devotion','भक्ति',2],[3,'Keeping a promise','वचन निभाना',3],[11,'Hope','आशा',4]];let snd0=true;
const washTo=i=>document.querySelectorAll('#wash i').forEach((e,k)=>e.classList.toggle('on',k==i));
function titleUI(){$('#ld b').textContent=phName(PH);if(entered)return;$('#lt').textContent=L?'श्री राम की पूरी कथा, बारह पड़ावों में। हर मोड़ पर चुनाव आपका।':'The whole story in twelve phases, and you make the choices.';
 $('#entq').innerHTML=`<svg viewBox="0 0 24 24"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="${snd0?'M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11':'M16 9.5l5 5M21 9.5l-5 5'}"/></svg>${snd0?(L?'आवाज़ के साथ':'With sound'):(L?'बिना आवाज़':'Without sound')}`;$('#entq').setAttribute('aria-pressed',!snd0);
 const w=$('#pb i')?$('#pb i').style.width:'';
 const on=PH>1&&!fromLink,f=FEEL.find(x=>x[0]==PH);$('#start').innerHTML=`<button id="ent" data-n="${PH}"><span><b>${on?(L?'कथा आगे बढ़ाइए':'Continue the story'):(L?'कथा आरंभ कीजिए':'Play the story')}</b><small>${L?'पड़ाव':'Phase'} ${PH}: ${PHASES[PH-1][L]}</small></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 4.5v15l12-7.5z"/></svg><div id="pb"><i></i></div></button>${PH>1?`<button data-n="1" class="zero">${L?'शुरू से आरंभ कीजिए':'Start from the beginning'}</button>`:''}`;$('#ps').innerHTML=PHASES.map((p,i)=>{const n=i+1,f=FEEL.find(x=>x[0]==n);return`<button data-n="${n}"${n==PH&&PH>1?' class="here"':''}><img src="img/c${n}.jpg" alt=""><div><b>${p[L]}</b><span>${L?'पड़ाव':'Phase'} ${n}${f?' · '+f[1+L]:''}</span></div></button>`}).join('');$('#rl span').textContent=L?'पढ़ना चाहें तो:':'Prefer to read?';if(w)$('#pb i').style.width=w;washTo(f?f[3]:(PH-1)%5)}
$('#ps').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const n=+b.dataset.n;n==PH?enter(snd0):go(n)});
$('#start').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const n=+b.dataset.n;n==PH?enter(snd0):go(n)});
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
/* one player speaks every line: phones only allow sound from a player that a tap has started, so it is woken on the first tap and then reused */
const VOX=new Audio();VOX.preload='auto';let voN=0,awake=0;const HUSHED='data:audio/wav;base64,UklGRiwAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQgAAAAAAAAAAAAAAA==';
function wake(){if(AC&&AC.state!='running')AC.resume();if(awake||!on||vo)return;VOX.onended=VOX.onerror=null;VOX.src=HUSHED;const p=VOX.play();p&&p.then(()=>{awake=1}).catch(()=>{})}
addEventListener('click',wake,true);addEventListener('touchend',wake,{capture:true,passive:true});document.addEventListener('visibilitychange',()=>{if(!document.hidden&&on&&AC)AC.resume()});
function hush(){clearTimeout(voMute);voN++;if(vo){vo=null;VOX.onended=VOX.onerror=null;VOX.pause()}voEnd=null;if(ch.duck)ch.duck.gain.setTargetAtTime(1,AC.currentTime,.4)}
function say(id,txt,done){hush();line=id;voT=performance.now();voEnd=done||null;const dur=900+txt.length*(L?78:62);voDur=dur;
 const fin=()=>{light(1);const d=voEnd;voEnd=null;vo=null;if(ch.duck)ch.duck.gain.setTargetAtTime(1,AC.currentTime,.6);d&&d()};
 if(on){const n=voN,silent=()=>{if(n==voN&&vo){vo=null;voMute=setTimeout(fin,dur)}};vo=VOX;VOX.onended=()=>{if(n==voN)fin()};VOX.onerror=silent;VOX.src=`voice/${L?'hi':'en'}/${id}.mp3`;VOX.play().then(()=>{awake=1;if(n==voN&&ch.duck)ch.duck.gain.setTargetAtTime(.38,AC.currentTime,.25)}).catch(e=>{if(e&&e.name=='NotAllowedError')awake=0;if(!(e&&e.name=='AbortError'))silent()})}else voMute=setTimeout(fin,dur)}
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
 yajna:{p:['base','fire','god','fill'],near:2.5,far:120,cam:[[.25,-3.2,2.05],[0,9.5,2.5],64],sea:-99},
 ayodhya:{p:['night','lamps','dawn'],near:4,far:900,cam:[[0,-15,4.2],[0,60,16.5],58],sea:0}};
const FI=Array.from({length:10},(_,i)=>{const a=(-43+86*i/9)*Math.PI/180;return[10.4*Math.sin(a),-1.5+10.4*Math.cos(a)*.92,.6]});
SC.fires1={...SC.fires};SC.swarga={p:['night','dusk','glow'],near:4,far:1500,cam:[[0,-2,3.1],[0,60,4.182],56],sea:-99,fl:[],lift:1};
SC.janma={p:['base','lamps','dawn','glow'],near:2.4,far:200,cam:[[0,.4,2.1],[0,11,1.444],56],sea:-99,lift:1,fl:[[3.5,4.6,1.41,.4],[3.5,9.2,1.41,.4],[3.5,14.5,1.41,.4],[-3.5,4.6,1.41,.4],[-3.5,9.2,1.41,.4],[-3.5,14.5,1.41,.4]]};
SC.fires.img='fires1';SC.yajna2={...SC.yajna};SC.fires.fl=FI.map(p=>[...p,1.5]);SC.fires1.fl=SC.fires.fl;SC.swarga.cut=.235;SC.yajna.fl=SC.yajna2.fl=[[0,9.2,1.12,2.7],[-2.6,7.2,1.42,.42],[2.6,7.2,1.42,.42],[-2.7,11.3,1.42,.42],[2.7,11.3,1.42,.42]];SC.lanka.fl=[];SC.ayodhya.fl=[];
for(const k in SCN)SC[k]={...SCN[k],sea:{ganga:0,ganga2:0,kish:-.05,shore:0,setu:0}[k]??-99};
SC.lanka.fl=[[-30,138,20],[16,132,18],[52,142,17],[-62,150,17],[2,150,20],[34,162,17],[-20,168,18],[80,168,14],[-88,172,13],[-46,136,14],[66,134,13]].map(([x,y,z])=>{const t=Math.max(0,1-(x/118)**2-((y-190)/80)**2);return[x,y,24*Math.min(1,3.2*t)+56*t**1.5+5,z]});
const FOGN={ayodhya:[.10,.08,.08],yajna:[.07,.045,.03],lanka:[.05,.04,.06],fires:[.03,.025,.03],forest:[.035,.045,.035],bow:[.10,.07,.045],chamber:[.05,.035,.03],ganga:[.06,.07,.10],ganga2:[.09,.07,.08],hut:[.10,.09,.07],hut2:[.11,.10,.07],hut3:[.12,.08,.055],hut4:[.04,.045,.06],paduka:[.08,.055,.035],kish:[.10,.08,.07],shore:[.13,.13,.13],ashoka:[.025,.035,.04],sabha:[.05,.028,.02],setu:[.09,.11,.14],field:[.10,.065,.045],field2:[.10,.07,.055],herbs:[.05,.07,.10],sky:[.26,.16,.12]};
const NOI=`float h(vec2 p){uvec2 q=uvec2(ivec2(floor(p)))*uvec2(1597334677u,3812015801u);uint m=(q.x^q.y)*1597334677u;m^=m>>15;m*=2246822519u;m^=m>>13;return float(m>>8)/16777216.;}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.03+17.;a*=.5;}return s;}`;
const VS=`#version 300 es
precision highp float;in vec2 a;uniform highp sampler2D Z;uniform vec2 tn,nf;uniform vec3 mv;uniform vec2 rot;uniform vec4 pr;out vec2 uv;out float zz;out vec3 vp;
void main(){uv=a;float d=textureLod(Z,vec2(a.x,1.-a.y),0.).r;zz=d;float D=1./mix(1./nf.y,1./nf.x,d);vec3 p=vec3((a*2.-1.)*tn*D,-D);vp=p;p-=mv;p.xz=mat2(cos(rot.x),sin(rot.x),-sin(rot.x),cos(rot.x))*p.xz;p.yz=mat2(cos(rot.y),sin(rot.y),-sin(rot.y),cos(rot.y))*p.yz;float w=-p.z;gl_Position=vec4(p.xy*pr.xy+pr.zw*w,(w*(3000.+.1)-2.*3000.*.1)/(3000.-.1),w);}`;
const FS=(N)=>`#version 300 es
precision highp float;precision highp int;in vec2 uv;in float zz;in vec3 vp;out vec4 o;uniform sampler2D ${Array.from({length:N},(_,i)=>'P'+i).join(',')};uniform vec3 W[${N}];uniform float t,fogA,lampF,wz,fcap,cut;uniform highp sampler2D Z;uniform vec3 fogC,cu,cw;uniform vec2 nf;
${NOI}
vec3 aces(vec3 x){x*=.92;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec2 u=vec2(uv.x,1.-uv.y);float ma=1.;if(cut>0.){ma=smoothstep(.35,.65,textureLod(Z,u,0.).g);if(ma<.01)discard;}float D=1./mix(1./nf.y,1./nf.x,zz);
float hz=dot(vp,cu)+cw.z;float sea=wz>-50.?(1.-smoothstep(.15,.9+D*.012,abs(hz)))*step(.004,1./D)*smoothstep(.0,.03,-dot(normalize(vp),cu)):0.;
if(sea>.01){float k=clamp(D*.02,.35,5.);vec2 w=vec2(vp.x/k*.12,D/k*.42);u+=sea*vec2((n(w*1.7+vec2(t*.22,t*.35))-.5)*.0042,(n(w*2.6+vec2(-t*.3,t*.55))-.5)*.0062);}
vec3 c=vec3(0);
${Array.from({length:N},(_,i)=>`c+=texture(P${i},u).rgb*W[${i}]${''}*(${i}==1&&lampF>0.?mix(1.,.72+.56*n(uv*vec2(210.,130.)+vec2(0.,t*1.6)),lampF):1.);`).join('\n')}
float f=1.-exp(-D*fogA);f*=.75+.5*fb(uv*vec2(3.,6.)+vec2(t*.03,0.));c=mix(c,fogC,clamp(f,0.,fcap));
c=aces(c);o=vec4(pow(c,vec3(1./2.2))*ma,ma);}`;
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
/* living figures, clouds and light, all placed inside the scene */
const VP=`#version 300 es
precision highp float;in vec2 a;uniform vec3 P;uniform vec2 S;uniform vec3 mv;uniform vec4 pr;uniform float t,sway,zb,rz;out vec2 q;void main(){q=a*2.-1.;vec3 p=P;p.z+=zb;vec2 o=q*S;float h=a.y*a.y;o.x+=sin(t*1.1+a.y*3.+a.x*2.)*sway*h*S.x;o.y+=sin(t*.9)*sway*.35*a.y*S.y;o=mat2(cos(rz),sin(rz),-sin(rz),cos(rz))*o;p.xy+=o;p-=mv;float w=-p.z;gl_Position=vec4(p.xy*pr.xy+pr.zw*w,(w*(3000.+.1)-2.*3000.*.1)/(3000.-.1),w);}`;
const FSP=`#version 300 es
precision highp float;precision highp int;precision highp sampler2DArray;in vec2 q;out vec4 o;uniform sampler2DArray A,B;uniform vec2 fr;uniform float fk,dis,t,al,two;uniform vec3 ca,cb,ec,gc;uniform vec4 gp;${NOI}
vec3 aces(vec3 x){x*=.92;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec2 u=vec2(q.x*.5+.5,.5-q.y*.5);vec4 a=mix(texture(A,vec3(u,fr.x)),texture(A,vec3(u,fr.y)),fk);vec3 c=a.rgb*ca;if(two>.5)c+=mix(texture(B,vec3(u,fr.x)).rgb,texture(B,vec3(u,fr.y)).rgb,fk)*cb;
float n1=fb(q*vec2(3.2,4.4)+vec2(0.,-t*.12)),th=dis*1.5-.25+(q.y*.5+.5)*.0,m=1.-smoothstep(th-.02,th+.10,1.-n1),ed=smoothstep(th-.16,th,1.-n1)*m;if(dis>=1.){m=1.;ed=0.;}if(dis<=0.){m=0.;ed=0.;}
float gd=exp(-dot((q-gp.xy)*gp.zw,(q-gp.xy)*gp.zw));c+=gc*gd*a.a;c=c/max(a.a,.004);c=pow(aces(c),vec3(1./2.2));float A1=a.a*m*al;o=vec4(c*A1+ec*ed*a.a*al*1.6,A1);}`;
/* one shader for clouds (k 0), halo (1), light beam (2), orb of light (3), sun (4), ring (5), swan (6) */
const FX=`#version 300 es
precision highp float;precision highp int;in vec2 q;out vec4 o;uniform float t,sd,I,x1;uniform int k;uniform vec3 c0,c1;${NOI}
void main(){float r=length(q),e=1.-smoothstep(.82,1.,max(abs(q.x),abs(q.y)));
if(k==0){vec2 p=q*vec2(1.7,1.)*1.35+vec2(sd*3.7+t*.028,sd*1.9);float n1=fb(p+fb(p*1.7-t*.02)*.7),n2=fb(p*1.+fb(p*1.7-t*.02)*.7+vec2(-.10,.16));float s=1.-length(q*vec2(1.,1.15)+vec2(0.,.12));float a=smoothstep(.0,.42,s*1.05+(n1-.52)*1.35)*smoothstep(0.,.25,1.-max(abs(q.x),abs(q.y)));float l=clamp(.42+(n1-n2)*3.4+q.y*.42,0.,1.);vec3 c=mix(c0,c1,l*l*(3.-2.*l));a*=I;o=vec4(c*a,a);return;}
if(k==1){float an=atan(q.y,q.x);float ry=pow(n(vec2(an*5.5+sd,t*.10))*n(vec2(an*11.-t*.05,sd+3.)),1.1)*2.2+.10*(.5+.5*cos(an*24.+t*.12));float g=exp(-r*r*5.)*.85+ry*exp(-r*2.6)*.75+exp(-pow((r-.44)*22.,2.))*.42+exp(-pow((r-.48)*46.,2.))*.35;float fo=max(0.,1.-r);o=vec4(mix(c0,c1,clamp(exp(-r*2.4),0.,1.))*g*I*min(1.,fo*fo*3.2)*.78,0.);return;}
if(k==2){float y=q.y*.5+.5,w=mix(x1,.12,y);float b=exp(-pow(q.x/w,2.)*1.6);float st=.55+.75*n(vec2(q.x/w*3.+sd,t*.18+y*.8))*n(vec2(q.x/w*7.-sd,t*.1));o=vec4(mix(c0,c1,b)*b*st*smoothstep(0.,.22,y)*smoothstep(1.,.72,y)*I,0.);return;}
if(k==3){float g=exp(-r*r*46.)*1.6+exp(-r*r*9.)*.42+pow(max(0.,1.-abs(q.y)*9.),2.)*exp(-abs(q.x)*4.2)*.35+pow(max(0.,1.-abs(q.x)*9.),2.)*exp(-abs(q.y)*4.2)*.35;o=vec4(mix(c0,c1,exp(-r*6.))*g*I*e,0.);return;}
if(k==4){float d=1.-smoothstep(.16,.172,r);float g=exp(-max(0.,r-.16)*6.5)*.8;o=vec4((c1*d*(1.-x1*.96)+c0*g*(1.-x1*.72)+c0*exp(-pow((r-.168)*90.,2.))*x1*1.4)*I*e,0.);return;}
if(k==5){float R=x1*.86;float g=exp(-pow((r-R)*26.,2.))+.35*exp(-pow((r-R)*8.,2.));o=vec4(mix(c0,c1,g)*g*I*(1.-x1)*e,0.);return;}
if(k==7){float hd=exp(-dot((q-vec2(.86,0.))*vec2(9.,2.2),(q-vec2(.86,0.))*vec2(9.,2.2)));float tl=smoothstep(-1.,.86,q.x)*step(q.x,.9)*exp(-q.y*q.y*26.);o=vec4(mix(c0,c1,hd)*(hd*1.5+tl*tl*.95)*I,0.);return;}
if(k==8){float x=q.x-(fb(vec2(q.y*2.6+sd*7.,sd))-.47)*1.3-(n(vec2(q.y*13.,sd*3.))-.5)*.16;float bx=q.x-(fb(vec2(q.y*3.+sd*7.+4.,sd+2.))-.47)*1.9-.1;float g=exp(-abs(x)*30.)*1.6+exp(-abs(x)*6.)*.35+exp(-abs(bx)*46.)*.7*smoothstep(.5,-.4,q.y);o=vec4(mix(c0,c1,clamp(g,0.,1.))*g*I*e,0.);return;}
if(k==9){vec2 p=vec2(q.x*62.+q.y*5.,q.y*2.4+t*4.6);float c=h(vec2(floor(p.x),floor(p.y+h(vec2(floor(p.x),3.))*7.)));float a=step(.62,c)*smoothstep(.5,.0,abs(fract(p.x)-.5)*2.4)*.34*I;o=vec4(vec3(.70,.78,.90)*a,a);return;}
if(k==10){float a=exp(-dot(q*vec2(1.5,1.7),q*vec2(1.5,1.7))*1.6)*I*(1.-smoothstep(.8,1.,r));o=vec4(0.,0.,0.,a);return;}
float f=sin(t*5.+sd*2.),y=q.y-.10-f*.5*(abs(q.x)-.18)*step(.05,abs(q.x))+.35*q.x*q.x;float wg=(1.-smoothstep(.0,.05,abs(y)-.10*(1.-abs(q.x))))*step(abs(q.x),.95);float bd=1.-smoothstep(.0,.05,length(vec2(q.x*2.2,(q.y-.02)*.7+.05))-.22);float a=clamp(wg+bd,0.,1.)*I;o=vec4(mix(c0,c1,.5+.5*q.y)*a,a);}`;
const FIG=Object.assign({},window.FIGX||{});const FIGS={brahma:[8,640,720,4,2.22,1],ravana:[10,512,512,5,1.62,2],rhead:[1,512,704,1,.70,2],messenger:[5,480,768,5,2.35,1],vishnu:[1,1024,1408,1,2.75,1],vimana:[1,1400,1000,1,9.71,1]},CT={};{const zc={brahma:.74,ravana:.66,rhead:.06,messenger:1.02,vishnu:1.12,vimana:2.75};for(const k in FIGS)FIG[k]=[...FIGS[k],zc[k]]}
async function castTex(n){const[N,w,h,cols,,two]=FIG[n],mk=async src=>{const i=await img(src),t=G.createTexture(),k=small&&w*N>1400?.6:1,W=Math.round(w*k),H=Math.round(h*k),lv=Math.floor(Math.log2(Math.max(W,H)))+1;G.activeTexture(G.TEXTURE0);G.bindTexture(G.TEXTURE_2D_ARRAY,t);G.texStorage3D(G.TEXTURE_2D_ARRAY,lv,G.SRGB8_ALPHA8,W,H,N);const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
  for(let f=0;f<N;f++){x.clearRect(0,0,W,H);x.drawImage(i,(f%cols)*w,Math.floor(f/cols)*h,w,h,0,0,W,H);G.texSubImage3D(G.TEXTURE_2D_ARRAY,0,0,0,f,W,H,1,G.RGBA,G.UNSIGNED_BYTE,c)}G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);G.generateMipmap(G.TEXTURE_2D_ARRAY);
  for(const[a,b]of[[G.TEXTURE_MIN_FILTER,G.LINEAR_MIPMAP_LINEAR],[G.TEXTURE_MAG_FILTER,G.LINEAR],[G.TEXTURE_WRAP_S,G.CLAMP_TO_EDGE],[G.TEXTURE_WRAP_T,G.CLAMP_TO_EDGE]])G.texParameteri(G.TEXTURE_2D_ARRAY,a,b);loaded++;pct();return t};
 const a=await mk(`img/a_${n}.webp`),b=two>1?await mk(`img/a_${n}2.webp`):a;return CT[n]={a,b,two:two>1,asp:w/h,h:FIG[n][4],N}}
const FXK={cloud:0,halo:1,beam:2,orb:3,sun:4,ring:5,swan:6,arrow:7,bolt:8,rain:9,shadow:10};
/* draw a list of things from back to front */
/* on a narrow screen, people standing at the sides step in towards the middle so nobody in the story is cut off */
function gather(c,d,pr){const U=1.52*pr[0]/Math.max(.01,pr[1]);if(PH==1||U<2||c[2]>-.5||c[2]<-46||/flame|sun|rain|bolt|beam/.test(d.k||''))return;const u=c[0]*pr[0]/-c[2],m=Math.abs(u),L=cl(.98-.34*pr[0]/-c[2],.52,.78),b0=Math.min(.4,L-.24);if(m<b0)return;const a=(m-b0)/(U-b0),o=a<1?b0+(L-b0)*a*1.3/(a+.3):L+(a-1)*1.6;c[0]*=o/m}
function stage(list,s,mv,pr,clk){G.enable(G.BLEND);G.blendFunc(G.ONE,G.ONE_MINUS_SRC_ALPHA);G.depthMask(false);
 for(const d of list){if(!d||(d.I??1)<=.004)continue;const c=toCam(s.v,d.at);gather(c,d,pr);if(d.k=='flame'){const q=P.fl;G.useProgram(q.p);G.uniform3fv(q.u.mv,mv);G.uniform2f(q.u.rot,0,0);G.uniform4fv(q.u.pr,pr);G.uniform1f(q.u.t,clk);G.uniform3f(q.u.P,c[0],c[1]+d.s*.42,c[2]);G.uniform2f(q.u.S,d.s*.92,d.s);G.uniform1f(q.u.sd,(d.sd||0)+1.3);G.uniform1f(q.u.I,cl(d.I,0,1.3));G.uniform1f(q.u.gd,d.gd||0);G.enable(G.DEPTH_TEST);G.blendFunc(G.ONE_MINUS_DST_COLOR,G.ONE);G.bindVertexArray(quad);G.drawArrays(G.TRIANGLE_STRIP,0,4);continue}const add=!d.fig&&!['cloud','swan','shadow','rain'].includes(d.k);if(add)G.blendFunc(G.ONE_MINUS_DST_COLOR,G.ONE);else G.blendFunc(G.ONE,G.ONE_MINUS_SRC_ALPHA);G.enable(G.DEPTH_TEST);if(d.top)G.disable(G.DEPTH_TEST);
  const fig=d.fig&&CT[d.fig]?.a&&CT[d.fig],p=d.fig?P.sp:P.fx;if(d.fig&&!fig)continue;G.useProgram(p.p);G.uniform3fv(p.u.mv,mv);G.uniform4fv(p.u.pr,pr);G.uniform1f(p.u.t,clk+(d.sd||0)*3);G.uniform3fv(p.u.P,c);G.uniform1f(p.u.zb,d.zb||0);G.uniform1f(p.u.rz,d.rz||0);G.uniform1f(p.u.sway,RM?0:d.sway||0);
  if(fig){const h=fig.h*(d.s||1)/2,f=cl((d.f||0),0,fig.N-1),f0=Math.floor(f);G.uniform2f(p.u.S,h*fig.asp*(d.flip?-1:1),h);G.activeTexture(G.TEXTURE0);G.bindTexture(G.TEXTURE_2D_ARRAY,fig.a);G.uniform1i(p.u.A,0);G.activeTexture(G.TEXTURE0+1);G.bindTexture(G.TEXTURE_2D_ARRAY,fig.b);G.uniform1i(p.u.B,1);G.uniform2f(p.u.fr,f0,Math.min(f0+1,fig.N-1));G.uniform1f(p.u.fk,f-f0);G.uniform1f(p.u.two,fig.two?1:0);G.uniform1f(p.u.dis,d.dis??1);G.uniform1f(p.u.al,d.I??1);G.uniform3fv(p.u.ca,d.ca||[1,1,1]);G.uniform3fv(p.u.cb,d.cb||[0,0,0]);G.uniform3fv(p.u.ec,d.ec||[1,.72,.30]);G.uniform3fv(p.u.gc,d.gc||[0,0,0]);G.uniform4fv(p.u.gp,d.gp||[0,0,1,1])}
  else{const z=d.s;G.uniform2f(p.u.S,z[0]??z,z[1]??z);G.uniform1i(p.u.k,FXK[d.k]);G.uniform1f(p.u.sd,d.sd||0);G.uniform1f(p.u.I,d.I??1);G.uniform1f(p.u.x1,d.x??.4);G.uniform3fv(p.u.c0,d.c0||[1,.55,.2]);G.uniform3fv(p.u.c1,d.c1||[1,.92,.7])}
  G.bindVertexArray(d.fig?fine:quad);if(d.fig)G.drawElements(G.TRIANGLES,fine.n,G.UNSIGNED_INT,0);else G.drawArrays(G.TRIANGLE_STRIP,0,4)}
 G.activeTexture(G.TEXTURE0);G.bindTexture(G.TEXTURE_2D_ARRAY,null);G.enable(G.DEPTH_TEST);G.blendFunc(G.ONE,G.ONE)}
let fine;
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
 const net=(nx,ny)=>{const v=new Float32Array((nx+1)*(ny+1)*2),ix=new Uint32Array(nx*ny*6);let k=0;for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){v[k++]=i/nx;v[k++]=j/ny}k=0;for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i;ix[k++]=a;ix[k++]=a+1;ix[k++]=a+nx+1;ix[k++]=a+1;ix[k++]=a+nx+2;ix[k++]=a+nx+1}const o=mk(v,2,ix);o.n=ix.length;return o};
 const mk=(d,n,idx)=>{const o=G.createVertexArray();G.bindVertexArray(o);G.bindBuffer(G.ARRAY_BUFFER,G.createBuffer());G.bufferData(G.ARRAY_BUFFER,d,G.STATIC_DRAW);G.enableVertexAttribArray(0);G.vertexAttribPointer(0,n,G.FLOAT,false,0,0);if(idx){G.bindBuffer(G.ELEMENT_ARRAY_BUFFER,G.createBuffer());G.bufferData(G.ELEMENT_ARRAY_BUFFER,idx,G.STATIC_DRAW)}G.bindVertexArray(null);return o};
 setNet=l=>{if(l==lod)return;lod=l;grid=net(...NETS[l])};{const e=G.getExtension('WEBGL_debug_renderer_info'),n=e?String(G.getParameter(e.UNMASKED_RENDERER_WEBGL)):'';setNet(small||(!TEST&&/Intel|UHD|Iris|Mali|Adreno|PowerVR|Radeon\(TM\) Graphics|SwiftShader/i.test(n)&&!/Arc/i.test(n))?2:0)}quad=mk(new Float32Array([0,0,1,0,0,1,1,1]),2);let sd=7;const r=()=>(sd=sd*16807%2147483647)/2147483647;emb=mk(new Float32Array(900*4).map(r),4);
 {const nx=16,ny=22,v=new Float32Array((nx+1)*(ny+1)*2),ix=new Uint32Array(nx*ny*6);let k=0;for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){v[k++]=i/nx;v[k++]=j/ny}k=0;for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i;ix.set([a,a+1,a+nx+1,a+1,a+nx+2,a+nx+1],k);k+=6}fine=mk(v,2,ix);fine.n=ix.length}P.sp=prog(VP,FSP);P.fx=prog(VP,FX);P.fl=prog(VF,FF);P.em=prog(VE,FE);P.qd=prog(VQ,FQ);
 for(const k in SC){const n=SC[k].p.length;M[n]??=prog(VS,FS(n));SC[k].pg=M[n];SC[k].v=vecs(SC[k].cam)}
 await load(PH)}
const kin=n=>n==1?['fires1','lanka','swarga','yajna','ayodhya','janma']:[...new Set(PD[n].segs.map(g=>g.k))];
/* bring in the pictures a phase needs, and let go of the ones it does not */
async function load(n,clean){if(!G)return;const ks=kin(n);loaded=need=0;const jobs=ks.map(k=>{const s=SC[k];if(s.job)return s.job;need+=s.p.length+1;return s.job=(async()=>{const z=await tex(`img/${s.img||k}_z.webp`,1),t=await Promise.all(s.p.map(p=>tex(`img/${s.img||k}_${p}.webp`)));s.z=z;s.t=t})().catch(e=>{s.job=null;throw e})});{const cs=n==1?Object.keys(FIGS):(NEED[n]||'').split(' ').filter(c=>FIG[c]);for(const c of cs){if(CT[c]?.job||CT[c]?.a){if(CT[c].job)jobs.push(CT[c].job);continue}need+=FIG[c][5]>1?2:1;const j=castTex(c).catch(e=>{delete CT[c];throw e});CT[c]={job:j};jobs.push(j)}}await Promise.all(jobs);
 if(clean)for(const k in SC)if(!ks.includes(k)&&SC[k].t){SC[k].t.concat(SC[k].z).forEach(x=>G.deleteTexture(x));SC[k].t=SC[k].z=SC[k].job=null}if(clean)for(const c in CT)if(CT[c].a&&!(n==1?c in FIGS:(NEED[n]||'').split(' ').includes(c))){G.deleteTexture(CT[c].a);if(CT[c].two)G.deleteTexture(CT[c].b);delete CT[c]}}
const NETS=[[640,400],[448,280],[320,200]];let lod=-1,setNet=null;let dpr=1,qual=1;function fit(){dpr=Math.min(devicePixelRatio||1,small?1.6:1.5)*qual;cv.width=Math.round(innerWidth*dpr);cv.height=Math.round(innerHeight*dpr)}

/* what each moment looks like */
const relit=Array(10).fill(0);let fireS=Array(10).fill(1);
/* seconds since a moment began, so that things keep happening while the voice speaks */
const born={},hit={};let TB=99;
function el(k,on,snd){if(!on){delete born[k];return 0}if(born[k]==null){born[k]=performance.now();if(snd&&!TEST)snd()}return TEST?TB:(performance.now()-born[k])/1000}
const GOLD=[1,.78,.38],PALE=[1,.95,.80],ORD9=[4,5,3,6,2,7,1,8,0]; // outer heads go first
const lift=(a,b,h,k)=>[mix(a[0],b[0],k),mix(a[1],b[1],k),mix(a[2],b[2],k)+h*4*k*(1-k)];
const bob=(c,a,f=1,p=0)=>RM?0:Math.sin(c*f+p)*a;
/* phase one, the way it is told */
function look(t,clk){const fk=(i,a=.16)=>RM?1:1-a+a*2*(.5+.5*Math.sin(clk*(5.1+i*.7)+i*9)*Math.sin(clk*(3.3+i*.31)+i*4))+(Math.sin(clk*17+i*5)*.03);const sp=[];
 if(t<11.5){const s=SC.fires1,done=gate>0||named.size>5,e=el('brahma',t>8.72,()=>{boom();setTimeout(()=>shimmer(),1500);setTimeout(()=>conch(),2600)}),back=el('back',done&&t>8.72,()=>{shimmer()}),gone=i=>{const o=ORD9.indexOf(i);return ss(5+o*.27,5.24+o*.27,t)*(1-(back?ss(.3+o*.16,1.3+o*.16,back):0))};
  /* ten thousand years: suns and moons cross the sky */
  const yr=el('years',t>1.75&&t<8.6),Y=yr*(1-ss(7.4,8.5,t)),day=yr?Math.pow(.5+.5*Math.sin(yr*2.1-1.2),1.6)*ss(0,1.2,yr)*(1-ss(7.4,8.3,t)):0,ph=(yr*2.1/(2*Math.PI))%1;
  const storm=ss(0,1.6,e)*(1-ss(3.2,6.2,e)),open=ss(1.5,4.2,e),come=ss(1.9,6.6,e),leave=ss(10.5,11.5,t),I=[];
  for(let i=0;i<10;i++){const side=[0,1,2,3,4,null,5,6,7,8],j=side[i];let a=1;if(j!=null){const o=ORD9.indexOf(j),k=(t-5.2-o*.27)/.5;if(k>0&&k<2.4)a+=1.1*Math.exp(-k*2.2)*Math.min(1,k*8)}a*=1-.55*storm*(.6+.4*Math.sin(clk*9+i));I.push(a)}
  fireS=I.map(x=>cl(x));const br=open*(.75+.05*Math.sin(clk*1.3))*(1-.5*leave)+day*.42;
  const w=[[1.25,1.25,1.25].map(x=>x*(1-.4*storm)+day*.5),...I.map((a,i)=>{const k=a*fk(i)*.62;return[k,k,k]}),[br*.62,br*.55,br*.47]];
  const push=t<8.7?ss(0,8.6,t)*.75:mix(.75,1.05,come)+ss(10.1,11.6,t)*1.5;
  if(yr&&Y>0&&!RM){const X=mix(-26,26,ph),H=10+13*Math.sin(ph*Math.PI),d=ss(0,.12,ph)*(1-ss(.86,1,ph))*cl(yr);sp.push({k:'sun',at:[X,70,H],s:13,I:d*Y/Math.max(.001,yr)*.9*(yr>0?1:0),x:0,c0:[1,.52,.20],c1:[1,.86,.55]});const p2=(ph+.5)%1;sp.push({k:'sun',at:[mix(-24,24,p2),72,9+13*Math.sin(p2*Math.PI)],s:8,I:ss(0,.12,p2)*(1-ss(.86,1,p2))*.55*cl(yr)*(1-ss(7.4,8.5,t)),x:0,c0:[.35,.45,.75],c1:[.85,.90,1]})}
  /* the sky gathers, opens, and Lord Brahma comes down on his lotus */
  if(e){const y=23,by=mix(17,8.0,come)+bob(clk,.16,.8),dk=[.05,.05,.075],lt=k=>[mix(.13,1.,k),mix(.13,.74,k),mix(.17,.46,k)];
   sp.push({k:'beam',at:[0,34,11],s:[20,13],I:open*.55,x:.85,c0:[1,.50,.20],c1:[1,.85,.55],sd:1});
   for(let i=0;i<9;i++){const a=i/9*6.283+.4,r=mix(30,mix(9.5,15,open),ss(0,2.6,e));sp.push({k:'cloud',at:[Math.cos(a)*r*1.35+bob(clk,.5,.3,i),36+i*.7,14+Math.sin(a)*r*.42],s:[13,6.2],sd:i+.3,I:ss(0,1.8,e)*.92,c0:dk.map((x,j)=>mix(x,[.34,.19,.15][j],open)),c1:lt(open)})}
   sp.push({k:'halo',at:[0,y+3,by+1.6],s:13.5*mix(.5,1,come),I:come*.95*(1-leave*.4),c0:[1,.46,.14],c1:[1,.88,.60],sd:2});
   const raise=ss(5.6,7.6,e)*7;
   sp.push({fig:'brahma',at:[0,y,by],s:5.0,f:raise,dis:ss(1.7,4.6,e)*1.02,ca:[1.18,1.10,1],gc:[.62,.40,.17].map(x=>x*mix(2.4,.34,ss(4,8,e))),gp:[0,.28,2.6,2.6],sway:.004});
   for(let i=0;i<6;i++)sp.push({k:'cloud',at:[[-6.3,6.0,-2.7,3.0,0,-9.5][i]+bob(clk,.35,.4,i*2),y-1-i*.12,by-[4.4,4.6,5.1,5.0,5.5,4.9][i]],s:[[6.4,2.5],[6.2,2.5],[5.6,2.3],[5.8,2.2],[7.4,2.4],[5,2]][i],sd:i*1.7+5,I:ss(2.2,4.4,e)*.96,c0:[.46,.25,.17],c1:[1,.86,.66]});
   sp.push({k:'ring',at:[0,y-2,by+.5],s:16,I:e<4.8&&e>1.6?.7:0,x:ss(1.6,4.7,e)})}
  /* Ravana: always whole. His nine other heads leave as light, and return */
  const RV=1.7,base=[0,-1.05,1.39],raise=ss(7.6,8.6,t)*4.05+ss(4.6,6.6,e)*4.95,hold=mix(1.05,.55,storm),ho=come*1.0;
  const fire=[1.5,1.32,1.2].map(x=>x*hold*fk(3,.10)),holy=[ho*1.25,ho*1.15,ho];const hx=i=>{const k=i<4?i-4:i-3;return k*.262},hz=i=>1.675-Math.abs(i<4?i-4:i-3)*.018;
  for(const i of[0,8,1,7,2,6,3,5,4]){const g=gone(i),x=hx(i),d=Math.abs(i<4?i-4:i-3);if(g<1)sp.push({fig:'rhead',at:[x,-1.0+d*.05,hz(i)+bob(clk,.006,1.1)],zb:.3,s:RV*(1-.028*d),dis:1.02-g*1.05,ca:fire,cb:holy,I:cl(1.4-g*1.4+.0),ec:GOLD})}
  sp.push({fig:'ravana',at:[base[0],base[1],base[2]+bob(clk,.006,1.1)],zb:.34,s:RV,f:raise,ca:fire,cb:holy,sway:.0015});
  const slot=[0,1,2,3,4,6,7,8,9];for(let i=0;i<9;i++){const o=ORD9.indexOf(i),F=FI[slot[i]],H=[hx(i),-1,hz(i)],k=cl((t-5-o*.27)/.42),r=back?cl((back-.2-o*.16)/1.1):0;if(k>0&&k<1)sp.push({k:'orb',at:lift(H,[F[0],F[1],1.5],1.5,k),zb:.5,s:1.5,I:Math.sin(k*3.14)*1.5+.1,c0:[1,.50,.14],c1:PALE});if(r>0&&r<1)sp.push({k:'orb',at:lift([F[0],F[1],1.6],H,1.9,r*r*(3-2*r)),zb:.5,s:1.35,I:Math.sin(r*3.14)*1.5+.1,c0:GOLD,c1:PALE})}
  return{s,w,mv:[Math.sin(t*.35)*.12,.05+.25*ss(3,9,t)+come*.45,-.95*push],rot:[0,0],pan:0,zm:[1+.05*ss(3.4,5,t)*(1-ss(7.3,8.6,t)),0,-.0],up:come*(1-leave)*.16,fog:[.0022+.02*ss(10.6,11.5,t),br>.05?[.30*br+.02,.17*br+.02,.08*br+.03]:[.012,.018,.032],mix(.34,.9,ss(10.8,11.5,t))],fl:I.map((a,i)=>[a*fk(i,.08)*.95,Math.min(1.7,a)]),gd:come*.3,em:[Math.max(.12,I.reduce((a,b)=>a+b)/10),[0,4.5,.6],[17,6,8,1]],sp}}
 if(t<15.87){const s=SC.lanka,a=el('vimana',t>11.7,()=>shimmer()),b=el('sunset',t>13.95,()=>boom()),k=ss(4.6,7.4,a)*.55+ss(.2,3.2,b)*.45,d=mix(1.08,.16,k),l=mix(.55,1.35,k),still=ss(1,4,b);
  const u=ss(0,7.2,a),vx=mix(88,8,u),vy=mix(60,86,u),vz=mix(66,63,u)+Math.sin(u*3.14)*10+bob(clk,.5,.9);
  sp.push({k:'sun',at:[-128,300,mix(112,104,ss(0,8,a+b))],s:92,I:1.05*(1-ss(15.2,15.9,t)*.3),x:ss(.3,3.4,b),c0:[1,.42,.16],c1:[1,.84,.55]});
  for(let i=0;i<7;i++)sp.push({k:'cloud',at:[[-128,-86,-40,20,70,122,-10][i]+mix([-60,-50,-30,40,50,60,0][i],0,ss(.0,1,k))+bob(clk,1.6,.2,i),215+i*3,[104,122,112,124,114,106,134][i]],s:[[46,17],[42,17],[40,14],[46,16],[42,16],[44,18],[50,15]][i],sd:i*1.3+2,I:mix(.42,.96,k),c0:[mix(.42,.05,k),mix(.17,.045,k),mix(.13,.07,k)],c1:[mix(1,.36,k),mix(.62,.17,k),mix(.42,.15,k)]});
  sp.push({k:'orb',at:[vx,vy+1,vz],s:17,I:.55*cl(a),c0:[1,.50,.16],c1:PALE});sp.push({fig:'vimana',at:[vx,vy,vz],s:1.75,I:cl(a*2),ca:[1.15,1.02,.9],rz:mix(-.10,0,u),sway:0});
  for(let i=0;i<9;i++){const q=cl(a-.25*i*.6);const uu=ss(0,7.2,Math.max(0,a-.13*(i+1)));if(u<.985)sp.push({k:'orb',at:[mix(88,8,uu)+3,mix(60,86,uu)+1,mix(66,63,uu)+Math.sin(uu*3.14)*10-1.5],s:5.5-i*.42,I:(.5-i*.05)*cl(a),c0:[1,.48,.14],c1:GOLD})}
  return{s,w:[[1,1,1].map(x=>x*mix(.35,1.25,k)),[l,l*mix(1,.82,k),l*mix(1,.7,k)],[d*1.06,d*.96,d*.9]],lf:.8,mv:[mix(-4,3,ss(11.5,15.9,t)),mix(0,2.4,ss(11.5,15.9,t)),-mix(0,20,ss(11.5,15.9,t))],rot:[0,0],pan:0,zm:[1.02+.10*ss(13.9,15.4,t),0,0],fog:[mix(.00075,.0006,k),[mix(.30,.05,k),mix(.10,.025,k),mix(.05,.03,k)]],fl:[],gd:0,em:[0,[0,0,0],[1,1,1,1]],sp,calm:still}}
 if(t<20.3){const s=SC.swarga,a=el('heaven',t>15.95,()=>shimmer()),b=el('human',t>17.55,()=>bell(65.4)),c=ss(.2,3.4,a),g=.55+.2*c+.05*Math.sin(clk*.9),y=26,by=6.4+bob(clk,.18,.7),fall=ss(3.2,6.4,b);
  sp.push({k:'halo',at:[0,y+4,by+1.3],s:15.5,I:c*1.0+.25*ss(.6,2,b),c0:[1,.44,.16],c1:[1,.88,.62],sd:4});
  for(let i=0;i<8;i++)sp.push({k:'cloud',at:[[-24,24,-15,16,-31,32,-8,9][i]+bob(clk,.7,.22,i),34+i,[5.2,5.8,2.4,2.2,10,11,-.4,-.6][i]],s:[[13,5.6],[13,5.8],[11,4.6],[11,4.4],[14,7],[14,7],[11,3.8],[11,3.6]][i],sd:i*2.1+1,I:.97,c0:[.50,.25,.24],c1:[1,.80,.60]});
  sp.push({fig:'brahma',at:[0,y,by],s:4.4,f:ss(.6,2.4,b)*7,dis:1,I:1,ca:[1.12,1.04,.95],gc:[.55,.36,.16].map(x=>x*mix(1.5,.4,c)),gp:[0,.28,2.7,2.7],sway:.004});
  for(let i=0;i<7;i++)sp.push({k:'cloud',at:[[-5.4,5.6,-1.8,2.1,0,-11,11.5][i]+bob(clk,.4,.36,i*2),y-2-i*.2,by-[4.3,4.4,4.9,4.9,5.6,5.2,5.0][i]],s:[[6.6,2.6],[6.6,2.5],[5.8,2.2],[5.8,2.2],[8.6,2.7],[8,3],[8,3]][i],sd:i*1.9+9,I:.97,c0:[.52,.28,.22],c1:[1,.88,.70]});
  if(b){const h=[-1.05,y-1.6,by-1.62];sp.push({k:'orb',at:fall<=0?h:lift(h,[-.6,9,1.0],2.2,fall),s:mix(.7,1.9,ss(1.8,3.4,b)),I:ss(1.8,3,b)*1.5*(1-ss(.9,1,fall)*.8),c0:GOLD,c1:[1,1,.96]});sp.push({k:'beam',at:[-.6,9.4,1.2],s:[2.4,2.7],I:ss(.75,1,fall)*.7,x:.6,c0:GOLD,c1:PALE,sd:3})}
  for(let i=0;i<5;i++)sp.push({k:'cloud',at:[[-7,7.4,-2.6,3.0,0][i]+bob(clk,.3,.3,i*3),4.6+i*.12,[-.1,-.2,-.35,-.3,-.45][i]],s:[[4.4,1.3],[4.4,1.2],[3.4,.95],[3.4,.9],[5,1]][i],sd:i*1.4+20,I:.9,c0:[.55,.32,.27],c1:[1,.90,.76],top:1});
  return{s,w:[[.35,.35,.35],[.62,.58,.56],[g*.95,g*.9,g*.85]],mv:[mix(-.35,.35,ss(15.87,20.3,t)),mix(-.1,.25,ss(15.9,20,t)),-mix(0,1.5,ss(15.87,20.3,t))],rot:[0,0],pan:0,fog:[.0006+.01*ss(19.6,20.3,t),[.50,.30,.22],mix(.4,.9,ss(19.7,20.3,t))],fl:[],gd:.5,em:[.5,toCam(s.v,[0,12,1]),[26,10,14,1.4]],emc:[1,.80,.48],ems:.06,sp}}
 if(t<29.3){const s=SC.yajna,pry=el('pray',t>22.8,()=>thud()),m=el('rise',t>24.72,()=>{shimmer();setTimeout(()=>conch(),500)}),up=ss(.5,4.6,m),g=ss(.2,2.6,m)*(1-.25*ss(27.6,28.4,t)),fr0=mix(.42,1,ss(0,1.4,pry)),wh=pry?1+.5*Math.exp(-pry*1.6)*Math.min(1,pry*5):1,f=.75*fk(0,.12)*fr0*wh*(1-.25*g);
  const Z=mix(.9,2.62,up)+bob(clk,.03,.8);
  if(m){sp.push({k:'beam',at:[0,9.5,4.8],s:[3.4,4.3],I:g*.45,x:.55,c0:[1,.50,.18],c1:PALE,sd:2});sp.push({k:'halo',at:[0,9.7,Z+1.02],s:2.9,I:up*.85,c0:[1,.45,.14],c1:[1,.88,.58],sd:7});
   sp.push({fig:'messenger',at:[0,9.25,Z],s:1.36,f:ss(3.4,6,m)*4,dis:ss(.4,3.6,m)*1.02,ca:[1.12,1,.86],gc:[.6,.36,.12].map(x=>x*mix(2.6,.35,ss(2,6,m))),gp:[0,.66,3.4,4.2],sway:.004});sp.push({k:'ring',at:[0,9.2,2.6],s:4.6,I:m<2.4?.6:0,x:cl(m/2.4)});
   /* the payasa travels to each queen as light */
   const bowl=[0,8.7,Z+.42],Qs=[[1.15,3.75,1.35],[1.85,4.05,1.35],[2.5,4.5,1.35]];for(let j=0;j<4;j++){const e=el('give'+j,shareStep>j),k=cl(e/1.5);if(!e)continue;const q=Qs[ORDER[j]];if(k<1)sp.push({k:'orb',at:lift(bowl,q,1.1,k*k*(3-2*k)),s:.62*[1,.8,.62,.62][j],I:1.5*cl(1.2-Math.max(0,k-.85)*5),c0:GOLD,c1:PALE});else sp.push({k:'orb',at:q,zb:.4,s:.95,I:.35*(1-ss(28.4,29.2,t))*(.85+.15*Math.sin(clk*2+j)),c0:GOLD,c1:PALE})}}
  return{s,w:[[1.1,1.1,1.1],[f,f,f],[g*.42,g*.38,g*.32],[1,.96,.9].map(x=>x*(.62+.25*g)*fk(6,.05))],mv:[mix(.09,-.07,ss(20.3,28,t)),mix(-.05,.16,ss(21,27,t)),-mix(0,.16,ss(20.3,29.3,t))-.06*up],rot:[0,0],pan:0,zm:[1+.05*ss(20.3,29.3,t)+.05*up,0,0],up:.10*up,fog:[.004+.03*g*.25+.09*ss(28.4,29.3,t),[.10+.3*g,.055+.19*g,.03+.09*g],mix(.3,.95,ss(28.5,29.3,t))],fl:[[fk(0,.06)*fr0*wh*(1+.1*g),(.55+.45*fr0)*wh*(1+.18*g)],...[1,2,3,4].map(i=>[fk(i,.1)*.9,1])],gd:g,em:[.6+g*1.2,toCam(s.v,[0,9.2,1.1]),[2.6+4*g,5.5,2.6+3*g,.5]],sp}}
 if(t<33.9){const s=SC.ayodhya,sp1=el('spring',t>29.9),fe=el('feast',t>31.8,()=>{bell(196);setTimeout(()=>conch(),700)}),d=mix(.25,1,Math.max(ss(0,4,sp1),ss(30,32.4,t)));
  sp.push({k:'sun',at:[-104,300,mix(52,92,d)],s:74,I:.75*d,x:0,c0:[1,.52,.24],c1:[1,.90,.66]});
  for(let i=0;i<6;i++)sp.push({k:'cloud',at:[[-96,-52,-8,44,88,20][i]+bob(clk,1.5,.16,i)+t*.6,190+i*4,[58,74,84,72,60,96][i]],s:[[34,10],[36,11],[34,9],[36,11],[34,10],[40,9]][i],sd:i*1.1+30,I:.72,c0:[mix(.10,.58,d),mix(.11,.33,d),mix(.18,.30,d)],c1:[mix(.24,1,d),mix(.24,.78,d),mix(.34,.60,d)]});
  if(sp1&&!RM)for(let i=0;i<7;i++){const u=((sp1*.045+i*.018+.02)%1),r=Math.abs(i-3);sp.push({k:'swan',at:[mix(-46,50,u)-r*2.6,58+i,24+Math.sin(u*3.1)*7-r*.7+bob(clk,.3,1.2,i)],s:2.5,sd:i,I:.95,c0:[.55,.36,.28],c1:[1,.95,.88]})}
  return{s,w:[[1,1,1].map(x=>x*mix(1.6,.2,d)),[1,1,1].map(x=>x*mix(1.35,.4+.35*ss(0,2,fe),d)),[d*1.02,d*1.0,d*.97]],lf:.8,mv:[mix(-.9,.7,ss(29.3,35,t)),mix(-.1,.8,ss(30,34,t)),-mix(0,4,ss(29.3,34,t))],rot:[0,0],pan:0,zm:[1+.06*ss(31.6,33.2,t),0,0],fog:[mix(.0006,.0009,d)+.012*(1-ss(29.3,30.4,t)),[mix(.012,.46,d),mix(.02,.27,d),mix(.036,.15,d)]],fl:[],gd:0,em:[Math.max(.35*ss(0,2,sp1),ss(0,1.5,fe)),[0,16,-34],[60,-22,40,3]],petal:1,sp}}
 const s=SC.janma,a=el('birth',t>34.05,()=>{shimmer();setTimeout(()=>conch(),900);setTimeout(()=>bell(196),4300)}),v=ss(.5,2.8,a)*(1-ss(4.2,6,a)),pour=ss(3.9,5.9,a),born1=ss(5.2,7.2,a),g=.25*v+born1*(.95+.05*Math.sin(clk*1.4));
 if(a){sp.push({k:'halo',at:[0,10.0,3.0],s:2.9,I:v*.95,c0:[1,.48,.18],c1:[1,.90,.66],sd:9});sp.push({k:'beam',at:[0,11,3.3],s:[1.8,3.1],I:Math.max(pour*(1-ss(6.5,9,a)),.22*born1)*.9,x:.42,c0:GOLD,c1:PALE,sd:5});
  sp.push({fig:'vishnu',at:[0,9.35,2.72-pour*.75],s:.92*(1-pour*.35),dis:a<4?ss(.4,2.8,a)*1.02:1.02-ss(4,6,a)*1.05,ca:[1.06,1.02,1],gc:[.52,.34,.15].map(x=>x*mix(2.2,.35,ss(1,3.4,a))),gp:[0,.52,3.4,4.4],sway:.003});
  if(!RM)for(let i=0;i<14;i++){const k=cl((a-3.9-i*.10)/1.5);if(k>0&&k<1)sp.push({k:'orb',at:lift([Math.sin(i*2.4)*.8,10.8,2.3+(i%7)*.33],[Math.sin(i)*.25,10.1,1.62],.25,k*k),s:.34,I:Math.sin(k*3.14)*1.2,c0:GOLD,c1:PALE})}
  sp.push({k:'orb',at:[0,10.0,1.66],zb:.5,s:2.1,I:born1*.55*(.92+.08*Math.sin(clk*1.5)),c0:[1,.62,.24],c1:PALE});sp.push({k:'ring',at:[0,10,1.7],s:6,I:a>5.2&&a<8?.7:0,x:cl((a-5.2)/2.8)})}
 return{s,w:[[1,1,1],[.62,.62,.62].map(x=>x*fk(2,.07)),[.55,.52,.48],[g*.78,g*.74,g*.66]],mv:[mix(-.12,.12,ss(33.9,37.4,t)),mix(0,.12,ss(34,37,t)),-mix(0,1.1,ss(33.9,37.4,t))-.6*born1],rot:[0,0],pan:0,up:.05,fog:[.004,[.16+.2*g,.10+.13*g,.055+.06*g],.36],fl:s.fl.map((_,i)=>[fk(i,.08)*.8,.95]),gd:0,em:[.45+born1*.4,[0,5,-13],[17,-8,14,1.6]],petal:1,pz:.22,sp}}
/* phases two to twelve: who is there, what they do, and what the light does, line by line */
const TNT={night:[.46,.55,.80],day:[1.04,1,.93],dusk:[1.08,.74,.50],dawn:[1.04,.86,.70],lamps:[1.06,.76,.48],fire:[1.05,.70,.42],base:[.95,.76,.56],bolt:[.7,.8,1.05],glow:[1,.86,.52],gold:[1.1,.88,.55],flash:[1.1,1,.8],fill:[1,.8,.6],l0:[1,.72,.44],l1:[1,.72,.44],god:[1.1,.95,.7]};
let sp,TC,TI,CLK,bT;
const b=n=>{const B=BE[n-1];if(!B)return 0;const on=bT>=B[0]-.15,k=`${PH}b${n}`;if(!on){delete born[k];return 0}if(TEST){const N=BE[n];return N&&bT>=N[0]-.15?99:TB}return el(k,1)};
const bs=(n,a,z)=>ss(a,z,b(n)),an=i=>ANS[i]||{ps:0,p:0,n:0},cp=i=>an(i).ps||0,cd=i=>{const d=gate>i||an(i).done;return el(`${PH}c${i}`,d)},sel=i=>an(i).sel;
const once=(k,on,f)=>{const id=`${PH}o${k}`;if(on&&!born[id]){born[id]=1;if(!TEST)f()}else if(!on)delete born[id]};
const tint=(o,k=1)=>TC.map((x,i)=>x*TI*k*(o?o[i]:1));
const P_=(n,x,y,z,s=1,o={})=>{const f=FIG[n];if(!f)return;const I=o.I??1;if(I<=.01)return;const w=o.walk&&!RM?Math.abs(Math.sin(CLK*5.2+(o.sd||0)))*.022*s:0;if(!o.air)sp.push({k:'shadow',at:[x,y+.02,z+.02],s:[.62*s*(o.w||1),.10*s],I:.62*I*(o.dis==null?1:cl(o.dis))});sp.push({fig:n,at:[x,y,z+f[6]*s+w+(o.dz||0)],s,I,dis:o.dis??1,f:o.f||0,ca:o.ca||tint(o.c,o.k||1),gc:o.gc&&o.gc.map(x=>x*.45),gp:o.gp||[0,.42,2.6,2.6],sway:o.sway??.0022,rz:o.rz||0,flip:o.flip,ec:o.ec,zb:o.zb??.12,sd:o.sd})};
const G_=(k,at,s,I,o={})=>{if(I>.004)sp.push({k,at,s,I,...o})};
const orb=(at,s,I=1,o={})=>G_('orb',at,s,I,{c0:GOLD,c1:PALE,...o}),halo=(at,s,I,o={})=>G_('halo',at,s,I,{c0:[1,.46,.15],c1:[1,.90,.64],...o}),beam=(at,s,I,o={})=>G_('beam',at,s,I,{x:.55,c0:[1,.62,.26],c1:PALE,...o}),flame=(at,s,I=1,o={})=>G_('flame',at,s,I,o),wave=(at,s,k)=>{if(k>0&&k<1)G_('ring',at,s,.75,{x:k,c0:GOLD,c1:PALE})};
const cloud=(at,s,sd,I,a,z)=>G_('cloud',at,s,I,{sd,c0:a||TC.map(x=>x*TI*.34),c1:z||TC.map(x=>x*TI*.95)});
const fly=(a,z,h,k,s,I=1,o)=>{k=cl(k);if(k>0&&k<1)orb(lift(a,z,h,k*k*(3-2*k)),s,I*Math.min(1,Math.sin(k*3.14)*2.2),o)};
const arrow=(a,z,k,s=1.6,o={})=>{if(k>0&&k<1){const p=[0,1,2].map(i=>mix(a[i],z[i],k)),sc=mix(1,.35,cl((p[1]-a[1])/60));G_('arrow',p,[s*sc,s*sc*.10],1.2,{rz:Math.atan2((z[2]-a[2])/(1+Math.abs(z[1]-a[1])*.05),(z[0]-a[0])),...o})}};
const bolt=(at,s,sd,I)=>G_('bolt',at,s,I,{sd,c0:[.45,.62,1],c1:[.95,.97,1]});
const suns=(e,n,y,w,h,s,I)=>{const ph=(e*.16)%1;for(const[q,c0,c1,k]of[[ph,[1,.55,.22],[1,.88,.6],1],[(ph+.5)%1,[.35,.45,.75],[.86,.90,1],.6]])G_('sun',[mix(-w,w,q),y,n+h*Math.sin(q*3.14)],s*k,I*ss(0,.14,q)*(1-ss(.86,1,q))*k,{x:0,c0,c1})};
const petals=(I)=>({em:[I,[0,16,-34],[60,-22,40,3]],petal:1,pz:.4});
const birds=(e,x0,x1,y,z,s,n=6)=>{if(!RM)for(let i=0;i<n;i++){const u=(e*.05+i*.015)%1,r=Math.abs(i-2.5);G_('swan',[mix(x0,x1,u)-r*s,y+i,z+Math.sin(u*3)*s*2-r*s*.3+bob(CLK,s*.12,1.2,i)],s,.92,{sd:i,c0:[.62,.52,.48],c1:[1,.98,.95]})}};
const smoke=(x,y,z,s,I,n=5,sd=0)=>{for(let i=0;i<n;i++)cloud([x+Math.sin(i*2.1+sd)*s*.5+bob(CLK,s*.12,.5,i),y+i*.05,z+Math.cos(i*1.7+sd)*s*.35],[s*(.7+.12*i),s*(.42+.06*i)],i*1.7+sd,I,[.02,.012,.02],[.20,.10,.13])};
const ACTS={
2(i,t){if(i==0){suns(1.1,70,800,330,190,190,.7);birds(b(2)+3,-46,50,58,24,2.4);const k=bs(2,.2,5);P_('sage_b',mix(2.8,1.3,k),-6.8,4.0,.95,{I:b(2)?ss(0,.8,b(2)):0,walk:k<1,air:1})}
 if(i==1){const k=bs(3,0,3.4),go=cd(0)&&sel(0)!=0?cd(0):gate>0?9:0;P_('vishva',mix(-3.9,-2.3,k),6.0,0,1.10,{walk:k<1,gc:[.3,.18,.08]});halo([-2.3,6.5,1.75],1.25,k*.42);const w=ss(.2,2.2,go);if(go){P_('rama_fold',mix(.9,.55,w),5.6,0,1.0,{dis:ss(0,1.6,go)*1.02});P_('laksh_f',mix(2.0,1.5,w),6.2,0,.97,{dis:ss(.5,2.1,go)*1.02});orb([.55,5.5,1.2],2.2,.35*w)}if(b(4)&&!go)smoke(-.55,4.6,2.3,.9,.18*bs(4,.5,3),3)}
 if(i==2){const w=bs(5,0,6),y=mix(4.2,6.6,w),dk=bs(6,.4,4)*(1-bs(7,3.2,5)),dr=bs(7,.6,1.4)*(1-bs(8,0,1));P_('sage_b',-1.45,y+.8,.1,1,{walk:w<1&&w>0});P_('lakshp_b',1.35,y+.5,.1,.98,{walk:w<1&&w>0,sd:2});P_(dr>.5?'ramap_draw':'ramap_b',.05,y,.1,1,{walk:w<1&&w>0,sd:1});
  if(dk>0){for(let j=0;j<8;j++)cloud([Math.sin(j*1.9+CLK*.3)*4.4,17+j*.3,3.4+Math.cos(j*2.3+CLK*.24)*2.4],[4.6,3.3],j*1.3,dk*.92,[.015,.008,.012],[.20,.05,.05]);orb([-.75,16,4.4],1.1,dk*.9,{c0:[1,.12,.04],c1:[1,.6,.3]});orb([.75,16,4.4],1.1,dk*.9,{c0:[1,.12,.04],c1:[1,.6,.3]})}
  const e=b(7);if(e&&e<5)for(let j=0;j<9;j++){const k=(e*.7+j*.21)%1.2;if(e>j*.12&&e<3.4)P_('rock',Math.sin(j*2.7)*4,8+j*.7,mix(7,.0,k*k),.32,{air:1,rz:e*2+j,I:1-ss(3,3.4,e)})}arrow([.4,6.4,1.5],[0,16,4.4],(e-2.6)/.45,2.6);once('t',e>3,()=>boom());wave([0,16,4.4],8,(e-3)/1.6);if(e>3&&e<4.6)orb([0,16,4.4],9,(1-ss(3,4.6,e))*1.4);
  const g=b(8);if(g){beam([.05,6.9,3.2],[2.4,3.4],bs(8,.6,2.6)*.8);for(let j=0;j<8;j++){const a=j/8*6.283+g*.5,r=mix(5.5,mix(1.35,.1,ss(5,7,g)),ss(.2,3.2,g));orb([.05+Math.cos(a)*r,6.6+Math.sin(a)*r*.3,mix(5,1.7,ss(0,3.2,g))+Math.sin(a*2)*.2],.95,bs(8,.1+j*.12,1+j*.12)*(1-ss(6.2,7.2,g)*.8),j%2?{c0:[.4,.62,1],c1:[.95,.97,1]}:{})}wave([.05,6.4,1.4],5,(g-6.2)/1.5);return{em:[.9,toCam(SC.forest.v,[0,9,1]),[14,7,10,1]],emc:[1,.86,.5],ems:.055}}}
 if(i==3){const st=bs(11,.2,2.4),h=cp(1),d=cd(1),w=ss(1.2,4,b(12));P_('sage_b',-1.75,5.0,0,1);P_('lakshp_b',-.98,5.5,0,.96);
  if(!b(12))P_('ramap_b',mix(.05,0,st),mix(4.8,8.2,st),mix(0,0,st),1,{walk:st>0&&st<1});
  P_('sitar_f',2.0,8.6,0,1,{I:b(9)?1-ss(0,.6,b(12)):0,dis:bs(9,.2,2)*1.02});halo([2.0,9,1.45],1.3,bs(9,.8,2.6)*.55*(1-ss(0,.6,b(12))));
  if(b(10)&&!b(12))for(let j=0;j<3;j++)orb([-1.6+j*1.6,10.4,1.7],1.7,(.22+.12*Math.sin(CLK*1.4+j))*bs(10,.5,2));
  G_('beam',[0,10.6,3.1],[1.9,3],h*.9*(1-ss(0,2,d)*.4),{x:.5,c0:[.55,.70,1],c1:PALE});orb([0,10.4,1.7],mix(.6,4.4,h),h*1.2*(1-ss(.3,2.2,d)),{c0:[.7,.8,1]});
  if(d){for(const q of[-1,1])arrow([0,10.3,1.7],[q*5,9.6,3.4],d/.9,2.2,{c0:[1,.8,.4]});wave([0,10.3,1.8],7,d/1.8)}
  if(b(12)){halo([0,9.9,1.45],2.7,w*.9);P_('couple',0,9.2,.0,1.06,{dis:ss(.6,3,b(12))*1.02,w:2,gc:[.4,.26,.12]});return petals(w)}}
 if(i==4){halo([0,-5.4,5.5],2.9,bs(13,0,2)*.9);P_('couple',0,-6.2,3.9,1.0,{air:1,gc:[.3,.2,.1],dis:bs(13,.1,1.8)*1.02});birds(b(13)+4,-46,50,58,25,2.4);return petals(1)}},
3(i,t){if(i==0){for(let j=0;j<26;j++){const u=(j*.618)%1,k=(CLK*.03+j*.137)%1;orb([mix(-34,34,u),30+j%5*6,mix(4,34,k)],.95,bs(2,j*.06,1.5+j*.06)*(1-k)*.9,{c0:[1,.52,.16]})}if(b(2))P_('dash',mix(-2.8,-1.45,bs(2,0,3)),-6.8,4.0,.95,{air:1,I:ss(0,1,b(2))})}
 if(i==1){const c=cd(0),fl=b(5)>0,kx=-.35;const wh=cp(0)*(1-ss(0,3,b(5)));
  if(!fl){P_('kaikeyi_f',kx,5.7,0,1.0);orb([kx,6.2,1.3],2.6,.34*(1-bs(4,1,3))*bs(3,.3,2))}else P_('kaikeyi_s',kx,5.7,0,1.0,{dis:1,k:.95});
  if(b(4)){const m=bs(4,.2,3.4),out=ss(0,2.4,b(5));P_('manthara',mix(-4.4,mix(-1.55,-1.15,wh),m)-out*3.6,5.35,0,1.0,{walk:m<1||out>0&&out<1,I:1-ss(.7,1,out)})}
  if(wh>.02){smoke(-1.0,6.0,1.9,mix(.9,2.5,wh),wh*.62,7);for(let j=0;j<4;j++)fly([-1.1,5.3,1.4],[kx-.05,5.5,1.55],.3,(performance.now()-an(0).at)/900-j*.12,.5,.9,{c0:[.7,.08,.10],c1:[1,.4,.3]})}
  if(b(5)){const e=bs(5,.6,3.4),d=bs(7,.3,2.4),m=ss(0,2.4,b(8));P_('dash',mix(4.2,1.15,e),mix(5.0,5.15,d),-.42*d,1.0,{walk:e<1,rz:-.30*d,I:1-m});}
  if(b(6)&&b(6)<99||b(6)&&!b(8))for(let j=0;j<2;j++){const k=bs(6,.4+j*2.2,1.8+j*2.2)*(1-ss(0,2,b(8)));orb([kx+(j?.75:-.75),5.3,mix(1,2.35,k)+bob(CLK,.04,1.2,j)],1.25,k,j?{c0:[1,.30,.16]}:{});}
  if(b(7)&&!b(8))suns(b(7)*.8,3.4,30,5,1.6,2.4,.5);
  if(b(8)){const e=bs(8,.8,3.4);P_('rama_fold',mix(3.6,.95,e),4.95,0,1.0,{walk:e<1,gc:[.28,.18,.10]});halo([.95,5.4,1.65],1.35,e*.62);beam([.95,5.6,2.2],[1.3,2.3],e*.34)}}},
4(i,t){if(i==0){suns(1.0,70,800,330,190,190,.6);const lv=bs(3,.4,8);if(b(2)&&!b(3)){P_('sita_f',-.75,-6.8,4.0,.92,{air:1,I:bs(2,0,1)});P_('rama_f',.5,-6.8,4.0,.95,{air:1,I:bs(2,0,1)});for(let j=0;j<3;j++)orb([-.75+j*.6,-6.6,5.0+Math.sin(j)*.2],.5,.4*bs(2,3,5))}
  if(b(3)){P_('ratha1',mix(-7.4,6.4,lv),-3.2,4.1,.66,{f:(CLK*7)%3,air:1,sway:0,dz:RM?0:Math.abs(Math.sin(CLK*8))*.04});for(let j=0;j<6;j++)cloud([mix(-7.4,6.4,lv)-2.0-j*.55,-3.1,4.3+j*.06],[.8+.1*j,.42+.05*j],j,.45*(1-j*.12),tint([.5,.36,.26]),tint([.95,.78,.6]))}}
 if(i==1){const e=bs(4,0,3),k=Math.sin(CLK*.7)*.02;P_('rama_f',.3,13.1,.14+k,1,{air:1});P_('sita_f',1.15,13.15,.14+k,1,{air:1});P_('laksh_f',2.05,13.2,.14+k,.98,{air:1});P_('guha',mix(-3.4,-1.35,e),13.0,.14+k,1,{air:1,walk:e<1});orb([-.5,12.9,1.5],2.4,.4*bs(4,2.4,4)*(1-bs(5,0,2)));birds(b(5),-24,26,46,11,1.5);for(let j=0;j<6;j++)cloud([-16+j*6.4+bob(CLK,.8,.12,j),30+j,1.4],[8,1.3],j*1.9,.5)}
 if(i==2){const e=b(6),g=ss(5.2,8.6,e);P_('kausal_s',-1.05,5.5,0,.98);P_('dash',.55,5.6,-.25-.35*ss(2,5,e),1.0,{rz:-.16-.16*ss(2,5,e),I:1-g*.96});for(let j=0;j<12;j++)fly([.5+Math.sin(j)*.3,5.4,1.1+j%4*.2],[-1.9+Math.sin(j*2)*.3,9.9,3.2],1.0,(e-5.6-j*.18)/2.6,.42,1.1);orb([-1.9,10,3.2],3,ss(7,9,e)*.7)}
 if(i==3){const d=cd(0),hv=gate>0||d&&sel(0)==2;P_('rama_f',.35,7.4,.05,1);P_('sita_f',1.3,7.9,.05,1);P_('laksh_f',2.3,8.3,.05,.98);const e=bs(7,.3,3.6);if(!d||sel(0)!=2&&gate<1)P_('bharat_f',mix(-3.8,-.95,e),6.9,.05,1,{walk:e<1});else P_('bharata',-.95,6.9,.05,1,{gc:[.3,.2,.08]});if(b(8))halo([.35,7.8,1.75],1.3,bs(8,.4,2.4)*.6);if(d&&sel(0)==2||gate>0){fly([.35,7.2,.25],[-.95,6.7,2.1],.9,d/1.6,.9,1.3);orb([-.95,6.7,2.12],1.3,ss(1.2,2.4,d)*.9)}}
 if(i==4){const e=bs(9,.2,4),r=b(10)>0;if(!r)P_('bharata',mix(-1.9,-.05,e),mix(4.6,7.4,e),0,1,{walk:e<1,I:1});else P_('bharat_sb',0,6.6,0,1.05);const k=Math.max(ss(3.4,5.4,b(9)),r?1:0);halo([0,11.2,1.75],1.9,k*.85);orb([0,10.4,1.62],1.7,k*.9*(.9+.1*Math.sin(CLK*1.4)));beam([0,10.8,3.6],[1.3,2.4],k*.5);if(r)suns(b(10)*1.2,2.6,60,13,5,7,.6)}},
5(i,t){if(i==0){const e=bs(2,.2,2.4);P_('rama_f',-.35,7.8,.05,1);P_('sita_f',.75,8.3,.05,1);P_('laksh_f',-2.6,8.6,.05,.98);birds(b(2)+6,-18,20,40,10,1.1,5);return petals(.35)}
 if(i==1){P_('ravanas',0,15.0,1.98,1.05);smoke(0,16.6,4.6,2.2,.4,5);const e=bs(3,.2,2.6);P_('maricha',mix(3.4,.95,e),7.4,0,1,{walk:e<1});if(b(3)>3)orb([-.6,9,2.2],1.8,bs(3,3,5)*.6*(1-bs(4,0,1.5)));}
 if(i==2){const e=b(5),k=ss(1.0,5.2,e),run=b(6)?ss(2.6,6,b(6)):0,sh=b(7),x=mix(mix(-6.4,.9,k),7.4,run),dy=mix(mix(12,9.2,k),16,run),mv=k<1&&k>0||run>0&&run<1;const cam=!sh;
  if(cam){P_('rama_b',-1.35,5.3,.1,.98,{});P_('sita_b',-.45,5.0,.1,.98);P_('laksh_b',-2.25,5.6,.1,.96);if(e)P_('deer',x,dy,.12,.82,{f:mv?(CLK*5)%3:0,ca:tint([1.25,1.05,.7]),dz:mv&&!RM?Math.abs(Math.sin(CLK*5))*.14:0,sway:0});if(e){orb([x,dy-.1,1.05],3.2,.5*k*(1-run*.8));for(let j=0;j<10;j++)orb([x-j*.22+Math.sin(CLK*2+j)*.1,dy,.5+j%4*.35],.34,.8*k*Math.abs(Math.sin(CLK*3+j*1.7)))}}
  else{const g=ss(.0,2.6,sh),a=(sh-2.4)/.5,dn=ss(2.8,4.4,sh);P_('rama_draw',-1.35,5.4,.1,1);if(dn<1)P_('deer',1.9,11,.12,.82,{f:sh<2.8?(CLK*5)%3:0,ca:tint([1.3,1.1,.75]),dis:1.02-dn,I:1-ss(.8,1,dn),sway:0});arrow([-1,5.8,1.5],[1.9,11,1.1],a,1.7);once('d',sh>2.9,()=>thud());wave([1.9,10.8,1.1],4,(sh-2.9)/1.5);if(dn>0){P_('maricha',1.9,11,.1-.35*ss(4.4,6.4,sh),.98,{dis:dn*1.02,rz:-.25*ss(4.4,6.4,sh),I:1-ss(7.4,9,sh)});for(let j=0;j<3;j++)wave([1.9,10.6,1.6],9,((sh-4.2-j*.7)/2.4))}}
  return{em:[.6,toCam(SC.forest.v,[0,11,1]),[14,6,10,1]],emc:[1,.84,.42],ems:.05}}
 if(i==3){const d=sel(0)==1&&cd(0)||gate>0&&99,w=ss(1.4,5,d||0);P_('sita_f',.7,8.3,.05,1);P_('laksh_f',mix(-.55,-5.4,w),7.6,.05,1,{walk:w>0&&w<1,I:1-ss(.85,1,w)})}
 if(i==4){const e=bs(8,.3,4);P_('sita_f',.95,8.6,.05,1);P_('holy',mix(-4.2,-.75,e),7.7,.05,1.02,{walk:e<1});if(e>.98)G_('shadow',[-.75,7.9,.06],[2.2,.30],.6*bs(8,4,6))}
 if(i==5){const e=b(9),k=ss(.4,2.0,e),g=ss(1.6,4.6,e),up=ss(5.2,10.5,e),q=ss(3.6,5,e);if(k<1)P_('holy',-.75,7.7,.05,1.02,{dis:1.02-k,ec:[1,.2,.08]});if(q<1)P_('sita_f',.95,8.6,.05,1,{I:1-q});if(up<=0)P_('ravanaf',-.6,8.4,.05,mix(.95,1.7,g),{f:g,dis:ss(.7,2.4,e)*1.02,I:1-ss(4.4,5.2,e),ec:[1,.22,.08],gc:[.09,.012,.006],gp:[0,.2,2,2]});once('b',e>1.2,()=>boom());once('b2',e>4.6,()=>boom());
  for(let j=0;j<6;j++)cloud([Math.sin(j*1.9)*7,17+j*.4,5.4+Math.cos(j*1.4)*1.3],[5,2.2],j*1.7,ss(.4,2.4,e)*.9,[.03,.02,.04],[.24,.12,.16]);if(e>1.2&&e<5)bolt([Math.sin(Math.floor(e*1.7)*5)*4,18,4.6],[1.3,3.4],Math.floor(e*1.7),Math.exp(-((e*1.7)%1)*5)*1.3);
  if(e>4.6){const x=mix(-.4,3.4,up),y=mix(8.6,15,up),z=mix(2.2,7.6,ss(0,1,up));P_('vimana',x,y,z,mix(.30,.12,up),{air:1,ca:tint([1.2,1,.8]),I:ss(4.6,5.4,e),sway:0});orb([x,y-.2,z+.75*mix(1,.4,up)],1.6*mix(1,.5,up),.8,{c0:[1,.6,.3]});for(let j=0;j<4;j++)fly([x,y,z+.5],[x-1.5-j*.5,y-2,.2],.2,(e-6.4-j*.6)/2.4,.5,.9)}return{em:[.7,[0,3,-9],[14,8,9,2.4]],emc:[.75,.5,.22],ems:.09}}
 if(i==6){const e=bs(10,.2,3);P_('rama_b',mix(-3.2,-1.35,e),6.6,.05,1,{walk:e<1});P_('laksh_b',mix(-4.4,-2.5,e),7.2,.05,.98,{walk:e<1,sd:1});return{em:[.5,[0,3,-9],[14,8,9,2]],emc:[.45,.34,.2],ems:.08}}},
6(i,t){if(i==0){const e=b(2),f=b(3),fall=ss(2.6,5.4,f),k=(e*.09)%1,vx=mix(7.5,-5,ss(0,10,Math.min(e,10)))-(f?3.4*ss(0,4,f):0),vz=7.0+bob(CLK,.2,.9);if(e){P_('vimana',vx,30,vz,.42,{air:1,ca:tint([1.2,1,.8]),sway:0,I:1-ss(4,6,f)});orb([vx,29.6,vz+1],2.6,.6*(1-ss(4,6,f)));const a=CLK*1.5,jx=fall>0?mix(vx,1.6,fall):vx+Math.cos(a)*3.1,jz=fall>0?mix(vz,2.4,fall*fall):vz+Math.sin(a*1.3)*1.5+.6;P_('jatayu',jx,mix(27,12,fall),jz,mix(1.9,.95,fall),{air:1,f:fall>0?3:(CLK*4.5)%3,flip:fall>0?0:Math.sin(a)<0?0:1,rz:fall*-.5,ca:tint([1.5,1.35,1.2]),I:1-ss(5.6,8.4,f),dis:1.02-ss(5.6,8.4,f),ec:PALE,sway:0,s:1});once('h',f>.9,()=>boom());if(f&&f<3)bolt([vx,29,vz],[1.4,3],Math.floor(f*2),Math.exp(-((f*2)%1)*5));
   for(let j=0;j<7;j++)fly([1.6,12,2.3],[1.6+Math.sin(j)*1.2,16,10],0,(f-6-j*.2)/3,.7,1)}if(f)P_('bharat_sb',-.1,3.55,-.12,.62,{c:[1,.92,.85],I:ss(3,4.6,f)});return{em:[.55*bs(3,.6,2),[0,4,-12],[16,9,10,2.2]],emc:[.6,.42,.26],ems:.10}}
 if(i==1){const e=bs(4,.4,3);P_('rama_f',-1.35,7.6,.05,1,{});P_('laksh_f',-2.5,8.3,.05,.98);P_('shabari',mix(1.5,.05,bs(5,.2,2.4)),7.7,.05,1.06,{gc:[.2,.14,.08],walk:b(5)&&bs(5,.2,2.4)<1});halo([-1.35,8.0,1.75],1.25,e*.55);if(b(5)){for(let j=0;j<5;j++)fly([.0,7.4,1.15],[-1.15,7.3,1.25],.35,((b(5)-1.6-j*.8)%4.2)/1.2,.36,1.1,{c0:[1,.25,.18],c1:[1,.75,.55]});orb([-.6,7.4,1.3],3,.35*bs(5,2,4))}return petals(.3)}
 if(i==2){const e=bs(6,.2,3),v=b(9),rn=b(10),d=cd(0),s0=sp.length;const fg=!v||rn;if(fg){P_('rama_b',-.72,3.35,-.05,.80);P_('laksh_b',.74,3.2,-.05,.78);if(!rn){P_('hanu_f',0,mix(5.4,4.3,e),mix(.5,.08,e),.80,{dis:ss(.1,1.6,b(6))*1.02,gc:[.2,.12,.05]});halo([0,4.7,1.35],1.0,bs(7,.3,2.2)*.8)}}
  if(b(8)&&!v){P_('sugriva',1.72,4.4,.0,.78,{dis:bs(8,.4,2)*1.02});flame([.88,3.9,.18],.55,bs(8,1.4,3));orb([.88,3.9,.5],1.8,bs(8,1.4,3)*.5)}
  if(v&&!rn){const c=Math.sin(CLK*3.3),hitt=ss(3.0,3.4,v),x=.05;P_('rama_draw',-1.7,3.2,-.05,.80);P_('sugriva',.95+hitt*.55+c*.05*(1-hitt),4.6,.05,.86,{rz:(-.10+c*.05)*(1-hitt)});P_('vali',.12-c*.05*(1-hitt),4.7,.05-.18*ss(3.4,5,v),.88,{rz:(.10+c*.05)*(1-hitt)+.12*ss(3.4,5,v),gc:d?[.4,.28,.12]:null});if(!hitt&&!RM&&Math.sin(CLK*3.3)>.7)orb([.55,4.4,1.3],1.1,.7);arrow([-1.4,3.4,1.2],[.1,4.6,1.05],(v-2.8)/.4,1.2);once('v',v>3.2,()=>thud());wave([.1,4.5,1.05],2.4,(v-3.2)/1.2);halo([.12,5,1.3],1.15,(d?1:0)*ss(0,1.6,d)*.7)}
  for(let j=s0;j<sp.length;j++)sp[j].at=[sp[j].at[0],sp[j].at[1],sp[j].at[2]+.46];
  if(rn){for(let j=0;j<6;j++)cloud([-10+j*4+bob(CLK,.6,.2,j),26,11+Math.sin(j*2)*1.2],[5.4,2.4],j*1.7,bs(10,.2,2.4)*.95,[.04,.045,.06],[.24,.25,.30]);G_('rain',[0,2,2.2],[5,3.4],bs(10,1.6,3.6)*.7,{top:1})}}},
7(i,t){const Z=.92;if(i==0){const h=cp(0),d=cd(0),up=ss(.8,3.6,d),q=b(4);if(!d||up<=0){const s=mix(.92,2.35,h*h);P_('hanu_b',0,mix(7.2,8.6,h),Z,s,{gc:[.35,.20,.06].map(x=>x*h)});halo([0,10,Z+1.75*s],2.2*s,h*.8);if(h>.05){wave([0,8,Z+.3],7,(CLK*.6)%1);for(let j=0;j<7;j++)cloud([Math.sin(j*2.1)*2.6*s*.6,7.8,Z+.12],[1.1*s,.42*s],j,h*.5,tint([.5,.38,.28]),tint([1,.86,.68]))}}
   P_('jambavan',-2.1,7.0,Z,.98,{dis:bs(4,.1,1.8)*1.02,I:q?1-ss(0,1,d):0});
   if(q&&!d){const k=(q*.13)%1;G_('sun',[6.4,60,17],13,bs(4,2.2,4)*.95*(1-h),{x:0,c0:[1,.45,.14],c1:[1,.72,.36]});if(q>3)P_('hanu_fly',mix(-3,5.4,ss(3,8.4,q)),50,mix(5,15.5,ss(3,8.4,q)),1.25,{air:1,rz:.45,I:(1-h)*ss(3,3.6,q)*(1-ss(8,9,q)),c:[1.1,.9,.7]})}
   once('l',d>.8,()=>{boom()});if(up>0){const x=mix(0,2,up),y=mix(8.4,150,up*up),z=mix(2.6,24,ss(0,.8,up));P_('hanu_fly',x,y,z,mix(2.1,6,up),{air:1,rz:.35*(1-up)});for(let j=1;j<7;j++){const u=Math.max(0,up-.03*j);orb([mix(0,2,u),mix(8.4,150,u*u),mix(2.6,24,ss(0,.8,u))],mix(1.6,7,u),.5-.06*j)}wave([0,8.6,Z+.2],10,(d-.8)/1.8);for(let j=0;j<8;j++)cloud([Math.sin(j*2.1)*mix(1,4.4,ss(.8,3,d)),7.9,Z+.3],[1.8,.8],j,(1-ss(2,4,d))*.8,tint([.5,.38,.28]),tint([1,.86,.68]))}}
 if(i==1){const e=b(5),k=ss(.0,6.4,e),f=b(6);G_('sun',[-116,320,122],62,.75,{x:0,c0:[.35,.45,.78],c1:[.86,.92,1]});for(let j=0;j<6;j++)cloud([-120+j*46+bob(CLK,2,.15,j)-k*18,210+j*3,[112,96,124,118,100,110][j]],[36,11],j*1.8,.6,[.03,.04,.08],[.22,.26,.40]);
  if(!f){const s=mix(15,7.5,k);P_('hanu_fly',mix(-44,40,k),mix(0,60,k),mix(24,42,Math.sin(k*2.6)),s,{air:1,c:[1.5,1.25,1.1],rz:.12-.5*ss(.7,1,k),I:ss(0,.7,e)});for(let j=0;j<8;j++)cloud([mix(-60,20,k)-j*7,mix(-10,60,k),mix(16,40,k)-j*1.6],[8-j*.5,2.4],j,.28*(1-k*.6),[.08,.1,.16],[.36,.42,.6])}
  else for(let j=0;j<1;j++){const u=f*.55,x=Math.sin(u*1.3)*52,z=34+Math.sin(u*2.1+1)*20;orb([x,120,z],7.5,.95,{c0:[1,.7,.35]});for(let q=1;q<7;q++){const w=u-q*.07;orb([Math.sin(w*1.3)*52,120,34+Math.sin(w*2.1+1)*20],6-q*.7,.5-.07*q)}}}
 if(i==2){const e8=b(8),rg=ss(3.6,6.4,e8),jw=b(10);orb([.2,9.8,1.35],3.2,.30+.12*Math.sin(CLK*1.2));if(e8&&!b(9)){P_('hanu_f',2.55,12.4,3.55,.52,{air:1,I:bs(8,.4,2),k:1.25});orb([2.55,12.3,4.0],1.5,.45*bs(8,.6,2));for(let j=0;j<7;j++)fly([2.4,12,4.1],[.4,9.6,1.7],.5,((e8-1.2-j*.55)%5)/2.2,.34,.7);fly([2.4,12,4.0],[.45,9.4,1.45],.4,(e8-4)/2.2,.95,1.4);orb([.45,9.4,1.4],1.7,rg*.95)}
  if(b(9)){P_('hanu_f',-1.75,8.4,.10,.98,{gc:[.2,.12,.05],dis:bs(9,0,1.4)*1.02});if(jw){fly([.2,9.4,1.7],[-1.6,8.2,1.35],.8,(jw-1)/2,.9,1.4);orb([-1.6,8.2,1.35],1.5,bs(10,2.6,4)*.9)}}return{em:[.45,[0,3,-9],[13,7,9,1.6]],emc:[1,.55,.42],ems:.075}}
 if(i==3){const e=b(11),u=e*.36,X=[-46,-16,14,40,8,-30],k=u%1,n=Math.floor(u)%6,x=mix(X[n],X[(n+1)%6],k),z=52+Math.sin(k*3.14)*17+(n%2)*4;P_('hanu_fly',x,112,z-6,8.5,{air:1,rz:.3-.7*k,flip:X[(n+1)%6]<X[n],c:[1.4,1,.7],k:1.2});flame([x-(X[(n+1)%6]<X[n]?-6.5:6.5),117.6,z+2],7,1);orb([x,117.5,z+2],12,.6,{c0:[1,.42,.1]});for(let j=0;j<8;j++)cloud([-70+j*20+bob(CLK,2,.3,j),130,[78,92,84,98,90,82,94,80][j]+bob(CLK,2,.4,j)],[17,9],j*1.7,bs(11,.5,3)*.62,[.04,.02,.02],[.42,.17,.08]);return{em:[.95,toCam(SC.lanka.v,[0,120,50]),[180,70,40,9]],emc:[1,.45,.13],ems:.55}}
 if(i==4){const e=b(12),k=ss(0,2.2,e);if(k<1)P_('hanu_fly',mix(7,.2,k),mix(60,9,k),mix(16,2.4,k),mix(3,1.3,k),{air:1,flip:1,rz:.25});else P_('hanu_f',0,7.6,Z,1.15,{gc:[.3,.2,.08]});wave([0,8,Z+.2],6,(e-2.1)/1.6);once('j',e>2.2,()=>{thud();bell(196)});halo([0,8.6,Z+1.9],2,ss(2.2,3.6,e)*.8);orb([.05,7.4,Z+1.35],1.1,ss(2.8,4,e));return petals(ss(2.4,4,e)*.8)}},
8(i,t){const Z=.92;if(i==0){P_('ravanas',0,15.0,1.98,1.05,{gc:b(3)?[.35*bs(3,.2,1),.03,.02]:null});const o=bs(3,3.4,6.6);P_('vibhi',mix(1.05,4.8,o),mix(7.2,6.4,o),0,1.02,{walk:o>0&&o<1,I:1-ss(.8,1,o),flip:1});halo([1.05,7.6,1.75],1.2,bs(2,.4,2)*.45*(1-o));if(b(3))smoke(0,16.5,4.6,2.6,bs(3,.2,2)*.6,6)}
 if(i==1){const e=bs(4,.2,3.8),s6=b(6),d=cd(0),ok=gate>0||d;if(!s6){P_('rama_b',-.55,6.9,Z,1.0,{I:1-bs(5,0,1.2)});P_('laksh_b',-1.75,7.4,Z,.98);P_('hanu_b',.95,7.7,Z-.05,.95,{I:b(5)?0:1})}
  if(b(4)&&!b(5)){const k=e;P_('vibhi',mix(3.4,.25,k),mix(30,10.6,k),mix(9,.55,k),1.02,{air:k<1,gc:ok?[.35,.25,.1]:[.12,.08,.04]});orb([mix(3.4,.25,k),mix(30,10.8,k),mix(10,1.6,k)],3,.5*(1-k*.6));halo([.25,11,2.1],1.6,ok?ss(0,1.6,d)*.9:0)}
  if(b(5)&&!s6){suns(b(5)*2.2,7,300,130,62,34,.95);P_('bharat_sb',-.45,6.9,Z,1.0,{I:bs(5,.4,1.6),c:[.95,.9,.85]})}
  if(s6){const u=ss(3.2,6.6,s6);P_('rama_draw',-1.5,6.6,Z,1.05);for(let j=0;j<7;j++)cloud([-22+j*7.4,60,20+Math.sin(j*2)*2],[11,5],j*1.7,ss(0,1.6,s6)*(1-u*.6)*.95,[.03,.04,.07],[.24,.27,.36]);if(s6<3.4)bolt([Math.sin(Math.floor(s6*1.6)*7)*9,50,11],[2.6,9],Math.floor(s6*1.6),Math.exp(-((s6*1.6)%1)*5)*1.4);once('w',s6>.4,()=>boom());
   const x=2.1;for(let j=0;j<9;j++)cloud([x+Math.sin(j*1.9)*3.4,23+j*.2,.7+Math.abs(Math.sin(CLK*1.3+j))*.5],[2.7,1.1],j*1.3,u*.9,[.25,.38,.42],[.92,.98,1]);halo([x,26,4.6],4.6,u*.85,{c0:[.2,.6,.7],c1:[.85,1,1]});P_('samudra',x,24,mix(-6,-1.4,u),2.9,{air:1,gc:[.12,.25,.26],dis:1,I:ss(.05,.3,u)});once('s',s6>4.2,()=>{conch()})}}
 if(i==2){const narrow=cv.width<cv.height,a=an(1),n=gate>1?5:a.n||0,q=gate>1?9:(performance.now()-(a.at||0))/1000;for(let j=0;j<n;j++){const last=j==n-1&&gate<2,k=last?ss(0,1.9,q):1,tx=(narrow?[-1.6,1.8,-1.2,1.4,.2]:[-7.6,8.2,-15.2,16.4,10.4])[j],ty=[29,31,41,43,52][j];P_('stone',mix(tx*1.5,tx,k),mix(ty-8,ty,k),mix(6.6,.95+bob(CLK,.10,.8,j),k)+Math.sin(k*3.14)*2,2.5,{air:1,rz:(1-k)*1.1+bob(CLK,.02,.6,j),I:narrow?(last?1-ss(3.4,4.4,q):0):1});if(last&&q>1.7)for(let c=0;c<5;c++)cloud([tx+Math.sin(c*2)*2.6,ty-.8,.1+ss(1.7,2.3,q)*.9],[2.3,1.1],c,(1-ss(2.2,3.4,q))*.9,[.4,.5,.55],[.95,1,1]);if(last)wave([tx,ty-.4,1],8,(q-1.7)/1.3)}
  if(!b(7)&&gate<2){P_('vwork',-3.1,6.6,.3,.92,{walk:1});P_('vwork',3.2,7.4,.3,.92,{walk:1,flip:1,sd:2})}
  if(b(7)&&!b(8)){const k=bs(7,.2,2.6);P_('squirrel',mix(2.8,.95,k),2.2,.98,.82,{walk:k<1,gc:[.2,.14,.07]});orb([.95,2.1,1.35],1.3,bs(7,3,4.6)*.75);for(let j=0;j<6;j++)fly([.8,2.1,1.35],[.5+Math.sin(j)*.4,2.2,.7],.12,((b(7)-2.4-j*.3)%2.4)/.9,.13,.8)}
  if(b(8)){suns(1.35,34,420,210,120,90,.8);birds(b(8)+3,-60,70,120,30,3.4)}}},
9(i,t){if(i==0){const w=b(3);P_('rama_b',0,6.4,0,1.04);P_('laksh_b',-1.5,7.2,0,1);P_('hanu_b',1.7,7.4,0,.98);const e=b(2);if(e&&!w){const k=ss(1.4,6,e);P_('hanu_fly',mix(1.2,2,k),mix(9,90,k),mix(2,17,ss(0,.9,k)),mix(1,2.8,k),{air:1,c:[.95,1,.8],I:1-ss(.92,1,k)});orb([mix(1.2,2,k),mix(9,90,k),mix(2.2,18,ss(0,.9,k))],mix(2,6,k),.5*(1-ss(.92,1,k)))}
  if(w){for(let j=0;j<16;j++){const k=((w*.75+j*.137)%1.3),s=j%2?1:-1;if(w>j*.08)arrow(s>0?[-14+j*1.7,14,1.5]:[-20+j*2.6,96,20],s>0?[-20+j*2.6,96,16]:[-9+j*1.2,16,.4],k,s>0?3:4.4,s>0?{}:{c0:[1,.25,.08],c1:[1,.7,.4]})}for(let j=0;j<7;j++)cloud([-24+j*8+bob(CLK,1.2,.4,j),40+j*2,2.2],[7.5,3],j*1.6,bs(3,.4,3)*.72,tint([.42,.28,.2]),tint([.98,.72,.5]));once('w',w>.3,()=>boom());once('w2',w>2.4,()=>conch())}}
 if(i==1){const e=bs(4,.6,4.4);P_('ravanas',0,15.0,1.98,.92);P_('kumbha',.0,9.4,mix(-3.8,0,e),1.95,{gc:[.12,.05,.02],w:1.6});once('k',b(4)>.8,()=>boom());for(let j=0;j<6;j++)cloud([Math.sin(j*2.1)*2.4,9,.2],[1.5,.6],j,e*(1-ss(4,7,b(4)))*.7,[.1,.06,.04],[.5,.32,.2]);if(cd(0)||gate>0)halo([0,10,3.3],2.2,.4)}
 if(i==2){const k=b(5),n=b(6),j5=b(7);P_('rama_b',0,6.4,n&&!j5?-.55*bs(6,4,6):j5?-.55:0,1.04,{rz:(n?bs(6,4,6):0)*.16});P_('laksh_b',-1.5,7.2,n?-.5*bs(6,4.4,6.4):0,1,{rz:-(n?bs(6,4.4,6.4):0)*.2});
  if(k&&!n){const f=ss(1.0,3.4,k);P_('kumbha',7,64,mix(0,-13,f*f),9.5,{air:1,rz:-.55*f,I:1-ss(3.6,4.6,k),c:[.8,.7,.65]});once('f',k>2.8,()=>boom());for(let j=0;j<8;j++)cloud([7+Math.sin(j*2)*13,62,3+j%3*2],[10,5],j*1.5,ss(2.4,3.4,k)*(1-ss(6,9,k))*.9,tint([.4,.3,.24]),tint([1,.78,.58]))}
  if(n){for(let j=0;j<10;j++)cloud([-38+j*8.6+bob(CLK,1.4,.25,j),70+j,25+Math.sin(j*2.1)*4],[13,6.5],j*1.9,bs(6,.1,1.8)*.96,[.02,.025,.05],[.20,.23,.36]);const x=mix(-16,16,.5+.5*Math.sin(n*.5));if(!j5){P_('indrajit',x,66,22,4.4,{air:1,I:.35+.65*Math.pow(.5+.5*Math.sin(n*2.3),3),c:[.9,1,1.3]});bolt([x+6,68,16],[4,13],Math.floor(n*1.4),Math.exp(-((n*1.4)%1)*4)*1.4);for(let j=0;j<14;j++)arrow([x,64,24],[-6+j*.95,9+j%4*2,.5],((n*.6+j*.11)%1.25),4,{c0:[.2,.9,.45],c1:[.85,1,.9]})}}
  if(j5){P_('jambavan',1.55,6.2,-.42,1,{rz:-.14,dis:bs(7,.1,1.6)*1.02});orb([1.55,6.0,1.2],2,bs(7,.8,2.4)*.4)}}
 if(i==3){const d=cd(1),ok=sel(1)==2&&d||gate>1?Math.max(d,gate>1&&!d?9:0):0,m=ss(.8,5,ok),bk=b(9),e=bs(8,.1,3);
  if(!ok){if(e<1)P_('hanu_fly',mix(-6,0,e),mix(4,8.4,e),mix(4.4,1.6,e),1.3,{air:1,rz:-.2*e});else P_('hanu_b',0,8.4,.0,1.1);for(let j=0;j<14;j++)orb([Math.sin(j*2.4)*8,12+j%5*3,.7+Math.sin(j)*.2],.9,(1-cp(1))*bs(8,1,3)*(.5+.4*Math.sin(CLK*1.6+j)),{c0:[.4,1,.55],c1:[.95,1,.9]})}
  else{const x=bk?mix(-7,4,ss(0,6,bk)):0,y=mix(16,29,m),z=mix(1,7.6,m)+bob(CLK,.15,.9);once('m',ok>.8,()=>boom());P_('hanu_mt',x,y,z-3.2,2.5,{air:1,sway:0,c:[1.15,1.05,1],ec:[.4,1,.6],I:ss(0,.5,ok)});halo([x,y+1,z+3.4],6,.7,{c0:[.2,.8,.4],c1:[.9,1,.85]});for(let j=0;j<8;j++)cloud([Math.sin(j*2.3)*7,17,.8+j%3*.5],[3.8,1.8],j,(1-ss(3,6,ok))*.85,tint([.4,.36,.36]),tint([1,.9,.84]));wave([0,16,1],12,(ok-.8)/2);if(bk){for(let j=0;j<3;j++)wave([x,y-.5,z+2],22,((bk*.35+j*.33)%1))}}
  return{em:[.6,toCam(SC.herbs.v,[0,13,1]),[22,8,14,1]],emc:[.6,1,.72],ems:.06}}
 if(i==4){const e=b(10),f=(e-6.2)/.5,h=ss(6.7,8.6,e);suns(e*1.7,14,190,80,34,30,.8*(1-h));for(let j=0;j<8;j++)cloud([-30+j*8.6,66+j,23+Math.sin(j*2.1)*3.4],[12,6],j*1.9,(1-h*.85)*.92,[.03,.03,.06],[.30,.27,.38]);P_('laksh_draw',-.4,6.3,0,1.06);P_('hanu_b',1.7,7.4,0,.98);P_('indrajit',7,64,20-h*9,4.6,{air:1,dis:1.02-h,c:[.95,1,1.2]});if(e<6)for(let j=0;j<6;j++){const k=(e*.7+j*.21)%1.3;arrow(j%2?[0,8,1.6]:[7,62,21],j%2?[7,62,21]:[1,10,.4],k,3.4,j%2?{}:{c0:[.2,.9,.45],c1:[.85,1,.9]})}arrow([0,7,1.7],[7,62,21],f,5);once('i',e>6.7,()=>boom());wave([7,62,21],22,(e-6.7)/2);orb([7,61,21],14,(1-ss(6.8,9,e))*(e>6.7?1.3:0))}},
10(i,t){if(i==0){const e=b(2);P_('ravanas',0,15.0,1.98,1.05);smoke(0,16.6,4.6,2.6,.6,6);if(e){const k=ss(1.2,4,e);halo([0,17.5,5.5],3.2,k*.6);P_('brahma',0,17.3,4.0,1.35,{air:1,I:k*.62,c:[1.2,1.05,.8],gc:[.5,.34,.15]})}}
 if(i==1){const e=b(3),k=ss(.4,5.4,e),st=ss(6,8.4,e),w=b(4);for(let j=0;j<9;j++)cloud([-36+j*9+bob(CLK,1.2,.2,j),70+j,26+Math.sin(j*2.1)*4],[13,6],j*1.9,w?bs(4,.1,2.4)*.95:.55,w?[.03,.02,.03]:tint([.4,.28,.24]),w?[.32,.14,.12]:tint([1,.8,.6]));
  if(!w){beam([1.0,12,6],[4,7],(1-ss(6,9,e)*.6)*ss(.1,1,e)*.7);P_('ratha',mix(-6,1.7,k),mix(40,10.4,k),mix(17,.0,k),mix(2.2,1,k),{air:k<1,f:k<1?(CLK*7)%3:0,sway:0,w:3,c:[1.1,1.05,1]});P_('rama_b',mix(-1.2,.2,st),mix(6.6,8.4,st),0,1.04,{walk:st>0&&st<1});halo([1.7,11,2.2],3,k*.45)}
  else{const r=bs(4,.2,2.6);P_('ratha',-3.1,11.4,0,1.05,{sway:0,w:3});P_('rama_draw',-1.1,8.0,0,1.12);P_('ravanaf',4.4,24,-.3,mix(1.6,2.9,r),{f:r,gc:[.09,.012,.006],gp:[0,.2,2,2],dis:r*1.02,ec:[1,.2,.08],w:2});halo([4.4,26,5],5,r*.6,{c0:[1,.14,.05],c1:[1,.6,.35]});for(let j=0;j<6;j++){const k=((w*.6+j*.2)%1.4);if(w>3&&w<9)arrow(j%2?[-.8,8.2,1.7]:[4.4,24,4.6],j%2?[4.4,24,4.2]:[-1.2,9,1.4],k,2,j%2?{}:{c0:[1,.2,.06],c1:[1,.7,.5]})}once('x',w>2.2,()=>conch())}return{em:[.6,[0,3,-12],[18,9,12,2]],emc:[1,.6,.3],ems:.08}}
 if(i==2){const a=an(0),n=gate>0?4:a.n||0,q=gate>0?(cd(0)||9):(performance.now()-(a.at||0))/1000,die=n>=4?ss(1.0,4.6,q):0,aft=b(5);const z=-.2;halo([0,17,5.2],6,(1-die)*.65,{c0:[1,.16,.05],c1:[1,.62,.36]});if(die<1)P_('ravanaf',0,15.4,z,2.7,{air:1,f:1-die,dis:1.02-die,ec:GOLD,gc:[.08,.015,.006],gp:[0,.2,2,2]});if(n&&n!=3)arrow([-1.5,-4,2],[0,15,5],q/.42,n>=4?4:2.4,n>=4?{}:{c0:[1,.6,.2]});if(n==3||n>=4&&q<1){orb([-1.2,-3.5,1.5],1.8,1.1)}if(n&&n!=3&&q>.4){wave([0,15,4.8],n>=4?18:7,(q-.4)/1.6);orb([0,14.8,4.8],n>=4?9:4,(1-ss(.4,n>=4?3:1.3,q))*1.3)}if(n>=4)once('z',q>.45,()=>{boom();setTimeout(conch,1400)});
  if(die>0)for(let j=0;j<16;j++)fly([Math.sin(j*2.2)*1.8,15,2+j%6*.7],[Math.sin(j)*5,30,18],1,(q-1.6-j*.14)/3,1.2,1);if(aft){for(let j=0;j<6;j++)cloud([-18+j*7.4,40,15+Math.sin(j*2)*2],[9,3.6],j*1.7,.6,[.4,.28,.22],[1,.84,.66]);beam([0,26,11],[9,11],bs(5,.4,3)*.6)}}
 if(i==3){suns(1.2,24,190,80,34,34,.6);const e=bs(6,.2,2.4);P_('vibhi',.95,7.4,-.12,1.0,{});P_('rama_f',-.95,7.7,0,1.04);P_('laksh_f',-2.3,8.4,0,1);halo([-.95,8.1,1.8],1.35,e*.6);orb([.1,7.4,1.35],2,bs(6,2.4,4)*.5);P_('hanu_f',2.6,8.8,0,.98);flame([4.6,24,.2],2.2,.9);for(let j=0;j<5;j++)cloud([4.8+Math.sin(j)*1+j*.3,25,3+j*1.6],[1.6+.3*j,1.3],j,.35,tint([.3,.25,.24]),tint([.85,.72,.62]))}},
11(i,t){if(i==0){P_('hanu_f',-1.85,8.3,.1,.98,{gc:[.2,.12,.05]});orb([.2,9.7,1.4],mix(1.4,4.4,bs(2,.8,4)),.55*bs(2,.4,3));return petals(bs(2,1.4,4)*.8)}
 if(i==1){const d=cd(0),ok=(sel(0)==2&&d)||gate>0?Math.max(d,gate>0&&!d?9:0):0,a=b(4),f=ss(.6,2.6,ok)*(1-ss(4.6,7,a)),r=b(5);P_('rama_f',-2.25,8.2,0,1.02,{I:1-bs(5,0,1.2)});P_('laksh_f',-3.4,9,0,.98);P_('hanu_f',2.6,8.7,0,.98);P_('vibhi',3.7,9.4,0,.98);
  if(!r)P_('sitar_f',a?mix(0,-.75,bs(4,2.2,4.6)):0,8.9,a?.35*(1-bs(4,4,6)):0,1.02,{gc:[.35,.24,.1].map(x=>x*f)});if(f>.02){for(let j=0;j<7;j++)flame([Math.sin(j*2.4)*1.05,8.9+(j%2?.35:-.35),.05],j%2?1.6:1.25,f*(.8+.2*Math.sin(CLK*3+j)),{sd:j,gd:a?bs(4,.4,2):0});orb([0,8.7,1.2],5,f*.5)}
  if(a&&!r){const u=bs(4,.8,4);beam([.1,9.4,3.6],[2.4,4],u*.7);halo([.55,9.6,1.9],2.3,u*.9);P_('agni',.55,9.2,mix(-1.4,.25,u),1.1,{dis:ss(.6,2.6,a)*1.02,ec:[1,.6,.15],gc:[.45,.26,.08],air:1})}once('g',a>1,()=>conch());
  if(r){const k=bs(5,.2,2.4);halo([0,9.4,1.6],3,k*.95);P_('couple',0,8.8,0,1.06,{dis:ss(0,1.8,r)*1.02,gc:[.35,.24,.1],w:2});for(let j=0;j<6;j++)cloud([-26+j*10,64,24+Math.sin(j*2)*3],[11,4.4],j*1.7,k*.8,[.5,.32,.24],[1,.86,.66]);beam([0,20,9],[8,10],k*.4)}
  sp.forEach(q=>{if(q.at[1]<15)q.at=[q.at[0]*1.32,q.at[1]*1.42,q.at[2]]});return{up:-.085,...(r?petals(bs(5,.2,2.4)):{})}}
 if(i==2){const e=b(6);for(let j=0;j<10;j++){const u=((e*.075+j*.1)%1);cloud([mix(46,-46,u),36+j%4*9,-7+Math.sin(j*2.7)*9],[13,4.6],j*1.7,.72*Math.sin(u*3.14))}birds(e+2,-30,34,42,9,1.9);const k=bs(6,4,8);for(let j=0;j<16;j++)orb([mix(-26,20,j/15),110,-26+Math.sin(j*.3)*3+bob(CLK,.3,1,j)],2.6,k*.6,{c0:[1,.7,.35]});return{em:[.5,[0,0,-16],[30,16,14,3]],emc:[1,.86,.6],ems:.08}}
 if(i==3){const e=bs(7,.3,3.6);P_('rama_f',mix(3.6,1.05,e),7.3,0,1.0,{walk:e<1,gc:[.2,.14,.07]});P_('sita_f',mix(4.8,2.1,e),7.8,0,1,{walk:e<1,sd:1});if(b(7)<4.4||!b(7))P_('bharata',-1.0,6.8,0,1);else P_('bharat_f',-1.0,6.8,0,1);halo([1.05,7.8,1.75],1.4,e*.65);fly([-1,6.6,2.1],[1.05,7.1,.3],.7,(b(7)-4)/1.8,1,1.3);orb([1.05,7.0,.3],1.6,bs(7,5.6,7)*.9);return petals(.5*e)}
 if(i==4){const e=b(8),r=b(9),k=bs(8,.2,3);for(let j=0;j<34;j++){const u=(j*.618)%1,h=((CLK*.028+j*.137)%1);orb([mix(-38,38,u),24+j%6*7,mix(1,38,h)],1.05,k*(1-h)*(.75+.25*Math.sin(CLK*2+j))*(r?.8:1),{c0:[1,.50,.14]})}
  if(e&&!r)for(let j=0;j<4;j++){const q=((e*.33+j*.27)%1),x=[-26,14,-8,30][(j+Math.floor(e*.33+j*.27))%4];if(q<.4)orb([x,120,mix(20,62,q/.4)],3.2,.9);else{wave([x,120,62],38,(q-.4)/.6);for(let c=0;c<9;c++){const g=c/9*6.283,w=(q-.4)/.6;orb([x+Math.cos(g)*20*w,120,62+Math.sin(g)*20*w-9*w*w],3.4*(1-w),1-w,{c0:c%2?[1,.35,.2]:[1,.75,.3]})}}}
  if(r){const u=bs(9,.2,3);halo([0,-4.6,5.7],3.8,u);beam([0,-4.4,6.4],[3.4,4.6],u*.5);P_('darbar',0,-5.2,3.75,.98,{air:1,dis:ss(.1,2.4,r)*1.02,gc:[.25,.17,.08],gp:[0,.1,1.4,1.4],w:3,sway:.001});once('c',r>.4,()=>{conch();setTimeout(()=>bell(196),1600)})}return petals(r?1:.55)}},
12(i,t){if(i==0){const e=b(2),w=b(3),k=cp(0),stop=sel(0)==1,c=ss(1.6,5,e)*(stop?1-k*.95:1);if(e&&!w)for(let j=0;j<9;j++){const u=((e*.05+j*.11)%1);cloud([mix(-36,36,(j*.618)%1)+Math.sin(e*.4+j)*3,34+j*3,8+Math.sin(j*2)*5],[9,3.6],j*1.7,c*mix(.4,.72,k),[.03,.025,.04],[.24,.20,.28]);fly([mix(-30,30,(j*.37)%1),36,11],[mix(-30,30,(j*.71)%1),38,12],4,((e*.4+j*.23)%1.5),1.5,c,{c0:[.8,.25,.3],c1:[1,.7,.6]})}if(stop)orb([0,30,12],22,k*.5);
  if(w){const s=ss(4.6,8.4,w);P_('rama_fold',-.75,-6.8,4.0,.95,{air:1,I:bs(3,0,1),k:.85});P_('sita_red',mix(.75,2.9,s),mix(-6.8,-6.2,s),4.0,.92,{air:1,I:bs(3,0,1)*(1-ss(.5,1,s)),walk:s>0&&s<1});for(let j=0;j<4;j++)orb([.4+j*.2,-6.6,5.0],.3,.3*(1-s))}}
 if(i==1){const k=Math.sin(CLK*.7)*.02;P_('laksh_f',.2,13.1,.14+k,1,{air:1,k:.9});P_('sita_red',1.45,13.15,.14+k,1,{air:1,gc:[.15,.1,.05]});for(let j=0;j<7;j++)cloud([-18+j*6.2+bob(CLK,.8,.12,j),28+j,1.3],[8,1.5],j*1.9,.62);orb([1.45,13,1.4],2.4,.4*bs(4,3,6))}
 if(i==2){const e=bs(6,.2,2.4);P_('sita_f',1.95,8.6,.05,1);P_('valmiki',-.75,7.2,.05,1.05,{w:2.6,dis:b(6)?1:mix(.2,1.02,bs(5,1.6,4)),I:b(5)||b(6)?1:0});if(b(6))for(let j=0;j<14;j++){const u=((b(6)*.16+j*.071)%1);orb([-.75+Math.sin(u*7+j)*1.1,7,mix(.9,4.6,u)],.42,Math.sin(u*3.14)*.95)}return{em:[.5,toCam(SC.hut.v,[0,9,1]),[9,5,7,.6]],emc:[1,.84,.45],ems:.05}}
 if(i==3){const pr=b(10),s9=b(9);P_('ramap_b',-1.55,3.9,0,1.12);const e=bs(7,.3,3);if(!s9){P_('lavkush',mix(2.6,.95,e),5.4,0,1.04,{walk:e<1,w:1.8,gc:[.2,.14,.07]});for(let j=0;j<12;j++){const u=((b(7)*.2+j*.083)%1);orb([.95+Math.sin(u*6+j)*1.3,5.2,mix(1,4.4,u)],.42,Math.sin(u*3.14)*bs(7,2.4,4))}if(b(8))halo([.95,5.9,1.5],1.6,bs(8,.3,2)*.6)}
  else{const k=bs(9,.3,3.4),q=ss(3.4,6,pr),dn=ss(6.8,11,pr);P_('lavkush',2.9,6.0,0,.94,{w:1.8});if(pr){beam([.55,5.9,2.6],[1.9,3.2],ss(.4,3,pr)*(1-dn*.4)*.85);for(let j=0;j<8;j++)cloud([.55+Math.sin(j*2.2)*1.6,5.3,.12],[.95,.38],j,ss(.2,1.4,pr)*(1-ss(10,12,pr))*.75,[.25,.15,.08],[.95,.72,.48]);const u=ss(.8,4,pr)*(1-dn);halo([.55,6.2,mix(-.4,1.75,u)],2.1,u*.9);P_('prithvi',.55,5.9,mix(-2.9,.0,u),.86,{air:1,gc:[.3,.22,.1],sway:.001});once('p',pr>.3,()=>boom());once('p2',pr>3,()=>conch())}
   if(q<1)P_('sita_red',mix(3.6,.55,k),mix(5.0,5.2,q),mix(0,.35,q),1,{walk:k<1,I:1-ss(.5,1,q),gc:[.4,.28,.12].map(x=>x*(.4+q)),zb:.3});if(dn>0)orb([.55,5.4,.4],3.4,dn*(1-ss(11,13.5,pr))*1.1);return petals(pr?.6:0)}}
 if(i==4){const e=b(11);for(let j=0;j<40;j++){const u=(j*.618)%1,v=(j*.381)%1;orb([mix(-64,64,u),200,mix(44,104,v)],1.7,(.35+.35*Math.sin(CLK*1.3+j))*(1-bs(11,5,9)*.6),{c0:[.6,.7,1],c1:PALE})}halo([0,170,70],46,bs(11,1,5)*.6);P_('darbar',0,160,42,17,{air:1,I:bs(11,1.4,6)*.60,gc:[.35,.25,.12],gp:[0,0,1,1],sway:.001,zb:0});birds(e+2,-46,50,58,20,2.4);return petals(.8)}}};
const NEED={2:'sage_b vishva rama_fold laksh_f lakshp_b ramap_draw ramap_b rock sitar_f couple',3:'dash kaikeyi_f kaikeyi_s manthara rama_fold',4:'sita_f rama_f laksh_f ratha1 guha kausal_s dash bharat_f bharata bharat_sb',5:'rama_f sita_f laksh_f ravanas maricha rama_b sita_b laksh_b deer rama_draw holy ravanaf vimana',6:'vimana jatayu bharat_sb rama_f laksh_f shabari rama_b laksh_b hanu_f sugriva vali rama_draw',7:'hanu_b jambavan hanu_fly hanu_f',8:'ravanas vibhi rama_b laksh_b hanu_b bharat_sb rama_draw samudra stone vwork squirrel',9:'rama_b laksh_b hanu_b hanu_fly ravanas kumbha indrajit jambavan hanu_mt laksh_draw',10:'ravanas brahma ratha rama_b rama_draw ravanaf vibhi rama_f laksh_f hanu_f',11:'hanu_f rama_f laksh_f vibhi sitar_f agni couple sita_f bharata bharat_f darbar',12:'rama_fold sita_red laksh_f sita_f valmiki ramap_b lavkush prithvi darbar'};
const PK={night:.62,day:1,dusk:.9,dawn:.95,lamps:.95,fire:.6,base:.85};
function act(r,t,clk,gi,W){sp=[];CLK=clk;bT=t;let sw=1e-3,c=[0,0,0];for(const n in W){const a=TNT[n];if(a&&W[n]>0){const w=Math.min(1.3,W[n]);sw+=w;a.forEach((x,j)=>c[j]+=x*w)}}TC=c.map(x=>x/sw);TI=cl(.42+.55*Math.min(1.1,((W.day||0)*1+(W.dawn||0)*.9+(W.dusk||0)*.75+(W.lamps||0)*.75+(W.base||0)*.55+(W.fire||0)*.35+(W.night||0)*.30+(W.glow||0)*.3+(W.flash||0)*.6+(W.gold||0)*.8+(W.l0||0)*.3+(W.l1||0)*.25)),.42,1.12);const o=ACTS[PH](gi,t);sp.forEach((d,i)=>d.q=i);sp.sort((a,b)=>b.at[1]-a.at[1]||a.q-b.q);r.sp=sp;if(o){Object.assign(r,o)}return r}

/* phases 2 to 12: lights are mixed from what the story asks for at each moment */
const CZ={forest:.9,bow:1,chamber:.5,ganga:1.8,ganga2:1.8,hut:1.2,hut2:1.2,hut3:1.2,hut4:1,paduka:1.1,kish:1.1,shore:.9,ashoka:1.2,sabha:1,setu:1.5,field:1.1,field2:1,herbs:1.3,sky:1.1,ayodhya:3.4,lanka:18,yajna:.42,fires:.95};
const EX={yajna:{god:.5},fires:{f:.62,br:.6},forest:{night:2.3,day:.95,glow:1.7},bow:{base:1.25,day:1.1,flash:.8},chamber:{base:2.5,l0:1.15,l1:1.15,l2:1.15,l3:1.15,dawn:1.2},paduka:{lamps:1.15,dawn:1.2},sabha:{lamps:1.35,base:.8},ashoka:{night:1.8,lamps:1.5,dawn:1.5},shore:{day:.62,night:1.1,dusk:.85},setu:{day:.66,night:1.1,dusk:.95},sky:{dawn:.55,dusk:.95,night:1},hut:{night:1.2,day:.95,dusk:1.4,fire:1.3},hut4:{night:1.3,dusk:1.4,day:1,fire:1.3},hut2:{day:1.05,dusk:1.4,fire:1.3},hut3:{day:1.05,dusk:1.4,fire:1.3,night:1.2},kish:{day:.8,dusk:1.3,night:1.1},herbs:{dawn:.75,night:.75,glow:.9},field:{day:1.05,night:.95,bolt:.7,gold:.8,fire:1.4},field2:{day:1.05,night:.95,gold:.8,fire:1.3,x:1.1},ganga:{dawn:.85,night:1.1},ganga2:{dawn:.85,night:1.1}};
const AIR={night:[.022,.032,.06],day:[.42,.45,.42],dusk:[.46,.21,.12],dawn:[.62,.42,.33],gold:[.72,.46,.27],glow:[.10,.08,.03],bolt:[.35,.42,.6],lamps:[.05,.025,.01],fire:[.05,.025,.01],base:[.02,.02,.025],god:[.4,.25,.12],br:[.32,.19,.09]};
const DENS={forest:.007,bow:.002,chamber:.002,paduka:.0035,sabha:.005,hut:.0018,hut2:.0018,hut3:.0026,hut4:.0030,ashoka:.003,ganga:.0004,ganga2:.0007,kish:.0011,shore:.0004,setu:.0009,field:.0010,field2:.001,herbs:.0007,sky:.0012,ayodhya:.0008,lanka:.0006,yajna:.004,fires:.003};
const EMS={forest:(w)=>[.10+.8*(w.glow||0),[0,13,.3],[17,4.5,16,1],[1,.8,.35],.075],bow:()=>[.16,[0,8,.3],[8,5,10,.6],[1,.8,.5],.05],sabha:()=>[.22,[0,9,.3],[8,5,12,.6],[1,.55,.2],.06],paduka:()=>[.16,[0,8,.3],[8,5,10,.6],[1,.8,.5],.05],chamber:()=>[.08,[0,5,.3],[7,4,6,.6],[1,.75,.45],.04],hut:w=>[(w.fire||0)*.5,[-1.5,9.2,.3],[.9,3.2,.9,.4],[1,.5,.16],.06],field:w=>[.12+(w.fire||0)*.5,[0,16,0],[24,10,20,2],[1,.5,.18],.09],herbs:w=>[(w.glow||0)*.85,[0,17,-.6],[28,3.6,26,1],[.62,1,.72],.09],ashoka:()=>[.2,[0,12,8.5],[15,-8.4,10,2],[.95,.34,.14],.10],kish:w=>[.10+.2*(w.dusk||0),[0,26,.4],[28,6,24,1],[1,.75,.4],.09],lanka:w=>[w.x||0,[0,165,20],[170,70,80,8],[1,.45,.13],.9]};EMS.hut2=EMS.hut3=EMS.hut4=EMS.hut;EMS.field2=EMS.field;
for(const o of [FOGN,CZ,EX,DENS,EMS])o.hut5=o.hut6=o.hut7=o.hut4||o.hut;for(const o of [FOGN,CZ,EX,DENS,EMS])if(o.yajna)o.yajna2=o.yajna;
const kv=(k)=>{const[,w,c,x]=k;if(c==null)return w;const a=ANS[c]||{ps:0,n:0},q=D.ch[c],o={},l2=x.l2;for(const n of new Set([...Object.keys(w),...Object.keys(l2)]))o[n]=mix(w[n]||0,l2[n]||0,a.ps);if(q.lamps){const n=a.ps*q.lamps;for(let i=0;i<4;i++)o['l'+i]=(w['l'+i]||0)*(1-ss(0,.9,n-i))}if(q.relight&&!TEST){o.f=null;o.ask=a}return o};
function look2(t,clk){let gi=D.segs.findIndex(g=>t<g.b);if(gi<0)gi=D.segs.length-1;const g=D.segs[gi],s=SC[g.k],K=g.K,u=cl((t-g.a)/(g.b-g.a));let i=0;while(i<K.length-1&&K[i+1][0]<=t)i++;const A=kv(K[i]),B=i<K.length-1?kv(K[i+1]):A,q=B===A?0:ss(K[i][0]+.1,K[i+1][0]-.05,t),W={};
 for(const n of new Set([...Object.keys(A),...Object.keys(B)]))if(n!='ask')W[n]=mix(A[n]||0,B[n]||0,q);
 const fk=(i,a=.14)=>RM?1:1-a+a*2*(.5+.5*Math.sin(clk*(5.1+i*.7)+i*9)*Math.sin(clk*(3.3+i*.31)+i*4))+Math.sin(clk*17+i*5)*.03,ex=EX[g.k]||{};
 if(W.bolt){const e=(clk%4.3),d=performance.now()/1000-flashT;W.bolt*=RM?.35:.07+.75*Math.exp(-e*4)+(e>.35?.35*Math.exp(-(e-.35)*6):0)+(d<2?.8*Math.exp(-d*3):0)}
 const FI2=n=>{const a=A.ask||B.ask;if(!a||!a.ps&&!a.n)return a?1:W.f||0;const d=(performance.now()-a.at)/1000,k=n*.07;if(a.n<=2)return a.n?1-ss(k,.5+k,d)+ss(1.6+k,2.6+k,d):1;return a.n==3?.8:1-ss(k,.6+k,d)};
 const val=n=>n=='fill'?(W.fire||0)*.7:n[0]=='f'&&g.k=='fires'?FI2(+n[1])*fk(+n[1]):W[n]||0;
 const lamp=n=>/^(lamps|fire|x|l\d)$/.test(n)||n=='base'&&g.k=='bow';
 const w=s.p.map((n,i)=>{const k=val(n)*(ex[n]??(g.k=='fires'&&n[0]=='f'?ex.f:1))*(lamp(n)&&g.k!='lanka'&&g.k!='ayodhya'?fk(i,.07):1);return[k,k,k]});
 let sw=1e-4;const c=[0,0,0];for(const n in W){const a=AIR[n];if(a&&W[n]>0){sw+=W[n];a.forEach((x,j)=>c[j]+=x*W[n])}}const fc=c.map(x=>x/Math.max(.55,sw));
 const nF=s.fl.length,fl=s.fl.map((_,i)=>{const k=g.k=='chamber'?W['l'+i]:g.k=='bow'?W.base:g.k=='lanka'?W.x*ss(i*.06,.3+i*.06,W.x):g.k=='field2'&&i==5?W.x:g.k.startsWith('yajna')?W.fire*(i?1:1.1):g.k=='fires'?FI2(i):/^(sabha|paduka|ashoka)$/.test(g.k)?W.lamps:W.fire;return[(k>1?1:k||0)*fk(i,.08),cl(k||0)*.85+.15]});
 if(g.k=='fires')fireS=s.fl.map((_,i)=>FI2(i));fireQ=g.k=='fires'?fireS.reduce((a,b)=>a+b)/10:fl.length?Math.min(1,fl.reduce((a,b)=>a+b[0],0)/2*(/sabha|paduka|ashoka|bow|chamber/.test(g.k)?.25:1)):0;airQ=g.k;nightQ=(W.night||0)>.5;
 const e=K[i][3]||{},gd=(e.gd||0)*ss(.2,1,u),pk=ANS.length&&g.K.find(k=>k[2]!=null&&D.ch[k[2]].push),ph=pk?ANS[pk[2]].ps:0,cz=CZ[g.k];let den=DENS[g.k]||.002;const fg=g.K.find(k=>k[3]&&k[3].fog2!=null);if(g.fog!=null)den=fg?g.fog*Math.pow(fg[3].fog2/g.fog,ANS[fg[2]]?ANS[fg[2]].ps:0):g.fog;
 const E=EMS[g.k],em=E?E(W):null,side=gi%2?-1:1;
 const RR={s,w,lf:g.k=='lanka'||g.k=='ayodhya'?.8:0,mv:[side*mix(-.09,.09,u)*s.near*.55,mix(-.02,.05,u)*s.near+ph*.16,-cz*mix(0,1,ss(0,1,u)*.6+u*.4)+ph*.25],rot:[0,0],pan:0,fog:[den,fc,g.fog!=null?.93:.42],fl,gd,em:e.petal?[.6,[0,16,-34],[60,-22,40,3]]:em?[em[0],toCam(s.v,em[1]),em[2]]:[0,[0,0,0],[1,1,1,1]],emc:e.petal?null:em&&em[3],ems:em&&em[4],petal:e.petal?1:0};return act(RR,t,clk,gi,W)}
let fireQ=0,airQ='',nightQ=false,VT;
const VC=[[11.5,[.62,.27,.10]],[15.87,[.62,.40,.28]],[20.3,[.42,.27,.17]],[29.3,[.80,.55,.27]],[33.9,[.92,.66,.38]]];
const FAR=s=>s===SC.lanka||s===SC.ayodhya?1e9:1e9;
function draw(t,clk){const W=cv.width,H=cv.height,A=W/H,k=PH==1?look(t,clk):look2(t,clk),s=k.s;if(!s.t)return;G.viewport(0,0,W,H);G.clearColor(0,0,0,1);G.clear(G.COLOR_BUFFER_BIT|G.DEPTH_BUFFER_BIT);G.enable(G.DEPTH_TEST);G.disable(G.BLEND);
 const th=Math.tan(s.cam[2]*Math.PI/360),tv=th/1.6,z=1.13,fv=Math.max(1/tv,A/th)*z,fh=fv/A;const slack=Math.max(0,fh*th-1.1);
 const pr=[fh,fv,-(k.pan||0)*Math.min(slack,2.4)*.86*(slack>.4?1:0),s.lift||SCN[Object.keys(SC).find(x=>SC[x]===s)]?Math.max(0,fv*tv-1.06)*.8:0];if(k.zm){pr[0]*=k.zm[0];pr[1]*=k.zm[0];pr[2]+=k.zm[1];pr[3]+=k.zm[2]}if(k.up)pr[3]-=k.up;const sc=s.near*.045,mv=[k.mv[0]*(RM?0:1)+cx*sc,k.mv[1]*(RM?0:1)-cy*sc*.5,k.mv[2]*(RM?.3:1)],rot=[0,0];
 const set=(p)=>{G.useProgram(p.p);G.uniform3fv(p.u.mv,mv);if(p.u.rot)G.uniform2fv(p.u.rot,rot);G.uniform4fv(p.u.pr,pr);G.uniform1f(p.u.t,clk)};
 let p=s.pg;set(p);G.uniform2f(p.u.tn,th,tv);G.uniform2f(p.u.nf,s.near,s.far);s.t.forEach((x,i)=>{G.activeTexture(G.TEXTURE0+i+1);G.bindTexture(G.TEXTURE_2D,x);G.uniform1i(p.u['P'+i],i+1)});G.activeTexture(G.TEXTURE0);G.bindTexture(G.TEXTURE_2D,s.z);G.uniform1i(p.u.Z,0);
 G.uniform3fv(p.u.W,k.w.flat());G.uniform1f(p.u.fogA,k.fog[0]);G.uniform1f(p.u.fcap,k.fog[2]??.38);G.uniform3fv(p.u.fogC,k.fog[1]);G.uniform1f(p.u.lampF,k.lf||0);G.uniform1f(p.u.wz,s.sea);G.uniform1f(p.u.cut,0);const v=s.v;G.uniform3f(p.u.cu,v.r[2],v.u[2],-v.f[2]);G.uniform3fv(p.u.cw,v.o);
 G.bindVertexArray(grid);G.drawElements(G.TRIANGLES,grid.n,G.UNSIGNED_INT,0);
 if(s.cut&&k.sp){G.clear(G.DEPTH_BUFFER_BIT);stage(k.sp.filter(d=>d&&!d.top),s,mv,pr,clk);k.sp=k.sp.filter(d=>d&&d.top);G.clear(G.DEPTH_BUFFER_BIT);G.enable(G.BLEND);G.blendFunc(G.ONE,G.ONE_MINUS_SRC_ALPHA);G.depthMask(true);p=s.pg;set(p);s.t.forEach((x,i)=>{G.activeTexture(G.TEXTURE0+i+1);G.bindTexture(G.TEXTURE_2D_ARRAY,null);G.bindTexture(G.TEXTURE_2D,x)});G.activeTexture(G.TEXTURE0);G.bindTexture(G.TEXTURE_2D,s.z);G.uniform1f(p.u.cut,s.cut);G.bindVertexArray(grid);G.drawElements(G.TRIANGLES,grid.n,G.UNSIGNED_INT,0)}
 if(k.sp&&!s.cut){const bk=k.sp.filter(d=>d&&!d.fig&&d.at[1]>FAR(s)),fr=k.sp.filter(d=>d&&!bk.includes(d));stage(bk,s,mv,pr,clk);k.sp=fr}
 G.enable(G.BLEND);G.blendFunc(G.ONE,G.ONE);G.depthMask(false);
 if(k.fl.length){p=P.fl;set(p);G.bindVertexArray(quad);G.uniform1f(p.u.gd,k.gd);k.fl.forEach(([I,h],i)=>{if(I<.02)return;const f=s.fl[i],c=toCam(s.v,f),S=f[3]*(.35+.65*h);G.uniform3f(p.u.P,c[0],c[1]+S*.42,c[2]);G.uniform2f(p.u.S,S*.92,S);G.uniform1f(p.u.sd,i+1.3);G.uniform1f(p.u.I,cl(I,0,1.3));G.drawArrays(G.TRIANGLE_STRIP,0,4)})}
 if(k.em[0]>.02&&!RM){p=P.em;set(p);const o=k.petal||k.emc?k.em[1]:s===SC.fires1?toCam(s.v,k.em[1]):k.em[1];G.uniform3fv(p.u.O,o);G.uniform4fv(p.u.B,k.em[2]);G.uniform1f(p.u.ds,H*(k.petal?(k.pz||.55):k.ems||.075));const c=k.petal?[1,.62,.42]:k.emc?k.emc:k.gd>.3?[1,.8,.45]:[1,.45,.13];G.uniform4f(p.u.C,...c,Math.min(1,k.em[0]));G.bindVertexArray(emb);G.disable(G.DEPTH_TEST);G.drawArrays(G.POINTS,0,Math.round((small?260:k.petal?300:560)*Math.min(1,k.em[0])))}
 if(k.sp)stage(k.sp,s,mv,pr,clk);
 G.disable(G.DEPTH_TEST);G.depthMask(true);G.blendFunc(G.ONE,G.ONE_MINUS_SRC_ALPHA);p=P.qd;G.useProgram(p.p);let vv=0,vc=[0,0,0];for(const[b,c]of VT){const x=1-Math.abs(t-b)/.95;if(x>vv){vv=x;vc=c}}vv=ss(0,.82,vv);
 G.uniform1f(p.u.v,vv);G.uniform3fv(p.u.C,vc);G.uniform1f(p.u.t,clk);G.uniform1f(p.u.asp,A);G.uniform1f(p.u.dk,entered?0:.0);G.bindVertexArray(quad);G.drawArrays(G.TRIANGLE_STRIP,0,4);G.bindVertexArray(null)}

/* ---------- page state ---------- */
let lastOn='',deb=0;
function ui(t){const on=!entered||wait?'':PH>1?(gate<GATES.length?(t>GATES[gate]-.4?'ask':''):t>END-.5?'end':''):gate<1&&t>GATES[0]-.45&&(TEST||(born.brahma&&performance.now()-born.brahma>(RM?1200:7600)))?'boon':gate==1&&t>GATES[1]-.45&&(TEST||(born.rise&&performance.now()-born.rise>(RM?800:4200)))?'share':t>END-.5?'end':'';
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
 if(++fr>40&&G){if(dt>27&&dt<400)slow+=dt>45?2:1;else slow=Math.max(0,slow-.5);if(slow>36){if(lod<2&&(lod<1||qual<.85)){setNet(lod+1);slow=0;fr=20}else if(qual>.55){qual*=.82;slow=0;fr=20;fit()}else slow=0}}}
function flat(t){const k=PH>1?(D.segs.find(g=>t<g.b)||D.segs[D.segs.length-1]).k:t<11.5?'fires1':t<20.3?'lanka':t<29.3?'yajna':'ayodhya';if(cv.dataset.k!=k){cv.dataset.k=k;document.body.style.background=`#0b0908 url(img/flat_${k}.jpg) center/cover fixed`}}

/* ---------- sound, all synthesised ---------- */
let AC,mas,on=false,ch={};
function sndText(){lab('#snd',on?'sndon':'sndoff');$('#snd').innerHTML='<svg viewBox="0 0 24 24"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="'+(on?'M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11':'M16 9.5l5 5M21 9.5l-5 5')+'"/></svg>'}
function startAudio(){if(AC)return;try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}AC=new(window.AudioContext||webkitAudioContext)();mas=AC.createGain();mas.gain.value=0;const cp=AC.createDynamicsCompressor();const dk=AC.createGain();ch.duck=dk;mas.connect(dk).connect(cp).connect(AC.destination);
 const N=AC.sampleRate*4,b=AC.createBuffer(1,N,AC.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<N;i++){l=(l+.02*(Math.random()*2-1))/1.02;d[i]=l*3.2}
 /* a real fireplace, recorded by inchadney (freesound.org 132534, CC0) */
 const real=(url,len,name)=>{const g=AC.createGain();g.gain.value=0;g.connect(mas);ch[name]=g;fetch(url).then(r=>r.arrayBuffer()).then(a=>new Promise((ok,no)=>{const p=AC.decodeAudioData(a,ok,no);p&&p.catch&&p.catch(no)})).then(b=>{const s=AC.createBufferSource();s.buffer=b;s.loop=true;s.loopStart=.2;s.loopEnd=.2+len;s.connect(g);s.start(0,.2+Math.random()*len*.8)}).catch(()=>{})};
 const loop=(buf,type,f,name)=>{const s=AC.createBufferSource();s.buffer=buf;s.loop=true;const fl=AC.createBiquadFilter();fl.type=type;fl.frequency.value=f;const g=AC.createGain();g.gain.value=0;s.connect(fl).connect(g).connect(mas);s.start();ch[name]=g};
 loop(b,'lowpass',420,'rumble');real('snd/fire.mp3',24,'crackle');loop(b,'bandpass',520,'sea');const lf=AC.createOscillator(),lg=AC.createGain();lf.frequency.value=.11;lg.gain.value=.05;lf.connect(lg).connect(ch.sea.gain);lf.start();ch.nb=b;{const o=AC.createOscillator(),a=AC.createGain(),m=AC.createOscillator(),d=AC.createGain(),g=AC.createGain();o.frequency.value=4150;m.type='square';m.frequency.value=13;d.gain.value=.5;a.gain.value=.5;g.gain.value=0;m.connect(d).connect(a.gain);o.connect(a).connect(g).connect(mas);o.start();m.start();ch.cric=g}
 // reverb
 const ir=AC.createBuffer(2,AC.sampleRate*3.5,AC.sampleRate);for(let c=0;c<2;c++){const x=ir.getChannelData(c);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*Math.pow(1-i/x.length,2.6)}const cv2=AC.createConvolver();cv2.buffer=ir;const rg=AC.createGain();rg.gain.value=.32;cv2.connect(rg).connect(mas);ch.rev=cv2;
 let step=0;const pluck=()=>{if(on&&AC.state=='running'&&!document.hidden){const f=[98,130.81,130.81,65.41][step++%4];string(f,AC.currentTime+.02,.10)}setTimeout(pluck,1150)};pluck()}
function string(f,t,v){const o=AC.createGain();o.gain.setValueAtTime(0,t);o.gain.linearRampToValueAtTime(v,t+.02);o.gain.exponentialRampToValueAtTime(.0004,t+5);const fl=AC.createBiquadFilter();fl.type='lowpass';fl.frequency.setValueAtTime(900,t);fl.frequency.linearRampToValueAtTime(2600,t+.5);fl.frequency.exponentialRampToValueAtTime(500,t+4);fl.Q.value=2;
 [1,1.0015,2.001].forEach((m,i)=>{const s=AC.createOscillator();s.type='sawtooth';s.frequency.value=f*m;const g=AC.createGain();g.gain.value=[.5,.4,.12][i];s.connect(g).connect(fl);s.start(t);s.stop(t+5.1)});fl.connect(o);o.connect(mas);o.connect(ch.rev)}
function bell(f){if(!on)return;const t=AC.currentTime;[1,2.76,5.4,8.9].forEach((m,i)=>{const s=AC.createOscillator(),g=AC.createGain();s.frequency.value=f*2*m;g.gain.setValueAtTime(.16/(i+1),t);g.gain.exponentialRampToValueAtTime(.0002,t+3.6/(i*.6+1));s.connect(g);g.connect(mas);g.connect(ch.rev);s.start(t);s.stop(t+4)})}
function conch(){if(!on)return;const t=AC.currentTime,o=AC.createGain(),f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=620;f.Q.value=1.1;o.gain.setValueAtTime(0,t);o.gain.linearRampToValueAtTime(.20,t+.5);o.gain.setValueAtTime(.20,t+2.2);o.gain.linearRampToValueAtTime(0,t+3.5);[1,2,3,4].forEach((m,i)=>{const s=AC.createOscillator(),g=AC.createGain();s.type=i?'sine':'sawtooth';s.frequency.setValueAtTime(196*m,t);s.frequency.linearRampToValueAtTime(233*m,t+.7);s.frequency.setValueAtTime(233*m,t+2.4);s.frequency.linearRampToValueAtTime(220*m,t+3.5);g.gain.value=[.5,.55,.3,.14][i];s.connect(g).connect(f);s.start(t);s.stop(t+3.6)});f.connect(o);o.connect(mas);o.connect(ch.rev)}
function shimmer(){if(!on)return;const t=AC.currentTime;[261.6,329.6,392,523.3,659.3,784].forEach((f,i)=>{const s=AC.createOscillator(),g=AC.createGain();s.frequency.value=f;g.gain.setValueAtTime(0,t+i*.16);g.gain.linearRampToValueAtTime(.045,t+i*.16+1.1);g.gain.exponentialRampToValueAtTime(.0004,t+5.5);s.connect(g);g.connect(mas);g.connect(ch.rev);s.start(t+i*.16);s.stop(t+5.6)})}
function thud(){if(!on)return;const t=AC.currentTime,s=AC.createOscillator(),g=AC.createGain();s.frequency.setValueAtTime(110,t);s.frequency.exponentialRampToValueAtTime(38,t+.5);g.gain.setValueAtTime(.5,t);g.gain.exponentialRampToValueAtTime(.001,t+1.2);s.connect(g).connect(mas);g.connect(ch.rev);s.start(t);s.stop(t+1.3)}
function boom(){if(!on)return;const t=AC.currentTime,s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=ch.nb;f.type='lowpass';f.frequency.setValueAtTime(900,t);f.frequency.exponentialRampToValueAtTime(70,t+2.6);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.8,t+.05);g.gain.exponentialRampToValueAtTime(.001,t+3.4);s.connect(f).connect(g);g.connect(mas);g.connect(ch.rev);s.start(t,Math.random()*2,3.5)}
const SEA={shore:.30,setu:.28,ganga:.16,ganga2:.16,kish:.09,lanka:.24,ayodhya:.12,sky:.14,herbs:.12,field:.07,field2:.07,forest:.06,hut:.05,hut2:.05,hut3:.05,hut4:.06,ashoka:.05,hut5:.06,hut6:.06,hut7:.06};
let pf=0,pt=0;function sound(t){if(PH>1){for(const[x,k]of D.fx)if(pt<x&&t>=x&&t-pt<2)burst(k);pt=t}if(!AC)return;const n=AC.currentTime,set=(k,v)=>ch[k].gain.setTargetAtTime(v,n,.35);
 if(PH>1){set('rumble',fireQ*.10);set('crackle',fireQ*.62);set('sea',SEA[airQ]||0);set('cric',nightQ&&/forest|hut|ashoka|ganga|kish/.test(airQ)?.016:0);return}set('cric',0);const fire=t<11.5?fireS.reduce((a,b)=>a+b)/10:t>20.3&&t<29.3?1:0,sea=t<11.5?.10:t<20.3?.24:t>29.3?.12:0;set('rumble',fire*.11);set('crackle',fire*.66);set('sea',sea);
 const o=t>5&&t<7.6?Math.floor((t-5)/.27):-1;if(o>pf&&o<9)thud();pf=o;for(const x of[12.2,17.8,25,34.3])if(pt<x&&t>=x)bell(x==17.8?65.4:x==34.3?196:98);pt=t}
function setSnd(v){on=v;if(v){startAudio();AC.resume();wake()}if(AC)mas.gain.setTargetAtTime(v?.55:0,AC.currentTime,.3);sndText()}
$('#snd').onclick=()=>{setSnd(!on);if(!on&&vo){const d=voEnd;hush();voEnd=d;voT=performance.now();voDur=2500;voMute=setTimeout(()=>{const f=voEnd;voEnd=null;f&&f()},2500)}else if(on)spoken=null};

/* ---------- start ---------- */
function enter(s,q){setSnd(s);entered=true;$('#load').classList.add('off');document.body.style.overflowY='';if(!q)glide(PH==1?.9:.75,2600)}
$('#entq').onclick=()=>{snd0=!snd0;titleUI();if($('#load').classList.contains('rdy'))$('#start').classList.add('rdy')};
history.scrollRestoration='manual';{const h=+(location.hash.match(/phase-(\d+)/)||[])[1]||+q.get('ph')||0;let p=0;try{p=+localStorage.getItem('rmP')}catch(e){}const n=h||(TEST?1:p)||1;setPhase(n>=1&&n<=NP?n:1);ANS=D.ch.map(()=>({p:0,ps:0,n:0,at:0}))}text();size();fit();if(!TEST){scrollTo(0,0);document.body.style.overflowY='hidden'}
(async()=>{let ok=!!G;try{if(ok)await init()}catch(e){console.error(e);ok=false}
 if(!ok){cv.style.display='none';document.body.style.background='#0b0908';if(G)return fail()}
 $('#load').classList.add('rdy');$('#start').classList.add('rdy');
 if(TEST){entered=true;const t=+q.get('t');gate=q.has('gate')?+q.get('gate'):GATES.filter(g=>g<t-.001).length;ANS=D.ch.map((c,i)=>i<gate?{p:1,ps:1,n:9,done:1,at:0}:{p:+(q.get('p')||0),ps:+(q.get('p')||0),n:Math.round(+(q.get('p')||0)*c.o.length),at:0});askUI();if(q.has('names')){immortalAsked=true;for(let i=0;i<+q.get('names');i++)named.add(i);boonUI()}shareStep=+(q.get('sh')||0);shareUI();$('#load').style.display='none';size();ui(t);draw(t,+(q.get('c')||3));G.finish();window.__net=l=>setNet(l);window.__draw=(t,c=3,b=99,o={})=>{TB=b;for(const x in born)delete born[x];if(o.names!=null){named.clear();for(let i=0;i<o.names;i++)named.add(i)}if(o.share!=null)shareStep=o.share;if(o.gate!=null)gate=o.gate;cur=t;const n=GATES.filter(g=>g<t-.001).length;if(PH>1){gate=o.gate??n;ANS=D.ch.map((c,i)=>i<n?{p:1,ps:1,n:9,done:1,at:0}:{p:0,ps:0,n:0,at:0});if(o.ans)Object.assign(ANS[o.ans[0]],o.ans[1])}ui(t);draw(t,c);G.finish()};document.querySelectorAll('.sheet,#dock').forEach(e=>e.style.transition='none');if(q.has('map'))openMap({currentTarget:$('#mapb')});window.__ready=true}
 else{$('#ent').focus({preventScroll:true,focusVisible:false});requestAnimationFrame(frame)}})();
function fail(){for(const k in SC)SC[k].dead=1;cv.style.display='none';$('#load').classList.add('rdy');$('#start').classList.add('rdy');const f=(now)=>{requestAnimationFrame(f);if(gl){const k=cl((now-gl.s)/gl.ms);scrollTo(0,mix(gl.a,gl.b,k));if(k==1)gl=null}tgt=cur=cl(scrollY/U(),0,maxT());ui(cur);flat(cur);sound(cur)};requestAnimationFrame(f)}
window.__go=go;window.__D=()=>({PH,D,ANS,GATES,END});window.__state=()=>({ph:PH,wait,ans:ANS.map(a=>+a.ps.toFixed(2)),cur:+cur.toFixed(2),gate,named:named.size,shareStep,auto,spoken,vo:vo&&vo.src.split('/').slice(-2).join('/')});
})();
