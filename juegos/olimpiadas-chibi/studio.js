'use strict';
/* Creador de personajes, diseño de ropa, monedas y tienda. Se guarda en el navegador de quien juega. */
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const SKINS=['#ffe6d6','#ffd9b8','#f0b98d','#dda06f','#c98a63','#a86b45','#8f5a3c','#5f3a28'],
 HAIRS=['#ff7fb0','#e0303f','#ff8a1f','#ffd23f','#5cc95d','#25c3b4','#3f6ff0','#8a5cf0','#f3ecff','#8a4b2a','#2f2140'],
 EYES=['#d6336c','#c2410c','#e0a100','#2f9e44','#0b8f86','#1f58d6','#8a3ffc','#5a3522'],
 CLOTH=['#ffffff','#33204f','#ff3d5e','#ff8a1f','#ffd23f','#3fbf5f','#2ec4ff','#2f5bea','#a77bff','#ff5d8f'];
const STYLES=[...CHARS.map(c=>({n:c.n,back:c.back,ex:c.ex,band:c.band})),{n:7,back:-1.05,ex:[['tail',1.15,-.25,1.05],['tail',-1.15,-.25,1.05]]},{n:2,back:-.35,ex:[['spike',.1,1.3,.75],['spike',1.4,1.2,.35],['spike',-1.4,1.2,.35]]}];
const PATS=[['equipo','Equipo',0],['brillo','Gala',60],['franja','Franja',0],['lisa','Lisa',0],['rayas','Rayas',0],['pixel','Pintar',0],['barras','Barras',40],['lunares','Lunares',40],['corazon','Corazón',70],['estrella','Estrella',70],['rayo','Rayo',90],['llamas','Llamas',120]];
const ITEMS=[['hat','gorra','Gorra',50],['hat','lazo','Lazo',60],['face','estrellas','Estrellas',40],['face','gafas','Gafas de sol',80],['hat','gorro','Gorro de nieve',80],['face','nieve','Gafas de nieve',90],['hat','orejas','Orejas de gato',120],['hat','casco','Casco',120],['hat','cascos','Auriculares',150],['back','capa','Capa de héroe',180],['hat','tiara','Corona de patinaje',0],['hat','aureola','Aureola',220],['back','hada','Alas de hada',260],['back','alas','Alas de ángel',320],['hat','corona','Corona de oro',400]];
const shadeOf=(h,k,t)=>{const n=parseInt(h.slice(1),16),q=[n>>16,n>>8&255,n&255].map(v=>Math.round(t==null?v*k:lerp(v,t,k)));return'#'+q.map(v=>clamp(v,0,255).toString(16).padStart(2,'0')).join('')};
const buildChar=o=>({id:o.id,name:o.name||'Mi chibi',own:o,skin:o.skin,shade:shadeOf(o.skin,.8),hair:o.hair,dark:shadeOf(o.hair,.68),lite:shadeOf(o.hair,.55,255),eye:o.eye,eyes:o.eyes||'nino',...STYLES[o.style]||STYLES[0],st:o.st,tip:'Tu propio personaje'});
let mine=store.get('mine',[]);mine.forEach(o=>CHARS.push(buildChar(o)));
let coins=store.get('coins',60),owned=store.get('owned',[]);
const fit=Object.assign({kit:0,c1:'#ff5d8f',c2:'#33204f',c3:'#ffd23f',shoe:'#ffffff',pat:'franja',num:'',px:Array(144).fill(null),hat:null,face:null,back:null,cut:{top:'corta',bot:'pantalon',ad:''},c4:'#ff8fc7'},store.get('fit',{}));if(!PATS.some(p=>p[0]==fit.pat))fit.pat='franja';
const myChar=()=>CHARS.find(c=>c.id==cfg.ch)||CHARS[0];
function myNat(){const n=NATS.find(n=>n.id==cfg.nat);const acc=fit.hat||fit.face||fit.back;if(!fit.kit&&!acc)return n;const base=fit.kit?{c1:fit.c1,c2:fit.c2,c3:fit.c3,shoe:fit.shoe}:{};return{...n,...base,fit:{...fit,...(fit.kit?{}:{pat:'equipo',num:'',cut:null}),px:fit.px.slice()}}}
function earn(n){coins+=n;store.set('coins',coins);showCoins()}
function showCoins(){$('#coins b').textContent=coins}
const CUTS=[['top','Mangas',[['corta','Cortas'],['larga','Largas'],['tirantes','Sin mangas']]],['bot','Parte de abajo',[['pantalon','Pantalón'],['short','Short'],['falda','Falda'],['tutu','Tutú'],['vestido','Vestido'],['maillot','Maillot']]],['ad','Adorno',[['','Ninguno'],['brillos','Brillos'],['lazo','Lazo'],['volantes','Volantes']]]];
const LOOKS={gimnasia:['Gimnasia',{c1:'#8a5cf0',c2:'#ffe0cc',c3:'#ffd23f',c4:'#8a5cf0',shoe:'#ffffff',pat:'brillo',cut:{top:'larga',bot:'maillot',ad:'brillos'}}],patinaje:['Patinaje artístico',{c1:'#ff5d8f',c2:'#ffe0cc',c3:'#ffffff',c4:'#ff9ecb',shoe:'#ffffff',pat:'brillo',cut:{top:'larga',bot:'falda',ad:'brillos'}}],ballet:['Ballet',{c1:'#ff9ecb',c2:'#ffffff',c3:'#ff5d8f',c4:'#ffc4df',shoe:'#ff9ecb',pat:'lisa',cut:{top:'tirantes',bot:'tutu',ad:'lazo'}}]};
const saveFit=()=>{store.set('fit',fit);store.set('owned',owned);store.set('coins',coins);showCoins()};
let dr=null,tab='d',brush='#33204f';
function preview(ch){const p=G0.scene?.t||0;G0.scene=G0.menu=sceneMenu([{ch,nat:myNat(),me:true}],cfg.world=='i');G0.scene.t=p;G0.scene.torch=null;if(G0.state=='make')G0.scene.ath[0].ex='normal';layout()}
const sw=(id,list,cur,key)=>{$(id).innerHTML=list.map(c=>`<button data-set="${key}" data-v="${c}" style="--c:${c}" aria-label="Color ${c}" aria-pressed="${c==cur}"></button>`).join('')+`<input type="color" id="in-${key}" data-in="${key}" value="${cur}" aria-label="Otro color">`};

