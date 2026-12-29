// Live interactive 3D cards across ALL 8 worlds — mirrored seamlessly onto BOTH #worldsGallery AND #labGrid!
// Zero extra WebGL contexts, zero duplicate GLB downloads:
// - Builder 3D, Element Monk, Rubber Gear (Gear 5!) render ONE shared Three.js WebGL canvas each and blit
//   straight onto their #labGrid bento card at 60fps with independent hover/cursor interaction!
// - Aero Tunnel, Drift Circuit, Web Swing, Arc HUD, Log Pose render live interactive 3D-projected canvases on both!
// Dynamic lazy import of Three.js + GLTFLoader + RoomEnvironment — ZERO CDN download on initial Hero load!
let _threeDepsPromise = null;
function loadThreeDeps() {
  if (!_threeDepsPromise) {
    _threeDepsPromise = Promise.all([
      import("three"),
      import("three/addons/loaders/GLTFLoader.js"),
      import("three/addons/environments/RoomEnvironment.js"),
      import("./char-life.js?v=6"),
    ]).then(([THREE, { GLTFLoader }, { RoomEnvironment }, charLife]) => ({
      THREE, GLTFLoader, RoomEnvironment, ...charLife
    }));
  }
  return _threeDepsPromise;
}

function makePairState(ids, onEnter) {
  const slots = ids.map(id => {
    const canvas = document.getElementById(id);
    if (!canvas) return null;
    const host = canvas.closest(".wg-media, .lab-frame") || canvas.parentElement;
    const link = canvas.closest("a") || host;
    const s = { id, canvas, host, link, hovered: false, mx: 0, my: 0, inView: false };
    link.addEventListener("pointerenter", () => { s.hovered = true; onEnter?.(); });
    link.addEventListener("pointerleave", () => { s.hovered = false; s.mx = 0; s.my = 0; });
    link.addEventListener("pointermove", e => {
      const r = link.getBoundingClientRect();
      s.mx = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2;
      s.my = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 2;
    }, { passive: true });
    new IntersectionObserver(entries => {
      s.inView = entries.some(e => e.isIntersecting);
    }, { threshold: 0.02 }).observe(host);
    return s;
  }).filter(Boolean);

  return {
    slots,
    primary: slots[0] || null,
    mirrors: slots.slice(1),
    anyInView() { return slots.some(s => s.inView); },
    get hovered() { return slots.some(s => s.hovered); },
    get mx() { const h = slots.find(s => s.hovered); return h ? h.mx : 0; },
    get my() { const h = slots.find(s => s.hovered); return h ? h.my : 0; },
  };
}

function drawCover(dstCtx, srcCanvas, dw, dh) {
  const sw = srcCanvas.width || 1, sh = srcCanvas.height || 1;
  const sRatio = sw / sh, dRatio = dw / dh;
  let sx = 0, sy = 0, cw = sw, ch = sh;
  if (sRatio > dRatio) { cw = sh * dRatio; sx = (sw - cw) * 0.5; }
  else { ch = sw / dRatio; sy = (sh - ch) * 0.25; }
  dstCtx.drawImage(srcCanvas, sx, sy, cw, ch, 0, 0, dw, dh);
}

