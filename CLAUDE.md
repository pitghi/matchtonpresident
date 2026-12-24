# Match ton président

Site statique d'une seule page sur la présidentielle 2027 : sondages,
programmes et jeu « Match ton président ».
En ligne : https://matchtonpresident2027.fr/ (GitHub Pages, branche
`main`, dossier racine). Un push sur `main` redéploie le site.

**Lis `JOURNAL.md` avant de travailler** : historique, décisions et ce qui
reste à faire. Ajoute-y une entrée datée à chaque changement notable.

## Structure

- `index.html` : tout le site (HTML, CSS et JS dans un seul fichier, sans
  dépendance ; seule requête externe : la mesure d'audience GoatCounter, active
  seulement si la constante `GC` contient le code du site). On le modifie directement.
- Vues : `v0` accueil, `v1` et `v2` sondages (1er et 2d tour), `v3`
  programmes, `v4` jeu Match. La navigation passe par l'adresse
  (`#accueil`, `#sondages`, `#sondages-2`, `#programmes`, `#match`) via
  `show()` et `route()`.
- `prog/<id>.json` : programme complet d'un candidat (mesures reformulées,
  jamais recopiées mot pour mot), chargé à la demande par la fenêtre
  « Voir tout le programme » (`FULL` et `openProg()` dans `index.html`).
- `CNAME` : domaine du site (`matchtonpresident2027.fr`, acheté chez OVH).
  Ne pas le supprimer, sinon le site perd son adresse.
- `quiz-presidentielle-2027.html` : page de référencement qui présente le jeu
  avec le look de l'accueil. Questions, candidats, carte (`POOL`) et dates du
  scrutin : à tenir à jour avec `index.html`.
- `mentions-legales.html` : mentions légales, conditions d'utilisation et
  données personnelles. À mettre à jour si le site collecte quoi que ce soit.
- `img/<id>.jpg` : photos des candidats (Wikimedia Commons, 480 px de large).
  Les crédits sont dans l'objet `PH` de `index.html`.

## Règles

- **Neutralité** : le candidat de l'accueil est tiré au hasard. Pas de faux
  score (badge « ? % »). Hollande (non candidat déclaré), Ruffin et
  Tondelier (retirés) sont exclus du tirage. Les retirés sont aussi exclus du
  Match (`RETIRES` dans `index.html`).
- **Sondages (loi du 19 juillet 1977)** : tout sondage ajouté doit avoir sa
  fiche dans `META` (commanditaire, dates du terrain, échantillon ; la marge
  d'erreur est calculée). Sources : notice de la Commission des sondages ou de
  l'institut. **Silence électoral** : ne rien ajouter, modifier ni commenter
  sur les sondages la veille et le jour de chaque tour (10-11 avril et 24-25
  avril 2027, dates avancées par l'Élysée le 23 décembre 2026). Pas de gel avant.
- **Crédits photo obligatoires** (auteur et licence) pour toute photo ajoutée.
- Garder l'accessibilité : pause de l'animation au survol et au focus, respect
  de la préférence « réduire les animations », cibles tactiles d'au moins 44 px.
- Avant de pousser, vérifier la page dans Chromium (Playwright) : pas d'erreur
  JS, mobile et ordinateur, mode clair et sombre.
