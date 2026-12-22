import * as T from 'three';
const W=1280,H=720,out=document.getElementById('o'),g2=out.getContext('2d');
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H);
const S=new T.Scene(),C=new T.PerspectiveCamera(40,W/H,.1,500);
S.add(new T.HemisphereLight(0xffffff,0x8a7f99,1.6));const sun=new T.DirectionalLight(0xfff1d6,1.7);sun.position.set(5,10,7);S.add(sun);
const grad=new T.DataTexture(new Uint8Array([110,190,255]),3,1,T.RedFormat);grad.needsUpdate=true;
const mats={};const M=c=>mats[c]||(mats[c]=new T.MeshToonMaterial({color:c,gradientMap:grad}));
const ink=new T.MeshBasicMaterial({color:0x231f2b,side:T.BackSide});
function mesh(geo,c,p,x=0,y=0,z=0,line=true){const m=new T.Mesh(geo,M(c));m.position.set(x,y,z);p.add(m);
 if(line){geo.computeBoundingSphere();const o=new T.Mesh(geo,ink);o.scale.setScalar(1+Math.min(.09,.025/geo.boundingSphere.radius));m.add(o)}return m}
const box=(w,h,d,c,p,x,y,z,l)=>mesh(new T.BoxGeometry(w,h,d),c,p,x,y,z,l);
const ball=(r,c,p,x,y,z,l)=>mesh(new T.SphereGeometry(r,20,14),c,p,x,y,z,l);
const cyl=(a,b,h,c,p,x,y,z,l)=>mesh(new T.CylinderGeometry(a,b,h,20),c,p,x,y,z,l);
const grp=(p,x=0,y=0,z=0)=>{const g=new T.Group();g.position.set(x,y,z);p.add(g);return g};
function person({skin=0xf6c9a8,top=0x8d93a1,leg=0x3f6fb5,hair=0x2b211c,pony=false,lids=true,alien=false,crown=false}){
 const g=new T.Group(),body=grp(g,0,.75,0);const o={g,body,legs:[],arms:[]};
 for(const s of[-1,1]){const l=grp(body,s*.17,0,0);box(.24,.7,.26,leg,l,0,-.35,0);box(.27,.15,.4,0x3a3440,l,0,-.68,.06);o.legs.push(l)}
 mesh(new T.CapsuleGeometry(.34,.35,6,16),top,body,0,.38,0);
 for(const s of[-1,1]){const a=grp(body,s*.42,.62,0);box(.17,.55,.19,top,a,0,-.25,0);ball(.11,skin,a,0,-.58,0);o.arms.push(a)}
 const h=grp(body,0,1.36,0);o.head=h;const hb=ball(.55,skin,h);if(alien)hb.scale.set(1,1.15,.95);
 for(const s of[-1,1]){const e=ball(alien?.19:.15,alien?0x111118:0xffffff,h,s*.2,.03,.47);e.scale.z=.45;
  if(!alien){ball(.055,0x2a1c14,h,s*.2,.0,.545,false);
   if(lids){const lid=box(.32,.12,.08,skin,h,s*.2,.13,.53,false);box(.33,.025,.085,0x4a2f25,h,s*.2,.07,.535,false)}
   box(.24,.05,.05,hair,h,s*.2,.26,.52,false)}}
 box(.18,.035,.04,0x7a3b36,h,0,-.25,.51,false);
 if(!alien){ball(.07,skin,h,0,-.09,.56,false);
  const c=mesh(new T.SphereGeometry(.585,20,12,0,Math.PI*2,0,Math.PI*.36),hair,h,0,.02,-.03);c.rotation.x=-.3;
  for(let i=0;i<6;i++){const sp=mesh(new T.ConeGeometry(.14,.3,8),hair,h,(i-2.5)*.13,.52-Math.abs(i-2.5)*.035,.12);sp.rotation.z=-(i-2.5)*.2;sp.rotation.x=.4}
  if(pony){ball(.55,hair,h,0,.04,-.12,false).scale.set(1.02,1,.9);const t=mesh(new T.CapsuleGeometry(.15,.55,4,10),hair,h,0,-.1,-.68);t.rotation.x=.5}}
 else for(const s of[-1,1]){cyl(.02,.02,.35,skin,h,s*.2,.75,0,false);ball(.08,0xff5fa2,h,s*.2,.95,0)}
 if(crown){cyl(.3,.25,.24,0xffd23f,h,0,.74,0)}
 return o}
