// KnightFall 3D hero: an armoured shield repelling a swarm of "pests"
import * as THREE from 'three';
import { RoomEnvironment } from 'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/environments/RoomEnvironment.js';

const canvas = document.getElementById('hero3d');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
} catch (e) { canvas.remove(); throw e; }
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
camera.position.set(0, 0, 11);

const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(renderer), 0.04).texture;

// Lights
scene.add(new THREE.AmbientLight(0x88aacc, 0.35));
const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(-4, 5, 6); scene.add(key);
const rim = new THREE.PointLight(0x5ee23a, 40, 12); rim.position.set(1.5, 0.5, -2.5); scene.add(rim);
const fill = new THREE.PointLight(0x5ee23a, 8, 10); fill.position.set(-3, -2, 3); scene.add(fill);

// Shield shape
function shieldShape(s = 1) {
  const sh = new THREE.Shape();
  sh.moveTo(0, 1.62 * s);
  sh.bezierCurveTo(0.45 * s, 1.28 * s, 0.9 * s, 1.22 * s, 1.3 * s, 1.3 * s);
  sh.lineTo(1.3 * s, 0.15 * s);
  sh.bezierCurveTo(1.3 * s, -0.85 * s, 0.65 * s, -1.35 * s, 0, -1.68 * s);
  sh.bezierCurveTo(-0.65 * s, -1.35 * s, -1.3 * s, -0.85 * s, -1.3 * s, 0.15 * s);
  sh.lineTo(-1.3 * s, 1.3 * s);
  sh.bezierCurveTo(-0.9 * s, 1.22 * s, -0.45 * s, 1.28 * s, 0, 1.62 * s);
  return sh;
}

const shield = new THREE.Group();
scene.add(shield);

const bodyGeo = new THREE.ExtrudeGeometry(shieldShape(1), { depth: 0.35, bevelEnabled: true, bevelThickness: 0.12, bevelSize: 0.1, bevelSegments: 8, curveSegments: 48 });
bodyGeo.center();
const body = new THREE.Mesh(bodyGeo, new THREE.MeshPhysicalMaterial({ color: 0x0f2539, metalness: 0.85, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.15 }));
shield.add(body);

const rimGeo = new THREE.ExtrudeGeometry(shieldShape(1.07), { depth: 0.2, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 4, curveSegments: 48 });
rimGeo.center();
const rimMesh = new THREE.Mesh(rimGeo, new THREE.MeshStandardMaterial({ color: 0x5ee23a, emissive: 0x5ee23a, emissiveIntensity: 1.4, metalness: 0.4, roughness: 0.3 }));
rimMesh.position.z = -0.12;
shield.add(rimMesh);

// Logo emblem on the front
const tex = new THREE.TextureLoader().load('assets/logo.png');
tex.colorSpace = THREE.SRGBColorSpace;
tex.anisotropy = 8;
const logoH = 2.72, logoW = logoH * (417 / 519);
const logo = new THREE.Mesh(
  new THREE.PlaneGeometry(logoW, logoH),
  new THREE.MeshStandardMaterial({ map: tex, transparent: true, alphaTest: 0.08, metalness: 0.25, roughness: 0.45, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.32 })
);
logo.position.z = 0.32;
shield.add(logo);

// Orbit rings
const ringMat = new THREE.MeshBasicMaterial({ color: 0x5ee23a, transparent: true, opacity: 0.55 });
const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.012, 8, 200), ringMat);
const ring2 = new THREE.Mesh(new THREE.TorusGeometry(3.1, 0.006, 8, 200), ringMat.clone());
ring2.material.opacity = 0.25;
ring1.rotation.x = 1.25; ring2.rotation.x = 1.4; ring2.rotation.y = 0.35;
const rings = new THREE.Group(); rings.add(ring1, ring2); scene.add(rings);

// Force-field glow sprite behind the shield
function glowTexture(inner = 'rgba(94,226,58,1)') {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d'), grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, inner); grd.addColorStop(0.35, 'rgba(94,226,58,.35)'); grd.addColorStop(1, 'rgba(94,226,58,0)');
  g.fillStyle = grd; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture('rgba(94,226,58,.55)'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.6 }));
halo.scale.set(7.5, 7.5, 1); halo.position.z = -1.2; scene.add(halo);

