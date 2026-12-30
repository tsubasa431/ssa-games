{
const $=i=>document.getElementById(i),pick=a=>a[Math.random()*a.length|0],clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),GS='stroke="#1b1b2f" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';
/* ---------- datos guardados ---------- */
const S={sex:'nina',n:'',ropa:'artista',hair:'largo',hc:'#5a3a22',skin:SKINS[1],eyes:'tierno',eye:'#8e6cf0',apron:'#ff9ccf',niv:0,son:1,best:0,mis:[],hist:[],hp:[],eq:'madera',pal:0,pro:[],coins:0,ide:[0,0],int:0,own:[],vis:[],sou:[],lla:[],cre:{...CRE0},disf:[]},KEY='pinta-2d';
const ROPA=[
 {id:'artista',n:'Artista',ch:'camisa',c:'#ffffff',a:'#ff9ccf',ap:'peto',h:'boina',hc:'#ff9ccf',pt:'#b39ddb'},
 {id:'taller',n:'Taller',ch:'panoleta',c:'#a8dcff',a:'#ffd23f',ap:'vaquero',h:'panuelo',hc:'#ffd23f',pt:'#8d7ad6',sl:'corta'},
 {id:'rayitas',n:'Rayitas',ch:'panoleta',c:'#ffffff',a:'#e63946',ap:'cintura',h:'boina',hc:'#e63946',pt:'#6f86d6',pat:'rayas'},
 {id:'dulce',n:'Dulce',ch:'pajarita',c:'#ffd3e2',a:'#ff5fa2',ap:'volantes',h:'lazo',hc:'#ff5fa2',pt:'#ff9ccf'},
 {id:'gatito',n:'Gatito',ch:'pajarita',c:'#e9ddff',a:'#8e7dff',ap:'corazon',h:'gato',hc:'#8e7dff',pt:'#b39ddb'},
 {id:'marino',n:'Marinero',ch:'marinero',c:'#ffffff',a:'#3a86ff',ap:'cintura',h:'barco',hc:'#3a86ff',pt:'#3a86ff'},
 {id:'flores',n:'Flores',ch:'camisa',c:'#d8f5e4',a:'#38b000',ap:'rayas',h:'floral',hc:'#ffffff',pt:'#7be0c3'},
 {id:'estrella',n:'Estrella',ch:'cruzada',c:'#8e7dff',a:'#ffd23f',ap:'mini',h:'diadema',hc:'#ffd23f',pt:'#4b3fa8',capa:'#ff9ccf'},
 {id:'mago',n:'Mago del color',ch:'cruzada',c:'#b0dcfb',a:'#ffd23f',ap:'mini',h:'luna',hc:'#8e7dff',pt:'#4b3fa8',capa:'#8e7dff',cap:3},
 {id:'raton',n:'Ratoncito',ch:'pajarita',c:'#ffffff',a:'#ff5fa2',ap:'corazon',h:'raton',hc:'#8d7ad6',pt:'#ff9ccf',cap:6},
 {id:'leyenda',n:'Leyenda',ch:'oro',c:'#fff6e3',a:'#e0b040',ap:'corazon',h:'corona',hc:'#ffd23f',pt:'#ffd3e2',capa:'#ff86b8',cap:9},
 {id:'picnic',n:'Picnic',ch:'camisa',c:'#fff3cf',a:'#ff9f7a',ap:'fontan',h:'paja',hc:'#ff9f7a',pt:'#9fd8b0',sl:'corta',p:15},
 {id:'conejito',n:'Conejito',ch:'pajarita',c:'#ffe3ee',a:'#c9adff',ap:'corazon',h:'conejo',hc:'#ffffff',pt:'#ffb3d4',p:25},
 {id:'osito',n:'Osito',ch:'panoleta',c:'#ffe6c9',a:'#c98f6a',ap:'peto',h:'capucha',hc:'#e0b08c',pt:'#c98f6a',p:40},
 {id:'musica',n:'Música',ch:'cruzada',c:'#c3e8ff',a:'#ff86b8',ap:'mini',h:'auris',hc:'#ff86b8',pt:'#8e7dff',p:60}];
const capN=()=>S.hist.length,/* modo de prueba de quien hace el juego: no existe en la página pública */ CREA_P=!/(^|\.)ssagames\.net$/.test(location.hostname),capR=()=>CREA_P&&S.pru?HIST.length:capN(),abierto=r=>r.p?S.own.includes(r.id):!r.cap||capN()>=r.cap;
const APR=['#ff9ccf','#a8dcff','#b39ddb','#7be0c3','#ffd23f','#ff9f1c','#e63946','#3a86ff'],HEX6=/^#[0-9a-f]{6}$/i;
try{const d=JSON.parse(localStorage.getItem(KEY)||'{}');if(d.sex==='nino')S.sex='nino';if(typeof d.n==='string')S.n=d.n.slice(0,14);const foto1=v=>typeof v==='string'&&/^data:image\/jpeg;base64,[\w+/=]+$/.test(v)?v:'';if(Array.isArray(d.hp))S.hp=d.hp.slice(0,9).map(foto1);if(Array.isArray(d.hist))S.hist=d.hist.slice(0,HIST.length).map(v=>clamp(v|0,3,5));if(Array.isArray(d.own))S.own=d.own.filter(k=>ROPA.some(r=>r.p&&r.id===k));if(d.coins>0)S.coins=Math.floor(+d.coins)||0;if(Array.isArray(d.ide))S.ide=[d.ide[0]|0,d.ide[1]&7];if(Array.isArray(d.vis))S.vis=d.vis.filter(k=>typeof k==='string'&&Object.hasOwn(CUARTO,k));if(Array.isArray(d.sou))S.sou=d.sou.filter(k=>Number.isInteger(k)&&PUEBLO[k]);if(Array.isArray(d.lla))S.lla=d.lla.filter(k=>Number.isInteger(k)&&PUEBLO[k]);S.int=d.int||S.hist.length?1:0;S.pru=d.pru?1:0;S.cre=creaOk(d.cre,capR());S.disf=disfOk(d.disf);if(d.ropa==='mia'||ROPA.some(r=>r.id===d.ropa&&abierto(r)))S.ropa=d.ropa;if(Object.hasOwn(HAIR,d.hair))S.hair=d.hair;if(Object.hasOwn(EYESTY,d.eyes))S.eyes=d.eyes;for(const k of['hc','skin','eye','apron'])if(HEX6.test(d[k]))S[k]=d[k];if([0,1,2].includes(d.niv))S.niv=d.niv;S.son=d.son===0?0:1;if(EQUIPOS.some(q=>q.id===d.eq))S.eq=d.eq;if(PALS[d.pal])S.pal=+d.pal;if(Array.isArray(d.pro))S.pro=d.pro.filter(c=>HEX6.test(c)).slice(0,6);if(d.best>0)S.best=+d.best;if(Array.isArray(d.mis))S.mis=d.mis.filter(m=>m&&/^data:image\/jpeg;base64,[\w+/=]+$/.test(m.s)&&typeof m.n==='string').slice(0,8)}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const snd=(f,d,t)=>{if(S.son)beep(f,d,t)},tune=a=>a.forEach((f,i)=>setTimeout(()=>snd(f,.14),i*110));
const NIV=[{n:'Con calma',d:'Tienes 3 minutos para cada cuadro.',t:180,z:.17},{n:'Normal',d:'Tienes 2 minutos para cada cuadro.',t:120,z:.13},{n:'Rápido',d:'¡Solo 1 minuto y cuarto!',t:75,z:.1}],PAPEL='#fffdf6',NEGRO='#17161c';
const EQ=()=>EQUIPOS.find(q=>q.id===S.eq);
const boy=()=>S.sex==='nino',nm=()=>S.n.trim()||'Tú';
const yoCh=(r=S.ropa,x={})=>{const u={...(r==='mia'?creaUni(S.cre):ROPA.find(q=>q.id===r)),ac:r==='mia'&&S.cre.ac||S.apron};return{...BODY,...conUni(u,boy()),uni:u,boy:boy(),shoet:boy()?'tenis':'zapato',shoe:u.a,skin:S.skin,hair:S.hair,hc:S.hc,eye:S.eye,eyes:S.eyes,...x}};

/* ---------- dibujo del personaje con pincel o con su cuadro ---------- */
const PINCEL=(c,q=EQUIPOS[0])=>`<g class="broch"><g ${P0}><path d="M12.6 4.6 L20.4 -9.6 L22.2 -8.6 L15.4 5.8Z" fill="${q.a}"/><path d="M19.6 -9.4 L21.4 -13 L24.4 -11.4 L22.6 -7.8Z" fill="${q.b}"/><path d="M21 -12.8 Q21.4 -18.6 26.4 -20.4 Q27.4 -14.6 24.6 -11Z" fill="${c}"/></g></g>`;
const mete=(s,x)=>s.replace(/<\/svg>$/,()=>x+'</svg>');
const conPincel=(ch,c,o,q)=>mete(person2(ch,o),PINCEL(c,q)+`<circle cx="14" cy="3.3" r="2.9" fill="${ch.skin}" ${P0}/>`);
const conCuadro=(ch,src,o)=>{const s=person2(ch,o),i=s.lastIndexOf('</g></svg>');const m=`<g class="cuad"><rect x="-17.5" y="-8.5" width="35" height="27" rx="2" fill="#ffb3d4" ${P0}/><image href="${src}" x="-15" y="-6.4" width="30" height="22.5" preserveAspectRatio="none"/><rect x="-15" y="-6.4" width="30" height="22.5" fill="none" stroke="#1b1b2f" stroke-width=".7"/>${[-17,17].map(x=>`<circle cx="${x}" cy="5" r="3" fill="${ch.skin}" ${P0}/>`).join('')}</g>`;return s.replace(/<\/svg>$/,()=>'')+`<g class="bob">${m}</g></svg>`};

/* ---------- decorado pastel ---------- */
const carita=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})"><circle cx="-8" r="3" fill="#1b1b2f"/><circle cx="8" r="3" fill="#1b1b2f"/><circle cx="-7" cy="-1.2" r="1" fill="#fff"/><circle cx="9" cy="-1.2" r="1" fill="#fff"/><path d="M-4 4 Q-2 7 0 4 Q2 7 4 4" fill="none" stroke="#1b1b2f" stroke-width="2" stroke-linecap="round"/><ellipse cx="-14" cy="5" rx="4" ry="2.4" fill="#ff8fb4" opacity=".7"/><ellipse cx="14" cy="5" rx="4" ry="2.4" fill="#ff8fb4" opacity=".7"/></g>`;
const bote=(x,y,c,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})"><g ${GS}><path d="M-24 -22 H24 V22 Q24 28 18 28 H-18 Q-24 28 -24 22Z" fill="#fff"/><path d="M-24 -6 H24 V18 H-24Z" fill="${c}" stroke="none"/><path d="M-24 -22 H24 V22 Q24 28 18 28 H-18 Q-24 28 -24 22Z" fill="none"/><ellipse cy="-22" rx="24" ry="7" fill="${c}"/><path d="M-14 -20 Q-13 -4 -8 -4 Q-4 -4 -5 -18" fill="${c}"/></g>${carita(2,7,.85)}</g>`;
const tubo=(x,y,c)=>`<g transform="translate(${x} ${y})"><g ${GS}><path d="M-15 -14 H15 L20 26 H-20Z" fill="${c}"/><path d="M-20 26 H20 V31 H-20Z" fill="#fff"/><rect x="-7" y="-25" width="14" height="11" rx="3" fill="#fff"/></g>${carita(0,8,.8)}</g>`;
{let t='';for(let y=0;y<480;y+=48)for(let x=(y/48%2)*48;x<1200;x+=96)t+=`<rect x="${x+3}" y="${y+3}" width="42" height="42" rx="5"/>`;
 const est=(x,y,w,L)=>`<rect x="${x}" y="${y}" width="${w}" height="13" rx="4" fill="var(--wood)" ${GS}/>`+L.map((f,i)=>f(x+38+i*(w-76)/(L.length-1),y-30)).join(''),b=c=>(x,y)=>bote(x,y,c),u=c=>(x,y)=>tubo(x,y,c);
 const cua=(x,y,r,c)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 -44 V-28" stroke="#1b1b2f" stroke-width="4"/><g ${GS}><rect x="-44" y="-30" width="88" height="66" rx="6" fill="${c}"/><rect x="-35" y="-21" width="70" height="48" rx="3" fill="#fff"/></g>`;
 const bg=`<g fill="var(--tile)">${t}</g><g ${GS}><rect x="440" y="120" width="320" height="230" rx="16" fill="#fff"/><rect x="456" y="136" width="288" height="198" rx="8" fill="var(--sky)"/><circle cx="690" cy="186" r="26" fill="var(--sun)" stroke="none"/><g fill="#fff" stroke="none"><circle cx="500" cy="190" r="15"/><circle cx="520" cy="182" r="19"/><circle cx="542" cy="191" r="14"/></g><path d="M456 290 Q530 236 610 284 Q680 246 744 280 V334 H456Z" fill="var(--hill)" stroke="none"/><path d="M600 136 V334 M456 236 H744" stroke="#fff" stroke-width="10"/><path d="M432 112 H768 V146 Q740 172 712 146 Q684 172 656 146 Q628 172 600 146 Q572 172 544 146 Q516 172 488 146 Q460 172 432 146Z" fill="var(--pk)"/><rect x="430" y="346" width="340" height="16" rx="5" fill="var(--wood)"/></g>
 ${est(60,230,300,[b('#ffb3d4'),b('#b0dcfb'),b('#ffe89a'),b('#b9ecd4')])}${est(60,360,300,[u('#d6c6ff'),u('#ffcdb0'),u('#b0dcfb'),u('#ffb3d4')])}${est(850,360,290,[b('#d6c6ff'),u('#ffe89a'),b('#ffcdb0'),u('#b9ecd4')])}
 <rect x="850" y="58" width="290" height="10" rx="5" fill="#1b1b2f"/>${cua(895,110,-3,'#ffb3d4')}<path d="M0 16 L-16 0 Q-20 -14 -8 -13 Q0 -12 0 -5 Q0 -12 8 -13 Q20 -14 16 0Z" fill="#ff9ccf" ${GS}/></g>${cua(997,110,2,'#b0dcfb')}<path d="M-28 20 L-10 -8 L4 10 L14 0 L28 20Z" fill="#b9ecd4" ${GS}/></g>${cua(1098,110,-2,'#ffe89a')}<path d="M0 -16 L4 -4 L17 -4 L7 4 L11 17 L0 9 L-11 17 L-7 4 L-17 -4 L-4 -4Z" fill="#d6c6ff" ${GS}/></g>`;
 document.querySelectorAll('.fondo').forEach(e=>e.innerHTML=bg)}

