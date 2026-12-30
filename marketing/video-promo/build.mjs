// Vidéo promo « Match ton président » : verticale 1080×1920, muette (ni voix, ni musique, ni effets).
// Lancer : node build.mjs, puis npx --yes hyperframes@0.10.40 check (snapshot, render). Voir REPRISE.md.
// Écrans : prep/captures.cjs (vrai site, anonymisé). Zones en px de capture (920×2000).
import path from 'node:path';
import fs from 'node:fs';
import { createFilm, r2, rgba } from './engine.mjs';

const ROOT = path.dirname(new URL(import.meta.url).pathname);
const Z = Object.assign({}, ...['accueil', 'quiz', 'resultat', 'prog'].map((p) => JSON.parse(fs.readFileSync(path.join(ROOT, `prep/zones-${p}.json`)))));
const grow = ([x, y, w, h], m, n = m) => [x - m, y - n, w + 2 * m, h + 2 * n];
const mid = ([x, y, w, h]) => [x + w / 2, y + h / 2];

const RED = '#C8102E';
const C = { primary: '#1D3FBF', secondary: RED, accent: '#8FA6F2', background: '#F6F7FB', foreground: '#0F172A', muted: '#566074' };
const DUR = 29.5;

const F = createFilm({
  root: ROOT,
  dur: DUR,
  palette: C,
  fonts: [{ family: 'Inter', src: 'assets/fonts/inter.woff2', weight: '100 900' }],
  screen: { w: 920, h: 2000 },
  voice: { start: { n1: 0.1 }, dur: { n1: 1 } }, // pas de voix : temps écrit = temps réel
  poses: [
    [0.8, 2.8, { a: 15, b: -14, c: -8, s: 1.02 }, { a: 13, b: -10, c: -6, s: 1.045 }],
    [3.5, 5.3, { a: 14, b: 13, c: 8, s: 1.02 }, { a: 12, b: 10, c: 6, s: 1.04 }],
    [6.0, 7.9, { a: 14, b: -13, c: -8, s: 1.02 }, { a: 12, b: -9, c: -6, s: 1.045 }],
    [8.6, 13.4, { a: 14, b: 13, c: 7, s: 1.02 }, { a: 12, b: 8, c: 5, s: 1.04 }],
    [14.1, 18.4, { a: 15, b: -14, c: -8, s: 1.01 }, { a: 12, b: -8, c: -5, s: 1.045 }],
    [19.1, 22.6, { a: 14, b: 13, c: 8, s: 1.02 }, { a: 12, b: 9, c: 6, s: 1.04 }],
  ],
  settle: [22.8, 23.4],
  titles: { css: `#h2 em, #h4 em, #h6 em { color: ${RED}; }\n` },
  icon: { mask: 'assets/img/pile.png', size: 0.9, bg: '#FFFFFF', base: '#E6EAF5', fill: "url('assets/img/pile.png') center / 100% 100% no-repeat" },
});
const { k, crop, press } = F;
const { tw, show, hide, lift, land, vanish, tapIn, tapAnim, pressAt, swap, xfade } = F;

// ── Couches de l'écran ──────────────────────────────────────────────────────
F.img('b-accueil', 'accueil', 1);
['match', 'q1', 'q2', 'q3', 'resultat', 'rang', 'prog', 'prog-eco'].forEach((n) => F.img(`b-${n}`, n));
F.markBase();
F.markSheets();

// ── Éléments sortis ─────────────────────────────────────────────────────────
const bPile = grow(Z.pile, 110);
const P_pile = F.popout('po-pile', 'pile', bPile, { r: 0, K: k * 1.32, to: [540, 1010], z: 340, slot: { file: 'accueil-bg', box: grow(Z.pile, 110), r: 0 } });
const button = (id, file, bg, box, r, K, to) => F.popout(id, file, box, {
  r, K, to,
  children: press(`${id}-pr`, [0, 0, box[2], box[3]], r) + tapIn(`${id}-t`, mid(box), box, K * F.kp),
  slot: { file: bg, box: grow(box, 40, 30), r: 0 },
});
const P_cta = button('po-cta', 'accueil', 'accueil-cta-bg', Z.cta, 64, 0.88, [540, 1210]);
const P_dix = button('po-dix', 'match', 'match-bg', Z.dix, 32, 0.92, [540, 1000]);

