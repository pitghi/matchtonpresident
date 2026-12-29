# Quatre directions artistiques, quatre vidéos

Verticales (1080×1920, 30 i/s), muettes. Tout est décrit dans `build.mjs`, un bloc par vidéo.

| Projet | Durée | Idée |
|---|---|---|
| `affiche/` | 16,5 s | Affiches électorales qu'on déchire, une question par affiche |
| `rencontre/` | 17 s | Appli de rencontre : on like des idées, jamais des candidats |
| `typo/` | 17 s | Texte géant bleu, blanc, rouge |
| `isoloir/` | 19 s | Rideaux de l'isoloir, téléphone, puis urne « A matché ! » |

```bash
node build.mjs                                   # régénère les quatre projets
node apercu.cjs affiche /tmp/a.png 0 2 4 8       # planche d'images
cd affiche && npx --yes hyperframes@0.10.40 render -o ../renders/affiche.mp4 --quality delivery
```

- Neutralité : aucun candidat, aucun sondage, aucun score ; questions de thèmes variés. Affiche et typo
  montrent toujours « D'accord » et « Pas d'accord » ensemble.
- Ne pas écrire « personne ne regarde » : le site compte les visites et le candidat arrivé en tête, de façon
  anonyme. Ce qui est vrai : les réponses ne sont ni envoyées ni enregistrées.
- Écrans du site : copiés de `../video-promo/assets/screens/` dans `commun/img/`.
- Polices Inter, Anton (OFL), Permanent Marker (Apache 2.0).