/* Personaje */
function openMake(o){dr=o?JSON.parse(JSON.stringify(o)):{id:'c'+Date.now(),name:'',skin:SKINS[Math.random()*8|0],hair:HAIRS[Math.random()*11|0],eye:EYES[Math.random()*8|0],style:Math.random()*8|0,st:[4,3,3]};$('#cdel').dataset.ok='';$('#cdel').textContent='Borrar personaje';$('#cdel').hidden=!o;$('#cname').value=dr.name;show('make');$('#make').scrollTop=0}
function renderMake(){const cur=dr.eyes||'nino';document.querySelectorAll('[data-set="eyes"]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==cur));const c=buildChar(dr),nat=NATS.find(n=>n.id==cfg.nat);sw('#oskin',SKINS,dr.skin,'skin');sw('#ohair',HAIRS,dr.hair,'hair');sw('#oeye',EYES,dr.eye,'eye');
 $('#ostyle').innerHTML=STYLES.map((s,i)=>`<button data-set="style" data-v="${i}" aria-pressed="${i==dr.style}" aria-label="Peinado ${i+1}"><canvas width="140" height="140"></canvas></button>`).join('');$('#ostyle').querySelectorAll('canvas').forEach((v,i)=>portrait(v,buildChar({...dr,style:i}),nat));
 const left=10-dr.st.reduce((a,b)=>a+b);$('#left').textContent=left?`te quedan ${left} puntos`:'10 puntos repartidos';$('#ostat').innerHTML=['Velocidad','Salto','Puntería'].map((k,i)=>`<div>${k}<button data-st="${i}" data-by="-1" aria-label="Menos ${k}" ${dr.st[i]<=1?'disabled':''}>−</button><i style="--v:${dr.st[i]*20}%"></i><button data-st="${i}" data-by="1" aria-label="Más ${k}" ${dr.st[i]>=5||!left?'disabled':''}>+</button></div>`).join('');preview(c)}
function saveChar(){dr.name=$('#cname').value.trim()||'Mi chibi';const i=mine.findIndex(o=>o.id==dr.id),c=buildChar(dr);if(i<0){mine.push(dr);CHARS.push(c)}else{mine[i]=dr;CHARS[6+i]=c}store.set('mine',mine);cfg.ch=dr.id;save();show('menu')}

/* Ropa */
function renderShop(){const nat=myNat(),ch=myChar();$('#tabd').hidden=tab!='d';$('#tabt').hidden=tab!='t';document.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tab==tab));
 if(tab=='d'){document.querySelectorAll('[data-kit]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.kit==fit.kit));$('#kit').hidden=!fit.kit;if(fit.kit){
  const leg=fit.cut.bot,sk=leg=='falda'||leg=='tutu',CL=[['c1',leg=='vestido'?'Color del vestido':leg=='maillot'?'Color del maillot':'Color de camiseta'],['c3','Color del estampado y los detalles'],...(sk?[['c4',leg=='tutu'?'Color del tutú':'Color de la falda']]:[]),['c2',leg=='pantalon'?'Pantalón':leg=='short'?'Short':'Mallas'],['shoe','Zapatillas']];
  $('#cuts').innerHTML='<h3>Trajes listos</h3><div class="row">'+Object.entries(LOOKS).map(([k,[n]])=>`<button data-look="${k}">${n}</button>`).join('')+'</div>'+CUTS.map(([k,n,L])=>`<h3>${n}</h3><div class="row">${L.map(([v,t])=>`<button data-cu="${k}:${v}" aria-pressed="${(fit.cut[k]||'')==v}">${t}</button>`).join('')}</div>`).join('')+`<h3>En la cabeza</h3><div class="row">${[['','Ninguno'],['tiara','Corona de patinaje']].map(([v,t])=>`<button data-hd="${v}" aria-pressed="${v?fit.hat==v:!fit.hat}">${t}</button>`).join('')}</div>`;
  $('#cols').innerHTML=(CL.map(([k,n])=>[k,n])).map(([k,n])=>`<h3>${n}</h3><div class="sw" id="s-${k}"></div>`).join('');for(const[k]of CL)sw('#s-'+k,CLOTH,fit[k],k);
  $('#pats').innerHTML=PATS.map(([id,n,pr])=>`<button data-pat="${id}" aria-pressed="${id==fit.pat}"><canvas width="128" height="128"></canvas>${n}${pr&&!owned.includes(id)?`<small>${pr} monedas</small>`:''}</button>`).join('');$('#pats').querySelectorAll('canvas').forEach((v,i)=>v.getContext('2d').drawImage(shirtArt({...nat,fit:{...fit,pat:PATS[i][0],num:''}}),0,0));
  $('#num').value=fit.num;$('#paint').hidden=fit.pat!='pixel';$('#pal').innerHTML=[...CLOTH,null].map(c=>`<button data-br="${c||''}" style="--c:${c||'#fff'}" aria-pressed="${c==brush}" aria-label="${c?'Pintar '+c:'Goma'}">${c?'':'Goma'}</button>`).join('');drawPx()}}
 else{$('#items').innerHTML=ITEMS.map(([sl,id,n,pr])=>`<button data-it="${id}" aria-pressed="${fit[sl]==id}"><canvas width="180" height="180"></canvas>${n}<small>${fit[sl]==id?'Puesto':owned.includes(id)?'Tuyo: ponértelo':pr?pr+' monedas':'Gratis'}</small></button>`).join('');
  $('#items').querySelectorAll('canvas').forEach((v,i)=>{const[sl,id]=ITEMS[i],c=v.getContext('2d'),f={...fit,pat:fit.kit?fit.pat:'equipo',num:fit.kit?fit.num:'',cut:fit.kit?fit.cut:null,hat:null,face:null,back:null,[sl]:id},b=NATS.find(n=>n.id==cfg.nat),N={...b,...(fit.kit?{c1:fit.c1,c2:fit.c2,c3:fit.c3}:{}),fit:f};if(sl=='back')drawChibi(c,{ch,nat:N,pose:POSE.idle(0),psi:PI/2+.25,ex:'happy',sway:.1},90,168,98,0);else{c.save();c.translate(90,112);drawHead(c,ch,N,52,.25,'normal');c.restore()}})}
 preview(ch)}
