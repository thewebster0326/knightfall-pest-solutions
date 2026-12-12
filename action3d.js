// KnightFall "In Action" 3D scene: a technician sprays and eliminates an incoming swarm
import * as THREE from 'three';

const canvas = document.getElementById('action3d');
if (canvas) init();

function init() {
  const stage = canvas.parentElement;
  const counterEl = document.getElementById('killCount');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const BG = 0x07131d;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(BG);
  scene.fog = new THREE.Fog(BG, 13, 26);

  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  const camBase = new THREE.Vector3(4.4, 3.4, 6.4);
  const lookAt = new THREE.Vector3(0, 0.95, 0.4);

  // ---------- Lights ----------
  scene.add(new THREE.HemisphereLight(0x9cc7ff, 0x0b1a26, 0.7));
  const sun = new THREE.DirectionalLight(0xffffff, 2.2);
  sun.position.set(5, 9, 6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 30 });
  scene.add(sun);
  const limeLight = new THREE.PointLight(0x5ee23a, 18, 9);
  limeLight.position.set(0, 0.6, 2);
  scene.add(limeLight);
  const back = new THREE.PointLight(0x5ee23a, 30, 14);
  back.position.set(-4, 3, -5);
  scene.add(back);

  // ---------- Floor ----------
  const floor = new THREE.Mesh(new THREE.CircleGeometry(14, 64), new THREE.MeshStandardMaterial({ color: 0x0d2030, roughness: 0.85, metalness: 0.1 }));
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);
  const grid = new THREE.GridHelper(28, 28, 0x1d3a55, 0x13283b);
  grid.position.y = 0.002;
  grid.material.transparent = true; grid.material.opacity = 0.55;
  scene.add(grid);
  const ring = new THREE.Mesh(new THREE.RingGeometry(1.15, 1.22, 64), new THREE.MeshBasicMaterial({ color: 0x5ee23a, transparent: true, opacity: 0.7 }));
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.01; scene.add(ring);
  const ring2 = new THREE.Mesh(new THREE.RingGeometry(8.6, 8.65, 96), new THREE.MeshBasicMaterial({ color: 0x5ee23a, transparent: true, opacity: 0.25 }));
  ring2.rotation.x = -Math.PI / 2; ring2.position.y = 0.01; scene.add(ring2);

  // ---------- Materials ----------
  const M = {
    navy: new THREE.MeshStandardMaterial({ color: 0x14304d, roughness: 0.7 }),
    navyDark: new THREE.MeshStandardMaterial({ color: 0x0c1c2c, roughness: 0.6 }),
    lime: new THREE.MeshStandardMaterial({ color: 0x5ee23a, emissive: 0x3fc11f, emissiveIntensity: 0.6, roughness: 0.4 }),
    skin: new THREE.MeshStandardMaterial({ color: 0xc68e66, roughness: 0.6 }),
    black: new THREE.MeshStandardMaterial({ color: 0x111418, roughness: 0.4, metalness: 0.3 }),
    steel: new THREE.MeshStandardMaterial({ color: 0xb8c4cc, roughness: 0.25, metalness: 0.9 }),
    tank: new THREE.MeshPhysicalMaterial({ color: 0xe9f1f7, roughness: 0.3, clearcoat: 1 }),
    glass: new THREE.MeshPhysicalMaterial({ color: 0x1a3b2a, roughness: 0.05, metalness: 0.2, clearcoat: 1 }),
  };
  const mesh = (geo, mat, parent, pos, rot) => {
    const m = new THREE.Mesh(geo, mat);
    m.castShadow = true; m.receiveShadow = true;
    if (pos) m.position.set(...pos);
    if (rot) m.rotation.set(...rot);
    parent.add(m);
    return m;
  };

  // ---------- Technician ----------
  const man = new THREE.Group();
  scene.add(man);
  const body = new THREE.Group(); // everything above the hips, bobs while spraying
  man.add(body);

  // legs
  const legs = [];
  for (const sx of [-1, 1]) {
    const hip = new THREE.Group();
    hip.position.set(0.12 * sx, 0.92, 0);
    man.add(hip);
    mesh(new THREE.CapsuleGeometry(0.085, 0.36, 4, 12), M.navy, hip, [0, -0.24, 0]);
    const knee = new THREE.Group(); knee.position.set(0, -0.46, 0); hip.add(knee);
    mesh(new THREE.CapsuleGeometry(0.075, 0.32, 4, 12), M.navy, knee, [0, -0.2, 0]);
    mesh(new THREE.TorusGeometry(0.078, 0.014, 8, 20), M.lime, knee, [0, -0.08, 0], [Math.PI / 2, 0, 0]);
    mesh(new THREE.BoxGeometry(0.16, 0.1, 0.28), M.black, knee, [0, -0.41, 0.05]);
    legs.push({ hip, knee });
  }

  // torso
  mesh(new THREE.CapsuleGeometry(0.2, 0.36, 6, 16), M.navy, body, [0, 1.22, 0], null).scale.set(1.15, 1, 0.75);
  mesh(new THREE.CylinderGeometry(0.235, 0.235, 0.05, 24), M.lime, body, [0, 1.12, 0]).scale.set(1, 1, 0.72);
  mesh(new THREE.CylinderGeometry(0.2, 0.21, 0.08, 24), M.black, body, [0, 0.95, 0]).scale.set(1.12, 1, 0.78);
  // chest logo
  const logoTex = new THREE.TextureLoader().load('assets/logo.png');
  logoTex.colorSpace = THREE.SRGBColorSpace;
  const chest = new THREE.Mesh(new THREE.PlaneGeometry(0.11, 0.137), new THREE.MeshStandardMaterial({ map: logoTex, transparent: true, alphaTest: 0.1, emissive: 0xffffff, emissiveMap: logoTex, emissiveIntensity: 0.4 }));
  chest.position.set(-0.1, 1.33, 0.155); body.add(chest);

  // head
  const head = new THREE.Group(); head.position.set(0, 1.68, 0); body.add(head);
  mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.1, 12), M.skin, body, [0, 1.56, 0]);
  mesh(new THREE.SphereGeometry(0.13, 24, 18), M.skin, head);
  mesh(new THREE.SphereGeometry(0.137, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), M.navyDark, head, [0, 0.02, 0]);
  mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.015, 24, 1, false, -Math.PI / 2, Math.PI), M.navyDark, head, [0, 0.025, 0.06]).scale.set(1, 1, 1.25);
  mesh(new THREE.BoxGeometry(0.21, 0.055, 0.06), M.glass, head, [0, 0.0, 0.11]);
  // respirator
  mesh(new THREE.SphereGeometry(0.075, 16, 12), M.black, head, [0, -0.07, 0.1]).scale.set(1.1, 0.85, 0.8);
  for (const sx of [-1, 1]) mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.04, 16), M.lime, head, [0.065 * sx, -0.08, 0.15], [Math.PI / 2, 0, 0.5 * sx]);

  // backpack sprayer
  const tank = mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.52, 24), M.tank, body, [0, 1.2, -0.27]);
  mesh(new THREE.CylinderGeometry(0.152, 0.152, 0.05, 24), M.lime, body, [0, 1.3, -0.27]);
  mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.05, 16), M.black, body, [0, 1.49, -0.27]);
  for (const sx of [-1, 1]) mesh(new THREE.BoxGeometry(0.04, 0.5, 0.02), M.black, body, [0.12 * sx, 1.25, -0.12], [0.15, 0, 0]);
  tank.castShadow = true;

  // arms
  function arm(sx, shoulderRot, elbowRot) {
    const shoulder = new THREE.Group();
    shoulder.position.set(0.27 * sx, 1.43, 0);
    shoulder.rotation.set(shoulderRot[0], shoulderRot[1], shoulderRot[2]);
    body.add(shoulder);
    mesh(new THREE.CapsuleGeometry(0.068, 0.24, 4, 12), M.navy, shoulder, [0, -0.17, 0]);
    const elbow = new THREE.Group(); elbow.position.set(0, -0.36, 0); elbow.rotation.x = elbowRot; shoulder.add(elbow);
    mesh(new THREE.CapsuleGeometry(0.058, 0.22, 4, 12), M.navy, elbow, [0, -0.15, 0]);
    mesh(new THREE.TorusGeometry(0.06, 0.012, 8, 20), M.lime, elbow, [0, -0.26, 0], [Math.PI / 2, 0, 0]);
    mesh(new THREE.SphereGeometry(0.06, 12, 10), M.black, elbow, [0, -0.33, 0]); // glove
    return { shoulder, elbow };
  }
  const armR = arm(1, [-1.05, 0, 0.12], -0.55);
  const armL = arm(-1, [-0.95, 0, -0.5], -0.95);

  // wand in right hand
  const wand = new THREE.Group();
  wand.position.set(0, -0.33, 0);
  wand.rotation.set(0.3, 0, -0.08);
  armR.elbow.add(wand);
  mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.14, 12), M.black, wand, [0, -0.02, 0]);
  mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.85, 8), M.steel, wand, [0, -0.5, 0]);
  mesh(new THREE.CylinderGeometry(0.02, 0.028, 0.07, 12), M.lime, wand, [0, -0.94, 0]);
  const tip = new THREE.Object3D(); tip.position.set(0, -0.99, 0); wand.add(tip);
  const tipBase = new THREE.Object3D(); tipBase.position.set(0, -0.3, 0); wand.add(tipBase);

  // hose from tank to wand handle (built in body space)
  man.updateMatrixWorld(true);
  const handle = new THREE.Vector3(); wand.getWorldPosition(handle);
  const hose = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.08, 0.95, -0.3),
    new THREE.Vector3(0.3, 0.8, -0.15),
    new THREE.Vector3(0.36, 0.85, 0.25),
    handle.clone().add(new THREE.Vector3(0, -0.04, -0.02)),
  ]);
  mesh(new THREE.TubeGeometry(hose, 40, 0.018, 8, false), M.black, body);
  man.scale.setScalar(1.3);

  // ---------- Bugs ----------
  const bugMat = {
    roach: new THREE.MeshPhysicalMaterial({ color: 0x5a2e14, roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.2 }),
    roachDark: new THREE.MeshStandardMaterial({ color: 0x2a1408, roughness: 0.5 }),
    ant: new THREE.MeshPhysicalMaterial({ color: 0x15100d, roughness: 0.3, clearcoat: 1 }),
    leg: new THREE.MeshStandardMaterial({ color: 0x1d0f07, roughness: 0.6 }),
  };
  const legGeo = new THREE.CylinderGeometry(0.008, 0.006, 0.16, 5);
  legGeo.translate(0, -0.08, 0);
  const antGeo = new THREE.CylinderGeometry(0.004, 0.003, 0.26, 4);
  antGeo.translate(0, 0.13, 0);

  function makeBug(type) {
    const g = new THREE.Group();
    const inner = new THREE.Group(); g.add(inner); // inner flips on death
    const legsArr = [];
    if (type === 'roach') {
      mesh(new THREE.SphereGeometry(1, 20, 14), bugMat.roach, inner, [0, 0.07, -0.02]).scale.set(0.11, 0.045, 0.2);
      mesh(new THREE.SphereGeometry(1, 16, 10), bugMat.roachDark, inner, [0, 0.07, 0.15]).scale.set(0.085, 0.035, 0.06);
      mesh(new THREE.SphereGeometry(0.035, 12, 8), bugMat.roachDark, inner, [0, 0.06, 0.21]);
    } else {
      mesh(new THREE.SphereGeometry(1, 16, 12), bugMat.ant, inner, [0, 0.08, -0.13]).scale.set(0.06, 0.055, 0.09);
      mesh(new THREE.SphereGeometry(1, 12, 10), bugMat.ant, inner, [0, 0.075, 0.0]).scale.set(0.035, 0.035, 0.06);
      mesh(new THREE.SphereGeometry(0.045, 12, 10), bugMat.ant, inner, [0, 0.08, 0.1]);
    }
    for (let i = 0; i < 6; i++) {
      const side = i < 3 ? -1 : 1, row = i % 3;
      const l = new THREE.Mesh(legGeo, bugMat.leg);
      l.position.set(0.03 * side, 0.065, 0.07 - row * 0.07);
      l.rotation.set(0, 0, side * 1.05);
      l.userData = { side, phase: row * 2.1 + (side > 0 ? Math.PI : 0), baseY: (row - 1) * 0.45 * side };
      l.castShadow = true;
      inner.add(l); legsArr.push(l);
    }
    for (const side of [-1, 1]) {
      const a = new THREE.Mesh(antGeo, bugMat.leg);
      a.position.set(0.015 * side, 0.08, type === 'roach' ? 0.22 : 0.13);
      a.rotation.set(1.2, 0, -0.45 * side);
      inner.add(a);
    }
    const s = type === 'roach' ? 1.9 : 1.6;
    g.scale.setScalar(s);
    return { group: g, inner, legs: legsArr, type, baseScale: s };
  }

  const bugs = [];
  const MAX_BUGS = 16;
  function spawnBug(at) {
    if (bugs.filter(b => b.state === 'alive').length >= MAX_BUGS) return;
    const type = Math.random() < 0.55 ? 'roach' : 'ant';
    const b = makeBug(type);
    if (at) b.group.position.set(at.x + (Math.random() - .5) * 0.8, 0, at.z + (Math.random() - .5) * 0.8);
    else { const a = Math.random() * Math.PI * 2, r = 6.5 + Math.random() * 2; b.group.position.set(Math.cos(a) * r, 0, Math.sin(a) * r); }
    Object.assign(b, { state: 'alive', hp: 1, t: 0, speed: type === 'roach' ? 1.0 + Math.random() * 0.5 : 0.7 + Math.random() * 0.4, wig: Math.random() * 10 });
    scene.add(b.group);
    bugs.push(b);
  }
  for (let i = 0; i < 8; i++) spawnBug();

  // ---------- Particles (spray + poofs) ----------
  function particlePool(n, size) {
    const geo = new THREE.BufferGeometry();
    const p = new Float32Array(n * 3), c = new Float32Array(n * 3);
    geo.setAttribute('position', new THREE.BufferAttribute(p, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(c, 3));
    const c2 = document.createElement('canvas'); c2.width = c2.height = 64;
    const ctx = c2.getContext('2d'), grd = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grd.addColorStop(0, 'rgba(255,255,255,1)'); grd.addColorStop(0.4, 'rgba(255,255,255,.5)'); grd.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = grd; ctx.fillRect(0, 0, 64, 64);
    const pts = new THREE.Points(geo, new THREE.PointsMaterial({ size, map: new THREE.CanvasTexture(c2), vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    pts.frustumCulled = false;
    scene.add(pts);
    const items = Array.from({ length: n }, () => ({ life: 0, max: 1, x: 0, y: -99, z: 0, vx: 0, vy: 0, vz: 0, r: 1, g: 1, b: 1 }));
    let cursor = 0;
    return {
      emit(o) { const it = items[cursor]; cursor = (cursor + 1) % n; Object.assign(it, o); it.life = it.max; },
      update(dt, gravity, drag) {
        for (let i = 0; i < n; i++) {
          const it = items[i];
          if (it.life > 0) {
            it.life -= dt;
            it.vy -= gravity * dt;
            const d = Math.exp(-drag * dt); it.vx *= d; it.vy *= d; it.vz *= d;
            it.x += it.vx * dt; it.y += it.vy * dt; it.z += it.vz * dt;
            if (it.y < 0.02) { it.y = 0.02; it.vy *= -0.2; it.vx *= 0.6; it.vz *= 0.6; }
          }
          const k = Math.max(0, it.life / it.max);
          p[i * 3] = it.x; p[i * 3 + 1] = it.life > 0 ? it.y : -99; p[i * 3 + 2] = it.z;
          c[i * 3] = it.r * k; c[i * 3 + 1] = it.g * k; c[i * 3 + 2] = it.b * k;
        }
        geo.attributes.position.needsUpdate = true;
        geo.attributes.color.needsUpdate = true;
      },
    };
  }
  const spray = particlePool(700, 0.16);
  const poof = particlePool(300, 0.12);

  function burst(pos) {
    for (let i = 0; i < 26; i++) {
      const a = Math.random() * Math.PI * 2, s = 0.6 + Math.random() * 1.6;
      poof.emit({ x: pos.x, y: 0.15, z: pos.z, vx: Math.cos(a) * s, vy: 1 + Math.random() * 2, vz: Math.sin(a) * s, max: 0.6 + Math.random() * 0.4, r: 0.37, g: 0.89, b: 0.23 });
    }
  }

  // ---------- Layout / input ----------
  function layout() {
    const w = stage.clientWidth, h = stage.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w < 520 ? 50 : 38;
    camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', layout);
  layout();

  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  stage.addEventListener('pointermove', e => {
    const r = stage.getBoundingClientRect();
    mouse.tx = ((e.clientX - r.left) / r.width) * 2 - 1;
    mouse.ty = ((e.clientY - r.top) / r.height) * 2 - 1;
  });
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hit = new THREE.Vector3();
  stage.addEventListener('click', e => {
    const r = stage.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    if (ray.ray.intersectPlane(plane, hit) && hit.length() < 11) {
      if (hit.length() < 2.2) hit.setLength(3.2);
      for (let i = 0; i < 4; i++) spawnBug(hit);
    }
  });

  let visible = false;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.05 }).observe(stage);

  // ---------- Loop ----------
  const clock = new THREE.Clock();
  let kills = 0, spawnTimer = 0, spraying = false, sprayAmt = 0, stepPhase = 0;
  const tipW = new THREE.Vector3(), baseW = new THREE.Vector3(), dir = new THREE.Vector3();
  const SPRAY_RANGE = 4.6, CONE = 0.42;

  function angleDiff(a, b) { let d = a - b; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; return d; }

  function tick() {
    requestAnimationFrame(tick);
    if (!visible) { clock.getDelta(); return; }
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;

    // spawn
    spawnTimer -= dt;
    if (spawnTimer <= 0) { spawnBug(); spawnTimer = 0.9 + Math.random() * 0.7; }

    // pick the nearest live bug
    let target = null, best = Infinity;
    for (const b of bugs) if (b.state === 'alive') { const d = b.group.position.length(); if (d < best) { best = d; target = b; } }

    // turn toward target
    let turning = 0;
    if (target) {
      const p = target.group.position;
      const want = Math.atan2(p.x, p.z) - 0.07; // small offset: wand is held at the right hip
      const diff = angleDiff(want, man.rotation.y);
      const step = Math.sign(diff) * Math.min(Math.abs(diff), dt * 3.2);
      man.rotation.y += step;
      turning = Math.abs(step) / dt;
      spraying = Math.abs(diff) < 0.35 && best < SPRAY_RANGE + 0.8;
    } else spraying = false;
    sprayAmt += ((spraying ? 1 : 0) - sprayAmt) * Math.min(1, dt * 10);

    // body animation
    stepPhase += dt * (2 + turning * 3);
    const stepAmt = Math.min(1, turning * 0.8);
    legs[0].hip.rotation.x = Math.sin(stepPhase * 3) * 0.25 * stepAmt;
    legs[1].hip.rotation.x = -Math.sin(stepPhase * 3) * 0.25 * stepAmt;
    legs[0].knee.rotation.x = Math.max(0, Math.sin(stepPhase * 3)) * 0.35 * stepAmt;
    legs[1].knee.rotation.x = Math.max(0, -Math.sin(stepPhase * 3)) * 0.35 * stepAmt;
    body.position.y = Math.sin(t * 2) * 0.012 + Math.abs(Math.sin(stepPhase * 3)) * 0.02 * stepAmt;
    body.rotation.x = 0.06 * sprayAmt;
    armR.shoulder.rotation.x = -1.05 + Math.sin(t * 38) * 0.012 * sprayAmt; // jitter while spraying
    wand.rotation.z = -0.08 + Math.sin(t * 3.1) * 0.08 * sprayAmt; // sweeping motion
    const aimDist = target ? best : 4;
    wand.rotation.x += (THREE.MathUtils.clamp(0.3 + (4 - aimDist) * 0.28, 0.3, 1.05) - wand.rotation.x) * Math.min(1, dt * 5); // tilt down for close bugs
    head.rotation.y = Math.sin(t * 0.7) * 0.15;

    // spray emission
    man.updateMatrixWorld(true);
    tip.getWorldPosition(tipW); tipBase.getWorldPosition(baseW);
    dir.subVectors(tipW, baseW).normalize();
    if (sprayAmt > 0.2) {
      const n = Math.floor(260 * dt * sprayAmt) + 1;
      for (let i = 0; i < n; i++) {
        const s = (2.2 + aimDist * 1.05) * (0.85 + Math.random() * 0.35);
        spray.emit({
          x: tipW.x, y: tipW.y, z: tipW.z,
          vx: dir.x * s + (Math.random() - .5) * 1.4, vy: dir.y * s + 1.2 + (Math.random() - .5) * 1.0, vz: dir.z * s + (Math.random() - .5) * 1.4,
          max: 0.55 + Math.random() * 0.35, r: 0.75, g: 1, b: 0.8,
        });
      }
    }
    spray.update(dt, 6, 2.2);
    poof.update(dt, 5, 1.5);
    limeLight.position.set(tipW.x + dir.x * 1.5, 0.5, tipW.z + dir.z * 1.5);
    limeLight.intensity = 6 + 22 * sprayAmt;

    // bugs
    for (let i = bugs.length - 1; i >= 0; i--) {
      const b = bugs[i], g = b.group, p = g.position;
      b.t += dt;
      if (b.state === 'alive') {
        b.wig += dt * 6;
        const dist = p.length();
        const toward = Math.atan2(-p.x, -p.z) + Math.sin(b.wig * 0.5) * 0.5;
        g.rotation.y = toward;
        const sp = dist > 2.1 ? b.speed * (reduce ? 0.5 : 1) : 0;
        p.x += Math.sin(toward) * sp * dt; p.z += Math.cos(toward) * sp * dt;
        for (const l of b.legs) l.rotation.y = l.userData.baseY + Math.sin(b.wig * 3 + l.userData.phase) * 0.45;
        // in the spray cone?
        if (sprayAmt > 0.5 && dist < SPRAY_RANGE + 0.5 && Math.abs(angleDiff(Math.atan2(p.x, p.z), man.rotation.y)) < CONE) {
          b.hp -= dt * (b.type === 'roach' ? 2.0 : 2.6);
          b.inner.position.x = Math.sin(t * 60) * 0.01; // writhe
          if (b.hp <= 0) { b.state = 'dying'; b.t = 0; kills++; counterEl.textContent = kills; counterEl.parentElement.classList.remove('bump'); void counterEl.offsetWidth; counterEl.parentElement.classList.add('bump'); }
        }
      } else {
        // flip over, twitch, then vanish in a puff
        const k = Math.min(1, b.t / 0.35);
        b.inner.rotation.z = Math.PI * k;
        b.inner.position.y = Math.sin(k * Math.PI) * 0.25 + k * 0.13;
        const twitch = Math.max(0, 1 - b.t / 1.2);
        for (const l of b.legs) l.rotation.y = l.userData.baseY + Math.sin(b.t * 40 + l.userData.phase) * 0.6 * twitch;
        if (b.t > 1.3) {
          const s = Math.max(0, 1 - (b.t - 1.3) / 0.3);
          g.scale.setScalar(b.baseScale * s);
          if (!b.poofed) { burst(p); b.poofed = true; }
          if (s <= 0) { scene.remove(g); bugs.splice(i, 1); }
        }
      }
    }

    // camera
    mouse.x += (mouse.tx - mouse.x) * 0.04; mouse.y += (mouse.ty - mouse.y) * 0.04;
    const mobile = stage.clientWidth < 520;
    camera.position.set(camBase.x + mouse.x * 1.5 + Math.sin(t * 0.15) * 0.6, camBase.y - mouse.y * 0.8, camBase.z * (mobile ? 1.15 : 1));
    camera.lookAt(lookAt);
    ring.material.opacity = 0.5 + Math.sin(t * 2) * 0.2;

    renderer.render(scene, camera);
  }
  tick();
}
