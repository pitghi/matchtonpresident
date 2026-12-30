// Quatre vidéos promo « Match ton président », une par direction artistique (1080×1920, muettes).
// node build.mjs           → génère affiche/, rencontre/, typo/, isoloir/ (projets HyperFrames)
// Rendu : cd <projet> && npx --yes hyperframes@0.10.40 render -o ../renders/<projet>.mp4 --quality delivery
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const DIR = path.dirname(new URL(import.meta.url).pathname);
const B = '#1D3FBF', R = '#C8102E', INK = '#0F172A', CREAM = '#F6F3EA';
const HEART = 'M12 21s-7.5-4.6-9.6-9.1C.8 8.4 3 4.5 6.8 4.5c2.1 0 3.5 1.1 5.2 3 1.7-1.900 3.100-3 5.200-3 3.800 0 6 3.900 4.400 7.400C19.500 16.400 12 21 12 21z';
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const FONTS = (p) => `@font-face{font-family:Anton;src:url(${p}fonts/anton.woff2)}@font-face{font-family:Marker;src:url(${p}fonts/marker.woff2)}@font-face{font-family:Inter;font-weight:100 900;src:url(${p}fonts/inter.woff2)}`;
const BASE = `*{box-sizing:border-box;margin:0;padding:0}html,body{width:1080px;height:1920px;overflow:hidden}
#root{position:relative;width:1080px;height:1920px;overflow:hidden;font-family:Inter,sans-serif;color:${INK}}
.a{position:absolute}.c{text-align:center}.h{opacity:0}.an{font-family:Anton,sans-serif;text-transform:uppercase;white-space:nowrap;line-height:1}
.fill{left:0;top:0;width:1080px;height:1920px}
.ph{position:absolute;background:#111;box-shadow:0 0 0 4px #55525a,0 50px 90px rgba(0,0,0,.45)}.ph img{position:absolute}
.tap{position:absolute;width:84px;height:84px;margin:-42px 0 0 -42px;border-radius:50%;background:rgba(15,23,42,.3);border:4px solid #fff;box-shadow:0 6px 18px rgba(0,0,0,.35);opacity:0}`;

const b = await chromium.launch();
const mp = await b.newPage({ viewport: { width: 1080, height: 1920 } });
fs.writeFileSync(path.join(DIR, 'commun/_m.html'), `<style>${FONTS('')}</style><p style="font-family:Anton">a</p><p style="font-family:Marker">a</p>`);
await mp.goto('file://' + path.join(DIR, 'commun/_m.html')); await mp.evaluate(() => document.fonts.load('100px Anton')); await mp.evaluate(() => document.fonts.ready);
const M = (t) => mp.evaluate((t) => { const x = document.createElement('canvas').getContext('2d'); x.font = '1000px Anton'; const m = x.measureText(t.toUpperCase()); return { w: m.width / 1000, a: m.actualBoundingBoxAscent / 1000, A: m.fontBoundingBoxAscent / 1000, D: m.fontBoundingBoxDescent / 1000 }; }, t);
// Lignes Anton étirées à la largeur w, empilées et centrées dans [top, top+h] ; chaque ligne a son id
async function stack(id, lines, { x = 60, w = 960, top, h, color = '#fff', gap = 0.075, cls = '', max = 1e4 }) {
  const ms = await Promise.all(lines.map(M));
  const make = (W) => ms.map((m) => Math.min(max, W / m.w));
  const H = (fs) => fs.reduce((s, f, i) => s + f * ms[i].a, 0) + gap * 260 * (fs.length - 1);
  let W = w, f = make(W); if (H(f) > h) { while (H(f) > h) { W -= 6; f = make(W); } }
  let y = top + (h - H(f)) / 2;
  return lines.map((t, i) => { const m = ms[i], base = y + f[i] * m.a, tp = base - f[i] * ((1 - (m.A + m.D)) / 2 + m.A); y = base + gap * 260;
    return `<div id="${id}-${i}" class="a an ${cls}" style="left:${x}px;width:${w}px;text-align:center;top:${tp.toFixed(1)}px;font-size:${f[i].toFixed(1)}px;color:${Array.isArray(color) ? color[i] : color}">${t}</div>`; }).join('');
}
const svgH = (s, col) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="${col}" style="display:block"><path d="${HEART}"/></svg>`;
const svgX = (s, col) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${col}" stroke-width="3.4" stroke-linecap="round" style="display:block"><path d="M6 6l12 12M18 6L6 18"/></svg>`;
const ck = (s) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" style="display:block"><path d="M5 12.5l4.500 4.500L19 7.500"/></svg>`;
const sil = (col, q) => `<svg viewBox="0 0 400 420" width="100%" height="100%" preserveAspectRatio="xMidYMax meet"><circle cx="200" cy="140" r="104" fill="${col}"/><path d="M10 420c8-126 88-164 190-164s182 38 190 164z" fill="${col}"/><text x="200" y="196" text-anchor="middle" font-family="Anton" font-size="156" fill="${q}">?</text></svg>`;
const logo = (dark) => `<span style="color:${dark ? '#9FB3FF' : B}">match</span><span style="color:${dark ? '#fff' : INK}">ton</span><span style="color:${dark ? '#FF8593' : R}">président</span><span style="color:${dark ? '#fff' : INK}">2027</span>`;
const plus = (id, x, y, step, fs, col, bg = [B, R, B]) => ['Gratuit', 'Sans pub', 'Anonyme'].map((t, i) => `<div id="${id}${i}" class="a h" style="left:${x}px;top:${y + i * step}px;display:flex;align-items:center;gap:${fs * 0.34}px;font-weight:800;font-size:${fs}px;line-height:1.2;letter-spacing:-.03em;color:${col};white-space:nowrap"><span style="width:${fs * 0.95}px;height:${fs * 0.95}px;border-radius:50%;background:${bg[i]};display:flex;align-items:center;justify-content:center">${ck(fs * 0.56)}</span>${t}</div>`).join('');
const url = (id, y, bg, col, x = 150, w = 780, fs = 50) => `<div id="${id}" class="a c h" style="left:${x}px;width:${w}px;top:${y}px;background:${bg};color:${col};border-radius:90px;font-weight:800;font-size:${fs}px;line-height:1.2;letter-spacing:-.02em;padding:${fs * 0.56}px 0;box-shadow:0 20px 44px rgba(10,14,50,.32)">matchtonpresident2027.fr</div>`;
// Téléphone avec les vrais écrans du site, empilés (le premier visible)
const phone = (id, x, y, w, imgs, extra = '') => { const p = w * 0.025, r = w * 0.132, h = (w - 2 * p) * 2000 / 920 + 2 * p; return `<div id="${id}" class="ph" style="left:${x}px;top:${y}px;width:${w}px;height:${h.toFixed(0)}px;border-radius:${r}px;${extra}">${imgs.map((n, i) => `<img id="${id}-${n}" src="assets/img/${n}.png" alt="" style="left:${p}px;top:${p}px;width:${w - 2 * p}px;height:${(h - 2 * p).toFixed(0)}px;border-radius:${r - p}px;opacity:${i ? 0 : 1}">`).join('')}<div class="a" style="left:${w * 0.35}px;top:${w * 0.052}px;width:${w * 0.3}px;height:${w * 0.086}px;border-radius:40px;background:#000"></div><div id="${id}-tap" class="tap"></div></div>`; };

