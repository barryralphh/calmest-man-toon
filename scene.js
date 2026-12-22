import * as T from 'three';
import {RoundedBoxGeometry} from '/node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js';
const W=1920,H=1080,out=document.getElementById('o'),g2=out.getContext('2d');
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
const S=new T.Scene(),C=new T.PerspectiveCamera(36,W/H,.1,600);
S.add(new T.HemisphereLight(0xfdfaff,0xb9a58f,1.75));
const sun=new T.DirectionalLight(0xfff0d8,1.6);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0004;sun.shadow.normalBias=.03;sun.shadow.radius=4;
Object.assign(sun.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:1,far:80});S.add(sun,sun.target);
const grad=new T.DataTexture(new Uint8Array([150,165,225,255,255]),5,1,T.RedFormat);grad.minFilter=grad.magFilter=T.LinearFilter;grad.needsUpdate=true;
const mats={};const M=c=>mats[c]||(mats[c]=new T.MeshToonMaterial({color:c,gradientMap:grad}));
const ink=new T.MeshBasicMaterial({color:0x2a2233,side:T.BackSide});
ink.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position+normalize(normal)*0.017;')};
function mesh(geo,c,p,x=0,y=0,z=0,line=true){const m=new T.Mesh(geo,typeof c=='object'?c:M(c));m.position.set(x,y,z);p.add(m);m.castShadow=line;m.receiveShadow=true;
 if(line)m.add(new T.Mesh(geo,ink));return m}
const box=(w,h,d,c,p,x,y,z,l=true,r=.06)=>mesh(new RoundedBoxGeometry(w,h,d,2,Math.min(r,w/2.1,h/2.1,d/2.1)),c,p,x,y,z,l);
const flat=(w,h,d,c,p,x,y,z)=>mesh(new T.BoxGeometry(w,h,d),c,p,x,y,z,false);
const ball=(r,c,p,x,y,z,l)=>mesh(new T.SphereGeometry(r,32,22),c,p,x,y,z,l);
const cyl=(a,b,h,c,p,x,y,z,l)=>mesh(new T.CylinderGeometry(a,b,h,28),c,p,x,y,z,l);
const cap=(r,h,c,p,x,y,z,l)=>mesh(new T.CapsuleGeometry(r,h,8,20),c,p,x,y,z,l);
const grp=(p,x=0,y=0,z=0)=>{const g=new T.Group();g.position.set(x,y,z);p.add(g);return g};
const rnd=(i,k=1)=>{const v=Math.sin(i*127.1+k*311.7)*43758.5453;return v-Math.floor(v)};
// ---------- characters
function person({skin=0xffd0ae,top=0x9aa0ad,leg=0x44699f,hair=0x2e2320,pony=false,lids=true,alien=false,crown=false,hood=true}){
 const g=new T.Group(),body=grp(g,0,.82,0),o={g,body,legs:[],arms:[],fore:[],lids:[],pupils:[],base:lids?1:0};
 for(const s of[-1,1]){const l=grp(body,s*.17,.02,0);cap(.13,.45,leg,l,0,-.33,0);box(.3,.17,.46,0x3b3442,l,0,-.72,.08,true,.08);box(.31,.06,.47,0xf4f1ea,l,0,-.8,.08,false,.03);o.legs.push(l)}
 const torso=cap(.34,.32,top,body,0,.36,0);torso.scale.z=.85;
 if(hood&&!alien){const h=mesh(new T.TorusGeometry(.27,.11,14,28),top,body,0,.74,-.08);h.rotation.x=1.35;box(.42,.2,.06,top,body,0,.2,.29,true,.03);for(const s of[-1,1])cyl(.015,.015,.28,0xf4f1ea,body,s*.09,.55,.31,false)}
 for(const s of[-1,1]){const a=grp(body,s*.4,.62,0);cap(.105,.2,top,a,0,-.16,0);const f=grp(a,0,-.33,0);cap(.095,.18,top,f,0,-.12,0);ball(.115,skin,f,0,-.34,0);o.arms.push(a);o.fore.push(f)}
 const h=grp(body,0,1.38,0);o.head=h;const hb=ball(.58,skin,h);hb.scale.set(1,alien?1.14:.97,.94);
 for(const s of[-1,1]){const e=ball(alien?.2:.175,alien?0x15131f:0xffffff,h,s*.21,.02,.44);e.scale.set(1,alien?1.25:1.05,.6);if(alien)e.rotation.z=s*.5;
  if(alien){ball(.045,0xffffff,h,s*.17,.1,.57,false);continue}
  const pu=grp(h,s*.2,-.035,.532);ball(.068,0x35221a,pu,0,0,0,false).scale.z=.45;ball(.022,0xffffff,pu,.022,.025,.033,false);o.pupils.push(pu);
  const lid=grp(h,s*.21,.02,.44);const m=mesh(new T.SphereGeometry(.186,28,14,0,Math.PI*2,0,Math.PI/2),skin,lid,0,0,0,false);m.scale.set(1.01,1.07,.66);o.lids.push(lid);const rim=mesh(new T.TorusGeometry(.187,.017,8,28,Math.PI),0x5a3428,lid,0,0,0,false);rim.rotation.x=Math.PI/2;rim.scale.set(1.02,.68,1);
  const br=cap(.028,.2,hair,h,s*.22,.29,.5,false);br.rotation.z=Math.PI/2-s*.06;
  ball(.13,skin,h,s*.56,-.05,0).scale.z=.55;const bl=ball(.085,0xf59a8c,h,s*.34,-.18,.43,false);bl.scale.set(1,.6,.35)}
 const mouth=mesh(new T.TorusGeometry(.085,.018,8,20,Math.PI*.8),0x8a3f3a,h,0,-.22,.52,false);mouth.rotation.z=Math.PI*1.1;o.mouth=mouth;if(!pony&&!alien){mouth.visible=false;o.mouth=cap(.018,.13,0x8a3f3a,h,.02,-.25,.535,false);o.mouth.rotation.z=Math.PI/2+.07}
 o.open=ball(.085,0x6a2630,h,0,-.27,.5,false);o.open.scale.z=.4;o.open.visible=false;
 if(!alien){ball(.065,0xf8bd9b,h,0,-.1,.555,false);
  const c=mesh(new T.SphereGeometry(.615,32,16,0,Math.PI*2,0,Math.PI*.38),hair,h,0,.02,-.02);c.rotation.x=-.42;
  const back=mesh(new T.SphereGeometry(.6,32,16,Math.PI,Math.PI,Math.PI*.3,Math.PI*.36),hair,h,0,0,-.02,false);
  for(let i=0;i<16;i++){const row=i<7?0:1,k=row?i-7:i,n=row?9:7,a=(k/(n-1)-.5)*(row?2.3:1.8);
   const sp=mesh(new T.ConeGeometry(.13,.36,10),hair,h,Math.sin(a)*(row?.45:.34),(row?.47:.54)+rnd(i)*.04-Math.abs(a)*.09,row?-.14:.2);
   sp.rotation.set(row?-.5:.75,0,-a*.75+(rnd(i,2)-.5)*.5)}
  if(pony){const t=cap(.17,.6,hair,h,0,-.08,-.7);t.rotation.x=.55;ball(.09,0xd94f4f,h,0,.28,-.56);if(hair==0xe0ae4a){for(const s of[-1,1])cap(.12,.55,hair,h,s*.54,-.2,.02);const sp=cap(.19,.62,hair,h,.68,-.12,-.3);sp.rotation.z=.45;ball(.11,0xd94f4f,h,.55,.28,-.24)}}}
 else for(const s of[-1,1]){const a=cyl(.02,.025,.38,skin,h,s*.22,.77,0,false);a.rotation.z=-s*.25;ball(.085,0xff6fae,h,s*.27,.97,0)}
 if(crown){cyl(.3,.25,.22,0xffd23f,h,0,.73,0);for(let i=0;i<6;i++)mesh(new T.ConeGeometry(.07,.2,8),0xffd23f,h,Math.cos(i*1.047)*.24,.92,Math.sin(i*1.047)*.24)}
 return o}
