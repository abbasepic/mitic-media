import { useEffect, useRef } from 'react';
import { AbsoluteFill, continueRender, delayRender } from 'remotion';
// @ts-ignore — vendored three.js r160 (MIT)
import * as THREE from '../vendor/three.module.min.js';

/* ---------------- world layout ---------------- */
export const COLS = [-4.2, 0, 4.2];
export const ROWS = [-8, -4.5, -1, 2.5, 6];
export const FOCUS = { x: 0, z: -1 }; // the table the story follows ("میز ۵")
const SHIRTS = ['#d9473b', '#e8b928', '#3a7bd5', '#43a36b', '#8a55c9', '#e07b39', '#2fb3b0', '#c94f8a', '#f2f2f2', '#5b6bd6'];
const GOLD = '#F2B33D';

type Cam = { t: number; p: number[]; l: number[]; fov?: number };
// camera keyframes in SOURCE seconds (pairs of keys 0.02 s apart make a cut)
const CAMS: Cam[] = [
  { t: 0, p: [-1.6, 13.6, 15.6], l: [0.4, 0, -4.4] },
  { t: 3.2, p: [-1.4, 12.9, 14.6], l: [0.4, 0, -4.4] },
  { t: 8.65, p: [-1.2, 12.0, 13.4], l: [0.4, 0, -4.4] },
  { t: 8.67, p: [2.7, 4.2, 3.4], l: [0.2, 0.9, -1.2] },
  { t: 9.15, p: [2.4, 3.9, 3.1], l: [0.2, 0.9, -1.2] },
  { t: 9.17, p: [1.05, 3.6, 4.1], l: [-0.3, 0.9, -1.1] },
  { t: 18.35, p: [0.85, 3.4, 3.7], l: [-0.3, 0.9, -1.1] },
  { t: 18.37, p: [0, 8.6, 8.8], l: [0, 0, -5] },
  { t: 24.0, p: [0, 7.3, 7.8], l: [0, 0, -5] },
  { t: 24.02, p: [0.7, 3.1, 3.0], l: [0, 1.1, -0.9] },
  { t: 36.98, p: [0.9, 3.0, 3.2], l: [0, 1.1, -0.9] },
  { t: 37.0, p: [-2.2, 6.6, 4.6], l: [0.3, 0.6, -1.6] },
  { t: 41.0, p: [-1.6, 6.3, 5.0], l: [0.3, 0.6, -1.6] },
  { t: 41.02, p: [-3.4, 4.4, -3.4], l: [2.2, 2.6, -12] },
  { t: 43.2, p: [-2.9, 4.2, -4.4], l: [2.0, 2.7, -12] },
  { t: 46.0, p: [-2.7, 4.1, -4.8], l: [2.0, 2.7, -12] },
  { t: 46.02, p: [0.9, 3.0, 3.2], l: [0, 1.1, -0.9] },
  { t: 51.98, p: [1.0, 3.1, 3.4], l: [0, 1.1, -0.9] },
  { t: 52.0, p: [0.0, 2.8, -5.0], l: [0, 1.4, -11.5] },
  { t: 62.2, p: [0.0, 2.7, -5.6], l: [0, 1.4, -11.5] },
  { t: 62.22, p: [2.4, 7.4, 3.6], l: [0, 0, -1.6] },
  { t: 63.0, p: [2.0, 7.0, 3.2], l: [0, 0, -1.6] },
  { t: 63.02, p: [0.9, 3.0, 3.2], l: [0, 1.1, -0.9] },
  { t: 71.98, p: [1.0, 3.1, 3.4], l: [0, 1.1, -0.9] },
  { t: 72.0, p: [0, 10.0, 5.6], l: [0, 0, -3] },
  { t: 73.0, p: [0, 12.5, 6.6], l: [0, 0, -3] },
];
const ease = (x: number) => x * x * (3 - 2 * x);
const camAt = (t: number) => {
  let i = 0;
  while (i < CAMS.length - 1 && CAMS[i + 1].t <= t) i++;
  const a = CAMS[i], b = CAMS[Math.min(i + 1, CAMS.length - 1)];
  const k = b.t > a.t ? ease(Math.min(1, Math.max(0, (t - a.t) / (b.t - a.t)))) : 0;
  const mix = (u: number[], v: number[]) => u.map((x, j) => x + (v[j] - x) * k);
  return { p: mix(a.p, b.p), l: mix(a.l, b.l) };
};