// Aides injectées dans chaque page : tout est en fromTo, donc rejouable à n'importe quel instant
const HELP = `const tl=gsap.timeline({paused:true});
const ft=(s,a,z,t,d,e)=>tl.fromTo(s,a,Object.assign({},z,{duration:d,ease:e||'power3.out',immediateRender:t===0}),t);
const on=(s,t)=>tl.set(s,{opacity:1},t),off=(s,t)=>tl.set(s,{opacity:0},t);
const slam=(s,t,k)=>{ft(s,{opacity:0},{opacity:1},t,.05,'none');ft(s,{scale:k||1.7},{scale:1},t,.26,'power4.out')};
const pop=(s,t,r)=>{ft(s,{opacity:0},{opacity:1},t,.08,'none');ft(s,{scale:.3,rotation:(r||0)-14},{scale:1,rotation:r||0},t,.42,'back.out(2)')};
const up=(s,t,y)=>{ft(s,{opacity:0,y:y||50},{opacity:1,y:0},t,.45)};
const fade=(s,t,d)=>ft(s,{opacity:1},{opacity:0},t,d||.25,'power1.in');
const tap=(p,x,y,t)=>{const s='#'+p+'-tap';tl.set(s,{left:x,top:y},t-.3);ft(s,{opacity:0,scale:1.5},{opacity:1,scale:1},t-.24,.16);ft(s,{scale:1},{scale:.72},t-.04,.08);ft(s,{opacity:1},{opacity:0},t+.08,.2)};
const scr=(p,a,z,t)=>{ft('#'+p+'-'+z,{opacity:0},{opacity:1},t,.12,'none');off('#'+p+'-'+a,t+.13)};`;
function project(name, dur, bg, css, html, js) {
  const d = path.join(DIR, name); fs.mkdirSync(d + '/assets/fonts', { recursive: true }); fs.mkdirSync(d + '/assets/img', { recursive: true });
  for (const f of ['fonts/anton.woff2', 'fonts/marker.woff2', 'fonts/inter.woff2', 'gsap.min.js']) if (!f.includes('marker') || html.includes('Marker')) fs.copyFileSync(`${DIR}/commun/${f}`, `${d}/assets/${f}`);
  for (const m of html.matchAll(/assets\/img\/([\w-]+\.png)/g)) if (fs.existsSync(`${DIR}/commun/img/${m[1]}`)) fs.copyFileSync(`${DIR}/commun/img/${m[1]}`, `${d}/assets/img/${m[1]}`);
  fs.writeFileSync(d + '/hyperframes.json', fs.readFileSync(DIR + '/../video-promo/hyperframes.json'));
  fs.writeFileSync(d + '/meta.json', JSON.stringify({ id: name, name }) + '\n');
  fs.writeFileSync(d + '/index.html', `<!doctype html>
<html lang="fr" data-resolution="portrait"><head><meta charset="UTF-8"><meta name="viewport" content="width=1080, height=1920"><script src="assets/gsap.min.js"></script>
<style>${html.includes('Marker') ? FONTS('assets/') : FONTS('assets/').replace(/@font-face\{font-family:Marker[^}]*\}/, '')}
${BASE}
html,body{background:${bg}}
${css}</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${dur}" data-width="1080" data-height="1920">
${html}
</div>
<script>${HELP}
${js}
window.__timelines=window.__timelines||{};window.__timelines["main"]=tl;</script></body></html>
`);
}
// Cuisson d'une image (textures de papier : trop lourdes à recalculer à chaque image du film)
const FILT = `<svg width="0" height="0" style="position:absolute"><filter id="paper" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".0045 .007" numOctaves="4" seed="11"/><feDiffuseLighting lighting-color="#fff" surfaceScale="26" diffuseConstant="1.15"><feDistantLight azimuth="50" elevation="58"/></feDiffuseLighting></filter><filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 0 0 0 .9 0"/></filter></svg>`;
const wr = (o) => `<div class="a" style="left:0;top:0;right:0;bottom:0;filter:url(#paper);mix-blend-mode:multiply;opacity:${o}"></div><div class="a" style="left:0;top:0;right:0;bottom:0;filter:url(#grain);mix-blend-mode:overlay;opacity:.35"></div>`;
async function bake(file, w, h, html, dpr = 1.25) {
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: dpr });
  const f = `${DIR}/commun/_b-${path.basename(file)}.html`;
  fs.writeFileSync(f, `<!doctype html><meta charset=utf8><style>${FONTS('')}${BASE}html,body{width:${w}px;height:${h}px}</style>${FILT}<div class="a" style="left:0;top:0;width:${w}px;height:${h}px;overflow:hidden;font-family:Inter;color:${INK}">${html}</div>`);
  await p.goto('file://' + f); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(150);
  fs.mkdirSync(path.dirname(file), { recursive: true }); await p.screenshot({ path: file, ...(file.endsWith('jpg') ? { type: 'jpeg', quality: 92 } : {}) }); await p.close(); fs.unlinkSync(f);
}

