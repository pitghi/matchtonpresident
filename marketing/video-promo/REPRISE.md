# Reprendre la vidéo

```bash
for p in accueil quiz resultat prog; do node prep/captures.cjs $p & done; wait   # captures du vrai site
node build.mjs
npx --yes hyperframes@0.10.40 check
npx --yes hyperframes@0.10.40 render -o renders/match-ton-president-v2.mp4 --quality delivery
```

- Textes, instants et éléments sortis : `build.mjs`. `index.html` et `compositions/` sont générés.
- Questions montrées : `IDS` dans `prep/captures.cjs`.
- Musique : mettre un fichier dans `assets/music/bgm.mp3`, puis relancer `build.mjs`.
- Les MP4 ne sont pas versionnés.
- Police Inter (licence OFL).