const PCAM = new THREE.PerspectiveCamera(42, 1080 / 1920, 0.1, 120);
/** screen position (px) of a world point at source time t */
export const project = (t: number, p: number[]) => {
  const c = camAt(t); PCAM.position.set(c.p[0], c.p[1], c.p[2]); PCAM.lookAt(c.l[0], c.l[1], c.l[2]); PCAM.updateMatrixWorld(); PCAM.updateProjectionMatrix();
  const v = new THREE.Vector3(p[0], p[1], p[2]).project(PCAM); return { x: (v.x + 1) * 540, y: (1 - v.y) * 960 };
};

/* ---------------- builders ---------------- */
type W = { renderer: any; scene: any; camera: any; gray: any[]; rings: any[]; qrs: any[]; waiter: any; focusGuest: any; walkers: any[] };
let WORLD: W | null = null;

const woodTexture = () => {
  const c = document.createElement('canvas'); c.width = 512; c.height = 512;
  const g = c.getContext('2d')!;
  for (let i = 0; i < 16; i++) {
    g.fillStyle = ['#6e3527', '#5e2c21', '#743a2b', '#663024'][i % 4];
    g.fillRect(0, i * 32, 512, 32);
    g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(0, i * 32, 512, 2);
    for (let j = 0; j < 3; j++) { g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(((i * 97 + j * 173) % 512), i * 32, 2, 32); }
  }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 3); t.rotation = Math.PI / 2;
  t.colorSpace = THREE.SRGBColorSpace; return t;
};
const person = (shirt: string, hair = '#2b201b', seated = true) => {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.34, seated ? 0.32 : 0.7, 6, 16), new THREE.MeshStandardMaterial({ color: shirt, roughness: 0.7 }));
  body.position.y = seated ? 0.95 : 0.95; body.castShadow = true; g.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.3, 24, 16), new THREE.MeshStandardMaterial({ color: hair, roughness: 0.8 }));
  head.position.y = seated ? 1.62 : 1.85; head.castShadow = true; g.add(head);
  (g as any).mats = [body.material, head.material]; g.scale.setScalar(0.8); return g;
};
const chair = (mat: any) => {
  const g = new THREE.Group();
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.08, 0.6), mat); seat.position.y = 0.55; g.add(seat);
  const back = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.6, 0.08), mat); back.position.set(0, 0.86, 0.28); g.add(back);
  for (const [x, z] of [[-0.25, -0.25], [0.25, -0.25], [-0.25, 0.25], [0.25, 0.25]]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.55, 0.05), mat); leg.position.set(x, 0.27, z); g.add(leg);
  }
  g.traverse((o: any) => { if (o.isMesh) o.castShadow = true; }); return g;
};

