'use strict';
/* Reglas de las diez pruebas. La simulación no sabe si se dibuja en 2D o en 3D. */
const EVENTS=[
 {id:'sprint',w:'v',name:'100 metros lisos',unit:'s',rec:-1,how:['Alterna izquierda y derecha lo más rápido que puedas.','No repitas el mismo lado: pierdes ritmo.','Con la barra llena, lanza el súper sprint.'],btn:{L:'Izq.',R:'Der.',U:'¡Súper!'}},
 {id:'hurdle',w:'v',name:'110 metros vallas',unit:'s',rec:-1,how:['Corres solo: tú decides cuándo saltar.','Salta justo antes de cada valla. En el punto exacto ganas velocidad.','Con la barra llena, lanza el súper sprint.'],btn:{A:'Saltar',U:'¡Súper!'}},
 {id:'long',w:'v',name:'Salto de longitud',unit:'m',rec:1,how:['Alterna izquierda y derecha para tomar carrera.','Mantén Saltar cerca de la tabla y suelta cerca de los 45°.','Si pisas la línea roja, el salto es nulo. Tienes 3 intentos.'],btn:{L:'Izq.',A:'Saltar',R:'Der.'}},
 {id:'swim',w:'v',name:'50 metros libres',unit:'s',rec:-1,how:['La bola va de lado a lado: es tu brazada.','Pulsa ese lado cuando la bola entre en la zona amarilla.','Cada acierto seguido acelera el ritmo.'],btn:{L:'Izq.',R:'Der.',U:'¡Súper!'}},
 {id:'arch',w:'v',name:'Tiro con arco',unit:'pts',rec:1,how:['Apunta con el ratón, el dedo o las flechas.','Mantén pulsado para tensar y suelta para disparar.','Compensa el viento. Si esperas demasiado, te tiembla el pulso.'],btn:{A:'Tensar y soltar'}},
 {id:'skate',w:'i',name:'Patinaje de velocidad',unit:'s',rec:-1,how:['La bola va de lado a lado: es tu zancada sobre el hielo.','Pulsa ese lado cuando la bola entre en la zona amarilla.','Cada acierto seguido acelera el ritmo.'],btn:{L:'Izq.',R:'Der.',U:'¡Súper!'}},
 {id:'skij',w:'i',name:'Salto de esquí',unit:'pts',rec:1,how:['Pulsa Saltar justo al final de la rampa.','En el aire, usa izquierda y derecha para centrar el equilibrio.','Pulsa Saltar otra vez al tocar nieve para un aterrizaje perfecto. Tienes 2 saltos.'],btn:{L:'Izq.',A:'Saltar',R:'Der.'}},
 {id:'slalom',w:'i',name:'Eslalon',unit:'s',rec:-1,how:['Mantén izquierda o derecha para girar.','Pasa entre las dos banderas de cada puerta.','Cada puerta fallada te frena y suma 1 segundo.'],btn:{L:'Izq.',R:'Der.',U:'¡Súper!'}},
 {id:'board',w:'i',name:'Snowboard cross',unit:'s',rec:-1,how:['La tabla baja sola: tú decides cuándo saltar.','Salta justo antes de cada barrera de nieve.','Con la barra llena, lanza el súper turbo.'],btn:{A:'Saltar',U:'¡Súper!'}},
 {id:'biath',w:'i',name:'Tiro de biatlón',unit:'pts',rec:1,how:['Apunta con el ratón, el dedo o las flechas.','El pulso mueve la mira: dispara cuando se calme.','Tienes 5 balas para 5 dianas. Cuanto más al centro, más puntos.'],btn:{A:'Disparar'}}
];
const fmt=(e,v)=>v==null?'Nulo':e.unit=='s'?v.toFixed(2)+' s':e.unit=='m'?v.toFixed(2)+' m':e.unit=='nota'?v.toFixed(1)+' pts':e.unit=='gol'?v+(v==1?' gol':' goles'):Math.round(v)+' pts';
const HOPS=[]; // textos emergentes
const say=(txt,col='#ffd23f',d=.9,big=0)=>{HOPS.length>3&&HOPS.shift();HOPS.push({txt,col,d,t:0,big})};
const SKM=2.6,skiY=x=>x<=0?14*Math.pow(clamp(-x/46),1.7):-1-18*(1-Math.cos(PI*Math.min(1,x/62)))/2;
const skiA=x=>Math.atan2(skiY(x+.1)-skiY(x-.1),.2);

