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
type ChickenModel={group:THREE.Group;triggerAttack:()=>void;update:(dt:number,time:number,moving:boolean,airborne:boolean)=>void};
function chicken(bodyColor:number,combColor:number,maskColor=0x111111,player=false):ChickenModel{
 const root=new THREE.Group(),model=new THREE.Group();
 model.scale.setScalar(.75);model.position.y=1.0;root.add(model);
 const whiteMat=new THREE.MeshStandardMaterial({color:bodyColor,roughness:.45,metalness:.05});
 const maskMat=new THREE.MeshStandardMaterial({color:maskColor,roughness:.75});
 const combMat=new THREE.MeshStandardMaterial({color:combColor,roughness:.35});
 const beakMat=new THREE.MeshStandardMaterial({color:0xfacc15,roughness:.3});
 const tongueMat=new THREE.MeshStandardMaterial({color:0xf472b6,roughness:.35});
 const legMat=new THREE.MeshStandardMaterial({color:0xf59e0b,roughness:.45});
 const pupilMat=new THREE.MeshStandardMaterial({color:0x09090b,roughness:.1});
 const body=new THREE.Mesh(new THREE.SphereGeometry(1,32,32),whiteMat);body.scale.set(.95,.88,1.2);body.position.set(0,-.05,0);body.castShadow=true;body.receiveShadow=true;model.add(body);
 const belly=new THREE.Mesh(new THREE.SphereGeometry(.85,24,24),whiteMat);belly.scale.set(1.05,.75,.9);belly.position.set(0,-.25,-.15);belly.castShadow=true;model.add(belly);
 const headGroup=new THREE.Group();headGroup.position.set(0,.45,.52);model.add(headGroup);
 const head=new THREE.Mesh(new THREE.SphereGeometry(.68,32,32),whiteMat);head.scale.set(.96,1.05,1.02);head.castShadow=true;headGroup.add(head);
 const mask=new THREE.Mesh(new THREE.CylinderGeometry(.68,.70,.46,32),maskMat);mask.position.set(0,.08,.02);mask.scale.set(.98,1,1.04);mask.rotation.x=.08;mask.castShadow=true;headGroup.add(mask);
 const ribbonGeo=new THREE.ConeGeometry(.14,1.8,12),ribbon1=new THREE.Mesh(ribbonGeo,maskMat),ribbon2=new THREE.Mesh(ribbonGeo,maskMat);
 ribbon1.scale.set(.25,1,1.4);ribbon1.rotation.x=-Math.PI/2-.12;ribbon1.position.set(-.08,.18,-1.2);ribbon1.castShadow=true;headGroup.add(ribbon1);
 ribbon2.scale.set(.25,.9,1.2);ribbon2.rotation.x=-Math.PI/2+.08;ribbon2.position.set(.08,.02,-1.1);ribbon2.castShadow=true;headGroup.add(ribbon2);
 for(const side of [-1,1]){
  const eye=new THREE.Mesh(new THREE.SphereGeometry(.24,24,24),whiteMat);eye.scale.set(.85,1.15,.6);eye.position.set(side*.18,.15,.62);headGroup.add(eye);
  const pupil=new THREE.Mesh(new THREE.SphereGeometry(.075,16,16),pupilMat);pupil.position.set(side*.16,.16,.75);headGroup.add(pupil);
  const glint=new THREE.Mesh(new THREE.SphereGeometry(.022,10,10),new THREE.MeshBasicMaterial({color:0xffffff}));glint.position.set(side*.135,.19,.8);headGroup.add(glint);
 }
 const combGroup=new THREE.Group();combGroup.position.set(0,.62,-.05);
 const lobes=[{r:.28,y:.28,z:.15,sx:.45,sy:1.2,sz:1.1},{r:.25,y:.16,z:-.15,sx:.45,sy:1.1,sz:1},{r:.22,y:.04,z:-.4,sx:.45,sy:1,sz:.95}];
 for(const c of lobes){const lobe=new THREE.Mesh(new THREE.SphereGeometry(c.r,20,20),combMat);lobe.scale.set(c.sx,c.sy,c.sz);lobe.position.set(0,c.y,c.z);lobe.rotation.x=-.35;lobe.castShadow=true;combGroup.add(lobe)}headGroup.add(combGroup);
 const upperBeak=new THREE.Mesh(new THREE.ConeGeometry(.18,.55,16),beakMat);upperBeak.rotation.x=Math.PI/2-.15;upperBeak.scale.set(1.1,1,.55);upperBeak.position.set(0,-.02,.85);upperBeak.castShadow=true;headGroup.add(upperBeak);
 const lowerBeak=new THREE.Mesh(new THREE.ConeGeometry(.15,.45,16),beakMat);lowerBeak.rotation.x=Math.PI/2+.55;lowerBeak.scale.set(1,1,.45);lowerBeak.position.set(0,-.22,.78);lowerBeak.castShadow=true;headGroup.add(lowerBeak);
 const tongue=new THREE.Mesh(new THREE.SphereGeometry(.11,16,16),tongueMat);tongue.scale.set(.7,.35,1.85);tongue.rotation.x=.42;tongue.position.set(0,-.18,.82);headGroup.add(tongue);
 function createWing(side:number){const wing=new THREE.Group();wing.position.set(side*.86,.15,-.05);for(const f of [{y:.15,z:-.2,rx:-.3},{y:0,z:-.32,rx:-.7},{y:-.15,z:-.25,rx:-1}]){const feather=new THREE.Mesh(new THREE.SphereGeometry(.22,16,16),whiteMat);feather.scale.set(.35,1.5,.85);feather.position.set(side*.08,f.y,f.z);feather.rotation.x=f.rx;feather.castShadow=true;wing.add(feather)}return wing}
 const leftWing=createWing(1),rightWing=createWing(-1);model.add(leftWing,rightWing);
 function createLeg(x:number){const leg=new THREE.Group();leg.position.set(x,-.75,0);const shank=new THREE.Mesh(new THREE.CylinderGeometry(.08,.07,.55,12),legMat);shank.position.set(0,-.25,0);shank.castShadow=true;leg.add(shank);for(const t of [{rotY:0,len:.42,x:0,z:.18},{rotY:.5,len:.36,x:.12,z:.14},{rotY:-.5,len:.36,x:-.12,z:.14},{rotY:0,len:.28,x:0,z:-.14}]){const toe=new THREE.Mesh(new THREE.CylinderGeometry(.05,.04,t.len,10),legMat);toe.rotation.x=Math.PI/2;toe.rotation.z=-t.rotY;toe.position.set(t.x,-.52,t.z);toe.castShadow=true;leg.add(toe)}return leg}
 const leftLeg=createLeg(.32),rightLeg=createLeg(-.32);model.add(leftLeg,rightLeg);
 const tailGroup=new THREE.Group();tailGroup.position.set(0,.15,-1.1);
 for(const t of [{x:0,y:.22,z:-.15,rx:-.4},{x:.12,y:.05,z:-.22,rx:-.8},{x:-.12,y:.05,z:-.22,rx:-.8}]){const puff=new THREE.Mesh(new THREE.SphereGeometry(.24,16,16),whiteMat);puff.scale.set(.7,1.3,.8);puff.position.set(t.x,t.y,t.z);puff.rotation.x=t.rx;puff.castShadow=true;tailGroup.add(puff)}model.add(tailGroup);
 if(player){const marker=new THREE.Mesh(new THREE.TorusGeometry(.58,.035,8,32),new THREE.MeshStandardMaterial({color:0x4bb9e8}));marker.rotation.x=Math.PI/2;marker.position.y=.05;marker.castShadow=false;root.add(marker)}
 let attackTime=0;
 return{
  group:root,
  triggerAttack:()=>{attackTime=.62},
  update:(dt,time,moving,airborne)=>{
   const speed=moving?12:2.2,swing=moving?Math.sin(time*speed)*.55:0,bob=moving?Math.abs(Math.sin(time*speed))*.12:Math.sin(time*2)*.025;
   leftLeg.rotation.x=swing;rightLeg.rotation.x=-swing;body.position.y=-.05+bob;belly.position.y=-.25+bob;
   headGroup.position.y=.45+bob*.5+(moving?Math.sin(time*speed)*.025:Math.sin(time*2)*.04);
   tailGroup.rotation.x=Math.sin(time*speed*.5)*.08;ribbon1.rotation.y=Math.sin(time*speed*1.1)*.25;ribbon2.rotation.y=Math.cos(time*speed*1.2)*.28;
   leftWing.rotation.z=Math.sin(time*speed*.5)*.08;rightWing.rotation.z=-leftWing.rotation.z;
   model.rotation.x=airborne?Math.sin(time*10)*.12:0;
   attackTime=Math.max(0,attackTime-dt);
   if(attackTime>0){const p=1-attackTime/.62,peck=Math.sin(p*Math.PI);headGroup.rotation.x=peck*.72;leftWing.rotation.z=.25+peck*.55;rightWing.rotation.z=-leftWing.rotation.z;model.position.z=peck*.42}
   else{headGroup.rotation.x=moving?.08:0;model.position.z=0}
  }
 }
}
const playerModel=chicken(0xffffff,0xdc2626,0x111111,true),enemyModel=chicken(0xdbeafe,0x3b82f6,0x172554),player=playerModel.group,enemy=enemyModel.group;scene.add(player,enemy);player.position.set(-2,0,2);enemy.position.set(2,0,-2);
const keys=new Set<string>();const movementCodes=new Set(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight']);addEventListener('keydown',e=>{if(movementCodes.has(e.code)){e.preventDefault();keys.add(e.code)}if(e.code==='Space'){e.preventDefault();jump()}if(e.code==='KeyJ')attack()});addEventListener('keyup',e=>keys.delete(e.code));addEventListener('blur',()=>keys.clear());document.addEventListener('visibilitychange',()=>{if(document.hidden)keys.clear()});
let hp=100,ehp=100,vy=0,ground=true,cool=0,enemyCool=0,done=false,angle=0,jx=0,jy=0,drag=false,lastX=0;
const restartButton=document.querySelector<HTMLButtonElement>('#restart')!;
function endBattle(result:string){done=true;msg.textContent=result;restartButton.hidden=false;}
function jump(){if(ground&&!done){vy=7.5;ground=false}}
function attack(){if(done||cool>0)return;cool=.55;playerModel.triggerAttack();msg.textContent='จิกโจมตี!';if(player.position.distanceTo(enemy.position)<2.3){ehp=Math.max(0,ehp-18);enemyText.textContent=ehp+' HP'}if(ehp===0){endBattle('ชนะแล้ว! 🏆')}else setTimeout(()=>{if(!done)msg.textContent=''},450)}
addEventListener('pointerup',()=>drag=false);renderer.domElement.addEventListener('pointerdown',e=>{drag=true;lastX=e.clientX});addEventListener('pointermove',e=>{if(drag){angle-=(e.clientX-lastX)*.006;lastX=e.clientX}});
const joy=document.querySelector<HTMLDivElement>('#joy')!,stick=document.querySelector<HTMLDivElement>('#stick')!;
function joyMove(e:PointerEvent){const r=joy.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2,l=Math.hypot(dx,dy),k=l>35?35/l:1;jx=dx*k/35;jy=dy*k/35;stick.style.transform=`translate(${dx*k}px,${dy*k}px)`}
joy.addEventListener('pointerdown',e=>{joy.setPointerCapture(e.pointerId);joyMove(e)});joy.addEventListener('pointermove',e=>{if(joy.hasPointerCapture(e.pointerId))joyMove(e)});const reset=()=>{jx=jy=0;stick.style.transform='translate(0,0)'};joy.addEventListener('pointerup',reset);joy.addEventListener('pointercancel',reset);
restartButton.addEventListener('click',()=>{hp=100;ehp=100;vy=0;ground=true;cool=0;enemyCool=0;done=false;player.position.set(-2,0,2);enemy.position.set(2,0,-2);player.rotation.set(0,0,0);enemy.rotation.set(0,0,0);healthFill.style.width='100%';healthText.textContent='100 / 100';enemyText.textContent='100 HP';msg.textContent='เริ่มการต่อสู้!';restartButton.hidden=true;keys.clear();reset()});
document.querySelector('#attack')!.addEventListener('pointerdown',attack);document.querySelector('#jump')!.addEventListener('pointerdown',jump);
let animTime=0;const clock=new THREE.Clock(),dir=new THREE.Vector3(),up=new THREE.Vector3(0,1,0);
function animate(){requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.04);animTime+=dt;let playerMoving=false,enemyMoving=false;if(!done){cool=Math.max(0,cool-dt);enemyCool=Math.max(0,enemyCool-dt);const f=(keys.has('KeyW')||keys.has('ArrowUp')?1:0)-(keys.has('KeyS')||keys.has('ArrowDown')?1:0)-jy,s=(keys.has('KeyD')||keys.has('ArrowRight')?1:0)-(keys.has('KeyA')||keys.has('ArrowLeft')?1:0)+jx;dir.set(s,0,-f);playerMoving=dir.lengthSq()>.01;if(playerMoving){dir.normalize().applyAxisAngle(up,angle);player.position.addScaledVector(dir,dt*5);player.rotation.y=Math.atan2(dir.x,dir.z)}player.position.x=THREE.MathUtils.clamp(player.position.x,-10,10);player.position.z=THREE.MathUtils.clamp(player.position.z,-10,10);vy-=18*dt;player.position.y+=vy*dt;if(player.position.y<0){player.position.y=0;vy=0;ground=true}const to=player.position.clone().sub(enemy.position);to.y=0;const d=to.length();enemyMoving=d>1.5;if(enemyMoving){to.normalize();enemy.position.addScaledVector(to,dt*2.1);enemy.rotation.y=Math.atan2(to.x,to.z)}else if(enemyCool<=0){enemyCool=1.3;enemyModel.triggerAttack();hp=Math.max(0,hp-7);healthFill.style.width=hp+'%';healthText.textContent=hp+' / 100';if(hp===0){endBattle('แพ้แล้ว!')}}}
playerModel.update(dt,animTime,playerMoving,player.position.y>.05);enemyModel.update(dt,animTime,enemyMoving,false);const target=new THREE.Vector3(player.position.x,1.15,player.position.z);camera.position.copy(target).add(new THREE.Vector3(Math.sin(angle)*8,4.3,Math.cos(angle)*8));camera.lookAt(target);renderer.render(scene,camera)}
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});loading.style.display='none';animate();