const cast={dave:person({}),kate:person({top:0x6b8a50,leg:0x3d414d,hair:0xe0ae4a,pony:true,lids:false,hood:false}),
 parker:person({top:0xa463b0,leg:0x5a4c64,hair:0xd8d5df,pony:true,hood:false}),king:person({skin:0x8fdc70,top:0x8c3aa0,leg:0x50206a,alien:true,crown:true})};
const book=grp(cast.dave.fore[0],.02,-.36,.14);box(.34,.46,.11,0xd0412f,book,0,0,0);flat(.29,.41,.125,0xfff6e2,book,.035,0,0);box(.2,.08,.13,0xffd23f,book,-.02,.1,0,false);
const army=[];for(let i=0;i<48;i++){const a=person({skin:0x8fdc70,top:[0x5d6d94,0x74618f,0x4f7d86][i%3],leg:0x3b4563,alien:true});army.push(a);S.add(a.g)}
for(const k in cast)S.add(cast[k].g);
// far crowd (instanced)
const horde=new T.Group();S.add(horde);{const N=900,mk=(geo,col,y)=>{const m=new T.InstancedMesh(geo,M(col),N),d=new T.Object3D();for(let i=0;i<N;i++){d.position.set((i%36-17.5)*.62+rnd(i)*.2,y,-Math.floor(i/36)*.62+rnd(i,3)*.2);d.updateMatrix();m.setMatrixAt(i,d.matrix)}m.castShadow=true;horde.add(m)};
 mk(new T.CapsuleGeometry(.17,.34,4,10),0x66789f,.4);mk(new T.SphereGeometry(.24,14,10),0x8fdc70,1.02)}
// ---------- textures
function tex(w,h,draw,rx=1,ry=1){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;return t}
const tmat=t=>new T.MeshToonMaterial({map:t,gradientMap:grad});
const tiles=(base,line,n,rx,ry)=>tmat(tex(256,256,(g,w)=>{g.fillStyle=base;g.fillRect(0,0,w,w);g.strokeStyle=line;g.lineWidth=5;for(let i=0;i<=n;i++){g.beginPath();g.moveTo(i*w/n,0);g.lineTo(i*w/n,w);g.moveTo(0,i*w/n);g.lineTo(w,i*w/n);g.stroke()}},rx,ry));
const facade=(wall,glass,cols,rows)=>tmat(tex(512,512,(g,w)=>{g.fillStyle=wall;g.fillRect(0,0,w,w);const cw=w/cols,rh=w/rows;for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){g.fillStyle='#fffaf0';g.fillRect(x*cw+cw*.14,y*rh+rh*.16,cw*.72,rh*.66);g.fillStyle=rnd(x+y*9,5)>.82?'#ffe9a8':glass;g.fillRect(x*cw+cw*.2,y*rh+rh*.21,cw*.6,rh*.56);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(x*cw+cw*.22,y*rh+rh*.23,cw*.2,rh*.5)}}));
const sky=(a,b)=>tex(16,512,(g,w,h)=>{const l=g.createLinearGradient(0,0,0,h);l.addColorStop(0,a);l.addColorStop(.65,b);g.fillStyle=l;g.fillRect(0,0,w,h)});
const skyOut=sky('#8fc4ee','#ffe4c9'),skyIn=sky('#1b1836','#2b2750');
// ---------- sets
const sets={};const mk=n=>{const g=new T.Group();S.add(g);sets[n]=g;return g};
function car(p,c){const g=grp(p);box(2.6,.62,1.3,c,g,0,.62,0,true,.22);box(1.4,.55,1.2,c,g,-.15,1.15,0,true,.22);
 for(const z of[-.61,.61]){flat(.55,.34,.02,0x9fd3ee,g,-.48,1.17,z);flat(.5,.34,.02,0x9fd3ee,g,.15,1.17,z)}
 for(const x of[-.85,.85])for(const z of[-.62,.62]){cyl(.32,.32,.22,0x2b2933,g,x,.32,z).rotation.x=Math.PI/2;cyl(.13,.13,.24,0xd8d8e0,g,x,.32,z,false).rotation.x=Math.PI/2}
 ball(.1,0xfff3b0,g,1.3,.65,.4,false);ball(.1,0xfff3b0,g,1.3,.65,-.4,false);return g}