const cast={dave:person({}),kate:person({top:0x5c7a45,leg:0x33363f,hair:0xd9a441,pony:true,lids:false}),
 parker:person({top:0x9a5ea8,leg:0x55485e,hair:0xcfccd6,pony:true}),king:person({skin:0x86d86a,top:0x7b2d8e,leg:0x4a1d58,alien:true,crown:true})};
const book=grp(cast.dave.arms[0],0,-.62,.12);box(.34,.44,.1,0xc0392b,book);box(.3,.4,.11,0xfff8e7,book,.04,0,0,false);
const army=[];for(let i=0;i<60;i++){const a=person({skin:0x86d86a,top:0x5b6b8c,leg:0x3b4563,alien:true});army.push(a);S.add(a.g)}
for(const k in cast)S.add(cast[k].g);
function saucer(p,x,y,z,s=1){const g=grp(p,x,y,z);g.scale.setScalar(s);ball(1.6,0xaab4c8,g).scale.y=.28;ball(.7,0x7fe3ff,g,0,.35,0);
 for(let i=0;i<8;i++)ball(.12,0xffe14d,g,Math.cos(i*.785)*1.35,-.18,Math.sin(i*.785)*1.35,false);return g}
const beam=new T.Mesh(new T.CylinderGeometry(.35,1.3,9,24,1,true),new T.MeshBasicMaterial({color:0x9dfcff,transparent:true,opacity:.35,side:T.DoubleSide,depthWrite:false}));S.add(beam);
const sets={};const mk=n=>{const g=new T.Group();S.add(g);sets[n]=g;return g};
const ufos=[];
{const s=mk('street');box(200,.2,200,0x9ccb6b,s,0,-.2,0,false);box(80,.1,7,0x66646f,s,0,-.05,-5,false);box(80,.12,5,0xd9d5cc,s,0,-.05,1,false);
 for(let i=-12;i<=12;i++)box(1.2,.02,.15,0xfff3b0,s,i*3,.02,-5,false);
 const cols=[0xf2a65a,0x8ecae6,0xf4b6c2,0xfbe29b,0xb8d8a8];
 for(let i=-7;i<=7;i++){const h=3+((i*7+70)%5);const b=grp(s,i*4.6,0,-12);box(3.8,h,3,cols[(i+70)%5],b,0,h/2,0);const r=mesh(new T.ConeGeometry(3,1.6,4),0xa8473c,b,0,h+.8,0);r.rotation.y=Math.PI/4;
  for(const x of[-.9,.9])for(let y=1;y<h-.5;y+=1.4)box(.8,.8,.1,0x4d6a8f,b,x,y,1.52,false)}
 for(let i=-4;i<=4;i++){const t=grp(s,i*7+2,0,-1.9);cyl(.15,.2,1.2,0x8a5a3b,t,0,.6,0);ball(.8,0x4f9d4a,t,0,1.8,0)}
 for(let i=0;i<14;i++)ufos.push(saucer(s,((i*37)%50)-25,7+(i*13)%8,-14-(i*11)%18,.8+(i%3)*.4))}