/* ---------- pantallas ---------- */
let modo='',tok=0;const show=id=>{for(const s of['sMenu','sTu','sEq','sMis','sMapa','sBar','sHist','sPick','sPlay','sHorno','sShow','sRes'])$(s).hidden=s!==id;scrollTo(0,0)};
const espera=s=>{const t=tok;return new Promise((ok,no)=>setTimeout(()=>t===tok?ok():no(0),s*1000))},corre=f=>(...a)=>f(...a).catch(e=>{if(e!==0)throw e});
const toast=t=>{const e=$('toast');e.textContent=t;e.classList.add('si');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('si'),2300)};
const sonUI=()=>document.querySelectorAll('[data-son]').forEach(b=>{b.textContent='Sonido: '+(S.son?'sí':'no');b.onclick=()=>{S.son=S.son?0:1;save();sonUI();snd(660)}});sonUI();
document.querySelectorAll('[data-menu]').forEach(b=>b.onclick=()=>menu());
function menu(queda){
 guardaB();clearTimeout(sucio);
 if(!queda){vuelta=0;tok++;modo='';E=null;$('tema').hidden=true;show('sMenu')}ofreceB();
 $('hT').textContent=capN()<HIST.length?`Capítulo ${capN()+1}: ${HIST[capN()].t}`:'¡Historia completa! Vuelve a jugarla';
 const COLP=['#ff9ccf','#a8dcff','#ffd23f'],cr=(i,k)=>conPincel(CAST[i].ch,COLP[k%3]);
 $('tuV').innerHTML=conPincel(yoCh(),S.apron,{mood:'feliz',cls:'yo'},EQ());$('crew').innerHTML=cr(1,0)+cr(4,1)+cr(5,2)+conPincel(yoCh(),S.apron,{mood:'feliz',cls:'yo'},EQ())+cr(6,0)+cr(0,2)+cr(8,1);
 tarjetas();$('niv').innerHTML=NIV.map((n,i)=>`<button data-i="${i}" class="${i===S.niv?'on':''}" aria-pressed="${i===S.niv}">${n.n}</button>`).join('');$('nivT').textContent=NIV[S.niv].d;$('rec').textContent=S.best?`Tu mejor concurso: ${S.best.toFixed(1)} de 15 estrellas`:'';
 $('misT').hidden=!!S.mis.length;$('mis').innerHTML=S.mis.map(m=>`<img src="${m.s}" alt="${esc(m.n)}">`).join('');
 $('sex').innerHTML=[['nina','Niña'],['nino','Niño']].map(([k,n])=>{const s=S.sex;S.sex=k;const v=person2(yoCh(S.ropa,{hair:k==='nino'?'corto':'largo'}),{}).replace('-32 -74 64 98','-26 -66 52 56');S.sex=s;return`<button data-k="${k}" class="${s===k?'on':''}" aria-pressed="${s===k}">${v}${n}</button>`}).join('');
 const x1=$('hair').scrollLeft,x2=$('ropa').scrollLeft;
 $('ropa').innerHTML=`<button data-k="mia" class="${S.ropa==='mia'?'on':''}" aria-pressed="${S.ropa==='mia'}">${person2(yoCh('mia'),{})}¡Crear la mía!</button>`+ROPA.map(r=>`<button data-k="${r.id}" ${abierto(r)?'':'disabled'} class="${S.ropa===r.id?'on':''}" aria-pressed="${S.ropa===r.id}">${person2(yoCh(r.id),{})}${abierto(r)?r.n:r.p?'En la tienda':'Capítulo '+r.cap}</button>`).join('');
 $('hair').innerHTML=Object.entries(HAIR).map(([k,h])=>`<button data-k="${k}" class="${S.hair===k?'on':''}" aria-pressed="${S.hair===k}">${person2(yoCh(S.ropa,{hair:k,hat:'none'}),{}).replace('-32 -74 64 98','-32 -68 64 70')}${h.n}</button>`).join('');$('hair').scrollLeft=x1;$('ropa').scrollLeft=x2;crea();
 const sw=(id,L,l)=>$(id).innerHTML=L.map((c,i)=>`<button data-k="${c}" style="background:${c}" class="${S[id]===c?'on':''}" aria-pressed="${S[id]===c}" aria-label="${l} ${i+1}"></button>`).join('');
 sw('hc',HAIRC,'Color de pelo');sw('skin',SKINS,'Tono de piel');sw('eye',EYEC,'Color de ojos');sw('apron',APR,'Delantal');
 $('eyes').innerHTML=Object.entries(EYESTY).map(([k,n])=>`<button data-k="${k}" class="${S.eyes===k?'on':''}" aria-pressed="${S.eyes===k}">${n}</button>`).join('');
}
/* crear tu propia ropa: piezas, colores y accesorios que ganas en la historia */
let creP='ch',creC='c';
function crea(){const on=S.ropa==='mia',n=capR();$('moda').hidden=!on;if(!on)return;proV();const x=$('modaL').scrollLeft,T=Object.values(PIEZA).flatMap(p=>p[1]).filter(p=>p[2]),g=T.filter(p=>p[2]<=n).length;
 $('modaT').textContent=n>8?'¡Tienes todas las piezas! Combínalas como quieras.':`Ganaste ${g} de ${T.length} piezas especiales. En cada capítulo del Modo historia ganas más.`;
 const M=creP==='mas';$('modaP').innerHTML=[...Object.entries(PIEZA).map(([k,p])=>[k,p[0]]),['mas','Corte']].map(([k,t])=>`<button data-k="${k}" class="${creP===k?'on':''}" aria-pressed="${creP===k}">${t}</button>`).join('');
 const L=M?[...[['larga','Manga larga'],['corta','Manga corta']].map(([k,t])=>['sl',k,t,0]),...(boy()?[]:[[0,'Falda'],[1,'Pantalón']].map(([k,t])=>['fijo',k,t,0]))]:PIEZA[creP][1].map(p=>[creP,...p]);
 $('modaL').innerHTML=L.map(([q,k,t,c])=>{const s=S.cre[q]===k,no=c>n,u=S.cre;S.cre=ajusta({...u,[q]:k},q);const v=person2(yoCh('mia'),{});S.cre=u;return`<button data-q="${q}" data-k="${k}" ${no?'disabled':''} class="${s?'on':''}" aria-pressed="${s}">${v}${no?'Capítulo '+c:t}</button>`}).join('');$('modaL').scrollLeft=creV===creP?x:0;creV=creP;
 $('modaC').innerHTML=Object.entries(PINTA).map(([k,t])=>`<button data-k="${k}" class="${creC===k?'on':''}" aria-pressed="${creC===k}">${t}</button>`).join('');
 $('modaS').innerHTML=TINTE.map((c,i)=>`<button data-k="${c}" style="background:${c}" class="${S.cre[creC]===c?'on':''}" aria-pressed="${S.cre[creC]===c}" aria-label="${PINTA[creC]}: color ${i+1}"></button>`).join('')}
/* escribe tu idea (prompt): se abre al ganar la historia */
const IDEAP=['Un vestido de sandía con alas','Gatito rosa con lunares','Princesa de la luna','Astronauta con capa azul','Sirena con corona dorada','Helado de fresa sin sombrero'];let proN=0,proW=null;
const conCre=(d,o={})=>{const u=S.cre;S.cre=creaOk(d,9);const v=person2(yoCh('mia'),o);S.cre=u;return v};
function proV(){const ok=capR()>=HIST.length;$('proP').hidden=!CREA_P||capN()>=HIST.length;$('proP').textContent=S.pru?'Salir del modo de prueba':'Probar todo (modo de prueba)';$('proA').hidden=!ok;$('proC').hidden=ok;if(!ok){$('proT').textContent=`Gana el Modo historia para abrirlo: llevas ${capN()} de ${HIST.length} capítulos. Mira lo que se puede hacer:`;$('proC').innerHTML=[IDEAP[0],IDEAP[1],IDEAP[2]].map(t=>`<span class="pza">${conCre(leeRopa(t).cre)}<small>«${t}»</small></span>`).join('');return}
 $('proT').textContent='Escribe tu idea, como te salga. Yo la coso.';$('proE').innerHTML=IDEAP.map((t,i)=>`<button data-k="${i}">${t}</button>`).join('');$('proQ').hidden=!S.cre.est;
 $('proH').hidden=!S.disf.length;$('proL').innerHTML=S.disf.map((q,i)=>`<button data-k="${i}">${conCre(q.d)}<small></small></button>`).join('');[...$('proL').querySelectorAll('small')].forEach((e,i)=>{e.textContent=S.disf[i].t})}
const proD=(m,mal)=>{$('proM').textContent=m;$('proM').classList.toggle('mal',!!mal)};
let tal=null;async function proG(){const t=$('proI').value.trim().slice(0,160);if(!t){proD('Escribe primero qué ropa quieres.',1);$('proI').focus();return}if(proW)return;const n=++proN;let q=null,di='';proW=new AbortController();$('proG').disabled=true;$('proG').textContent='Cosiendo…';tal=tal||TALLER({$,S,conCre,snd,tune,chispa,shuffle});const tq=tal.abre(t,()=>proW?.abort());
 if(claP){proD('Pensando en tu idea…');const c=proW,x=setTimeout(()=>c.abort(),40000);try{const v=await pideClaude(t,c.signal);q=v.cre;di=v.di}catch{}clearTimeout(x)}
 if(!q){const v=leeRopa(t);q=v.cre;if(q)di='Entendí: '+[...new Set(v.ent)].join(', ')+'.'+(v.no.length?' No conozco: '+v.no.slice(0,4).join(', ')+'.':'')}
 proW=null;$('proG').disabled=false;$('proG').textContent='Crear mi ropa';if(n!==proN)return;
 if(!q){tal.cierra();proD('No conozco esas palabras todavía. Prueba con un color, un animal, una fruta o una prenda.',1);snd(220,.15);return}
 S.ropa='mia';S.cre=creaOk(q,9);S.disf=[{t,d:S.cre},...S.disf.filter(e=>e.t!==t)].slice(0,8);creG();proD(di);tal.muestra(tq,S.cre,di)}
$('proG').onclick=proG;$('proP').onclick=()=>{S.pru=S.pru?0:1;if(!S.pru)S.cre=creaOk(S.cre,capN());proD('');save();menu(1)};$('proI').onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();proG()}};
$('proQ').onclick=()=>{const{est,don,...x}=S.cre;S.cre=x;creG()};
let creV='';const creB=(id,f)=>$(id).onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;f(b.dataset);snd(660,.06)};
creB('proE',d=>{$('proI').value=TR(IDEAP[d.k]);proG()});creB('proL',d=>{const q=S.disf[d.k];S.cre=creaOk(q.d,9);$('proI').value=q.t;creG()});creB('modaP',d=>{creP=d.k;const c={ch:'c',ap:'a',h:'hc',mano:'cx',esp:'cx',cara:'cx',mas:'pt'}[creP];if(c)creC=c;crea()});creB('modaC',d=>{creC=d.k;crea()});
const creG=()=>{save();menu(1);$('tuV').querySelector('.char').classList.add('hop')};creB('modaL',d=>{S.cre=ajusta({...S.cre,[d.q]:d.q==='fijo'?+d.k:d.k},d.q);creG()});creB('modaS',d=>{S.cre={...S.cre,[creC]:d.k};creG()});
for(const id of['sex','ropa','hair','hc','skin','eye','apron','eyes'])$(id).onclick=e=>{const b=e.target.closest('button');if(!b)return;S[id]=b.dataset.k;if(id==='apron')delete S.cre.ac;if(id==='sex')S.hair=b.dataset.k==='nino'?'corto':'largo';save();snd(660,.06);menu(1);$('tuV').querySelector('.char').classList.add('hop')};
/* menú: tarjetas con dibujo, letras que saltan y pintura flotando */
$('titulo').innerHTML=TR('Pinta Pinta Pinta').split(' ').map((w,j)=>`<span>${[...w].map((l,i)=>`<i style="--c:${['#ff9ccf','#ffd36b','#8fe3c0','#8ecbff','#c9adff'][(i+j*2)%5]};animation-delay:${(j*5+i)*-.13}s">${l}</i>`).join('')}</span>`).join(' ');
$('gotasM').innerHTML=[...Array(16)].map((_,i)=>`<i style="left:${i*61%97+1}%;--s:${12+i*7%22}px;background:${['#ffb3d4','#b0dcfb','#ffe89a','#b9ecd4','#d6c6ff'][i%5]};animation-duration:${7+i*3%6}s;animation-delay:${-i*1.3}s"></i>`).join('');
const salta=e=>{const c=e.target.closest('.char');if(!c)return;c.classList.remove('hop');void c.getBoundingClientRect();c.classList.add('hop');snd(520+Math.random()*500,.09);const p=$('sMenu').querySelector('.poster'),r=p.getBoundingClientRect(),d=document.createElement('div');d.className='pum';d.style.cssText=`left:${e.clientX-r.left}px;top:${e.clientY-r.top}px;position:absolute;z-index:6`;p.append(d);chispa(d);setTimeout(()=>d.remove(),800)};$('crew').onclick=salta;
const abre=(b,s)=>$(b).onclick=()=>{snd(660,.06);menu(1);show(s);if(s==='sEq')equipo()};abre('goTu','sTu');abre('goEq','sEq');abre('goMis','sMis');
function tarjetas(){
 const t=k=>person2(CAST[k].ch,{mood:'feliz'});
 $('aH').innerHTML=nubeSvg()+person2(yoCh(),{mood:'feliz'});$('aC').innerHTML=t(7)+conPincel(yoCh(),'#ff86b8',{mood:'feliz',cls:'uno'},EQ())+t(2);
 $('aL').innerHTML=`<svg viewBox="0 0 150 100" stroke="#1b1b2f" stroke-width="3" stroke-linejoin="round"><path d="M72 8C120 4 146 30 142 58C138 84 112 78 100 82C88 86 96 98 74 97C34 96 8 78 8 52C8 26 36 11 72 8Z" fill="#f2c8ae"/><ellipse cx="66" cy="76" rx="11" ry="8" fill="#a8dcff"/>${[['#ff7fa8',34,42],['#ffd84d',58,27],['#8fe3c0',86,25],['#8ecbff',114,38],['#c9adff',116,62],['#ffab5c',30,64]].map(c=>`<circle cx="${c[1]}" cy="${c[2]}" r="10.500" fill="${c[0]}"/>`).join('')}<g transform="translate(74 52)" stroke-width="0">${carita(0,0,1.1)}</g></svg><span class="ic">${icono('arco','#ff86b8',EQ())}</span>`;
 $('icT').innerHTML=person2(yoCh(),{}).replace('-32 -74 64 98','-24 -66 48 48');$('icE').innerHTML=icono('brocha','#ff86b8',EQ());$('icM').innerHTML=S.mis[0]?`<img src="${S.mis[0].s}" alt="">`:icono('pincel','#8ecbff',EQ());
}
/* mi equipo */
function equipo(){
 $('eqs').innerHTML=EQUIPOS.map(q=>`<button data-k="${q.id}" class="${q.id===S.eq?'on':''}" aria-pressed="${q.id===S.eq}"><span style="background:${q.m}">${icono('pincel','#ff5fa2',q)}${icono('brocha','#5fb4ff',q)}${icono('rodillo','#ffd23f',q)}</span>${q.n}</button>`).join('');
 $('eqs').querySelectorAll('button').forEach(b=>b.onclick=()=>{S.eq=b.dataset.k;save();tune([660,880]);equipo()});
 const x=$('demo').getContext('2d');x.fillStyle=PAPEL;x.fillRect(0,0,960,300);const L=HER.filter(k=>!['relleno','borrar'].includes(k)),C=['#ff5fa2','#5fb4ff','#ffcb1f','#a87dff','#2fbfc4','#ff7f3f','#ff2fb3','#c9adff','#fff'];
 $('demoI').innerHTML=L.map((k,i)=>`<div>${icono(k,C[i],EQ())}<b>${HERR[k][0]}</b></div>`).join('');
 L.forEach((k,i)=>{const X=i*106+22;let a=null;for(let t=0;t<=1.001;t+=.04){const p=[X+34+30*Math.sin(t*9),34+t*230];if(a)efecto(x,k,...a,...p,C[i],k==='rodillo'?.55:.8);a=p}});
}
$('niv').onclick=e=>{const b=e.target.closest('button');if(b){S.niv=+b.dataset.i;save();snd(620,.06);menu(1)}};
$('nm').value=S.n;$('nm').oninput=()=>{S.n=$('nm').value;save()};