const movers=[],clutter=[];
function saucer(p,x,y,z,s=1){const g=grp(p,x,y,z);g.scale.setScalar(s);ball(1.6,0xb8c0d4,g).scale.y=.26;ball(1,0x8790a8,g,0,-.2,0).scale.y=.3;const d=ball(.72,0x8fe8ff,g,0,.3,0);
 mesh(new T.TorusGeometry(1.45,.09,10,48),0x6f7892,g).rotation.x=Math.PI/2;for(let i=0;i<10;i++)ball(.11,0xffe14d,g,Math.cos(i*.628)*1.45,-.08,Math.sin(i*.628)*1.45,false);return g}
const ufos=[];
{const s=mk('street');
 flat(300,.2,300,0xb9d89a,s,0,-.22,0);
 flat(160,.1,9,0x77747f,s,0,-.08,-6.6);
 flat(160,.12,1.8,0x8fe0ac,s,0,-.05,-1.2);flat(160,.14,.22,0xf1ede4,s,0,-.04,-2.2);
 flat(160,.16,6,tiles('#f4ecdc','#d6cbb8',2,80,3),s,0,-.08,2.7);
 flat(160,.14,6,tiles('#e9e2d4','#cfc5b4',2,80,3),s,0,-.09,-14);
 for(let i=-30;i<=30;i++)flat(1.3,.02,.12,0xfffbe8,s,i*2.6,-.02,-6.6);
 for(const z of[-6.3,-6.9])flat(160,.02,.06,0xf6cf55,s,0,-.02,z-2.2);
 const cols=['#f6b26b','#9fd0ea','#f7bfcb','#fbe2a0','#bfe0b0','#d3c3ea','#f2968c'];
 const fm=cols.map(c=>facade(c,'#6c93bd',4,6));
 let x=-52;for(let i=0;x<52;i++){const w=3.6+rnd(i)*2.4,h=4+rnd(i,2)*7,b=grp(s,x+w/2,0,-17-rnd(i,4));
  box(w,h,4,fm[i%7],b,0,h/2,0,true,.08);box(w+.35,.35,4.35,0xf3ece0,b,0,h+.1,0);box(w*.45,.6,1.4,0xb9b2c0,b,(rnd(i,6)-.5)*w*.4,h+.55,0);
  box(1,1.7,.12,0x8a5a48,b,0,.85,2.02);box(w*.8,.18,.7,[0xe5675a,0x4f9d8a,0xf0a63a][i%3],b,0,2,2.3);x+=w+.25}
 const far=['#c3d3ea','#d9d0e8','#cfe0ec'].map(c=>facade(c,'#a9c1dd',6,12));
 for(let i=0;i<40;i++){const h=10+rnd(i,7)*20;flat(4+rnd(i)*3,h,3,far[i%3],s,-90+i*4.7,h/2,-34-rnd(i,8)*14)}
 for(let i=-6;i<=6;i++){const t=grp(s,i*7.5+2.5,0,-12.3);cyl(.14,.2,1.5,0x9a6846,t,0,.75,0);for(const[a,b,c,r]of[[0,2.1,0,.85],[.5,1.8,.2,.55],[-.5,1.9,-.1,.6],[.1,2.7,0,.55]])ball(r,0x63b45a,t,a,b,c)}
 for(let i=-5;i<=5;i++){const l=grp(s,i*9-2,0,-.4);clutter.push(l);cyl(.07,.09,4,0x565164,l,0,2,0);box(1,.14,.24,0x565164,l,.4,4,0);box(.4,.1,.22,0xfff0b8,l,.75,3.9,0,false)}
 for(let i=0;i<8;i++){const hy=grp(s,i*11-40,0,.2);clutter.push(hy);cyl(.18,.22,.6,0xe5675a,hy,0,.3,0);ball(.18,0xe5675a,hy,0,.62,0)}
 const pal=[0xe5675a,0x5b8fd9,0xf3c14b,0x8e72c7,0x52ab8e,0xf1f0ee];
 for(let i=0;i<14;i++){const c=car(s,pal[i%6]);const lane=i%2;c.rotation.y=lane?Math.PI:0;movers.push({c,x:i*7.3-50,z:lane?-8.8:-4.5,v:lane?-3.4:2.6})}
 for(let i=0;i<22;i++)ufos.push({g:saucer(s,0,0,0,.7+rnd(i,9)*.6),x:rnd(i)*80-40,y:10+rnd(i,2)*9,z:-22-rnd(i,3)*25,i})}