// ===== 1. WebGL Live Pair: Builder 3D, Element Monk, Rubber Gear (Gear 5!) =====
// Lazy-initialized via IntersectionObserver (rootMargin: 550px) so initial Hero load downloads ZERO GLBs!
function mountGLPair(primaryId, mirrorId, kind) {
  let faceLife = null;
  const pair = makePairState([primaryId, mirrorId], () => { if (faceLife) faceLife.triggerLaugh(1.25); });
  if (!pair.primary) return;
  let started = false;
  const io = new IntersectionObserver(entries => {
    if (started || !entries.some(e => e.isIntersecting)) return;
    started = true;
    io.disconnect();
    bootGL();
  }, { rootMargin: "550px 0px" });
  pair.slots.forEach(s => io.observe(s.host));

  async function bootGL() {
  const { THREE, GLTFLoader, RoomEnvironment, rotateBoneWorld, findBone, attachFaceLife, _vX, _vY } = await loadThreeDeps();
  const canvas = pair.primary.canvas;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "default" });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = kind === "gear" ? 1.16 : 1.08;

  // Render cleanly at balanced resolution so mirroring onto wide 7:5 bento stays razor-sharp!
  renderer.setSize(640, 400, false);
  const mirrorCtxs = pair.mirrors.map(m => {
    const c = m.canvas.getContext("2d");
    const resizeM = () => {
      const r = m.host.getBoundingClientRect();
      const w = Math.max(200, Math.round(r.width * Math.min(devicePixelRatio || 1, 1.5)));
      const h = Math.max(130, Math.round(r.height * Math.min(devicePixelRatio || 1, 1.5)));
      if (m.canvas.width !== w || m.canvas.height !== h) { m.canvas.width = w; m.canvas.height = h; }
    };
    resizeM();
    new ResizeObserver(resizeM).observe(m.host);
    return { slot: m, ctx: c };
  });

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(kind === "builder" ? 0x101116 : kind === "monk" ? 0x091325 : 0x0d0e14);
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.54;

  const camera = new THREE.PerspectiveCamera(34, 640 / 400, 0.1, 20);
  if (kind === "gear") { camera.position.set(0, 0.14, 3.72); camera.lookAt(0, 0.0, 0); }
  else if (kind === "builder") { camera.position.set(0, 1.05, 3.65); camera.lookAt(0, 0.98, 0); }
  else { camera.position.set(0, 1.12, 3.85); camera.lookAt(0, 1.02, 0); }

  scene.add(new THREE.DirectionalLight(0xfff5e8, kind === "monk" ? 1.18 : 1.75).translateX(2.4).translateY(4.2).translateZ(3.6));
  const rimCol = kind === "builder" ? 0xc4d8ff : kind === "monk" ? 0x5cc8ff : 0xffe488;
  scene.add(new THREE.DirectionalLight(rimCol, kind === "gear" ? 1.45 : 0.95).translateX(0).translateY(2.8).translateZ(-3.2));
  scene.add(new THREE.HemisphereLight(0xeef5ff, 0x201c28, kind === "monk" ? 0.44 : 0.62));

  let orbitGrp = null, boulders = [], wArc = null, fArc = null, aArc = null, arrowPt = null;
  let gearCloud = null, gearBeat = null, gearBolt = null, boltTimer = 0;

  if (kind === "builder" || kind === "monk") {
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.66, 0.72, 48),
      new THREE.MeshBasicMaterial({ color: kind === "builder" ? 0xc82820 : 0x38bdf8, transparent: true, opacity: 0.55, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.02; scene.add(ring);
  }
  if (kind === "monk") {
    orbitGrp = new THREE.Group();
    const mkArc = (r, span, col, thick) => {
      const pts = [];
      for (let i = 0; i <= 28; i++) {
        const u = i / 28, a = u * span;
        pts.push(new THREE.Vector3(Math.cos(a) * r, Math.sin(u * Math.PI * 2) * 0.12, Math.sin(a) * r));
      }
      return new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 30, thick, 6, false),
        new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false })
      );
    };
    wArc = mkArc(0.86, Math.PI * 1.15, 0x22c8ff, 0.022); wArc.position.y = 0.92;
    fArc = mkArc(0.76, Math.PI * 0.95, 0xff6b1a, 0.024); fArc.position.y = 0.78;
    aArc = mkArc(0.95, Math.PI * 1.25, 0xd8f4ff, 0.012); aArc.position.y = 1.05;
    orbitGrp.add(wArc, fArc, aArc);
    const bMat = new THREE.MeshStandardMaterial({ color: 0x5c6656, emissive: 0xd97706, emissiveIntensity: 0.38, roughness: 0.86 });
    for (let i = 0; i < 4; i++) {
      const bm = new THREE.Mesh(new THREE.IcosahedronGeometry(0.085, 1), bMat);
      bm.userData = { a: (i / 4) * Math.PI * 2, r: 0.94, ph: i * 1.6 };
      orbitGrp.add(bm); boulders.push(bm);
    }
    scene.add(orbitGrp);
    arrowPt = new THREE.PointLight(0x7dd3fc, 0.24, 2.2);
    arrowPt.position.set(0, 1.72, 0.42); scene.add(arrowPt);
  }
  if (kind === "gear") {
    gearCloud = new THREE.Group(); gearCloud.position.y = -0.82;
    const cm = new THREE.MeshStandardMaterial({ color: 0xf4f6ff, roughness: 0.9, emissive: 0xc8d4ee, emissiveIntensity: 0.14 });
    const pg = new THREE.SphereGeometry(0.24, 14, 10);
    for (let i = 0; i < 6; i++) {
      const pf = new THREE.Mesh(pg, cm);
      const a = (i / 6) * Math.PI * 2;
      pf.scale.set(1.2, 0.42, 0.9);
      pf.position.set(Math.cos(a) * 0.42, Math.sin(i * 2.1) * 0.03, Math.sin(a) * 0.24);
      gearCloud.add(pf);
    }
    scene.add(gearCloud);
    gearBeat = new THREE.Mesh(
      new THREE.RingGeometry(0.76, 0.84, 48),
      new THREE.MeshBasicMaterial({ color: 0xffe484, transparent: true, opacity: 0.4, side: THREE.DoubleSide })
    );
    gearBeat.position.set(0, 0.05, -0.35); scene.add(gearBeat);
    const bg = new THREE.BufferGeometry();
    bg.setAttribute("position", new THREE.BufferAttribute(new Float32Array(7 * 3), 3));
    gearBolt = new THREE.Line(bg, new THREE.LineBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.0 }));
    scene.add(gearBolt);
  }

  const holder = new THREE.Group(); scene.add(holder);
  let bHead = null, mixer = null, acts = {}, activeAction = null, wasHovered = false, hasHeadQ = false;
  const mixerHeadQ = new THREE.Quaternion();
  const findClipAction = nm => acts[nm] || Object.entries(acts).find(([k]) => k.toLowerCase() === nm.toLowerCase())?.[1] || null;
  const switchAction = (nm, fade = 0.22) => {
    const next = findClipAction(nm);
    if (!next || activeAction === next) return;
    if (activeAction) activeAction.fadeOut(fade);
    next.reset().setEffectiveWeight(1).fadeIn(fade).play();
    activeAction = next;
  };

  const glbUrl = kind === "builder" ? "assets/meshy-mohammed.glb?v=3" : kind === "monk" ? "assets/meshy-airmonk.glb?v=3" : "assets/g5-cameo.glb?v=m10";
  new GLTFLoader().load(glbUrl, gltf => {
    const root = gltf.scene;
    if (kind === "gear") {
      root.position.y = -0.78; root.scale.setScalar(0.92); holder.add(root);
      if (gltf.animations && gltf.animations.length) {
        mixer = new THREE.AnimationMixer(root);
        mixer.clipAction(gltf.animations.find(a => /idle/i.test(a.name)) || gltf.animations[0]).play();
      }
    } else {
      holder.add(root);
      bHead = findBone(root, "mixamorigHead");
      faceLife = attachFaceLife(root, { defaultExpression: "neutral" });
      mixer = new THREE.AnimationMixer(root);
      for (const c of gltf.animations) {
        const a = mixer.clipAction(c);
        a.setLoop(THREE.LoopRepeat, Infinity);
        acts[c.name] = a;
      }
      const startAct = findClipAction("Idle") || Object.values(acts)[0] || null;
      if (startAct) {
        startAct.reset().play();
        activeAction = startAct;
        if (bHead) { mixerHeadQ.copy(bHead.quaternion); hasHeadQ = true; }
      }
    }
    pair.slots.forEach(s => { s.canvas.dataset.ready = "1"; });
    renderFrame(0.016);
  }, undefined, err => console.warn("Live pair GLB:", err));

  let simT = 0, smx = 0, smy = 0, lastT = performance.now();
  function renderFrame(dt) {
    simT += dt;
    const hov = pair.hovered;
    smx += (pair.mx - smx) * 0.1; smy += (pair.my - smy) * 0.1;

    if (kind === "gear") {
      if (mixer) mixer.update(dt * (hov ? 1.55 : 1.0));
      holder.position.y = Math.sin(simT * (hov ? 5.2 : 3.0)) * (hov ? 0.11 : 0.06);
      holder.rotation.y = smx * 0.55 + Math.sin(simT * 0.9) * 0.34;
      holder.rotation.z = Math.sin(simT * 2.2) * (hov ? 0.08 : 0.03);
      if (gearCloud) gearCloud.rotation.y += dt * (hov ? 0.85 : 0.32);
      if (gearBeat) {
        const beat = (simT * (hov ? 1.8 : 1.0)) % 1;
        gearBeat.scale.setScalar(0.68 + beat * 0.72);
        gearBeat.material.opacity = (1 - beat) * (hov ? 0.68 : 0.38);
      }
      if (gearBolt) {
        boltTimer -= dt;
        if (boltTimer <= 0) {
          const arr = gearBolt.geometry.attributes.position.array;
          const sx = (Math.random() - 0.5) * 1.1;
          for (let i = 0; i <= 6; i++) {
            const u = i / 6;
            arr[i * 3] = sx + (Math.random() - 0.5) * 0.34;
            arr[i * 3 + 1] = 1.1 - u * 1.75;
            arr[i * 3 + 2] = (Math.random() - 0.5) * 0.3;
          }
          gearBolt.geometry.attributes.position.needsUpdate = true;
          gearBolt.material.opacity = hov ? 0.95 : 0.55;
          boltTimer = hov ? 0.22 : 0.65 + Math.random() * 0.7;
        }
        gearBolt.material.opacity = Math.max(0, gearBolt.material.opacity - dt * 3.8);
      }
    } else {
      if (hov !== wasHovered) {
        wasHovered = hov;
        if (hov) {
          switchAction("Wave", 0.22);
          if (faceLife) faceLife.setBaseExpression("smile");
        } else {
          switchAction("Idle", 0.28);
          if (faceLife) faceLife.setBaseExpression("neutral");
        }
      }
      const fState = faceLife ? faceLife.update(dt, simT, 0) : { joy: 0, laughBounce: 0 };
      if (bHead && hasHeadQ) bHead.quaternion.copy(mixerHeadQ);
      if (mixer) mixer.update(dt);
      if (bHead) { mixerHeadQ.copy(bHead.quaternion); hasHeadQ = true; }

      const br = Math.sin(simT * 2.0);
      holder.position.y = (kind === "monk" ? 0.08 + br * 0.045 : 0) + Math.max(0, fState.laughBounce * 0.22);
      holder.rotation.y = smx * 0.22 + Math.sin(simT * 0.65) * 0.08;
      holder.updateMatrixWorld(true);
      if (bHead) {
        rotateBoneWorld(bHead, _vY, smx * 0.28);
        rotateBoneWorld(bHead, _vX, smy * 0.12 - fState.laughBounce * 0.8);
      }
      if (orbitGrp) {
        const sp = hov ? 2.1 : 1.0;
        wArc.rotation.y += dt * 1.15 * sp;
        fArc.rotation.y -= dt * 1.65 * sp;
        aArc.rotation.y += dt * 0.9 * sp;
        boulders.forEach(m => {
          const d = m.userData, ang = d.a + simT * 0.45 * sp;
          m.position.set(Math.cos(ang) * d.r, 0.52 + Math.sin(simT * 2.1 + d.ph) * 0.12, Math.sin(ang) * d.r);
          m.rotation.y += dt * 0.7;
        });
        if (arrowPt) arrowPt.intensity = hov ? 0.55 : 0.22 + Math.sin(simT * 3.2) * 0.1;
      }
    }
    renderer.render(scene, camera);
    for (let i = 0; i < mirrorCtxs.length; i++) {
      const m = mirrorCtxs[i];
      if (m.slot.inView && m.ctx) drawCover(m.ctx, canvas, m.slot.canvas.width, m.slot.canvas.height);
    }
  }

  (function tick(now) {
    requestAnimationFrame(tick);
    const dt = Math.min(0.05, Math.max(0.001, (now - lastT) / 1000));
    lastT = now;
    if (!pair.anyInView()) return;
    renderFrame(dt);
  })(performance.now());
  }
}