/* ---------- partida ---------- */
let E=null; // estado del cuadro en curso
let ronda=0,temas=[],yo=null,riv=[],todos=[];const cv=$('cv'),vx=cv.getContext('2d'),paint=mk(CW,CH),px=paint.getContext('2d');
const libre1=t=>!t.fin||capN()>=HIST.length;
$('goComp').onclick=()=>{archivaB();olvidaB();tok++;modo='comp';ronda=0;temas=shuffle(ASUNTOS.filter(libre1)).slice(0,3);yo={yo:1,n:nm(),ch:yoCh(),tot:0,sum:[]};riv=shuffle(CAST).slice(0,3).map((c,i)=>({n:c.n,ch:c.ch,tot:0,sk:[.15,.4,.65][i]}));todos=[yo,...riv];sorteo()};
$('goLibre').onclick=()=>{show('sPick');const L=[...ASUNTOS.filter(libre1),LIBRE];$('libres').innerHTML=L.map(t=>`<button>${tarjeta(t)}</button>`).join('');$('libres').querySelectorAll('button').forEach((b,i)=>{const T=L[i];b.onclick=()=>{archivaB();olvidaB();tok++;modo='libre';yo={yo:1,n:nm(),ch:yoCh(),tot:0};riv=[];todos=[yo];pinta(T)}})};
/* ---------- el cuadro que estás pintando se guarda solo, para que nunca se pierda ---------- */
const KEYB='pinta-boceto';let sucio=0,seguido=0;
const leeB=()=>{try{const b=JSON.parse(localStorage.getItem(KEYB)||'null');return b&&['comp','hist','libre'].includes(b.modo)&&tema(b.t)&&(b.im===''||/^data:image\/png;base64,[\w+/=]+$/.test(b.im))?b:null}catch{return null}};
const tema=n=>[...ASUNTOS,LIBRE].find(t=>t.n===n),olvidaB=()=>{sucio=0;try{localStorage.removeItem(KEYB)}catch{}};
const estado=(im,x={})=>({modo,t:E.T.n,cap:capI,ronda,temas:temas.map(t=>t.n),tot:yo.tot,riv:riv.map(r=>[r.n,r.tot,r.sk]),left:E.left,im,negro:E.papel===NEGRO?1:0,...x});
const escribeB=b=>{try{localStorage.setItem(KEYB,JSON.stringify(b))}catch{}};
function guardaB(){sucio=0;if(E&&['pinta','fin','horno'].includes(E.st)&&(E.undo.length||E.cambio))escribeB(estado(paint.toDataURL('image/png')))}
const luego=()=>{if(E)E.cambio=1;clearTimeout(sucio);sucio=setTimeout(guardaB,500)};
const carga=s=>new Promise(ok=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>ok(null);i.src=s});
async function sigueB(){
 const b=leeB();if(!b)return;const t=++tok,im=b.im?await carga(b.im):null;if(t!==tok)return;
 modo=b.modo;capI=clamp(b.cap|0,0,HIST.length-1);ronda=clamp(b.ronda|0,0,2);yo={yo:1,n:nm(),ch:yoCh(),tot:+b.tot||0,sum:[]};
 riv=(b.riv||[]).filter(r=>quien(r[0])).map(r=>({n:r[0],ch:quien(r[0]).ch,tot:+r[1]||0,sk:clamp(+r[2]||.4,0,1)}));todos=[yo,...riv];
 if(modo==='comp'){temas=(b.temas||[]).map(tema).filter(Boolean);if(temas.length<3||riv.length<3){olvidaB();return menu()}}
 if(modo==='comp'&&b.nueva)return sorteo();
 pinta(tema(b.t));if(im){foto();px.drawImage(im,0,0);E.cambio=1;E.dirty=1;ver();tools()}
 if(E.cr){E.left=clamp(+b.left||0,20,E.max);for(const r of riv){for(let s=E.max-E.left;s>0&&!r.bot.done;s--)r.bot.step(1);mini(r)}$('seg').textContent=Math.ceil(E.left)}
}
/* si empiezas otro cuadro, el que quedó a medias pasa a «Mis cuadros» */
async function archivaB(){const b=leeB();if(!b||!b.im||b.hecho)return;const im=await carga(b.im);if(!im)return;const c=mk(200,150),x=c.getContext('2d');x.fillStyle=b.negro?NEGRO:PAPEL;x.fillRect(0,0,200,150);x.drawImage(im,0,0,200,150);S.mis=[{s:c.toDataURL('image/jpeg',.75),n:b.t},...S.mis].slice(0,8);save()}
function ofreceB(){const b=leeB(),c=$('sigue');c.hidden=!b;if(!b)return;c.innerHTML=`<img alt="" ${b.im?`src="${b.im}"`:'hidden'} style="background:${b.negro?NEGRO:PAPEL}"><div><b>${b.nueva?'Tu competencia te espera':'Tu cuadro te espera'}</b><small>${esc(b.t)}</small></div><button class="go" id="bSeg">${b.nueva?'Seguir compitiendo':'Seguir pintando'}</button>`;$('bSeg').onclick=()=>sigueB()}
addEventListener('pagehide',guardaB);document.addEventListener('visibilitychange',()=>{if(document.hidden)guardaB()});
/* tema sorpresa */
const sorteo=corre(async()=>{
 $('temaR').textContent=`Ronda ${ronda+1} de 3: el tema es…`;$('tema').hidden=false;$('temaE').textContent=' ';$('temaP').innerHTML=todos.map(p=>person2(p.ch,{mood:'feliz',cls:'bob'})).join('');let i=Math.random()*ASUNTOS.length|0;
 const pon=T=>{$('temaN').innerHTML=tarjeta(T)};
 for(let d=.08;d<.42;d*=1.17){pon(ASUNTOS[i=(i+7)%24]);snd(520+i%5*40,.05);await espera(d)}
 pon(temas[ronda]);$('temaE').textContent='Pinta lo que tú quieras. '+temas[ronda].e;$('temaP').querySelectorAll('.char').forEach(c=>c.setAttribute('class','char hop'));tune([659,784,1047]);await espera(3.4);$('tema').hidden=true;pinta(temas[ronda]);
});
function pinta(T){
 const hi=modo==='hist',G=hi?HIST[capI].g:{},comp=modo==='comp'||!!G.t,N=NIV[S.niv],seg0=N.t;show('sPlay');px.clearRect(0,0,CW,CH);
 E={T,papel:G.negro?NEGRO:PAPEL,tam:1,sello:'estrella',left:comp?seg0:0,max:seg0,cr:comp,st:'espera',col:PALS[S.pal].c[S.pal?0:12],tool:'brocha',undo:[],drag:null,dirty:1,sc:0,k:0,hum:''};
 $('ron').textContent=hi?`Capítulo ${capI+1}`:comp?`Ronda ${ronda+1} de 3`:'Pintura libre';$('pat').hidden=$('seg').hidden=!comp;$('seg').className='';
 $('msgT').textContent=T.n;$('info').style.background=T.a?`linear-gradient(140deg,${T.a},${T.b})`:'';$('msg').textContent=hi?HIST[capI].m:'Pinta lo que tú quieras. '+T.e;
 const f=document.querySelector('.fila');f.querySelectorAll('.pj').forEach(e=>e.remove());
 const am=hi?(riv.length?todos:[yo,...amigosH()]):comp?todos:[yo,...shuffle(CAST).slice(0,2).map(c=>({n:c.n,ch:c.ch,am:1}))];
 am.forEach(p=>{const d=document.createElement('div');d.className='pj'+(p.yo?' yo':'');d.innerHTML='<b></b>'+(p.nube?nubeSvg('feliz'):p.am?person2(p.ch,{mood:'feliz'}):conPincel(p.ch,'#ff9ccf',undefined,p.yo?EQ():undefined));d.firstChild.textContent=p.yo&&p.n!=='Tú'?p.n+' (tú)':p.n;p.el=d;
  if(!p.am){p.mini=mk(192,144);d.append(p.mini);const m=document.createElement('i');m.innerHTML='<u></u>';d.append(m);if(!comp)m.hidden=true}f.append(d)});
 const ds=shuffle(T.d);riv.forEach((r,i)=>{r.pt=mk(576,432);r.bot=rival(ds[i%ds.length],r.pt,r.sk,seg0*(.6+Math.random()*.25));mini(r)});
 pots();ver();arranca();
}
const arranca=corre(async()=>{if(E.cr){for(const n of[3,2,1]){pop(n);snd(440,.12);await espera(.75)}}pop('¡A pintar!');tune([523,659,784]);E.st='pinta';riv.forEach(r=>gest(r,'pinta'))});
const gest=(p,c)=>{const s=p.el?.querySelector('.char');if(s)s.setAttribute('class','char '+c)};
const cara1=(p,mood,cls='')=>{if(!p.el)return;const s=p.el.querySelector('.char'),t=document.createElement('div');t.innerHTML=conPincel(p.ch,p.yo&&E?E.col:'#ff9ccf',{mood,cls},p.yo?EQ():undefined);s.replaceWith(t.firstChild)};
function pop(t){$('lien').querySelector('.pop')?.remove();const d=document.createElement('div');d.className='pop';d.textContent=t;d.onanimationend=()=>d.remove();$('lien').append(d)}
function chispa(p=$('lien')){const d=document.createElement('div');d.className='chis';d.innerHTML=[...Array(14)].map((_,i)=>{const a=i*.449,k=90+Math.random()*80;return`<i style="--x:${(k*Math.cos(a)).toFixed()}px;--y:${(k*Math.sin(a)).toFixed()}px;background:${['#ffb3d4','#b0dcfb','#ffe89a','#b9ecd4','#d6c6ff'][i%5]}"></i>`}).join('');p.append(d);setTimeout(()=>d.remove(),700)}
function mini(p){const x=p.mini.getContext('2d');x.fillStyle=E.papel;x.fillRect(0,0,192,144);x.drawImage(p.yo?paint:p.pt,0,0,192,144);}
function ver(){vx.fillStyle=E.papel;vx.fillRect(0,0,CW,CH);vx.drawImage(paint,0,0);mini(yo)}
const HER=Object.keys(HERR);
function tools(){
 const q=EQ(),b=(id,n,x='')=>`<button id="${id}" ${x}>${icono(id,E.col,q)}${n}</button>`;
 $('tools').innerHTML=HER.map(k=>b(k,HERR[k][0],`class="${k===E.tool?'on':''}" aria-pressed="${k===E.tool}"`)).join('')+b('undo','Deshacer',E.undo.length?'':'disabled');
 for(const k of HER)$(k).onclick=()=>{E.tool=k;snd(600,.05);tools()};$('undo').onclick=desh;
 $('tam').innerHTML=[9,16,25].map((d,i)=>`<button data-i="${i}" class="${E.tam===i?'on':''}" aria-pressed="${E.tam===i}" aria-label="Tamaño ${['pequeño','mediano','grande'][i]}"><i style="width:${d}px;height:${d}px"></i></button>`).join('');
 $('tam').querySelectorAll('button').forEach(q=>q.onclick=()=>{E.tam=+q.dataset.i;snd(560+E.tam*60,.05);tools()});
 $('sellos').innerHTML=Object.keys(SELLOS).map(k=>`<button data-k="${k}" class="${E.tool==='sello'&&E.sello===k?'on':''}" aria-pressed="${E.tool==='sello'&&E.sello===k}" aria-label="Sello ${SELLOS[k][0]}"></button>`).join('');
 $('sellos').querySelectorAll('button').forEach(q=>{const c=mk(80,80);sella(c.getContext('2d'),q.dataset.k,40,40,.76,E.col);q.append(c);q.onclick=()=>{E.tool='sello';E.sello=q.dataset.k;snd(660,.05);tools()}});
 $('cur').innerHTML=E.tool==='sello'?'':icono(E.tool,E.col,q);$('cur').className=E.tool==='relleno'?'cubo':'';$('lien').style.setProperty('--mar',q.m);
}
/* paleta de pintor: varias paletas y tu propio color */
let propio=[330,72,72];
const hsl=(h,s,l)=>{const a=s*Math.min(l,100-l)/10000,f=n=>{const k=(n+h/30)%12;return Math.round(255*(l/100-a*Math.max(-1,Math.min(k-3,9-k,1)))).toString(16).padStart(2,'0')};return'#'+f(0)+f(8)+f(4)};
function usa(c){E.col=c;if(E.tool==='borrar'||E.tool==='arco')E.tool='brocha';snd(700,.06);moja();$('pots').querySelectorAll('.pot').forEach(q=>{const o=q.dataset.c===c;q.classList.toggle('on',o);q.setAttribute('aria-pressed',o)});tools()}
function pots(){
 const cs=[...PALS[S.pal].c,...S.pro],gota=(c,i)=>`<button class="pot ${c===E.col?'on':''}" data-c="${c}" style="--c:${c};border-radius:${46+i*7%14}% ${58-i*5%14}% ${48+i*11%13}% ${60-i*3%15}%" aria-pressed="${c===E.col}" aria-label="Color ${i+1}"><svg viewBox="-24 -14 48 28">${carita(0,0)}</svg></button>`;
 $('pots').innerHTML=`<div class="tabs" role="group" aria-label="Paletas">${PALS.map((p,i)=>`<button data-i="${i}" class="${i===S.pal?'on':''}" aria-pressed="${i===S.pal}"><i>${[0,5,10,14].map(j=>`<u style="background:${p.c[j]}"></u>`).join('')}</i>${p.n}</button>`).join('')}</div><div class="paleta"><div class="gotas">${cs.map(gota).join('')}<button id="mio" aria-label="Crear tu color">+</button></div></div><div id="crea" hidden><div id="cv2"></div><label>Color<input type="range" id="rH" min="0" max="359"></label><label>Fuerza<input type="range" id="rS" min="0" max="100"></label><label>Luz<input type="range" id="rL" min="4" max="97"></label><button class="go" id="guar">Usar este color</button></div><button class="go" id="fin">${E.cr?'¡Terminé!':'¡Listo!'}</button>`;
 const P=$('pots');P.querySelectorAll('.pot').forEach(b=>b.onclick=()=>usa(b.dataset.c));P.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{S.pal=+b.dataset.i;save();snd(620,.05);pots()});
 const mz=()=>{propio=['rH','rS','rL'].map(i=>+$(i).value);const[h,s,l]=propio,c=hsl(h,s,l);$('cv2').style.background=c;$('rS').style.background=`linear-gradient(90deg,${hsl(h,0,l)},${hsl(h,100,l)})`;$('rL').style.background=`linear-gradient(90deg,#000,${hsl(h,s,50)},#fff)`};
 ['rH','rS','rL'].forEach((i,j)=>{$(i).value=propio[j];$(i).oninput=mz});mz();$('mio').onclick=()=>{const c=$('crea');c.hidden=!c.hidden;snd(680,.05)};
 $('guar').onclick=()=>{const c=hsl(...propio);S.pro=[c,...S.pro.filter(q=>q!==c)].slice(0,6);save();E.col=c;pots();usa(c);tune([784,988])};
 $('fin').onclick=()=>{if(E.st==='pinta')acaba()};tools();
}
const moja=()=>yo.el?.querySelector('.broch path:last-child')?.setAttribute('fill',E.col);
const foto=()=>{const c=E.undo.length>=8?E.undo.shift():mk(CW,CH),x=c.getContext('2d');x.clearRect(0,0,CW,CH);x.drawImage(paint,0,0);E.undo.push(c)};
function desh(){if(E.st!=='pinta'||!E.undo.length)return;px.clearRect(0,0,CW,CH);px.drawImage(E.undo.pop(),0,0);E.dirty=1;luego();snd(330,.08);tools()}
const ESC=[.45,1,1.9],traza=(a,b,c,d)=>efecto(px,E.tool,a,b,c,d,E.col,ESC[E.tam]);
const pos=e=>{const r=cv.getBoundingClientRect(),w=cv.clientLeft;return[(e.clientX-r.left-w)/(r.width-2*w)*CW,(e.clientY-r.top-w)/(r.height-2*w)*CH]};
const cur=e=>{const r=$('lien').getBoundingClientRect(),c=$('cur');c.style.transform=`translate(${e.clientX-r.left}px,${e.clientY-r.top}px)`;c.style.opacity=E?.st==='pinta'?1:0;c.classList.toggle('baja',!!E?.drag)};
cv.onpointerleave=()=>$('cur').style.opacity=0;
cv.onpointerdown=e=>{if(E?.st!=='pinta'||e.button>0||(E.drag&&e.pointerType==='touch'&&!e.isPrimary))return;E.drag=null;const p=pos(e);try{cv.setPointerCapture(e.pointerId)}catch{}foto();
const c=E.col;if(E.tool==='relleno'){rellena(px,p[0],p[1],c);snd(420,.12)}else if(E.tool==='sello'){sella(px,E.sello,p[0],p[1],[.6,1.1,2][E.tam],c);snd(820,.07)}else{E.drag={id:e.pointerId,p};traza(p[0],p[1],p[0],p[1])}E.dirty=1;luego();$('undo').disabled=false;gest(yo,'pinta');cur(e)};
const suelta=e=>{if(!E?.drag||(e&&e.pointerId!=null&&e.pointerId!==E.drag.id))return;E.drag=null;luego();gest(yo,'');if(e&&e.pointerType==='touch')$('cur').style.opacity=0;else if(e&&e.clientX!=null)cur(e)};
/* se usa solo la posición real del puntero y se corta si ya no hay botón apretado: así no salen líneas sueltas */
cv.onpointermove=e=>{cur(e);const d=E?.drag;if(!d||e.pointerId!==d.id||E.st!=='pinta')return;if(e.pointerType==='mouse'&&!(e.buttons&1))return suelta(e);const p=pos(e);if(!isFinite(p[0])||!isFinite(p[1]))return;traza(d.p[0],d.p[1],p[0],p[1]);d.p=p;E.dirty=1};
cv.onpointerup=cv.onpointercancel=cv.onlostpointercapture=suelta;addEventListener('pointerup',suelta);addEventListener('blur',()=>suelta());cv.ondragstart=()=>false;cv.oncontextmenu=()=>false;
addEventListener('keydown',e=>{if(E?.st!=='pinta'||e.target.tagName==='INPUT')return;const k=HER[+e.key-1];if(k){E.tool=k;tools()}else if(e.key.toLowerCase()==='z')desh()});
function paso(dt){
 if(E?.st==='horno'&&H&&H.r==null){H.v=Math.min(1,H.v+dt*(.13+H.v*.2));flecha();if(H.v>=1)saca()}
 if(E?.st!=='pinta')return;E.k++;
 if(E.dirty){ver();E.dirty=0}
 if(!E.cr)return;
 riv.forEach((r,i)=>{if(r.bot.done)return;r.bot.step(dt);if((E.k+i)%8===0)mini(r);if(r.bot.done){mini(r);cara1(r,'feliz','hop')}});
 E.sc-=dt;if(E.sc<0){E.sc=.4;const p=todos[E.q=((E.q||0)+1)%todos.length];p.el.querySelector('u').style.width=(p.yo?obra(paint).p:p.bot.i/p.bot.p.length)*100+'%'}
 const v=Math.ceil(E.left);E.left-=dt;const n=Math.max(0,Math.ceil(E.left));if(n!==v||E.k===1){$('seg').textContent=n;$('pat').firstChild.style.width=n/E.max*100+'%';if(n<=10&&n>0){$('seg').className='low';snd(900,.05,'square')}}
 if(E.left<=0){pop('¡Tiempo!');acaba()}
}
const lamina=(p,q=0)=>{const c=mk(480,360),x=c.getContext('2d');x.fillStyle=E.papel;x.fillRect(0,0,480,360);x.drawImage(p,0,0,480,360);if(q>0){const g=x.createRadialGradient(240,180,90,240,180,310);g.addColorStop(0,'rgba(90,45,20,0)');g.addColorStop(1,`rgba(70,30,15,${q})`);x.fillStyle=g;x.fillRect(0,0,480,360)}return c.toDataURL('image/jpeg',.82)};
/* ---------- horno ---------- */
let H=null;
const acaba=corre(async()=>{
 E.st='fin';E.drag=null;ver();
 if(E.cr){for(const r of riv)for(let t=E.left;t>0&&!r.bot.done;t--)r.bot.step(1);riv.forEach(mini)}
 todos.forEach(p=>cara1(p,'feliz','hop'));tune([784,659,784]);await espera(1.3);
 const z=NIV[S.niv].z,c=.6+Math.random()*.2;H={v:0,c,z,r:null,q:0,im:lamina(paint)};E.st='horno';show('sHorno');hornea();$('sacar').disabled=false;$('sacar').focus?.({preventScroll:true});
});
function hornea(){
 const X=v=>40+v*400,h=H;
 $('horno').innerHTML=`<defs><linearGradient id="cal"><stop offset="0" stop-color="#cfe9fb"/><stop offset=".45" stop-color="#ffe89a"/><stop offset=".78" stop-color="#ffb08f"/><stop offset="1" stop-color="#7a4a4a"/></linearGradient></defs><rect width="480" height="330" fill="#d5f3ec"/><g ${GS}><rect x="70" y="14" width="340" height="232" rx="24" fill="#ffb3d4"/><rect x="88" y="62" width="304" height="170" rx="16" fill="#fff"/><rect x="102" y="74" width="276" height="146" rx="10" fill="#8a5a6c"/><circle cx="104" cy="38" r="10" fill="#ffe89a"/><circle cx="376" cy="38" r="10" fill="#b0dcfb"/><path d="M96 246 v12 h30 v-12 M354 246 v12 h30 v-12" fill="#d6c6ff"/></g>${carita(240,34,1.35)}
 <image href="${h.im}" x="156" y="84" width="168" height="126"/><rect x="156" y="84" width="168" height="126" fill="none" ${GS}/><rect id="calor" x="102" y="74" width="276" height="146" rx="10" fill="#ff9a4a" opacity=".1"/><g id="humo" fill="#fff" ${GS} opacity="0"><circle cx="120" cy="14" r="13"/><circle cx="142" cy="6" r="10"/><circle cx="350" cy="12" r="14"/><circle cx="328" cy="5" r="9"/></g>
 <g ${GS}><rect x="40" y="282" width="400" height="26" rx="10" fill="url(#cal)"/><rect x="${X(h.c-h.z/2)}" y="280" width="${400*h.z}" height="30" rx="7" fill="#7fdcae"/><path id="fle" d="M0 286 L-11 266 H11Z" fill="#ff5f9f"/></g>`;flecha();
}
function flecha(){$('fle')?.setAttribute('transform',`translate(${40+H.v*400} 0)`);$('calor')?.setAttribute('opacity',(.05+H.v*.22).toFixed(2));$('humo')?.setAttribute('opacity',H.v>.55?Math.min(1,(H.v-.55)*2.5).toFixed(2):0)}
const saca=corre(async()=>{
 if(!H||H.r!=null)return;const d=Math.abs(H.v-H.c);E.h=H.r=d<=H.z/2?1:Math.max(0,1-(d-H.z/2)/.3);$('sacar').disabled=true;const q=H.v>H.c+H.z/2?Math.min(.75,(H.v-H.c-H.z/2)*2.6):0;yo.im=lamina(paint,q);
 $('horno').querySelector('image').setAttribute('href',yo.im);$('calor').setAttribute('opacity',0);const b=$('sHorno').querySelector('.work');b.style.position='relative';const p=document.createElement('div');p.className='pop';p.textContent=H.r===1?'¡Perfecto!':q>.6?'¡Quemado!':q?'¡Casi! Se tostó':'¡Casi! Quedó fresco';p.onanimationend=()=>p.remove();b.append(p);
 if(H.r===1){chispa(b);tune([784,1047,1319])}else snd(220,.25);await espera(1.5);puntua();
});$('sacar').onclick=()=>{if(E?.st==='horno')saca()};
/* ---------- pasarela y votos ---------- */
const est=v=>{const r=Math.round(v);return`<span class="st" role="img" aria-label="${v} de 5 estrellas">${'★'.repeat(r)}${'☆'.repeat(5-r)}</span>`},JUR=['Abuela Tila','Chef Coco','Don Pincel'];
function puntua(){
 for(const p of todos){if(p.yo){p.o=obra(paint);p.p=p.o.p?p.o.p*.92+E.h*.08:0}else{p.p=clamp(p.sk*.5+.2+(Math.random()-.5)*.26,.2,1);p.im=lamina(p.pt)}p.got=[]}
 if(riv.length===1)riv[0].p=.42+Math.random()*.1;
 H=null;E.st='show';clearTimeout(sucio);if(modo!=='comp')olvidaB();else{const b=leeB();if(b)escribeB({...b,hecho:1})}if(modo==='comp'||E.undo.length){S.mis=[{s:chica(yo.im),n:E.T.n},...S.mis].slice(0,8);save()}modo==='hist'?finH():desfile();
}
const chica=()=>{const c=mk(200,150),x=c.getContext('2d');x.fillStyle=E.papel;x.fillRect(0,0,200,150);x.drawImage(paint,0,0,200,150);return c.toDataURL('image/jpeg',.75)};
const cuanto=(p,n)=>clamp(Math.round(1+p.p*4+(Math.random()-.5)*n),1,5);
const POSE=[['giro','Giro'],['salto','Salto'],['baile','Baile'],['zoom','De cerca'],['guino','Brillos']];
const desfile=corre(async()=>{
 show('sShow');const fila=[...shuffle(riv),yo];
 for(const p of fila){
  const pub=todos.filter(q=>q!==p).concat(shuffle(CAST).filter(c=>!todos.some(q=>q.n===c.n)).slice(0,4)).slice(0,4),X=['left:-8px','left:74px','right:74px','right:-8px'];
  $('cw').innerHTML=`<div class="beam b1"></div><div class="beam b2"></div><div class="strip"></div>${[...Array(8)].map((_,k)=>`<i class="flash" style="left:${k*137%92+2}%;top:${45+k*53%40}%;animation-delay:${k*.21}s"></i>`).join('')}${pub.map((q,i)=>`<div class="pub" style="${X[i]};${i%3?'z-index:2;bottom:-64px':''}">${person2(q.ch,{mood:'feliz'})}</div>`).join('')}<div class="model"><div class="giro">${conCuadro(p.ch,p.im,{mood:'feliz'})}</div></div><div class="mname"></div>`;
  $('cw').querySelector('.giro').className='pz';$('cw').querySelector('.mname').textContent=p.yo&&p.n!=='Tú'?p.n+' (tú)':p.n;tune([523,659,784]);
  const V=$('voto');V.innerHTML=`<div class="obra"><img src="${p.im}" alt="Cuadro: ${esc(E.T.n)}"><div id="vd"></div></div>`;const D=$('vd');
  if(p.yo){D.innerHTML=`<b>¡Es tu turno! Luce tu cuadro.</b><div class="opt" style="margin:8px 0">${POSE.map(q=>`<button data-p="${q[0]}">${q[1]}</button>`).join('')}</div><button class="go" id="sig">${modo==='comp'?'Ver resultados':'Terminar'}</button>`;
   D.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{const z=$('cw').querySelector('.pz');z.className='pz';void z.offsetWidth;z.classList.add('p-'+b.dataset.p);if(b.dataset.p==='guino')chispa($('cw'));snd(760,.08)});
   const t=tok;await new Promise((ok,no)=>$('sig').onclick=()=>t===tok?ok():no(0))}
  else{D.innerHTML=`<b>¿Cuántas estrellas le das?</b><div class="vstars">${[1,2,3,4,5].map(v=>`<button data-v="${v}" aria-pressed="false" aria-label="${v} estrellas">★</button>`).join('')}</div>`;const t=tok;
   const v=await new Promise((ok,no)=>{D.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{const v=+b.dataset.v;D.querySelectorAll('[data-v]').forEach(x=>x.setAttribute('aria-pressed',+x.dataset.v<=v));snd(700+v*80,.07);t===tok?ok(v):no(0)});setTimeout(()=>ok(0),20000)});
   if(t!==tok)throw 0;if(v)p.got.push(['Tú',v]);if(v>3){$('cw').querySelector('.pz').classList.add('p-salto')}await espera(.9)}
 }
 modo==='comp'?resultado():libreFin();
});
function libreFin(){show('sRes');$('res').innerHTML=`<h2>¡Qué bonito cuadro!</h2><img src="${yo.im}" alt="Tu cuadro" style="width:100%;border:4px solid var(--k);border-radius:14px;margin-top:12px"><p style="text-align:center">Quedó guardado en «Mis cuadros».</p><div class="acts"><button class="go" id="otra">Pintar otro</button><button class="alt" id="me">Menú</button></div>`;$('otra').onclick=()=>$('goLibre').click();$('me').onclick=()=>menu()}
/* ---------- modo historia ---------- */
let capI=0,ola=-1,vuelta=0,sin3=false;const quien=n=>n===TILA.n?TILA:CAST.find(c=>c.n===n);
const nubeSvg=(m='',cls='')=>{const c=m==='feliz';return`<svg class="char ${cls}" viewBox="-32 -74 64 98" aria-hidden="true"><g class="bob"><path d="M-20 -8 Q-31 -8 -30 -20 Q-29 -30 -19 -30 Q-17 -46 -2 -44 Q9 -54 20 -42 Q31 -38 27 -26 Q33 -10 20 -8Z" fill="${capN()>=8?'#ffffff':'#c3c8d8'}" ${P0}/><g transform="translate(0 -24)"><circle cx="-8" r="3.4" fill="#1b1b2f"/><circle cx="8" r="3.4" fill="#1b1b2f"/><circle cx="-7" cy="-1.4" r="1.2" fill="#fff"/><circle cx="9" cy="-1.4" r="1.2" fill="#fff"/><ellipse cx="-14" cy="5" rx="3.6" ry="2" fill="#ff8fb4" opacity=".7"/><ellipse cx="14" cy="5" rx="3.6" ry="2" fill="#ff8fb4" opacity=".7"/><path d="${c?'M-5 5 Q0 11 5 5Z':'M-4 8 Q0 4 4 8'}" fill="${c?'#ff5f8f':'none'}" ${P0}/>${c?'':'<path d="M-13 -6 L-5 -4.5 M13 -6 L5 -4.5" fill="none" stroke="#1b1b2f" stroke-width="1.4" stroke-linecap="round"/>'}</g>${c?'':'<g fill="#a8c8ee" stroke="#1b1b2f" stroke-width=".8"><path d="M-14 -2 q-3 5 0 6 q3 -1 0 -6Z"/><path d="M2 0 q-3 5 0 6 q3 -1 0 -6Z"/><path d="M15 -3 q-3 5 0 6 q3 -1 0 -6Z"/></g>'}</g></svg>`};
const amigosH=()=>capI===8?[{n:NUBE,nube:1,am:1},...['Zoe','Gala'].map(n=>({n,ch:quien(n).ch,am:1}))]:[{n:HIST[capI].q,ch:quien(HIST[capI].q).ch,am:1}];
$('goHist').onclick=$('hiMp').onclick=$('aPie').onclick=()=>mundoH();
function mapa(av){
 tok++;modo='hist';E=null;const n=capN(),t=S.hist.reduce((a,b)=>a+b,0);show('sMapa');
 $('aPie').hidden=!!av||sin3;$('mapaT').textContent=av||sin3?'Este aparato no puede mostrar el pueblo en 3D, pero la historia se juega igual desde aquí.':n>=HIST.length?'¡Villa Pastel ya tiene todos sus colores!':n?`Ya devolviste el color a ${n} de ${HIST.length} lugares.`:'La Nube Gris se llevó los colores. ¡Devuélvelos pintando!';$('mapaE').textContent=`${t} de ${HIST.length*5} ★`;
 $('paradas').innerHTML=HIST.map((h,i)=>`<button data-i="${i}" ${i>n?'disabled':''} class="par${i<n?' ok':i===n?' ya':''}" style="grid-area:${(i/3|0)+1}/${(i/3|0)%2?3-i%3:i%3+1}">${i===n?`<span class="aqui">${person2(yoCh(),{mood:'feliz',cls:'bob'})}</span>`:''}<b>${i+1}. ${h.t}</b><small>${i<n?est(S.hist[i]):i===n?'¡Jugar!':'Cerrado'}</small></button>`).join('');
 $('paradas').querySelectorAll('button').forEach((b,i)=>{if(S.hp[i]&&i<n){const m=new Image();m.src=S.hp[i];m.alt='';b.prepend(m)}else b.insertAdjacentHTML('afterbegin',tarjeta(ASUNTOS[HIST[i].i]));b.onclick=()=>{snd(660,.06);escena(i,0)}});
}
/* diálogo: el lugar está gris antes de pintar y recupera el color después */
function escena(i,fin,nuevo){
 tok++;capI=i;const h=HIST[i],L=fin?h.b:!i&&!S.int?INTRO.concat(h.a):h.a,t=tok,x=$('mural').getContext('2d');let k=0;show('sHist');$('hiT').textContent=`Capítulo ${i+1}: ${h.t}`;
 const sc=$('hiS');sc.classList.add('gris');x.fillStyle=PAPEL;x.fillRect(0,0,CW,CH);x.fillStyle='#cfcad8';x.textAlign='center';x.font='400 260px "Lilita One",sans-serif';x.fillText('?',CW/2,CH*.6);x.font='400 74px "Lilita One",sans-serif';x.fillText(ASUNTOS[h.i].n,CW/2,CH*.82);
 if(fin){const im=new Image();im.onload=()=>{if(t!==tok)return;x.drawImage(im,0,0,CW,CH);setTimeout(()=>{if(t!==tok)return;sc.classList.remove('gris');chispa(sc);tune([523,659,784,1047])},350)};im.src=yo.im}
 const otro=()=>{const q=L.slice(0,k+1).reverse().find(l=>l[0]!==YO)||L.find(l=>l[0]!==YO);return q[0]};
 const fig=(n,o)=>n===NUBE?nubeSvg(fin&&(i>=7)&&k!==0||i===8?'feliz':'',o.cls):person2(quien(n).ch,o);
 const fine=()=>fin?premio(i,nuevo):empieza(i);
 const linea=()=>{const[q,tx]=L[k],me=q===YO,o=otro();
  $('hiY').innerHTML=person2(yoCh(),{mood:me?'feliz':'',cls:me?'hop':'bob'});$('hiO').innerHTML=fig(o,{mood:me?'':'feliz',cls:me?'bob':'hop'});
  $('hiN').textContent=me?nm():q;$('hiN').className=me?'yo':'';$('hiX').textContent=tx.replaceAll('¡{n}','¡'+(S.n.trim()||'Artista')).replaceAll('{n}',S.n.trim()||'artista');$('hiM').hidden=fin||k<L.length-1;$('hiM').textContent='Meta: '+h.m;
  $('hiG').textContent=k<L.length-1?'Siguiente':fin?'¡Bien!':'¡A pintar!';$('hiK').hidden=k>=L.length-1;snd(q===NUBE?200:me?620:760,.07)};
 $('hiG').onclick=()=>{if(++k<L.length)linea();else fine()};$('hiK').onclick=fine;linea();
}
function empieza(i){
 archivaB();olvidaB();tok++;modo='hist';capI=i;S.int=1;const h=HIST[i];yo={yo:1,n:nm(),ch:yoCh(),tot:0};riv=h.g.duelo?[{n:h.q,ch:quien(h.q).ch,tot:0,sk:.42}]:[];todos=[yo,...riv];pinta(ASUNTOS[h.i]);
}
function finH(){
 const i=capI,h=HIST[i],s=clamp(Math.round(1+yo.p*4),1,5),g=riv[0];yo.st=s;
 const mal=s<3?'El lugar todavía se ve un poco gris. ¡Ponle más colores y más cosas!':h.g.h&&E.h<1?'No salió en su punto. Sácalo cuando la flecha esté en la zona verde.':g&&g.p>yo.p?`El cuadro de ${g.n} gustó más esta vez.`:'';
 if(mal)return otraVez(i,mal,s);
 const nuevo=i===capN();if(nuevo){S.hist.push(s);S.ide=[i+1,0];ola=i}else S.hist[i]=Math.max(S.hist[i],s);S.coins+=nuevo?10:3;S.hp[i]=chica();save();escena(i,1,nuevo);
}

