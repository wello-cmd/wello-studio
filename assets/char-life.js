// Shared facial-reaction & utility module for rigged Meshy characters (v5).
// Drives REAL Blender shape-key morph targets via critically-damped springs:
//   - char_eyelids mesh (auto-hidden whenever eye morphs sum < 0.025): Blink, BlinkL, BlinkR, HappyEyes
//   - main character mesh: Smile, BrowRaise, Surprised, Angry, Smirk, JawOpen
// Falls back cleanly to a minimal no-op controller when a mesh has no morph targets.
import * as THREE from "three";

const _wpQ = new THREE.Quaternion();
const _dQ = new THREE.Quaternion();
const _vX = new THREE.Vector3(1, 0, 0);
const _vY = new THREE.Vector3(0, 1, 0);
const _vZ = new THREE.Vector3(0, 0, 1);

export function rotateBoneWorld(bone, worldAxis, angleRad) {
  if (!bone || !bone.parent || Math.abs(angleRad) < 1e-5) return;
  bone.parent.getWorldQuaternion(_wpQ);
  _dQ.setFromAxisAngle(worldAxis, angleRad);
  bone.quaternion.premultiply(_wpQ).premultiply(_dQ).premultiply(_wpQ.invert());
}

export function snapshotRest(root) {
  const rest = [];
  root.traverse(o => {
    if (o.isBone) rest.push({ b: o, p: o.position.clone(), q: o.quaternion.clone(), s: o.scale.clone() });
  });
  return rest;
}

export function restoreRest(rest) {
  for (let i = 0; i < rest.length; i++) {
    const r = rest[i];
    r.b.position.copy(r.p);
    r.b.quaternion.copy(r.q);
    r.b.scale.copy(r.s);
  }
}

export function findBone(root, name) {
  let found = null;
  root.traverse(o => {
    if (o.isBone && o.name.replace(":", "") === name) found = o;
  });
  return found;
}

const MORPH_KEYS = [
  "blink", "blinkL", "blinkR", "happyEyes",
  "smile", "browRaise", "surprised", "angry", "smirk", "jawOpen"
];

const EYE_KEYS = new Set(["blink", "blinkL", "blinkR", "happyEyes"]);

const MORPH_ALIASES = {
  blink: "blink",
  blinkl: "blinkL",
  blinkr: "blinkR",
  happyeyes: "happyEyes",
  smile: "smile",
  browraise: "browRaise",
  surprised: "surprised",
  angry: "angry",
  smirk: "smirk",
  jawopen: "jawOpen"
};

const VALID_EXPRS = new Set(["neutral", "smile", "laugh", "wink", "surprised", "focused"]);

const clamp01 = v => (v < 0 ? 0 : v > 1 ? 1 : v);
const smooth01 = v => {
  const x = clamp01(v);
  return x * x * (3 - 2 * x);
};

// Exact critically-damped spring step — silky organic motion, zero overshoot/instability.
function stepSpring(cur, vel, target, omega, dt) {
  const x = cur - target;
  const e = Math.exp(-omega * dt);
  const tmp = vel + omega * x;
  const nextPos = target + (x + tmp * dt) * e;
  const nextVel = (vel - omega * tmp * dt) * e;
  return [clamp01(nextPos), nextVel];
}

function isEyelidMesh(mesh) {
  const nm = (mesh.name || "").toLowerCase();
  const pnm = (mesh.parent?.name || "").toLowerCase();
  if (nm.includes("eyelid") || pnm.includes("eyelid")) return true;
  const keys = Object.keys(mesh.morphTargetDictionary || {});
  return keys.length > 0 && keys.every(k => EYE_KEYS.has(MORPH_ALIASES[k.toLowerCase()]));
}

function collectMorphs(root) {
  const morphs = {};
  for (const k of MORPH_KEYS) morphs[k] = [];
  const eyelidMeshes = new Set();

  root.traverse(o => {
    if (!o.isMesh || !o.morphTargetDictionary || !o.morphTargetInfluences) return;
    const isLid = isEyelidMesh(o);
    let matchedAny = false;
    for (const [rawName, idx] of Object.entries(o.morphTargetDictionary)) {
      const canon = MORPH_ALIASES[rawName.toLowerCase()];
      if (!canon) continue;
      morphs[canon].push({ mesh: o, idx, influences: o.morphTargetInfluences });
      matchedAny = true;
    }
    if (isLid && matchedAny) {
      o.castShadow = false;
      o.visible = false;
      eyelidMeshes.add(o);
    }
  });

  const hasMorphs = MORPH_KEYS.some(k => morphs[k].length > 0);
  return { morphs, eyelidMeshes: Array.from(eyelidMeshes), hasMorphs };
}

function applyWeight(targets, value) {
  for (let i = 0; i < targets.length; i++) {
    targets[i].influences[targets[i].idx] = value;
  }
}