// ===== 2. Real-Time 3D-Projected Interactive World Pairs (#worldsGallery + #labGrid) =====
function mount3DPair(idA, idB, drawFn) {
  const pair = makePairState([idA, idB]);
  if (!pair.slots.length) return;
  const ctxs = pair.slots.map(s => {
    const c = s.canvas.getContext("2d");
    const resize = () => {
      const r = s.host.getBoundingClientRect();
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      const w = Math.max(180, Math.round(r.width * dpr)), h = Math.max(110, Math.round(r.height * dpr));
      if (s.canvas.width !== w || s.canvas.height !== h) { s.canvas.width = w; s.canvas.height = h; }
    };
    resize();
    new ResizeObserver(resize).observe(s.host);
    s.canvas.dataset.ready = "1";
    return { slot: s, ctx: c };
  });
  let t = 0, smx = 0, smy = 0, lastT = performance.now();
  (function tick(now) {
    requestAnimationFrame(tick);
    const dt = Math.min(0.05, Math.max(0.001, (now - lastT) / 1000));
    lastT = now;
    if (!pair.anyInView()) return;
    smx += (pair.mx - smx) * 0.1; smy += (pair.my - smy) * 0.1;
    t += dt * (pair.hovered ? 1.85 : 1.0);
    const st = { hovered: pair.hovered, smx, smy };
    for (let i = 0; i < ctxs.length; i++) {
      const x = ctxs[i];
      if (x.slot.inView) drawFn(x.ctx, x.slot.canvas.width, x.slot.canvas.height, t, st);
    }
  })(performance.now());
}

