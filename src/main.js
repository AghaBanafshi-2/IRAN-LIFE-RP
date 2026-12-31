import * as THREE from 'three';
import { createCity } from './world/city.js';
import { createPlayer } from './player/controller.js';
import { createNPCs, updateNPCs } from './npc/crowd.js';
import { createCars, updateCars, nearestCar } from './vehicles/driving.js';
import { bindMobileControls } from './mobile/joystick.js';
import { bindCamera } from './player/camera.js';

const host=document.querySelector('#game'),loading=document.querySelector('#loading');
const scene=new THREE.Scene();scene.background=new THREE.Color(0x9db6c5);scene.fog=new THREE.FogExp2(0x9db6c5,.0025);
const camera=new THREE.PerspectiveCamera(72,innerWidth/innerHeight,.08,600);
const renderer=new THREE.WebGLRenderer({antialias:innerWidth>700,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.setSize(innerWidth,innerHeight);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;renderer.shadowMap.enabled=innerWidth>700;host.appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xe2efff,0x665746,1.8));
const sun=new THREE.DirectionalLight(0xffe0b7,2.8);sun.position.set(-65,100,45);sun.castShadow=innerWidth>700;sun.shadow.mapSize.set(1024,1024);sun.shadow.camera.left=-100;sun.shadow.camera.right=100;sun.shadow.camera.top=100;sun.shadow.camera.bottom=-100;scene.add(sun);
const world=createCity(scene,THREE);const player=createPlayer(scene,camera,THREE,world.colliders);
const cars=createCars(scene,THREE);const npcs=createNPCs(scene,THREE);
const input={x:0,y:0,running:false,keys:{}};bindMobileControls(input,player);bindCamera(renderer.domElement,player,innerWidth);
let activeCar=null,started=false,last=performance.now(),time=8,toastTimer=0;
const toast=document.querySelector('#toast'),hint=document.querySelector('#hint');
function say(t){toast.textContent=t;toast.style.opacity=1;toastTimer=2.2}
function interact(){if(activeCar){activeCar=null;player.position.set(player.exitPoint.x,0,player.exitPoint.z);player.arms.visible=true;say('از خودرو پیاده شدی');return}const car=nearestCar(cars,player.position,4.5);if(car){activeCar=car;player.arms.visible=false;say('سوار خودرو شدی · با جوی‌استیک حرکت کن');return}say('چیزی برای تعامل در نزدیکی نیست')}
function jump(){if(player.grounded&&!activeCar){player.velocity.y=5.1;player.grounded=false}}
addEventListener('keydown',e=>{input.keys[e.code]=true;if(e.code==='KeyE')interact();if(e.code==='Space')jump();if(e.code==='ShiftLeft')input.running=true});
addEventListener('keyup',e=>{input.keys[e.code]=false;if(e.code==='ShiftLeft')input.running=false});
document.querySelectorAll('[data-action]').forEach(b=>{const a=b.dataset.action;if(a==='jump')b.onclick=jump;if(a==='interact'||a==='vehicle')b.onclick=interact;if(a==='run'){b.onpointerdown=()=>input.running=true;b.onpointerup=b.onpointercancel=()=>input.running=false}});
function animate(now){requestAnimationFrame(animate);const dt=Math.min((now-last)/1000,.04);last=now;if(started){if(activeCar){updateCars(activeCar,input,player,dt,world.colliders,camera);player.position.copy(activeCar.position);player.exitPoint.copy(activeCar.position).add(new THREE.Vector3(2,0,0).applyAxisAngle(new THREE.Vector3(0,1,0),activeCar.rotation.y));}else player.update(input,dt);updateNPCs(npcs,dt,world.colliders);time=(time+dt*.025)%24;const h=Math.floor(time),m=Math.floor((time-h)*60);document.querySelector('#clock').textContent=String(h).padStart(2,'0')+':'+String(m).padStart(2,'0');sun.intensity=.2+Math.max(.12,Math.sin((time-6)/12*Math.PI))*2.7;if(--hintTick<=0){hintTick=12;hint.textContent=activeCar?'رانندگی · E برای پیاده شدن':nearestCar(cars,player.position,4.5)?'خودرو نزدیک است · E برای سوار شدن':'برای گشت‌وگذار در شهر حرکت کن';hint.style.opacity=1}if(toastTimer>0&&(toastTimer-=dt)<=0)toast.style.opacity=0}renderer.render(scene,camera)}
let hintTick=0;requestAnimationFrame(animate);
function progress(n,t){document.querySelector('#progress').style.width=n+'%';document.querySelector('#loadText').textContent=t}
progress(45,'ساخت شهر و خیابان‌ها');progress(75,'آماده‌سازی خودروها و عابران');
document.querySelector('#start').hidden=false;progress(100,'شهر آماده است');
document.querySelector('#start').onclick=()=>{started=true;document.querySelector('#hud').hidden=false;loading.style.opacity=0;setTimeout(()=>loading.remove(),550);say('به شهر خوش آمدی!')};
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.5))});
if('serviceWorker'in navigator)navigator.serviceWorker.register('./service-worker.js').catch(console.warn);