// La question et ses boutons : une pile de cartes, la carte du dessus part sur le côté quand on répond.
const bQ = [0, Z.qstack[1] - 40, 920, Z.vote[1] + Z.vote[3] - Z.qstack[1] + 70];
const K_Q = 0.86;
const bC = [0, Z.qc1[1] - 40, 920, Z.qc1[3] + 120], at = [bC[0] - bQ[0], bC[1] - bQ[1]];
const dot = (id, z) => tapIn(id, mid(z), bQ, K_Q * F.kp);
const P_q = F.popout('po-q', 'q-fond', bQ, {
  r: 0, K: K_Q, to: [540, 1020], z: 340,
  children: [3, 2, 1].map((i) => crop(`qc-${i}`, `qc${i}`, bC, { at, op: i === 1 ? 1 : 0 })).join('') + dot('t-oui', Z['v-y']) + dot('t-non', Z['v-n']),
  slot: { file: 'q-bg', box: [0, 520, 920, 940], r: 0 },
});

const P_hero = F.popout('po-hero', 'resultat', Z.hero, { r: 46, K: 0.86, to: [540, 1000], z: 340, slot: { file: 'resultat-bg', box: grow(Z.hero, 6), r: 0 } });
const fills = Array.from({ length: 9 }, (_, i) => Z[`fill${i}`]);
const P_rank = F.popout('po-rank', 'rang-vide', Z.rank, {
  r: 46, K: 0.86, to: [540, 1030], z: 340, slot: { file: 'rang-bg', box: grow(Z.rank, 6), r: 0 },
  children: fills.map((b, i) => crop(`fi-${i}`, 'rang', b, { at: [b[0] - Z.rank[0], b[1] - Z.rank[1]], op: 1, r: 14, extra: 'clip-path:inset(0 100% 0 0);' })).join(''),
});

const bT = [55, Z.thl[1] - 12, 810, Z.thm[1] + Z.thm[3] - Z.thl[1] + 30];
const bK = [55, Z.cal[1] - 14, 810, Z.chips3[1] + Z.chips3[3] - Z.cal[1] + 40];
const K_P = 0.86;
const rel = (b, o) => [b[0] - o[0], b[1] - o[1]];
const P_th = F.popout('po-th', 'prog', bT, {
  r: 36, K: K_P, to: [540, 740], slot: { file: 'prog-bg', box: bT, r: 0 },
  children: crop('th-eco', 'prog-eco', bT, { at: rel(bT, bT), r: 36 }) + tapIn('t-eco', mid(Z.eco), bT, K_P * F.kp),
});
const P_ca = F.popout('po-ca', 'prog', bK, { r: 36, K: K_P, to: [540, 1190], z: 320, slot: { file: 'prog-bg', box: bK, r: 0 } });