// Aero Tunnel — 3D tilted carbon wing airfoil + bending windstreams & DRS flap
mount3DPair("wgLiveAero", "labLiveAero", (ctx, w, h, t, st) => {
  ctx.fillStyle = "#0a0c12"; ctx.fillRect(0, 0, w, h);
  const cx = w * 0.5, cy = h * 0.54;
  const g = ctx.createRadialGradient(cx, cy, 8, cx, cy, w * 0.5);
  g.addColorStop(0, st.hovered ? "rgba(220,46,36,0.24)" : "rgba(56,189,248,0.16)"); g.addColorStop(1, "rgba(10,12,18,0)");
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  const drs = st.hovered ? 1 : 0.5 + 0.5 * Math.sin(t * 0.8);
  const rows = 11;
  for (let i = 0; i < rows; i++) {
    const sy = h * (0.14 + (i / (rows - 1)) * 0.72);
    const isCore = i === 4 || i === 5 || i === 6;
    ctx.strokeStyle = isCore ? (st.hovered ? "rgba(255,78,56,0.92)" : "rgba(92,225,255,0.84)") : "rgba(240,244,252,0.22)";
    ctx.lineWidth = isCore ? Math.max(2, h * 0.011) : 1.1;
    ctx.beginPath();
    for (let x = 0; x <= w; x += w / 28) {
      const nx = (x - cx) / (w * 0.24), ny = (sy - cy) / (h * 0.28);
      const lift = Math.exp(-(nx * nx) - ny * ny) * (h * 0.14) * (1 - drs * 0.35);
      const wake = x > cx ? Math.sin(x * 0.045 - t * 8.5 + i * 0.8) * lift * 0.35 : 0;
      const py = sy - lift * (ny < 0 ? 0.55 : -0.95) + wake;
      if (x === 0) ctx.moveTo(x, py); else ctx.lineTo(x, py);
    }
    ctx.stroke();
  }
  ctx.save(); ctx.translate(cx, cy + h * 0.02); ctx.rotate(0.18 + st.smy * 0.15);
  ctx.fillStyle = "#181a22"; ctx.strokeStyle = "rgba(255,255,255,0.28)"; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.roundRect(-w * 0.22, -h * 0.03, w * 0.38, h * 0.068, h * 0.03); ctx.fill(); ctx.stroke();
  ctx.save(); ctx.translate(w * 0.06, -h * 0.075); ctx.rotate(-0.34 + drs * 0.32);
  ctx.fillStyle = "#c82820"; ctx.beginPath(); ctx.roundRect(-w * 0.04, -h * 0.026, w * 0.21, h * 0.046, h * 0.02); ctx.fill();
  ctx.restore(); ctx.restore();
});

