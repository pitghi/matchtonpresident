// Moteur des vidéos promo d'app (HyperFrames, vertical 1080×1920, 30 i/s).
// Un téléphone en 3D qui flotte, les vrais écrans de l'app, des éléments qui sortent de l'écran et se
// tournent vers la caméra, des taps, une voix off sur laquelle tout le film se recale, des effets, une
// musique baissée sous la voix, et trois contrôles de cadrage à chaque build.
// Rien ici n'est propre à une app : la scène (build.mjs) décrit le film et appelle ces fonctions.
// Mode d'emploi : references/moteur.md du skill video-promo-app.
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

export const r2 = (v) => Math.round(v * 100) / 100;
export const r3 = (v) => Math.round(v * 1000) / 1000;
export const r4 = (v) => Math.round(v * 10000) / 10000;
export const lerp = (a, b, u) => a + (b - a) * u;
export const mixHex = (h1, h2, u) => '#' + [1, 3, 5].map((i) => Math.round(lerp(parseInt(h1.slice(i, i + 2), 16), parseInt(h2.slice(i, i + 2), 16), u)).toString(16).padStart(2, '0')).join('').toUpperCase();
const rgbOf = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)).join(',');
export const rgba = (hex, a) => `rgba(${rgbOf(hex)},${a})`;

// ── 3D : matrices ──────────────────────────────────────────────────────────
const DEG = Math.PI / 180;
const mmul = (A, B) => A.map((row) => [0, 1, 2].map((j) => row[0] * B[0][j] + row[1] * B[1][j] + row[2] * B[2][j]));
const mvec = (A, v) => A.map((row) => row[0] * v[0] + row[1] * v[1] + row[2] * v[2]);
const mT = (A) => [0, 1, 2].map((i) => [A[0][i], A[1][i], A[2][i]]);
const Rx = (a) => { const c = Math.cos(a * DEG), s = Math.sin(a * DEG); return [[1, 0, 0], [0, c, -s], [0, s, c]]; };
const Ry = (b) => { const c = Math.cos(b * DEG), s = Math.sin(b * DEG); return [[c, 0, s], [0, 1, 0], [-s, 0, c]]; };
const Rz = (g) => { const c = Math.cos(g * DEG), s = Math.sin(g * DEG); return [[c, -s, 0], [s, c, 0], [0, 0, 1]]; };
// #pose (x, y, scale, rotationX) > #pose-y (rotationY) > #pose-z (rotation) : le téléphone tourne d'abord dans
// son plan, puis bascule en arrière, puis pivote — l'ordre qui donne le look isométrique.
const rotPose = (p) => mmul(mmul(Rx(p.a), Ry(p.b)), Rz(p.c));
const rotCard = (L) => mmul(mmul(Rz(L.c), Ry(L.b)), Rx(L.a)); // GSAP sur un seul élément : rotate · rotateY · rotateX
const p2io = (u) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2);
const p3o = (u) => 1 - Math.pow(1 - u, 3);
const sio = (u) => -(Math.cos(Math.PI * u) - 1) / 2;

// Réglages validés par l'utilisateur sur la vidéo Maurice (v5) : à garder tant qu'on n'a pas de retour contraire.
export const DEFAULTS = {
  width: 1080,
  height: 1920,
  lang: 'fr',
  screen: { w: 920, h: 2000 }, // taille des captures préparées (px)
  // k : réduction écran → cadre (l'écran fait ~1240 px de haut à l'image) ; top : haut de l'écran à plat ;
  // island / homebar : [x, y, l, h] en px de capture (null pour les masquer, ex. Android).
  phone: { k: null, bezel: 14, radius: 78, top: 590, island: [315, 25, 290, 85], homebar: [306, 1969, 308, 12] },
  stageDY: -95, // toute la scène 3D remonte : le bas de l'image est recouvert par Instagram
  perspective: 2600,
  entry: { a: 40, b: -4, c: -24, x: 0, y: 170, s: 0.95 }, // à l'ouverture il est presque couché, et se redresse
  poseBase: { y: -30 },
  floats: [['fy', 'y', 16, 1.6], ['fra', 'rotationX', 1.6, 2.2], ['frb', 'rotationY', 2.2, 2.8]],
  zLift: 220, // profondeur (px vers la caméra) des éléments sortis
  kp: 1.06, // grossissement commun des éléments sortis
  titles: { center: 292, lh: 72, slh: 50, gap: 10, size: 64, ssize: 40, css: '' },
  mix: 0.87, // gain global (≈ −1,2 dB) : le mix tombe dans −16…−14 LUFS
  music: { level: 0.5, duck: 0.4, offset: 0 }, // musique à ≈ −13 LUFS : ~11 dB sous la voix quand elle parle
  icon: { mask: 'assets/img/logo-mask.png', size: 0.712, bg: '#FAFAFA', base: '#E7E1DC', fill: '#0A0A0A' },
};