function newEvent(id,ros,diff){const pk=a=>{const i=Math.min(1,Math.floor(diff));return lerp(a[i],a[i+1],diff-i)};
 const E=EVENTS.find(e=>e.id==id),snow=E.w=='i',lane=i=>-2.25+i*1.5;
 const s={id,E,snow,kind:'track',t:0,ph:'count',cd:0,go:2.3+rnd(0,.6),cam:0,camY:0,sup:0,boost:0,tag:true,held:{},cut:null,solo:false,ez:cfg.diff==0?1:0};const ez=s.ez; // ez: ayudas del modo fácil
 const mk=(r,i)=>({...r,x:0,y:0,z:lane(i),v:0,psi:0,ph:i,pose:POSE.idle(0),ex:'normal',warm:snow,sway:0,boost:0});
 // el jugador va en la calle más cercana
 const order=[...ros.filter(r=>!r.me),ros.find(r=>r.me)];
 const T=(a,b,c)=>{return(ez?(E.unit=='s'?1.2:.82):1)*rnd(pk([a[0],b[0],c[0]]),pk([a[1],b[1],c[1]]))};
 const all=()=>{s.ath=order.map(mk);s.me=s.ath.find(a=>a.me)};
 const solo=()=>{s.solo=true;s.ath=[mk(ros.find(r=>r.me),0)];s.me=s.ath[0];s.me.z=0;s.tag=false};
 const spd=1+(ros.find(r=>r.me).ch.st[0]-3)*.012,jmp=(ros.find(r=>r.me).ch.st[1]-3),aimS=(ros.find(r=>r.me).ch.st[2]-3);
 const count=dt=>{if(s.ph!='count')return false;const p=s.cd;s.cd+=dt;if(p<=.05&&s.cd>.05){say('En sus marcas','#fff',1,1);SND.play('ready')}if(p<1.3&&s.cd>=1.3){say('¿Listos?','#fff',.8,1);SND.play('ready')}if(s.cd>=s.go){s.ph='go';say('¡YA!','#ffd23f',.8,2);SND.play('go')}return s.ph=='count'};
 const superGo=d=>{if(s.sup<1||s.ph!='go'||s.me.fin!=null)return;s.sup=0;s.boost=d;s.cut={t:0};SND.play('super')};
 const aiV=(a,i)=>a.vm*(1-Math.exp(-s.t/.7))*(1+.05*Math.sin(s.t*1.6+i*2.1));
 const races=(dt)=>{for(const a of s.ath){if(a.x>=s.D&&a.fin==null){a.fin=s.t-(a.x-s.D)/Math.max(a.v,1);a.pl=s.ath.filter(b=>b.fin!=null).length;if(a.me){say(a.pl==1?'¡Primer lugar!':a.pl+'.º lugar',a.pl==1?'#ffd23f':'#fff',1.8,1);SND.play(a.pl==1?'win':'cheer');s.end=2.6;if(a.pl==1)burst(a.x,1,a.z,40,PARTY,4)}}}
  if(s.me.fin==null&&s.ath.every(a=>a.me||a.fin!=null)&&s.t>s.lim){s.me.fin=s.t+(s.D-s.me.x)/Math.max(s.me.v,s.D/40);s.end=.8;say('¡Tiempo!','#fff',1,1)}
  if(s.end!=null&&(s.end-=dt)<=0&&!s.done){s.done=true;s.res=s.ath.map((a,i)=>({r:ros.find(r=>r.ch==a.ch),val:a.fin??s.t+(s.D-a.x)/Math.max(a.vm||a.v,1)}))}};
 const after=(a,dt)=>{a.v*=Math.exp(-1.6*dt);a.ex=a.pl==1||a.pl<4&&a.me?'happy':a.pl==4?'sad':'happy';return a.v<1.2};
 const soloEnd=(val,ai)=>{s.done=true;s.res=ros.map(r=>({r,val:r.me?val:ai()}))};

 if(id=='sprint'){all();s.D=100;s.lim=22;s.ath.forEach(a=>{a.vm=100/(T([13.4,15.4],[11.7,13.2],[10.7,11.8])-.7);a.pose=POSE.set()});
  s.input=(k,d)=>{if(!d)return;if(k=='A'||k=='U')return superGo(1.7);if(s.ph=='count'){if(s.cd>1.3&&!s.stun){s.stun=.6;say('¡Salida falsa!','#ff5d8f');SND.play('bad')}return}const a=s.me;if(a.fin!=null||s.stun>0)return;
   if(k!=s.last||ez){s.last=k;a.v+=(ez?1.7:1.22)*(1-a.v/13)*spd;s.sup=Math.min(1,s.sup+(ez?.045:.026));SND.play('tap');burst(a.x-.1,.05,a.z,1,'#ffb59f',1)}else{a.v*=.93;SND.play('bad')}};
  s.step=dt=>{if(count(dt)){s.ath.forEach(a=>{a.pose=s.cd<1.3?mix(POSE.idle(s.cd),POSE.set(),clamp(s.cd*2-1)):POSE.set();a.ex='run'});return}s.t+=dt;if(s.stun>0)s.stun-=dt;s.boost-=dt;
   s.ath.forEach((a,i)=>{const f=a.fin!=null;if(a.me){if(!f){a.v*=Math.exp(-.22*dt);if(s.boost>0)a.v=Math.max(a.v,12.4)}}else if(!f)a.v=aiV(a,i);a.boost=a.me?Math.max(0,s.boost):0;a.ex=a.boost?'super':'run';const st=f&&after(a,dt);a.x+=a.v*dt;a.ph+=a.v*dt*1.75;a.sway=clamp(a.v*.09);a.pose=st?(a.ex=='sad'?POSE.sad(s.t):POSE.cheer(s.t+i)):POSE.run(a.ph,clamp(a.v/5,.15,1))});races(dt);s.cam=s.me.x+1}}

 if(id=='hurdle'||id=='board'){const B=id=='board';all();s.D=B?170:110;s.lim=B?28:26;const gap=B?13:9,n=B?11:10;s.hurd=[];s.vt=B?11.5:8.6;
  s.ath.forEach(a=>{a.vm=s.D/(T(...(B?[[17.6,19.6],[16,17.4],[14.9,15.9]]:[[15.4,17.4],[13.7,15.2],[12.7,13.7]]))-.8);a.gear=B?'board':null;a.jt=-1;a.slow=0;a.hs=[];if(B)a.psi=.55;for(let i=0;i<n;i++){const h={x:14+i*gap+(B?(i%3)*1.3:0),z:a.z,log:B,fall:0,bad:!a.me&&Math.random()<pk([.2,.1,.04])};a.hs.push(h);s.hurd.push(h)}});const dur=.6+jmp*.015,ht=.82+jmp*.04;
  const ride=a=>pose({hl:.75,hr:-.55,kl:.95,kr:.75,lean:.35+.05*Math.sin(s.t*7+a.ph),sl:1,sr:-1,bl:1,br:1,el:.2,er:.2});
  s.input=(k,d)=>{if(!d)return;if(k=='U')return superGo(1.7);const a=s.me;if(s.ph=='go'&&a.fin==null&&a.jt<0){a.jt=0;SND.play('jump');burst(a.x,.05,a.z,4,B?'#fff':'#ffb59f',1.3)}};
  s.step=dt=>{const c=count(dt);if(!c)s.t+=dt;s.boost-=dt;s.ath.forEach((a,i)=>{const f=a.fin!=null;let st=false;if(c){a.pose=B?ride(a):s.cd<1.3?mix(POSE.idle(s.cd),POSE.set(),clamp(s.cd*2-1)):POSE.set();a.ex='run';return}
    a.slow-=dt;if(f)st=after(a,dt);else if(a.me){const v=s.vt*spd+(s.boost>0?3.6:0);a.v+=(v-a.v)*(a.v<v?1.35:.55)*dt}else a.v=aiV(a,i)*(a.slow>0?.62:1);
    a.boost=a.me?Math.max(0,s.boost):0;const x0=a.x;a.x+=a.v*dt;a.ph+=a.v*dt*1.75;a.sway=clamp(a.v*.09);
    if(!a.me&&a.jt<0){const h=a.hs.find(h=>h.x>a.x);if(h&&h.x-a.x<a.v*(h.bad?.09:.3))a.jt=0}
    if(a.jt>=0){a.jt+=dt/dur;a.y=4*ht*a.jt*(1-a.jt);if(a.jt>=1){a.jt=-1;a.y=0;if(B)burst(a.x,.05,a.z,6,'#fff',1.5)}}else a.y=0;
    for(const h of a.hs)if(h.x>x0&&h.x<=a.x){if(a.y<(a.me&&ez?.12:.34)){h.hit=1;a.slow=.5;if(a.me){a.v*=ez?.78:.42;say('¡Uy!','#ff5d8f');SND.play('bad')}burst(h.x,.4,h.z,10,B?'#fff':['#fff','#ffd23f'],2.5)}else if(a.me){if(a.y>ht*.86){a.v+=.95;s.sup=Math.min(1,s.sup+.25);say('¡Perfecto!');SND.play('good');burst(a.x,.8,a.z,8,'#ffd23f',2)}else s.sup=Math.min(1,s.sup+.1)}}
    if(B&&a.jt<0&&Math.random()<dt*20)burst(a.x-.4,.05,a.z,1,'#fff',1.2);
    a.ex=a.boost?'super':a.slow>0?'sad':f?a.ex:'run';a.gr=0;
    a.pose=st?(B&&0?0:a.ex=='sad'?POSE.sad(s.t):POSE.cheer(s.t+i)):a.jt>=0?(B?pose({hl:.9,hr:-.5,kl:1.5,kr:1.5,lean:.3,sl:2.2,sr:-1.2,bl:.9,br:.9,abs:.33}):POSE.hurdle(a.jt)):B?ride(a):POSE.run(a.ph,clamp(a.v/5,.15,1));if(st)a.gear=null});
    s.hurd.forEach(h=>{if(h.hit)h.fall=Math.min(1,h.fall+dt*4)});if(!c)races(dt);s.cam=s.me.x+1.4}}

 if(id=='swim'||id=='skate'){const K=id=='skate';all();s.kind=K?'track':'pool';s.ice=K;s.D=K?220:50;const V=K?4.75:1;s.lim=40;s.q=0;s.combo=0;
  s.ath.forEach(a=>{a.vm=s.D/(T(...(K?[[23.5,26.5],[20.6,22.8],[18.8,20.2]]:[[25.5,28.5],[22.4,25],[20.4,22]]))-.7);if(K)a.gear='skate';else{a.wet=true;a.dry=true;a.base=.35;a.x=-.6}});
  s.input=(k,d)=>{if(!d||s.ph!='go')return;if(k=='A'||k=='U')return superGo(2);const a=s.me;if(a.fin!=null||a.dry)return;const c=Math.sin(s.q),side=c<0?'L':'R',m=Math.abs(c);
   if(k==side&&m>(ez?.42:.68)&&s.used!=side){s.used=side;const p=m>.92;a.v+=(p?1.32:1.02)*V*spd*(1-a.v/(4*V));s.combo++;s.sup=Math.min(1,s.sup+(p?.09:.06));if(p&&s.combo%4==0)say('¡Combo x'+s.combo+'!');SND.play(p?'good':'tap');s.glow=.2;burst(a.x-.3,.1,a.z,K?4:7,K?'#fff':['#fff','#9fe6ff'],K?1.4:2.2)}else{a.v*=ez?.96:.82;s.combo=ez?s.combo>>1:0;SND.play('bad');s.err=.25}};
  s.step=dt=>{const c=count(dt);s.boost-=dt;s.glow-=dt;s.err-=dt;if(!c)s.t+=dt;
   if(!c&&s.me.fin==null){const o=Math.cos(s.q);s.q+=dt*PI/Math.max(.44,.66-s.combo*.018);if(o*Math.cos(s.q)<0){const sd=Math.sin(s.q)<0?'L':'R';s.chk=sd}if(s.chk&&Math.abs(Math.sin(s.q))<.6){if(s.used!=s.chk&&s.t>1.2)s.combo=0;s.used=null;s.chk=null}}
   s.ath.forEach((a,i)=>{const f=a.fin!=null;let st=false;if(c){a.pose=K?pose({hl:.9,kl:1.2,hr:-.4,kr:.9,lean:.7,sl:.8,sr:-.8}):s.cd<1.3?POSE.idle(s.cd):POSE.block();a.ex='run';return}
    if(!K&&a.dry){const u=clamp(s.t/.55);a.pose=POSE.dive(u);a.x=-.6+u*2.6;a.y=1.1*u*(1-u)*2;a.base=.35*(1-u);if(u>=1){a.dry=false;a.y=0;a.base=0;a.v=2.2;SND.play('splash');burst(a.x,.1,a.z,16,['#fff','#9fe6ff'],2.6)}return}
    if(f)st=after(a,dt*(K?.7:2));else if(a.me){a.v*=Math.exp(-.55*dt);if(s.boost>0)a.v=Math.max(a.v,3.35*V)}else a.v=aiV(a,i);
    a.boost=a.me?Math.max(0,s.boost):0;a.x+=a.v*dt;a.sway=K?clamp(a.v*.07):0;
    a.ph+=a.me&&!f?0:dt*(K?5.2:5.6);const ph=a.me&&!f?s.q*(K?1:1):a.ph;a.ex=f?a.ex:a.boost?'super':'run';
    if(K){const q=Math.sin(ph);a.psi=q*.35*(st?0:1);a.pose=st?POSE.cheer(s.t+i):pose({hl:.75+q*.55,kl:1.15-Math.max(0,-q)*.7,hr:.75-q*.55,kr:1.15-Math.max(0,q)*.7,lean:.95,hd:-.35,sl:-q*1.3+.5,sr:q*1.3+.5,el:.5,er:.5,bl:.35,br:.35});if(st)a.gear=null}
    else{if(f&&a.x>s.D-.3){a.x=s.D-.3;a.v=0;a.pose=pose({abs:-.02,bl:2.5,br:2.5,el:0,er:0,y:.05*Math.sin(s.t*8+i)});a.ex=a.pl==4?'sad':'happy'}else{a.pose=POSE.swim(ph);if(Math.random()<dt*9)burst(a.x-.6,.02,a.z,1,'#fff',1.4)}}});
   if(!c)races(dt);s.cam=s.me.x+1}}

 if(id=='long'){solo();s.kind='jump';s.zoom2=.155;s.tries=[];s.marks=[];s.best=0;s.ph='go';const a=s.me;
  const reset=()=>{a.x=-32;a.y=0;a.v=0;a.gr=0;s.st='run';s.ang=0;s.last=null;a.ex='run';say('Intento '+(s.tries.length+1)+' de 3','#fff',1.2,1)};reset();
  const foul=()=>{s.st='wait';s.w=1.7;s.tries.push(null);say('¡Nulo!','#ff5d8f',1.3,1);SND.play('bad');a.ex='sad'};
  const jump=()=>{if(a.x>(ez?.6:.1))return foul();if(ez){a.x=Math.min(a.x,0);s.ang=lerp(s.ang,43,.5)}s.st='fly';const v=Math.max(a.v,2)*(1+jmp*.008),r=s.ang*PI/180;s.vx=v*Math.cos(r);s.vy=v*Math.sin(r);s.ft=0;s.fT=2*s.vy/10.8;SND.play('jump');burst(a.x,.05,0,8,'#ffb59f',2)};
  s.input=(k,d)=>{if(k=='U')k='A';if(k=='A'){if(d&&s.st=='run'&&a.x>-16&&a.v>1.5){s.st='charge';s.ang=12;s.ad=1}else if(!d&&s.st=='charge')jump();return}if(!d||s.st!='run'&&s.st!='charge')return;if(k!=s.last||ez){s.last=k;a.v+=(ez?1.6:1.22)*(1-a.v/13)*spd;SND.play('tap')}else{a.v*=.93;SND.play('bad')}};
  s.step=dt=>{s.t+=dt;if(s.st=='run'||s.st=='charge'){a.v*=Math.exp(-(s.st=='run'?.22:.05)*dt);a.x+=a.v*dt;a.ph+=a.v*dt*1.75;a.pose=a.v<.4?POSE.idle(s.t):POSE.run(a.ph,clamp(a.v/5,.15,1));if(s.st=='charge'){s.ang+=s.ad*85*dt;if(s.ang>75)s.ad=-1;if(s.ang<10)s.ad=1}if(ez&&a.x>-.05){s.ang=s.st=='charge'?s.ang:38;jump()}else if(a.x>.35)foul()}
   else if(s.st=='fly'){s.ft+=dt;a.x+=s.vx*dt;a.y+=s.vy*dt;s.vy-=10.8*dt;a.pose=POSE.fly(clamp(s.ft/s.fT));a.ex='super';if(a.y<=0){a.y=0;const d=Math.max(0,a.x);s.tries.push(d);s.marks.push(a.x);const nb=d>s.best;s.best=Math.max(s.best,d);say(d.toFixed(2)+' m',nb?'#ffd23f':'#fff',1.6,2);SND.play(nb?'good':'cheer');burst(a.x,.1,0,26,['#ffdf94','#e9b95f'],3);s.st='wait';s.w=1.9;a.ex='happy';s.land=1}}
   else{s.w-=dt;if(a.ex=='sad'){a.v*=Math.exp(-4*dt);a.x+=a.v*dt;a.pose=POSE.sad(s.t)}else a.pose=s.w>1.2?POSE.sit():POSE.cheer(s.t);if(s.w<=0&&!s.done){if(s.tries.length<3)reset();else soloEnd(s.best||null,()=>T([5,6.4],[6.2,7.5],[7.2,8.3]))}}
   a.sway=clamp(a.v*.09);s.cam=a.x+1.6}}

 if(id=='arch'||id=='biath'){const B=id=='biath';solo();s.kind='arch';const a=s.me;a.x=-.95;a.psi=-PI/2+(B?.95:.75);if(B){a.gear='rifle';s.plates=[-2,-1,0,1,2].map(u=>({u,hit:0}))}a.bowd=0;s.ph='go';s.draw=0;s.aim={u:0,v:0};s.off={u:0,v:0};s.stuck=[];s.n=5;s.pts=0;s.flash=0;s.cool=.6;s.shots=[];
  const ai=ros.map(()=>Array.from({length:5},()=>B?(Math.random()<pk([.62,.78,.92])*(ez?.78:1)?[6,8,10][Math.random()*3|0]:0):Math.round(T([5,8.6],[6.4,9.6],[8,10.2]))).map(v=>Math.min(10,v)));s.ai=ai;
  const wind=()=>s.wind=B?0:Math.round(rnd(-1,1)*(ez?2:pk([4,7,10])))||2;wind();say('5 disparos','#fff',1.2,1);
  const score=(u,v)=>{let p=0;if(ez&&!B){u*=.75;v*=.75}if(B){const h=s.plates.find(q=>!q.hit&&Math.hypot(u-q.u,v)<(ez?.5:.34));if(h){h.hit=1;const d=Math.hypot(u-h.u,v);p=d<.13?10:d<.24?8:6;s.stuck.push({u,v,hit:1})}else s.stuck.push({u,v})}else{const d=Math.hypot(u,v);p=d>1.02?0:clamp(10-Math.floor(d*10),1,10);s.stuck.push({u,v,far:d>1.02})}s.pts+=p;s.shots.push(p);say(p==10?'¡10! ¡Perfecto!':p?'+'+p:'¡Fallo!',p>=9?'#ffd23f':p?'#fff':'#ff5d8f',1.1,1);SND.play(p==10?'good':p?'hit':'bad');a.ex=p>=8?'happy':p?'normal':'sad';s.cool=1.1;wind();if(s.shots.length>=s.n){s.ph='end';s.end=1.8;if(s.pts>=40)SND.play('win')}};
  s.input=(k,d)=>{if(k=='U')k='A';if(k!='A'){s.held[k]=d;return}if(s.ph!='go'||s.shot||s.cool>0){if(!d)s.draw=0,s.dr=false;return}if(B){if(d){SND.play('shot');s.flash=.12;score(s.aim.u+s.off.u,s.aim.v+s.off.v)}return}if(d)s.dr=true;else if(s.dr){s.dr=false;if(s.draw>.45){s.shot={t:0,u:s.aim.u+s.off.u+s.wind*.035,v:s.aim.v+s.off.v-(1-Math.min(1,s.draw))*.7};SND.play('shot')}s.draw=0;s.hold=0}};
  s.step=dt=>{s.t+=dt;s.cool-=dt;s.flash-=dt;const A=s.aim,L=B?2.7:1.5;for(const[k,x,y]of[['L',-1,0],['R',1,0],['Up',0,1],['Dn',0,-1]])if(s.held[k]){A.u+=x*dt*1.1;A.v+=y*dt*1.1}A.u=clamp(A.u,-L,L);A.v=clamp(A.v,-1.3,1.3);
   if(s.dr&&!s.shot){s.draw=Math.min(1,s.draw+dt*1.5);s.hold=(s.hold||0)+dt}else s.hold=0;
   const k=(1-aimS*.09)*pk([.7,1,1.25])*(ez?.6:1),am=B?(.06+.34*Math.pow(Math.abs(Math.sin(s.t*1.9)),1.6))*k:(lerp(.32,.09,s.draw)+Math.max(0,s.hold-2.2)*.14)*k;s.off={u:am*(Math.sin(s.t*2.3)+.5*Math.sin(s.t*5.1)),v:am*(Math.cos(s.t*1.9)+.5*Math.sin(s.t*4.3+1))};
   if(s.shot){s.shot.t+=dt/.5;if(s.shot.t>=1){const q=s.shot;s.shot=null;score(q.u,q.v)}}
   if(s.cool<=0&&s.ph=='go')a.ex='run';a.bowd=s.draw;a.pose=s.ph=='end'?(s.pts>=25?POSE.cheer(s.t):POSE.sad(s.t)):B?pose({sl:1.5,el:.05,bl:.1,sr:1.35,er:.9,br:.5,hl:.2,hr:-.2,lean:s.flash>0?-.08:.03}):POSE.bow(s.shot?1:.25+s.draw*.75);if(s.ph=='end'){a.bowd=0;a.psi=lerp(a.psi,PI/2,dt*4);if((s.end-=dt)<=0&&!s.done){s.done=true;s.res=ros.map((r,i)=>({r,val:r.me?s.pts:ai[i].reduce((x,y)=>x+y,0)}))}}}}

 if(id=='skij'){solo();s.kind='skij';s.zoom2=.115;s.zoomw=.13;s.gy=.62;const a=s.me;a.gear='ski';s.jumps=[];s.ph='go';s.best=0;
  const reset=()=>{a.x=-44;a.y=0;a.v=3;a.tilt=skiA(-44);a.vee=0;a.gr=0;s.st='in';s.bal=0;s.q=0;s.tm=0;a.ex='run';s.drift=Math.random()<.5?-1:1;say('Salto '+(s.jumps.length+1)+' de 2','#fff',1.3,1)};reset();
  s.input=(k,d)=>{if(k=='U')k='A';if(k!='A'){s.held[k]=d;return}if(!d)return;if(s.st=='in'&&a.x>-9&&!s.q){s.q=clamp(1.08-Math.abs(a.x+.8)/(ez?11:5),.05,1);s.wait0=1;SND.play('jump');say(s.q>.85?'¡Despegue perfecto!':s.q>.5?'¡Bien!':'Muy pronto',s.q>.85?'#ffd23f':'#fff')}else if(s.st=='fly'&&!s.tm){const h=a.y-skiY(a.x);s.tm=h<(ez?3:1.7)?1:-1;if(s.tm<0)say('¡Demasiado pronto!','#ff5d8f')}};
  s.step=dt=>{s.t+=dt;if(s.st=='in'){a.v+=(-Math.sin(skiA(a.x))*11-.1*a.v*.6)*dt+.8*dt;a.x+=a.v*dt;a.y=skiY(a.x);a.tilt=skiA(a.x);a.pose=s.q?pose({hl:.3,kl:.3,hr:.3,kr:.3,lean:.5,sl:-.5,sr:-.5}):pose({hl:1.35,kl:1.8,hr:1.35,kr:1.8,lean:1.05,hd:-.4,sl:-.7,sr:-.7,el:0,er:0,bl:.1,br:.1});if(a.x>=0){s.st='fly';a.y=skiY(0);s.vx=14.6;s.vy=.6+2.4*s.q+jmp*.12;s.ft=0;a.ex='super';SND.play('cheer')}}
   else if(s.st=='fly'){s.ft+=dt;const h=(s.held.R?1:0)-(s.held.L?1:0);s.bal=clamp(s.bal+((s.bal*1.1+s.drift*(.55+.25*diff)+Math.sin(s.t*2.7)*.7)*(ez?.4:1)+h*2.5)*dt,-1,1);if(Math.random()<dt*.7)s.drift*=-1;const lift=1-Math.abs(s.bal);s.vy-=(9.9-5.5*lift*clamp(s.ft*2))*dt;s.vx-=(.25+Math.abs(s.bal)*1.6)*dt;a.x+=s.vx*dt;a.y+=s.vy*dt;a.tilt=lerp(a.tilt,s.bal*.5,dt*6);a.vee=lerp(a.vee,.22,dt*3);a.gr=.18;a.pose=pose({hl:.25,hr:.25,lean:.75+s.bal*.2,hd:-.45,sl:-.35,sr:-.35,el:0,er:0,bl:.3,br:.3,abs:.39});
    s.sty=(s.sty||0)+lift*dt;if(a.y<=skiY(a.x)){a.y=skiY(a.x);const m=a.x*SKM,st=s.sty/s.ft,pt=Math.max(0,m*.8+st*18+(s.tm>0?12:0)+s.q*5);s.sty=0;s.jumps.push({m,pt});s.best=Math.max(s.best,pt);say(m.toFixed(1)+' m','#ffd23f',2,2);if(s.tm>0){say('¡Aterrizaje perfecto!');SND.play('good')}else SND.play('hit');burst(a.x,a.y+.1,0,24,'#fff',3);s.st='out';s.w=2.4;a.v=s.vx;a.vee=0;a.gr=0;a.ex=pt>70?'happy':'normal'}}
   else{a.v*=Math.exp(-.8*dt);a.x+=a.v*dt;a.y=skiY(a.x);a.tilt=skiA(a.x);s.w-=dt;a.pose=s.w>1.6&&s.tm>0?pose({hl:.6,kl:.9,hr:-.4,kr:.9,bl:1.4,br:1.4}):POSE.cheer(0);if(s.w<=0&&!s.done){if(s.jumps.length<2)reset();else soloEnd(s.best,()=>T([56,78],[76,98],[95,113]))}}
   s.cam=a.x+2;s.camY=lerp(s.camY,a.y-(s.st=='fly'?Math.min(2.6,(a.y-skiY(a.x))*.5):0),s.st=='in'&&a.x<-43?1:Math.min(1,dt*9));a.sway=clamp(a.v*.05)}}

 if(id=='slalom'){solo();s.ph='count';s.kind='slalom';s.D=320;const a=s.me;a.gear='ski';a.vz=0;s.gates=[];s.pen=0;let sd=1;for(let x=26;x<300;x+=15+rnd(-1,2.5)){s.gates.push({x,z:sd*rnd(.9,2.9),c:sd>0?'#ff3d5e':'#2f7bff',st:0});sd=-sd}
  s.input=(k,d)=>{if(k=='L'||k=='R')s.held[k]=d;else if(d)superGo(1.8)};
  s.step=dt=>{if(count(dt)){a.psi=0;a.pose=POSE.idle(s.t);return}s.t+=dt;s.boost-=dt;const f=a.fin!=null,h=f?0:(s.held.R?1:0)-(s.held.L?1:0);a.vz+=(h*7.2-a.vz)*Math.min(1,dt*(h?5:3.2));const vt=(16.6-Math.abs(a.vz)*.3)*spd+(s.boost>0?5:0);a.v+=((f?0:vt)-a.v)*dt*(f?1:.95);if(ez&&!f&&!h){const g=s.gates.find(g=>g.x>a.x);if(g){const d=g.z-a.z;if(Math.abs(d)>.25)a.vz+=Math.sign(d)*7*dt}}const x0=a.x;a.x+=a.v*dt;a.z=clamp(a.z+a.vz*dt,-6,6);a.boost=Math.max(0,s.boost);
   for(const g of s.gates)if(g.x>x0&&g.x<=a.x){const d=Math.abs(a.z-g.z);if(d<(ez?1.7:1.3)){g.st=1;s.sup=Math.min(1,s.sup+.14);if(d<.45){a.v+=.9;say('¡Perfecto!');SND.play('good')}else SND.play('tap')}else{g.st=-1;s.pen++;a.v*=ez?.85:.66;say('+1 s','#ff5d8f');SND.play('bad')}}
   if(Math.random()<dt*(8+Math.abs(a.vz)*7))burst(a.x-.3,.05,a.z-Math.sign(a.vz)*.2,1,'#fff',1.6,{vx:a.v*.6});
   a.psi=a.vz*.075;a.ex=a.boost?'super':f?'happy':'run';a.sway=clamp(a.v*.05);a.pose=f&&a.v<3?POSE.cheer(s.t):pose({hl:.95,kl:1.35,hr:.95,kr:1.35,lean:.75,hd:-.35,sl:-.2,sr:-.2,el:1,er:1,bl:.55,br:.55});
   if(!f&&a.x>=s.D){a.fin=s.t+s.pen;say('¡Meta!','#ffd23f',1.6,2);SND.play('win');burst(a.x+2,1.5,a.z,40,PARTY,4);s.end=2.2}if(f&&(s.end-=dt)<=0&&!s.done)soloEnd(a.fin,()=>T([24,28],[21.4,23.8],[19.6,21.2]));s.cam=a.x}}
 if(id=='soccer'||id=='hockey')newMatch(s,ros,pk);if(id=='curl')newCurl(s,ros,pk);if(id=='gym'||id=='figure'||id=='ballet')newShow(s,ros,{solo,soloEnd,T,jmp},pk);if(E.w=='x'&&id!='ballet')newExtra(s,ros,{solo,soloEnd,T},pk);
 return s;
}
/* Escenas sin prueba: menú y podio */
function sceneMenu(ros,snow){const s={kind:'track',snow,cam:0,camY:0,t:0,torch:-2.1,ath:ros.slice(0,3).map((r,i)=>({...r,x:[0,1.35,-1.05][i],y:0,z:[.6,-.9,-1.2][i],psi:PI/2-[.15,.35,-.35][i],ex:i?'normal':'happy',warm:snow,sway:0})),step(dt){s.t+=dt;s.ath.forEach((a,i)=>a.pose=i==0?POSE.wave(s.t):i==1?POSE.idle(s.t):POSE.cheer(s.t*.7))},input(){}};s.step(0);return s}
/* Ceremonia: suben bronce, plata y oro, reciben su medalla y se izan las banderas */
function scenePodium(rank,snow){const X=[0,-1.45,1.45,2.85],h=[.95,.62,.4,0],at=[5.2,3.1,1],MED=['Oro','Plata','Bronce'],ORD=['1.er lugar','2.º lugar','3.er lugar'];
 const s={kind:'podium',snow,cam:.2,camY:0,t:0,rise:0,torch:-3.3,steps:[{x:0,z:0,h:.95,c:'#ffd23f',n:1},{x:-1.45,z:0,h:.62,c:'#cfd6e6',n:2},{x:1.45,z:0,h:.4,c:'#f0a263',n:3}],poles:[{x:0,h:4.1,r:rank[0]},{x:-1.45,h:3.5,r:rank[1]},{x:1.45,h:3.2,r:rank[2]}],
 ath:rank.slice(0,4).map((r,i)=>({...r,x:X[i],y:0,base:0,z:i==3?1:1.5,psi:PI/2+(i==3?.4:0),ex:'normal',warm:snow,sway:0,medal:i,got:false})),
 step(dt){const p=s.t;s.t+=dt;const t=s.t;s.ath.forEach((a,i)=>{if(i==3){a.pose=t>1.6?POSE.clap(t):POSE.idle(t);return}const u=clamp((t-at[i])/.7),q=at[i]+1.05;a.z=lerp(1.5,0,u);a.base=h[i]*u;a.y=Math.sin(u*PI)*.55;
   if(p<at[i]&&t>=at[i]){say(`${MED[i]}: ${a.ch.name}, ${a.nat.name}`,['#ffd23f','#e3e9f7','#ffb27a'][i],1.95,1);SND.play('jump')}
   if(p<q&&t>=q){a.got=true;a.ex='happy';SND.play('good');SND.play('cheer');burst(a.x,h[i]+.55,.3,i?14:34,['#fff',s.steps[i].c],i?2:3.4)}
   a.pose=u>0&&u<1?pose({bl:1.2,br:1.2,kl:.7,kr:.7,hl:.3,hr:.3,abs:.36}):!a.got?POSE.idle(t+i):i==0?POSE.cheer(t):i==1?POSE.wave(t):POSE.clap(t+i)});
  if(p<7&&t>=7){SND.play('anthem');say(rank[0].me?'¡Eres medalla de oro!':'¡Honor a los campeones!','#fff',2.4,1)}s.rise=clamp((t-7)/3.4);if(t>6.2&&Math.random()<dt*16)confetti();if(t>11)s.over=true},input(){}};s.step(0);return s}
function sceneRound(ros,snow,win){const s={kind:'track',snow,cam:0,camY:0,t:0,ath:ros.slice(0,3).map((r,i)=>({...r,x:[0,1.35,-1.35][i],y:0,z:[.6,-.7,-.7][i],psi:PI/2,ex:win||i?'happy':'sad',warm:snow,sway:0})),step(dt){s.t+=dt;s.ath.forEach((a,i)=>a.pose=i?POSE.clap(s.t+i):win?POSE.cheer(s.t):POSE.sad(s.t))},input(){}};s.step(0);return s}