// Attaches real Blender shape-key facial life to a loaded GLTF character root.
// Supports both attachFaceLife(root, opts) and legacy attachFaceLife(root, bHead, opts).
export function attachFaceLife(root, optsOrHead = {}, maybeCfg = {}) {
  const opts = optsOrHead && optsOrHead.isBone ? (maybeCfg || {}) : (optsOrHead || {});
  const { morphs, eyelidMeshes, hasMorphs } = root
    ? collectMorphs(root)
    : { morphs: {}, eyelidMeshes: [], hasMorphs: false };

  let baseExpr = VALID_EXPRS.has(opts.defaultExpression) ? opts.defaultExpression : "neutral";
  let activeExpr = baseExpr;
  let tempExpr = null;
  let tempTimer = 0;
  let winkSide = opts.winkSide === "blinkR" ? "blinkR" : "blinkL";
  let winkToggle = false;

  const setExprState = (name, duration = 0) => {
    const clean = VALID_EXPRS.has(name) ? name : "neutral";
    if (clean === "wink") {
      winkSide = winkToggle ? "blinkR" : "blinkL";
      winkToggle = !winkToggle;
    }
    if (duration > 0) {
      tempExpr = clean;
      tempTimer = Math.max(tempTimer, duration);
      activeExpr = clean;
    } else {
      tempExpr = null;
      tempTimer = 0;
      baseExpr = clean;
      activeExpr = clean;
    }
  };

  if (!hasMorphs) {
    // Minimal safe no-op fallback when GLB carries no facial morph targets.
    return {
      hasMorphs: false,
      morphs,
      weights: {},
      setExpression: setExprState,
      getExpression: () => activeExpr,
      setBaseExpression(name) {
        const clean = VALID_EXPRS.has(name) ? name : "neutral";
        baseExpr = clean;
        if (!tempExpr) activeExpr = clean;
      },
      triggerLaugh(dur = 1.6) { setExprState("laugh", dur); },
      triggerBlink() {},
      update(dt, t, smilingBoost = 0) {
        if (tempTimer > 0) {
          tempTimer = Math.max(0, tempTimer - dt);
          if (tempTimer === 0) { tempExpr = null; activeExpr = baseExpr; }
        }
        const joy = activeExpr === "laugh" ? 1 : activeExpr === "smile" ? 0.95 : clamp01(smilingBoost);
        const laughBounce = activeExpr === "laugh" ? Math.sin(t * 13.5) * 0.04 : 0;
        return { joy, laughBounce, expression: activeExpr, hasMorphs: false };
      }
    };
  }

  const weights = {};
  const velocities = {};
  for (const k of MORPH_KEYS) {
    weights[k] = 0;
    velocities[k] = 0;
  }

  let blinkWait = 1.8 + Math.random() * 2.4;
  let blinkP = -1;
  let doubleNext = false;

  const evalBlinkCurve = p => {
    if (p < 0 || p > 1) return 0;
    if (p < 0.36) return smooth01(p / 0.36);
    if (p < 0.56) return 1.0;
    return smooth01(1.0 - (p - 0.56) / 0.44);
  };

  return {
    hasMorphs: true,
    morphs,
    weights,
    setExpression: setExprState,
    getExpression: () => activeExpr,
    setBaseExpression(name) {
      const clean = VALID_EXPRS.has(name) ? name : "neutral";
      baseExpr = clean;
      if (!tempExpr) activeExpr = clean;
    },
    triggerLaugh(dur = 1.6) {
      setExprState("laugh", dur);
    },
    triggerBlink() {
      if (blinkP < 0) blinkP = 0;
    },
    update(dt, t, smilingBoost = 0) {
      if (tempTimer > 0) {
        tempTimer = Math.max(0, tempTimer - dt);
        if (tempTimer === 0) {
          tempExpr = null;
          activeExpr = baseExpr;
        }
      }

      // Snappier natural ~130ms periodic blink (with occasional double blink)
      let blinkRaw = 0;
      if (blinkP >= 0) {
        blinkP += dt / 0.13;
        if (blinkP <= 1.0) {
          blinkRaw = evalBlinkCurve(blinkP);
        } else {
          blinkP = -1;
          blinkWait = doubleNext ? 0.18 : (2.6 + Math.random() * 3.0);
          doubleNext = !doubleNext && Math.random() < 0.22;
        }
      } else {
        blinkWait -= dt;
        if (blinkWait <= 0) blinkP = 0;
      }

      // Build target weights for active expression
      const targets = {
        blink: 0, blinkL: 0, blinkR: 0, happyEyes: 0,
        smile: 0, browRaise: 0, surprised: 0, angry: 0, smirk: 0, jawOpen: 0
      };

      const expr = activeExpr;
      const microSmile = 0.05 + 0.05 * Math.sin(t * 0.72);
      const microBrow = Math.max(0, 0.04 + 0.05 * Math.sin(t * 0.43 + 1.1));

      if (expr === "smile") {
        // Warm, subtle natural smile (no stretched cheeks or stacked brows)
        targets.smile = 0.52;
        targets.browRaise = 0.12;
        targets.happyEyes = blinkRaw * 0.85;
      } else if (expr === "laugh") {
        // Joyful laugh restrained so lids and mouth never look rubbery
        targets.happyEyes = 0.92;
        targets.smile = 0.62;
        targets.browRaise = 0.10 + 0.05 * Math.sin(t * 6.0);
        targets.jawOpen = 0.28 + 0.16 * Math.sin(t * 11.5); // 0.12 .. 0.44
      } else if (expr === "wink") {
        targets[winkSide] = 0.92;
        targets.smirk = 0.48;
        targets.browRaise = 0.14;
      } else if (expr === "surprised") {
        // Keep surprised SEPARATE from browRaise so brows never shoot into hairline!
        targets.surprised = 0.52;
        targets.browRaise = 0.0;
        targets.jawOpen = 0.26;
      } else if (expr === "focused") {
        // Calm determined brow (no exaggerated angry cartoon scowl)
        targets.angry = 0.45;
        targets.blink = blinkRaw;
      } else {
        // neutral: pure open eyes + crisp natural 130ms blinks + gentle living warmth
        targets.blink = blinkRaw;
        targets.smile = Math.max(clamp01(smilingBoost) * 0.50, microSmile * 0.7);
        targets.browRaise = Math.max(clamp01(smilingBoost) * 0.12, microBrow * 0.5);
      }

      // Smoothly drive every morph target with a stable critically-damped spring
      for (let i = 0; i < MORPH_KEYS.length; i++) {
        const k = MORPH_KEYS[i];
        if (k === "blink" && (expr === "neutral" || expr === "focused")) {
          // Preserve crisp 160ms blink peak timing without laggy damping
          weights[k] = targets[k];
          velocities[k] = 0;
        } else {
          const omega = EYE_KEYS.has(k) ? 22 : k === "jawOpen" && expr === "laugh" ? 26 : 13;
          const [p, v] = stepSpring(weights[k], velocities[k], targets[k], omega, dt);
          weights[k] = p;
          velocities[k] = v;
        }
        if (morphs[k].length) applyWeight(morphs[k], weights[k]);
      }

      // Keep open eyes 100% pure: hide char_eyelids whenever eye morphs sum < 0.04
      const eyeSum = weights.blink + weights.blinkL + weights.blinkR + weights.happyEyes;
      const showLids = eyeSum >= 0.04;
      for (let i = 0; i < eyelidMeshes.length; i++) {
        eyelidMeshes[i].visible = showLids;
      }

      const joy = clamp01(Math.max(weights.smile, weights.happyEyes, smilingBoost * 0.8));
      const laughBounce = expr === "laugh" ? Math.sin(t * 13.5) * 0.045 : 0;
      return { joy, laughBounce, expression: expr, hasMorphs: true };
    }
  };
}