const bus=new T.Group();S.add(bus);box(5,2,2,0xe0453a,bus,0,1.4,0);for(let i=-2;i<=2;i++)box(.7,.7,.1,0xbfe8ff,bus,i*.9,1.8,1.02,false);for(const x of[-1.7,1.7])cyl(.45,.45,2.2,0x222228,bus,x,.45,0).rotation.x=Math.PI/2;
const truck=new T.Group();S.add(truck);box(3.2,1.1,1.9,0x5c7a45,truck,0,1,0);box(1.5,1,1.85,0x6f9152,truck,.6,2,0);for(let i=0;i<9;i++)cyl(.18,.18,.45,0xc9ccd3,truck,-1.3+(i%3)*.4,1.75,-.5+Math.floor(i/3)*.45);for(const x of[-1.1,1.1])cyl(.5,.5,2.1,0x222228,truck,x,.5,0).rotation.x=Math.PI/2;
const mail=new T.Group();S.add(mail);box(.7,.8,.6,0x2f5fd0,mail,0,.8,0);box(.12,.5,.12,0x333,mail,0,.25,0);
function room(n,wall,floor){const s=mk(n);box(16,.2,12,floor,s,0,-.1,0,false);box(16,7,.2,wall,s,0,3.5,-4,false);return s}
{const s=room('bed',0xb9d4ee,0xb98a5e);box(2.4,.6,3.4,0x8a5a3b,s,-1.8,.3,-1.6);box(2.3,.3,3.2,0x6c8cd5,s,-1.8,.72,-1.5);box(1.4,.25,.7,0xffffff,s,-1.8,.95,-2.8);
 box(2.6,2,.1,0xffe0a8,s,2.2,3,-3.85);saucer(s,2.6,3.3,-3.7,.35);box(.9,.9,.9,0x8a5a3b,s,.4,.45,-3);box(.6,.35,.3,0xd33,s,.4,1.1,-3)}
{const s=room('donut',0xffc7d9,0xf3e3c3);box(7,1.2,1.2,0xfff1f5,s,0,.6,-1.8);for(let i=0;i<14;i++){const d=mesh(new T.TorusGeometry(.22,.11,10,20),[0xff7aa8,0x8b5a2b,0xffe27a][i%3],s,-3+i*.46,1.33,-1.6);d.rotation.x=-Math.PI/2}
 const big=mesh(new T.TorusGeometry(1,.42,14,30),0xff7aa8,s,0,4,-3.6)}
{const s=room('ship',0x3a3560,0x6a6f8f);for(let i=-3;i<=3;i++){ball(.45,0x7fe3ff,s,i*2,3.8,-3.9);box(.15,6,.15,0x9a93d0,s,i*2+1,3,-3.8)}
 cyl(1.3,1.6,.5,0x9a93d0,s,2.4,.25,-2);const b=cyl(.55,.55,.3,0xff3b3b,s,-3.2,1.8,-3.8);b.rotation.x=Math.PI/2;sets.btn=b}
{const s=room('lib',0xe8d3a8,0x9a6b45);for(let x=-6;x<=6;x+=3)for(let y=0;y<4;y++){box(2.4,.1,.6,0x6b4329,s,x,y*1.1+.5,-3.6);for(let i=0;i<8;i++)box(.2,.75,.4,[0xc0392b,0x2e86ab,0x3c9d5d,0xe6a817][(i+y+x+6)%4],s,x-.95+i*.27,y*1.1+.95,-3.6,false)}
 box(2.6,1.1,1,0x7a4c2e,s,1.6,.55,-1)}
function put(n,x,z,ry=0,y=0){const c=cast[n];c.g.visible=true;c.g.position.set(x,y,z);c.g.rotation.set(0,ry,0);return c}
function pose(c,mode,t){const{legs,arms,body,head}=c;legs.forEach(l=>l.rotation.set(0,0,0));arms.forEach((a,i)=>a.rotation.set(0,0,(i?1:-1)*.08));body.rotation.set(0,0,0);head.rotation.set(0,0,0);body.position.y=.75+Math.sin(t*2.5)*.015;
 if(mode=='walk'||mode=='run'){const f=mode=='run'?14:7,a=mode=='run'?.9:.5;legs.forEach((l,i)=>l.rotation.x=Math.sin(t*f+i*Math.PI)*a);arms.forEach((m,i)=>m.rotation.x=-Math.sin(t*f+i*Math.PI)*a);body.position.y+=Math.abs(Math.sin(t*f))*.08}
 if(mode=='panic')arms.forEach((a,i)=>{a.rotation.z=(i?1:-1)*(2.6+Math.sin(t*16+i)*.3)});
 if(mode=='bend'){body.rotation.x=1.1;arms.forEach(a=>a.rotation.x=-1.1)}
 if(mode=='hold'){arms[0].rotation.x=-1.6;head.rotation.z=Math.sin(t*2)*.04}
 if(mode=='float'){body.rotation.z=Math.sin(t*1.5)*.2;legs.forEach((l,i)=>l.rotation.x=Math.sin(t*3+i*2)*.3)}
 if(mode=='talk'){head.rotation.x=Math.sin(t*9)*.08;arms[1].rotation.x=-.8+Math.sin(t*6)*.3}return c}