function otraVez(i,mal,s){
 const h=HIST[i];show('sRes');snd(240,.25);$('res').innerHTML=`<h2>¡Casi! Prueba otra vez</h2><div class="premio">${h.q===NUBE?nubeSvg('feliz'):person2(quien(h.q).ch,{mood:'feliz'})}<img src="${yo.im}" alt="Tu cuadro">${person2(yoCh(),{mood:'triste'})}</div><p style="text-align:center">${est(s)}</p><p style="text-align:center"><b>${mal}</b></p><div class="acts"><button class="go" id="rt">Intentar otra vez</button><button class="alt" id="mp">Volver al pueblo</button></div>`;
 $('rt').onclick=()=>empieza(i);$('mp').onclick=()=>mundoH(i<8?'l'+i:'barrio');
}
function premio(i,nuevo){
 const fin=i===HIST.length-1,R=nuevo&&ROPA.find(r=>r.cap===i+1),G=nuevo?ganas3(i+1):[];show('sRes');
 const fila=fin?['Zoe','Mila','Lía','Alba','Dani','Mía','Gala','Noa'].map(n=>person2(quien(n).ch,{mood:'feliz',cls:'bob'})).join(''):'';
 $('res').innerHTML=`<h2>${fin&&nuevo?'¡Completaste la historia!':'¡Capítulo completado!'}</h2><div class="premio">${conCuadro(yoCh(),yo.im,{mood:'feliz'})}${fin?nubeSvg('feliz'):''}</div>${fin?`<div class="todos">${fila}</div>`:''}<p class="gran">${est(yo.st)}</p><p style="text-align:center">${elogio(yo.o)} <b>Ganas ${nuevo?10:3} monedas.</b></p>${G.length?`<div class="regalo"><div><b>Ganaste para crear tu ropa:</b><div class="todos">${G.map(([k,q,t])=>`<span class="pza">${person2({...yoCh('mia'),...conUni(creaUni(ajusta({...S.cre,[k]:q},k)),boy()),uni:{...creaUni(ajusta({...S.cre,[k]:q},k)),ac:S.apron}},{mood:'feliz',cls:'bob'})}<small>${t}</small></span>`).join('')}</div><button class="me" id="irC">Crear mi ropa</button></div></div>`:''}${R?`<div class="regalo">${person2(yoCh(R.id),{mood:'feliz',cls:'hop'})}<div><b>¡Ropa nueva: ${R.n}!</b><p>${fin?'También ganaste el tema «Arcoíris» y la ropa con prompt: escribe tu idea en «Crear mi ropa».':'Ya la puedes usar.'}</p><button class="me" id="pon">Ponérmela</button></div></div>`:''}
 <div class="acts"><button class="go" id="mp">${nuevo?'¡Que vuelva el color!':'Volver al pueblo'}</button><button class="alt" id="rp">Repetir</button></div>`;
 tune([784,988,1175,1568]);chispa($('res'));if(G.length)$('irC').onclick=()=>{S.ropa='mia';creP=G.find(g=>'mano esp cara'.includes(g[0]))?.[0]||G[0][0];save();menu(1);tok++;vuelta=1;PO.m=i<8?'l'+i:'barrio';show('sTu')};if(R)$('pon').onclick=()=>{S.ropa=R.id;save();$('pon').textContent='¡Lista!';$('pon').disabled=true;snd(880)};
 $('mp').onclick=()=>mundoH(i<8?'l'+i:'barrio');$('rp').onclick=()=>empieza(i);
}
/* ---------- caminar por el pueblo ---------- */
let cerca3=null;ROPA3=()=>['conejito','osito'].map(k=>yoCh(k,{hair:'bob',hc:'#f3e3c4'}));const abreM=(U,m)=>m==='barrio'?barrio3(U,S):m[0]==='d'?(CUARTO[m.slice(2)].hotel!=null?hotel3:cuarto3)(U,m.slice(2),S):lugar3(U,+m.slice(1),S);const idea=i=>S.ide[0]===i?S.ide[1]:0,cuantas=i=>[0,1,2].filter(j=>idea(i)>>j&1).length;
async function mundoH(donde){
 if(sin3)return mapa();
 tok++;const t=tok;modo='hist';E=null;show('sBar');$('bIn').hidden=true;$('bCarga').hidden=false;$('bCarga').textContent='Construyendo el pueblo…';$('bCoin').textContent=S.coins;$('bT2').textContent='Villa Pastel';if(donde)PO.m=donde;
 let U,D;try{U=await motor();U.tune=tune;D=await abreM(U,PO.m)}catch(e){sin3=true;if(t===tok)mapa(1);return}
 if(t!==tok)return;
 /* lo que llevas en la mano o en la cabeza */
 const ponM=()=>{const Y=U.yo;if(!Y)return;if(U.manoM){U.manoM.parent?.remove(U.manoM);tira(U.manoM);U.manoM=null}if(!U.mano)return;const X=EXP[U.mano.id],m=obra3(U,U.mano.id,U.mano.sel),k=1/Y.scale.x,p=X.donde==='cabeza'?[0,4.25,0,X.ek||.8]:[1.35,1.7,1.1,X.ek||.55];m.position.set(p[0]*k,p[1]*k,p[2]*k);m.scale.setScalar(p[3]*k);Y.add(m);U.manoM=m};
 const viste=async()=>{const c=yoCh(),k=JSON.stringify(c);if(U.yk===k)return;const g=await U.gente(c,{mood:'feliz'});if(U.yo){U.sc.remove(U.yo);tira(U.yo.q)}U.yo=g;U.yk=k;ponM()};await viste();if(t!==tok)return;
 const C={x:0,z:0},te=new Set();let cam=[],mant=null,py=0,vy=0,foco=null,come=null,paso=0,mudo=0,quieto=0,pau=0,za=0,baile=0,gir=0,bai=0,pau2=0,fO=null,hun=0,ech=0,pas=null,ge=null,zo=0,cerK=null;
 const meta=()=>{const n=capN(),id=k=>D.ps.find(s=>s.id===k);if(n>8)return null;if(D.den)return id('salir');if(D.id==='barrio')return id(n===8?'plaza':'globo');if(D.cap!==n)return id('globo');if(cuantas(n)<3)return D.ps.filter(s=>s.j!=null&&!(idea(n)>>s.j&1)).sort((a,b)=>Math.hypot(a.px-PO.x,a.pz-PO.z)-Math.hypot(b.px-PO.x,b.pz-PO.z))[0];return id('puesto')};
 const guia=()=>{const n=capN(),s=meta();$('bT2').textContent=D.id!=='barrio'?D.cap===n?cuantas(n)<3?`${D.n}: ideas ${cuantas(n)} de 3`:`${D.n}: ¡a pintar!`:D.n:s?`Sigue la estrella: ${s.n}`:'¡Villa Pastel tiene todos sus colores!';$('bIr').hidden=!s||za||!!D.den;$('bSal').hidden=!D.den||za};
 const bots=A=>{$('bB').innerHTML='';$('bIn').classList.toggle('chi',!A.length&&(pau2>0));A.forEach(([n,f],i)=>{const q=document.createElement('button');q.className=i?'alt':'go';q.textContent=n;q.onclick=f;$('bB').append(q)})};
 const dice=(m,s)=>{$('bX2').textContent=m;if(s)tune(s)};
 const entra=()=>{ // coloca al jugador en el lugar que toca
  for(const k in U.mundos){const M=U.mundos[k];M.G.visible=M===D;M.G.position.set(0,0,0);M.G.scale.setScalar(1);if(M===D)piso3(M,true);if(M!==D&&k!=='barrio'&&!(D.den&&k===PO.s?.m)){U.sc.remove(M.G);tira(M.G);delete U.mundos[k]}}
  if(!libre3(D,PO.x,PO.z)||PO.v!==D.id){const s=D.den?D.ps.find(s=>s.id==='salir'):D.id==='barrio'?D.ps.find(s=>s.id===(PO.v?'globo':'casa')):D.ps.find(s=>s.id===(ola>=0&&ola===D.cap?'puesto':'globo'));[PO.x,PO.z]=D.ini||[s.px,s.pz+.4];PO.a=0}{/* por la ventana del hotel se ve el lugar de verdad, en chiquito */const M=D.vista&&U.mundos[PO.s?.m];if(M){const[k,x,y,z]=D.vista;M.G.visible=true;M.G.scale.setScalar(k);M.G.position.set(x,y,z);piso3(M,y<=0);D.lejos=M.mov}}PO.v=D.id;PO.m=D.id;C.x=PO.x;C.z=PO.z;
  U.sc.background=D.fondo||new U.T.Color(D.cielo);U.sc.fog.color.set(D.cielo);U.sc.fog.near=90;U.sc.fog.far=210;const n=capN();if(D.cua)D.cua.forEach((p,i)=>p(i<n?S.hp[i]:''));if(D.mural)D.mural(D.i<n?S.hp[D.i]:'');if(D.arco)D.arco.visible=n>8;if(D.nube)D.nube.visible=D.id==='barrio'?n>=8:D.cap===n;if(n>8&&D.nube)D.nube.material.color.set(0xffffff);
  const mi=D.id==='barrio'?8:D.cap,ce=D.cen;if(D.den&&!S.vis.includes(D.den)){S.vis.push(D.den);S.coins+=5;save();$('bCoin').textContent=S.coins;setTimeout(()=>{if(t===tok){toast('¡Primera visita! Ganas 5 monedas.');tune([988,1319])}},700)}{const X=EXP[D.den];if(X)setTimeout(()=>{if(t===tok&&D.den&&EXP[D.den]===X&&!cerca3)toast(`${D.quien?D.quien+': ':''}${X.hola}`)},3200)}U.gris.uC.value.set(...ce);fO=null;U.gris.uW.value=0;if(ola>=0&&ola===mi){ola=-1;fO=performance.now()+500;U.gris.uR.value=17;baile=performance.now()+6500;setTimeout(()=>{if(t!==tok)return;tune([523,659,784,1047,1319]);toast(D.id==='barrio'?'¡Volvieron todos los colores!':`¡Volvió el color a ${D.n}!`)},900)}else U.gris.uR.value=D.id==='barrio'?n>8?0:24-n*1.6:D.cap===n?17:0;guia()};
 const vuela=async id=>{pau=1;cam=[];mant=null;te.clear();$('bIn').hidden=true;$('bCarga').textContent=id==='barrio'?'Volando a Villa Pastel…':`Volando a ${LUGAR[+id.slice(1)].n}…`;$('bCarga').hidden=false;tune([523,587,659,784]);const e=new Promise(f=>setTimeout(f,900));const M=await abreM(U,id);await e;if(t!==tok)return;D=M;entra();cerca3=null;pau=0;$('bCarga').hidden=true;tune([523,659,784,1047])};
 const cruza=async(id,atras,asc)=>{pau=1;cam=[];mant=null;te.clear();$('bIn').hidden=true;$('bCarga').textContent=asc===2?'Por la escalera…':asc?'Subiendo al ascensor…':'Abriendo la puerta…';$('bCarga').hidden=false;tune([523,784]);if(!atras&&!D.den)PO.s={m:D.id,x:PO.x,z:PO.z};const M=await abreM(U,id);await viste();if(t!==tok)return;if(atras){PO.x=PO.s.x;PO.z=PO.s.z;PO.v=id;PO.a=0}D=M;entra();if(asc){const q=D.ps.find(s=>s.q==='asc'||s.q==='piso');PO.x=C.x=q.px;PO.z=C.z=q.pz;tune([1047,784])}cerca3=null;pau=0;$('bCarga').hidden=true};
 const sale=()=>cruza(PO.s?PO.s.m:'barrio',!!PO.s);$('bSal').onclick=e=>{e.currentTarget.blur();if(!pau&&!pau2)sale()};
 /* lo que pasa al usar cada mueble */
 const usa3=s=>{const q=s.q,a=performance.now();if(q==='pintar')return $('goLibre').click();if(q==='compite')return $('goComp').click();if(q==='ropero'){menu(1);tok++;vuelta=1;return show('sTu')}s.t=a;if(!s.va&&s.c){const[x,z]=s.c,b=BUEN(s.b);if(/^Dar una vuelta/.test(b))Object.assign(s,{dur:6.5,di2:'¡Luces, pasarela… y a desfilar!',va:t=>{const u=t*6.2832;const k=s.yy?.72:1;return[x+Math.sin(u)*3*k,s.yy||.35,z+Math.cos(u)*1.9*k,u+1.57,'desfila']}});else if(/^Subirme/.test(b)&&s.m){const m=s.m,h=(alto3(U,m,x,z,3)||1)-.1;Object.assign(s,{dur:8,di2:'¡Fiuuuu! ¡Cuidado, que voy!',va:t=>{const f=t>=1,w=f?0:(1-Math.cos(t*6.2832))/2,q=Math.min(1,t*6,(1-t)*6);m.position.set(x+w*16,f?0:Math.abs(Math.sin(t*50))*.08,z+q*4.4);m.rotation.z=f?0:Math.sin(t*30)*.03;return[x+w*16,h,z+q*4.4+.2,t<.5?1.2:-1.2,'monta']}})}}if(s.va)return pasea3(s);if(s.en)return mete3(s);return hace3(s)};
 /* hace el gesto que dice el botón, con su mueble, su sonido y sus adornos */
 const haceF=()=>{const g=ge;ge=null;if(g.m){g.m.parent?.remove(g.m);tira(g.m)}pau2=hun=ech=0;if(g.a)[PO.x,PO.z]=g.a;if(g.s.m)g.s.m.rotation.z=0;$('b3').style.filter='';PO.a=0;if(cerca3!==g.s&&!g.fin)return;dice(g.r,[523,659,784]);bots(g.btn)};
 const hace3=(s,o={})=>{if(ge)haceF();const g=o.g||gesto3(s),c=s.c||[PO.x,PO.z-2],dx=c[0]-PO.x,dz=c[1]-PO.z,lado=Math.abs(dx)<.6?.5:Math.sign(dx)*Math.min(1.15,Math.abs(Math.atan2(dx,dz)));pau2=1;gir=bai=0;cam=[];mant=null;te.clear();bots([]);
  ge={s,g,t:0,k:0,dur:DURA[g],r:o.r||s.r,btn:o.btn||[[s.b,()=>usa3(s)]],m:null,ang:'mimo toca usa mira empuja calienta riega lanza huele abre'.includes(g)?lado:g==='hola'?Math.sign(dx)*Math.min(.7,Math.abs(dx)*.3):0};
  dice(o.di||DICE3[g],[523,659]);const Y=U.yo,pega3=(k,p,z=1)=>{const w=1/Y.scale.x,m=cosa3(U,k,z*w);m.position.set(p[0]*w,p[1]*w,p[2]*w);Y.add(m);ge.m=m;ge.p0=m.position.clone();ge.z0=z*w},tx=`${s.b} ${s.n} ${s.txt||''} ${s.r||''}`;
  if(g==='come'){let k='galleta';for(const[r,p]of COMI3)if(r.test(`${s.b} ${s.n}`)||r.test(tx)){k=p;break}ge.k2=k;pega3(k,[.42,2.35,1.5],1.15);if(/^Sentarme/.test(BUEN(s.b)))for(const q of[2.25,2.5,2,-2.25,-2.5,-2]){const h=alto3(U,s.m,c[0]+q,c[1],2.1);if(h>.7){ge.a=[PO.x,PO.z];ge.pon=[c[0]+q,h-.85,c[1]+.15];break}}}
  if(g==='lee')pega3('libro',[0,1.95,1.7],1);if(g==='foto')pega3('camara',[0,2.7,1.75],1);if(g==='riega')pega3('regadera',[.75,1.9,1.4],1);if(g==='deseo')pega3('moneda',[0,2,1.5],1);if(g==='lanza')pega3(/aro|osito|peluche/i.test(tx)?'aro':/pizz/i.test(tx)?'trozo':/tort|panc|hoj/i.test(tx)?'pan':/pastel/i.test(tx)?'dulce':'bola',[1,3.3,.2],1);
  if(g==='sienta'||g==='descansa'){for(const q of[.55,.2,.9,0]){const h=alto3(U,s.m,c[0],c[1]+q);if(h>.5&&h<3){ge.a=[PO.x,PO.z];ge.pon=[c[0],h-.85,c[1]+q+.25];break}}}
  if(g==='duerme'){const h=alto3(U,s.m,c[0]+.6,c[1]+.3)||2.2;ge.a=[PO.x,PO.z];ge.pon=[c[0]+1.7,h+.55,c[1]+.4];ech=2;$('b3').style.filter='brightness(.55)'}
  if(g==='hola'&&Math.abs(dx)<1.4){ge.a=[PO.x,PO.z];const q=libre3(D,PO.x+2.3,PO.z)?2.3:-2.3;ge.pon=[PO.x+q,0,PO.z];ge.ang=-Math.sign(q)*.5}if(ge.pon)[PO.x,hun,PO.z]=ge.pon;if(g==='salta')vy=/^(Saltar|Subir)/.test(BUEN(s.b))?27:22;
  if(g==='hola'){let p=null,b=7;for(const q of[...D.gente,...(D.giran||[])]){const l=Math.hypot(q.position.x-c[0],q.position.z-c[1]);if(l<b){b=l;p=q}}ge.npc=p;globito3(U,D,PO.x+(p&&p.position.x>PO.x?-1.2:1.2),5.6,PO.z,'¡Hola!')}
  if(g==='baila'||g==='musica')baile=performance.now()+DURA[g]*1000};
 /* lo que va pasando mientras tanto: devuelve cuando termina */
 const hacePaso=(d,n,Y)=>{const G=ge,g=G.g,c=G.s.c||[PO.x,PO.z-2],cada=(z,f)=>{const k=Math.floor(G.t/z);if(k!==G.k){G.k=k;f(k)}},R=()=>Math.random()-.5;G.t+=d;PO.a=G.ang;pose3(Y.q,g,G.t,d);if(quietoM&&g!=='hola')Y.q.userData.cu.rotation.x=0;
  const lejos=Math.hypot(c[0]-PO.x,c[1]-PO.z)<9,ox=lejos?PO.x+(c[0]-PO.x)*.6:PO.x+1,oz=lejos?PO.z+(c[1]-PO.z)*.5+1:PO.z;
  if(g==='mimo')cada(.45,()=>{flota3(U,D,ox+R()*1.6,3.6,oz,'cora');snd(880+Math.random()*200,.05)});
  else if(g==='admira')cada(.5,()=>flota3(U,D,PO.x+R()*2.6,4.8,PO.z,'estre','#ffd23f'));
  else if(g==='huele')cada(.5,()=>flota3(U,D,PO.x+R()*2.4,4.2,PO.z+.6,'flor','#ffb3d4',.9));
  else if(g==='calienta')cada(.6,()=>flota3(U,D,ox+R()*1.6,3.4,oz,'cora','#ffb04a',.9));
  else if(g==='mira')cada(.8,()=>flota3(U,D,PO.x+.9,5,PO.z,'estre','#8ecbff'));
  else if(g==='escucha'||g==='baila')cada(.45,k=>{flota3(U,D,PO.x+R()*4,4.6,PO.z,'nota',TOP6[Math.abs(k)%6]);snd([523,659,784,988][Math.abs(k)%4],.09)});
  else if(g==='musica')cada(.3,k=>{snd([523,659,784,1047,784,988,1175,1568,988,784,659][Math.abs(k)%11],.12);if(k%2)flota3(U,D,ox+R()*3,4.6,oz,'nota',TOP6[k%6])});
  else if(g==='duerme'||g==='descansa')cada(.75,k=>{flota3(U,D,PO.x-(g==='duerme'?3:-1),4.4+(g==='duerme'?hun-1.4:.4),PO.z,'Z','#b0dcfb',.8+k%3*.2);if(g==='duerme')snd(k%2?330:392,.12)});
  else if(g==='juega')cada(.16,k=>{snd(k%3?620+k%5*90:980,.03);if(k%4===1)flota3(U,D,ox+R()*2,5,oz,'estre',TOP6[k%6],.8)});
  else if(g==='lee')cada(.8,k=>flota3(U,D,PO.x+R()*2,4.9,PO.z,k%2?'estre':'cora',k%2?'#ffd23f':'#ff9ecb',.8));
  else if(g==='riega')cada(.18,k=>{const a=G.ang;estalla3(U,D,PO.x+Math.sin(a)*2.6,1.9,PO.z+Math.cos(a)*2.6,['#8ecbff','#c9f0ff'],3);if(k%3===0)snd(700+R()*200,.03)});
  else if(g==='usa')cada(.4,k=>{estalla3(U,D,ox,3.2,oz,TOP6,6);snd(600+k*90,.06);G.s.t=performance.now()});
  else if(g==='empuja'){if(G.s.m)G.s.m.rotation.z=Math.sin(G.t*6)*.05*Math.sign(-G.ang||1);cada(.5,()=>snd(200,.08))}
  else if(g==='hola'){if(G.npc&&G.t>.7){if(!G.k){G.k=1;const p=G.npc.position;globito3(U,D,p.x+(p.x>PO.x?1:-1.6),p.y+6,p.z,'¡Hola!');tune([659,784,988])}}else if(!G.npc&&G.t>.9&&!G.k){G.k=1;flota3(U,D,c[0],5,c[1]+1,'cora');G.s.t=performance.now()}}
  else if(g==='abre'){if(G.t>.75&&!G.k){G.k=1;estalla3(U,D,ox,3,oz,TOP6,34);tune([784,988,1319]);G.s.t=performance.now()}}
  else if(g==='foto'){if(G.t>1.3&&!G.k){G.k=1;snd(1800,.04);if(!quietoM){$('b3').style.filter='brightness(1.9)';setTimeout(()=>{$('b3').style.filter=''},130)}}}
  else if(g==='come'){const k=G.t<.8?0:G.t<1.5?1:G.t<2.3?2:3;if(G.m){G.m.position.z=G.p0.z-Math.max(0,Math.sin(G.t*7.5))*.3/Y.scale.x;G.m.scale.setScalar(G.z0*(G.k2==='taza'?1:[1,.78,.52,.01][k]))}if(k>G.k){G.k=k;snd(G.k2==='taza'?320:500-k*60,.06);if(G.k2!=='taza')estalla3(U,D,PO.x+.3,hun+2.6,PO.z+1.5,['#f2c08c','#ffffff','#ff9ecb'],6);if(k===3)flota3(U,D,PO.x,hun+4.8,PO.z,'cora')}}
  else if((g==='lanza'||g==='deseo')&&G.m){const t0=g==='lanza'?.85:1.3,k=(G.t-t0)/.65;if(k>0&&k<1){if(!G.fly){G.fly=1;D.G.attach(G.m);G.w=G.m.position.clone();snd(900,.08)}G.m.position.set(G.w.x+(c[0]-G.w.x)*k,G.w.y+Math.sin(k*Math.PI)*4+(g==='lanza'?1.4:-1)*k,G.w.z+(c[1]+1-G.w.z)*k);G.m.rotation.x+=d*12}else if(k>=1){estalla3(U,D,c[0],g==='lanza'?4.4:1.6,c[1]+1,g==='lanza'?TOP6:['#8ecbff','#ffffff','#ffd23f'],24);tune([784,1047,1319]);G.s.t=performance.now();D.G.remove(G.m);tira(G.m);G.m=null}}
  if(g!=='hola'&&G.npc)G.npc=null;if(G.t>G.dur)haceF()};
 /* meterse en la cama, la bañera o la piscina */
 const pasea3=s=>{pau2=1;gir=bai=0;cam=[];mant=null;te.clear();PO.a=0;ech=0;bots([]);dice(s.di2,[523,659,784,1047,784,659]);pas={s,t:0,a:[PO.x,PO.z]}};
 const mete3=s=>{const a=[PO.x,PO.z],c=s.q==='cama';pau2=1;cam=[];mant=null;te.clear();PO.a=0;[PO.x,hun,PO.z]=s.en;ech=c?1:0;bots([]);if(c){dice('Zzz… zzz…',[523,440,349]);$('b3').style.filter='brightness(.55)'}else dice(s.di2||'¡Splash!',[784,988,784,1175]);setTimeout(()=>{$('b3').style.filter='';pau2=hun=ech=0;[PO.x,PO.z]=a;if(t!==tok)return;dice(s.r,[523,659,784]);bots([[s.b,()=>usa3(s)]]);vy=15},c?2600:3400)};
 const hop=()=>{if(py<=0&&!za&&!pau&&!pau2){vy=17;tune([523,784])}};
 const tienda=()=>{const z=$('bZ');z.innerHTML=ROPA.filter(r=>r.p).map(r=>`<button data-k="${r.id}" class="${S.ropa===r.id?'on':''}">${person2(yoCh(r.id),{mood:'feliz'})}<span>${r.n}</span><small>${S.own.includes(r.id)?S.ropa===r.id?'Puesta':'Ponérmela':r.p+' monedas'}</small></button>`).join('');z.onclick=async e=>{const b=e.target.closest('button');if(!b)return;const r=ROPA.find(r=>r.id===b.dataset.k);if(!S.own.includes(r.id)){if(S.coins<r.p)return dice(`Te faltan ${r.p-S.coins} monedas. Hay muchas por el pueblo.`,[240]);S.coins-=r.p;S.own.push(r.id);$('bCoin').textContent=S.coins}S.ropa=r.id;save();tienda();dice(`¡Te queda genial, ${r.n}!`,[784,988,1175]);await viste()}};
 const panel=s=>{
  cerca3=s;$('bIn').hidden=!s;$('bZ').innerHTML='';if(!s)return;const n=capN(),c=s.s||{};$('bN2').textContent=s.n;snd(880,.06);let x='',A=[];
  if(s.q==='asc'){const i=CUARTO[D.den].hotel,p=CUARTO[D.den].piso;x=S.lla.includes(i)?'¿A qué piso vamos?':'¿A qué piso vamos? Para tu habitación necesitas la llave de la recepción.';A=PISOS.filter(q=>q[0]!==p).map(q=>[q[1],()=>q[0]==='c'&&!S.lla.includes(i)?dice('Primero pide tu llave en la recepción.',[240]):cruza('d-h'+i+q[0],0,1)])}
  else if(s.q==='llave'){const i=CUARTO[D.den].hotel,N=CUARTO_N(i),ya=()=>bots([['Tocar la campana',()=>{s.t=performance.now();dice('¡Tilín!',[1568,1568])}]]);if(S.lla.includes(i)){x=`Tu habitación es la ${N}. Sube en el ascensor.`;A=[['Tocar la campana',()=>{s.t=performance.now();dice('¡Tilín!',[1568,1568])}]]}else{x=`¡Te damos la bienvenida al ${PUEBLO[i][1]}! ¿Te quedas a dormir?`;A=[['Pedir mi llave',()=>{S.lla.push(i);save();s.t=performance.now();vy=15;dice(`Aquí tienes la llave de la ${N}. Sube en el ascensor.`,[784,988,1175,1568]);ya()}]]}}
  else if(s.q==='piso'){const u=s.a.endsWith('b')&&EXP[s.a.slice(0,-1)];x=u?'¿Vemos qué hay arriba?':'¿Volvemos a la entrada?';A=[[u?'Subir':'Bajar',()=>cruza('d-'+s.a,0,2)],...(u?[]:[['Salir a la calle',sale]])]}
  else if(s.q==='pide')return pide3(s);
  else if(s.q==='disfruta'){const X=EXP[D.den],ya=U.mano?.id===D.den;x=ya?X.con||'¡Ya lo tienes! ¿Empezamos?':X.sin;A=ya?[[s.b,()=>disfruta3(s)]]:[['Ir al mostrador',()=>ir(D.ps.find(s=>s.q==='pide'))]]}
  else if(s.id==='salir'){x='¿Volvemos afuera?';A=[['Salir',sale]]}
  else if(s.id==='vive'||s.di){const c=CASAS.find(c=>c.am===s.n);x=s.di||`¡Pasa, pasa! ${c.di}`;{const di=()=>hace3(s,{g:'hola',r:`${s.n} también te saluda.`,btn:[['¡Hola!',di]]});A=[['¡Hola!',di]]}}
  else if(s.q==='tienda'){x=`Tienes ${S.coins} monedas. ¿Qué te pruebas?`;tienda()}
  else if(s.q==='vitrina'){x=S.sou.length?`Tienes ${S.sou.length} de 12 recuerdos: ${S.sou.map(i=>PUEBLO[i][4]).join(', ')}.`:'Compra recuerdos en las tiendas de tus viajes y ponlos aquí.'}
  else if(s.q==='recuerdo'){const i=+D.den.slice(1),ya=S.sou.includes(i);x=ya?`Ya tienes ${s.r}. Está en la vitrina de tu casa.`:`Es ${s.r}. Cuesta 10 monedas y tienes ${S.coins}.`;if(!ya)A=[['Comprar',()=>{if(S.coins<10)return dice(`Te faltan ${10-S.coins} monedas. Hay muchas por la calle.`,[240]);S.coins-=10;S.sou.push(i);save();$('bCoin').textContent=S.coins;s.t=performance.now();vy=15;bots([]);dice('¡Es tuyo! Míralo en la vitrina de tu casa.',[784,988,1175,1568])}]]}
  else if(s.q){x=s.q==='compite'?S.best?`Tu récord es ${S.best.toFixed(1)} de 15 estrellas. ¿Lo superas?`:'Tres rondas, tres temas sorpresa y tres rivales.':s.txt;A=[[s.b,()=>usa3(s)]]}
  else if(s.cu){x='La puerta está abierta.';A=[['Entrar',()=>cruza('d-'+s.cu)]]}
  else if(s.j!=null){x=s.txt;if(D.cap===n&&!(idea(n)>>s.j&1))A=[['¡Me inspira!',()=>{S.ide=[n,idea(n)|1<<s.j];save();guia();vy=15;const q=cuantas(n);bots([]);dice(q<3?`¡Idea anotada! Te ${3-q===1?'falta 1':'faltan '+(3-q)}.`:`¡Ya tienes tres ideas! Ve con ${HIST[n].q}.`,[784,988,1319])}]]}
  else if(s.id==='puesto'){const i=D.i,f=3-cuantas(i);if(i===n&&f)x=`¡Hola! Mira bien por aquí y encuentra ${f===1?'una idea más':f+' ideas'} para tu cuadro.`;else{x=i<n?'¡Mira qué bonito quedó! ¿Pintamos otro?':'¡Ya tienes tres ideas! ¿Pintamos?';A=[[i<n?'Pintar otra vez':`Pintar con ${s.n}`,()=>escena(i,0)]]}}
  else if(s.id==='globo'){x=n<8&&D.cap!==n?`La estrella está en ${LUGAR[n].n}.`:'¿A dónde volamos?';if(n<8&&D.cap!==n)A.push([`Volar a ${LUGAR[n].n}`,()=>vuela('l'+n)]);if(D.id!=='barrio')A.push(['Volver al pueblo',()=>vuela('barrio')]);$('bZ').innerHTML=LUGAR.map((l,i)=>i===D.i||i<8&&i>=n?'':`<button data-i="${i}" style="background:linear-gradient(${CIELO[i][1]},${l.te[0]})"><span>${l.n}</span></button>`).join('');$('bZ').onclick=e=>{const b=e.target.closest('button');if(b)vuela('l'+b.dataset.i)}}
  else if(s.id==='plaza'){x=n<8?'Dicen que aquí nació el primer arcoíris del pueblo.':n===8?'La Nube Gris te espera. ¡Todos vinieron!':'¡El arcoíris más grande del mundo, y lo pintaste tú!';if(n>=8)A=[[n===8?'Pintar el gran arcoíris':'Pintarlo otra vez',()=>escena(8,0)]]}
  else if(s.id==='casa'){x='Tu casita. ¡Michi te espera adentro!';A=[['Entrar',()=>cruza('d-casa')],['Cambiarme',()=>{menu(1);tok++;vuelta=1;show('sTu')}]]}
  else if(s.id==='ropa'){x=`Tienes ${S.coins} monedas. Pasa a ver la ropa.`;A=[['Entrar',()=>cruza('d-ropa')]]}
  else if(s.id==='arena'){x='¡Tres rondas, tres temas sorpresa y tres rivales!';A=[['Entrar',()=>cruza('d-arena')],['Competir',()=>$('goComp').click()]]}
  else if(s.id==='galeria')x=n?`Aquí están tus cuadros de la historia: ${Math.min(n,9)} de 9.`:'Aquí se van a colgar los cuadros que pintes en la historia.';
  else if(c.am){x=c.di;const di=()=>hace3(s,{g:'hola',r:`${c.am} también te saluda.`,btn:A});A=[['Entrar',()=>cruza('d-'+s.id)],['¡Hola!',di]]}
  $('bX2').textContent=x;bots(A)};
 /* pedir y armar algo, paso a paso, viéndolo crecer sobre el mostrador */
 const obra=(sel)=>{const o=D.obra;if(o.m){D.G.remove(o.m);tira(o.m);o.m=null}if(sel?.length){o.m=obra3(U,D.den,sel);o.m.position.set(o.x,o.y,o.z);D.G.add(o.m);o.t=performance.now()}};
 const pide3=s=>{const X=EXP[D.den],sel=[];if(X.crea){$('bN2').textContent=D.quien;$('bX2').textContent=X.saludo;return bots([[X.puesto,()=>{S.ropa='mia';save();menu(1);tok++;vuelta=1;show('sTu')}]])}foco=null;obra();const paso=()=>{const k=sel.length,z=$('bZ');z.innerHTML='';if(k===X.pasos.length){$('bN2').textContent=D.quien||s.n;dice(X.listo,[784,988,1175,1568]);estalla3(U,D,D.obra.x,D.obra.y+2,D.obra.z,TOP6);baile=performance.now()+1500;return bots([[X.toma,()=>{U.mano={id:D.den,sel:[...sel]};obra();ponM();foco=null;vy=15;tune([784,1047,1319]);const u=D.ps.find(s=>s.q==='disfruta');$('bN2').textContent='¡Es tuyo!';$('bX2').textContent=`Llévalo a donde quieras o ve aquí: ${u.n}.`;bots([['Ir allá',()=>ir(u)]])}],['Hacer otro',()=>{pide3(s);empieza3()}]])}
   $('bN2').textContent=X.pasos[k][0];$('bX2').textContent=`Paso ${k+1} de ${X.pasos.length}`;z.innerHTML=X.pasos[k][1].map(([n,c],i)=>`<button data-i="${i}" style="background:${c};color:${tinta3(c)}"><span>${n}</span></button>`).join('');z.onclick=e=>{const b=e.target.closest('button');if(!b)return;sel.push(+b.dataset.i);obra(sel);tune([523+sel.length*130,659+sel.length*130]);paso()};bots(k?[['Volver a empezar',()=>{pide3(s);empieza3()}]]:[])},empieza3=()=>{foco=s;cam=[];paso()};
  $('bN2').textContent=D.quien||s.n;$('bX2').textContent=X.saludo||X.hola;bots([[s.n,empieza3]])};
 /* disfrutar lo que armaste: comer, lucir, soltar o tocar */
 const disfruta3=s=>{const X=EXP[D.den],a=[PO.x,PO.z],f=X.fin,sel=U.mano.sel;pau2=1;cam=[];mant=null;te.clear();PO.a=0;bots([]);gir=bai=0;if(s.en){[PO.x,hun,PO.z]=s.en;PO.a=s.en[3]||0}let m=null;if(f!=='lleva'&&f!=='toca'){m=obra3(U,D.den,sel);m.position.set(...s.pl);const e=X.pk||.75;m.scale.setScalar(e);D.G.add(m);U.mano=null;ponM()}const C=X.brillo?.(sel)||TOP6;come={m,f,sel,t:0,k:0,s,a,C,pk:X.pk||.75};dice(X.mientras||'¡Mmm!',[523,659,784])};
 const finC=()=>{const{s,m,a,f}=come;if(m){D.G.remove(m);tira(m)}come=null;pau2=hun=0;[PO.x,PO.z]=a;PO.a=0;dice(s.r,[523,659,784,1047]);baile=performance.now()+1800;vy=15;estalla3(U,D,PO.x,4,PO.z,TOP6,20);bots(f==='lleva'||f==='toca'?[[s.b,()=>disfruta3(s)]]:[['Hacer otro',()=>ir(D.ps.find(s=>s.q==='pide'))]])};
 /* la historia empieza en casa: despertar y hablar con la abuela */
 const despierta=()=>{za=1;$('b3').style.filter='brightness(.45) saturate(.7)';$('bIn').hidden=false;$('bZ').innerHTML='';$('bN2').textContent='Zzz… zzz…';$('bX2').textContent='Estás durmiendo.';let k=-1;const sig=()=>{k++;$('b3').style.filter='';if(k>=INTRO.length){za=0;S.int=1;save();cerca3=null;guia();tune([523,659,784]);return}const[q,x]=INTRO[k];$('bN2').textContent=q===YO?nm():q;$('bX2').textContent=x.replaceAll('{n}',S.n.trim()||'Artista');snd(q===NUBE?200:q===YO?620:760,.07);bots([[k<INTRO.length-1?'Siguiente':'¡Vamos!',sig]])};bots([['Despertar',sig]]);guia()};
 entra();$('bCarga').hidden=true;if(!S.int&&D.id==='barrio')despierta();else guia();
 const ir=s=>{cam=ruta3(D,PO,{x:s.px,z:s.pz});snd(700,.06)};$('bIr').onclick=e=>{e.currentTarget.blur();const s=meta();if(s)ir(s)};$('bLis').onclick=()=>mapa();$('bSalta').onclick=e=>{e.currentTarget.blur();hop()};
 const ray=new U.T.Raycaster(),suelo=new U.T.Plane(new U.T.Vector3(0,1,0),0),punto=e=>{const b=U.cv.getBoundingClientRect(),v=new U.T.Vector3();ray.setFromCamera(new U.T.Vector2((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2),U.cm);return ray.ray.intersectPlane(suelo,v)};
 U.cv.onpointerdown=e=>{if(za||pau||pau2)return;try{U.cv.setPointerCapture(e.pointerId)}catch{}const p=punto(e);if(!p)return;mant={e,t:performance.now()};const s=D.ps.find(s=>s.c?Math.abs(p.x-s.c[0])<s.c[2]&&p.z>s.c[1]-(D.den?4:9)&&p.z<s.c[1]+2:s.s&&!s.s.plaza?Math.abs(p.x-s.s.x)<5.5&&p.z>s.s.z-13&&p.z<s.s.z+4.5:s.j!=null&&Math.abs(p.x-s.px)<3.6&&p.z>s.pz-12&&p.z<s.pz-1.6);const f={x:clamp(s?s.px:p.x,(D.xi??-D.li[0])+.5,(D.xa??D.li[0])-.5),z:clamp(s?s.pz:p.z,D.li[1]+.5,D.li[2]-.5)};cam=ruta3(D,PO,f)};U.cv.onpointermove=e=>{if(mant){if(e.pointerType==='mouse'&&!(e.buttons&1))mant=null;else mant.e=e}};U.cv.onpointerup=U.cv.onpointercancel=()=>{mant=null};
 const D3={ArrowUp:[0,-1],w:[0,-1],ArrowDown:[0,1],s:[0,1],ArrowLeft:[-1,0],a:[-1,0],ArrowRight:[1,0],d:[1,0]},tk=e=>e.key.length===1?e.key.toLowerCase():e.key,kd=e=>{if(t!==tok){removeEventListener('keydown',kd);removeEventListener('keyup',ku);return}const k=tk(e),bt=document.activeElement?.tagName==='BUTTON';if(k===' '&&!bt){e.preventDefault();hop()}else if(D3[k]){e.preventDefault();te.add(k);cam=[]}else if(k==='Enter'&&!bt)$('bB').firstChild?.click()},ku=e=>te.delete(tk(e));addEventListener('keydown',kd);addEventListener('keyup',ku);
 const quietoM=matchMedia('(prefers-reduced-motion:reduce)').matches,gira=(g,a,d)=>{let q=a-g.rotation.y;q=Math.atan2(Math.sin(q),Math.cos(q));g.rotation.y+=q*Math.min(1,d*9)};const t0=performance.now()/1000;let ut=performance.now(),fase=0,len=0;
 const gana=k=>{S.coins+=k;save();$('bCoin').textContent=S.coins;tune([988,1319])};
 const cuadro3=d=>{
  const b=U.cv.parentNode.getBoundingClientRect(),w=Math.round(b.width),h=Math.round(b.height),ahora=performance.now(),n=ahora/1000;if(w&&h&&(U.w!==w||U.h!==h)){U.w=w;U.h=h;U.rn.setSize(w,h,false);U.cm.aspect=w/h;U.cm.updateProjectionMatrix()}
  let vx=0,vz=0,v=0;if(!za&&!pau2){for(const k of te){vx+=D3[k][0];vz+=D3[k][1]}if(mant&&ahora-mant.t>240){const p=punto(mant.e);cam=[];if(p&&Math.hypot(p.x-PO.x,p.z-PO.z)>1){vx=p.x-PO.x;vz=p.z-PO.z}}if(cam.length){vx=cam[0].x-PO.x;vz=cam[0].z-PO.z;if(Math.hypot(vx,vz)<.35){cam.shift();vx=vz=0}}}
  const L=Math.hypot(vx,vz);if(L>.01){const e=Math.min(L,10.5*d);v=anda3(D,PO,vx/L*e,vz/L*e);PO.a=Math.atan2(vx,vz);if(cam.length){mudo=v===1?0:mudo+d;if(mudo>.8){cam=[];mudo=0}}if((paso+=d*v)>.3){paso=0;snd(180+Math.random()*40,.03)}}
  if(v)quieto=0;else if((quieto+=d)>.9)PO.a=0;const Y=U.yo;gira(Y,PO.a,d);if(py>0||vy>0){const a=py;vy-=44*d;py=Math.max(0,py+vy*d);if(py<=0)vy=0;for(const o of D.blo)if(vy>0&&Math.abs(o.x-PO.x)<1.9&&Math.abs(o.z-PO.z)<2.1&&py>.9&&a<2.6){vy=-2;o.v=1;if(!o.t){o.t=1;gana(o.tipo?1:3)}else snd(220,.08,'square')}}
  Y.position.set(PO.x,py+hun+(hun&&!ech&&!quietoM?Math.sin(n*3)*.18:0),PO.z);Y.rotation.x=ech===1?-1.45:0;Y.rotation.z=ech===2?1.45:0;Y.children[1].visible=!hun;if(!quietoM){if(ahora<gir)Y.rotation.y+=d*14;if(0){Y.position.y+=Math.abs(Math.sin(n*8))*1.1;Y.rotation.y+=Math.sin(n*8)*d*9}for(const s of D.ps)if(s.m&&s.t){const k=(ahora-s.t)/900;if(k>=1){s.t=0;s.m.scale.set(1,1,1)}else{const w=Math.sin(k*18)*(1-k)*.16;s.m.scale.set(1-w,1+w,1-w)}}if(D.mov.length&&!pau){const tn=n-t0;for(const f of D.mov)f(tn);if(D.lejos)for(const f of D.lejos)f(tn)}}else if(!D.qu){D.qu=1;for(const f of D.mov)f(1)}for(const g of D.giran||[]){g.rotation.y=Math.sin(n*.7+g.position.x)*.6;mov(g.q,0,0);if(ge?.npc===g&&ge.t>.7)pose3(g.q,'hola',n)}fase+=d;mov(Y.q,quietoM?0:fase,(v||pas?.anda)&&!quietoM?1:0);Y.q.userData.cu.rotation.z=0;if(pas?.pose)pose3(Y.q,pas.pose,n);if(ge)hacePaso(d,n,Y);if(come&&come.f!=='suelta')pose3(Y.q,EXP[D.den].pose||{come:'mesa',toca:'musica',lleva:'hola'}[come.f],come.t);else if(hun&&pau2&&!ge&&!pas&&!ech)pose3(Y.q,'nada',n);if(foco)Y.position.x-=2.9*zo;flotan3(D,d);
  for(const o of D.blo)if(o.v>0){o.v=Math.max(0,o.v-d*4);o.m.position.y=6.6+Math.sin(o.v*Math.PI)*1.1}for(const o of D.mon)if(o.m.visible){o.m.rotation.y=n*3;if(Math.hypot(o.x-PO.x,o.z-PO.z)<1.5&&py<3){o.m.visible=false;gana(1)}}
  D.gente.forEach((g,i)=>{const f=ahora<baile&&!quietoM;g.position.y=f?Math.abs(Math.sin(n*6+i))*1.3+(g.alto||0):g.alto||0;const l=Math.hypot(PO.x-g.position.x,PO.z-g.position.z);gira(g,l<9?Math.atan2(PO.x-g.position.x,PO.z-g.position.z):0,d);mov(g.q,quietoM?0:n+i,0);if(ge?.npc===g&&ge.t>.7)pose3(g.q,'hola',n);else if(f)pose3(g.q,'baila',n+i);else g.q.userData.cu.rotation.z=0});
  for(const p of D.caminan||[]){if(!quietoM){p.x+=p.v*d*3;if(p.x>(p.x1??42)&&p.v>0||p.x<(p.x0??-42)&&p.v<0)p.v*=-1}p.g.position.set(p.x,0,p.z);gira(p.g,Math.sign(p.v)*1.57,d);mov(p.g.q,quietoM?0:n,quietoM?0:1)}
  if(D.nube?.visible){const f=D.id==='barrio';D.nube.position.set(f?-6:31+Math.sin(n*.5)*4,(f?5.5:11.6)+Math.sin(n*1.7)*.4,f?7:-3);D.nube.rotation.y=Math.sin(n*.6)*.3}
  for(const s of D.casas||[]){if(s.fijo)continue;const f=s.z>PO.z+2&&s.z<PO.z+32&&Math.abs(s.x-PO.x)<17?.3:1,y=s.H.scale.y;s.H.scale.y=y+(f-y)*Math.min(1,d*7)}
  D.nubes.forEach((g,i)=>{if(!quietoM)g.position.x+=d*(.5+i*.06);if(g.position.x>66)g.position.x=-66});
  U.gris.uP.value.set(PO.x,PO.z);if(fO){const k=(ahora-fO)/1000;if(k>0)U.gris.uW.value=k*k*9+k*6;if(k>3.6){fO=null;U.gris.uR.value=U.gris.uW.value=0}}
  const s=meta();U.es.visible=!!s&&!za;if(s){U.es.position.set(s.px,(D.den?8.6:7.6)+Math.sin(n*3)*.35,D.den?-5.6:s.pz);U.es.rotation.y=n*1.8}
  if(!za&&!pau&&!pau2){const c=D.ps.reduce((m,s)=>{const q=Math.hypot(s.px-PO.x,s.pz-PO.z);return q<s.pr&&(!m||q<m[1])?[s,q]:m},null);if((c&&c[0])!==cerca3)panel(c?c[0]:null)}
  if(pas){const s=pas.s;pas.t+=d/s.dur;const f=pas.t>=1,p=s.va(f?1:pas.t);if(f){[PO.x,PO.z]=pas.a;PO.a=0;pas=null;pau2=hun=0;dice(s.r,[523,659,784]);bots([[s.b,()=>usa3(s)]]);vy=15}else{[PO.x,hun,PO.z]=p;if(p[3]!=null){PO.a=p[3];quieto=0}pas.anda=p[4]==='anda'||p[4]==='sube';pas.anda=pas.anda||p[4]==='desfila';pas.pose=p[4]?'desfila monta'.includes(p[4])?p[4]:null:s.pose}}
  chispas3(D,d);if(D.obra?.m){const k=Math.min(1,(ahora-D.obra.t)/500),w=quietoM?1:1+Math.sin(k*9)*(1-k)*.2;D.obra.m.scale.set(1/w,w,1/w);if(!quietoM)D.obra.m.rotation.y=Math.sin(n*1.2)*.35}
  if(come){const c=come;c.t+=d;const p=c.s.pl;if(c.f==='come'){const k=Math.min(3,Math.floor(c.t/.95));if(k>c.k){c.k=k;tune([988-k*90]);estalla3(U,D,p[0],p[1]+1.6,p[2],TOP6,8);c.m.scale.setScalar(c.pk*[1,.72,.44,.01][k])}if(!quietoM)hun=c.s.en[1]+Math.abs(Math.sin(c.t*6.6))*.25;if(c.t>3.3)finC()}else if(c.f==='suelta'){if(EXP[D.den].vuela(c,d,U,D))finC()}else{if(!quietoM&&EXP[D.den].pose!=='sienta'){hun=(c.s.en?.[1]||0)+Math.abs(Math.sin(c.t*7))*.8;Y.rotation.y+=d*(c.t<2.4?5:0)}const k=Math.floor(c.t/.32);if(k!==c.k){c.k=k;const L=EXP[D.den].notas?.(U.mano.sel)||[523,659,784,1047,784,988,1175,1568];tune([L[k%L.length]]);if(k%4===1)estalla3(U,D,PO.x,5.6,PO.z,c.C,12)}if(c.t>4)finC()}}
  if(foco&&cerca3!==foco)foco=null;const q=Math.min(1,d*5);C.x+=(PO.x-C.x)*q;C.z+=(PO.z-C.z)*q;const as=U.cm.aspect,le=as<1?1.3:1;let N;if(D.id==='barrio')N=[C.x*.9,17.5*le,C.z+30*le,C.x*.95,5.6,C.z-4];else if(D.den){const li=Math.max(0,13.4-as*7.4),cx=clamp(C.x,-li,li);N=[cx,12.6*(as<1?1.08:1),as<1?24:21.5,cx,4,-2]}else{const g=as*14-6,cx=clamp(C.x,D.xi+g,D.xa-g);N=[cx,15*le,C.z*.5+33*le,cx,8.4,C.z*.5-6]}
  /* de cerca: cuando armas algo, te subes a algo o haces un gesto */let K=null;const y=as<1,pc=pas?.s.cam;if(pc)K=[pc[0],pc[1],pc[2]+(y?18:0),...pc.slice(3)];else if(D.den&&foco){const o=D.obra;K=[o.x-1,10,o.z+(y?26:18),o.x,y?.9:2.7,o.z]}else if(ge||come){const h=PO.x*(D.den?.86:1);K=[h,(D.den?8.6:12.5)+hun,PO.z+(y?20:15),h,2.3+hun,PO.z-1]}if(K){if(!cerK||zo<.05)cerK=K;else cerK=cerK.map((v,i)=>v+(K[i]-v)*q)}zo+=((K?1:0)-zo)*(quietoM?1:Math.min(1,d*4.5));if(cerK){const e=zo*zo*(3-2*zo);N=N.map((v,i)=>v+(cerK[i]-v)*e)}if(D.cartel)D.cartel.visible=!foco;U.cm.position.set(N[0],N[1],N[2]);U.cm.lookAt(N[3],N[4],N[5]);{const x=D.den?0:Math.round(C.x/3)*3;if(U.sx!==x){U.sx=x;U.sun.position.x=x-30;U.sun.target.position.x=x}}
  if(!pau)U.rn.render(U.sc,U.cm)};
 cuadro3(.016);W3.cuadro=cuadro3;(function bucle(){if(t!==tok)return;requestAnimationFrame(bucle);const a=performance.now(),d=Math.min(.05,(a-ut)/1000);ut=a;if(W3.para)return;cuadro3(d);/* si el aparato va lento, dibuja más liviano */if(!W3.leve&&!document.hidden&&!pau&&(len=len*.96+(d>.045?1:0)*.04)>.8){W3.leve=1;U.rn.setPixelRatio(1);U.w=0;U.sun.castShadow=false}})();
}
/* ---------- resultados ---------- */
const elogio=o=>!o.p?'¡Ay, el lienzo quedó vacío! La próxima, atrévete.':o.col>=1&&o.det>=1?'¡Cuántos colores y cuántos detalles! Me encanta.':o.col>=1?'¡Cuántos colores! Me pone contenta.':o.det>=1?'¡Me fijé en cada detallito!':o.l>=1?'¡Llenaste todo el lienzo, qué valiente!':'Tiene mucho estilo. ¡Eso solo lo haces tú!';
function resultado(){
 for(const p of todos){for(const j of JUR)p.got.push([j,cuanto(p,.7)]);for(const r of riv)if(r!==p)p.got.push([r.n,cuanto(p,1.3)]);p.avg=Math.round(p.got.reduce((a,g)=>a+g[1],0)/p.got.length*10)/10;p.tot=Math.round((p.tot+p.avg)*10)/10}
 const fin=ronda===2,R=[...todos].sort((a,b)=>b.tot-a.tot||b.avg-a.avg||(a.yo?-1:1)),mi=R.indexOf(yo)+1,ord=['Primer','Segundo','Tercer','Cuarto'];
 let rec=0;if(fin&&yo.tot>S.best){S.best=yo.tot;rec=1;save()}
 if(fin)olvidaB();else escribeB(estado('',{nueva:1,ronda:ronda+1}));
 const DI=elogio(yo.o);
 const T=fin?(mi===1?'¡Eres la estrella de la pintura!':`${ord[mi-1]} puesto en el concurso`):(mi===1?'¡Vas en primer lugar!':`Vas en ${ord[mi-1].toLowerCase()} lugar`),hh=[110,80,56],cc=['#ffe89a','#ffb3d4','#d6c6ff'];
 show('sRes');$('res').innerHTML=`<h2>${T}</h2><p style="text-align:center">Ronda ${ronda+1} de 3: ${E.T.n}${rec?'. ¡Nuevo récord!':''}</p><div class="pod">${[1,0,2].map(i=>`<div>${conPincel(R[i].ch,cc[i],{mood:i<2?'feliz':undefined,cls:i?'':'hop'})}<small class="pn">${esc(R[i].n)}</small><span style="height:${hh[i]}px;background:${cc[i]}">${i+1}º</span></div>`).join('')}</div>
 <div class="rank">${R.map((p,i)=>`<div class="rk${p.yo?' me':''}"><b>${i+1}</b><img src="${p.im}" alt=""><div>${esc(p.n)}${p.yo&&p.n!=='Tú'?' (tú)':''}<br>${est(p.avg)} <small>${p.avg.toFixed(1)} en esta ronda</small></div><b>${p.tot.toFixed(1)} ★</b></div>`).join('')}</div>
 <h3>Votos para tu cuadro</h3><p>${yo.got.map(g=>`${esc(g[0])} ${est(g[1])}`).join(' · ')}</p><p><b>Abuela Tila dice:</b> ${DI}</p>
 <div class="acts"><button class="go" id="sg">${fin?'Otro concurso':'Ronda '+(ronda+2)}</button><button class="alt" id="me">Menú</button></div>`;
 mi===1?tune([784,988,1175,1568]):tune([523,659]);$('sg').onclick=()=>{if(fin)$('goComp').click();else{ronda++;sorteo()}};$('me').onclick=()=>menu();
}
menu();
/* al actualizarse el juego la página se recarga: vuelve solo a donde estabas pintando */
{const h=window.claude?.hot;h?.snapshot?.(()=>{const p=E&&['pinta','fin','horno'].includes(E.st);if(p)guardaB();return{pintando:p?1:0}});h?.ready?.(d=>{if(d?.pintando&&!$('sMenu').hidden&&leeB())sigueB()})}
document.querySelectorAll('[data-atras]').forEach(b=>b.onclick=()=>{if(vuelta){vuelta=0;mundoH()}else menu()});let ul=0;(function vive(n){const d=Math.min(.1,(n-ul)/1000||.016);ul=n;if(!document.hidden)paso(d);requestAnimationFrame(vive)})(0);
window.PRUEBA={S,PO,get W(){return W3},get cerca(){return cerca3},HIST,get E(){return E},get H(){return H},get riv(){return riv},paso,paint};
}