const build = (canvas: HTMLCanvasElement): W => {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
  renderer.setSize(1080, 1920, false); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#0d1030'); scene.fog = new THREE.Fog('#0d1030', 22, 40);
  const camera = new THREE.PerspectiveCamera(42, 1080 / 1920, 0.1, 120);
  scene.add(new THREE.HemisphereLight('#c9d3ff', '#3a2016', 1.25));
  const sun = new THREE.DirectionalLight('#fff2dd', 2.2); sun.position.set(6, 14, 6); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -16, near: 1, far: 40 }); sun.shadow.bias = -0.0005;
  scene.add(sun);
  // floor + walls
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 34), new THREE.MeshStandardMaterial({ map: woodTexture(), roughness: 0.85 }));
  floor.rotation.x = -Math.PI / 2; floor.position.z = -1; floor.receiveShadow = true; scene.add(floor);
  const wallM = new THREE.MeshStandardMaterial({ color: '#171a45', roughness: 0.9 });
  const back = new THREE.Mesh(new THREE.BoxGeometry(30, 7, 0.3), wallM); back.position.set(0, 3.5, -13.2); back.receiveShadow = true; scene.add(back);
  // counter (kitchen pass)
  const ctr = new THREE.Mesh(new THREE.BoxGeometry(18, 1.15, 1.2), new THREE.MeshStandardMaterial({ color: '#232657', roughness: 0.6 }));
  ctr.position.set(0, 0.58, -11.5); ctr.castShadow = ctr.receiveShadow = true; scene.add(ctr);
  const strip = new THREE.Mesh(new THREE.BoxGeometry(18, 0.32, 0.05), new THREE.MeshStandardMaterial({ color: '#2b3fb0', emissive: '#1c2a80', emissiveIntensity: 0.6 }));
  strip.position.set(0, 0.75, -10.88); scene.add(strip);
  const top = new THREE.Mesh(new THREE.BoxGeometry(18.2, 0.08, 1.35), new THREE.MeshStandardMaterial({ color: '#cfcbd6', roughness: 0.4 }));
  top.position.set(0, 1.2, -11.5); top.receiveShadow = true; scene.add(top);
  const foods = ['#c9432e', '#8fbf4a', '#e7a93a', '#d65a2b', '#f1e6c8'];
  for (let i = 0; i < 12; i++) {
    const x = -7.6 + i * 1.38;
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.22, 0.04, 24), new THREE.MeshStandardMaterial({ color: '#f3f1ec' }));
    plate.position.set(x, 1.27, -11.4); scene.add(plate);
    const fd = new THREE.Mesh(new THREE.SphereGeometry(0.15, 16, 10), new THREE.MeshStandardMaterial({ color: foods[i % 5], roughness: 0.6 }));
    fd.scale.y = 0.55; fd.position.set(x, 1.33, -11.4); scene.add(fd);
  }
  // chefs behind the pass
  for (let i = 0; i < 4; i++) {
    const c = person('#f4f4f4', '#e8c39e', false); c.position.set(-5 + i * 3.3, 0, -12.5); scene.add(c);
    const hat = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.22, 0.32, 18), new THREE.MeshStandardMaterial({ color: '#ffffff' }));
    hat.position.set(-5 + i * 3.3, 1.84, -12.5); scene.add(hat);
  }
  // pendant lamps over the pass
  for (let i = 0; i < 6; i++) {
    const x = -6.5 + i * 2.6;
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 2.2, 6), new THREE.MeshBasicMaterial({ color: '#111' })); cord.position.set(x, 5.2, -10.6); scene.add(cord);
    const shade = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.36, 20, 1, true), new THREE.MeshStandardMaterial({ color: '#15151a', side: THREE.DoubleSide })); shade.position.set(x, 4.0, -10.6); scene.add(shade);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 8), new THREE.MeshBasicMaterial({ color: '#ffe6b0' })); bulb.position.set(x, 3.85, -10.6); scene.add(bulb);
    const pl = new THREE.PointLight('#ffd9a0', 6, 6, 2); pl.position.set(x, 3.7, -10.6); scene.add(pl);
  }
  // kitchen screen on the wall
  const scr = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.8, 0.08), new THREE.MeshStandardMaterial({ color: '#0b0d1c', emissive: '#2a3570', emissiveIntensity: 1.0 }));
  scr.position.set(3.2, 3.3, -13.0); scr.visible = false; scene.add(scr);

  const gray: any[] = []; const rings: any[] = []; const qrs: any[] = [];
  const tableM = new THREE.MeshStandardMaterial({ color: '#f2efe9', roughness: 0.5 });
  const chairM = new THREE.MeshStandardMaterial({ color: '#b3312b', roughness: 0.7 }); (chairM as any).base = new THREE.Color('#b3312b'); gray.push(chairM);
  let k = 0; let focusGuest: any = null;
  for (const x of COLS) for (const z of ROWS) {
    const t = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 0.08, 48), tableM); t.position.set(x, 1.05, z); t.castShadow = t.receiveShadow = true; scene.add(t);
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.35, 1.0, 16), new THREE.MeshStandardMaterial({ color: '#d9d6d0' })); ped.position.set(x, 0.5, z); scene.add(ped);
    const seats = [[0, 1.3, 0], [0, -1.3, Math.PI], [1.3, 0, Math.PI / 2], [-1.3, 0, -Math.PI / 2]];
    seats.forEach(([dx, dz, ry], s) => {
      const c = chair(chairM); c.position.set(x + dx, 0, z + dz); c.rotation.y = ry; scene.add(c);
      const occupied = (k * 7 + s * 3) % 5 < 3 || (x === FOCUS.x && z === FOCUS.z && s === 0);
      if (occupied) {
        const p = person(SHIRTS[(k * 3 + s) % SHIRTS.length], s % 3 === 2 ? '#3a2a20' : '#1f1916');
        p.position.set(x + dx * 0.92, 0, z + dz * 0.92); p.rotation.y = ry; scene.add(p);
        (p as any).mats.forEach((m: any) => { m.base = m.color.clone(); gray.push(m); });
        if (x === FOCUS.x && z === FOCUS.z && s === 0) focusGuest = p;
      }
    });
    const ring = new THREE.Mesh(new THREE.RingGeometry(1.1, 1.26, 64), new THREE.MeshBasicMaterial({ color: GOLD, transparent: true, opacity: 0, side: THREE.DoubleSide }));
    ring.rotation.x = -Math.PI / 2; ring.position.set(x, 1.1, z); scene.add(ring); (ring as any).order = k; rings.push(ring);
    const q = new THREE.Group();
    const stand = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.46, 0.06), new THREE.MeshStandardMaterial({ color: '#1b1b22' })); stand.position.y = 0.23; q.add(stand);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.26), new THREE.MeshBasicMaterial({ color: '#f5f5f5' })); face.position.set(0, 0.27, 0.035); q.add(face);
    const code = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.16), new THREE.MeshBasicMaterial({ color: '#111' })); code.position.set(0, 0.27, 0.037); q.add(code);
    q.position.set(x, 1.09, z + 0.35); q.scale.setScalar(0.0001); scene.add(q); (q as any).order = k; qrs.push(q);
    k++;
  }
  const waiter = person('#f6f6f6', '#111', false);
  const vest = new THREE.Mesh(new THREE.CapsuleGeometry(0.355, 0.3, 6, 16), new THREE.MeshStandardMaterial({ color: '#16161c' })); vest.position.y = 1.05; waiter.add(vest);
  const tray = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.03, 24), new THREE.MeshStandardMaterial({ color: '#2a2a30' })); tray.position.set(0.45, 1.55, 0); waiter.add(tray);
  scene.add(waiter);
  const walkers: any[] = [];
  for (let i = 0; i < 2; i++) { const w = person(SHIRTS[i * 3 + 4], '#111', false); scene.add(w); walkers.push(w); }
  return { renderer, scene, camera, gray, rings, qrs, waiter, focusGuest, walkers };
};