// Drift Circuit — 3D angled night circuit + drifting racer + sparks
mount3DPair("wgLiveDrift", "labLiveDrift", (ctx, w, h, t, st) => {
  ctx.fillStyle = "#080c11"; ctx.fillRect(0, 0, w, h);
  ctx.save(); ctx.translate(w * 0.5, h * 0.54 + st.smy * 8); ctx.scale(1, 0.56); ctx.rotate(st.smx * 0.12);
  const rx = w * 0.34, ry = w * 0.30;
  ctx.lineWidth = w * 0.125; ctx.strokeStyle = "#1b2029"; ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([w * 0.045, w * 0.045]); ctx.lineWidth = w * 0.145; ctx.strokeStyle = "#d92b24"; ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.lineDashOffset = w * 0.045; ctx.strokeStyle = "#f4f3ee"; ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]); ctx.lineWidth = w * 0.11; ctx.strokeStyle = "#141820"; ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); ctx.stroke();
  const a = t * 1.35, px = Math.cos(a) * rx, py = Math.sin(a) * ry;
  for (let i = 1; i <= 7; i++) {
    const ba = a - i * 0.11;
    ctx.fillStyle = i < 3 ? `rgba(255,180,60,${0.65 - i * 0.18})` : `rgba(235,240,250,${0.28 - i * 0.035})`;
    ctx.beginPath(); ctx.arc(Math.cos(ba) * rx, Math.sin(ba) * ry, w * (0.015 + i * 0.004), 0, Math.PI * 2); ctx.fill();
  }
  ctx.save(); ctx.translate(px, py); ctx.rotate(a + Math.PI * 0.5 + 0.34);
  ctx.fillStyle = "#e02b20"; ctx.beginPath(); ctx.roundRect(-w * 0.055, -w * 0.025, w * 0.11, w * 0.05, 6); ctx.fill();
  ctx.fillStyle = "#ffe588"; ctx.fillRect(w * 0.045, -w * 0.016, w * 0.015, w * 0.032);
  ctx.restore(); ctx.restore();
});