function drawPx(){const c=$('#px').getContext('2d');c.fillStyle=fit.c1;c.fillRect(0,0,360,360);fit.px.forEach((k,i)=>{if(k){c.fillStyle=k;c.fillRect(i%12*30,(i/12|0)*30,30,30)}});c.strokeStyle='rgba(51,32,79,.25)';c.lineWidth=1;for(let i=1;i<12;i++){c.beginPath();c.moveTo(i*30,0);c.lineTo(i*30,360);c.moveTo(0,i*30);c.lineTo(360,i*30);c.stroke()}}
{let on=false;const v=$('#px'),dot=e=>{const r=v.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*12|0,y=(e.clientY-r.top)/r.height*12|0;if(x>=0&&x<12&&y>=0&&y<12){fit.px[y*12+x]=brush;drawPx()}};
 v.addEventListener('pointerdown',e=>{e.preventDefault();on=true;try{v.setPointerCapture(e.pointerId)}catch{}dot(e)});v.addEventListener('pointermove',e=>on&&dot(e));for(const k of['pointerup','pointercancel'])v.addEventListener(k,()=>{if(on){on=false;saveFit();renderShop()}})}
const msg=t=>{$('#shopmsg').textContent=t};
function buy(id,pr,n){if(!pr||owned.includes(id))return true;if(coins<pr){SND.play('bad');msg(`Te faltan ${pr-coins} monedas para: ${n}. Gánalas compitiendo.`);say(`Faltan ${pr-coins} monedas`,'#ff9bb0',1.4);return false}coins-=pr;owned.push(id);SND.play('win');say('¡Comprado!','#ffd23f',1.2,1);msg('Has comprado: '+n+'.');return true}
document.addEventListener('input',e=>{const k=e.target.dataset?.in;if(e.target.id=='num'){fit.num=e.target.value.slice(0,2);saveFit();preview(myChar())}else if(k&&e.type=='input'&&G0.state=='shop'){fit[k]=e.target.value}else if(k&&dr)dr[k]=e.target.value});
document.addEventListener('change',e=>{if(!e.target.dataset?.in)return;if(G0.state=='shop'){saveFit();renderShop()}else{dr.name=$('#cname').value;renderMake()}});
/* Devuelve true si el botón era de estas pantallas */
function studio(b){const d=b.dataset,S=G0.state=='shop',go=(f,sel)=>{const p=$(S?'#shop':'#make'),y=p.scrollTop;f();p.scrollTop=y;sel&&$(sel)?.focus({preventScroll:true})};
 if(b.id=='mk')openMake();else if(b.id=='edit')openMake(myChar().own);else if(b.id=='goshop'){msg('Ganas monedas en cada prueba: más cuanto mejor quedes.');show('shop');$('#shop').scrollTop=0}
 else if(b.id=='cok')saveChar();else if(b.id=='cno'||b.id=='sok')show('menu');
 else if(b.id=='cdel'){if(!d.ok){d.ok=1;b.textContent='¿Seguro? Pulsa otra vez'}else{const i=mine.findIndex(o=>o.id==dr.id);if(i>=0){mine.splice(i,1);CHARS.splice(6+i,1);store.set('mine',mine)}cfg.ch='hana';save();show('menu')}}
 else if(d.st){dr.st[d.st]+=+d.by;go(renderMake,`[data-st="${d.st}"][data-by="${d.by}"]`)}
 else if(d.set){if(S){fit[d.set]=d.v;saveFit();go(renderShop,`[data-set="${d.set}"][data-v="${d.v}"]`)}else{dr[d.set]=d.set=='style'?+d.v:d.v;go(renderMake,`[data-set="${d.set}"][data-v="${d.v}"]`)}}
 else if(d.cu!=null){const[k,v]=d.cu.split(':');fit.cut={...fit.cut,[k]:v};saveFit();go(renderShop,`[data-cu="${d.cu}"]`)}
 else if(d.hd!=null){fit.hat=d.hd||null;saveFit();go(renderShop,`[data-hd="${d.hd}"]`)}
 else if(d.look){prevFit=copyKit();$('#pundo').hidden=false;const L=LOOKS[d.look][1];Object.assign(fit,{...L,cut:{...L.cut},num:''});saveFit();go(renderShop,`[data-look="${d.look}"]`)}
 else if(d.tab){tab=d.tab;renderShop()}else if(d.kit){fit.kit=+d.kit;saveFit();go(renderShop,`[data-kit="${d.kit}"]`)}
 else if(d.pat){const p=PATS.find(p=>p[0]==d.pat);if(!p[2]||buy(p[0],p[2],p[1])){fit.pat=p[0];saveFit();go(renderShop,`[data-pat="${d.pat}"]`)}}
 else if(d.br!=null){brush=d.br||null;go(renderShop)}else if(b.id=='clr'){fit.px.fill(null);saveFit();go(renderShop)}
 else if(d.it){const[sl,id,n,pr]=ITEMS.find(i=>i[1]==d.it);if(buy(id,pr,n)){fit[sl]=fit[sl]==id?null:id;saveFit();go(renderShop,`[data-it="${id}"]`)}}
 else return false;return true}