const bus=new T.Group();S.add(bus);box(6,2.3,2.1,0xe5574a,bus,0,1.6,0,true,.3);box(5.9,.16,2.14,0xf6efe2,bus,0,1.05,0,false);for(let i=0;i<5;i++)for(const z of[-1.06,1.06])box(.85,.8,.06,0xaee0f5,bus,-2.2+i*1.08,2.05,z);
for(const x of[-2,2])for(const z of[-1,1]){cyl(.48,.48,.3,0x2b2933,bus,x,.5,z).rotation.x=Math.PI/2;cyl(.18,.18,.32,0xd8d8e0,bus,x,.5,z,false).rotation.x=Math.PI/2}
const truck=new T.Group();S.add(truck);box(3.6,.8,2,0x67854d,truck,-.2,.95,0,true,.15);box(1.5,1.3,1.95,0x7c9c5d,truck,1.1,1.95,0,true,.25);flat(.9,.6,1.99,0xaee0f5,truck,1.25,2.2,0);
for(let i=0;i<12;i++){const c=grp(truck,-1.65+(i%4)*.46,1.62,-.55+Math.floor(i/4)*.52);cyl(.19,.19,.5,0xd5d8df,c,0,0,0);cyl(.195,.195,.22,0xc9573f,c,0,0,0,false)}
for(const x of[-1.4,1.2])for(const z of[-1,1]){cyl(.55,.55,.4,0x2b2933,truck,x,.55,z).rotation.x=Math.PI/2;cyl(.22,.22,.42,0xd8d8e0,truck,x,.55,z,false).rotation.x=Math.PI/2}
const mail=new T.Group();S.add(mail);box(.75,.8,.65,0x3d6fd6,mail,0,.95,0,true,.25);box(.45,.07,.05,0x223355,mail,0,1.12,.33,false);cyl(.07,.07,.6,0x444050,mail,0,.3,0);
function room(n,wall,floor){const s=mk(n);flat(30,.2,20,floor,s,0,-.11,0);flat(30,10,.3,wall,s,0,5,-4.2);flat(30,.3,.1,0xf6efe2,s,0,.15,-4);return s}
const planks=tmat(tex(512,512,(g,w)=>{for(let i=0;i<8;i++){g.fillStyle=i%2?'#c99a6b':'#bd8d60';g.fillRect(0,i*64,w,64);g.fillStyle='#9d7049';g.fillRect(0,i*64,w,4);g.fillRect((i*197)%w,i*64,4,64)}},6,4));
{const s=room('bed',0xbcd6ee,planks);box(2.5,.55,3.6,0x8d5f42,s,-2.4,.3,-2.2);box(2.4,.35,3.4,0xf6f2ea,s,-2.4,.72,-2.2,true,.15);box(2.46,.3,2.3,0x6f8fd8,s,-2.4,.93,-1.65,true,.14);box(1.6,.32,.75,0xffffff,s,-2.4,1.05,-3.4,true,.16);box(2.6,1.5,.2,0x8d5f42,s,-2.4,.9,-4);
 box(3,2.3,.15,0xf6efe2,s,2.2,3.1,-4);flat(2.7,2,.06,0x9fd0f2,s,2.2,3.1,-3.91);flat(.1,2,.08,0xf6efe2,s,2.2,3.1,-3.88);for(const x of[.5,3.9])box(.55,2.8,.2,0xe5857a,s,x,3,-3.85,true,.2);saucer(s,3,3.5,-3.85,.3);saucer(s,1.5,2.7,-3.85,.18);
 box(1,.95,.9,0x8d5f42,s,-.3,.48,-3.6);box(.75,.38,.3,0xe5574a,s,-.3,1.14,-3.6,true,.12);cyl(.04,.04,.4,0x555,s,4.6,1.6,-3.5);mesh(new T.ConeGeometry(.45,.5,24),0xffe0a0,s,4.6,1.95,-3.5);cyl(.3,.35,1.4,0x8d5f42,s,4.6,.7,-3.5);
 box(1.2,1.5,.08,0xf0b64a,s,-.2,3.3,-4);ball(.35,0xfff1c4,s,-.2,3.4,-3.95,false).scale.z=.1;cyl(2,2,.04,0xe9a7a0,s,.4,.03,-.4,false)}
{const s=room('donut',0xffcbd9,tiles('#fbf1de','#e6d3b4',2,12,8));box(8,1.25,1.3,0xfff6f8,s,0,.62,-2,true,.15);box(8.2,.14,1.45,0xf58bb0,s,0,1.3,-2);
 const donut=(x,y,z,c,r=.23)=>{const g=grp(s,x,y,z);mesh(new T.TorusGeometry(r,r*.5,14,28),0xe8ac62,g).rotation.x=-Math.PI/2;const f=mesh(new T.TorusGeometry(r,r*.42,14,28),c,g,0,r*.14,0,false);f.rotation.x=-Math.PI/2;for(let i=0;i<14;i++){const a=i*.45,sp=flat(.07,.02,.022,[0xffffff,0x5bc0eb,0xffe14d][i%3],g,Math.cos(a)*r,r*.56,Math.sin(a)*r);sp.rotation.y=i*2}};
 for(let i=0;i<15;i++)donut(-3.5+i*.5,1.5,-1.75,[0xff7aa8,0x7a4a2c,0xfff0f0][i%3],.17);
 for(let y=0;y<2;y++){box(8,.1,.6,0xc98d5c,s,0,2.3+y,-3.8);for(let i=0;i<10;i++)donut(-3.6+i*.8,2.5+y,-3.75,[0xff7aa8,0x7a4a2c,0x9b7ede][(i+y)%3],.2)}
 const big=grp(s,0,5.1,-3.7);mesh(new T.TorusGeometry(.8,.36,20,48),0xff7aa8,big)}
{const s=room('ship',0x454072,tiles('#7b80a6','#5f6390',3,10,7));for(let i=-4;i<=4;i++){const w=ball(.55,0x8fe8ff,s,i*2.2,3.9,-4.05,false);w.scale.z=.2;mesh(new T.TorusGeometry(.62,.12,10,32),0xa9a2e0,s,i*2.2,3.9,-4);box(.2,8,.2,0x9d96d4,s,i*2.2+1.1,4,-4)}
 cyl(1.5,1.9,.55,0xa9a2e0,s,2.4,.27,-2);mesh(new T.TorusGeometry(1.55,.06,8,48),0x8fe8ff,s,2.4,.56,-2,false).rotation.x=Math.PI/2;
 for(let i=0;i<10;i++)ball(.11,[0xff6fae,0xffe14d,0x8fe8ff][i%3],s,-6+i*.4,1.5,-3.95,false);box(4.4,1,.5,0x6b66a0,s,-4.2,.9,-3.9);
 const b=cyl(.5,.5,.3,0xff4a4a,s,-3.2,1.85,-3.9);b.rotation.x=Math.PI/2;sets.btn=b}
{const s=room('lib',0xead6ac,planks);const bc=[0xc8483a,0x3a86b0,0x4a9d65,0xe2a92e,0x8565b5];
 for(let x=-8;x<=8;x+=3.2){box(3,5.4,.3,0x7a4f33,s,x,2.7,-4);for(let y=0;y<5;y++){box(3,.12,.7,0x94623f,s,x,y*1.05+.3,-3.65);let bx=x-1.35;for(let i=0;bx<x+1.3;i++){const w=.16+rnd(i+x*7,y)*.14,h=.6+rnd(i,x+y)*.3;box(w,h,.45,bc[Math.floor(rnd(i*3,x+y*5)*5)],s,bx+w/2,y*1.05+.38+h/2,-3.6,true,.03);bx+=w+.03}}}
 box(3,1.15,1.1,0x9a6846,s,1.7,.57,-.9,true,.1);box(3.2,.12,1.25,0xc98d5c,s,1.7,1.2,-.9);box(.6,.22,.45,0xf4ecdc,s,2.6,1.37,-.8);cyl(.1,.14,.35,0xd0412f,s,.9,1.44,-.8)}