// Web Swing — photorealistic twilight skyline depth + curved swinging acrobat silhouette (lazy-loaded WebP!)
const _swingBg = new Image();
_swingBg.decoding = "async";
let _swingBgRequested = false;
mount3DPair("wgLiveSwing", "labLiveSwing", (ctx, w, h, t, st) => {
  if (!_swingBgRequested) {
    _swingBgRequested = true;
    _swingBg.src = "assets/lab-swing-skyline.webp";
  }
  if (_swingBg.complete && _swingBg.naturalWidth > 0) {
    const z = 1.06 + (st.hovered ? 0.08 : 0.03) * Math.sin(t * 0.7);
    const dw = w * z, dh = h * z;
    ctx.drawImage(_swingBg, (w - dw) * 0.5 - st.smx * w * 0.04, (h - dh) * 0.5 - st.smy * h * 0.03, dw, dh);
  } else {
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, "#0f1c32"); sky.addColorStop(0.55, "#2c4161"); sky.addColorStop(1, "#a67478");
    ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);
  }
  // Subtle dusk vignette so swinging filament & hero silhouette pop cleanly
  const vig = ctx.createRadialGradient(w * 0.5, h * 0.45, w * 0.1, w * 0.5, h * 0.5, w * 0.72);
  vig.addColorStop(0, "rgba(18,24,42,0.08)"); vig.addColorStop(1, "rgba(10,14,28,0.48)");
  ctx.fillStyle = vig; ctx.fillRect(0, 0, w, h);
  const vpX = w * 0.5 + st.smx * 16;
  const ang = Math.sin(t * 2.0) * 0.66;
  const ax = vpX + Math.sin(ang) * w * 0.25, ay = h * 0.14 + Math.cos(ang) * h * 0.48;
  // Gleaming silver-white silk filament
  ctx.strokeStyle = "rgba(255,255,255,0.92)"; ctx.lineWidth = Math.max(1.6, h * 0.009);
  ctx.shadowColor = "rgba(200,232,255,0.75)"; ctx.shadowBlur = 6;
  ctx.beginPath(); ctx.moveTo(vpX + (ang > 0 ? w * 0.18 : -w * 0.18), 0); ctx.lineTo(ax, ay - h * 0.03); ctx.stroke();
  ctx.shadowBlur = 0;
  // Sleek curved crimson/navy acrobat silhouette
  ctx.save(); ctx.translate(ax, ay); ctx.rotate(-ang * 0.7);
  ctx.strokeStyle = "#101c3a"; ctx.lineWidth = h * 0.032; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(0, h * 0.01); ctx.lineTo(h * 0.05, h * 0.09); ctx.moveTo(0, h * 0.01); ctx.lineTo(-h * 0.05, h * 0.075); ctx.stroke();
  ctx.fillStyle = "#e0272a"; ctx.beginPath(); ctx.ellipse(0, -h * 0.01, h * 0.028, h * 0.048, 0.2, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -h * 0.068, h * 0.024, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
});