// Swarm
const COUNT = window.innerWidth < 760 ? 450 : 1100;
const pos = new Float32Array(COUNT * 3);
const data = [];
for (let i = 0; i < COUNT; i++) {
  const r = 3.2 + Math.random() * 3.2;
  const theta = Math.random() * Math.PI * 2;
  const phi = Math.acos(2 * Math.random() - 1);
  data.push({ r, theta, phi, speed: (0.08 + Math.random() * 0.25) * (Math.random() < 0.5 ? 1 : -1), wobble: Math.random() * 6.28, push: 0 });
}
const swarmGeo = new THREE.BufferGeometry();
swarmGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
const swarm = new THREE.Points(swarmGeo, new THREE.PointsMaterial({ size: 0.07, map: glowTexture('rgba(200,255,180,1)'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, color: 0x9dff7a, opacity: 0.85, sizeAttenuation: true }));
scene.add(swarm);

// Dust / stars far behind
const dustGeo = new THREE.BufferGeometry();
const dpos = new Float32Array(500 * 3);
for (let i = 0; i < 500; i++) { dpos[i * 3] = (Math.random() - 0.5) * 40; dpos[i * 3 + 1] = (Math.random() - 0.5) * 24; dpos[i * 3 + 2] = -6 - Math.random() * 10; }
dustGeo.setAttribute('position', new THREE.BufferAttribute(dpos, 3));
const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ size: 0.04, color: 0x8ea2b5, transparent: true, opacity: 0.5, depthWrite: false }));
scene.add(dust);

// Layout
const anchor = new THREE.Vector3();
function layout() {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h; camera.updateProjectionMatrix();
  const mobile = w < 760;
  const visH = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
  const visW = visH * camera.aspect;
  if (mobile) {
    const py = Math.min(window.innerHeight * 0.29, 270); // shield centre in px from top
    anchor.set(0, visH / 2 - (py / h) * visH, 0);
  }
  else anchor.set(Math.min(visW * 0.25, 4.6), 0.1, 0);
  const s = mobile ? Math.min(0.62, (visH * (Math.min(window.innerHeight * 0.3, 280) / h)) / 3.4) : Math.min(1, visW / 14);
  [shield, rings, halo, swarm].forEach(o => o.position.copy(anchor));
  shield.scale.setScalar(s); rings.scale.setScalar(s); swarm.scale.setScalar(s);
  halo.scale.set(7.5 * s, 7.5 * s, 1);
}
window.addEventListener('resize', layout);
layout();

// Interaction
const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
window.addEventListener('pointermove', e => {
  mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
  mouse.ty = -(e.clientY / window.innerHeight) * 2 + 1;
}, { passive: true });

// Pulse on click: shockwave pushes swarm outward
let pulse = 0;
canvas.parentElement.addEventListener('click', e => { if (!e.target.closest('a,button')) pulse = 1; });

let visible = true;
new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(canvas);

const clock = new THREE.Clock();
const tmp = new THREE.Vector3();
function tick() {
  requestAnimationFrame(tick);
  if (!visible) return;
  const dt = Math.min(clock.getDelta(), 0.05);
  const t = clock.elapsedTime;
  mouse.x += (mouse.tx - mouse.x) * 0.05;
  mouse.y += (mouse.ty - mouse.y) * 0.05;

  const m = reduce ? 0 : 1;
  shield.rotation.y = Math.sin(t * 0.45) * 0.35 * m + mouse.x * 0.5;
  shield.rotation.x = -mouse.y * 0.3 + Math.sin(t * 0.6) * 0.05 * m;
  shield.position.y = anchor.y + Math.sin(t * 0.9) * 0.15 * m;
  rings.rotation.z += dt * 0.25 * m;
  ring2.rotation.z -= dt * 0.4 * m;
  halo.material.opacity = 0.5 + Math.sin(t * 1.6) * 0.12 + pulse * 0.6;
  rim.intensity = 40 + Math.sin(t * 1.6) * 10 + pulse * 80;
  pulse *= 0.94;

  // Swarm: orbit + wobble, repelled from the shield's force field
  const arr = swarmGeo.attributes.position.array;
  for (let i = 0; i < COUNT; i++) {
    const d = data[i];
    d.theta += d.speed * dt * m;
    d.wobble += dt * 2;
    d.push = d.push * 0.96 + pulse * 0.25;
    const r = d.r + Math.sin(d.wobble) * 0.15 + d.push;
    tmp.setFromSphericalCoords(r, d.phi + Math.sin(d.wobble * 0.5) * 0.05, d.theta);
    arr[i * 3] = tmp.x; arr[i * 3 + 1] = tmp.y * 0.75; arr[i * 3 + 2] = tmp.z * 0.6;
  }
  swarmGeo.attributes.position.needsUpdate = true;
  swarm.rotation.y = mouse.x * 0.2;
  dust.position.x = -mouse.x * 0.4; dust.position.y = -mouse.y * 0.25;

  renderer.render(scene, camera);
}
tick();