// ═════ 1 · AFFICHE ÉLECTORALE ═════
{
  const I = `${DIR}/affiche/assets/img/`; const PW = 780, PH = 1250;
  const panel = (x, w, n) => `<div class="a" style="left:${x}px;top:210px;width:${w}px;height:1500px;background:linear-gradient(100deg,#8d949b,#c2c7cb 45%,#9aa1a7);box-shadow:0 26px 50px rgba(0,0,0,.45),inset 0 0 0 10px #7b8289"><div class="a an c" style="left:0;right:0;top:24px;font-size:62px;color:#2b3035">${n}</div></div>` + [60, w - 94].map((d) => `<div class="a" style="left:${x + d}px;top:1700px;width:34px;height:400px;background:linear-gradient(90deg,#646b71,#a9b0b5,#5d6368)"></div>`).join('');
  const mini = (x, col) => `<div class="a" style="left:${x}px;top:330px;width:700px;height:1220px;background:${col};overflow:hidden;box-shadow:0 6px 14px rgba(0,0,0,.4)"><div class="a" style="left:60px;right:60px;bottom:0;height:900px">${sil('rgba(255,255,255,.82)', col)}</div>${wr(0.8)}</div>`;
  const bg = `<div class="a" style="left:0;top:0;right:0;bottom:0;background:linear-gradient(#b9b3a6,#8f897d)"></div><div class="a" style="left:0;top:0;right:0;bottom:0;filter:url(#grain);mix-blend-mode:overlay;opacity:.8"></div>${panel(-640, 700, 1)}${mini(-660, '#3c6e57')}${panel(100, 880, 2)}${panel(1020, 700, 3)}${mini(1040, '#b8862b')}`;
  const ask = async (lines, back, col) => `<div class="a" style="left:0;top:0;right:0;bottom:0;background:${back}"></div>${await stack('q', lines, { x: 50, w: 680, top: 70, h: 800, color: col })}`;
  const posters = {
    p1: `<div class="a" style="left:0;top:0;right:0;bottom:0;background:${CREAM}"></div><div class="a" style="left:0;right:0;top:0;height:470px;background:${B}"></div>${await stack('q', ['Tu votes', 'pour qui ?'], { x: 45, w: 690, top: 40, h: 390 })}<div class="a" style="left:70px;right:70px;top:500px;height:640px">${sil('#27324f', CREAM)}</div><div class="a an c" style="left:0;right:0;bottom:0;height:126px;background:${R};color:#fff;font-size:66px;line-height:126px">Présidentielle 2027</div>`,
    p2: await ask(['La retraite', 'à 60', 'ans ?'], R, '#fff'),
    p3: await ask(['De nouveaux', 'réacteurs', 'nucléaires ?'], CREAM, INK),
    p4: await ask(['L’uniforme', 'à l’école ?'], B, '#fff'),
    p5: `<div class="a" style="left:0;top:0;right:0;bottom:0;background:linear-gradient(150deg,#c5d1fb,#f6f7fb 45%,#fbccd3)"></div>${await stack('q', ['10 questions', '2 minutes'], { x: 50, w: 680, top: 45, h: 235, color: [B, R] })}`,
    p6: `<div class="a" style="left:0;top:0;right:0;bottom:0;background:#fdfcf7"></div><div class="a" style="left:0;right:0;top:0;height:300px;background:${B}"></div><div class="a" style="left:0;right:0;bottom:0;height:46px;background:${R}"></div>${await stack('q', ['Fais ton match'], { x: 45, w: 690, top: 50, h: 200 })}`,
  };
  await Promise.all([bake(I + 'fond.jpg', 1240, 2100, `<div class="a" style="left:80px;top:90px;width:1080px;height:1920px">${bg}</div>`.replace('width:1080px;height:1920px"><div class="a" style="left:0;top:0;right:0;bottom:0;', 'width:1080px;height:1920px"><div class="a" style="left:-80px;top:-90px;right:-80px;bottom:-90px;').replace('left:0;top:0;right:0;bottom:0;filter:url(#grain)', 'left:-80px;top:-90px;right:-80px;bottom:-90px;filter:url(#grain)'), 1),
    ...Object.entries(posters).map(([n, h]) => bake(I + n + '.jpg', PW, PH, h + wr(n === 'p1' ? 0.85 : 0.72)))]);
  // Déchirures : bord irrégulier d'un côté à l'autre, deux morceaux, liseré blanc de papier
  const edge = (pts, j) => { const o = []; for (let i = 0; i < pts.length - 1; i++) { const [a, c] = pts[i], [d, e] = pts[i + 1]; for (let k = 0; k < 24; k++) { const t = k / 24; o.push([a + (d - a) * t + (rnd() - 0.5) * j, c + (e - c) * t + (rnd() - 0.5) * j]); } } o.push(pts.at(-1)); o[0] = pts[0]; return o; };
  const poly = (e) => 'polygon(' + e.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(',') + ')';
  const cuts = { p1: [[-20, 760], [230, 640], [430, 700], [800, 380]], p2: [[-20, 420], [300, 560], [520, 470], [800, 720]], p3: [[-20, 820], [260, 600], [500, 640], [800, 420]], p4: [[-20, 480], [240, 520], [560, 660], [800, 560]] };
  const torn = (n) => { const e = edge(cuts[n], 26), dn = e.map(([x, y]) => [x, y + 10 + rnd() * 18]), upw = e.map(([x, y]) => [x, y - 10 - rnd() * 18]); const TOP = [[-20, -20], [800, -20]], BOT = [[-20, 1270], [800, 1270]];
    const piece = (id, white, clip) => `<div id="${id}" class="a piece"><div class="a" style="inset:0;clip-path:${poly(white)};background:#fffdf6"></div><img class="a" src="assets/img/${n}.jpg" alt="" style="left:0;top:0;width:780px;height:1250px;clip-path:${poly(clip)}"></div>`;
    return `<div id="${n}" class="a pos"><div id="${n}-w" class="a h" style="left:0;top:0;width:780px;height:1250px">${piece(n + '-b', [...upw, [800, 1270], [-20, 1270]], [...e, [800, 1270], [-20, 1270]])}${piece(n + '-a', [...TOP, ...dn.slice().reverse()], [...TOP, ...e.slice().reverse()])}</div><img id="${n}-i" class="a" src="assets/img/${n}.jpg" alt="" style="left:0;top:0;width:780px;height:1250px;box-shadow:0 8px 16px rgba(0,0,0,.42)"></div>`; };
  const st = (id, x, y, t, col, r) => `<div id="${id}" class="a h" style="left:${x}px;top:${y}px;width:290px;height:290px;border-radius:50%;background:${col};border:14px solid #fff;box-shadow:0 14px 26px rgba(0,0,0,.4);display:flex;align-items:center;justify-content:center;color:#fff;font-family:Anton;font-size:62px;line-height:1.08;text-align:center;text-transform:uppercase">${t}</div>`;
  const stick = (n) => st(`${n}-oui`, 200, 1235, 'D’accord', B) + st(`${n}-non`, 580, 1235, 'Pas<br>d’accord', n === 'p2' ? INK : R);
  const html = `<div id="cam" class="a fill"><img class="a" src="assets/img/fond.jpg" alt="" style="left:-80px;top:-90px;width:1240px;height:2100px">
<div class="a pos" id="p5"><img src="assets/img/p5.jpg" alt="" class="a" style="left:0;top:0;width:780px;height:1250px"></div>
${phone('tel', 330, 640, 420, ['accueil', 'match', 'q1', 'q2', 'resultat'], 'box-shadow:0 0 0 4px #55525a,0 26px 44px rgba(0,0,0,.4);')}
${torn('p4')}${stick('p4')}${torn('p3')}${stick('p3')}${torn('p2')}${stick('p2')}${torn('p1')}
<div class="a h" id="p6"><img src="assets/img/p6.jpg" alt="" class="a" style="left:0;top:0;width:780px;height:1250px"><div class="a c" style="left:0;width:780px;top:345px;font-weight:800;font-size:66px;letter-spacing:-.045em">${logo()}</div>${plus('f', 205, 490, 118, 78, INK)}${url('fu', 940, B, '#fff', 60, 660, 45)}<div id="fn" class="a c h" style="left:0;width:780px;top:1090px;font-weight:600;font-size:32px;color:#3d4658">Sans inscription · sans consigne de vote</div></div></div>`;
  project('affiche', 16.5, '#8f897d', `.pos,#p6{left:150px;top:320px;width:780px;height:1250px;transform:rotate(-1.4deg)}.piece{left:0;top:0;width:780px;height:1250px;filter:drop-shadow(0 8px 10px rgba(0,0,0,.42))}#p6{box-shadow:0 14px 30px rgba(0,0,0,.45)}`, html, `
ft('#cam',{scale:1.02},{scale:1.075},0,11.6,'none');ft('#cam',{scale:1.075},{scale:1.03},11.6,.5);ft('#cam',{scale:1.03},{scale:1.055},12.1,4.4,'none');
ft('#p1',{scale:1.05},{scale:1},0,.3);
const tear=(p,t)=>{ // le papier craque, s'ouvre, puis les deux morceaux tombent
 on('#'+p+'-w',t);off('#'+p+'-i',t+.02);ft('#'+p+'-b',{rotation:0,x:0,y:0},{rotation:5,x:14,y:46},t,.26,'power2.in');ft('#'+p+'-a',{rotation:0,x:0,y:0},{rotation:-1.5,x:-6,y:-10},t,.26,'power2.in');
 ft('#'+p+'-b',{rotation:5,x:14,y:46},{rotation:34,x:240,y:2000},t+.26,.62,'power2.in');
 ft('#'+p+'-a',{rotation:-1.5,x:-6,y:-10},{rotation:-26,x:-300,y:2300},t+.4,.7,'power2.in');off('#'+p,t+1.12)};
const st=(p,t)=>{pop('#'+p+'-oui',t,-9);pop('#'+p+'-non',t+.28,8)};
const drop=(p,t)=>['oui','non'].forEach((k,i)=>{ft('#'+p+'-'+k,{y:0},{y:1300},t+.1+i*.06,.6,'power2.in')});
tear('p1',1.9);
st('p2',2.95);tear('p2',4.35);drop('p2',4.35);
st('p3',5.3);tear('p3',6.7);drop('p3',6.7);
st('p4',7.65);tear('p4',8.9);drop('p4',8.9);
tap('tel',210,727,10.15);scr('tel','accueil','q1',10.2);
tap('tel',281,574,11.05);scr('tel','q1','q2',11.1);
tap('tel',138,574,11.85);scr('tel','q2','resultat',11.9);
ft('#p6',{opacity:0},{opacity:1},12.75,.06,'none');ft('#p6',{scale:1.5,rotation:5,y:-120},{scale:1,rotation:-1.4,y:0},12.75,.32,'power3.in');
ft('#cam',{x:0},{x:9},13.07,.05,'none');ft('#cam',{x:9},{x:0},13.12,.25,'elastic.out(1,.4)');
['#f0','#f1','#f2'].forEach((s,i)=>pop(s,13.3+i*.3));up('#fu',14.3);ft('#fn',{opacity:0},{opacity:1},14.6,.3);ft('#fu',{scale:1},{scale:1.05},15.2,.3,'sine.out');ft('#fu',{scale:1.05},{scale:1},15.5,.35,'sine.in');`);
}