// ── Le film ─────────────────────────────────────────────────────────────────
// 1 · Accueil : la pile de cartes sort
lift(P_pile, 0.35, 0.65);
land(P_pile, 2.6, 0.35);
// 2 · « Fais ton match » sort, tapé
lift(P_cta, 3.4, 0.45);
tapAnim('po-cta-t', 4.95); pressAt('po-cta-pr', 4.95);
vanish(P_cta, 5.0);
swap('b-accueil', 'b-match', 4.97); hide('po-cta-slot', 4.97);
// 3 · « 10 questions », tapé
lift(P_dix, 5.9, 0.5);
tapAnim('po-dix-t', 7.6); pressAt('po-dix-pr', 7.6);
vanish(P_dix, 7.65);
swap('b-match', 'b-q1', 7.62); hide('po-dix-slot', 7.62);
// 4 · Deux réponses
lift(P_q, 8.4, 0.55);
const answer = (dotId, out, into, dir, t, pages) => {
  tapAnim(dotId, t);
  tw(out, { x: 0, rotation: 0, opacity: 1 }, { x: 620 * dir, rotation: 15 * dir, opacity: 0 }, t + 0.06, 0.42, 'power2.in');
  tw(into, { scale: 0.93, y: 14, opacity: 0 }, { scale: 1, y: 0, opacity: 1 }, t + 0.3, 0.32, 'power2.out');
  swap(...pages, t + 0.1);
};
answer('t-oui', 'qc-1', 'qc-2', 1, 10.35, ['b-q1', 'b-q2']);
answer('t-non', 'qc-2', 'qc-3', -1, 12.45, ['b-q2', 'b-q3']);
vanish(P_q, 13.45, 0.25);
xfade('b-q3', 'b-resultat', 13.45, 0.2); hide('po-q-slot', 13.45);
// 5 · Le résultat, puis le classement qui se remplit
lift(P_hero, 13.85, 0.55);
land(P_hero, 15.7, 0.3);
xfade('b-resultat', 'b-rang', 16.02, 0.12);
lift(P_rank, 16.16, 0.5);
fills.forEach((_, i) => tw(`fi-${i}`, { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)' }, 16.45 + i * 0.07, 0.55, 'power3.out'));
land(P_rank, 18.3, 0.32);
// 6 · Les programmes, par thème
xfade('b-rang', 'b-prog', 18.7, 0.2);
lift(P_th, 19.1, 0.5);
lift(P_ca, 19.3, 0.5);
tapAnim('t-eco', 20.7); show('th-eco', 20.7);
swap('b-prog', 'b-prog-eco', 20.72);
hide('th-eco', 22.28); // la carte rentre sur la page déjà filtrée
land(P_ca, 22.3, 0.3);
vanish(P_th, 22.25, 0.2); hide('po-th-slot', 22.27);
// 7 · Le téléphone devient la pile de cartes, puis le carton final
F.iconMorph(23.2, { size: 320, y: 375 });
F.camera();
tw('wall', { opacity: 1 }, { opacity: 0 }, 23.2, 0.3, 'power1.out');
tw('glare', { opacity: 1 }, { opacity: 0 }, 23.2, 0.25, 'power1.inOut');

// ── Titres ──────────────────────────────────────────────────────────────────
F.heads([
  { id: 'h1', beat: 'accroche', start: 0, t: [['Présidentielle 2027_:', ''], ['tu votes <em>pour</em> <em>qui_?</em>', '']], s: [] },
  { id: 'h2', beat: 'match', start: 3.2, t: [['<em>Fais</em> <em>ton</em> <em>match</em>', 'w']], s: [['Tu réponds, on compare.', 'l']] },
  { id: 'h3', beat: 'duree', start: 5.75, t: [['10 questions,', 'w'], ['<em>2</em> <em>minutes</em>', 'l']], s: [] },
  { id: 'h4', beat: 'questions', start: 8.3, t: [['D’accord', 'w'], ['ou <em>pas</em> <em>d’accord_?</em>', 'l']], s: [] },
  { id: 'h5', beat: 'resultat', start: 13.8, t: [['Quel candidat', 'w'], ['<em>pense</em> <em>comme</em> <em>toi_?</em>', 'w']], s: [] },
  { id: 'h6', beat: 'programmes', start: 18.95, t: [['Compare', 'w'], ['<em>les</em> <em>programmes</em>', 'l']], s: [] },
], { h1: 2.8, h2: 5.3, h3: 7.9, h4: 13.3, h5: 18.3, h6: 22.6 });
const { wordsIn, lineIn, headOut } = F;
wordsIn('h2', 't', 0, 3.25, 0.1); lineIn('h2', 's', 0, 3.75);
wordsIn('h3', 't', 0, 5.8, 0.1); lineIn('h3', 't', 1, 6.25);
wordsIn('h4', 't', 0, 8.35); lineIn('h4', 't', 1, 8.75);
wordsIn('h5', 't', 0, 13.85, 0.1); wordsIn('h5', 't', 1, 14.15, 0.12);
wordsIn('h6', 't', 0, 19.0); lineIn('h6', 't', 1, 19.25);
['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].forEach((h) => headOut(h));

// ── Carton final : gratuit, sans pub, anonyme ───────────────────────────────
const FIN = 23.7;
const L = (t) => r2(t - FIN);
const PLUS = [['Gratuit', C.primary], ['Sans pub', RED], ['Anonyme', C.primary]];
const check = '<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const fin = {
  start: FIN,
  css: `
#root { position: absolute; inset: 0; font-family: 'Inter', sans-serif; color: ${C.foreground}; -webkit-font-smoothing: antialiased; }
#f-word { position: absolute; left: 90px; width: 900px; top: 555px; text-align: center; font-weight: 800; font-size: 74px; line-height: 96px; letter-spacing: -0.045em; white-space: nowrap; opacity: 0; }
#f-word b { color: ${C.primary}; font-weight: 800; } #f-word i { color: ${RED}; font-style: normal; }
.f-row { position: absolute; left: 340px; display: flex; align-items: center; gap: 26px; font-weight: 800; font-size: 72px; line-height: 88px; letter-spacing: -0.03em; white-space: nowrap; opacity: 0; }
.f-ck { width: 68px; height: 68px; border-radius: 50%; display: flex; align-items: center; justify-content: center; }
#f-url { position: absolute; left: 150px; width: 780px; top: 1040px; text-align: center; background: ${C.primary}; color: #fff; border-radius: 999px; padding: 28px 0; font-weight: 700; font-size: 50px; line-height: 60px; letter-spacing: -0.02em; opacity: 0; box-shadow: 0 22px 50px ${rgba(C.primary, 0.35)}; }
#f-note { position: absolute; left: 90px; width: 900px; top: 1184px; text-align: center; font-weight: 600; font-size: 32px; line-height: 42px; color: ${C.muted}; opacity: 0; }
`,
  html: `
    <div id="f-word"><b>match</b>ton<i>président</i>2027</div>
    ${PLUS.map(([t, c], i) => `<div id="f-r${i}" class="f-row" style="top:${700 + i * 102}px"><span class="f-ck" style="background:${c}">${check}</span><span>${t}</span></div>`).join('\n    ')}
    <div id="f-url">matchtonpresident2027.fr</div>
    <div id="f-note">Sans inscription · sans consigne de vote</div>`,
  js: `
      tl.fromTo('#f-word', { opacity: 0, y: 24, filter: 'blur(8px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.4, ease: 'power3.out', immediateRender: false }, ${L(24.0)});
      ${PLUS.map((_, i) => `tl.fromTo('#f-r${i}', { opacity: 0, x: -50, scale: 0.92 }, { opacity: 1, x: 0, scale: 1, duration: 0.4, ease: 'back.out(1.7)', immediateRender: false }, ${L(24.7 + i * 0.45)});`).join('\n      ')}
      tl.fromTo('#f-url', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out', immediateRender: false }, ${L(26.2)});
      tl.fromTo('#f-url', { scale: 1 }, { scale: 1.045, duration: 0.35, yoyo: true, repeat: 1, ease: 'sine.inOut', immediateRender: false }, ${L(27.4)});
      tl.fromTo('#f-note', { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'power1.out', immediateRender: false }, ${L(26.6)});
`,
};

// ── Décor : halos bleu et rouge, comme l'accueil du site ────────────────────
const halo = (id, x, y, s, c, a) => `#${id} { position: absolute; left: ${x}px; top: ${y}px; width: ${s}px; height: ${s}px; border-radius: 50%; background: radial-gradient(circle at center, ${rgba(c, a)} 0%, ${rgba(c, a * 0.4)} 40%, ${rgba(c, 0)} 70%); }`;
const decor = {
  css: `
#root { position: absolute; inset: 0; overflow: hidden; }
#d-bg { position: absolute; inset: 0; background: ${C.background}; }
${halo('d-b', -620, 260, 1400, '#2554EB', 0.46)}
${halo('d-r', 320, 560, 1400, '#E11D34', 0.38)}
${halo('d-b2', -100, 1300, 1300, '#2554EB', 0.22)}
`,
  html: ['d-bg', 'd-b', 'd-r', 'd-b2'].map((i) => `    <div id="${i}" data-layout-ignore></div>`).join('\n'),
  js: `
      tl.fromTo('#d-b', { y: 0, x: 0 }, { y: 240, x: 90, duration: ${DUR / 2}, ease: 'sine.inOut', yoyo: true, repeat: 1, immediateRender: false }, 0);
      tl.fromTo('#d-r', { y: 0, x: 0 }, { y: -260, x: -80, duration: ${DUR / 2}, ease: 'sine.inOut', yoyo: true, repeat: 1, immediateRender: false }, 0);
`,
};
F.write({ decor, fin, appCss: `#po-pile-c, #po-q-c { box-shadow: none !important; }\n` });
