// Captures du vrai site (mobile 402×874 pt → 920×2000 px), anonymisées : aucun candidat mis en avant.
// Lancer les 4 parties en parallèle : for p in accueil quiz resultat prog; do node prep/captures.cjs $p & done; wait
// Écrit assets/screens/*.png et prep/zones-<partie>.json
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const OUT = path.join(__dirname, '../assets/screens/');
const SITE = 'file://' + path.join(__dirname, '../../../index.html');
const S = 920 / 402;
const Z = {};
const PART = process.argv[2];
// Silhouette neutre à la place des photos
const SIL = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192 176"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#dfe6fb"/><stop offset="1" stop-color="#f9dfe3"/></linearGradient></defs><rect width="192" height="176" fill="url(#g)"/><circle cx="96" cy="72" r="34" fill="#8f9bb8"/><path d="M30 176c4-42 30-60 66-60s62 18 66 60z" fill="#8f9bb8"/><text x="96" y="88" text-anchor="middle" font-family="Inter" font-weight="800" font-size="46" fill="#fff">?</text></svg>`);
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 402, height: 874 }, deviceScaleFactor: 2000 / 874, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
  p.on('pageerror', (e) => { console.error('ERREUR JS', e.message); process.exitCode = 1; });
  await p.route(/^https?:/, (r) => r.abort());
  const go = async (h) => {
    await p.goto('about:blank'); await p.goto(SITE + '#' + h);
    await p.addStyleTag({ content: `body{--hh:114px!important}.hdr{padding-top:54px!important}
      #sb{position:fixed;left:0;right:0;top:0;height:54px;z-index:99;font:600 17px Inter;color:#0f172a}
      #sb.sc{background:#f1f3fa;height:60px}#sb b{position:absolute;left:52px;top:19px;font-weight:600}#sb svg{position:absolute;right:32px;top:22px;width:68px;height:14px}
      .qmore summary span{color:var(--blueT)!important;background:none!important;animation:none!important}.qc{box-shadow:0 8px 20px rgba(15,23,42,.18)!important}.qstack .bk{box-shadow:none!important}.vote{background:#fff;border-radius:30px;box-shadow:0 0 0 10px #fff}*{caret-color:transparent}` });
    await p.evaluate(() => { const d = document.createElement('div'); d.id = 'sb'; d.innerHTML = '<b>9:41</b><svg viewBox="0 0 68 14" fill="#0f172a"><rect x="0" y="8" width="3" height="5" rx="1"/><rect x="5" y="6" width="3" height="7" rx="1"/><rect x="10" y="3" width="3" height="10" rx="1"/><rect x="15" y="0" width="3" height="13" rx="1"/><path d="M32 13l2.6-3a3.8 3.8 0 0 0-5.200 0zM24.600 5.500l1.500 1.700a8.800 8.800 0 0 1 11.800 0l1.500-1.700a11 11 0 0 0-14.800 0z"/><rect x="44.500" y=".5" width="20" height="12" rx="3.500" fill="none" stroke="#0f172a" opacity=".5"/><rect x="46" y="2" width="17" height="9" rx="2"/></svg>'; document.body.appendChild(d); });
    await p.waitForTimeout(500);
  };
  const css = async (c) => p.addStyleTag({ content: c });
  const shot = (n, tr = false) => p.screenshot({ path: OUT + n + '.png', omitBackground: tr });
  // Zone d'un élément, en px de capture
  const z = async (name, sel, i = 0) => { const r = await p.evaluate(([s, i]) => { const r = document.querySelectorAll(s)[i].getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; }, [sel, i]); return (Z[name] = r.map((v) => Math.round(v * S))); };
  // Ne garder que certains éléments, sur fond transparent
  const only = (sel) => css(`html,body{background:transparent!important}body::before,#v0::before{display:none!important}body *{visibility:hidden!important}${sel.split(',').map((s) => `${s},${s} *`).join(',')}{visibility:visible!important}`);

  // 1 · Accueil
  const home = async () => { await go('accueil'); await p.evaluate((SIL) => { clearTimeout(auto); startAuto = () => {}; tick = () => {}; document.getElementById('fcimg').src = SIL; document.getElementById('fcnm').textContent = 'Ton candidat'; document.getElementById('fcpt').textContent = 'À découvrir'; document.getElementById('fccr').textContent = ''; }, SIL); await p.waitForTimeout(500); };
  if (PART === 'accueil') {
  await home(); await shot('accueil'); await z('pile', '.stage'); await z('cta', '.ctas .btn.p');
  await css('.stage{visibility:hidden}'); await shot('accueil-bg');
  await css('.stage{visibility:visible}.ctas .btn.p{visibility:hidden}'); await shot('accueil-cta-bg');
  await home(); await only('.stage'); await shot('pile', true);
  await css('.acts,.acts *{visibility:hidden!important}');
  { const r = await p.evaluate(() => { const r = document.querySelector('.stage').getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; }); await p.screenshot({ path: path.join(__dirname, '../assets/img/pile.png'), omitBackground: true, clip: { x: r[0], y: r[1] - 16, width: 300, height: 300 } }); }

  // 2 · Nombre de questions
  await go('match'); await shot('match');
  await p.evaluate(() => { const e = [...document.querySelectorAll('#v4 button')].find((e) => /^10 questions/.test(e.innerText)); e.id = 'dix'; });
  await z('dix', '#dix');
  await css('#dix{visibility:hidden}'); await shot('match-bg');

  }
  // 3 · Questions
  const quiz = async () => { await go('match'); await p.evaluate(() => { [...document.querySelectorAll('#v4 button')].find((e) => /^10 questions/.test(e.innerText)).click(); }); };
  // Trois questions choisies pour leur sujet simple ; une réponse « D'accord », une « Pas d'accord »
  const IDS = [55, 41, 50];
  const at = async (k) => { await quiz(); await p.evaluate(([ids, k]) => { M.qs = ids.concat(M.qs.map((q) => q.id).filter((i) => !ids.includes(i))).slice(0, 10).map((id) => ({ ...QS[id], id, src: QS[id].src || {} })); M.i = k; render4(); window.scrollTo(0, 0); [...document.querySelectorAll('section')].forEach((e) => { if (/Un sondage mesure/.test(e.textContent)) e.style.visibility = 'hidden'; }); }, [IDS, k]); await p.waitForTimeout(500); };
  if (PART === 'quiz') {
  for (const k of [0, 1, 2]) {
    await at(k); await shot('q' + (k + 1));
    if (!k) { await z('qstack', '.qstack'); await z('vote', '.vote'); for (const c of ['sy', 'y', 'z', 'n', 'sn']) await z('v-' + c, `.vb.${c} .ic`); }
    await z('qc' + (k + 1), '.qc');
    await only('.qc'); await shot(`qc${k + 1}`, true);
  }
  await at(0); await css('.qstack,.vote{visibility:hidden}'); await shot('q-bg');
  await at(0); await only('.qstack,.vote'); await css('.qc,.qc *{visibility:hidden!important}'); await shot('q-fond', true);

  }
  // 4 · Résultat, anonymisé : pas de nom, pas de photo, pas de score
  const result = async () => {
    await at(0);
    for (let i = 0; i < 10; i++) { await p.locator(['.vb.y', '.vb.n', '.vb.sy', '.vb.sn'][i % 4]).click(); await p.waitForTimeout(380); }
    await p.evaluate((SIL) => {
      const h = document.querySelector('.mhero'); h.querySelector('.hph').src = SIL; h.querySelector('.hph').style.borderColor = '#1d3fbf';
      h.querySelector('.hname').textContent = 'Ton candidat'; h.querySelector('.hpct').textContent = 'Tu es d’accord à ? % avec ses positions';
      h.querySelectorAll('.pill,.hcr').forEach((e) => e.remove());
      h.querySelectorAll('.note').forEach((e) => { if (/Très proche|que sur/.test(e.textContent)) e.remove(); });
      const s = document.querySelector('#v4 .bar').parentNode; s.id = 'rank';
      s.querySelectorAll('.bar').forEach((b, i) => { if (i > 8) return b.remove(); b.children[0].firstChild.textContent = 'Candidat ' + (i + 1); b.children[2].textContent = '? %'; const f = b.querySelector('.fill'); f.style.background = ['#1d3fbf', '#c8102e', '#94a3b8'][i % 3]; f.style.width = [84, 76, 70, 63, 58, 52, 45, 38, 30][i] + '%'; });
      s.querySelectorAll('.note').forEach((e) => e.remove());
    }, SIL);
    await p.waitForTimeout(300);
  };
  if (PART === 'resultat') {
  await result(); await shot('resultat'); await z('hero', '.mhero');
  await css('.mhero{visibility:hidden}'); await shot('resultat-bg');
  await result(); await p.evaluate(() => window.scrollTo(0, document.querySelector('#rank').getBoundingClientRect().top + scrollY - 190)); await p.waitForTimeout(300);
  await shot('rang'); await z('rank', '#rank'); for (let i = 0; i < 9; i++) await z('fill' + i, '#rank .fill', i);
  await css('#rank .fill{visibility:hidden}'); await shot('rang-vide');
  await css('#rank{visibility:hidden}'); await shot('rang-bg');

  }
  // 5 · Programmes : tous les candidats, ordre du site ; fiches floutées (aucune mise en avant)
  const prog = async (eco) => { await go('programmes'); await p.evaluate((eco) => { document.querySelector('#thm').previousElementSibling.id = 'thl'; document.querySelector('#chips3').previousElementSibling.id = 'cal'; if (eco) [...document.querySelectorAll('#thm button')].find((e) => e.innerText.trim() === 'Économie').click(); window.scrollTo(0, 0); window.scrollTo(0, document.querySelector('#thl').getBoundingClientRect().top - 150); document.querySelector('#sb').classList.add('sc'); }, eco); await css('#chips3{}#v3 section~*{filter:blur(7px)}'); await p.waitForTimeout(400); };
  if (PART === 'prog') {
  await prog(false); await shot('prog'); await z('thl', '#thl'); await z('thm', '#thm'); await z('eco', '#thm .chip', 1); await z('cal', '#cal'); await z('chips3', '#chips3');
  await prog(true); await shot('prog-eco');
  await css('#thl,#thm,#cal,#chips3{visibility:hidden}'); await shot('prog-bg');
  }
  fs.writeFileSync(path.join(__dirname, `zones-${PART}.json`), JSON.stringify(Z, null, 1)); console.log(Z);
  await b.close();
})();