// ═════ 2 · APPLI DE RENCONTRE ═════
{
  const cards = [['🎓 École', ['Supprimer', 'Parcoursup']], ['🏛️ Institutions', ['Un référendum', 'd’initiative', 'citoyenne']], ['👕 École', ['L’uniforme', 'obligatoire']], ['⚡ Énergie', ['De nouveaux', 'réacteurs', 'nucléaires']]];
  const ans = [1, 0, 0, 1];
  let cs = ''; for (let i = 3; i >= 0; i--) cs += `<div id="k${i}" class="a card" data-layout-allow-overlap><div class="a" style="left:60px;top:56px;background:#eef2ff;color:${B};font-weight:800;font-size:40px;border-radius:50px;padding:14px 34px">${cards[i][0]}</div>${await stack('k' + i + 't', cards[i][1], { x: 60, w: 720, top: 345, h: 420, color: INK, max: 190 })}<div id="s${i}" class="a an h" style="${ans[i] ? 'left:330px' : 'left:60px'};top:165px;border:12px solid ${ans[i] ? B : R};color:${ans[i] ? B : R};border-radius:26px;font-size:${ans[i] ? 92 : 84}px;padding:14px 32px 18px;background:#fff">${ans[i] ? 'D’accord' : 'Pas d’accord'}</div></div>`;
  let conf = '', cj = ''; for (let i = 0; i < 44; i++) { const s = 34 + rnd() * 80, an = rnd() * 6.28, d = 520 + rnd() * 760; conf += `<div class="a h conf" id="c${i}" style="left:${540 - s / 2}px;top:${960 - s / 2}px">${svgH(s.toFixed(0), ['#fff', '#ffd4dc', '#9fb3ff', '#ff8593'][i % 4])}</div>`; cj += `ft('#c${i}',{x:0,y:0,scale:.2,rotation:0,opacity:1},{x:${(Math.cos(an) * d).toFixed(0)},y:${(Math.sin(an) * d * 1.25).toFixed(0)},scale:1,rotation:${(rnd() * 160 - 80).toFixed(0)},opacity:1},9.0,1.1,'power3.out');ft('#c${i}',{opacity:1},{opacity:0},10.5,.4,'none');`; }
  const rb = (id, x, s, bg, ic) => `<div id="${id}" class="a" style="left:${x}px;top:${1370 - s / 2}px;width:${s}px;height:${s}px;border-radius:50%;background:${bg};display:flex;align-items:center;justify-content:center;box-shadow:0 24px 50px rgba(15,23,42,.35)">${ic}</div>`;
  const circ = (id, x, bg, inner) => `<div id="${id}" class="a h" style="left:${x}px;top:760px;width:430px;height:430px;border-radius:50%;border:16px solid #fff;background:${bg};overflow:hidden;box-shadow:0 40px 70px rgba(10,10,50,.4)">${inner}</div>`;
  const T = (id, t, y, fs) => `<div id="${id}" class="a c" style="left:60px;width:960px;top:${y}px;color:#fff;font-weight:800;font-size:${fs}px;line-height:1.12;letter-spacing:-.035em">${t}</div>`;
  const html = `<div class="a" id="bg" style="left:-540px;top:-960px;width:2160px;height:3840px;background:linear-gradient(135deg,#2746d8 22%,#7a2bb0 50%,#ff3354 78%)"></div>
<div id="jeu" class="a fill">${T('t1', 'Présidentielle 2027 :<br>trouve ton match', 232, 78)}${T('t2', 'Like des idées,<br>pas des têtes.', 232, 78).replace('class="a c"', 'class="a c h"')}${cs}${rb('bx', 300, 190, '#fff', svgX(100, R))}${rb('bh', 570, 216, R, svgH(112, '#fff'))}</div>
<div id="fl" class="a fill h" style="background:#fff"></div>
<div id="mt" class="a fill h">${conf}<div id="mw" class="a c" style="left:0;width:1080px;top:330px;font-family:Marker;font-size:176px;line-height:1.05;color:#fff;text-shadow:0 14px 0 rgba(20,10,70,.35);text-transform:uppercase">C’est un<br>match !</div>${circ('m1', 130, '#dfe6fb', `<div class="an c" style="font-size:190px;color:${B};line-height:398px">Toi</div>`)}${circ('m2', 520, '#f9dfe3', `<div style="height:400px;padding-top:40px">${sil('#8f9bb8', '#fff')}</div>`)}<div id="m3" class="a h" style="left:455px;top:1090px;width:170px;height:170px;border-radius:50%;background:${R};border:12px solid #fff;display:flex;align-items:center;justify-content:center">${svgH(90, '#fff')}</div></div>
<div id="fin" class="a fill h">${T('t3', 'Quel candidat<br>pense comme toi ?', 232, 78)}${phone('tel', 270, 470, 540, ['resultat'])}
<div id="end" class="a fill h"><img id="ep" class="a" src="assets/img/pile.png" alt="" style="left:390px;top:225px;width:300px"><div id="el" class="a c" style="left:0;width:1080px;top:560px;font-weight:800;font-size:78px;letter-spacing:-.045em">${logo(true)}</div>${plus('f', 330, 705, 112, 78, '#fff', ['rgba(255,255,255,.28)', 'rgba(255,255,255,.28)', 'rgba(255,255,255,.28)'])}${url('fu', 1075, '#fff', B)}<div id="fn" class="a c h" style="left:0;width:1080px;top:1225px;font-weight:600;font-size:34px;color:#fff">Sans inscription · sans consigne de vote</div></div></div>`;
  const tm = [1.2, 3.1, 5.05, 7.1];
  project('rencontre', 17, '#7a2bb0', `.card{left:120px;top:440px;width:840px;height:860px;border-radius:64px;background:#fff;box-shadow:0 30px 60px rgba(10,10,50,.28)}`, html, `
ft('#bg',{x:-160,y:-200,rotation:0},{x:160,y:200,rotation:16},0,17,'none');
const A=${JSON.stringify(ans)},T=${JSON.stringify(tm)};
[1,2,3].forEach(i=>gsap.set('#k'+i,{rotation:i%2?-5:5,scale:.95,y:16}));gsap.set('#k3',{opacity:0});gsap.set('#mw,#ep,#el,#t3',{opacity:0});gsap.set('#tel',{y:1500});
ft('#k0',{y:240,rotation:-12},{y:0,rotation:0},0,.5,'back.out(1.5)');
A.forEach((ok,i)=>{const t=T[i],k='#k'+i,s=ok?1:-1;
 ft(k,{x:0,rotation:0,y:0},{x:70*s,rotation:5*s,y:0},t+.35,.45,'power2.inOut');
 ft('#s'+i,{opacity:0,scale:1.6,rotation:-16*s},{opacity:1,scale:1,rotation:-10*s},t+.42,.25,'power3.out');
 ft(ok?'#bh':'#bx',{scale:1},{scale:1.25},t+.62,.14,'power2.out');ft(ok?'#bh':'#bx',{scale:1.25},{scale:1},t+.76,.3,'back.out(2)');
 ft(k,{x:70*s,rotation:5*s,y:0},{x:1250*s,rotation:30*s,y:120},t+1.0,.42,'power2.in');off(k,t+1.43);
 if(i<3){const n='#k'+(i+1),r=(i+1)%2?-5:5;ft(n,{rotation:r,scale:.95,y:16},{rotation:0,scale:1,y:0},t+1.15,.4,'back.out(1.6)');if(i<2)ft('#k'+(i+2),{opacity:0},{opacity:1},t+1.0,.2,'none')}});
fade('#t1',2.5,.2);up('#t2',2.75);
ft('#fl',{opacity:0},{opacity:1},8.0+.55,.12,'none');off('#jeu',8.68);on('#mt',8.68);ft('#fl',{opacity:1},{opacity:0},8.7,.35,'power1.out');
ft('#mw',{scale:2.2,rotation:-16,opacity:0},{scale:1,rotation:-5,opacity:1},8.72,.4,'back.out(1.6)');
on('#m1',8.74);on('#m2',8.74);ft('#m1',{x:-700,rotation:-40},{x:0,rotation:-6},8.74,.45,'back.out(1.3)');ft('#m2',{x:700,rotation:40},{x:0,rotation:6},8.74,.45,'back.out(1.3)');
pop('#m3',9.05);[9.6,10.1].forEach(t=>{ft('#m3',{scale:1},{scale:1.22},t,.14,'power2.out');ft('#m3',{scale:1.22},{scale:1},t+.14,.26,'power2.in')});
${cj}
ft('#mt',{opacity:1,scale:1},{opacity:0,scale:1.12},10.95,.25,'power2.in');on('#fin',11.1);up('#t3',11.22);ft('#tel',{y:1500,rotation:12},{y:0,rotation:-3},11.12,.7,'expo.out');ft('#tel',{y:0,rotation:-3},{y:-14,rotation:0},11.82,1.2,'sine.inOut');
fade('#t3',13.05,.2);ft('#tel',{y:-14,rotation:0},{y:1700,rotation:-10},13.05,.45,'power2.in');
on('#end',13.4);ft('#ep',{scale:.3,opacity:0,rotation:-20},{scale:1,opacity:1,rotation:0},13.4,.5,'back.out(1.7)');up('#el',13.6);['#f0','#f1','#f2'].forEach((s,i)=>pop(s,13.9+i*.28));up('#fu',14.85);ft('#fn',{opacity:0},{opacity:1},15.2,.3);ft('#fu',{scale:1},{scale:1.05},15.8,.3,'sine.out');ft('#fu',{scale:1.05},{scale:1},16.1,.35,'sine.in');`);
}