// Legacy procedural helpers retained for optional standalone callers.
export function applyFriendlyWave(bRShoulder, bRArm, bRFore, t, w) {
  if (w <= 0.001) return;
  rotateBoneWorld(bRShoulder, _vZ, -0.26 * w);
  rotateBoneWorld(bRArm, _vZ, -0.58 * w);
  rotateBoneWorld(bRArm, _vX, -0.32 * w);
  rotateBoneWorld(bRFore, _vX, -0.92 * w);
  rotateBoneWorld(bRFore, _vZ, (-0.18 + Math.sin(t * 11.0) * 0.24) * w);
}

export function applyProceduralWalk(holder, bones, t, baseY = 0) {
  const ph = t * 5.6;
  const s = Math.sin(ph);
  const c = Math.cos(ph);
  holder.position.y = baseY + Math.abs(s) * 0.032;
  if (bones.bHips) rotateBoneWorld(bones.bHips, _vY, s * 0.09);
  if (bones.bSpine) {
    rotateBoneWorld(bones.bSpine, _vY, -s * 0.11);
    rotateBoneWorld(bones.bSpine, _vX, 0.05);
  }
  if (bones.bLUpLeg) rotateBoneWorld(bones.bLUpLeg, _vX, -s * 0.42);
  if (bones.bRUpLeg) rotateBoneWorld(bones.bRUpLeg, _vX, s * 0.42);
  if (bones.bLLeg) rotateBoneWorld(bones.bLLeg, _vX, Math.max(0, c * 0.52 + 0.14));
  if (bones.bRLeg) rotateBoneWorld(bones.bRLeg, _vX, Math.max(0, -c * 0.52 + 0.14));
  if (bones.bRArm) {
    rotateBoneWorld(bones.bRArm, _vZ, 0.30);
    rotateBoneWorld(bones.bRArm, _vX, -s * 0.40);
  }
  if (bones.bLArm) {
    rotateBoneWorld(bones.bLArm, _vZ, -0.30);
    rotateBoneWorld(bones.bLArm, _vX, s * 0.40);
  }
  if (bones.bRFore) rotateBoneWorld(bones.bRFore, _vX, -0.24 - Math.max(0, s * 0.24));
  if (bones.bLFore) rotateBoneWorld(bones.bLFore, _vX, -0.24 - Math.max(0, -s * 0.24));
}

export { _vX, _vY, _vZ };