const lib=new T.Group();S.add(lib);{const g=grp(lib,4.5,0,-10);box(12,5.6,2,0xf1e3c6,g,0,2.8,0);box(13,.5,2.6,0xc9573f,g,0,5.9,0);for(let i=0;i<6;i++)cyl(.3,.34,4.2,0xfffaf0,g,-4.5+i*1.8,2.3,1.4);box(12,.4,1.4,0xd9ccb0,g,0,.2,1.5);box(2,3,.2,0x7a4f33,g,0,1.5,1.05);
 const sign=new T.Mesh(new T.PlaneGeometry(7,1),new T.MeshBasicMaterial({map:tex(896,128,(c,w,h)=>{c.fillStyle='#2f4a7a';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='bold 80px sans-serif';c.textAlign='center';c.fillText('PUBLIC LIBRARY',w/2,92)})}));sign.position.set(0,5.05,1.03);g.add(sign)}
const saucer_=saucer(S,0,9,0,1);
const beam=new T.Group();S.add(beam);for(const[a,b,o]of[[.45,1.5,.16],[.25,.9,.18]]){const m=new T.Mesh(new T.CylinderGeometry(a,b,10,40,1,true),new T.MeshBasicMaterial({color:0xa8fbff,transparent:true,opacity:o,side:T.DoubleSide,depthWrite:false}));beam.add(m)}
const rings=[];for(let i=0;i<5;i++){const r=new T.Mesh(new T.TorusGeometry(1,.035,8,48),new T.MeshBasicMaterial({color:0xe8ffff,transparent:true,opacity:.55}));r.rotation.x=Math.PI/2;beam.add(r);rings.push(r)}
// ---------- animation
function put(n,x,z,ry=0,y=0){const c=cast[n];c.g.visible=true;c.g.position.set(x,y,z);c.g.rotation.set(0,ry,0);return c}
function pose(c,mode,t,k=0){const{legs,arms,fore,body,head}=c;legs.forEach(l=>l.rotation.set(0,0,0));arms.forEach((a,i)=>a.rotation.set(0,0,(i?1:-1)*.12));fore.forEach(f=>f.rotation.set(-.15,0,0));
 body.rotation.set(0,0,0);head.rotation.set(0,Math.sin(t*.9+k)*.05,0);body.position.y=.84+Math.sin(t*2.4+k)*.012;c.open.visible=false;c.mouth.visible=true;
 const blink=((t+k*.7)%3.4)<.13;c.lids.forEach(l=>l.rotation.x=blink?1.55:c.base?.42:-.5);
 if(mode=='walk'||mode=='run'){const run=mode=='run',p=t*(run?13:7.2)+k,a=run?.95:.55;legs.forEach((l,i)=>l.rotation.x=Math.sin(p+i*Math.PI)*a);arms.forEach((m,i)=>{m.rotation.x=-Math.sin(p+i*Math.PI)*a*.8});fore.forEach(f=>f.rotation.x=run?-1.3:-.35);body.position.y+=Math.abs(Math.cos(p))*(run?.13:.07);body.rotation.x=run?.22:.04;head.rotation.z=Math.sin(p)*.03}
 if(mode=='panic'){arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*(2.5+Math.sin(t*15+i*2+k)*.25));c.open.visible=true;c.mouth.visible=false;c.lids.forEach(l=>l.rotation.x=-.8)}
 if(mode=='bend'){body.rotation.x=1.05;arms.forEach(a=>a.rotation.x=-1.2)}
 if(mode=='hold'||mode=='shush'){arms[0].rotation.x=-.5;fore[0].rotation.x=-1.25;head.rotation.z=Math.sin(t*1.7)*.035}
 if(mode=='shush'){arms[1].rotation.set(-.9,0,-.45);fore[1].rotation.x=-1.9}
 if(mode=='float'){body.rotation.z=Math.sin(t*1.4+k)*.18;legs.forEach((l,i)=>l.rotation.x=Math.sin(t*2.6+i*2+k)*.3);arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*(1+Math.sin(t*3+k)*.3))}
 if(mode=='talk'){head.rotation.x=Math.sin(t*8)*.05;arms[1].rotation.x=-.5+Math.sin(t*4)*.2;fore[1].rotation.x=-1+Math.sin(t*6)*.3;const o=Math.sin(t*13)>0;c.open.visible=o;c.mouth.visible=!o}
 return c}