// ═════ 3 · TYPO GÉANTE ═════
{
  const Z = { top: 235, h: 1260 };
  const sc = async (id, bg, lines, col, o = {}) => `<div id="${id}" class="a fill h" style="background:${bg}">${await stack(id, lines, { ...Z, color: col, cls: 'h', ...o })}</div>`;
  const duo = (id) => `<div id="${id}" class="a fill h" style="overflow:hidden;background:${R}"><div id="${id}h" class="a" style="left:-120px;top:-200px;width:1320px;height:1110px;background:${B};transform:rotate(-5deg)"></div><div id="${id}1" class="a an c" style="left:0;width:1080px;top:470px;font-size:245px;color:#fff">D’accord</div><div id="${id}2" class="a an c" style="left:0;width:1080px;top:1030px;font-size:245px;line-height:1.1;color:#fff">Pas<br>d’accord</div><div id="${id}3" class="a an c" style="left:415px;top:790px;width:250px;background:#fff;color:${INK};font-size:120px;padding:22px 0 32px">ou</div></div>`;
  const row = `<span style="color:${B}">Fais ton match&nbsp;&nbsp;</span><span style="color:${R}">Fais ton match&nbsp;&nbsp;</span>`.repeat(3);
  const html = [await sc('a', B, ['Tu votes', 'pour', 'qui ?'], '#fff'), await sc('q1', R, ['La retraite', 'à 60', 'ans ?'], '#fff'), duo('d1'), await sc('q2', '#fff', ['De nouveaux', 'réacteurs', 'nucléaires ?'], [B, INK, R]), duo('d2'), await sc('q3', INK, ['L’uniforme', 'à l’école ?'], '#fff'), duo('d3'),
    await sc('n', B, ['10', 'questions'], '#fff'), await sc('m', R, ['2', 'minutes'], '#fff'),
    `<div id="p" class="a fill h" style="background:#F6F7FB;overflow:hidden">${[0, 1, 2, 3, 4, 5].map((i) => `<div id="r${i}" class="a an" style="left:-700px;top:${20 + i * 320}px;font-size:290px;opacity:.96">${row}</div>`).join('')}${phone('tel', 265, 400, 550, ['accueil', 'q1', 'resultat'])}</div>`,
    `<div id="e" class="a fill h" style="background:${B}">${await stack('e', ['Gratuit', 'Sans pub', 'Anonyme'], { top: 235, h: 780, color: '#fff', cls: 'h' })}<div id="ew" class="a h" style="left:0;top:1130px;width:1080px;height:330px;background:#fff"></div><div id="el" class="a c h" style="left:0;width:1080px;top:1175px;font-weight:800;font-size:80px;letter-spacing:-.045em">${logo()}</div>${url('fu', 1310, R, '#fff', 150, 780, 50).replace('padding:28.000000000000004px 0', 'padding:22px 0')}</div>`].join('\n');
  const hold = { a: [0, 1.75], q1: [1.75, 3.35], d1: [3.35, 4.4], q2: [4.4, 6.0], d2: [6.0, 6.95], q3: [6.95, 8.4], d3: [8.4, 9.3], n: [9.3, 10.1], m: [10.1, 11.0], p: [11.0, 13.3], e: [13.3, 17] };
  project('typo', 17, B, '#a,#a-0{opacity:1}', html, `
const H=${JSON.stringify(hold)};Object.entries(H).forEach(([k,[t,z]])=>{on('#'+k,t);if(z<17)off('#'+k,z)});
const lines=(k,n,t,g)=>{for(let i=0;i<n;i++)slam('#'+k+'-'+i,t+i*g,1.8);ft('#'+k,{scale:1},{scale:1.035},t+.02,H[k][1]-t-.04,'none')};
ft('#a-0',{scale:1.25},{scale:1},0,.25,'power4.out');slam('#a-1',.3);slam('#a-2',.62,2.2);ft('#a-2',{rotation:0},{rotation:-3},1.0,.12);ft('#a-2',{rotation:-3},{rotation:0},1.12,.3,'elastic.out(1,.4)');
lines('q1',3,1.75,.2);lines('q2',3,4.4,.2);lines('q3',2,6.95,.2);
gsap.set('#tel',{y:1700});['d1','d2','d3'].forEach(k=>{const t=H[k][0];gsap.set('#'+k+'h',{y:-1100});gsap.set('#'+k+'1',{x:-1100,rotation:-5});gsap.set('#'+k+'2',{x:1100,rotation:-5});gsap.set('#'+k+'3',{scale:0});ft('#'+k+'h',{y:-1100},{y:0},t,.2,'power4.out');ft('#'+k+'1',{x:-1100,rotation:-5},{x:0,rotation:-5},t+.04,.26,'power4.out');ft('#'+k+'2',{x:1100,rotation:-5},{x:0,rotation:-5},t+.16,.26,'power4.out');ft('#'+k+'3',{scale:0,rotation:30},{scale:1,rotation:-5},t+.3,.3,'back.out(2)')});
slam('#n-0',9.3,2);slam('#n-1',9.5);slam('#m-0',10.1,2);slam('#m-1',10.3);
[0,1,2,3,4,5].forEach(i=>ft('#r'+i,{x:i%2?-420:0},{x:i%2?0:-420},11,2.3,'none'));
ft('#tel',{y:1700,rotation:18},{y:0,rotation:-5},11.02,.5,'expo.out');ft('#tel',{rotation:-5},{rotation:3},11.52,1.7,'sine.inOut');
tap('tel',275,955,11.8);scr('tel','accueil','q1',11.85);tap('tel',369,752,12.5);scr('tel','q1','resultat',12.55);
slam('#e-0',13.3);slam('#e-1',13.65);slam('#e-2',14.0);ft('#ew',{opacity:1,scaleY:0},{opacity:1,scaleY:1},14.45,.25,'power4.out');up('#el',14.55,40);pop('#fu',14.8);ft('#fu',{scale:1},{scale:1.05},15.8,.3,'sine.out');ft('#fu',{scale:1.05},{scale:1},16.1,.35,'sine.in');`);
}