const lerp=(a,b,u)=>a+(b-a)*u;
function cam(a,b,u){const e=u*u*(3-2*u);const p=a.map((v,i)=>lerp(v,(b||a)[i],e));C.position.set(p[0],p[1],p[2]);C.lookAt(p[3],p[4],p[5])}
function troop(n,t,mode,x0,z0,cols=10){for(let i=0;i<n;i++){const a=army[i];a.g.visible=true;a.g.position.set(x0+(i%cols)*1.2,0,z0-Math.floor(i/cols)*1.2);a.g.rotation.set(0,0,0);pose(a,mode,t+i*.37)}}
const shots={
 bed(u,t){pose(put('dave',-.2,-.6,0),'idle',t);cam([5,4,7,-.5,1.3,-1.5],[2,2.6,5,0,1.6,-1],u)},
 bedclose(u,t){pose(put('dave',0,0,0),'hold',t);cam([0,2.3,4,0,1.8,0],[0,2.2,2.8,0,1.9,0],u)},
 street(u,t){pose(put('dave',lerp(-4,0,u),1,1.57),'walk',t);cam([-6,3,10,0,3,-6],[2,6,13,0,5,-8],u)},
 miss(u,t){pose(put('dave',0,1),u>.3?'bend':'idle',t);mail.visible=true;mail.position.set(1.7,u>.55?(u-.55)*16:0,.6);beam.visible=u>.15;beam.position.set(u>.45?1.7:0,4.5,.8);saucer_.position.set(beam.position.x,9,.8);saucer_.visible=true;cam([3,2.5,8,.5,2,0],[1,3,9,.5,2.5,0],u)},
 kate(u,t){truck.visible=true;truck.position.set(lerp(-12,-1.8,Math.min(1,u*2)),0,.2);pose(put('kate',1.4,1.5),'hold',t);cam([4,2,7,0,1.6,0],[1.8,2.2,4.5,1,1.8,1],u)},
 grab(u,t){pose(put('dave',-.8,1,.6),'hold',t);pose(put('kate',.9,1,-.6),u<.5?'panic':'talk',t);cam([0,2,6,0,1.6,0],[-.5,2.1,4.5,-.2,1.7,0],u)},
 bus(u,t){bus.visible=true;bus.position.set(1,u*u*9,-3);bus.rotation.z=u*.5;beam.visible=true;beam.position.set(1,4.5,-3);saucer_.visible=true;saucer_.position.set(1,11,-3);pose(put('dave',lerp(-3,0,u),1.5,u<.6?3.14:1.57),'walk',t);cam([-2,3,11,0,3,-2],null,u)},
 donut(u,t){pose(put('dave',lerp(-5,0,u),0,u<.9?1.57:0),u<.9?'walk':'hold',t);cam([4,3,8,0,1.8,-1],[0,2.6,6,0,1.8,-1],u)},
 donutclose(u,t){pose(put('dave',-.8,0,.5),'talk',t);pose(put('kate',.9,0,-.5),u<.5?'panic':'idle',t);cam([0,2.2,5,0,1.8,0],[-.7,2.1,3.2,-.5,1.9,0],u)},
 army(u,t){troop(60,t,'walk',-5.4,-2+u*2);pose(put('dave',0,4,3.14),'idle',t);cam([0,7,12,0,0,-3],[2,3,9,0,1.5,-2],u)},
 shush(u,t){troop(30,t,'idle',-5.4,-4);pose(put('dave',0,1),'hold',t);cam([0,2,5,0,1.7,0],[0,2.1,2.8,0,1.9,0],u)},
 freeze(u,t){troop(60,0,'idle',-5.4,-1);pose(put('dave',-7,1,1.2),'hold',t);cam([-10,3,7,0,1,-3],[9,4,7,0,1,-3],u)},
 panic(u,t){troop(30,0,'idle',-5.4,-4);const k=put('kate',0,1);pose(k,'idle',t);if(u>.4){k.body.rotation.x=.6}cam([0,2.1,3.6,0,1.9,1],null,u)},
 run(u,t){troop(30,t,'panic',-9+u*4,0,6);pose(put('dave',lerp(1,4,u),1,1.57),'walk',t);pose(put('kate',lerp(2.5,7,u),1.5,1.57),'run',t);cam([3,4,11,0,1,0],[6,3,10,3,1,0],u)},
 lift(u,t){beam.visible=true;beam.scale.set(3,1.4,3);beam.position.set(0,6,0);saucer_.visible=true;saucer_.scale.setScalar(3);saucer_.position.set(0,13,0);pose(put('dave',0,1,0,u*5),'hold',t);pose(put('kate',-1.8,0,.4,u*4),'panic',t);troop(8,t,'float',-3,-1,8);for(let i=0;i<8;i++)army[i].g.position.y=u*4+Math.sin(i)*1;cam([0,2,13,0,3,0],[2,5,12,0,5,0],u)},
 ship(u,t){pose(put('king',2.4,-2,-.6,.5),'talk',t);pose(put('dave',-1,.5,1.1),'idle',t);troop(8,t,'idle',-7,-2,4);cam([0,3.5,9,0,1.6,-1],[1,2.6,6,1,2,-1],u)},
 shipclose(u,t){pose(put('dave',0,0),'hold',t);pose(put('king',2,-1,-.6),'talk',t);cam([.5,2.2,5,.3,1.8,0],[0,2.1,2.8,0,1.9,0],u)},
 button(u,t){pose(put('dave',-3.2,-3,.3),'idle',t).body.rotation.z=u>.5?.25:0;sets.btn.position.z=u>.5?-3.95:-3.8;cam([-1,2.5,4,-3,1.8,-3.5],[-3,2.2,2,-3.2,1.8,-3.5],u)},
 crash(u,t){saucer_.visible=true;saucer_.scale.setScalar(2.5);saucer_.position.set(lerp(-8,2,u),lerp(12,2,u),-4);saucer_.rotation.set(Math.sin(t*9)*.4,t*8,.3);bus.visible=true;bus.position.set(lerp(-4,7,u),lerp(9,0,u),-2);bus.rotation.z=t*3;cam([0,4,16,0,5,-4],null,u)},
 library(u,t){saucer_.visible=true;saucer_.scale.setScalar(2.2);saucer_.position.set(0,lerp(9,1,Math.min(1,u*1.6)),-3);pose(put('dave',lerp(0,4,Math.max(0,u-.6)*2.5),1,1.57),u>.6?'walk':'idle',t);cam([7,4,11,0,2,-2],[3,2.5,8,1,1.5,0],u)},
 desk(u,t){pose(put('parker',1.6,-1.9,-.5),'talk',t);pose(put('dave',-.3,0,2),'hold',t);pose(put('king',-2.4,.3,1.6),u>.6?'talk':'idle',t);cam([1,3,7,0,1.6,-1],[2,2.6,5,.8,1.7,-1],u)},
 kingshush(u,t){pose(put('parker',1.6,-1.9,0),'hold',t);cam([1.6,2.3,2.5,1.6,2,-1.9],[1.6,2.2,.8,1.6,2.1,-1.9],u)},
 end(u,t){truck.visible=true;truck.position.set(-3,0,.2);pose(put('kate',0,1,.3),'idle',t);pose(put('dave',lerp(1.5,4,u),1.5,1.57),'walk',t);cam([1,2.5,8,1,1.8,0],[3,3,10,1,2.5,-2],u)},
 endclose(u,t){pose(put('dave',0,1),'hold',t);cam([0,2,4.5,0,1.8,1],[0,2.05,u>.5?2.4:4,0,1.95,1],u)}};