const clamp=v=>Math.max(0,Math.min(1,v)),ease=u=>u*u*(3-2*u),lerp=(a,b,u)=>a+(b-a)*u;
function troop(n,t,mode,x0,z0,cols=12){for(let i=0;i<n;i++){const a=army[i];a.g.visible=true;a.g.position.set(x0+(i%cols)*1.25+rnd(i)*.25,0,z0-Math.floor(i/cols)*1.35);a.g.rotation.set(0,(rnd(i,2)-.5)*.3,0);pose(a,mode,t,i*.83)}}
function ufo(x,y,z,s=1){saucer_.visible=true;saucer_.position.set(x,y,z);saucer_.scale.setScalar(s);return saucer_}
function ray(x,z,w=1){beam.visible=true;beam.position.set(x,5,z);beam.scale.set(w,1,w)}
// each: act(u,t) then cameras [from,to] ; a cam = [px,py,pz, tx,ty,tz]
const face=(x,y,z,d=2.9,dx=0)=>[[x+dx,y+.05,z+d,x,y,z],[x+dx*.6,y,z+d*.82,x,y,z]];
const shots={
 bed:{act(u,t){pose(put('dave',.2,-.8,.15),u>.55?'hold':'idle',t)},cams:[[[5.5,4.6,8,-.8,1.3,-2],[3.6,3.6,7,-.6,1.5,-2]],face(.2,2.15,-.8,3.6,-.8)]},
 bedclose:{act(u,t){pose(put('dave',0,0),'hold',t)},cams:[[[.9,2,5.2,0,1.6,0],[.6,2,4.5,0,1.6,0]],[[-1.3,1.9,3.3,-.3,1.55,0],[-1,1.9,2.8,-.3,1.55,0]]]},
 street:{act(u,t){pose(put('dave',-7+t%60*0+u*7,2,1.57),'walk',t)},cams:[[[-15,10,17,-3,2,-7],[-8,8,17,0,2,-7]],[[-1,2.6,10,-2,2.4,0],[2,2.6,10,1,2.4,0]]]},
 miss:{act(u,t){pose(put('dave',0,2,.25),u>.3&&u<.85?'bend':'idle',t);mail.visible=true;const up=clamp((u-.55)/.35);mail.position.set(2,up*up*8,1.6);mail.rotation.z=up*2.5;const x=u>.45?2:0;if(u>.14){ray(x,u>.45?1.6:2);ufo(x,10.5,u>.45?1.6:2,1.4)}},cams:[[[2,3,11,.5,2.6,0],[1.5,2.6,9.5,.5,2.4,0]],[[4.5,1.6,8,1.2,2.2,1],[4,1.3,7.4,1.5,3,1]]]},
 kate:{act(u,t){truck.visible=true;truck.position.set(lerp(-16,-2.6,ease(clamp(u*2.2))),0,.6);pose(put('kate',1,2.2,.15),u>.5?'hold':'idle',t)},cams:[[[6,3.4,11,-1.5,1.6,0],[4.5,3,10,-.8,1.6,0]],face(1,2.3,2.2,3.8,.9)]},
 grab:{act(u,t){pose(put('dave',-.8,2,.55),'hold',t);pose(put('kate',.9,2,-.55),u<.45?'panic':'talk',t,2)},cams:[[[0,2.4,8,0,1.8,2],[0,2.3,6.8,0,1.8,2]],face(-.8,2.2,2,3.1,1.1)]},
 bus:{act(u,t){const up=clamp((u-.25)/.75);bus.visible=true;bus.position.set(1,up*up*10,-1.4);bus.rotation.z=up*.35;ray(1,-1.4,2.2);ufo(1,13,-1.4,2.6);pose(put('dave',u<.6?-3:-3+(u-.6)*9,2.4,u<.6?2.7:1.57),u<.6?'idle':'walk',t)},cams:[[[-7,2.6,13,0,3.6,-1],[-6,2.6,12,.5,5,-1]],[[1,2.6,11,-1.5,2,0],[2,2.6,11,-.5,2,0]]]},
 donut:{act(u,t){const w=clamp(u/.55);pose(put('dave',lerp(-6,-.6,w),0,w<1?1.57:0),w<1?'walk':'hold',t)},cams:[[[5,3.6,9,-1,2,-2],[3,3.2,9,-.5,2,-2]],[[-.2,2.4,5.4,-.4,1.8,-1],[-.4,2.2,4.2,-.5,1.85,-1]]]},
 donutclose:{act(u,t){pose(put('dave',-.85,0,.45),u>.5?'talk':'hold',t);pose(put('kate',.95,0,-.45),u<.5?'panic':'idle',t,2)},cams:[[[0,2.5,6.6,0,1.9,0],[0,2.4,5.8,0,1.9,0]],face(-.85,2.2,0,2.8,1)]},
 army:{act(u,t){horde.visible=true;horde.position.set(0,0,-7+u*2.5);troop(36,t,'walk',-7,-1.5+u*2.5);pose(put('dave',0,5,3.14),'idle',t)},cams:[[[14,16,18,-1,0,-9],[8,13,17,0,0,-8]],[[1.4,2.8,9.5,0,1.5,1],[1,2.4,8.2,0,1.6,1]]]},
 shush:{act(u,t){troop(36,t,'idle',-7,-1.8);pose(put('dave',0,2.4),u>.3?'shush':'hold',t)},cams:[[[0,2.5,7.5,0,1.8,1],[0,2.4,6,0,1.9,2]],face(0,2.18,2.4,2.5,-.6)]},
 freeze:{act(u,t){horde.visible=true;horde.position.set(0,0,-7);troop(48,0,'idle',-7,0);pose(put('dave',-7,2.4,1.1),'hold',t)},cams:[[[-10,3.2,8,-2,1,-2],[6,3.2,8,2,1,-2]],[[0,20,9,0,0,-7],[0,17,8,0,0,-7]]]},
 panic:{act(u,t){troop(36,0,'idle',-7,-2);const k=pose(put('kate',0,2),'idle',t);if(u>.25&&u<.6){k.head.rotation.x=-.35;k.open.visible=true;k.mouth.visible=false;k.lids.forEach(l=>l.rotation.x=1.5)}else if(u>=.6){k.head.rotation.x=.45;k.body.rotation.x=.25;k.lids.forEach(l=>l.rotation.x=1.5)}},cams:[face(0,2.2,2,3.4,.5),face(0,2.15,2,2.6,-.4)]},
 run:{act(u,t){troop(36,t,'panic',-14+u*5,.5,9);army.slice(0,36).forEach(a=>a.g.rotation.y=.9);pose(put('dave',.5+u*2.5,2.6,1.57),'walk',t);pose(put('kate',-4+u*10,3.8,1.57),'run',t,2)},cams:[[[5,4,13,-2,1,0],[8,3.6,12,1,1,0]],[[6,2.3,8,1,1.6,2.6],[7,2.3,8,2,1.6,2.6]]]},
 lift:{act(u,t){ray(0,0,3.6);ufo(0,14,0,4);const y=ease(u)*4.5;pose(put('dave',0,1.2,0,y),'hold',t);pose(put('kate',-2,.6,.35,y*.85),'panic',t,2);troop(10,t,'float',-5.5,-1,10);for(let i=0;i<10;i++)army[i].g.position.y=y*(.7+rnd(i)*.6)},cams:[[[0,2,17,0,4,0],[3,4,16,0,6,0]],[[.5,4,7,0,3.5,1],[.3,6.6,6,0,6,1]]]},
 ship:{act(u,t){pose(put('king',2.4,-2,-.5,.55),'talk',t);pose(put('dave',-1,.6,1.05),'hold',t);troop(8,t,'idle',-8,-1.6,4)},cams:[[[0,4,11,-.5,1.8,-1],[1,3.2,8.5,0,1.9,-1]],[[1,2.2,2.6,2.4,2.4,-2],[1.4,2.4,1.6,2.4,2.5,-2]]]},
 shipclose:{act(u,t){pose(put('dave',0,.6,.1),'hold',t);pose(put('king',2.2,-.6,-.5),'talk',t)},cams:[[[.8,2.4,6,.6,1.8,0],[.5,2.3,5.2,.4,1.8,0]],face(0,2.18,.6,2.4,.5)]},
 button:{act(u,t){const d=pose(put('dave',-3.2,-3.2,.15),'hold',t);d.body.rotation.x=u>.5?-.16:0;sets.btn.position.z=u>.55?-4.05:-3.9},cams:[[[.5,3.2,4,-3,1.8,-3.5],[-1,2.8,3,-3.1,1.8,-3.5]],[[-5.6,2.4,-.8,-3.2,1.8,-3.7],[-5,2.2,-1.6,-3.2,1.8,-3.7]]]},
 crash:{act(u,t){const s=ufo(lerp(-9,3,u),lerp(15,3,u*u),-4,3);s.rotation.set(Math.sin(t*9)*.35,t*7,.3);bus.visible=true;bus.position.set(lerp(-4,9,u),lerp(12,1,u*u),0);bus.rotation.z=t*2.5},cams:[[[0,4,20,-1,8,-4],[0,4,19,1,5,-4]],[[9,3,14,0,5,-3],[7,2,13,2,3,-3]]]},
 library:{act(u,t){const d=ease(clamp(u*1.5));ufo(0,lerp(11,1,d),-1.5,2.4);pose(put('dave',u>.65?(u-.65)*9:0,2.8,u>.65?1.57:0),u>.65?'walk':'hold',t)},cams:[[[10,5,15,0,3,-4],[7,3.6,13,0,2,-3]],[[3,2.4,9.5,1,1.8,1],[4,2.4,9,2,1.8,1]]]},
 desk:{act(u,t){pose(put('parker',1.7,-2,-.35),u<.5?'talk':'idle',t);pose(put('dave',-.4,-.1,2.1),'hold',t);pose(put('king',-2.6,.3,1.3),u>.6?'talk':'idle',t,3)},cams:[[[1,3.4,8,0,1.7,-1],[1.6,3,6.4,.4,1.8,-1]],[[-.6,2.6,1.9,1.7,2,-2],[-.3,2.5,1.2,1.7,2,-2]]]},
 kingshush:{act(u,t){pose(put('parker',1.7,-2,0),'shush',t)},cams:[[[2.3,2.3,3,1.7,1.85,-2],[2,2.2,2.2,1.7,1.9,-2]],face(1.7,2.05,-2,3.2,0)]},
 end:{act(u,t){truck.visible=true;truck.position.set(-3.5,0,.6);pose(put('kate',0,2.2,.3),'idle',t,2);pose(put('dave',1.4+u*4,3,1.57),'walk',t)},cams:[[[1,3,11,0,1.8,1],[3,4,12,1,2,0]],face(0,2.22,2.2,3.4,1)]},
 endclose:{act(u,t){pose(put('dave',0,2.4),'hold',t);if(u>.6)cast.dave.lids.forEach(l=>l.rotation.x=.75)},cams:[[[.7,2.2,6.6,0,1.8,2],[.4,2.2,5.6,0,1.85,2]],face(0,2.18,2.4,2.5,0),[[0,7,18,0,3,0],[0,10,23,0,4,-4]]]}};