// ═════ 4 · ISOLOIR ═════
{
  const fold = (i) => `<div class="a" style="left:${i * 60 - 4}px;top:0;width:68px;height:1960px;background:linear-gradient(90deg,#0c1c66,#2a4bd0 38%,#1b36a4 62%,#091448)"></div>`;
  const cur = (id, x) => `<div id="${id}" class="a" style="left:${x}px;top:0;width:600px;height:1960px;box-shadow:0 0 90px 20px rgba(0,0,0,.6)">${Array.from({ length: 10 }, (_, i) => fold(i)).join('')}<div class="a" style="inset:0;background:linear-gradient(rgba(5,6,20,.55),rgba(5,6,20,.1) 32%,rgba(5,6,20,.2) 60%,rgba(5,6,20,.82))"></div></div>`;
  const T = (id, t, y = 235, fs = 88) => `<div id="${id}" class="a c h" style="left:60px;width:960px;top:${y}px;color:#fff;font-weight:800;font-size:${fs}px;letter-spacing:-.035em;line-height:1.12;text-shadow:0 6px 34px rgba(0,0,0,.8)">${t}</div>`;
  const env = `<div id="env" class="a h" style="left:330px;top:600px;width:420px;height:290px;background:linear-gradient(160deg,#f3e9d2,#d8c8a3);box-shadow:0 40px 60px rgba(0,0,0,.45)"><svg class="a" style="left:0;top:0" width="420" height="290"><path d="M0 0L210 165L420 0" fill="none" stroke="#a8966d" stroke-width="5"/></svg><div class="a" style="left:165px;top:105px;width:90px;height:90px;border-radius:50%;background:${R};display:flex;align-items:center;justify-content:center">${svgH(50, '#fff')}</div></div>`;
  const urn = `<svg class="a" style="left:0;top:0" width="1080" height="1920"><defs><linearGradient id="v" x1="0" x2="1"><stop offset="0" stop-color="#cfdcff" stop-opacity=".42"/><stop offset=".5" stop-color="#cfdcff" stop-opacity=".14"/><stop offset="1" stop-color="#cfdcff" stop-opacity=".36"/></linearGradient></defs><rect x="210" y="1010" width="660" height="470" fill="#1c2858" fill-opacity=".9"/><rect x="210" y="1010" width="660" height="470" fill="url(#v)" stroke="#e4ebff" stroke-opacity=".85" stroke-width="5"/>${[[270, 1375, -7], [470, 1392, 4], [650, 1370, -3], [360, 1310, 9], [560, 1300, -11]].map(([x, y, r]) => `<rect x="${x}" y="${y}" width="170" height="84" transform="rotate(${r} ${x + 85} ${y + 42})" fill="#d9c9a4" stroke="#a8966d" stroke-width="3"/>`).join('')}</svg>`;
  const lid = `<svg class="a" style="left:0;top:0" width="1080" height="1920"><path d="M210 1010L290 950H790L870 1010z" fill="#7f8dc4"/><path d="M322 994L340 966H740L758 994z" fill="#0a0f2a"/></svg>`;
  const html = `<div class="a fill" style="background:radial-gradient(760px 980px at 50% 54%,#4d63b5,#141a3c 62%,#070917)"></div>
<div id="halo" class="a" style="left:40px;top:560px;width:1000px;height:1200px;background:radial-gradient(closest-side,rgba(150,175,255,.75),rgba(150,175,255,0))"></div>
${phone('tel', 275, 510, 530, ['accueil', 'match', 'q1', 'q2', 'resultat'])}
<div id="uw" class="a fill h">${urn.replace('left:0;top:0', 'left:0;top:0')}${lid}<div id="cl" class="a" style="left:0;top:0;width:1080px;height:982px;overflow:hidden">${env}</div><div id="am" class="a an c h" style="left:0;width:1080px;top:1105px;font-size:128px;color:#fff;text-shadow:0 4px 24px #0a0f2a">A matché !</div></div>
${cur('cg', -60)}${cur('cd', 540)}
<div class="a" style="left:0;top:0;width:1080px;height:110px;background:linear-gradient(#05060f,#10183c);box-shadow:0 20px 40px rgba(0,0,0,.6)"></div>
<div id="dk" class="a fill h" style="background:#070917"></div>
${T('t1', 'Présidentielle 2027', 600, 92)}${T('t1b', 'Tu votes pour qui ?', 730, 92)}${T('t2', 'Tes réponses ?<br>Personne ne les voit.')}${T('t3', '10 questions,<br>2 minutes.')}${T('t4', 'Quel candidat<br>pense comme toi ?')}${T('t5', 'Anonyme, comme<br>dans l’isoloir.')}
<div id="end" class="a fill h"><img id="ep" class="a" src="assets/img/pile.png" alt="" style="left:390px;top:225px;width:300px"><div id="el" class="a c" style="left:0;width:1080px;top:560px;font-weight:800;font-size:78px;letter-spacing:-.045em">${logo(true)}</div>${plus('f', 330, 705, 112, 78, '#fff', ['#2F55E4', R, '#2F55E4'])}${url('fu', 1075, '#fff', B)}<div id="fn" class="a c h" style="left:0;width:1080px;top:1225px;font-weight:600;font-size:34px;color:#B9C6FF">Sans inscription · sans consigne de vote</div></div>`;
  project('isoloir', 19, '#070917', `#t1{opacity:1}#t1b{color:#B9C6FF!important}#cg{transform-origin:0 0}#cd{transform-origin:100% 0}`, html, `
gsap.set('#ep,#el',{opacity:0});ft('#t1',{scale:1.06},{scale:1},0,1.2);up('#t1b',.55);
ft('#cg',{scaleX:1.0},{scaleX:1.02},0,1.2,'sine.inOut');ft('#cg',{scaleX:1.02},{scaleX:1},1.2,.8,'sine.inOut');ft('#cd',{scaleX:1.02},{scaleX:1},0,1.2,'sine.inOut');ft('#cd',{scaleX:1},{scaleX:1.02},1.2,.8,'sine.inOut');
fade('#t1',2.0,.3);fade('#t1b',2.0,.3);
ft('#cg',{scaleX:1},{scaleX:.4},2.05,1.0,'power3.inOut');ft('#cd',{scaleX:1.02},{scaleX:.4},2.05,1.0,'power3.inOut');
ft('#cg',{x:0,scaleX:.4},{x:0,scaleX:.36},3.05,8.2,'sine.inOut');ft('#cd',{scaleX:.4},{scaleX:.36},3.05,8.2,'sine.inOut');
ft('#tel',{scale:.8,y:90},{scale:1,y:0},2.2,1.1,'power3.out');ft('#halo',{opacity:.2,scale:.7},{opacity:1,scale:1},2.2,1.2);
[3.4,5.8,8.2].forEach(t=>{ft('#halo',{scale:1},{scale:1.08},t,1.2,'sine.inOut');ft('#halo',{scale:1.08},{scale:1},t+1.2,1.2,'sine.inOut')});
ft('#tel',{y:0,rotation:0},{y:-16,rotation:-1.5},3.3,2.2,'sine.inOut');ft('#tel',{y:-16,rotation:-1.5},{y:6,rotation:1.2},5.5,2.6,'sine.inOut');ft('#tel',{y:6,rotation:1.2},{y:-6,rotation:0},8.1,2.6,'sine.inOut');
up('#t2',2.95);fade('#t2',5.05,.2);
up('#t3',5.3);tap('tel',265,918,5.35);scr('tel','accueil','match',5.4);tap('tel',265,437,6.2);scr('tel','match','q1',6.25);tap('tel',355,725,7.15);scr('tel','q1','q2',7.2);tap('tel',174,725,8.0);scr('tel','q2','resultat',8.05);fade('#t3',8.0,.2);
up('#t4',8.25);fade('#t4',10.55,.2);
ft('#tel',{y:-6,scale:1,opacity:1},{y:1500,scale:.8,opacity:1},10.6,.6,'power2.in');
ft('#uw',{opacity:0,y:140},{opacity:1,y:0},11.0,.5);up('#t5',11.1);
on('#env',11.2);ft('#env',{y:-1000,rotation:-22},{y:-40,rotation:-7},11.2,.7,'power2.out');ft('#env',{y:-40,rotation:-7},{y:-60,rotation:0},11.9,.5,'sine.inOut');ft('#env',{y:-60,rotation:0},{y:420,rotation:0},12.4,.45,'power2.in');
slam('#am',12.9,1.9);ft('#am',{rotation:0},{rotation:-4},13.2,.3,'back.out(3)');
fade('#t5',14.35,.25);fade('#uw',14.35,.35);ft('#dk',{opacity:0},{opacity:.93},14.4,.35,'none');
on('#end',14.7);ft('#ep',{scale:.3,opacity:0},{scale:1,opacity:1},14.7,.5,'back.out(1.6)');up('#el',14.9);['#f0','#f1','#f2'].forEach((s,i)=>pop(s,15.25+i*.3));up('#fu',16.3);ft('#fn',{opacity:0},{opacity:1},16.65,.3);ft('#fu',{scale:1},{scale:1.05},17.6,.3,'sine.out');ft('#fu',{scale:1.05},{scale:1},17.9,.35,'sine.in');`);
}
await b.close(); fs.unlinkSync(path.join(DIR, 'commun/_m.html')); console.log('ok');