/* ---------------- per-frame state (source seconds) ---------------- */
const clamp = (x: number) => Math.min(1, Math.max(0, x));
const pop = (t: number, at: number) => { const x = clamp((t - at) / 0.35); return x <= 0 ? 0.0001 : 1 + 0.25 * Math.sin(x * Math.PI) * (1 - x); };
const update = (w: W, t: number) => {
  const c = camAt(t);
  w.camera.position.set(c.p[0], c.p[1], c.p[2]); w.camera.lookAt(c.l[0], c.l[1], c.l[2]); w.camera.updateProjectionMatrix();
  // traditional = desaturated people/chairs (9.2–18.35)
  const g = t >= 9.17 && t < 18.37 ? 1 : 0;
  const grayC = new THREE.Color('#8d8f97');
  w.gray.forEach((m) => m.color.copy(m.base).lerp(grayC, g * 0.85));
  // gold rings pulse 18.8–20.8 then flash per table when the QR stands appear
  w.rings.forEach((r) => {
    const a = t > 18.8 && t < 21 ? 0.55 + 0.45 * Math.sin((t - 18.8) * 6 + r.order) : t >= 21.6 && t < 23.9 ? clamp(1 - Math.abs(t - (21.8 + r.order * 0.11)) * 2.5) : 0;
    r.material.opacity = a; const s = 1 + 0.06 * Math.sin(t * 5 + r.order); r.scale.set(s, s, s);
  });
  const qrOn = t >= 21.7;
  w.qrs.forEach((q) => q.scale.setScalar(qrOn ? pop(t, 21.75 + q.order * 0.11) : 0.0001));
  // waiter walks only in the aisle (x = -2.1), never through tables
  const AISLE = 2.1;
  const pingpong = (u: number) => { const f = u - Math.floor(u); return f < 0.5 ? f * 2 : 2 - f * 2; };
  const bob = (wk: any, sp: number) => { wk.position.y = Math.abs(Math.sin(t * sp)) * 0.06; wk.rotation.z = Math.sin(t * sp) * 0.05; };
  if (t < 18.37) {
    const u = ease(pingpong(t / 9)); w.waiter.visible = false;
    w.waiter.position.set(-AISLE, 0, -3.2 + u * 4.0); w.waiter.rotation.y = 0; bob(w.waiter, 7);
  } else { w.waiter.visible = false; }
  if (false) {
    w.waiter.visible = true;
    const k1 = ease(clamp((t - 37.9) / 1.4)), k2 = ease(clamp((t - 39.3) / 0.8));
    w.waiter.position.set(-AISLE + 1.2 * k2, 0, -4.5 + 5.4 * k1); w.waiter.rotation.y = 0;
    if (t < 40.1) bob(w.waiter, 7); else { w.waiter.position.y = 0; w.waiter.rotation.z = 0; }
  }
  // diners walking in the two aisles, turning at the ends; hidden when too close to the camera
  const cp = w.camera.position;
  w.walkers.forEach((wk: any, i: number) => {
    const x = i === 0 ? AISLE : -AISLE;
    const u = ease(pingpong(t / 14 + i * 0.37));
    wk.position.set(x, 0, -9.6 + u * 16.6); bob(wk, 6 + i);
    const d = Math.hypot(wk.position.x - cp.x, wk.position.z - cp.z);
    wk.visible = d > 3.2 && cp.y > 7;
  });
  w.waiter.visible = w.waiter.visible && Math.hypot(w.waiter.position.x - cp.x, w.waiter.position.z - cp.z) > 3.5;
  w.renderer.render(w.scene, w.camera);
};

export const Hall3D: React.FC<{ t: number; blur?: number; opacity?: number }> = ({ t, blur = 0, opacity = 1 }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const h = delayRender('hall3d');
    if (!WORLD || WORLD.renderer.domElement !== ref.current) { if (WORLD) { try { WORLD.renderer.dispose(); WORLD.renderer.forceContextLoss(); } catch (e) {} } WORLD = build(ref.current!); }
    update(WORLD, t);
    continueRender(h);
  }, [t]);
  return (
    <AbsoluteFill style={{ opacity }}>
      <canvas ref={ref} width={1080} height={1920} style={{ width: 1080, height: 1920, filter: blur ? `blur(${blur}px) brightness(.8)` : undefined, transform: blur ? 'scale(1.04)' : undefined }} />
    </AbsoluteFill>
  );
};