// Arc HUD — 3D multi-axis tilted holographic reactor rings + energy core
mount3DPair("wgLiveHud", "labLiveHud", (ctx, w, h, t, st) => {
  ctx.fillStyle = "#060b14"; ctx.fillRect(0, 0, w, h);
  const cx = w * 0.5, cy = h * 0.5, R = Math.min(w, h) * 0.38;
  const halo = ctx.createRadialGradient(cx, cy, 4, cx, cy, R * 1.4);
  halo.addColorStop(0, "rgba(110,235,255,0.52)"); halo.addColorStop(0.5, "rgba(32,140,210,0.14)"); halo.addColorStop(1, "rgba(6,11,20,0)");
  ctx.fillStyle = halo; ctx.fillRect(0, 0, w, h);
  const drawRing = (rad, tiltY, rot, col, lw, dash) => {
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot + st.smx * 0.35);
    ctx.scale(1, Math.max(0.28, Math.abs(tiltY)));
    ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.setLineDash(dash);
    ctx.beginPath(); ctx.arc(0, 0, rad, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]); ctx.restore();
  };
  drawRing(R * 1.05, Math.sin(t * 0.8), t * 0.4, "rgba(86,216,255,0.75)", 3, [22, 12]);
  drawRing(R * 0.88, Math.cos(t * 0.9), -t * 0.7, "rgba(245,190,82,0.72)", 2.2, [10, 8]);
  drawRing(R * 0.68, 0.95, t * 1.2, "rgba(175,246,255,0.92)", 3.2, [18, 18]);
  ctx.save(); ctx.translate(cx, cy);
  ctx.strokeStyle = "#e8fbff"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0, -R * 0.32); ctx.lineTo(R * 0.3, R * 0.24); ctx.lineTo(-R * 0.3, R * 0.24); ctx.closePath(); ctx.stroke();
  ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(0, 0, R * 0.12 + Math.sin(t * 5) * 2, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
});

// Log Pose — 3D gimbal-tilted glass compass sphere over moonlit ocean waves
mount3DPair("wgLiveCompass", "labLiveCompass", (ctx, w, h, t, st) => {
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, "#050d1e"); bg.addColorStop(0.58, "#0f2444"); bg.addColorStop(1, "#0a1c34");
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = "#fff6df"; ctx.beginPath(); ctx.arc(w * 0.5, h * 0.28, h * 0.085, 0, Math.PI * 2); ctx.fill();
  for (let r = 0; r < 4; r++) {
    ctx.beginPath(); ctx.moveTo(0, h);
    for (let x = 0; x <= w; x += w / 24) {
      ctx.lineTo(x, h * (0.56 + r * 0.1) + Math.sin(x * 0.025 + t * (1.2 + r * 0.3) + r) * h * 0.032);
    }
    ctx.lineTo(w, h); ctx.fillStyle = `rgba(18,52,92,${0.48 + r * 0.14})`; ctx.fill();
  }
  const cx = w * 0.5, cy = h * 0.52, R = Math.min(w, h) * 0.28;
  ctx.save(); ctx.translate(cx, cy);
  ctx.strokeStyle = "#d9af5e"; ctx.lineWidth = Math.max(3, h * 0.026);
  ctx.beginPath(); ctx.ellipse(0, 0, R * 1.15, R * 0.42, st.smx * 0.2 + Math.sin(t) * 0.08, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = "rgba(180,228,255,0.16)"; ctx.strokeStyle = "rgba(220,245,255,0.72)"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  const needleAng = st.hovered ? Math.atan2(st.smy, st.smx) : Math.sin(t * 1.1) * 0.7 - 0.5;
  ctx.rotate(needleAng);
  ctx.fillStyle = "#e02b24"; ctx.beginPath(); ctx.moveTo(R * 0.8, 0); ctx.lineTo(-R * 0.12, -R * 0.14); ctx.lineTo(-R * 0.12, R * 0.14); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#f2dfb0"; ctx.beginPath(); ctx.moveTo(-R * 0.7, 0); ctx.lineTo(R * 0.12, -R * 0.12); ctx.lineTo(R * 0.12, R * 0.12); ctx.closePath(); ctx.fill();
  ctx.restore();
});

mountGLPair("wgLiveBuilder", "labLiveBuilder", "builder");
mountGLPair("wgLiveMonk", "labLiveMonk", "monk");
mountGLPair("wgLiveGear", "labLiveGear", "gear");