export function createFilm(cfg) {
  const ROOT = cfg.root;
  const mediaDur = (rel) => Number(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 "${path.join(ROOT, rel)}"`).toString().trim());
  const W = cfg.width ?? DEFAULTS.width;
  const H = cfg.height ?? DEFAULTS.height;
  const DUR = cfg.dur;
  const C = cfg.palette;
  const INK = rgbOf(C.foreground);

  // ── Géométrie du téléphone ───────────────────────────────────────────────
  const SCREEN = { ...DEFAULTS.screen, ...cfg.screen };
  const PH = { ...DEFAULTS.phone, ...cfg.phone };
  const k = PH.k ?? r4(1240 / SCREEN.h);
  const BEZ = PH.bezel;
  const SCR_W = SCREEN.w * k;
  const SCR_H = SCREEN.h * k;
  const SL = r2((W - SCR_W) / 2); // bord gauche de l'écran dans le cadre
  const STAGE_DY = cfg.stageDY ?? DEFAULTS.stageDY;
  const ST = PH.top + STAGE_DY; // bord haut de l'écran dans le cadre
  const SCR_R = PH.radius; // rayon des coins de l'écran (px cadre)
  const EDGE_N = 12; // tranches qui donnent l'épaisseur du boîtier
  const EDGE_STEP = 3.5;
  const fx = (sx) => SL + sx * k;
  const fy = (sy) => ST + sy * k;

  // ── 3D : perspective, poses du téléphone, flottement ────────────────────
  const PERSP = cfg.perspective ?? DEFAULTS.perspective;
  const O3 = [W / 2, r2(PH.top + SCR_H / 2) + STAGE_DY]; // centre du téléphone : origine des rotations et de la perspective
  const aboutO = (M, q) => { const v = mvec(M, [q[0] - O3[0], q[1] - O3[1], q[2]]); return [O3[0] + v[0], O3[1] + v[1], v[2]]; };
  const project = ([x, y, z]) => [O3[0] + (x - O3[0]) * PERSP / (PERSP - z), O3[1] + (y - O3[1]) * PERSP / (PERSP - z)];
  const NEUTRAL = { a: 0, b: 0, c: 0, x: 0, y: 0, s: 1 };
  const ENTRY = { ...NEUTRAL, ...(cfg.entry ?? DEFAULTS.entry) };
  const BASE = { ...NEUTRAL, ...(cfg.poseBase ?? DEFAULTS.poseBase) };
  // [début, fin de la dérive, pose de départ, pose d'arrivée] — a: bascule (rotationX), b: pivot (rotationY),
  // c: rotation dans le plan, s: échelle, x/y: décalage.
  const POSES = cfg.poses.map(([t0, t1, S, E]) => [t0, t1, { ...BASE, ...S }, { ...BASE, ...E }]);
  const SETTLE = cfg.settle; // retour à plat avant la fin (ex. avant que le téléphone devienne l'icône)
  const mixP = (A, B, u) => Object.fromEntries(Object.keys(NEUTRAL).map((key) => [key, lerp(A[key], B[key], u)]));
  function poseAt(t) {
    if (t < POSES[0][0]) return mixP(ENTRY, POSES[0][2], p3o(Math.max(0, t) / POSES[0][0]));
    for (let i = 0; i < POSES.length; i++) {
      const [t0, t1, S, E] = POSES[i];
      if (t < t0) { const [, pt1, , pE] = POSES[i - 1]; return mixP(pE, S, p2io((t - pt1) / (t0 - pt1))); }
      if (t <= t1) return mixP(S, E, (t - t0) / (t1 - t0));
    }
    const lastE = POSES[POSES.length - 1][3];
    if (t < SETTLE[1]) return mixP(lastE, NEUTRAL, p2io(Math.max(0, t - SETTLE[0]) / (SETTLE[1] - SETTLE[0])));
    return NEUTRAL;
  }
  // Flottement : sinusoïdes en demi-périodes sine.inOut, ramenées à 0 pendant SETTLE.
  const FLOATS = cfg.floats ?? DEFAULTS.floats; // [élément, propriété, amplitude, demi-période]
  const floatSegs = FLOATS.map(([el, prop, A, half]) => {
    const segs = [];
    let t = 0, v = -A;
    while (t + half <= SETTLE[0]) { segs.push([t, half, v, -v]); t += half; v = -v; }
    segs.push([t, SETTLE[1] - t, v, 0]);
    return { el, prop, segs };
  });
  function floatAt(t) {
    const out = {};
    floatSegs.forEach(({ prop, segs }) => {
      let val = 0;
      for (const [t0, d, a, b] of segs) if (t >= t0 && t <= t0 + d) val = lerp(a, b, sio((t - t0) / d));
      out[prop] = val;
    });
    return out;
  }

  // ── Voix off et recalage ────────────────────────────────────────────────
  // Le film est écrit sur une voix « d'écriture » (débuts VO, durées VO_DUR, en s). Si assets/voice/timing.json
  // existe (voix livrée, sortie de voice_split.py), chaque instant passe par warp() : linéaire par morceaux
  // entre les repères de la voix (débuts, pauses internes, fins de phrase), pente 1 dans les silences.
  const ECR = cfg.voice ?? (() => {
    const f = path.join(ROOT, 'assets/voice/ecriture.json');
    if (!fs.existsSync(f)) throw new Error('voix d’écriture absente : lancer voice_split.py sur une première prise (écrit assets/voice/ecriture.json), ou passer voice: { start, dur }');
    const j = JSON.parse(fs.readFileSync(f, 'utf8'));
    return { start: Object.fromEntries(Object.entries(j.lines).map(([n, L]) => [n, L.start])), dur: Object.fromEntries(Object.entries(j.lines).map(([n, L]) => [n, L.dur])) };
  })();
  const VO = ECR.start;
  const VO_DUR = ECR.dur;
  const TIMING_FILE = path.join(ROOT, 'assets/voice/timing.json');
  const TIMING = fs.existsSync(TIMING_FILE) ? JSON.parse(fs.readFileSync(TIMING_FILE, 'utf8')) : null;
  const ANCH = [[0, 0]];
  Object.keys(VO).forEach((n) => {
    const a0 = VO[n], a1 = VO[n] + VO_DUR[n];
    if (!TIMING) { ANCH.push([a0, a0], [a1, a1]); return; }
    const L = TIMING.lines[n];
    ANCH.push([a0, L.start]);
    (L.marks || []).forEach(([ta, tn]) => ANCH.push([a0 + ta, L.start + tn])); // repères internes [temps écrit, temps livré] depuis le début de phrase
    ANCH.push([a1, L.start + L.dur]);
  });
  for (let i = 1; i < ANCH.length; i++) if (!(ANCH[i][0] > ANCH[i - 1][0] && ANCH[i][1] >= ANCH[i - 1][1])) throw new Error(`repères non croissants : ${JSON.stringify(ANCH.slice(i - 1, i + 1))}`);
  function warp(t) {
    if (t <= 0) return t;
    for (let i = 1; i < ANCH.length; i++) {
      const [a0, b0] = ANCH[i - 1], [a1, b1] = ANCH[i];
      if (t <= a1) return b0 + (t - a0) * (b1 - b0) / (a1 - a0);
    }
    const [aL, bL] = ANCH[ANCH.length - 1];
    return bL + (t - aL);
  }
  if (process.env.WARP_AT) { console.log(process.env.WARP_AT.split(',').map((t) => `${t} -> ${warp(+t).toFixed(2)}`).join('  ')); process.exit(0); }
  // Début et fin arrondis séparément : la fin d'un tween tombe pile sur le début du suivant (pas de chevauchement).
  const Wt = (t) => r3(warp(t));
  const Wd = (t, d) => Math.max(0.001, r3(Wt(t + d) - Wt(t)));
  // Phrases dont le fichier existe (assets/voice/nX.wav) ; sans voix, le film se construit quand même (muet).
  const hasVoice = (n) => fs.existsSync(path.join(ROOT, `assets/voice/${n}.wav`));
  const missing = Object.keys(VO).filter((n) => !hasVoice(n));
  if (missing.length) console.warn(`⚠ voix absente pour ${missing.join(', ')} : film muet sur ces phrases (durées de la voix d'écriture)`);
  const voiceDur = (n) => (hasVoice(n) ? mediaDur(`assets/voice/${n}.wav`) : warp(VO[n] + VO_DUR[n]) - warp(VO[n]));

  // ── Petit DSL : HTML de l'écran, éléments sortis, tapotements, timeline ─
  const vs = []; // dans l'écran virtuel (px écran)
  const pops = []; // éléments qui sortent (espace 3D du téléphone)
  const world = []; // à plat dans le cadre, hors de la scène 3D
  const slotsBase = []; // place laissée vide dans la page (sous les feuilles)
  const slotsSheet = []; // place laissée vide dans une feuille (au-dessus)
  const taps = []; // points de toucher (px cadre)
  const J = []; // lignes de la timeline « app »
  const PO = []; // tous les éléments sortis (pour les contrôles)
  let SLOTS_BASE_AT = null, SLOTS_SHEET_AT = null;

  const sel = (id) => `'#${id}'`;
  function tw(id, from, to, t, d, ease = 'none') {
    J.push(`tl.fromTo(${sel(id)}, ${JSON.stringify(from)}, ${JSON.stringify({ ...to, duration: Wd(t, d), ease, immediateRender: false })}, ${Wt(t)});`);
  }
  const show = (id, t) => tw(id, { opacity: 0 }, { opacity: 1 }, t, 0.02);
  const hide = (id, t) => tw(id, { opacity: 1 }, { opacity: 0 }, t, 0.02);

  const img = (id, file, op = 0) => vs.push(`<img id="${id}" class="L" src="assets/screens/${file}.png" alt="" style="opacity:${op}">`);
  function crop(id, file, [x, y, w, h], { at = [x, y], r = 0, op = 0, shadow = false, extra = '' } = {}) {
    return `<div id="${id}" class="crop" style="left:${r2(at[0])}px;top:${r2(at[1])}px;width:${w}px;height:${h}px;border-radius:${r}px;background-image:url('assets/screens/${file}.png');background-position:${-x}px ${-y}px;opacity:${op};${shadow ? 'box-shadow:0 6px 36px rgba(70,40,30,0.10);' : ''}${extra}"></div>`;
  }
  const press = (id, [x, y, w, h], r) => `<div id="${id}" class="press" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:${r}px;"></div>`;
  function pressAt(id, t) {
    tw(id, { opacity: 0 }, { opacity: 1 }, t - 0.03, 0.06, 'power1.out');
    tw(id, { opacity: 1 }, { opacity: 0 }, t + 0.12, 0.2, 'power1.in');
  }
  // Les places vides des pages s'insèrent à markBase() (sous les appuis, le voile et les feuilles),
  // celles des feuilles à markSheets() (au-dessus des feuilles).
  const markBase = () => { SLOTS_BASE_AT = vs.length; };
  const markSheets = () => { SLOTS_SHEET_AT = vs.length; };

  // Élément qui sort : une copie exacte d'une zone de l'écran, posée pile dessus,
  // qui monte et grandit devant le téléphone, puis revient se ranger à sa place.
  const SH0 = `0px 0px 0px 0px rgba(${INK},0)`;
  const SH1 = `0px 44px 90px 0px rgba(${INK},0.30)`;
  const Z_LIFT = cfg.zLift ?? DEFAULTS.zLift;
  const KP = cfg.kp ?? DEFAULTS.kp;
  function popout(id, file, box, { r = 36.6, K: K0, to, children = '', slot = null, z = Z_LIFT }) {
    const [x, y, w, h] = box;
    const K = K0 * KP;
    // Pendant que l'élément est sorti, sa place dans l'écran reste vide.
    if (slot) {
      const sb = slot.box || box;
      const sr = slot.r ?? r;
      const html = slot.file
        ? crop(`${id}-slot`, slot.file, sb, { r: sr })
        : `<div id="${id}-slot" class="crop" style="left:${sb[0]}px;top:${sb[1]}px;width:${sb[2]}px;height:${sb[3]}px;border-radius:${sr}px;background:${slot.color};opacity:0;"></div>`;
      (slot.file || slot.base ? slotsBase : slotsSheet).push(html);
    }
    const cx = fx(x + w / 2);
    const cy = fy(y + h / 2);
    pops.push(`<div id="${id}" class="p3" style="left:${r2(cx - w / 2)}px;top:${r2(cy - h / 2)}px;width:${w}px;height:${h}px;"><div id="${id}-c" class="po" style="border-radius:${r}px;background-image:url('assets/screens/${file}.png');background-position:${-x}px ${-y}px;">${children}</div></div>`);
    const P = { id, x, y, w, h, cx, cy, K, to: [to[0], to[1] + STAGE_DY], z, slot: !!slot, slotFade: slot?.fade || 0 };
    PO.push(P);
    return P;
  }
  // Point de l'espace du téléphone (px cadre, z vers la caméra) -> monde, à l'instant t (flottement puis pose).
  function toWorld(q0, t) {
    const p = poseAt(t);
    const f = floatAt(t);
    let q = aboutO(Ry(f.rotationY), q0);
    q = aboutO(Rx(f.rotationX), q);
    q = [q[0], q[1] + f.y, q[2]];
    const w = mvec(rotPose(p), [(q[0] - O3[0]) * p.s, (q[1] - O3[1]) * p.s, q[2] * p.s]);
    return [O3[0] + p.x + w[0], O3[1] + p.y + w[1], w[2]];
  }
  // Où poser l'élément sorti (dans l'espace du téléphone) pour qu'il soit vu en « to », à l'échelle K, face caméra.
  function liftState(P, t) {
    const p = poseAt(t);
    const Wp = [O3[0] + (P.to[0] - O3[0]) * (PERSP - P.z) / PERSP, O3[1] + (P.to[1] - O3[1]) * (PERSP - P.z) / PERSP, P.z];
    const L = mvec(mT(rotPose(p)), [(Wp[0] - O3[0] - p.x) / p.s, (Wp[1] - O3[1] - p.y) / p.s, Wp[2] / p.s]);
    return { x: r2(O3[0] + L[0] - P.cx), y: r2(O3[1] + L[1] - P.cy), z: r2(L[2]), a: r2(-p.a), b: r2(-p.b), c: r2(-p.c), s: r4(P.K * (PERSP - P.z) / (PERSP * p.s)) };
  }
  // Position à l'image d'un point de l'écran sur l'élément sorti, à l'instant t (pose + flottement compris).
  function screenOfCardPoint(P, sx, sy, t) {
    const L = P.L;
    const v = mvec(rotCard(L), [(sx - (P.x + P.w / 2)) * L.s, (sy - (P.y + P.h / 2)) * L.s, 0]);
    return project(toWorld([P.cx + L.x + v[0], P.cy + L.y + v[1], L.z + v[2]], t));
  }
  function lift(P, t, d = 0.55) {
    const L = liftState(P, t + d);
    P.L = L;
    show(`${P.id}-c`, t);
    if (P.slotFade) tw(`${P.id}-slot`, { opacity: 0 }, { opacity: 1 }, t, P.slotFade, 'power1.out');
    else if (P.slot) show(`${P.id}-slot`, t);
    tw(P.id, { x: 0, y: 0, z: 0.5, rotation: 0, rotationY: 0, rotationX: 0 }, { x: L.x, y: L.y, z: L.z, rotation: L.c, rotationY: L.b, rotationX: L.a }, t, d, 'expo.out');
    tw(`${P.id}-c`, { scale: k, boxShadow: SH0 }, { scale: L.s, boxShadow: SH1 }, t, d, 'expo.out');
    P.moves = [...(P.moves || []), ['lift', t, d]];
  }
  function land(P, t, d = 0.32) {
    const L = P.L;
    tw(P.id, { x: L.x, y: L.y, z: L.z, rotation: L.c, rotationY: L.b, rotationX: L.a }, { x: 0, y: 0, z: 0.5, rotation: 0, rotationY: 0, rotationX: 0 }, t, d, 'power3.inOut');
    tw(`${P.id}-c`, { scale: L.s, boxShadow: SH1 }, { scale: k, boxShadow: SH0 }, t, d, 'power3.inOut');
    P.moves = [...(P.moves || []), ['land', t, d]];
    hide(`${P.id}-c`, t + d);
    if (P.slotFade) tw(`${P.id}-slot`, { opacity: 1 }, { opacity: 0 }, t, d, 'power1.inOut');
    else if (P.slot) hide(`${P.id}-slot`, t + d);
  }
  // Bouton sorti puis tapé : il s'efface sur place pendant que l'écran suivant s'ouvre, au lieu de revenir se ranger.
  // (Sa place vide se masque à part, avec hide(`${id}-slot`, t), quand l'écran change.)
  function vanish(P, t, d = 0.22) {
    const L = P.L;
    tw(`${P.id}-c`, { opacity: 1, scale: L.s, boxShadow: SH1 }, { opacity: 0, scale: r4(L.s * 1.12), boxShadow: SH0 }, t, d, 'power2.out');
    P.moves = [...(P.moves || []), ['vanish', t, d]];
  }
  // Sous-bloc d'un élément sorti qui se soulève encore un peu (bouton, ligne…).
  const SUB0 = `0px 0px 0px 0px rgba(${INK},0)`;
  const SUB1 = `0px 18px 40px 0px rgba(${INK},0.22)`;
  function subLift(id, t, d = 0.3) {
    show(id, t);
    tw(id, { scale: 1, boxShadow: SUB0 }, { scale: 1.06, boxShadow: SUB1 }, t, d, 'power3.out');
  }
  function subSettle(id, t, d = 0.25) {
    tw(id, { scale: 1.06, boxShadow: SUB1 }, { scale: 1, boxShadow: SUB0 }, t, d, 'power2.inOut');
    hide(id, t + d);
  }

  // Point de toucher : apparaît, s'enfonce à l'instant t (ce qui suit démarre à t), s'efface.
  function tap(id, [X, Y], t) {
    taps.push(`<div id="${id}" class="tap" style="left:${r2(X - 36)}px;top:${r2(Y - 36)}px;"></div>`);
    tapAnim(id, t);
  }
  // Un tap posé sur un élément sorti (coordonnées de l'écran source), vu à 72 px une fois sorti à l'échelle K.
  const tapIn = (id, [sx, sy], [bx, by], K) => `<div class="tapw" style="left:${r2(sx - bx)}px;top:${r2(sy - by)}px;transform:scale(${r4(1 / K)});"><div id="${id}" class="tap" style="left:-36px;top:-36px;"></div></div>`;
  function tapAnim(id, t) {
    tw(id, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 1 }, t - 0.17, 0.14, 'power2.out');
    tw(id, { scale: 1 }, { scale: 0.8 }, t - 0.03, 0.07, 'power2.in');
    tw(id, { opacity: 1, scale: 0.8 }, { opacity: 0, scale: 1.04 }, t + 0.06, 0.22, 'power2.out');
  }

  const riseIn = (id, t, dy = 90, d = 0.45) => tw(id, { opacity: 0, y: dy }, { opacity: 1, y: 0 }, t, d, 'expo.out');
  function sheetUp(id, t, dist, d = 0.6) {
    show(id, t);
    tw(id, { y: dist }, { y: 0 }, t, d, 'expo.out');
  }
  function sheetDown(id, t, dist, d = 0.3) {
    tw(id, { y: 0 }, { y: dist }, t, d, 'power2.in');
    hide(id, t + d);
  }
  const dim = (t, a, b, d = 0.3) => tw('dim', { opacity: a }, { opacity: b }, t, d, 'power1.out');
  function xfade(outId, inId, t, d = 0.14) {
    tw(inId, { opacity: 0 }, { opacity: 1 }, t, d, 'power1.inOut');
    hide(outId, t + d);
  }
  function swap(outId, inId, t) {
    show(inId, t);
    hide(outId, t);
  }

  // ── Fin : le téléphone devient l'icône de l'app (écran blanc, puis tuile, puis le logo se remplit) ─
  const ICON = { ...DEFAULTS.icon, ...cfg.icon };
  function iconMorph(t, { size = 240, y = 490 } = {}) {
    tw('whiteout', { opacity: 0 }, { opacity: 1 }, t, 0.25, 'power1.inOut');
    if (PH.island) tw('island', { opacity: 1 }, { opacity: 0 }, t, 0.25, 'power1.inOut');
    if (PH.homebar) tw('homebar', { opacity: 1 }, { opacity: 0 }, t, 0.25, 'power1.inOut');
    show('tile', r3(t + 0.2));
    tw('phone', { opacity: 1 }, { opacity: 0 }, r3(t + 0.2), 0.16, 'power1.out');
    tw('tile', { scale: 1, y: 0, clipPath: `inset(0px 0px 0px 0px round ${SCR_R}px)` },
      { scale: r2(size / SCR_W * 10000) / 10000, y: r2(y - fy(SCREEN.h / 2)), clipPath: `inset(${r2((SCR_H - SCR_W) / 2)}px 0px ${r2((SCR_H - SCR_W) / 2)}px 0px round ${r2(SCR_W * 0.2237)}px)` },
      r3(t + 0.2), 0.6, 'power3.inOut');
    tw('tile-mbase', { opacity: 0 }, { opacity: 1 }, r3(t + 0.35), 0.2, 'power1.out');
    show('tile-mfill', r3(t + 0.53));
    tw('tile-mfill', { yPercent: 100 }, { yPercent: 0 }, r3(t + 0.53), 0.45, 'power3.out');
  }

  // ── Caméra : poses du téléphone (dérive, puis bascule entre chapitres), flottement, reflet ─
  // Reflet sur la vitre : une bande claire qui glisse quand le téléphone pivote (liée à rotationY).
  // Bande 3× plus large que l'écran, reflet à 46,5 % : au centre de l'écran quand b = 0, sur un bord quand |b| ≈ 8°.
  const GLARE_X = (b) => r2(SCR_W / 2 - 0.465 * 3 * SCR_W - (Math.max(-20, Math.min(20, b)) / 16) * SCR_W);
  function poseTw(A, B, t, d, ease) {
    tw('glare-band', { x: GLARE_X(A.b) }, { x: GLARE_X(B.b) }, t, d, ease);
    tw('pose', { x: r2(A.x), y: r2(A.y), scale: r4(A.s), rotationX: r2(A.a) }, { x: r2(B.x), y: r2(B.y), scale: r4(B.s), rotationX: r2(B.a) }, t, d, ease);
    tw('pose-y', { rotationY: r2(A.b) }, { rotationY: r2(B.b) }, t, d, ease);
    tw('pose-z', { rotation: r2(A.c) }, { rotation: r2(B.c) }, t, d, ease);
  }
  function camera() {
    poseTw(ENTRY, POSES[0][2], 0, POSES[0][0], 'power3.out');
    POSES.forEach(([t0, t1, S, E], i) => {
      if (i > 0) { const [, pt1, , pE] = POSES[i - 1]; poseTw(pE, S, pt1, t0 - pt1, 'power2.inOut'); }
      poseTw(S, E, t0, t1 - t0, 'none');
    });
    poseTw(POSES[POSES.length - 1][3], NEUTRAL, SETTLE[0], SETTLE[1] - SETTLE[0], 'power2.inOut');
    floatSegs.forEach(({ el, prop, segs }) => segs.forEach(([t0, d, a, b]) => tw(el, { [prop]: r2(a) }, { [prop]: r2(b) }, t0, d, 'sine.inOut')));
  }

  // ── Titres (au-dessus du téléphone) ─────────────────────────────────────
  // Un titre = des lignes de mots ; chaque mot est un <span class="w"> animé. Chaque ligne : [texte, mode] —
  // 'w' les mots arrivent un à un, 'l' la ligne entière, '' déjà là. « _ » = espace insécable.
  const T = { ...DEFAULTS.titles, ...cfg.titles };
  const T_CENTER = T.center, T_LH = T.lh, S_LH = T.slh, S_GAP = T.gap;
  const OUT_STAGGER = 0.025, OUT_DUR = 0.16;
  let HEADS = [];
  let OUT = {};
  const TJ = [];
  function heads(list, out) {
    HEADS = list;
    OUT = out;
    // Sortie mot par mot (headOut) : le bloc reste affiché jusqu'à ce que le dernier mot soit effacé.
    HEADS.forEach((h, i) => {
      const n = [...h.t, ...h.s].reduce((acc, [text]) => acc + text.split(' ').length, 0);
      h.end = r2(OUT[h.id] + (n - 1) * OUT_STAGGER + OUT_DUR + 0.02);
      const next = HEADS[i + 1];
      if (next && h.end > next.start) throw new Error(`${h.id} finit sa sortie à ${h.end} après le début de ${next.id} (${next.start})`);
    });
  }
  const ttw = (target, from, to, t, d, ease = 'none') => TJ.push(`tl.fromTo(${target}, ${JSON.stringify(from)}, ${JSON.stringify({ ...to, duration: Wd(t, d), ease, immediateRender: false })}, ${Wt(t)});`);
  const wsel = (id, cls, li) => `'#${id}-${cls}${li} .w'`;
  const lsel = (id, cls, li) => `'#${id}-${cls}${li}'`;
  const BLUR_IN = [{ opacity: 0, filter: 'blur(6px)' }, { opacity: 1, filter: 'blur(0px)' }];
  function wordsIn(id, cls, li, t, gap = 0.067) { // mot par mot, flou → net
    TJ.push(`gsap.utils.toArray(${wsel(id, cls, li)}).forEach((el, i) => tl.fromTo(el, ${JSON.stringify(BLUR_IN[0])}, ${JSON.stringify({ ...BLUR_IN[1], duration: 0.13, ease: 'power2.out', immediateRender: false })}, ${Wt(t)} + i * ${gap}));`);
  }
  function lineIn(id, cls, li, t) { // la ligne entière, flou 8 px → net
    ttw(lsel(id, cls, li), { opacity: 0, filter: 'blur(8px)' }, { opacity: 1, filter: 'blur(0px)' }, t, 0.18, 'power2.out');
  }
  function headOut(id, t = OUT[id]) { // sortie mot par mot : flou + fondu
    TJ.push(`gsap.utils.toArray('#${id} .w').forEach((el, i) => tl.fromTo(el, {opacity: 1, filter: 'blur(0px)'}, {opacity: 0, filter: 'blur(8px)', duration: ${OUT_DUR}, ease: 'power2.in', immediateRender: false}, ${Wt(t)} + i * ${OUT_STAGGER}));`);
  }

  // ── Son ──────────────────────────────────────────────────────────────────
  const F1 = 1 / 30;
  const MIX = cfg.mix ?? DEFAULTS.mix;
  const vol = (v) => Math.round(v * MIX * 1000) / 1000;
  const SFX = [];
  // [id, fichier (assets/sfx/<fichier>.mp3), instant à l'image (temps écrit), attaque dans le fichier, volume, vitesse, attributs, durée forcée]
  // L'attaque du son tombe une image après l'action.
  const sfx = (...entry) => SFX.push(entry);
  let RISER = null; // montée qui culmine sur un instant (ex. la dernière phrase)
  const riser = ({ at, file = 'riser', peak = 3.472, mediaStart = 1.2, dur = 2.35, volume = 0.1 }) => { RISER = { start: r2(warp(at) - (peak - mediaStart)), dur, file, mediaStart, volume }; };

  // ── Écriture des fichiers + contrôles ────────────────────────────────────
  function write({ appCss = '', decor, fin }) {
    // Places vides : celles des pages sous les feuilles, celles des feuilles au-dessus.
    const sheetAt = SLOTS_SHEET_AT ?? vs.length;
    const baseAt = SLOTS_BASE_AT ?? sheetAt;
    vs.push(`<div id="whiteout"></div>`);
    if (PH.island) vs.push(`<div id="island"></div>`);
    if (PH.homebar) vs.push(`<div id="homebar"></div>`);
    vs.splice(sheetAt, 0, ...slotsSheet);
    vs.splice(baseAt, 0, ...slotsBase);

    // Composition « app »
    const M_SIZE = r2(SCR_W * ICON.size);
    const isl = PH.island, hb = PH.homebar;
    const appCSS = `
#root { position: absolute; inset: 0; overflow: hidden; }
#stage { position: absolute; inset: 0; perspective: ${PERSP}px; perspective-origin: ${O3[0]}px ${O3[1]}px; }
#pose, #pose-y, #pose-z, #fy, #fra, #frb { position: absolute; inset: 0; transform-style: preserve-3d; transform-origin: ${O3[0]}px ${O3[1]}px; }
#wall { position: absolute; left: ${r2(SL - BEZ + 34)}px; top: ${r2(ST - BEZ + 64)}px; width: ${r2(SCR_W + 2 * BEZ)}px; height: ${r2(SCR_H + 2 * BEZ)}px; border-radius: ${SCR_R + BEZ}px;
  background: rgba(${INK},0.30); filter: blur(46px); transform: translateZ(-170px); }
#phone { position: absolute; left: ${r2(SL - BEZ)}px; top: ${r2(ST - BEZ)}px; width: ${r2(SCR_W + 2 * BEZ)}px; height: ${r2(SCR_H + 2 * BEZ)}px; transform-style: preserve-3d; }
.edge { position: absolute; left: -5px; top: -5px; width: ${r2(SCR_W + 2 * BEZ + 10)}px; height: ${r2(SCR_H + 2 * BEZ + 10)}px; border-radius: ${SCR_R + BEZ + 5}px; }
#ph-body { position: absolute; inset: 0; border-radius: ${SCR_R + BEZ}px; background: #141316;
  box-shadow: 0 0 0 3px #3B383E, 0 0 0 5px #8A858D; }
.side { position: absolute; width: 6px; border-radius: 3px; background: #7E7981; transform: translateZ(-${EDGE_N * EDGE_STEP / 2}px); }
#ph-screen { position: absolute; left: ${BEZ}px; top: ${BEZ}px; width: ${r2(SCR_W)}px; height: ${r2(SCR_H)}px; border-radius: ${SCR_R}px; overflow: hidden; background: #000; }
#vs { position: absolute; left: 0; top: 0; width: ${SCREEN.w}px; height: ${SCREEN.h}px; transform: scale(${k}); transform-origin: 0 0; }
#glare { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
#glare-band { position: absolute; left: 0; top: 0; width: ${r2(SCR_W * 3)}px; height: ${r2(SCR_H)}px;
  background: linear-gradient(104deg, rgba(255,255,255,0) 37%, rgba(255,255,255,0.26) 46.5%, rgba(255,255,255,0.10) 49.5%, rgba(255,255,255,0) 57%); }
.L { position: absolute; left: 0; top: 0; width: ${SCREEN.w}px; height: ${SCREEN.h}px; }
.crop { position: absolute; background-size: ${SCREEN.w}px ${SCREEN.h}px; background-repeat: no-repeat; }
.SH { position: absolute; left: 0; top: 0; width: ${SCREEN.w}px; height: ${SCREEN.h}px; opacity: 0; }
#dim { position: absolute; left: 0; top: 0; width: ${SCREEN.w}px; height: ${SCREEN.h}px; background: #000; opacity: 0; }
.press { position: absolute; background: rgba(0,0,0,0.16); opacity: 0; }
#whiteout { position: absolute; left: 0; top: 0; width: ${SCREEN.w}px; height: ${SCREEN.h}px; background: ${ICON.bg}; opacity: 0; }
${isl ? `#island { position: absolute; left: ${isl[0]}px; top: ${isl[1]}px; width: ${isl[2]}px; height: ${isl[3]}px; border-radius: ${isl[3] / 2}px; background: #000; }\n` : ''}${hb ? `#homebar { position: absolute; left: ${hb[0]}px; top: ${hb[1]}px; width: ${hb[2]}px; height: ${hb[3]}px; border-radius: ${hb[3] / 2}px; background: rgba(20,16,22,0.88); }\n` : ''}#taps { position: absolute; inset: 0; transform: translateZ(1px); transform-style: preserve-3d; }
.p3 { position: absolute; transform-style: preserve-3d; }
.po { position: absolute; inset: 0; background-size: ${SCREEN.w}px ${SCREEN.h}px; background-repeat: no-repeat; opacity: 0; }
.tapw { position: absolute; width: 0; height: 0; }
.caret { position: absolute; width: 4px; height: 46px; border-radius: 2px; background: ${C.primary}; opacity: 0; }
.tap { position: absolute; width: 72px; height: 72px; box-sizing: border-box; border-radius: 50%;
  background: rgba(${INK},0.26); border: 3px solid rgba(255,255,255,0.92); box-shadow: 0 6px 18px rgba(${INK},0.30); opacity: 0; }
${appCss}#tile-wrap { position: absolute; inset: 0; filter: drop-shadow(0 26px 40px rgba(${INK},0.16)); }
#tile { position: absolute; left: ${r2(SL)}px; top: ${r2(ST)}px; width: ${r2(SCR_W)}px; height: ${r2(SCR_H)}px; background: ${ICON.bg};
  clip-path: inset(0px 0px 0px 0px round ${SCR_R}px); opacity: 0; }
#tile-m { position: absolute; left: ${r2((SCR_W - M_SIZE) / 2)}px; top: ${r2((SCR_H - M_SIZE) / 2)}px; width: ${M_SIZE}px; height: ${M_SIZE}px; overflow: hidden;
  -webkit-mask-image: url('${ICON.mask}'); mask-image: url('${ICON.mask}'); -webkit-mask-size: 100% 100%; mask-size: 100% 100%; }
#tile-mbase { position: absolute; inset: 0; background: ${ICON.base}; opacity: 0; }
#tile-mfill { position: absolute; left: 0; top: 0; width: ${M_SIZE}px; height: ${M_SIZE}px; background: ${ICON.fill}; opacity: 0; }
`;
    const EDGES = Array.from({ length: EDGE_N }, (_, i) => `<div class="edge" style="transform:translateZ(${r2(-(i + 1) * EDGE_STEP)}px);background:${mixHex('#B9B4BD', '#46424A', i / (EDGE_N - 1))};"></div>`).join('');
    const appHTML = `
    <div id="stage" data-layout-ignore>
     <div id="pose"><div id="pose-y"><div id="pose-z">
      <div id="wall"></div>
      <div id="fy"><div id="fra"><div id="frb">
    <div id="phone">
      ${EDGES}
      <div class="side" style="left:-8px; top:190px; height:58px;"></div>
      <div class="side" style="left:-8px; top:285px; height:96px;"></div>
      <div class="side" style="left:-8px; top:400px; height:96px;"></div>
      <div class="side" style="right:-8px; top:330px; height:140px;"></div>
      <div id="ph-body"></div>
      <div id="ph-screen">
        <div id="vs">
          ${vs.join('\n          ')}
        </div>
        <div id="glare"><div id="glare-band"></div></div>
      </div>
    </div>
    <div id="taps">
      ${taps.join('\n      ')}
    </div>
      ${pops.join('\n      ')}
      </div></div></div>
     </div></div></div>
    </div>
    <div id="tile-wrap" data-layout-ignore>
      <div id="tile"><div id="tile-m"><div id="tile-mbase"></div><div id="tile-mfill"></div></div></div>
    </div>
    <div id="world" data-layout-ignore>
      ${world.join('\n      ')}
    </div>`;

    // Composition « titres »
    const T_CSS = `
#root { position: absolute; inset: 0; font-family: '${cfg.fonts[0].family}', sans-serif; color: ${C.foreground}; -webkit-font-smoothing: antialiased; }
.hb { position: absolute; left: 140px; top: ${T_CENTER - 128}px; width: 800px; height: 256px; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; }
.t { font-weight: 800; font-size: ${T.size}px; line-height: ${T_LH}px; letter-spacing: -0.02em; white-space: nowrap; }
.s { font-weight: 600; font-size: ${T.ssize}px; line-height: ${S_LH}px; letter-spacing: -0.01em; color: ${C.muted}; white-space: nowrap; margin-top: ${S_GAP}px; }
.s + .s { margin-top: 0; }
.w { display: inline-block; }
.mw .w { opacity: 0; }
.ml { opacity: 0; }
${T.css}em { font-style: normal; color: ${C.primary}; }
`;
    const words = (id, line) => line.split(' ').map((w, i) => `<span id="${id}-${i}" class="w">${w.replace(/_/g, ' ')}</span>`).join(' ');
    // Le mot en couleur est un <em> à l'intérieur d'un mot : on le garde dans son <span>.
    const lineHTML = (id, cls, [text, mode], li) => `<div class="${cls}${mode ? ` m${mode}` : ''}" id="${id}-${cls}${li}">${words(`${id}${cls}${li}`, text)}</div>`;
    const titresHTML = HEADS.map((h) => `
    <div id="${h.id}" class="clip hb" data-start="${Wt(h.start)}" data-duration="${r2(warp(h.end) - warp(h.start))}" data-track-index="0" data-beat="${h.beat}">
      ${h.t.map((l, i) => lineHTML(h.id, 't', l, i)).join('\n      ')}
      ${h.s.map((l, i) => lineHTML(h.id, 's', l, i)).join('\n      ')}
    </div>`).join('');

    // Fichiers de scène
    const FONTS = '\n' + cfg.fonts.map((f) => `@font-face { font-family: '${f.family}'; src: url('${f.src}') format('woff2'); font-weight: ${f.weight}; font-style: normal; }`).join('\n');
    const sceneFile = (id, css, html, js) => `<template>
  <style>
${FONTS}
${css}
  </style>
  <div id="root" data-composition-id="${id}" data-width="${W}" data-height="${H}">
${html}
  </div>
  <script>
    (function () {
      const tl = gsap.timeline({ paused: true });
${js}
      window.__timelines["${id}"] = tl;
    })();
  </script>
</template>
`;
    const files = {
      decor: sceneFile('decor', decor.css, decor.html, decor.js),
      app: sceneFile('app', appCSS, appHTML, J.map((l) => `      ${l}`).join('\n')),
      titres: sceneFile('titres', T_CSS, titresHTML, TJ.map((l) => `      ${l}`).join('\n')),
      fin: sceneFile('fin', fin.css, fin.html, fin.js),
    };

    // Son : effets (pistes attribuées sans chevauchement), voix, musique baissée sous la voix
    const laneEnds = [RISER ? RISER.start + RISER.dur : 0];
    const sfxTags = SFX.map(([id, file, at, attack, v, rate = 1, extra = '', durOverride]) => {
      const start = Math.max(0, warp(at) + F1 - attack);
      const d = durOverride ?? Math.min(1.0, mediaDur(`assets/sfx/${file}.mp3`) / rate);
      let lane = laneEnds.findIndex((end, i) => i > 0 && end <= start);
      if (lane === -1) lane = Math.max(1, laneEnds.length);
      laneEnds[lane] = start + d;
      const rateAttr = rate !== 1 ? ` data-playback-rate="${rate}"` : '';
      const fade = extra.includes('data-fade-out') ? '' : ' data-fade-out="0.12"';
      return `      <audio id="${id}" class="clip" src="assets/sfx/${file}.mp3" data-start="${start.toFixed(3)}" data-duration="${d.toFixed(2)}" data-track-index="${11 + lane}" data-volume="${vol(v)}"${fade}${rateAttr} ${extra}></audio>`;
    }).join('\n');
    const VOICE = Object.entries(VO).filter(([f]) => hasVoice(f)).map(([f, at]) => `      <audio id="vo-${f}" class="clip" src="assets/voice/${f}.wav" data-start="${Wt(at)}" data-duration="${mediaDur(`assets/voice/${f}.wav`).toFixed(3)}" data-track-index="10" data-volume="${vol(1)}"></audio>`).join('\n');

    // Musique de fond (si assets/music/bgm.* existe) : pleine au tout début, baissée sous la voix,
    // remonte dans les silences de 0,8 s ou plus et sur l'écran de fin.
    const BGM_FILE = ['wav', 'mp3', 'm4a', 'aac', 'ogg'].map((e) => `assets/music/bgm.${e}`).find((f) => fs.existsSync(path.join(ROOT, f)));
    const MU = { ...DEFAULTS.music, ...cfg.music };
    let MUSIC = '';
    if (BGM_FILE) {
      const filmEnd = warp(DUR);
      const speech = Object.entries(VO).map(([n, at]) => [warp(at), warp(at) + voiceDur(n)]);
      const pts = [{ t: 0, v: 1 }];
      const push = (t, v) => { t = r2(t); if (t > pts[pts.length - 1].t) pts.push({ t, v }); };
      speech.forEach(([a, b], i) => {
        const prevB = i ? speech[i - 1][1] : -1e9;
        if (a - prevB >= 0.8 || i === 0) { push(Math.max(0.02, a - 0.28), 1); push(Math.max(0.04, a - 0.05), MU.duck); }
        const nextA = i + 1 < speech.length ? speech[i + 1][0] : 1e9;
        if (nextA - b >= 0.8) { push(b + 0.08, MU.duck); push(b + 0.45, 1); }
      });
      const bgmDur = mediaDur(BGM_FILE) - MU.offset;
      if (bgmDur < filmEnd) console.warn(`⚠ musique trop courte : ${bgmDur.toFixed(2)} s pour ${filmEnd.toFixed(2)} s de film`);
      const auto = JSON.stringify({ version: 1, lanes: [{ target: 'volume', points: pts }] }).replace(/"/g, '&quot;');
      MUSIC = `      <audio id="bgm" class="clip" src="${BGM_FILE}" data-start="0" data-duration="${r2(Math.min(filmEnd, bgmDur))}" data-media-start="${MU.offset}" data-track-index="9" data-volume="${vol(MU.level)}" data-fade-in="0.25" data-fade-out="1.4" data-automation="${auto}"></audio>`;
    }
    const RISER_TAG = RISER ? `      <audio id="sfx-riser" class="clip" src="assets/sfx/${RISER.file}.mp3" data-start="${RISER.start}" data-duration="${RISER.dur}" data-media-start="${RISER.mediaStart}" data-track-index="11" data-volume="${vol(RISER.volume)}" data-fade-in="1.0" data-fade-out="0.12"></audio>\n` : '';

    const host = (id, start, dur, lane, z) => `      <div id="${id}" class="clip" data-composition-id="${id}" data-composition-src="compositions/${id}.html" data-start="${start}" data-duration="${r2(dur)}" data-track-index="${lane}" data-track-kind="graphics" data-width="${W}" data-height="${H}" style="z-index: ${z};"></div>`;
    const FIN_START = fin.start;
    const index = `<!doctype html>
<html lang="${cfg.lang ?? DEFAULTS.lang}" data-resolution="portrait">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=${W}, height=${H}" />
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body { margin: 0; width: ${W}px; height: ${H}px; overflow: hidden; background: ${C.background}; }
      #root { position: relative; width: 100%; height: 100%; }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="${Wt(DUR)}" data-width="${W}" data-height="${H}">
${host('decor', 0, warp(DUR), 0, 1)}
${host('app', 0, warp(DUR), 1, 2)}
${host('titres', 0, warp(HEADS[HEADS.length - 1].end + 0.05), 2, 3)}
${host('fin', Wt(FIN_START), warp(DUR) - warp(FIN_START), 3, 4)}
${VOICE}
${MUSIC}
${RISER_TAG}${sfxTags}
    </div>
    <script>
      window.__timelines = window.__timelines || {};
      window.__timelines["main"] = gsap.timeline({ paused: true });
    </script>
  </body>
</html>
`;

    fs.mkdirSync(path.join(ROOT, 'compositions'), { recursive: true });
    for (const [id, html] of Object.entries(files)) fs.writeFileSync(path.join(ROOT, 'compositions', `${id}.html`), html);
    fs.writeFileSync(path.join(ROOT, 'index.html'), index);
    console.log('ok:', Object.keys(files).join(', '), '| tweens app', J.length, '| titres', TJ.length, '| sfx', SFX.length + (RISER ? 1 : 0), `| film ${warp(DUR).toFixed(2)} s`);
    checks();
  }

  // ── Contrôles 3D (affichés à chaque build) ──────────────────────────────
  // 1) cadrage : contour du boîtier (face avant et arrière) projeté, image par image ;
  // 2) les éléments sortis ne doivent jamais passer derrière l'écran (z > 0 dans l'espace du téléphone) ;
  // 3) les éléments sortis restent sous le titre du moment et dans l'image.
  function checks() {
    const ER = SCR_R + BEZ + 5, EL = SL - BEZ - 5, ET = ST - BEZ - 5, EW = SCR_W + 2 * BEZ + 10, EH = SCR_H + 2 * BEZ + 10;
    const outline = [];
    for (const [cx, cy, a0] of [[EL + EW - ER, ET + ER, -90], [EL + EW - ER, ET + EH - ER, 0], [EL + ER, ET + EH - ER, 90], [EL + ER, ET + ER, 180]])
      for (let i = 0; i <= 8; i++) { const an = (a0 + (90 * i) / 8) * DEG; outline.push([cx + ER * Math.cos(an), cy + ER * Math.sin(an)]); }
    const segs = [['entrée', 0, POSES[0][0]], ...POSES.map(([t0, t1], i) => [`ch${i + 1}`, i ? POSES[i - 1][1] : t0, t1]), ['retour', SETTLE[0], SETTLE[1]]];
    const rows = segs.map(([name, a, b]) => {
      const box = { l: 1e9, r: -1e9, t: 1e9, b: -1e9 };
      for (let t = a; t <= b + 1e-6; t += 1 / 30)
        for (const z of [0, -EDGE_N * EDGE_STEP]) for (const [x, y] of outline) {
          const [X, Y] = project(toWorld([x, y, z], t));
          box.l = Math.min(box.l, X); box.r = Math.max(box.r, X); box.t = Math.min(box.t, Y); box.b = Math.max(box.b, Y);
        }
      const flag = (box.t < T_CENTER + 102 + 16 ? ' HAUT' : '') + (box.b > H - 8 ? ' BAS' : '') + (box.l < 20 || box.r > W - 20 ? ' CÔTÉ' : '');
      return `${name.padEnd(7)} ${a.toFixed(2)}–${b.toFixed(2)}  x ${box.l.toFixed(0)}..${box.r.toFixed(0)}  y ${box.t.toFixed(0)}..${box.b.toFixed(0)}${flag}`;
    });
    console.log('cadrage du boîtier (px image) :\n  ' + rows.join('\n  '));
    const io3 = (u) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
    const easeOf = { lift: (u) => (u === 1 ? 1 : 1 - Math.pow(2, -10 * u)), liftRot: (u) => (u === 1 ? 1 : 1 - Math.pow(2, -10 * u)), land: io3, landRot: io3 };
    const used = PO.filter((P) => P.moves && P.moves.length).sort((a, b) => a.moves[0][1] - b.moves[0][1]);
    PO.filter((P) => !P.moves).forEach((P) => console.warn(`⚠ ${P.id} : élément sorti jamais animé (lift)`));
    const dips = [];
    for (const P of used) {
      let minZ = 1e9, at = '';
      for (const [kind] of P.moves.filter(([m]) => m !== 'vanish')) for (let i = 1; i <= 60; i++) {
        const u = i / 60;
        const [vp, vr] = kind === 'lift' ? [easeOf.lift(u), easeOf.liftRot(u)] : [1 - easeOf.land(u), 1 - easeOf.landRot(u)];
        const L = P.L, sc = k + vp * (L.s - k);
        const R = rotCard({ a: vr * L.a, b: vr * L.b, c: vr * L.c });
        for (const [dx, dy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
          const c = mvec(R, [dx * P.w / 2 * sc, dy * P.h / 2 * sc, 0]);
          const z = 0.5 + vp * (L.z - 0.5) + c[2];
          if (z < minZ) { minZ = z; at = `${kind} u=${u.toFixed(2)}`; }
        }
      }
      dips.push(`${P.id.padEnd(10)} ${minZ.toFixed(1).padStart(6)} (${at}, L.z ${P.L.z})${minZ < 0.5 ? ' <- passe derrière l’écran' : ''}`);
    }
    console.log('z mini des coins des éléments sortis (doit rester > 0) :\n  ' + dips.join('\n  '));
    const headBottom = (h) => { const hh = T_LH * h.t.length + (h.s.length ? S_GAP + S_LH * h.s.length : 0); return T_CENTER + hh / 2; };
    const near = [];
    for (const P of used) {
      if (P.moves.length < 2) { near.push(`${P.id.padEnd(10)} sorti sans retour (land ou vanish manquant)`); continue; }
      const [, t0, d0] = P.moves[0], [, t1] = P.moves[1];
      const box = { l: 1e9, r: -1e9, t: 1e9, b: -1e9 };
      for (let t = t0 + d0; t <= t1 + 1e-6; t += 1 / 30)
        for (const [dx, dy] of [[0, 0], [1, 0], [1, 1], [0, 1]]) {
          const [X, Y] = screenOfCardPoint(P, P.x + dx * P.w, P.y + dy * P.h, t);
          box.l = Math.min(box.l, X); box.r = Math.max(box.r, X); box.t = Math.min(box.t, Y); box.b = Math.max(box.b, Y);
        }
      const h = HEADS.find((hd) => t0 >= hd.start && t0 < hd.end);
      const hb = h ? headBottom(h) : 0;
      // Instagram recouvre le bas (compte, légende, musique : à partir de ~1545 px) : un élément sorti doit finir au-dessus.
      const flag = (h && box.t < hb + 24 ? ` TROP PRÈS DU TITRE (${h.id} finit à ${hb.toFixed(0)})` : '') + (box.l < 24 || box.r > W - 24 ? ' CÔTÉ' : '') + (box.b > 1545 ? ' DANS LA ZONE INSTAGRAM' : '');
      near.push(`${P.id.padEnd(10)} x ${box.l.toFixed(0)}..${box.r.toFixed(0)}  y ${box.t.toFixed(0)}..${box.b.toFixed(0)}${flag}`);
    }
    console.log('éléments sortis à l’image (pendant qu’ils sont sortis) :\n  ' + near.join('\n  '));
  }

  return {
    // géométrie et temps
    W, H, DUR, C, k, kp: KP, rgba, SCREEN, SCR_W, SCR_H, SCR_R, SL, ST, STAGE_DY, O3, PERSP, VO, VO_DUR, fx, fy, warp, Wt, Wd, r2, r3, r4,
    // écran
    vs, world, img, crop, press, pressAt, markBase, markSheets,
    // animation
    tw, show, hide, popout, lift, land, vanish, subLift, subSettle, screenOfCardPoint, tap, tapIn, tapAnim,
    riseIn, sheetUp, sheetDown, dim, xfade, swap, iconMorph, camera, poseAt,
    // titres
    heads, ttw, wordsIn, lineIn, headOut,
    // son
    sfx, riser,
    write,
  };
}