const setOf={bed:'bed',bedclose:'bed',donut:'donut',donutclose:'donut',ship:'ship',shipclose:'ship',button:'ship',desk:'lib',kingshush:'lib'};
let D,groups=[];
window.init=async()=>{D=await(await fetch('/timings.json')).json();await document.fonts.load('100px Anton','A');
 for(const s of D.shots){let g=[];s.words.forEach(w=>{g.push(w);if(g.length==2||/[.,?!]/.test(w[3]||'')||w[1].length>7){groups.push(g);g=[]}});if(g.length)groups.push(g)}
 return Math.round(D.frames/D.fps*30)};
function text(s,x,y,px,fill,stroke){g2.font=px+'px Anton';g2.lineWidth=stroke;g2.strokeText(s,x,y);g2.fillStyle=fill;g2.fillText(s,x,y)}
window.frame=f=>{const t=f/30;let s=D.shots[0];for(const x of D.shots)if(x.start<=t+1e-6)s=x;const u=clamp((t-s.start)/s.dur);
 for(const c of Object.values(cast))c.g.visible=false;for(const a of army)a.g.visible=false;
 horde.visible=bus.visible=truck.visible=mail.visible=beam.visible=saucer_.visible=false;bus.rotation.set(0,0,0);mail.rotation.set(0,0,0);saucer_.rotation.set(0,0,0);
 const name=setOf[s.id]||'street';for(const k in sets)if(k!='btn')sets[k].visible=k==name;
 for(const m of movers){m.c.position.set(((m.x+m.v*t)%110+165)%110-55,0,m.z)}
 for(const o of ufos){o.g.position.set(o.x+Math.sin(t*.3+o.i)*3,o.y+Math.sin(t*1.3+o.i)*.4,o.z);o.g.rotation.y=t*.8+o.i}
 S.background=name=='ship'?skyIn:skyOut;S.fog=name=='street'?new T.Fog(0xf3e1d3,45,130):null;
 const crowd=['army','shush','freeze','panic','run'].includes(s.id);for(const o of clutter)o.visible=!crowd;for(const m of movers)m.c.visible=!(crowd&&m.z>-6)&&s.id!='library';lib.visible=s.id=='library';if(s.id=='library'||s.id=='endclose')for(const o of clutter)o.visible=false;
 const sh=shots[s.id];sh.act(u,t);
 rings.forEach((r,i)=>{const p=(t*.6+i/5)%1;r.position.y=-5+p*9;r.scale.setScalar(1.4-p)});
 const n=sh.cams.length,ci=Math.min(n-1,Math.floor(u*n)),cu=ease(clamp(u*n-ci)),[a,b]=sh.cams[ci];const p=a.map((v,i)=>lerp(v,b[i],cu));
 C.position.set(p[0],p[1],p[2]);C.lookAt(p[3],p[4],p[5]);
 const wide=Math.hypot(p[0]-p[3],p[1]-p[4],p[2]-p[5]),e=Math.max(9,Math.min(30,wide*1.1));Object.assign(sun.shadow.camera,{left:-e,right:e,top:e,bottom:-e});sun.shadow.camera.updateProjectionMatrix();
 sun.target.position.set(p[3],0,p[5]);sun.position.set(p[3]+9,22,p[5]+14);
 R.render(S,C);g2.drawImage(R.domElement,0,0);
 const v=g2.createRadialGradient(960,540,560,960,540,1180);v.addColorStop(0,'rgba(30,15,40,0)');v.addColorStop(1,'rgba(30,15,40,.28)');g2.fillStyle=v;g2.fillRect(0,0,W,H);
 if(s.id=='run'||s.id=='crash'){g2.strokeStyle='rgba(255,255,255,.75)';for(let i=0;i<46;i++){const an=rnd(i,f>>1)*6.283,r0=620+rnd(i,3)*260;g2.lineWidth=2+rnd(i,4)*5;g2.beginPath();g2.moveTo(960+Math.cos(an)*r0*1.3,540+Math.sin(an)*r0*.75);g2.lineTo(960+Math.cos(an)*1400,540+Math.sin(an)*850);g2.stroke()}}
 g2.lineJoin='round';g2.strokeStyle='#17121f';g2.textAlign='center';
 const g=groups.filter(g=>g[0][0]<=t&&g[0][0]>=s.start-.01).pop();
 if(g){const pop=1+.18*Math.max(0,1-(t-g[0][0])/.13);g2.save();g2.translate(960,950);g2.scale(pop,pop);text(g.map(w=>w[1]).join(' '),0,0,104,g.some(w=>w[2])?'#ff5964':'#fff',20);g2.restore()}
 const badge=(a,b,w)=>{g2.fillStyle='#fff';g2.lineWidth=7;g2.beginPath();g2.roundRect(36,36,w,b?118:82,14);g2.stroke();g2.fill();g2.textAlign='left';g2.fillStyle='#17121f';g2.font=(b?30:44)+'px Anton';g2.fillText(a,60,b?76:93);if(b){g2.font='70px Anton';g2.fillText(b,60,142)}};
 if(t<5)badge('THE CALMEST MAN IN OHIO',null,545);else if(s.id=='library')badge('LIBRARY CLOSES 5:00','4:59',360);
 return out.toDataURL('image/jpeg',.95)};