const saucer_=saucer(S,0,9,0,1);
const setOf={bed:'bed',bedclose:'bed',donut:'donut',donutclose:'donut',ship:'ship',shipclose:'ship',button:'ship',desk:'lib',kingshush:'lib'};
let D;
window.init=async()=>{D=await(await fetch('/timings.json')).json();await document.fonts.load('64px Anton');return D.frames};
window.frame=f=>{const t=f/D.fps;let s=D.shots[0];for(const x of D.shots)if(x.start<=t+1e-6)s=x;const u=Math.min(1,(t-s.start)/s.dur);
 for(const c of Object.values(cast))c.g.visible=false;for(const a of army)a.g.visible=false;
 bus.visible=truck.visible=mail.visible=beam.visible=saucer_.visible=false;bus.rotation.set(0,0,0);beam.scale.set(1,1,1);saucer_.scale.setScalar(1);saucer_.rotation.set(0,0,0);
 const name=setOf[s.id]||'street';for(const k in sets)if(k!='btn')sets[k].visible=k==name;
 ufos.forEach((o,i)=>{o.position.x+=0;o.rotation.y=t+i});
 S.background=new T.Color(name=='ship'?0x1d1a33:0xf3c9b0);
 shots[s.id](u,t);R.render(S,C);g2.drawImage(R.domElement,0,0);
 let w=null;for(const x of s.words)if(x[0]<=t)w=x;
 g2.textAlign='center';g2.lineJoin='round';g2.strokeStyle='#16121c';
 if(w){g2.font='68px Anton';g2.lineWidth=12;g2.strokeText(w[1],640,650);g2.fillStyle=w[2]?'#ff5964':'#fff';g2.fillText(w[1],640,650)}
 if(t<6){g2.fillStyle='#fff';g2.fillRect(24,24,430,54);g2.lineWidth=5;g2.strokeRect(24,24,430,54);g2.fillStyle='#16121c';g2.font='30px Anton';g2.fillText('THE CALMEST MAN IN OHIO',239,63)}
 return out.toDataURL('image/jpeg',.92)};
