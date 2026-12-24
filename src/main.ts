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
function chicken(body:number,comb:number,player=false){
 const g=new THREE.Group(),base=material(body),dark=material(new THREE.Color(body).multiplyScalar(.58).getHex()),mid=material(new THREE.Color(body).multiplyScalar(.82).getHex()),bright=material(new THREE.Color(body).lerp(new THREE.Color(0xffffff),.16).getHex()),red=material(comb),gold=material(0xe9a52e),ivory=material(0xf5e8c9),black=material(0x111820);
 const part=(geo:THREE.BufferGeometry,m:THREE.Material,x:number,y:number,z:number,rx=0,ry=0,rz=0)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.castShadow=true;o.receiveShadow=true;g.add(o);return o};
 const oval=(m:THREE.Material,x:number,y:number,z:number,sx:number,sy:number,sz:number,rz=0)=>{const o=part(new THREE.SphereGeometry(1,28,22),m,x,y,z,0,0,rz);o.scale.set(sx,sy,sz);return o};
 const feather=(m:THREE.Material,x:number,y:number,z:number,sx:number,sy:number,sz:number,rz:number,rx:number)=>oval(m,x,y,z,sx,sy,sz,rz).rotation.x=rx;
 // Low, forward-leaning gamecock body and arched neck
 oval(base,0,.88,-.02,.55,.48,.92,-.12);
 // Layered breast plumage follows the rounded chest for a fuller gamecock silhouette
 for(let row=0;row<3;row++){const y=.58+row*.14;for(let col=0;col<3;col++){const x=(col-1)*.19,dy=(y-.88)/.48,dx=x/.55,z=-.02+.92*Math.sqrt(Math.max(.12,1-dx*dx-dy*dy))-.035;feather((row+col)%2?bright:mid,x,y,z,.105,.135,.075,x*.35,-.12)}}
 oval(mid,0,1.12,.43,.34,.43,.48,-.35);
 oval(base,0,1.45,.66,.28,.42,.30,-.35);
 oval(bright,0,1.72,.78,.31,.30,.31);
 // Long hackle feathers along the neck
 for(let i=0;i<7;i++){const x=(i-3)*.075;feather(i%2?bright:mid,x,1.43+i*.035,.78,.075,.24,.10,-x*1.4,-.5)}
 // Beak, eyes, comb and wattles
 part(new THREE.ConeGeometry(.13,.29,5),gold,0,1.68,1.08,Math.PI/2);
 for(const s of [-1,1]){
  oval(mid,s*.235,1.77,.98,.125,.14,.04);
  oval(ivory,s*.235,1.79,1.02,.078,.09,.03);
  oval(black,s*.25,1.79,1.055,.036,.052,.02);
  oval(ivory,s*.26,1.81,1.075,.012,.016,.008);
  oval(dark,s*.235,1.9,.995,.105,.026,.025,-s*.12);
  oval(red,s*.12,1.47,.94,.075,.12,.055);
  oval(red,s*.12,1.34,.96,.06,.13,.05);
  oval(dark,s*.055,1.72,1.035,.018,.012,.01);
 }
 // Warm lower beak gives the face a clean, readable profile
 part(new THREE.ConeGeometry(.085,.15,5),gold,0,1.57,1.08,Math.PI/2);
 for(let i=0;i<5;i++)oval(red,(i-2)*.095,1.98+Math.sin(i/4*Math.PI)*.09,.72,.085,.16,.09,-.22);
 oval(red,0,1.91,.75,.19,.075,.12,-.1);
 // Broad folded wings with layered individual flight feathers
 for(const s of [-1,1]){
  oval(dark,s*.43,.96,.02,.22,.34,.57,s*.2);
  for(let i=0;i<6;i++){const x=s*(.39+i*.012),z=.43-i*.17;feather(i%2?mid:bright,x,.82-i*.025,z,.105,.16,.38,s*.32,.22)}
  // legs, toes and curved spurs
  part(new THREE.CylinderGeometry(.045,.06,.36,8),gold,s*.22,.36,.18,.18);
  for(let t=-1;t<=1;t++){part(new THREE.CylinderGeometry(.025,.035,.25,7),gold,s*.22+t*.075,.17,.32,.9);part(new THREE.ConeGeometry(.035,.14,7),ivory,s*.22+t*.075,.12,.44,Math.PI/2)}
  part(new THREE.ConeGeometry(.055,.23,8),ivory,s*.32,.43,-.05,Math.PI/2,0,s*.45);
 }
 // Large swept-back sickle tail feathers, with layered warm/cool color
 const tailColors=[dark,mid,bright,dark,mid];
 for(let i=0;i<5;i++){const x=(i-2)*.16;feather(tailColors[i],x,.98+i*.055,-.72,.13,.16,.72,x*.55,-.38-i*.045)}
 for(let i=0;i<3;i++)feather(dark,(i-1)*.12,1.18,-.78,.11,.12,.62,(i-1)*.18,-.72);
 if(player){const marker=part(new THREE.TorusGeometry(.58,.035,8,32),material(0x4bb9e8),0,.05,0);marker.rotation.x=Math.PI/2}
 return g
}
const player=chicken(0xe3c89a,0xc92d26,true),enemy=chicken(0x27394b,0xe13b29);scene.add(player,enemy);player.position.set(-2,0,2);enemy.position.set(2,0,-2);
const keys=new Set<string>();const movementCodes=new Set(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight']);addEventListener('keydown',e=>{if(movementCodes.has(e.code)){e.preventDefault();keys.add(e.code)}if(e.code==='Space'){e.preventDefault();jump()}if(e.code==='KeyJ')attack()});addEventListener('keyup',e=>keys.delete(e.code));addEventListener('blur',()=>keys.clear());document.addEventListener('visibilitychange',()=>{if(document.hidden)keys.clear()});
let hp=100,ehp=100,vy=0,ground=true,cool=0,enemyCool=0,done=false,angle=0,jx=0,jy=0,drag=false,lastX=0;
const restartButton=document.querySelector<HTMLButtonElement>('#restart')!;
function endBattle(result:string){done=true;msg.textContent=result;restartButton.hidden=false;}
function jump(){if(ground&&!done){vy=7.5;ground=false}}
function attack(){if(done||cool>0)return;cool=.55;msg.textContent='จิกโจมตี!';if(player.position.distanceTo(enemy.position)<2.3){ehp=Math.max(0,ehp-18);enemyText.textContent=ehp+' HP'}if(ehp===0){endBattle('ชนะแล้ว! 🏆')}else setTimeout(()=>{if(!done)msg.textContent=''},450)}
addEventListener('pointerup',()=>drag=false);renderer.domElement.addEventListener('pointerdown',e=>{drag=true;lastX=e.clientX});addEventListener('pointermove',e=>{if(drag){angle-=(e.clientX-lastX)*.006;lastX=e.clientX}});
const joy=document.querySelector<HTMLDivElement>('#joy')!,stick=document.querySelector<HTMLDivElement>('#stick')!;
function joyMove(e:PointerEvent){const r=joy.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2,l=Math.hypot(dx,dy),k=l>35?35/l:1;jx=dx*k/35;jy=dy*k/35;stick.style.transform=`translate(${dx*k}px,${dy*k}px)`}
joy.addEventListener('pointerdown',e=>{joy.setPointerCapture(e.pointerId);joyMove(e)});joy.addEventListener('pointermove',e=>{if(joy.hasPointerCapture(e.pointerId))joyMove(e)});const reset=()=>{jx=jy=0;stick.style.transform='translate(0,0)'};joy.addEventListener('pointerup',reset);joy.addEventListener('pointercancel',reset);
restartButton.addEventListener('click',()=>{hp=100;ehp=100;vy=0;ground=true;cool=0;enemyCool=0;done=false;player.position.set(-2,0,2);enemy.position.set(2,0,-2);player.rotation.set(0,0,0);enemy.rotation.set(0,0,0);healthFill.style.width='100%';healthText.textContent='100 / 100';enemyText.textContent='100 HP';msg.textContent='เริ่มการต่อสู้!';restartButton.hidden=true;keys.clear();reset()});
document.querySelector('#attack')!.addEventListener('pointerdown',attack);document.querySelector('#jump')!.addEventListener('pointerdown',jump);
const clock=new THREE.Clock(),dir=new THREE.Vector3(),up=new THREE.Vector3(0,1,0);
function animate(){requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.04);if(!done){cool=Math.max(0,cool-dt);enemyCool=Math.max(0,enemyCool-dt);const f=(keys.has('KeyW')||keys.has('ArrowUp')?1:0)-(keys.has('KeyS')||keys.has('ArrowDown')?1:0)-jy,s=(keys.has('KeyD')||keys.has('ArrowRight')?1:0)-(keys.has('KeyA')||keys.has('ArrowLeft')?1:0)+jx;dir.set(s,0,-f);if(dir.lengthSq()>.01){dir.normalize().applyAxisAngle(up,angle);player.position.addScaledVector(dir,dt*5);player.rotation.y=Math.atan2(dir.x,dir.z)}player.position.x=THREE.MathUtils.clamp(player.position.x,-10,10);player.position.z=THREE.MathUtils.clamp(player.position.z,-10,10);vy-=18*dt;player.position.y+=vy*dt;if(player.position.y<0){player.position.y=0;vy=0;ground=true}const to=player.position.clone().sub(enemy.position);to.y=0;const d=to.length();if(d>1.5){to.normalize();enemy.position.addScaledVector(to,dt*2.1);enemy.rotation.y=Math.atan2(to.x,to.z)}else if(enemyCool<=0){enemyCool=1.3;hp=Math.max(0,hp-7);healthFill.style.width=hp+'%';healthText.textContent=hp+' / 100';if(hp===0){endBattle('แพ้แล้ว!')}}}
const target=new THREE.Vector3(player.position.x,1.15,player.position.z);camera.position.copy(target).add(new THREE.Vector3(Math.sin(angle)*8,4.3,Math.cos(angle)*8));camera.lookAt(target);renderer.render(scene,camera)}
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});loading.style.display='none';animate();