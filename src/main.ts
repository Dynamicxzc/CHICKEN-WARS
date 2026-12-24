import * as THREE from 'three';
import './style.css';
const app=document.querySelector<HTMLDivElement>('#app')!, loading=document.querySelector<HTMLElement>('#loading')!, msg=document.querySelector<HTMLElement>('#message')!;
const healthFill=document.querySelector<HTMLDivElement>('#health-fill')!, healthText=document.querySelector('#health-text')!, enemyText=document.querySelector('#enemy-health')!;
const scene=new THREE.Scene();scene.background=new THREE.Color(0x91cbd0);scene.fog=new THREE.Fog(0x91cbd0,18,48);
const camera=new THREE.PerspectiveCamera(55,innerWidth/innerHeight,.1,100);
const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;app.insertBefore(renderer.domElement,app.firstChild);
scene.add(new THREE.HemisphereLight(0xe4f7ff,0x637b45,2));const sun=new THREE.DirectionalLight(0xfff1d1,2.2);sun.position.set(-7,13,8);sun.castShadow=true;scene.add(sun);
const material=(c:number)=>new THREE.MeshStandardMaterial({color:c,roughness:.85});
const floor=new THREE.Mesh(new THREE.CylinderGeometry(13,13,.7,48),material(0x72a94f));floor.position.y=-.38;floor.receiveShadow=true;scene.add(floor);
const ring=new THREE.Mesh(new THREE.TorusGeometry(10.8,.12,8,64),material(0xf1d18b));ring.rotation.x=Math.PI/2;ring.position.y=.02;scene.add(ring);
for(let i=0;i<16;i++){const a=i/16*Math.PI*2,p=new THREE.Mesh(new THREE.CylinderGeometry(.16,.2,2.4,8),material(0x805333));p.position.set(Math.cos(a)*11.5,1,Math.sin(a)*11.5);p.castShadow=true;scene.add(p)}
function chicken(body:number,comb:number,player=false){const g=new THREE.Group(),bm=material(body),wm=material(new THREE.Color(body).multiplyScalar(.8).getHex()),cm=material(comb),yellow=material(0xffb52e),white=material(0xffffff),black=material(0x171717);
const ball=(m:THREE.Material,x:number,y:number,z:number,sx:number,sy:number,sz:number)=>{const o=new THREE.Mesh(new THREE.SphereGeometry(1,16,12),m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=true;g.add(o);return o};
ball(bm,0,1.05,0,.68,.78,.55);ball(bm,0,1.85,-.12,.48,.48,.45);ball(wm,-.58,1.18,0,.2,.43,.38);ball(wm,.58,1.18,0,.2,.43,.38);
ball(cm,-.17,2.27,-.12,.14,.23,.13);ball(cm,0,2.34,-.12,.15,.27,.14);ball(cm,.17,2.27,-.12,.14,.23,.13);
const beak=new THREE.Mesh(new THREE.ConeGeometry(.19,.38,5),yellow);beak.rotation.x=Math.PI/2;beak.position.set(0,1.82,.36);g.add(beak);
for(const s of [-1,1]){ball(white,s*.19,1.94,.245,.105,.12,.06);ball(black,s*.19,1.94,.30,.048,.065,.035);const leg=new THREE.Mesh(new THREE.CylinderGeometry(.055,.07,.48,8),yellow);leg.position.set(s*.25,.38,0);g.add(leg)}
for(let i=0;i<3;i++){const t=ball(wm,(i-1)*.18,1.5,-.53,.13,.36,.13);t.rotation.x=-.8;t.rotation.z=(i-1)*.25}
if(player){const b=new THREE.Mesh(new THREE.TorusGeometry(.69,.055,8,32),material(0x45b7e8));b.rotation.x=Math.PI/2;b.position.y=1.2;g.add(b)}return g}
const player=chicken(0xf2c94c,0xe84d3d,true),enemy=chicken(0xb94c38,0xff6a42);scene.add(player,enemy);player.position.set(-2,0,2);enemy.position.set(2,0,-2);
const keys=new Set<string>();addEventListener('keydown',e=>{keys.add(e.key.toLowerCase());if(e.code==='Space')jump();if(e.key.toLowerCase()==='j')attack()});addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
let hp=100,ehp=100,vy=0,ground=true,cool=0,enemyCool=0,done=false,angle=0,jx=0,jy=0,drag=false,lastX=0;
function jump(){if(ground&&!done){vy=7.5;ground=false}}
function attack(){if(done||cool>0)return;cool=.55;msg.textContent='จิกโจมตี!';if(player.position.distanceTo(enemy.position)<2.3){ehp=Math.max(0,ehp-18);enemyText.textContent=ehp+' HP'}if(ehp===0){done=true;msg.textContent='ชนะแล้ว! 🏆'}else setTimeout(()=>{if(!done)msg.textContent=''},450)}
addEventListener('pointerup',()=>drag=false);renderer.domElement.addEventListener('pointerdown',e=>{drag=true;lastX=e.clientX});addEventListener('pointermove',e=>{if(drag){angle-=(e.clientX-lastX)*.006;lastX=e.clientX}});
const joy=document.querySelector<HTMLDivElement>('#joy')!,stick=document.querySelector<HTMLDivElement>('#stick')!;
function joyMove(e:PointerEvent){const r=joy.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2,l=Math.hypot(dx,dy),k=l>35?35/l:1;jx=dx*k/35;jy=dy*k/35;stick.style.transform=`translate(${dx*k}px,${dy*k}px)`}
joy.addEventListener('pointerdown',e=>{joy.setPointerCapture(e.pointerId);joyMove(e)});joy.addEventListener('pointermove',e=>{if(joy.hasPointerCapture(e.pointerId))joyMove(e)});const reset=()=>{jx=jy=0;stick.style.transform='translate(0,0)'};joy.addEventListener('pointerup',reset);joy.addEventListener('pointercancel',reset);
document.querySelector('#attack')!.addEventListener('pointerdown',attack);document.querySelector('#jump')!.addEventListener('pointerdown',jump);
const clock=new THREE.Clock(),dir=new THREE.Vector3(),up=new THREE.Vector3(0,1,0);
function animate(){requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.04);if(!done){cool=Math.max(0,cool-dt);enemyCool=Math.max(0,enemyCool-dt);const f=(keys.has('w')||keys.has('arrowup')?-1:0)+(keys.has('s')||keys.has('arrowdown')?1:0)-jy,s=(keys.has('d')||keys.has('arrowright')?1:0)-(keys.has('a')||keys.has('arrowleft')?1:0)+jx;dir.set(s,0,f);if(dir.lengthSq()>.01){dir.normalize().applyAxisAngle(up,angle);player.position.addScaledVector(dir,dt*5);player.rotation.y=-Math.atan2(dir.x,dir.z)}player.position.x=THREE.MathUtils.clamp(player.position.x,-10,10);player.position.z=THREE.MathUtils.clamp(player.position.z,-10,10);vy-=18*dt;player.position.y+=vy*dt;if(player.position.y<0){player.position.y=0;vy=0;ground=true}const to=player.position.clone().sub(enemy.position);to.y=0;const d=to.length();if(d>1.5){to.normalize();enemy.position.addScaledVector(to,dt*2.1);enemy.rotation.y=-Math.atan2(to.x,to.z)}else if(enemyCool<=0){enemyCool=1.3;hp=Math.max(0,hp-7);healthFill.style.width=hp+'%';healthText.textContent=hp+' / 100';if(hp===0){done=true;msg.textContent='แพ้แล้ว!'}}}
const target=new THREE.Vector3(player.position.x,1.15,player.position.z);camera.position.copy(target).add(new THREE.Vector3(Math.sin(angle)*8,4.3,Math.cos(angle)*8));camera.lookAt(target);renderer.render(scene,camera)}
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});loading.style.display='none';animate();