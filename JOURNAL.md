# Journal du projet – Match ton président

Site en ligne : https://matchtonpresident2027.fr/
(les anciennes adresses https://gabin-studio.fr/matchtonpresident/ et
https://pitghi.github.io/matchtonpresident/ y redirigent)

## 13 décembre 2026 – Contenu de la page

- Page « Suivi des sondages 2027 » créée comme artefact Claude :
  https://claude.ai/artifact/L2d3vXGhaENTrigHgunGvJ
- Contenu : sondages du 1er tour (Ifop) et duels du 2d tour, programmes résumés
  avec un encart « Réalisme du programme », et le jeu « Match ton président ».
- Données arrêtées au 13 décembre 2026 (programmes au 12 décembre).

## 21 décembre 2026 – Export GoatCounter : nouvel essai automatique

- L'API GoatCounter a renvoyé deux fois un 404 passager (18 et 21 déc.),
  réussi au deuxième essai. `get()` réessaie maintenant jusqu'à 4 fois
  (pauses de 5, 10, 15 s) sur 404, 429, 5xx et erreurs réseau ; les autres
  erreurs (401, 403…) s'arrêtent tout de suite.

## 16 décembre 2026 – Mise en ligne

- Dépôt GitHub `pitghi/matchtonpresident`, branche `main`.
- L'artefact a été copié tel quel dans `index.html`. Il contenait une enveloppe
  ajoutée par Claude (deux `<!doctype>`), retirée lors de la refonte.
- GitHub Pages est activé sur `main`, dossier racine. Le compte GitHub a un
  domaine personnalisé, d'où l'adresse sur gabin-studio.fr.

## 16 décembre 2026 – Refonte du design

- Maquettes sur un canevas Claude : https://claude.ai/artifact/1qvAfmhuB3CNrkmPnxwEks
  - Variante A : cartes en éventail. Variante B : carte « match » sur fond de
    drapeau. **Variante B retenue**, sur mobile et sur ordinateur.
- Ce qui a été livré :
  - un en-tête flottant flouté, avec Accueil, Sondages, Programmes et
    « Fais ton match » (menu dépliant sur mobile) ;
  - une page d'accueil : fond tricolore, carte d'un candidat avec photo, boutons
    ✕ et ♥, puis « Fais ton match » et « Voir les programmes » ;
  - une adresse par page : `#accueil`, `#sondages`, `#sondages-2`,
    `#programmes`, `#match` ;
  - les nouvelles couleurs appliquées aux pages Sondages, Programmes et Match,
    mode sombre compris.
- Le badge de la carte affiche « ? % » : un faux score à côté d'un vrai
  candidat aurait pu passer pour un résultat réel.

## 16 décembre 2026 – Animation des cartes

- Les cartes défilent automatiquement façon Tinder : sens gauche ou droite tiré
  au hasard, toutes les 3 à 4 secondes (délai aléatoire).
- Pause au survol, au focus clavier et quand l'onglet est masqué. L'animation
  est désactivée si l'appareil demande à réduire les animations.

## 16 décembre 2026 – Jeu Match en cartes Tinder

- Photo de Roussel ajoutée (11 candidats dans le tirage de l'accueil).
- Bouton « Ce sujet compte beaucoup pour moi » supprimé : toutes les réponses
  ont désormais le même poids. Le texte « Calcul » du résultat a été corrigé.
- Chaque question est une carte posée sur des cartes bleue et rouge, avec une
  carte blanche « suivante » derrière. L'explication (c'est quoi, arguments
  pour et contre, sources) se déplie via « Comprendre le sujet ».
- Cinq boutons ronds, de gauche à droite comme un swipe : double pouce en bas
  (pas du tout d'accord), pouce en bas, neutre, pouce en haut, double pouce en
  haut (tout à fait d'accord). « Je passe cette question » reste en lien.
- La carte part à droite si on est d'accord, à gauche si on ne l'est pas, vers
  le bas si on est neutre, vers le haut si on passe. Pas d'animation si
  l'appareil demande à réduire les animations.
- Bouton du milieu : « Pas d'avis » avec l'emoji 🤷 (choix de l'utilisateur,
  à la place de « Neutre » et de la balance). Il compte comme une position
  médiane (0) dans le calcul ; « Je passe cette question » ne compte pas.

## 16 décembre 2026 – Photos de Tondelier, de Villepin et Zemmour

- Ajout des trois photos (Commons) et de leurs crédits dans `PH`. Elles entrent
  dans le tirage de l'accueil. Il ne manque plus que Philippe.
- Match : le bouton « Neutre » devient « Pas d'avis » 🤷, et « Tout à fait »
  devient « Très d'accord ».

## 16 décembre 2026 – Badges dans la liste des programmes

- Chaque ligne affiche maintenant deux badges :
  - « Programme publié » (objet `PUB`) : un programme complet a été publié,
    d'après les sources de la fiche. Ont le badge : Dupont-Aignan (554 mesures),
    Mélenchon (L'Avenir en commun, 1 069 mesures), Philippe (livret de 142
    mesures) et de Villepin (258 propositions).
    Glucksmann (projet en deux temps) et Retailleau (plan du 12 octobre) sont à
    vérifier.
  - « Réalisme » : il reprend le niveau de `VERD` (exigeant, très incertain,
    peu crédible en l'état) ou affiche « non évalué » quand aucun chiffrage
    global n'a été trouvé.
- La grille de réalisme est expliquée dans l'encart « Comment je juge la
  faisabilité ».

## 16 décembre 2026 – Retrait de Marine Tondelier

- Le 13 décembre, 67 % des adhérents écologistes ont approuvé l'accord avec
  LFI. Tondelier s'est retirée au profit de Mélenchon (Public Sénat, LCP,
  franceinfo).
- Elle est traitée comme Ruffin : badge « retirée » dans les programmes,
  réalisme « sans objet », plus de badge « Programme publié ».
- Elle est retirée du Match et du tirage de l'accueil (liste `RETIRES`). Ses
  positions restent dans les données des questions.
- Sa photo a été retirée. Elle reste dans l'historique git (commit bc9f5d2) :
  « Selbymay (recadrée) », CC BY 4.0, `File:Huma2023MarineTondelier.jpg`.
- Ses sondages restent dans l'historique et dans la moyenne franceinfo du
  12 décembre, avec une mention de son retrait.

## 16 décembre 2026 – Badge réalisme retiré de la liste

- Le badge « Réalisme » ne figure plus sur la ligne de chaque programme : il ne
  porte que sur la promesse phare et laissait croire que tout le programme était
  jugé. Le niveau reste affiché, avec son explication, dans la fiche ouverte.
- Plus d'espace entre les boutons de l'accueil et le crédit photo.

## 16 décembre 2026 – Programme complet de Mélenchon

- Nouveau bouton « Voir tout le programme (1 069 mesures) » dans la fiche de
  Mélenchon. Il ouvre une fenêtre plein écran (mobile et ordinateur) avec
  recherche, filtres par thème et lien vers le texte officiel de chaque section.
- Données : `prog/melenchon.json`, chargé seulement à l'ouverture.
- Source : texte intégral de L'Avenir en commun, édition 2027, récupéré sur
  lavenirencommun.org (site non officiel qui reprend mot pour mot le texte de
  melenchon2027.fr). Les liens « officiels » pointent vers melenchon2027.fr.
  1 069 mesures = 988 mesures + 81 sous-mesures, comme annoncé par LFI.
- Chaque mesure est **reformulée** par Claude (pas de copie intégrale : droit
  d'auteur). Contrôle : tous les nombres du texte source se retrouvent dans la
  reformulation. Les thèmes sont attribués par section (14 thèmes communs à
  tous les candidats, dans `PTH`).
- À faire : même travail pour Dupont-Aignan (554 mesures), de Villepin (258)
  et Philippe (142), qui ont aussi un programme complet publié. Les scripts de
  travail (extraction, reformulation par lots, assemblage) ne sont pas dans le
  dépôt.

## 16 décembre 2026 – Programme complet de Villepin

- Bouton « Voir tout le programme (258 mesures) » dans la fiche de Villepin,
  même fenêtre que pour Mélenchon. Données : `prog/villepin.json`.
- Source officielle : « Réussir à nouveau », 258 propositions en 4 parties et
  25 chapitres, sur lafrancehumaniste.fr (le site renvoie une erreur 403 aux
  requêtes simples ; la page a été lue dans Chromium).
- Thèmes : chaque proposition garde les thèmes attribués par le site officiel
  (une proposition peut en avoir plusieurs). La fenêtre gère désormais un champ
  `th` par mesure (`m.th`, sinon le thème de la section). Nouveau thème
  « Territoires et transports » (`terr`) dans `PTH`.
- Reformulation par Claude, contrôle des nombres (les 6 écarts restants sont
  des nombres écrits en lettres ou des détails de contexte).
- Philippe : bouton « Voir les 110 propositions phares » (`prog/philippe.json`).
  Ce sont les propositions phares des 18 pages thématiques d'edouardphilippe.fr,
  reformulées. Le livret de 142 mesures n'est envoyé qu'en échange de ses
  coordonnées (formulaire), donc il n'a pas été récupéré. Le libellé du bouton
  est maintenant dans `FULLN` (texte complet).
- Fiche Philippe à revoir : elle dit que la santé n'est « pas détaillée », or
  la page santé du site a été mise à jour le 30 novembre.
- Dupont-Aignan : debout-la-france.fr est en cours d'actualisation pour 2027
  (certaines pages datent de 2022, d'autres de décembre 2026). Le chiffre de
  554 mesures vient de Votons 2027, pas du parti.

## 16 décembre 2026 – Projet 2027 de Dupont-Aignan

- `prog/dupont.json` : 483 mesures, reformulées, issues des 20 pages de
  debout-la-france.fr qui portent le badge « Projet 2027 » (choix de
  l'utilisateur : le parti dit que les autres pages sont en cours de mise à
  jour). « Produire en France » est exclue car elle reprend les 10 premières
  mesures de l'économie. Dans l'économie, les deux exonérations listées à part
  sont rattachées à la mesure « Exonérer de charges patronales » (30 mesures,
  comme sur la page).
- Une section par sous-titre de page, la page comme partie, un lien vers la
  page officielle. Numérotation propre à chaque page. L'éducation compte 58
  mesures (la page annonce 60 mais sa numérotation saute des numéros).
- Contrôle des chiffres : les seuls écarts restants sont des nombres écrits en
  toutes lettres.
- Badge de la liste : « projet 2027, 483 mesures ». Note de la fiche mise à jour
  (554 selon Votons 2027) et source officielle ajoutée.

## 16 décembre 2026 – Autres candidats déclarés et mentions légales

- Nouvelle rubrique « Autres candidats déclarés » sous les programmes (`AUTRES`
  dans `index.html`, `#alist`) : les 22 candidats déclarés selon franceinfo
  (liste au 3 décembre 2026) qui ne sont pas testés dans les sondages suivis.
  Règle identique pour tous : parcours en une phrase et une ou deux propositions,
  sans sondage ni Match, sans mention judiciaire (comme les fiches principales).
  Ajout demandé à partir de Sylvain Durif (« Christ cosmique »).
- Hôte `www.franceinfo.fr` ajouté à l'environnement de travail.
- `mentions-legales.html` : éditeur (repris des mentions de gabin-studio.fr),
  hébergeur, conditions d'utilisation (pas de consigne de vote, programmes
  reformulés avec l'aide d'une IA, seul le texte officiel fait foi, Match = jeu),
  propriété intellectuelle, données personnelles (aucun cookie, aucune collecte).
  Lien en pied de page. **À mettre à jour quand GoatCounter sera ajouté.**

## 16 décembre 2026 – Mise en conformité des sondages

- Fiches techniques sous chaque tableau de sondages (`META`, `fiches()`,
  `#fi1`, `#fi2`) : institut, commanditaire, terrain, échantillon, marge
  d'erreur maximale (95 %, score de 50 %), mention de la Commission des
  sondages. Commanditaires et échantillons vérifiés dans les notices PDF de la
  Commission quand elles existent, sinon fiches sondax.fr et liste Wikipédia.
  Échantillon retenu : celui des inscrits indiqué par la notice.
  Incertitudes : Ifop du 4 novembre (terrain 2-4 nov. selon sondax, 4-5 nov.
  selon Wikipédia) et Elabe du 11 décembre (1 506 selon sondax, 1 420 selon
  Wikipédia).
- Silence électoral : règle notée dans CLAUDE.md et dans les mentions légales,
  sans gel automatique (demande de l'utilisateur).
- Mentions légales : téléphone de GitHub (+1 877 448 4820, numéro couramment
  cité ; GitHub n'a pas d'assistance téléphonique) et lien vers son formulaire.
- Lien vers la licence CC BY-SA 4.0 de la liste Wikipédia dans les sources.
- Hôtes ajoutés : sondax.fr, fr.wikipedia.org, commission-des-sondages.fr.

## 16 décembre 2026 – Estimation du nombre de visiteurs

- Événement GoatCounter `visiteur` envoyé une fois à l'ouverture du site
  (dans le `onload` du chargeur). GoatCounter le compte une fois par
  personne sur environ 8 h : on obtient une estimation des visiteurs par
  jour (une personne revenue le lendemain compte deux fois). Mentions
  légales complétées d'une phrase.
- Tableau de bord : carte « Visiteurs (estimation) », à partir du 16 déc.

## 16 décembre 2026 – Export GoatCounter : jour en cours inclus

- L'API exclut le jour de fin : l'export s'arrêtait à hier et renvoyait 0
  ligne le premier jour. `end` = demain (UTC). Premières données : 30 pages
  vues, 3 parties de 30 questions lancées et terminées.

## 16 décembre 2026 – Match : règle de classement, positions et Lalanne

- Règle : un candidat ne peut être classé en tête que si sa position est
  connue sur au moins un cinquième des réponses données (et au moins 3).
  Sinon il est classé après les autres, avec la mention « peu de positions
  connues ». Lissage des petits échantillons renforcé (`K` 3 → 5). Le seuil
  d'un tiers, testé d'abord, empêchait de retrouver Arthaud (17 positions).
- Simulation (`sim.js` dans le scratchpad, non versionné) : avec des
  réponses variées, le gagnant n'est plus jamais connu sur moins d'un
  cinquième des questions en 20 et 30 questions (avant : 32 à 41 % des
  parties). Un joueur qui pense comme un candidat documenté le retrouve
  premier dans 90 à 100 % des cas en 20 ou 30 questions.
- Positions ajoutées d'après Votons 2027 : Attal 12 → 28, Glucksmann
  15 → 26, Retailleau 15 → 25, Polony 0 → 10.
- Lalanne ajouté au Match (7 positions, Votons 2027 : Frexit, sortie de
  l'OTAN, RIC, constituante, baisse des taxes sur les carburants). Durif n'a
  aucune position sur les 60 questions et Dieudonné n'est pas candidat (il
  serait Premier ministre de Lalanne) : pas ajoutés.
- Restent peu renseignés : Riner (5, pas de programme), Hollande (11, pas
  candidat), Polony (10).
- Correctif : le style `.bar` de l'en-tête écrasait les barres du
  classement du Match (plus de jauge colorée). Sélecteur limité à `.hdr .bar`.

## 16 décembre 2026 – Match : positions complétées (Zemmour, Villepin)

- Constat : un utilisateur a eu Zemmour premier (70 %) sur 5 positions
  connues sur 30 réponses, alors qu'il ne pesait que 7 % du camembert. Les
  candidats peu renseignés pouvaient arriver premiers sur très peu de
  questions.
- Zemmour : 10 → 28 positions sur 60. Sources : programme Reconquête des
  européennes 2024 (cité par Votons 2027) et, pour ce qui n'y figure pas
  (ISF, impôts de production, heures sup, droit du sol, uniforme, retraites
  et pénibilité), son programme présidentiel de 2022 (Wikipédia). Note et
  source ajoutées à sa fiche.
- Villepin : 2 → 22 positions, d'après « Réussir à nouveau » (`prog/villepin.json`).
- Riner : inchangé (5), aucun programme publié. Il peut encore arriver
  premier sur peu de questions : envisager une règle de couverture minimale
  (au moins un tiers des questions répondues) pour être classé premier.

## 16 décembre 2026 – Référencement (SEO) et aperçu de partage

- `index.html` : titre plus parlant, description, adresse canonique, balises
  Open Graph et Twitter (aperçu de partage), fiche structurée `WebSite`.
- `img/partage.jpg` (1200 × 630) : image de partage, sans photo de candidat
  (neutralité).
- `sitemap.xml` (page et mentions légales) ; description et canonique dans
  `mentions-legales.html`.
- À faire par l'utilisateur : propriété Google Search Console
  `https://gabin-studio.fr/matchtonpresident/`, balise de vérification à
  ajouter dans `<head>`, puis soumettre `sitemap.xml`. Au changement de
  domaine, mettre à jour les URL absolues (canonique, og:url, og:image,
  sitemap).

## 16 décembre 2026 – Tableau de suivi d'audience (privé)

- `outils/export_goatcounter.py` : lit l'API GoatCounter (jeton en lecture
  seule, enregistré comme secret réseau de l'environnement, jamais dans le
  dépôt) et écrit un JSON `{rows, meta}` des 30 derniers jours.
- Tableau de bord privé « Suivi d'audience – Match ton président » :
  https://claude.ai/artifact/BAiNnsFzhxAD38k2Y4Hd68 (visites, onglets, parties
  de Match par entrée, plus matchés). Non publié sur le site.
- Tâche planifiée quotidienne (7 h 47, heure de Paris) qui relance l'export et
  remplace le fichier du tableau de bord.

## 16 décembre 2026 – GoatCounter activé

- Compte `matchtonpresident` créé par l'utilisateur (tableau de bord :
  https://matchtonpresident.goatcounter.com). `GC="matchtonpresident"`.
- Mentions légales : partie « Mesure d'audience » ajoutée (sans cookie, pas
  d'IP conservée, événements du Match sans les réponses, non publiés).
- Hôtes `gc.zgo.at` et `matchtonpresident.goatcounter.com` ajoutés à
  l'environnement pour vérifier les envois.

## 16 décembre 2026 – Mesure d'audience GoatCounter (préparée, éteinte)

- Constante `GC` (code du site GoatCounter) et fonction `stat()` dans
  `index.html`. Tant que `GC` est vide, aucune requête n'est faite.
- Une fois le code renseigné : `count.js` chargé depuis gc.zgo.at, une visite
  comptée par onglet (`/#accueil`, `/#sondages`, …), et deux événements pour le
  Match : `match-10|20|30` au lancement, `match-10|20|30-resultat` à
  l'affichage du résultat. Testé avec un `count.js` simulé.
- Événement `top-<id>` (« Meilleur match : Nom ») envoyé à chaque résultat
  calculé (au moins 3 réponses) : classement des plus matchés visible dans le
  tableau de bord GoatCounter seulement (option A, choisie par l'utilisateur).
- **Option B prévue dès 10 résultats** : page publique « Les plus matchés »
  (cartes classées avec %), données relues toutes les heures par une action
  GitHub (clé API GoatCounter en secret) et écrites dans un JSON. Garde-fous
  convenus : avertissement « ce n'est pas un sondage », nombre de parties
  affiché, un comptage par visiteur et par jour, jamais à côté des sondages,
  retrait pendant le silence électoral.
- **À faire en activant** : renseigner `GC`, mettre à jour la partie
  « Données personnelles » de `mentions-legales.html` (GoatCounter, sans
  cookie, pas de donnée personnelle conservée), vérifier en ligne.

## 16 décembre 2026 – Google Search Console

- Propriété `https://gabin-studio.fr/matchtonpresident/` (préfixe d'URL)
  ajoutée et validée automatiquement par le fournisseur de nom de domaine
  (enregistrement DNS déjà présent sur gabin-studio.fr).
- Seconde méthode de validation : balise `google-site-verification` ajoutée
  dans le `<head>` de `index.html`, juste après la description. Ne pas la
  supprimer.
- `sitemap.xml` envoyé (lu sans erreur, 2 pages découvertes) et indexation
  de la page d'accueil demandée.

## 16 décembre 2026 – Titre et description pour le référencement

- `<title>` : « Présidentielle 2027 : quiz, sondages et programmes – Match ton
  président » (72 caractères). La requête principale vient en premier ; le
  nom du site, en fin, peut être coupé par Google sans gêne.
- Description (157 caractères, sous la limite d'affichage d'environ 160) :
  « Quel candidat de la présidentielle 2027 te correspond ? Fais le quiz
  gratuit, compare sondages et programmes de tous les candidats. Neutre, sans
  inscription. » Reprise à l'identique dans `og:description`,
  `twitter:description` et la fiche structurée `WebSite`. `og:title` et
  `twitter:title` inchangés.
- Le titre de l'accueil est aussi réécrit par `show()` (`document.title`) :
  même chaîne mise à jour. Google exécute le JS, les deux doivent rester
  identiques.
- Description remplacée ensuite, à la demande de l'utilisateur, pour reprendre
  le vocabulaire du jeu (swipe, matcher) : « Swipe les grands sujets de la
  présidentielle 2027 et découvre avec quel candidat tu matches. Sondages et
  programmes inclus. Gratuit, neutre, sans inscription. » (158 caractères),
  aux mêmes quatre endroits.
- À revoir dans une ou deux semaines avec le rapport Performances de Search
  Console (requêtes réelles, taux de clic).

## Photos des candidats

- Source : Wikimedia Commons, image principale de la catégorie de chaque
  personnalité. Redimensionnées à 480 px de large dans `img/<id>.jpg`.
- Les crédits (auteur et licence) sont **obligatoires**. Ils sont dans l'objet
  `PH` de `index.html` et s'affichent sous la carte et dans « Crédits photos ».
- Présentes : Arthaud, Attal, Dupont-Aignan, Glucksmann, Hollande (hors
  tirage), Lalanne, Le Pen, Lisnard, Mélenchon, Philippe, Polony, Retailleau,
  Riner, Roussel, de Villepin, Zemmour. Il n'en manque plus aucune.
- Difficulté rencontrée : depuis l'environnement cloud, l'API de Commons et
  ses originaux renvoient souvent l'erreur 429 (trop de requêtes).
  Ce qui marche le mieux :
  - lire les pages web de Commons plutôt que l'API ;
  - télécharger les miniatures de taille standard
    (`…/thumb/x/xy/Nom.jpg/500px-Nom.jpg`) plutôt que les originaux ;
  - attendre longtemps entre deux requêtes.
- Pour ajouter une photo : déposer `img/<id>.jpg`, puis ajouter l'entrée
  `<id>:{f,a,l,u}` dans `PH`. Le candidat entre alors dans le tirage.

## Règles de neutralité

- Le candidat affiché sur l'accueil est tiré au hasard parmi ceux qui ont une
  photo.
- Hollande (pas candidat déclaré), Ruffin et Tondelier (retirés) sont exclus du
  tirage.
- Le jeu Match est présenté comme un jeu, « sans consigne de vote ».

## Environnement de travail

- Environnement cloud Claude « matchtonpresident ». Hôtes autorisés : GitHub
  Pages, Wikimedia, et les sites des candidats utilisés comme sources
  (melenchon2027.fr, lafrancehumaniste.fr, edouardphilippe.fr,
  debout-la-france.fr, horizonsleparti.fr, etc.).
- Chaque push sur `main` redéploie le site en une à deux minutes (workflow
  « pages build and deployment »).

## 17 décembre 2026 – Page du 2d tour plus lisible

- Retour utilisateur : on ne savait pas quelle rangée de boutons utiliser ni
  qui gagnait (« face à Hollande 58 % » demandait de réfléchir).
- La page suit trois étapes numérotées : 1. Choisis un candidat ; 2. Qui
  gagne ? ; 3. Évolution dans le temps.
- « Qui gagne ? » (remonté sous le choix) : une barre partagée par duel, le
  nom et le score de chaque camp de part et d'autre, le perdant estompé, et
  « X gagne » écrit en toutes lettres.
- Graphique : boutons « contre X » (pour masquer un duel), repères
  « ▲ X gagne » et « ▼ X perd » de part et d'autre des 50 %, lecture au
  toucher sous la forme « Le Pen 59 – 41 Hollande ».
- Quand le candidat choisi n'a qu'un duel testé (Lisnard, Attal, Retailleau,
  Hollande…), « Qui gagne ? » précise : « Seul duel testé par les instituts.
  Les autres affiches possibles n'ont pas encore été sondées. » Un retour
  utilisateur avait compris qu'un tel candidat ne pouvait affronter que Le Pen.

## 17 décembre 2026 – Match : le gagnant est celui du camembert

- Retour utilisateur : Arthaud était annoncée première (72 % d'affinité sur
  7 positions connues) alors que Glucksmann menait le camembert « Ton
  président idéal ». Incohérent pour l'utilisateur.
- Nouvelle règle : le classement suit la part des réponses où le candidat
  est le plus proche (le camembert). L'affinité moyenne départage les
  égalités et reste affichée (« Affinité moyenne », entre parenthèses dans
  le classement, dans le détail par candidat).
- Le titre, le camembert, « Ton classement » et « Le détail par candidat »
  suivent le même ordre. « Très proche aussi » : écart de 3 points ou moins.
- Simulation (3 000 profils mélangeant 3 candidats) : le gagnant fait partie
  du mélange dans 90 % des cas (92 % avant). Joueur qui pense comme un
  candidat documenté : retrouvé premier dans 86 à 100 % des cas, comme avant.
  Hollande (11 positions) : 6 % (13 % avant) ; Polony, Riner, Lalanne : ~0,
  comme avant.
- Limite connue : deux candidats aux positions voisines (Le Pen et Zemmour
  par exemple) se partagent les réponses communes.
- Photo du candidat gagnant dans l'encadré du résultat (rond, bordure à sa
  couleur), avec le crédit (auteur, licence) dessous. Pas de photo pour
  Hollande et Lalanne (absents de `PH`).
- Correctif : l'encadré du résultat portait la classe `hero`, déjà utilisée
  par l'accueil. Sur ordinateur, il s'affichait en ligne, à l'envers et en
  colonnes étroites. Renommé `mhero`.

## 17 décembre 2026 – Nouveau domaine matchtonpresident2027.fr

- Domaine `matchtonpresident2027.fr` acheté par l'utilisateur chez OVH
  (commande 266228009, 1 an, DNSSEC et un compte e-mail Zimbra Starter
  inclus, sans hébergement : le site reste sur GitHub Pages).
- Préparé sur la branche de travail, **pas encore sur `main`** : fichier
  `CNAME`, URL absolues remplacées (canonique, og:url, og:image,
  twitter:image, fiche `WebSite`, `sitemap.xml`, canonique des mentions
  légales, `CLAUDE.md`). L'adresse de contact reste contact@gabin-studio.fr.
- Ordre prévu : 1) domaine livré par OVH ; 2) zone DNS : supprimer les A/AAAA
  par défaut (domaine nu et `www`), ajouter A 185.199.108.153 à
  185.199.111.153, AAAA 2606:50c0:8000::153 à 2606:50c0:8003::153, CNAME
  `www` → `pitghi.github.io.`, garder MX/SPF/TXT ; 3) pousser sur `main` ;
  4) cocher « Enforce HTTPS » dans les réglages Pages ; 5) vérifier la
  redirection des anciennes adresses (pitghi.github.io et gabin-studio.fr) ;
  6) ajouter la propriété dans Google Search Console et renvoyer le sitemap.

## 17 décembre 2026 – Vrai pied de page

- Remplace les deux liens « Crédits photos » et « Mentions légales » qui
  flottaient sous la page. Pleine largeur, fond de carte, trait en haut.
- Contenu : logo, phrase de présentation et lien « Fais ton match » ;
  colonne « Explorer » (Accueil, Sondages 1er et 2d tour, Programmes) ;
  colonne « À propos » (Mentions légales, Données personnelles, Signaler une
  erreur par e-mail, Crédits photos) ; bas de page « Aucune consigne de
  vote. Site indépendant… » et « © 2026 Gabin ».
- « Crédits photos » est un bouton qui déplie un encadré (3 colonnes sur
  ordinateur). Liens de 44 px de haut. Mobile : logo en haut, deux colonnes
  de liens ; ordinateur (≥ 720 px) : trois colonnes.

## 17 décembre 2026 – Tâche hebdomadaire : le site au lieu de l'artefact

- L'ancienne tâche « Suivi présidentielle 2027 : mise à jour hebdo » mettait à
  jour l'artefact Claude, plus le site. Elle est **désactivée** (pas
  supprimée, pour garder son historique).
- Nouvelle tâche « Match ton président : mise à jour hebdo du site », le
  dimanche à 17 h 43 (heure de Paris), dans l'environnement
  « matchtonpresident », une nouvelle session à chaque fois, notification
  sur le téléphone à la fin.
- Elle reprend les mêmes rubriques (sondages avec fiche META, programmes,
  réalisme, quiz, sources) mais travaille dans le dépôt, vérifie dans
  Chromium et écrit dans ce journal.
- **Validation avant mise en ligne** (choix de l'utilisateur) : elle pousse
  sur la branche de sa session, jamais sur `main`, et demande « Je mets en
  ligne ? ». Elle ne fusionne qu'après le « mets en ligne » de
  l'utilisateur dans cette session. Passer en automatique plus tard si les
  premières semaines se passent bien.
- Consignes en plus : silence électoral, ne pas toucher à l'algorithme du
  Match, au CNAME, à la balise Google ni à GoatCounter.

## 17 décembre 2026 – Domaine en ligne

- Zone DNS OVH modifiée par l'utilisateur (vue texte) : 4 A et 4 AAAA
  GitHub sur `@`, CNAME `www` → `pitghi.github.io.`, MX/SPF gardés, lignes
  d'attente OVH (213.186.33.5, TXT « welcome ») supprimées. 16 entrées.
  Propagation vérifiée (dns.google) quelques minutes après.
- `CNAME` et URL absolues poussés sur `main`. Vérifié : https://matchtonpresident2027.fr/
  répond 200 (certificat déjà émis), `www` redirige vers le domaine nu,
  gabin-studio.fr/matchtonpresident/ et pitghi.github.io/matchtonpresident/
  redirigent (301) vers le nouveau domaine, pages internes comprises.
- Hôtes `matchtonpresident2027.fr`, `www.matchtonpresident2027.fr` et
  `dns.google` ajoutés à l'environnement pour ces vérifications.
- « Enforce HTTPS » coché : les anciennes adresses passent par http:// puis
  arrivent en https://matchtonpresident2027.fr/ (vérifié).
- **Reste à faire par l'utilisateur** : ajouter `https://matchtonpresident2027.fr/` dans Google Search Console
  (validation DNS par TXT chez OVH, ou balise) et y renvoyer `sitemap.xml`.

## 17 décembre 2026 – Search Console sur le nouveau domaine

- Propriété `https://matchtonpresident2027.fr/` (préfixe d'URL) ajoutée dans
  Google Search Console. L'ancienne propriété
  `https://gabin-studio.fr/matchtonpresident/` est gardée.
- Validation par **balise HTML**. Le compte Google utilisé n'est pas celui qui
  avait créé la balise `eoH_…` : Google en proposait une autre. Seconde balise
  `google-site-verification` (`nDozdN…`) ajoutée juste sous la première
  (commit 73d41c5, fait dans l'éditeur web de GitHub, le compte
  `paul-renauldon` de la ligne de commande n'ayant pas les droits d'écriture).
  **Ne supprimer aucune des deux balises.**
- `sitemap.xml` envoyé : lu sans erreur, 2 pages découvertes. Indexation de la
  page d'accueil demandée (outil « Inspection de l'URL »).
- GitHub Pages : « DNS check successful » (vert) sous « Custom domain »,
  « Enforce HTTPS » coché, certificat valable jusqu'au 17 mars 2027.
- Site impossible à vérifier depuis le réseau de bureau : le pare-feu Fortinet
  intercepte le domaine (certificat refusé), sans doute parce qu'il est tout
  neuf. Demande de reclassement FortiGuard envoyée le 17 décembre (catégorie
  « News and Media »), confirmée par FortiGuard ; réponse attendue par
  e-mail. Vérifié par l'utilisateur sur son téléphone en 4G : le site
  s'affiche en HTTPS (cadenas). Le blocage ne vient que du réseau de bureau.
- L'étape 6 du plan « Nouveau domaine » (Search Console et sitemap) est donc
  faite. La mise en ligne du domaine est terminée.
- À revoir dans quelques jours : rapports Indexation et Performances de la
  nouvelle propriété.

## 17 décembre 2026 – « 2027 » dans le logo

- Logo de l'en-tête et du pied de page : « matchtonprésident2027 », comme le
  domaine. « 2027 » prend la couleur du texte (ni bleu ni rouge). Vérifié dans
  Chromium : tient sans débordement à 320 px à côté du menu, et à 1024 px à
  côté de la navigation ; clair et sombre, aucune erreur JS.

## 17 décembre 2026 – Accueil : les boutons ne bougent plus

- Les boutons « Fais ton match » et « Voir les programmes » montaient et
  descendaient de 16 px selon le candidat tiré : le crédit photo sous la carte
  tient sur une ou deux lignes selon la longueur du nom de l'auteur (la photo
  elle-même a une taille fixe). `.credit` réserve désormais deux lignes
  (`line-height:1.5; min-height:3em`). Mesuré dans Chromium pour les 13
  candidats du tirage à 320, 390, 430 et 1280 px : position des boutons
  identique ; clair et sombre, aucune erreur JS.

## 17 décembre 2026 – Accueil plein écran

- L'accueil (`#v0`) occupe toute la hauteur de l'écran moins l'en-tête
  (`--hh` = 60 px + marge haute, zone sûre comprise) : le pied de page n'est
  plus visible avant de défiler et le dégradé va jusqu'en bas. Hauteur prise
  en `lvh` (barres du navigateur masquées) pour que le pied ne se montre pas
  quand Safari réduit ses barres ; contenu centré en `svh` (barres visibles),
  repli `vh`. `margin-top` du pied de page à 0 sur l'accueil.
- Vérifié dans Chromium (iPhone SE, 13, 15 Pro Max, Pixel 7, iPad, paysage,
  1280×800, 1366×620, 1440×900, 1920×1080 ; clair et sombre) : haut du pied
  de page ≥ hauteur de l'écran partout, pas de défilement horizontal, aucune
  erreur JS. Sur iPhone SE (568 px), le contenu dépasse déjà l'écran
  (inchangé).
- Correctif iPhone (Safari iOS 26) : le pied de page restait visible sous la
  barre d'adresse flottante. Safari dessine la page jusqu'en bas de l'écran,
  sous la barre, mais `vh`/`lvh` s'arrêtent au-dessus d'elle (~100 px de
  moins). Sur écran tactile (`pointer:coarse`), `setScr()` pose `--scr` =
  hauteur physique de l'écran (`screen.height`, ou la plus petite dimension
  en paysage) et `#v0` prend `max(100lvh, --scr) - --hh`. Le contenu reste
  centré en `svh`. Chromium ne reproduit pas la barre flottante : à vérifier
  sur l'iPhone de l'utilisateur.
- Correctif suivant : une bande sombre unie apparaissait sous la barre de
  Safari. Le calque fixe du dégradé (`body::before`, `inset:0`) s'arrêtait
  au-dessus de la barre ; dessous, on voyait le fond uni de la page (avant,
  le pied de page couvrait cette zone). Le calque prend désormais
  `height:max(100lvh, --scr)` depuis le haut. À vérifier sur iPhone.
- Le correctif précédent (allonger `body::before`) n'a pas suffi : sur la
  capture iPhone, la zone sous la barre était exactement `--bg` (#0f1117).
  Safari iOS 26 dessine sous sa barre le contenu qui défile (on y voyait le
  pied de page avant), mais coupe les éléments `position:fixed` au-dessus
  d'elle. Le dégradé de l'accueil est donc porté par `#v0::before`
  (`position:absolute`, remonte de `--hh` sous l'en-tête, descend jusqu'au
  bas de `#v0`) ; `body.home::before` passe à `opacity:0`. Les autres pages
  gardent le calque fixe. Effet : sur l'accueil, le dégradé défile avec la
  page au lieu de rester fixe.
- `setScr()` resserré : seulement Safari 26 sur iPhone en portrait (pas
  Chrome/Firefox/Edge iOS, pas Android, pas le paysage, où `lvh` suffit), et
  `--scr` = hauteur de l'écran − barre d'état (la page commence sous elle :
  59 pt Dynamic Island, 44 pt encoche, 20 pt bouton ; valeurs basses pour
  rester sous le bord). iPhone 16 Pro simulé : pied de page à 3 px sous le
  bas de l'écran (avant : ~60 px).

## 17 décembre 2026 – Réponse FortiGuard

- FortiGuard a reclassé `matchtonpresident2027.fr` le 17 décembre (18 h 29,
  heure de Paris) dans **« Political Organizations »**, pas dans « News and
  Media » comme demandé. Le domaine n'est plus « non classé ».
- L'accès depuis le réseau de bureau dépend désormais de la politique du
  pare-feu : cette catégorie est souvent bloquée en entreprise. Le
  changement peut aussi mettre un moment à arriver (cache du filtrage).
- À faire : tester depuis le réseau de bureau. Si c'est bloqué, contester la
  catégorie via https://www.fortiguard.com/contactus (site d'information
  indépendant, pas une organisation politique : aucun parti, aucune
  consigne de vote) ou demander une exception au service informatique.

## 17 décembre 2026 – Accueil : s'adapte au téléphone et au navigateur

- Retour utilisateur : parfait sur Safari (iPhone 17) ; sur Brave iOS, barres
  du bas opaques et plus hautes, le pied de page ne commençait pas juste
  au-dessus ; sur iPhone 14, « Voir les programmes » était coupé.
- Brave iOS a le même user-agent que Safari : exclu de la règle Safari 26 via
  `navigator.brave` (Chrome, Firefox, Edge, Opera, Google, DuckDuckGo exclus
  par leur user-agent). Hors Safari 26, l'accueil prend `100svh` (barres
  affichées) au lieu de `100lvh` : le pied de page commence juste au-dessus
  de la barre du navigateur.
- `fitHero()` (mobile, < 860 px) : mesure le contenu de l'accueil et la
  hauteur visible (relevée au chargement et à chaque changement de largeur,
  pas quand Safari replie ses barres) ; si ça dépasse de plus de 40 px, classe
  `.tight` (espacements et textes réduits, boutons 50/46 px) ; puis réduit la
  carte (`--st`, de 1 à 0,55, `margin-bottom` compensé). Rappelée à chaque
  retour sur l'accueil.
- Ordinateur à écran peu haut (≤ 760 px) : marges de l'accueil réduites.
- Vérifié dans Chromium (hauteurs estimées des vrais navigateurs) : iPhone 17
  Pro Safari et Brave, iPhone 14 Safari et Brave, iPhone SE, 15 Pro Max,
  Pixel 7, Galaxy S9, iPad, 1280×800, 1366×620 : tout le contenu tient, pied
  de page au bas de l'écran (Safari 26 : sous le bord), aucune erreur JS.
  Paysage sur téléphone : le contenu dépasse (défilement), inchangé.

## 18 décembre 2026 – Match : expliquer un 1er candidat hors de la famille majoritaire

- Retour utilisateur : Attal 1er (15 %) alors que la famille « Gauche » faisait
  43 % (Arthaud 13, Glucksmann 13, Mélenchon 8, Roussel 5, Hollande 4).
  Raison : `mAttrib()` partage une réponse entre les candidats à égalité ;
  les candidats d'une même famille, souvent d'accord, se divisent les points.
- Ajout dans l'encadré du résultat d'un bloc « Pourquoi X alors que tes
  réponses penchent … ? », affiché seulement si la famille majoritaire n'est
  pas celle du 1er candidat et compte au moins 2 candidats. Texte généré pour
  toutes les familles (`FAMP`, `FAMA`, `FAMD`, `FEM` pour elle/lui).
- Testé dans Chromium sur 3 000 parties tirées au hasard (réponses
  aléatoires) : aucune erreur JS ; le bloc apparaît dans ~40 % des parties
  aléatoires (surtout « à gauche », 5 candidats dans cette famille).

## 18 décembre 2026 – Match : nouveau classement, barres au lieu du camembert

- Décision de l'utilisateur : quand plusieurs candidats sont à égalité les plus
  proches d'une réponse, **chacun compte la réponse en entier** (plus de
  partage). Score d'un candidat = part des réponses (non passées) où il est le
  plus proche, à un cran au plus. Le total peut dépasser 100 %. L'affinité
  départage les égalités. Fonction `mRank()` (utilisée aussi pour la
  statistique « Meilleur match » et « Copier mon résultat »).
- Le camembert « Ton président idéal » est supprimé (il exigeait un total de
  100 %, donc le partage, et contredisait le classement). Les barres de « Ton
  classement » viennent juste après l'encadré, à l'échelle absolue (0-100 %).
- « Par famille politique » devient une section à part (`mRenderFam`) :
  chaque réponse est partagée entre les **familles** distinctes des candidats
  les plus proches (et non plus entre candidats), total 100 %.
- Le bloc « Pourquoi X alors que… » ajouté plus tôt dans la journée est retiré :
  la nouvelle méthode supprime la cause.
- Simulation (4 000 joueurs calqués sur un candidat, 30 questions, 30 % ou 50 %
  de réponses décalées d'un cran) : bon candidat retrouvé 69 % / 63 % des fois
  (avant : 65 % / 56 %), bonne famille 76 % / 71 % (avant : 74 % / 68 %).
  Aucune erreur JS ; mobile et ordinateur, clair et sombre vérifiés.
- Suite (même jour) : sur une partie réelle, Attal 1er à 30 % mais « Centre »
  à 12 % : Attal était souvent à égalité avec des candidats d'autres familles,
  et les familles se partageaient encore la réponse. Les familles suivent
  désormais la même règle que les candidats : une famille compte une réponse
  en entier dès qu'un de ses candidats est parmi les plus proches. Score
  famille ≥ score de son meilleur candidat (vérifié sur 18 000 parties
  aléatoires). Affichage en barres séparées (0-100 %), plus de barre empilée ;
  `mRound` et `.fbar` supprimés. Note « profil mixte » si au moins 3 familles
  atteignent 20 %.
- Suite : « affinité 72 % » incompris (Arthaud, 8 positions connues sur 30).
  1. L'affinité devient le **taux d'accord** brut sur les questions où la
     position est connue, affiché avec ce nombre : « Tu es d'accord à X % avec
     ses positions, sur les N questions où on les connaît » (encadré),
     « d'accord X % sur N q. » sous chaque nom du classement et dans le détail.
  2. Avertissement « On ne connaît sa position que sur N de tes questions »
     dès que N < max(5, réponses/3) (10 sur 30) ; « peu de données » dans le
     classement (fonction `LOW`). Avant : seuil fixe de 5.
  3. Départage des égalités : `K` passe de 5 à 10 (taux tiré vers 50 % quand
     peu de positions sont connues). Simulation : quasi aucun effet sur le
     classement (l'affinité ne sert qu'aux égalités ; un candidat sans
     position ne peut déjà pas gagner la question).
- Constat : sur 30 questions, positions connues en moyenne : Arthaud 7,4,
  Hollande 5,5, Polony 4,8, Lalanne 3,7, Riner 2,1 ; Le Pen 14,9, Zemmour
  14,1, Glucksmann 13,6, Attal 13,2. À faire : compléter les positions
  manquantes (`QS[...].p`) depuis les programmes, surtout Arthaud.

## 19 décembre 2026 – Match : Mélenchon et le RIC

- Signalé : à la question RIC, un joueur « très d'accord » ne voyait pas
  Mélenchon parmi les plus proches. Sa position était codée « d'accord » (1)
  alors que le RIC (révocatoire, législatif, abrogatoire et constituant) est
  une mesure phare de son programme (`prog/melenchon.json`, « 6e République »).
  Passée à « très d'accord » (2). Villepin et Roussel restent à 1 (le RIC
  n'apparaît pas dans leurs programmes).
- Rappel du fonctionnement : sous chaque réponse, seuls les candidats au plus
  petit écart sont affichés ; un candidat à un cran disparaît dès qu'un autre
  a exactement le même avis.
- Suite (même jour) : revue des 60 questions du Match face aux programmes
  complets (`prog/` : Mélenchon, Dupont-Aignan, Philippe, Villepin).
  35 corrections ou ajouts, tous tirés d'une mesure explicite du programme :
  - Mélenchon : 35 h (-2), jours de carence (-2), droit du sol (-2), réduire
    l'immigration (-2), présomption de légitime défense (-1 → -2), magistrats
    (1), assureurs privés (-2, « 100 % Sécu »), urgences à moins de 45 min (2),
    supprimer Parcoursup (2).
  - Dupont-Aignan : impôts de production (1), 100 Md€ d'économies (1, il en
    prévoit 40), Smic (2), héritages (-1), libre-échange (1 → 2), 65 ans (-2),
    60 ans (-1), indexation des pensions (2), droit du sol (2), asile à la
    frontière (1 → 2), aides réservées (2), peines planchers (2), prisons (2),
    expulsions (2), magistrats (2), primauté du droit national (1 → 2), ARS
    (2), Parcoursup (-1, le réformer), service civique obligatoire (2).
  - Philippe : 100 Md€ d'économies (1 → 2, il en prévoit 150), cotisations
    contre dépenses (2), pénibilité (1), droit du sol (2, fin de toute
    acquisition automatique), expulsions (1, double peine), agences (1),
    service national obligatoire (2).
- Question Smic : « au moins 1 500 € net » était déjà atteint (1 502 € net
  depuis le 1er décembre 2026). Passée à 1 600 € net ; les positions restent
  valables (Mélenchon 1 700, Roussel ~1 740, Glucksmann +200 €, Arthaud
  2 000, Dupont-Aignan 1 600).
- Non vérifiables faute de programme complet dans `prog/` : Le Pen, Zemmour,
  Retailleau, Attal, Glucksmann, Lisnard, Roussel, Arthaud, Polony, Riner,
  Hollande, Lalanne. À faire : même revue quand leurs programmes seront
  ajoutés.
- Tâche planifiée « Match ton président : mise à jour et mise en ligne
  quotidiennes » (tous les jours à 17 h 43, heure de Paris) : fait chaque jour
  la totale (sondages, programmes, analyses, audit complet des positions du
  quiz, chiffres et sources) et, à la demande de l'utilisateur, met en ligne
  elle-même sur `main` si toutes les vérifications passent. Un changement
  douteux (position incertaine, statut d'un candidat, algorithme) reste sur
  sa branche et est signalé dans le résumé.

## 19 décembre 2026 – Match : familles ramenées à 100 %

- Retour utilisateur : « Gauche 60 %, Centre 37 %… » (total > 100 %) n'est pas
  clair. Le comptage ne change pas (une famille marque un point par réponse
  dès qu'un de ses candidats est parmi les plus proches, `mAttrib`) ; seul
  l'affichage change : part des points de chaque famille sur le total des
  points, arrondie pour faire exactement 100 % (plus forts restes). L'ordre
  des familles est inchangé. La note « profil mixte » garde son seuil sur le
  score brut (3 familles ≥ 20 % des réponses).
- Contrepartie, expliquée sous le titre : une famille peut afficher moins que
  son meilleur candidat (les deux chiffres ne mesurent pas la même chose).
- Testé sur 4 000 parties aléatoires : total toujours 100 %, aucune erreur JS ;
  mobile sombre et ordinateur clair.

## 19 décembre 2026 – Match : un seul pourcentage, le taux d'accord

- Retour utilisateur : deux pourcentages par candidat (part des réponses où il
  est le plus proche, et taux d'accord) incompréhensibles ensemble (ex.
  Mélenchon « 0 % » mais « d'accord 28 % »). Décision de l'utilisateur : un
  seul pourcentage, le taux d'accord, et cohérence garantie entre le n°1 et la
  famille en tête.
- Classement (`mRank`) : candidats classables (`elig` : position connue sur au
  moins un cinquième des réponses et au moins 3) triés par taux d'accord
  (`pct`), puis par nombre de positions connues. Les non classables sont dans
  un groupe à part « Non classés : positions trop peu connues ». Remplace le
  classement par questions gagnées du 18 décembre.
- Familles (`mRenderFam(r,res)`) : chaque famille prend le taux de son candidat
  le mieux classé (nommé entre parenthèses) ; la famille en tête est donc
  toujours celle du n°1. Plus de répartition sur 100 %. Note « profil mixte »
  si la 3e famille est à 5 points ou moins de la 1re.
- Inchangé : « Plus proche » question par question (`mAttrib`), profil par
  thème.
- Simulation (3 000 joueurs calqués sur un candidat par cas, 30 % ou 50 % de
  réponses décalées d'un cran) : bon candidat en tête 69 % / 56 % (10 q.),
  90 % / 81 % (20 q.), 97 % / 91 % (30 q.), contre 57 / 45, 70 / 54, 74 / 58
  avec les questions gagnées. Trier par taux ajusté (`adj`) gagnerait 1 à 4
  points, mais l'ordre ne suivrait plus le pourcentage affiché.
- Vérifié sur 6 000 parties aléatoires : n°1 = carte du haut, famille en tête =
  famille du n°1 dans 100 % des cas, ni NaN ni erreur JS ; mobile et
  ordinateur, clair et sombre.
- Suite : une famille dont aucun candidat n'est classable (ex. « Hors partis »
  avec Villepin sur 3 questions) apparaissait en bas avec un taux plus élevé
  que celles du dessus. Elle n'a plus de barre : mention « Pas assez de
  données pour : … ». L'ordre des familles suit toujours le pourcentage
  (vérifié sur 3 000 parties).
- Suite : « Non classés » avec un pourcentage (Villepin 68 % sur 2 questions)
  jugé bizarre. Les candidats non classables n'ont plus de barre ni de
  pourcentage : une phrase « Pas de score pour X (2 questions), … » sous le
  classement. La mention « peu de données » est retirée du classement (elle
  reste dans l'encadré du n°1 via `LOW`).

## 19 décembre 2026 – Match : audit complet de cohérence et de fiabilité

Relecture de tout le calcul et de l'affichage du résultat, puis simulations
(scripts dans le scratchpad, non versionnés).

Incohérences trouvées et corrigées :
- Profil thème par thème : le gagnant d'un thème pouvait être un candidat
  « non classé » (15 à 29 % des lignes) ou connu sur 1 seule des 3 questions
  du thème (55 % des thèmes en 30 questions) ; « 100 % · 3 q. » laissait
  croire à 3 questions. Désormais : seuls les candidats classés, connus sur au
  moins la moitié des questions du thème ; affichage « 68 % · 2 q. sur 3 ».
- Carte du haut : si aucun candidat n'est classable (presque tout passé), elle
  affichait quand même un candidat et un pourcentage alors que le classement
  disait « pas de score ». Remplacée par « Pas de résultat fiable » + Rejouer.
- Détail par candidat : plus de pourcentage pour un non-classé (« non classé ·
  N q. »). « Copier mon résultat » ne cite que des candidats classés.
  Statistique « Meilleur match » : seulement si le n°1 est classé.
- `mScore` trie maintenant comme le classement (le taux ajusté `adj` et `K`,
  devenus inutiles, sont supprimés) ; `mRank` ne fait plus que l'appeler.
- Texte « Calcul » : précise que « Pas d'avis » compte comme le milieu de
  l'échelle, et la règle des thèmes.

Contrôles (1 424 parties jouées à l'écran, dont 10 sans candidat classable) :
carte du haut = n°1, pourcentages du classement et des familles toujours
décroissants, famille en tête = famille du n°1, aucun pourcentage pour un
non-classé, ni NaN ni erreur JS. Mobile et ordinateur, clair et sombre.

Fiabilité (joueurs calqués sur un candidat, 30 % de réponses décalées d'un
cran, 10 % « pas d'avis », 5 % passées ; candidats d'au moins 17 positions) :
- n°1 = bon candidat : 60 % (10 q.), 84 % (20 q.), 94 % (30 q.) ; dans le top 3 :
  81 / 97 / 99 % ; bonne famille : 71 / 90 / 96 %.
- Même n°1 en rejouant (autres questions tirées) : 42 / 73 / 89 %.
- Candidats peu renseignés quasi introuvables : Hollande (11 positions) 40 %,
  Polony (10) 35 %, Lalanne (7) 1 %, Riner (5) 0 % en 30 q. Limite des données.

Biais de neutralité mesurés (non corrigés, décision à prendre) :
- Réponses au hasard : n°1 de 2 % (Dupont-Aignan, 40 positions) à 13-14 %
  (Villepin 22, Arthaud 17). Cause 1 : un taux calculé sur peu de questions
  varie plus, donc finit plus souvent en tête. Cause 2 : « Pas d'avis » = milieu
  de l'échelle avantage les candidats aux positions nuancées (±1) : avec « pas
  d'avis » partout, Villepin 60 %, Attal 54 %, Dupont-Aignan et Mélenchon 41 %.
- Variante testée « Pas d'avis ne compte pas (comme passer) » : bon candidat
  85-87 % / 94-96 % (20 / 30 q.) au lieu de 83 / 93 ; avec 40 % de « pas
  d'avis », 69 / 84 % au lieu de 59 / 72 ; profils mixtes un peu mieux
  retrouvés. Le lissage vers 50 % (ancien `adj`) réduirait encore le biais
  mais rend le pourcentage affiché moins lisible (déjà écarté le 18 décembre).

## 19 décembre 2026 – Match : « Pas d'avis » ne compte plus

- Décision de l'utilisateur (remplace celle du 16 décembre) : « Pas d'avis »
  ne compte pas dans le calcul, comme « Je passe ». Le bouton reste. Fonction
  `AVIS(a)` : réponse ni passée ni « pas d'avis », utilisée pour le résultat,
  les thèmes, « Tes réponses » (« Toi : pas d'avis (ne compte pas dans le
  calcul) ») et la statistique « Meilleur match ». La carte du haut indique
  « sur N réponses avec un avis ; X « pas d'avis » et Y questions passées ne
  comptent pas ». Textes de l'accueil du Match et du « Calcul » mis à jour.
- Raison : compté comme le milieu de l'échelle, « pas d'avis » avantageait
  les candidats aux positions nuancées (±1).
- Simulation (mêmes joueurs que l'audit) : bon candidat n°1 59 / 86 / 94 %
  (10 / 20 / 30 q.), top 3 75 / 96 / 98 %, bonne famille 71 / 90 / 97 % ; même
  n°1 en rejouant 41 / 77 / 91 %. Contrôles d'affichage sur 1 410 parties : aucune
  anomalie (dont : retirer les « pas d'avis » ne change pas le résultat).
- Limite restante : avec peu de réponses comptées, un candidat connu sur 3
  questions seulement peut arriver n°1 (avertissement « prends ce résultat
  avec prudence » affiché). Remède : compléter les positions.

## 19 décembre 2026 – Match : positions complétées (candidats peu renseignés)

- Demande de l'utilisateur : compléter les positions des candidats peu
  renseignés. Source principale : Votons 2027, qui relève les programmes
  officiels mesure par mesure (consulté le 19 décembre). Règle suivie : une
  position seulement si la mesure la dit clairement ; ±1 si elle est
  partielle ; rien en cas de doute.
- Nombre de positions sur 60 : Lisnard 22 → 38, Retailleau 25 → 31,
  Roussel 24 → 30, Arthaud 17 → 19, Villepin 22 → 23, Polony 10 → 11,
  Lalanne 7 → 8. Riner (5) et Hollande (11) inchangés (voir plus bas).
- Lisnard (programme Nouvelle Énergie, 245 mesures) : règle d'or sur les
  dépenses de fonctionnement (1), dérogations à la durée légale du travail
  (1), heures sup défiscalisées pour les soignants (1), fin de
  l'automaticité du droit du sol (2, comme Philippe), quotas de main-d'œuvre
  qualifiée (1), regroupement familial sous conditions et titres « vie
  privée et familiale » strictement limités (2), asile demandé dans les
  consulats (2), prestations non contributives après 5 ans (2), peines
  planchers pour les récidivistes (2), expulsion systématique des condamnés
  pour délits graves (1), procureurs doublés (2), primauté du droit national
  en matière migratoire (1), littérature, histoire et fondamentaux (2), EPR
  et petits réacteurs (2), fin des dérogations des renouvelables (1),
  sortie du nucléaire (-2). Corrigés : ISF -1 → -2 (il supprime aussi
  l'IFI), AME 1 → 2 (supprimée), réduire l'immigration 1 → 2 (titres de
  séjour divisés par huit).
- Retailleau (avecretailleau.fr/projet, 133 mesures) : âges liés à
  l'espérance de vie (1), taux plein à 63 ans pour les carrières complètes
  et pénibilité par branche (1), asile retenu aux frontières et transféré
  vers des pays tiers sûrs (1), clause de sauvegarde nationale (1), agences
  supprimées ou rapatriées (2), lire-écrire-compter, mathématiques, histoire
  (2). Corrigés : cotisations 1 → 2 (30 Md€ par an, la moitié en salaire
  net), AME 1 → 2 (supprimée). Rien sur la santé (thème « à venir ») ni
  sur les prisons et les peines.
- Roussel (programme de 2022 « La France des jours heureux », repris par
  Votons, la même source que ses autres positions) : accords de libre-échange
  remis en cause (1), changements institutionnels majeurs (1), revalorisation
  des enseignants (1), 2 à 4 élèves de moins par classe (2), suppression de
  Parcoursup (2), politique climatique de 140 Md€ par an (1).
- Arthaud (dépliant LO de novembre 2026) : suppression de la TVA (2),
  classes surchargées (1). Corrigé : postes de fonctionnaires -1 → -2
  (centaines de milliers d'embauches dans les services publics).
- Villepin (`prog/villepin.json`) : mathématiques et compréhension de
  l'écrit en chantier présidentiel (1). Le reste du programme ne répond pas
  aux autres questions.
- Polony (« 15 mesures pour changer la France » et propositions du site
  npolony.fr, aussi relevées par Votons) : salaires des enseignants
  augmentés d'au moins 20 % (2, mesure n° 6 « Enseignants »). Corrigé : gros
  patrimoines et héritages 1 → 2 (5 Md€ de recettes en plus). Non retenu :
  « rendre aux maires leur pouvoir d'agir » (autonomie fiscale des
  communes), qui ne vise que l'Outre-mer.
- Lalanne (27 mesures, identiques sur son site officiel
  dieudolalanne2027.com) : baisse radicale des impôts et des charges des
  PME (1, comme Riner). lalanne2027.com est un domaine en vente, pas un site
  de campagne.
- Écartés par prudence : clauses miroirs ou de réciprocité (Lisnard,
  Retailleau) comptées comme suspension du libre-échange ; maisons de santé
  (Lisnard, Polony) comptées comme médecins salariés ; seuil du RIP abaissé
  (Retailleau) compté comme RIC.
- Fiches Programmes mises à jour (mesures, note, sources) : Arthaud,
  Lisnard (la note ne parle plus de « cette conversation »), Polony (fiche
  complète au lieu d'« orientations générales »), Retailleau, Roussel.
  Hollande : statut corrigé, il attend désormais janvier pour se décider
  (liste LCP mise à jour le 3 décembre 2026). Note « Limites » du Match :
  positions au 19 décembre 2026.
- Réseau : l'utilisateur a autorisé lcp.fr, www.npolony.fr,
  dieudolalanne2027.com, lalanne2027.com, www.lejdd.fr et www.slate.fr. Le
  JDD et Slate refusent quand même les lectures automatiques (403 renvoyé
  par le site) : pas contourné.
- Riner : rien de neuf dans l'article de LCP (orientations déjà prises en
  compte), pas de programme (Votons : « en cours de collecte »). D'après un
  résumé de recherche, le JDD (visite à la prison de Béziers, 27 novembre)
  rapporte qu'il veut de nouvelles places de prison, sans chiffre : à
  ajouter (1) si on peut lire l'article. Hollande : l'article de LCP sur son
  livre « Unir » ne donne rien de plus que ses 11 positions.

## 19 décembre 2026 – Match : seuil de classement relevé à un tiers

- Retour utilisateur (site en ligne, partie de 30 questions) : Arthaud
  première à 86 % alors que sa position n'était connue que sur 7 des 30
  réponses ; suivaient de Villepin (78 %, 10 questions) et Philippe (68 %,
  15). Le profil par thème plaçait pourtant le joueur à droite en économie :
  les questions connues d'Arthaud tombaient presque toutes hors de
  l'économie. Deuxième signalement du même genre (voir le 17 décembre).
- Cause : un candidat était classé dès qu'on connaissait sa position sur un
  cinquième des réponses (6 sur 30). Un taux calculé sur peu de questions
  varie beaucoup, finit plus souvent en tête, et peut ne refléter qu'un ou
  deux thèmes.
- Règle : classé seulement si sa position est connue sur au moins un tiers
  des réponses avec un avis (et au moins 3) : 10 sur 30, 7 sur 20, 4 sur 10.
  C'était déjà le seuil de l'avertissement « prends ce résultat avec
  prudence », qui ne sert plus que dans les petites parties (`LOW` : moins
  de 5 positions connues). Textes mis à jour : « Pas de résultat fiable »,
  « Pas de score pour… » (« il en faut au moins un tiers, et au moins 3 »),
  « Calcul ».
- Avec les réponses de la capture : Arthaud passe dans « Pas de score » ;
  n°1 de Villepin (78 %, 10 questions), puis Philippe, Attal, Glucksmann.
- Simulations (scripts du scratchpad, non versionnés) :
  - réponses au hasard : n°1 connu sur moins d'un tiers des réponses dans
    28 % des parties de 30 questions, 0 % désormais ;
  - positions inconnues imaginées d'après les candidats voisins (test
    seulement) : écart moyen entre le n°1 affiché et le vrai plus proche
    inchangé (6,5 points en 30 questions), n°1 « peu connu » 17 % → 0 % ;
  - joueurs calqués sur un candidat (≥ 17 positions) : bon n°1 61 / 82 /
    89 % (10 / 20 / 30 q.) contre 62 / 87 / 96 %. La baisse vient d'Arthaud
    (93 → 20 % en 30 q.) et de Villepin (94 → 80 %) ; les autres sont
    stables ou mieux retrouvés (Lisnard 94 → 97 %, Roussel 94 → 96 %).
  - Hollande et Polony (11 positions) ne peuvent plus être classés en 30
    questions. Remède : compléter les positions, surtout Arthaud (19, dont
    aucune en sécurité, Europe, institutions ni écologie).
- Contrôles d'affichage (1 418 parties jouées à l'écran) : aucune anomalie,
  aucun classé connu sur moins d'un tiers des réponses.

## 19 décembre 2026 – Match : positions d'Arthaud complétées (Lutte ouvrière)

- Pour compenser le nouveau seuil, positions d'Arthaud lues sur le site de
  Lutte ouvrière (www.lutte-ouvriere.org, autorisé par l'utilisateur) :
  brochure de campagne « Présidentielle 2027 » (juin 2026) et éditorial
  signé Nathalie Arthaud « Le Pen : une préférence… patronale » (7 décembre
  2026). Seulement ce qui est dit explicitement. 19 → 29 positions :
  - impôts de production en baisse (-2) : dénonce les baisses d'impôts des
    grands groupes et la promesse de Le Pen de « baisser encore les impôts
    des entreprises » ;
  - suspendre le libre-échange et surtaxer les importations (-2) : chapitre
    « Contre le protectionnisme » (« ne protège ni l'emploi ni les
    salaires ») ;
  - limiter l'indemnisation du chômage (-2) : dénonce la volonté de
    « réduire les indemnités des chômeurs » ;
  - baisser les cotisations pour augmenter le net (-2) : reproche à Le Pen
    de financer les hausses de salaire par des baisses de cotisations ;
  - jours de carence (-2), âge de départ à 65 ans (-2) : dénonce « de
    nouveaux jours de carence » et le recul de l'âge de départ ;
  - retraite à 60 ans (1) : reproche à Le Pen d'avoir renoncé à « la
    retraite à 60 ou 62 ans » (pas de revendication chiffrée, d'où 1) ;
  - capitalisation (-2), durée de cotisation allongée (-2) : dénonce la
    capitalisation et les « 40 à 42 annuités » du projet de Le Pen ;
  - expulsion systématique des étrangers condamnés (-2) : « À bas les
    barbelés, les traques, les expulsions ! ».
- Non retenus faute de texte explicite : retraite anticipée (pénibilité),
  droit du sol, OTAN, sortie de l'UE, institutions, nucléaire, école. La
  recherche du site renvoie une erreur 403 (non contournée).
- Fiche Programmes d'Arthaud : économie et retraites complétées, note et
  sources (brochure, éditorial).
- Simulations avec le seuil d'un tiers et ces positions :
  - joueurs calqués sur un candidat (≥ 17 positions) : bon n°1 65 / 88 /
    95 % (10 / 20 / 30 q.), contre 62 / 87 / 96 % avant le changement de
    seuil ; Arthaud retrouvée 78 / 94 / 99 % ; Villepin 46 / 68 / 78 %
    (contre 44 / 81 / 94 %) ; Hollande et Polony quasi jamais classés en
    30 questions ;
  - même n°1 en rejouant : 47 / 79 / 91 % (inchangé) ;
  - réponses au hasard : n°1 connu sur moins d'un tiers des réponses 0 %
    (28-30 % avant) ;
  - positions inconnues imaginées d'après les voisins : écart moyen au vrai
    plus proche 6,1 points en 30 q. avec l'ancien seuil comme avec le
    nouveau.
- Contrôles : 1 411 parties jouées à l'écran sans anomalie ; aucune erreur
  JS ; mobile et ordinateur, clair et sombre.

## 19 décembre 2026 – Match : thèmes peu renseignés complétés (sécurité, santé, puis le reste)

- Question de l'utilisateur : pourquoi Roussel n°1 puis Villepin n°2 ? Ils
  n'étaient comparés que sur 9 et 11 de ses réponses (Villepin presque
  inconnu en immigration, sécurité et santé). Demande : compléter les thèmes
  peu renseignés, sécurité et santé d'abord, pour tous les candidats. Même
  règle qu'avant : une position seulement si la source la dit clairement,
  ±1 si elle ne répond qu'en partie, rien en cas de doute, jamais déduite
  d'un autre candidat ni de la famille.
- Sources : pages thématiques de Votons 2027 (consultées le 19 décembre),
  qui citent les programmes officiels mesure par mesure, et les programmes
  complets déjà repris dans `prog/`.
- 28 positions ajoutées, 2 corrigées. Positions sur 60 : Mélenchon 33 → 41,
  Glucksmann 27 → 32, Le Pen 29 → 33, Philippe 29 → 32, Villepin 23 → 26,
  Dupont-Aignan 40 → 43, Roussel 30 → 31, Attal 27 → 28.
- Mélenchon (« L'Avenir en commun » 2027, melenchon2027.fr) :
  - places de prison (-1) : « Sortir de la logique du tout carcéral… »,
    avec un « mécanisme contraignant de régulation carcérale » ;
  - centres de santé et médecins salariés (2) : « Mailler le territoire de
    centres de santé publics en exercice salarié », « Recruter des médecins
    salariés du public » ;
  - AME (-2) : l'intégrer au régime général, « abroger les restrictions
    d'accès instaurées en 2026 et renforcer sa couverture » ;
  - asile à l'étranger ou à la frontière (-1) : « Refuser d'appliquer le
    pacte européen sur la migration et l'asile », « Garantir sans
    concession le droit d'asile » ;
  - supprimer des agences (-1) : donner aux opérateurs de l'État (Cerema,
    ONF, OFB, Météo-France…) « le personnel et les budgets nécessaires » ;
  - moins d'élèves par classe (2) : sous « la moyenne européenne de 19 » ;
  - uniforme obligatoire (-2) : « Arrêter l'expérimentation de
    l'uniforme » ;
  - enseignants +15 % (1) : point d'indice +10 % et grilles revalorisées,
    sans chiffre propre aux enseignants.
- Le Pen (« 22 mesures » du RN, relevées par Votons) : magistrats (2,
  « doublement du nombre de magistrats »), impôts de production (2,
  supprimer la CFE et « les impôts de production »), libre-échange (1,
  « revoir les accords de libre-échange qui ne respectent pas les intérêts
  de la France »), cotisations (1, hausse des salaires de 10 % exonérée de
  cotisations patronales). Corrigé : perpétuité réelle 1 → 2 (« Établir
  une perpétuité réelle »).
- Philippe (propositions phares d'edouardphilippe.fr, relevées par Votons) :
  pouvoirs des maires (1, « Donner un pouvoir de sanction pénale aux
  maires »), intégration européenne (1, « Achever le marché unique
  européen », union européenne des marchés de capitaux), fondamentaux (1,
  primaire recentré sur lire, écrire et compter). Corrigé : expulsion des
  étrangers condamnés 1 → 2 (« Être intraitable avec les étrangers
  délinquants : expulsion immédiate et fin des aides sociales »).
- Glucksmann (« L'Acte I » de Place publique, relevé par Votons) :
  magistrats (1, « Augmenter les effectifs des services judiciaires et
  pénitentiaires »), centres de santé (1, « centres ou maisons de santé,
  dispensaires, permanences mobiles » : pas de médecins salariés cités),
  réduire l'immigration (-1, voies légales d'immigration de travail et
  régularisation facilitée des travailleurs sans papiers), RIC (1, « droit
  d'initiative citoyenne » avec « des référendums à l'échelle locale et
  nationale »), nouvelle Constitution (2, convention citoyenne qui
  « jettera les bases d'une assemblée constituante »).
- Villepin (« Réussir à nouveau », lafrancehumaniste.fr) : expulsion des
  étrangers condamnés (1, réadmission des personnes sous OQTF « en
  priorisant » celles qui troublent l'ordre public) ; retraite à 65 ans
  (-1) et durée de cotisation liée à l'espérance de vie (1) : régime par
  points où « chacun part à l'âge qu'il souhaite » selon une formule qui
  intègre « l'espérance de vie ».
- Dupont-Aignan (debout-la-france.fr) : cotisations (1, Smic à 1 600 € net
  « en baissant d'autant les cotisations salariales »), quotas (1, quotas
  d'étudiants étrangers par filière et par pays), maires (1, « Renforcer
  l'autorité et le statut des maires », pouvoirs de police accrus).
- Roussel (programme de 2022, même source que ses autres positions) :
  limiter l'indemnisation du chômage (-1, abrogation de la loi El Khomri,
  des ordonnances Macron et de la réforme de l'assurance-chômage).
- Attal (attalpresident.fr, relevé par Votons) : fondamentaux (1,
  certificat d'études en fin de CM2 et année passerelle « consacrée à la
  lecture, à l'écriture et au calcul »).
- Non retenus, source pas assez nette : assureurs privés (Glucksmann,
  Dupont-Aignan), centres de santé (Le Pen, Lisnard, Polony, Dupont-Aignan,
  Villepin : maisons de santé seulement), urgences et maternités (Lisnard,
  Roussel, Villepin), sortie de l'UE (Retailleau, Roussel), intégration
  européenne (Roussel), OTAN et subventions aux renouvelables (Philippe),
  ISF et gros patrimoines (Le Pen), places de prison (Villepin : places de
  semi-liberté ; Polony), retraite à 60 ans (Villepin), RIC et nouvelle
  Constitution (Attal), nouvelle Constitution (Dupont-Aignan), maires
  (Mélenchon ; Polony : Outre-mer seulement), fondamentaux (Mélenchon).
  Assurance maladie de Roussel laissée à -1.
- Rien de neuf : Retailleau (sécurité et santé encore « à venir » sur son
  site d'après Votons ; rien de net dans la presse), Zemmour (pas de
  programme 2027 détaillé ; la page Wikipédia sur le programme de 2022 ne
  donne pas de mesure de sécurité précise ; l'API Wikipédia a répondu 429,
  page lue normalement), Polony, Lalanne, Arthaud, Hollande (pas de page
  Votons) et Riner (pas de programme).
- Fiches Programmes : Mélenchon (immigration, prisons, santé, école ; plus
  de « pas détaillé dans ma source »), Philippe (Europe et maires au lieu de
  « pas détaillé à ce stade »), Glucksmann (santé au lieu de « volet annoncé
  pour plus tard », immigration, justice, institutions), Attal (école),
  Villepin (retraite par points, OQTF), Le Pen (perpétuité réelle,
  magistrats). Notes et sources mises à jour (Votons ajouté pour Attal,
  Glucksmann, Mélenchon, Philippe et Villepin).
- Effet sur la question de départ : Roussel et Villepin sont comparés sur 17
  questions au lieu de 15 (accord 62 % au lieu de 65 %). Villepin reste peu
  renseigné en immigration (1/7) et en santé (0/4) : son programme renvoie
  l'immigration à un « Livre blanc » et ses mesures de santé (maisons de
  santé, urgences réorganisées…) ne répondent pas aux quatre questions.
- Simulations (joueurs calqués sur un candidat, ≥ 17 positions) : bon n°1
  69 / 89 / 97 % (10 / 20 / 30 q.), contre 65 / 88 / 97 % ; Mélenchon 90 %
  en 10 q. (82 avant), Glucksmann 74 (66), Le Pen 64 (57), Roussel 66 (60),
  Villepin 53 (46) ; Retailleau 59 (67), ses voisins étant mieux
  renseignés. Même n°1 en rejouant : 51 / 82 / 94 % (47 / 79 / 91 avant).
- Contrôles : 1 427 parties jouées à l'écran sans anomalie ; aucune erreur
  JS ; mobile et ordinateur, clair et sombre ; pas de débordement
  horizontal.

## 19 décembre 2026 – Match : résultat rangé en onglets

- Sous la carte du résultat, les sections sont rangées dans 5 onglets
  (`mTabs()` dans `index.html`) : Classement, Familles, Thèmes, Réponses et
  Par candidat. Ça évite une seule page très longue sur mobile. Les boutons
  « Rejouer » / « Copier mon résultat » et la note de calcul restent
  visibles sous les onglets.
- Onglets accessibles : `role="tablist"`, flèches gauche et droite, Début
  et Fin, cibles de 44 px, retour à la ligne sur mobile (3 + 2). Un onglet
  vide (famille ou thème sans données) n'est pas affiché. Chaque nouvelle
  partie rouvre « Classement ». Si on change d'onglet en bas de la page, on
  remonte en haut des onglets.
- « Regarde le détail thème par thème ci-dessous » devient « dans l'onglet
  « Thèmes » ».
- Contrôles : aucune erreur JS, mobile sombre et ordinateur clair, pas de
  débordement horizontal.

## 20 décembre 2026 – Mise à jour quotidienne (sondages, programmes, quiz)

Sondages (A) :
- Nouvelle vague Ifop (1er tour, hypothèse principale), terrain du 14 au
  16 décembre, pour LCI, Le Figaro et Sud Radio, 1 605 inscrits : Le Pen
  31,5, Mélenchon 19, Lisnard 17, Glucksmann 11,5, Philippe 6, Attal 3,
  Retailleau 2,5, Zemmour 2,5, Roussel 2, Villepin 1,5, Dupont-Aignan 1,
  Polony 1, Riner 1, Arthaud 0,5. Sources : fiche sondax.fr et liste
  Wikipédia (le PDF de l'Ifop et celui de Sud Radio sont bloqués par le
  réseau de la tâche).
- Duels ajoutés (part de Le Pen, sauf Philippe – Mélenchon) :
  - Ifop 16 déc. : Mélenchon 66, Glucksmann 55, Philippe 57, Lisnard 51 ;
  - OpinionWay pour CNews, 14-15 déc., 1 001 inscrits (notice de la
    Commission n° 10433 : échantillon de 1 001 inscrits issu de 1 032
    personnes) : Mélenchon 68, Glucksmann 55, Lisnard 49 ;
  - YouGov pour Le HuffPost, 9-15 déc., 1 045 inscrits (notice n° 10436) :
    Mélenchon 67, Glucksmann 56, Philippe 58, Lisnard 53, Attal 60 ;
    Philippe 62 face à Mélenchon ;
  - Toluna Harris Interactive pour M6, RTL et L'Express, 15-17 déc.,
    2 059 personnes : Mélenchon 66, Lisnard 50. Source : liste Wikipédia
    (sondax.fr n'affiche pas de second tour pour ce sondage ; titre RTL :
    « les candidats au coude-à-coude pour le second tour »).
- Fiches META ajoutées pour ces 4 sondages (aucun sondage sans fiche,
  vérifié). OpinionWay du 9 déc. et Ipsos du 3 déc. : pas de duel, rien à
  ajouter (R1 ne suit que l'Ifop).
- Moyenne franceinfo : « au 11 décembre 2026, calculée à partir de 47
  sondages » (page consultée le 20 décembre) : Le Pen 32,6, Lisnard 19,3,
  Mélenchon 18,4, Glucksmann 12,5, Philippe 9, Attal, Retailleau et
  Zemmour 3,4, Villepin 2,3, Dupont-Aignan et Roussel 2, Tondelier 1,7,
  Polony 1,2, Riner 1, Arthaud 0,8. Hollande (8 %, quelques hypothèses)
  n'est pas affiché, ce que dit désormais le texte. « Mis à jour le
  20 décembre 2026 ».

Programmes (B) :
- Attal : maintient sa candidature après l'abandon de la primaire (LCP,
  14 décembre, d'après Le Figaro).
- Glucksmann : soutien de Bernard Cazeneuve (LCP, 18 décembre).
- Lisnard : fiche complétée d'après le récapitulatif LCP du 14 décembre
  (mesures « déjà annoncées », programme officiel pas encore présenté) :
  450 000 postes d'agents en moins, −3 points de CSG pour les actifs,
  sortie des 35 heures, contrat unique, suppression C3S et CVAE,
  capitalisation obligatoire, prestations non contributives après dix ans
  de résidence (cinq ans dans le programme relevé par Votons), 20 000
  places de prison, majorité pénale à 16 ans.
- Zemmour, Retailleau, Philippe : prisons et justice d'après les
  entretiens franceinfo « Nos services publics » du 12 novembre 2026 ;
  Philippe : aides aux étrangers alignées sur la moyenne européenne (site
  de campagne). Polony : communiqué du 27 octobre sur les EPR2. Hollande :
  resserrement du regroupement familial (livre Unir, franceinfo 27 août).
- « Programmes mis à jour le 20 décembre 2026 ».
- Non retenus faute de source lisible : Pigasse renonce et soutient
  Mélenchon (L'Opinion, Nouvel Obs, titres seulement) ; Cour de cassation
  et QPC de Le Pen (Club des juristes, bloqué) ; parrainages de Polony
  (chiffre déclaré) ; 74 engagements d'Attal (livret non trouvé).

Réalisme (C) : rien de nouveau lisible. Institut Montaigne : chiffrage
toujours annoncé pour le 1er trimestre 2027. Avis du HCFP sur le budget
2027 (Public Sénat, bloqué) et article du HuffPost sur les agences de
Lisnard non lus : repère de 0,4 point inchangé.

Quiz (D bis et D ter), 15 positions changées :
- D bis (programmes complets de `prog/`) : aucune correction retenue.
  Mélenchon, banques : « faire passer certaines banques de détail sous
  contrôle public » pourrait valoir 1, mais franceinfo (12 nov.) écrit
  qu'il « évacue toute nationalisation des banques » : dans le doute,
  position laissée absente.
- Lisnard (LCP, 14 déc.) : 35 heures 1 → 2 (« sortie du carcan rigide des
  35 heures »), quotas 1 → 2 (« immigration choisie par quota »),
  expulsion des étrangers condamnés 1 → 2 (« expulsion systématique des
  délinquants étrangers »), places de prison absent → 1 (20 000 places).
- Zemmour (franceinfo, 12 nov.) : fonctionnaires → 2 (« ne pas renouveler
  800 000 emplois »), peines planchers → 2, places de prison → 2
  (« 100 000 places de prison en préfabriqué » ; le direct dit 200 000).
- Retailleau (franceinfo, 12 nov.) : places de prison → 2 (40 000),
  magistrats → 1 (« un peu moins de 2 milliards » pour en recruter, sans
  nombre).
- Philippe : magistrats → 1 (« pas suffisamment de procureurs, pas
  suffisamment de juges », franceinfo 12 nov.) ; aides réservées → 1
  (aides des étrangers alignées sur la moyenne européenne : une
  restriction, pas une réservation).
- Polony : nouveaux réacteurs → 2 (EPR2 « une infrastructure
  indispensable », communiqué du 27 octobre). Sortie du nucléaire non
  retenue (pas dit explicitement).
- Hollande : regroupement familial → 1 (« resserrement des règles »).
- Positions : Lisnard 39, Zemmour 31, Philippe 34, Retailleau 33, Polony
  12, Hollande 12 ; Riner (5) et Lalanne (8) inchangés.
- Sources lues sans résultat (D ter) : pages thématiques de Votons pour
  Polony, Lalanne, Hollande (aucune page), Riner (« programme à venir »),
  Villepin, Philippe, Attal, Retailleau (santé vide), Arthaud, Zemmour ;
  npolony.fr (projet, mesures, médecin, carburants, communiqués) ;
  dieudolalanne2027.com (27 mesures déjà exploitées) ; edouardphilippe.fr
  (santé du 30 novembre : rien sur les 4 questions) ; LCP et franceinfo
  sur Riner (10, 13, 25 et 29 novembre). Arthaud : discours du 14 février
  2026, rien de net sur l'Europe. Zemmour, institutions : rien après 2022.
- Fiche du Match : « résumé des programmes au 20 décembre 2026 ».

Sources et chiffres (E) :
- Source ajoutée à la question 17 (retraite à 60 ans : 1983, 2010, 2023 ;
  Wikipédia « Retraite en France »). 37 questions sur 60 ont une source.
- Chiffres non revérifiés : insee.fr, justice.gouv.fr, senat.fr,
  vie-publique.fr, service-public.fr, ofpra, legifrance, ccomptes.fr,
  rte-france.com sont bloqués par le réseau de la tâche. Pistes vues dans
  des résumés de recherche, à confirmer : prisons au 1er novembre 2026
  (91 511 détenus, 63 434 places, 144,3 %) ; dette fin septembre 2026
  (3 631 Md€, 119,6 % du PIB, Insee du 18 décembre) ; nucléaire 68,1 % de
  la production en 2025 (RTE) ; AME 454 111 bénéficiaires en 2025 (Sénat).
  Aucun chiffre modifié sans lecture de la source.

Contrôles : script vérifié (node --check) ; Chromium : aucune erreur JS
sur les 5 vues, mobile et ordinateur, clair et sombre, sans débordement ;
360 parties jouées à l'écran (10, 20, 30 questions) sans anomalie ;
joueurs calqués sur un candidat (≥ 17 positions, 30 % décalées) : bon n°1
94,8 % en 30 questions. CNAME inchangé.

Branche non fusionnée signalée : `claude/funny-bell-nn5buf` (19 décembre,
analyse seulement dans le journal, basée sur un ancien `main`).

## 21 décembre 2026 – Mise à jour quotidienne (programmes, quiz, sources)

Sondages (A) : rien de nouveau. Dernières enquêtes de la liste Wikipédia et
de sondax.fr : Toluna Harris Interactive du 15-17 décembre, Ifop du 14-16,
déjà intégrées. Moyenne franceinfo toujours « au 11 décembre 2026, 47
sondages » (page relue le 21 décembre). Date « mis à jour le 20 décembre »
des sondages inchangée.

Programmes (B) : « Programmes mis à jour le 21 décembre 2026 ». Aucun
nouveau retrait ni ralliement trouvé depuis le 18 décembre ; statuts
inchangés (Hollande : toujours pas de décision trouvée).
- LCP, 20 décembre (« Faut-il faire payer davantage les retraités les plus
  aisés ? ») : Zemmour (âge relevé à 64 puis 65 ans, puis indexé sur
  l'espérance de vie ; répartition intégrale pour les personnes nées avant
  1980, épargne encouragée ensuite), Glucksmann (retour de l'âge légal à
  62 ans ; les retraités aisés « devront contribuer », sans seuil), Le Pen
  (son groupe a obtenu l'abandon de la désindexation partielle des pensions
  et s'est opposé au plafonnement de l'avantage fiscal des retraités).
- LCP, 7 décembre (« grand oral » sur la presse) : médias de Zemmour
  (privatisation totale de l'audiovisuel public), Le Pen (privatisation,
  deux conférences de presse par an, secret de l'enquête), Mélenchon (loi
  anti-concentration dès l'été 2027), Philippe (opposé à la privatisation),
  Villepin (fin de « l'hyperprésidence », conférences de presse régulières),
  Retailleau (gouvernement de quinze membres, dissolution et législatives
  les 6 et 13 juin 2027). Attal et Glucksmann : pas de mesure précise, rien
  ajouté.
- LCP, 11 décembre : Philippe, votations annuelles sur le modèle suisse
  (article 11 bis, livre « Le Pari de la vérité »).
- LCP, 16 décembre : Lisnard, déchéance de nationalité étendue aux
  délinquants récemment binationaux, période probatoire après la
  naturalisation.

Réalisme (C) : rien de nouveau. Institut Montaigne : chiffrage toujours
annoncé pour le 1er trimestre 2027 ; pas de nouvelle analyse de l'OFCE, de
la Cour des comptes ni du HCFP trouvée. Repère de 0,4 point inchangé.

Quiz (D bis et D ter), 4 positions changées (LCP, 20 décembre) :
- « Âge légal à 65 ans » : Zemmour absent → 2 (64 puis 65 ans) ;
  Glucksmann −1 → −2 (favorable au retour à 62 ans).
- « Durée de cotisation avec l'espérance de vie » : Zemmour absent → 1
  (c'est l'âge qui serait indexé, comme Retailleau, d'où 1).
- « Pensions toujours indexées » : Le Pen absent → 1 (abandon de la
  désindexation partielle obtenu par son groupe ; pas d'engagement
  « toujours », d'où 1).
- Non retenus : Zemmour et la capitalisation (« incitées à épargner », pas
  une part des cotisations) ; Philippe et le RIC (les votations ne sont pas
  d'initiative citoyenne).
- D bis : revue par mots-clés des 60 questions face aux 4 programmes
  complets de `prog/` : aucune correction (mêmes cas limites que les 19 et
  20 décembre : banques de Mélenchon, renouvelables de Philippe, RIC de
  Villepin laissé à 1 car hors révision constitutionnelle).
- D ter, sources lues : Votons 2027 pour Polony (94 mesures désormais,
  « 15 mesures » et pages thématiques : rien de plus sur les 60 questions ;
  service territorial obligatoire des médecins ≠ médecins salariés),
  Zemmour (76 mesures désormais, toutes tirées du programme des européennes
  2024, déjà exploité le 16 décembre : rien de neuf, toujours rien sur les
  institutions), Riner (pas de page programme), Hollande (pas de page),
  Lalanne (27 mesures, inchangé), santé de Retailleau, Attal, Philippe
  (vides), santé et immigration de Villepin, institutions et Europe
  d'Arthaud (rien de net). Lettre de Riner du 15 décembre, article de Sud
  Radio sur Hollande (Smic, TVA) et article d'Acteurs publics sur Hollande
  (décentralisation) : sites bloqués par le réseau de la tâche, non lus.
- Positions : Zemmour 33, Le Pen 34, Glucksmann 32 ; Riner 5, Lalanne 8,
  Hollande 12, Polony 12 inchangés.
- Pas de nouvelle question : la branche `claude/cool-tesla-f002ov` (partie
  de 100 questions, en attente de la décision de l'utilisateur) ajoute 62
  questions à partir de l'indice 60 ; en ajouter sur `main` aujourd'hui
  créerait un conflit d'indices (`EXPL3`, `SRC`). Sujet relevé pour plus
  tard : privatisation de l'audiovisuel public (Zemmour et Le Pen pour,
  Philippe contre, LCP du 7 décembre).

Sources et chiffres (E) :
- Sources ajoutées aux questions 41 (proportionnelle : scrutin majoritaire
  sous la Ve République sauf 1986), 46 (ARS créées le 1er avril 2010, loi
  HPST) et 53 (Parcoursup : bilan 2026 et annonce du 26 octobre 2026 d'une
  réforme en 2027 puis d'un remplacement en 2028 ; la question reste
  d'actualité, rien n'est voté). 40 questions sur 60 ont une source.
- Chiffres non revérifiés : insee.fr, senat.fr, ccomptes.fr, legifrance,
  vie-publique.fr toujours bloqués par le réseau de la tâche.

Contrôles : script vérifié (node --check) ; Chromium : aucune erreur JS
sur les 5 vues, mobile et ordinateur, clair et sombre, sans débordement ;
330 parties jouées à l'écran (10, 20, 30 questions) sans anomalie ; joueurs
calqués sur un candidat (≥ 17 positions, 30 % décalées) : bon n°1 93,7 % en
30 questions (93,9 % avec la version d'avant, même script). CNAME inchangé.

Branches non fusionnées signalées : `claude/cool-tesla-f002ov` (partie de
100 questions, en attente de l'utilisateur) et `claude/funny-bell-nn5buf`
(analyse seulement).

## 21 décembre 2026 – Match : onglets du résultat sur une seule ligne

- Les 5 onglets ne passent plus à la ligne (« Par candidat » prenait toute
  la largeur sur mobile) : ils défilent horizontalement, avec un fondu du
  côté où il en reste. Sur ordinateur, ils tiennent tous et rien ne bouge.
- S'ils débordent, la barre défile seule, lentement, en aller-retour
  (`mTabsScroll()`). Elle s'arrête pour de bon dès qu'on la touche, la
  survole ou y arrive au clavier. Pas de défilement automatique si
  l'appareil demande à réduire les animations.
- L'onglet choisi se recentre dans la barre.

## 21 décembre 2026 – Match : positions tirées d'interviews et de la presse

- Demande de l'utilisateur : compléter les positions absentes des
  programmes. Règles validées avec lui : votes et textes déposés, propres
  mots du candidat, articles qui le rapportent clairement ; la position du
  parti ne suffit pas ; rien avant 2024 sauf position constante ; la plus
  récente l'emporte ; pas de déduction ; dans le doute, rien.
- 17 positions nouvelles et 2 corrections : 440 → 457 positions connues sur
  960. Attal 28 → 31, Glucksmann 32 → 33, Le Pen 34 → 37, Lisnard 39 → 40,
  Mélenchon 41 → 42, Philippe 34 → 38, Retailleau 33 → 36, Zemmour 33 → 34.
- 10 autres positions, d'abord ajoutées, ont été retirées avant la mise en
  ligne (choix de l'utilisateur) car la source ne répond pas vraiment à la
  question. À ne pas remettre sans déclaration claire :
  - déduites : Le Pen, durée de cotisation (« 40 à 42 années ») ; Philippe,
    ISF (« aucun impôt » nouveau) et assurance maladie (« pas casser la
    Sécurité sociale ») ; Mélenchon, impôts de production (remplacer la CVAE)
    et heures supplémentaires (les majorer, cotisations incluses) ;
  - partielles : Retailleau, RIC (parle du référendum partagé) ; Glucksmann,
    allocation unique (rien sur le plafond) ; Hollande, proportionnelle
    (sans dire « intégrale ») ;
  - programme du RN seulement : Le Pen, regroupement familial et effectifs
    des classes.
- Corrections, Glucksmann : supprimer Parcoursup −1 → 2 (« le supprimer pour
  le remplacer », TF1, 26 octobre) ; RIC 1 → 2 (le généraliser, 6 décembre).
- Chaque ajout a sa preuve dans `index.html` : `PSRC` (source, date, lien) et
  `PREUVES` (« numéro de question-candidat » : source, extrait). Elle
  s'affiche dans le résultat, onglet « Par candidat ». Les positions plus
  anciennes n'ont pas de preuve affichée. Ne pas réordonner `QS` sans
  renuméroter `PREUVES`.
- Rien de nouveau, malgré la recherche, pour Arthaud, Dupont-Aignan, Hollande,
  Lalanne, Polony, Riner, Roussel et Villepin.
- Non retenus : OTAN (Philippe : position seulement rapportée par Le Pen),
  capitalisation (Glucksmann : dit sa fierté de la répartition sans rejeter
  la capitalisation), RIC (Attal, Philippe : référendums annuels non
  citoyens), Parcoursup (Philippe, Polony : critiques sans mesure), maires
  (Glucksmann), nombre d'immigrés (Attal : immigration familiale seulement).
  Le « cahier » de npolony.fr contient les avis des visiteurs, pas les siens.
- Sites bloqués par le réseau de l'environnement, à lire si l'accès est
  ouvert : nathalie-arthaud.info, www.riner2027.fr, Assemblée nationale et
  Sénat (votes nominatifs), Public Sénat, Europe 1, Sud Radio, BFMTV,
  Le Monde, Institut Montaigne. La demande d'ajout a été rejetée par le
  service. Aucun vote nominatif n'a donc été utilisé.
- Simulations (mêmes questions et réponses avant et après) : joueurs calqués
  sur un candidat, bon n°1 68,4 → 69,6 / 74,1 → 74,5 / 74,8 → 74,9 % en
  10 / 20 / 30 questions (16 candidats, Riner et Lalanne jamais classés).
  Avec des réponses au hasard, le n°1 change dans 15 à 21 % des parties ;
  Le Pen première 6,2 → 5,3 % en 30 questions, Villepin 15,5 → 16,2 %.
  Test habituel (≥ 17 positions, 30 % décalées, 30 questions) : 97,6 %.
- Contrôles Chromium : 330 parties simulées sans anomalie, 19 preuves
  affichées, liens de 44 px, pas d'erreur JS ni de débordement (320, 393 et
  1280 px, clair et sombre).
- La tâche quotidienne applique désormais cette méthode (interviews, presse,
  tribunes, blogs et publications des candidats).

## 21 décembre 2026 – Match : deuxième passe de recherche, candidats peu renseignés

- Question de l'utilisateur : rien sur Arthaud, Roussel et les autres ? Les
  premières recherches groupaient trop de sujets par requête. Refaites sujet
  par sujet, avec 14 sites de plus autorisés (PCF, Assemblée nationale, sites
  de Riner et d'Arthaud, Sud Radio, Public Sénat, L'Info durable, etc.).
- 7 positions nouvelles, 457 → 464 sur 960 : Hollande 12 → 15, Polony
  12 → 14, Roussel 31 → 32, Attal 31 → 32.
  - Présomption de légitime défense des policiers, scrutin n° 7987 du
    7 juillet 2026 : Attal 2 (pour), Hollande −2 (contre). Le Pen, déjà à 2,
    a voté pour.
  - Hollande (débat Terra Nova, 22 juin 2026) : nouveaux réacteurs 1 (« pas
    tous, mais au moins deux ou quatre »), sortie du nucléaire −2.
  - Polony (Sud Radio, 15 septembre 2026) : expulsion des étrangers
    condamnés 1, sortie du nucléaire −2.
  - Roussel (université d'été du PCF, août 2026) : capitalisation −2.
- `PREUVES` accepte un 3e élément à 1 : la preuve est un vote nominatif, et
  s'affiche « Vote : … » au lieu de « Extrait : « … » ».
- Lus sans résultat : programme, brochure de juin 2026 et dépliant de novembre
  2026 d'Arthaud, discours LO de septembre 2025 et mai 2026 ; toutes les pages
  de riner2027.fr (grands axes sans mesure) ; 258 propositions et entretien
  LCP de Villepin ; ÉlyséeScope (fiches génériques, à ne pas utiliser).
- Non retenus : Roussel, prisons, sursis et Europe fédérale (sujets voisins) ;
  Roussel, uniforme (2023) ; Arthaud, salaires des enseignants (entretien de
  2017) et nucléaire (2022, refuse de trancher) ; Polony, budget et défense de
  l'UE ; Hollande, droit du sol (cosigne un amendement limité à Mayotte).
- Votes : seuls les titres des textes ont été parcourus (10 506 scrutins), pas
  le contenu des amendements. Piste pour Hollande, Attal et Le Pen.
- Simulations : bon n°1 69,6 → 71,7 / 74,5 → 76,6 / 74,9 → 76,1 % en
  10 / 20 / 30 questions ; avec des réponses au hasard, le n°1 change dans 5 à
  7 % des parties, aucun candidat ne bouge de plus de 2 points. Test habituel
  97,3 %. 330 parties sans anomalie, 26 preuves affichées, pas d'erreur JS ni
  de débordement (320, 393, 1280 px, clair et sombre).

## 22 décembre 2026 – Mise à jour quotidienne (programmes, quiz, sources)

Sondages (A) : rien de nouveau. Dernière enquête toujours Toluna Harris
Interactive du 15-17 décembre (sondax.fr et liste Wikipédia, relus le
22 décembre ; notice n° 10442 parue depuis). Page des sondages de franceinfo :
pas de nouvelle moyenne trouvée. Aucun chiffre ni date de sondage modifié.
Dates du scrutin : toujours 18 avril et 2 mai 2027, mais le décret n'est pas
publié et le gouvernement dit que la décision (avancer d'une semaine ou non)
viendra « dans les prochains jours » (LCP, 22 décembre). Si elles changent :
corriger `psub`, la règle du silence électoral et la tâche quotidienne.

Programmes (B) : « Programmes mis à jour le 22 décembre 2026 ».
- LCP, 21 décembre (grandes fortunes et héritages) : une ligne ajoutée à
  chaque candidat cité avec une mesure nouvelle (Attal, Glucksmann, Le Pen,
  Lisnard, Philippe, Retailleau, Villepin, Zemmour). Mélenchon : déjà à jour.
- Soutiens : Amine Kessaci à Glucksmann (22 décembre), L'Après à Mélenchon
  (17 décembre). Bruno Le Maire renonce (21 décembre) : il n'était pas sur
  le site.
- Polony : discours de son premier meeting (12 décembre, npolony.fr).
- Roussel : entretien à franceinfo du 12 novembre. Mélenchon : entretien au
  Grand Continent sur la police, résumé par LCP (22 décembre). Retailleau :
  35 heures. Hollande : patrimoines de plus de 10 M€.
- Autres candidats : Philippe Petit ajouté (liste franceinfo au 18 décembre).
- Non repris : climatisation (LCP, 22 décembre), eau en Guadeloupe (LFI).

Réalisme (C) : avis de l'économiste Bruno Coquet sur le contrat de travail
unique de Lisnard (Public Sénat, 15 décembre). Avis du HCFP du 18 décembre :
cible de déficit de 5 % en 2027 « pourrait être atteinte » ; effort du budget
2027 de 0,4 point en dépenses et 0,8 en impôts. Ce n'est pas un nouveau
seuil de difficulté : repère de 0,4 point inchangé. Institut Montaigne :
rien de nouveau trouvé.

Quiz (D bis et D ter) : 7 positions nouvelles et 1 correction, 464 → 471
sur 960, chacune avec sa preuve.
- Polony 14 → 16 (discours du 12 décembre) : centres de santé et médecins
  salariés 2 ; libre-échange 1 (taxe carbone sur les importations, mais pas
  de suspension des accords).
- Retailleau 36 → 38 : 35 heures 2 (« Sortir des 35 heures », 7 janvier 2026,
  confirmé par les 1 623 heures de son projet) ; Smic à 1 600 € −1 (« rien ne
  sert d'augmenter le smic », franceinfo, 5 novembre).
- Glucksmann 33 → 34 et Le Pen 37 → 38 : 35 heures −2 (souhaitent les
  maintenir, franceinfo, 20 décembre).
- Lisnard 40 → 41 : quitter l'UE −1 (maîtriser l'immigration « en restant
  dans l'Union européenne », franceinfo, 10 décembre ; dit en passant, d'où
  −1).
- Hollande : gros patrimoines et héritages 1 → 2 (patrimoines de plus de
  10 M€ et grosses successions, livre « Unir »). Total inchangé (15).
- Mélenchon : preuve ajoutée à sa position sur l'usage des armes (−2,
  inchangée).
- Question 31 reformulée : la loi sur la présomption d'usage légitime des
  armes a été votée, puis validée par le Conseil constitutionnel le
  17 décembre (LCP). « Les policiers doivent bénéficier d'une présomption de
  légitime défense » devient « Quand un policier ou un gendarme utilise son
  arme, il doit être présumé avoir respecté la loi ». Même indice, même thème,
  positions relues et inchangées. `EXPL3` et `SRC` mis en cohérence.
- D bis : 60 questions passées par mots-clés face aux 4 programmes de
  `prog/` : aucune correction.
- Non retenus : Roussel, enseignants +15 % laissé à 1 (+10 % puis +20 à 30 %
  pour tous les agents publics, rien de propre aux enseignants) ; Le Pen, ISF
  et gros patrimoines (impôt sur la fortune financière, mais résidence
  principale exonérée) ; Attal, héritages laissé à −1 (s'engage à ne pas
  augmenter l'impôt) ; Retailleau, Lisnard et Le Pen, service civique
  obligatoire (service national ou militaire : sujet voisin) ; Zemmour,
  perpétuité réelle (fin des aménagements de peine) ; Philippe, asile (liste
  de pays sûrs) et Parcoursup (critique sans mesure) ; Le Pen, AME (textes de
  son groupe seulement) ; Villepin, Smic (répond à côté).
- Lus sans résultat : Riner (Sud Radio, 16 décembre : « grandes lignes » sans
  mesure), Arthaud (aucun entretien trouvé sur les thèmes manquants),
  Lalanne et Dupont-Aignan (rien de neuf), débat sur l'IA du 4 décembre et
  journée « services publics » du 12 novembre (LCP, Public Sénat).
- Riner 5 et Lalanne 8 : inchangés, toujours presque jamais classés.
- Sites bloqués et utiles : **legrandcontinent.eu** (longs entretiens de
  Philippe le 11 décembre, Retailleau le 14, Glucksmann le 18, Mélenchon),
  lanouvelletribune.info (lettre de Riner), france3-regions et la1ere
  (franceinfo), insee.fr, senat.fr, justice.gouv.fr, vie-publique.fr,
  ccomptes.fr, institutmontaigne.org.
- Pas de nouvelle question, même raison que le 21 décembre : la branche
  `claude/cool-tesla-f002ov` attend la décision de l'utilisateur et occupe
  les indices à partir de 60.

Sources et chiffres (E) :
- Dette : 3 631,2 Md€ et 119,6 % du PIB fin septembre 2026 (Insee, d'après
  franceinfo, 18 décembre), au lieu de 3 460,5 Md€ fin 2025.
- Sources ajoutées aux questions 19 (pensions indexées), 28 (aides sociales),
  47 (assureurs privés), 49 (maternités) et 56 (nouveaux réacteurs) : 45
  questions sur 60 ont une source.
- Non revérifiés, sites officiels bloqués : détenus (le chiffre du 1er octobre
  reste le dernier trouvé), AME, asile, budget de l'UE, assurance chômage.

Effet sur le classement (mêmes parties avant et après, 20 000 par longueur,
réponses au hasard) : le n°1 change dans 4,3 / 5,4 / 6,6 % des parties en 10 /
20 / 30 questions ; plus gros écart, Polony 1,0 → 2,4 % en 30 questions.
Joueurs calqués sur un candidat (≥ 17 positions, 30 % décalées) : bon n°1
75,3 / 94,1 / 98,8 % (75,3 / 94,7 / 98,8 % avant).

Contrôles : script vérifié (node --check) ; Chromium : aucune erreur JS sur
les 5 vues, à 320, 393 et 1280 px, clair et sombre, sans débordement ; 360
parties jouées à l'écran sans anomalie ; clés de `PREUVES`, `PSRC`, `SRC`,
`EXPL3` et `META` cohérentes ; extraits retrouvés mot pour mot dans les
pages. CNAME inchangé. Corrigé au passage : à 320 px, les cartes inclinées
derrière une question dépliée élargissaient la page de 1 à 8 px (`#v4` les
coupe maintenant au bord de l'écran).

Branches non fusionnées signalées : `claude/cool-tesla-f002ov` (partie de 100
questions) et `claude/funny-bell-nn5buf` (analyse seulement).

## 23 décembre 2026 – Mise à jour quotidienne (dates du scrutin, programmes, quiz, sources)

**Dates de l'élection avancées** : 1er tour le **11 avril 2027**, 2d tour le
**25 avril** (communiqué de l'Élysée du 23 décembre ; LCP et franceinfo).
Décret de convocation attendu avant le 31 janvier ; parrainages à déposer
avant le 5 mars au lieu du 12 (franceinfo). `psub` et la règle du silence
électoral de `CLAUDE.md` corrigés (10-11 et 24-25 avril). **À faire par
l'utilisateur : la consigne de la tâche quotidienne cite encore le 18 avril.**

Sondages (A) : rien de nouveau. Dernière enquête : Toluna Harris Interactive
du 15-17 décembre (sondax.fr, liste Wikipédia et notices de la Commission,
relus le 23). Moyenne franceinfo toujours au 11 décembre, 47 sondages. Aucun
chiffre modifié.

Programmes (B) : « Programmes mis à jour le 23 décembre 2026 ». Aucun
nouveau retrait ni ralliement ; Hollande toujours pas déclaré.
- Attal : fiche complétée (240 mesures de son site relevées par Votons 2027) :
  CSG, âge légal supprimé, capitalisation, quotas, prisons, Europe, école,
  service civique, santé.
- Roussel : Votons relève désormais fabienroussel2027.fr (220 mesures) : Smic,
  énergie, pensions, Sécurité sociale. Note de la fiche corrigée.
- Philippe : droit du sol conservé sauf suspension à Mayotte (site de
  campagne). Polony : remplacer le bac (franceinfo, 18 décembre).
- LCP, 23 décembre (aide à l'Ukraine) : une ligne pour chacun des neuf
  candidats cités.

Réalisme (C) : aucune nouvelle analyse indépendante trouvée. Institut
Montaigne toujours annoncé pour le 1er trimestre 2027. Le gel de crédits
porté à 6,5 % (LCP, 23 décembre) n'est pas un repère de faisabilité :
0,4 point inchangé.

Quiz (D bis et D ter) : 3 positions nouvelles et 4 corrections, 471 → 474
sur 960, chacune avec sa preuve.
- **Philippe, supprimer le droit du sol : 2 → −1.** Erreur du 19 décembre :
  « nationalité plus jamais automatique » avait été compté comme une
  suppression. Son site écrit « Sans revenir sur le droit du sol » ; −1 et
  non −2 car il veut le suspendre à Mayotte.
- Attal 32 → 34 : service civique obligatoire absent → 2 (un mois avant 25
  ans) ; Constitution profondément réformée absent → 1 (réforme « la plus
  importante depuis 1958 », par référendum ; pas une nouvelle République) ;
  intégration européenne 1 → 2 (budget commun, Trésor européen) ; ISF
  −1 → −2 (défend sa suppression).
- Roussel 32 → 33 : pensions indexées absent → 2 ; assureurs privés −1 → −2
  (Sécurité sociale à 100 % des soins prescrits, même règle que pour
  Mélenchon).
- D bis : les pages thématiques de Votons de 14 candidats passées par
  mots-clés face aux questions sans position. Rien d'autre d'explicite.
- Non retenus : Lisnard, droit du sol laissé à 2 (« fin de
  l'automaticité » : à revoir s'il précise, comme Philippe) ; Attal,
  enseignants +15 % laissé à 1 (+500 € en milieu de carrière seulement),
  magistrats laissé à 1 (3 000 avec les greffiers), subventions aux
  renouvelables (rien d'explicite) ; Philippe, renouvelables (« les
  développer », rien sur les subventions) et OTAN (adhésion de l'Ukraine :
  sujet voisin) ; Roussel, baisse de cotisations (déduction).
- **Piste importante, site bloqué** : wearesinga.org publie les réponses
  écrites de Villepin, Attal, Philippe et Glucksmann sur l'immigration.
  D'après les extraits de recherche, Villepin y défend le droit du sol et le
  maintien de l'AME : à ajouter si la page devient lisible.
- Lus sans résultat : Riner (Votons : aucun programme ; Sud Radio, 16
  décembre : pas de mesure concrète ; franceinfo), Polony (franceinfo, 12
  décembre, communiqués), Zemmour (76 mesures, inchangé), Lalanne,
  Arthaud, Hollande (aucune déclaration nouvelle trouvée), Public Sénat sur
  l'école (31 août), LCP sur les successions.
- Autres sites bloqués : attalpresident.fr, fabienroussel2027.fr,
  legrandcontinent.eu, politiquematin.fr, insee.fr, senat.fr,
  justice.gouv.fr, vie-publique.fr, ccomptes.fr, education.gouv.fr.
- Pas de nouvelle question, même raison que les 21 et 22 décembre
  (`claude/cool-tesla-f002ov` occupe les indices à partir de 60).

Sources et chiffres (E) : sources ajoutées aux questions 45 (agences), 50
(uniforme), 51 (salaires des enseignants), 52 (élèves par classe) et 57
(soutien aux renouvelables) : 50 questions sur 60 ont une source. Détenus : le
chiffre du 1er octobre reste le dernier trouvé. Autres chiffres non
revérifiés, sites officiels bloqués.

Effet sur le classement (mêmes parties avant et après, 8 000 par longueur,
réponses au hasard) : le n°1 change dans 6,2 / 8,6 / 10,3 % des parties en
10 / 20 / 30 questions ; plus gros écart, Attal 9,9 → 8,3 % en 30 questions.
Joueurs calqués sur un candidat (≥ 17 positions, 30 % décalées, 30
questions) : bon n°1 99,2 % (99,0 % avant).

Contrôles : script vérifié (node --check) ; Chromium : aucune erreur JS sur
les 5 vues, à 320, 393 et 1280 px, clair et sombre, sans débordement ; 360
parties jouées à l'écran sans anomalie ; clés de `PREUVES`, `PSRC`, `SRC` et
`EXPL3` cohérentes ; les 7 extraits retrouvés mot pour mot. CNAME inchangé.

Branches non fusionnées signalées : `claude/cool-tesla-f002ov` (partie de 100
questions) et `claude/funny-bell-nn5buf` (analyse seulement).

## 23 décembre 2026 – Match : partie de 60 questions

- Demande de l'utilisateur. Nouveau bouton « 60 questions » (≈ 12 minutes) :
  on répond à toutes les questions existantes, aucune n'est ajoutée. `draw()`
  les prend toutes, car les thèmes sont inégaux (12 en économie, 4 à 7
  ailleurs) : un tirage à 6 par thème n'en donnerait pas 60. L'économie pèse
  donc plus lourd dans cette partie ; c'est dit sur l'écran de départ.
- Même règle de classement (un tiers des réponses, soit 20 positions connues) :
  12 candidats classés si on répond à tout. Hollande, Polony, Lalanne et Riner
  ne peuvent pas l'être sans passer de questions.
- Événements GoatCounter `match-60` et `match-60-resultat` (automatiques).
  Mentions légales complétées (« 10, 20, 30 ou 60 questions »).
- Simulation (joueurs calqués sur un candidat, ≥ 17 positions, 30 %
  décalées, 300 parties par candidat) : bon n°1 100 % pour les 12 en 60
  questions ; en 30 questions, 99 à 100 %, sauf Villepin (86 %).
- Contrôles : Chromium à 320, 393 et 1280 px, clair et sombre : parties de 10,
  20, 30 et 60 questions jouées jusqu'au résultat, onglets compris, 60 questions
  distinctes, aucune erreur JS, pas de débordement.
- La partie de 100 questions reste en attente sur `claude/cool-tesla-f002ov`.

## 23 décembre 2026 – Match : 44 positions ajoutées

- Demande de l'utilisateur : compléter les candidats qui ont peu de positions.
  Mêmes règles que le 21 décembre. Chaque extrait a été retrouvé mot pour mot
  dans la page citée ; tous sont dans `PREUVES`, avec 34 nouvelles sources.
- Positions connues (avant → après, sur 60) : Villepin 26 → 33, Glucksmann
  34 → 39, Le Pen 38 → 43, Philippe 38 → 43, Attal 34 → 37, Polony 16 → 19,
  Retailleau 38 → 41, Lisnard 41 → 44, Arthaud 29 → 31, Mélenchon 42 → 44,
  Riner 5 → 7, Hollande 15 → 16, Dupont-Aignan 43 → 44, Roussel 33 → 34,
  Zemmour 34 → 35. Lalanne reste à 8 : rien de sûr.
- Cas refusés auparavant, ajoutés grâce à une source plus nette : Mélenchon,
  impôts de production (−1, il veut rétablir la CVAE des plus grandes
  entreprises) ; Le Pen, regroupement familial (sa proposition de loi
  constitutionnelle de janvier 2024).
- Choix à relire : Arthaud 22 (éditorial de décembre 2023, position constante),
  Glucksmann et Villepin 24 (« stabiliser » → −1), Polony 44 (page outre-mer).
- Trouvés mais non retenus, page d'origine illisible d'ici : Zemmour, chômage à
  12 mois (Yahoo Finance) et règle d'or (JDD) ; Mélenchon, règle d'or, peines
  planchers, préférence nationale et TVA carburants (melenchon.fr) ; Retailleau,
  budget européen (Politico) et uniforme (avecretailleau.fr) ; Attal, uniforme
  (vie-publique.fr) ; Villepin, Smic (Yahoo Finance) ; Roussel, droit du sol
  (L'Humanité) et AME (page supprimée) ; Dupont-Aignan, grandes fortunes
  (phrase introuvable sur la page) ; Hollande, 19 élèves par classe.
- Non retenus car trop indirects : Polony, taxe flottante (9) ; Villepin,
  chômage versé deux ans (12) ; programmes de parti seuls.
- Les comparateurs se contredisent : ils ont servi à chercher, jamais de preuve.
- Hollande, Polony, Lalanne et Riner ne peuvent toujours pas être classés en 60
  questions si on répond à tout (20 positions nécessaires ; Polony en a 19).
- Effet (mêmes parties avant et après, réponses au hasard ; 4 000 par longueur,
  2 000 en 60) : le n°1 change dans 26 / 32 / 31 / 31 % des parties en
  10 / 20 / 30 / 60 questions. Plus gros écarts : Villepin 22,3 → 18,7 % en 60,
  Polony 2,1 → 5,1 % en 30. Joueurs calqués sur un candidat : bon n°1 100 % en
  60 questions et 99 à 100 % en 30 pour les 12 (Villepin était à 86 %) ;
  Polony 42 % en 30.
- Contrôles : Chromium à 320, 393 et 1280 px, clair et sombre, parties de 10,
  20, 30 et 60 questions jouées, onglets ouverts : aucune erreur JS, pas de
  débordement.

## 24 décembre 2026 – Référencement : quiz, jeu et applis de rencontre

- Demande de l'utilisateur : sortir sur « Tinder », « quiz », « jeu »,
  « ludique », « match », « Hinge », « présidentielle 2027 ».
- Constat : les vues passent par `#…`, donc Google ne voit qu'une seule page,
  avec peu de texte à l'accueil. Dans trois recherches d'essai (outil de
  recherche, pas Google), le site ne sort pas, même sur son nom ; Swipe Your
  President, Swipe 2027 et Votons occupent ces requêtes.
- Nouvelle page `quiz-presidentielle-2027.html`, avec le look de l'accueil à la
  demande de l'utilisateur (carte d'un candidat tiré au hasard, mêmes exclusions,
  en-tête, pied de page), puis le texte pour Google. Styles, script et données de
  la carte (`POOL`) sont copiés d'`index.html` : à reporter ici en cas de
  changement de photo, de parti ou de candidat. Contenu : règles, thèmes, candidats, questions fréquentes, liens vers
  le jeu. Fiche structurée `WebApplication`. Ajoutée à `sitemap.xml`.
  À tenir à jour si le nombre de questions, les candidats du Match ou les
  dates du scrutin changent.
- Accueil : **rien de visible ne change**, à la demande de l'utilisateur (un
  bloc de texte, une nouvelle accroche et un lien en pied de page ont été
  essayés puis retirés). Seuls le titre de l'onglet et la description pour
  Google changent (titre identique dans `<title>` et `show()`).
- La nouvelle page n'est donc liée depuis aucune page du site : Google la
  trouve par `sitemap.xml` seulement.
- Tinder, Hinge et Bumble sont des marques : citées en comparaison seulement,
  avec une mention d'absence de lien. Pas de liste de mots-clés cachée ni
  répétée (pénalisée par Google).
- Le jeu se joue avec des boutons, pas en glissant la carte : le mot « swipe »
  est retiré de la description.
- Contrôles : Chromium à 320, 393 et 1280 px, clair et sombre : aucune erreur
  JS, pas de débordement, le bouton de la nouvelle page ouvre bien le jeu.
- À faire par l'utilisateur après mise en ligne : dans Search Console, renvoyer
  `sitemap.xml` et demander l'indexation de l'accueil et de la nouvelle page.
- Piste suivante : une vraie page par candidat et pour les sondages.

## 24 décembre 2026 – Mise à jour quotidienne (programmes, quiz, sources)

Sondages (A) : rien de nouveau. Dernière enquête : Toluna Harris Interactive
du 15-17 décembre (sondax.fr, liste Wikipédia, notices de la Commission,
relus le 24). Moyenne franceinfo toujours au 11 décembre, 47 sondages. Aucun
chiffre modifié.

Programmes (B) : « Programmes mis à jour le 24 décembre 2026 ». Aucun retrait,
ralliement ni nouveau candidat ; Hollande toujours pas déclaré (rien trouvé).
- LCP, 24 décembre (déficit) : une ligne pour Glucksmann, Lisnard, Mélenchon,
  Philippe, Retailleau, Villepin et Zemmour ; Attal et Le Pen déjà à jour.
- Réponses écrites au questionnaire SINGA (8 décembre) : une ligne
  immigration pour les six candidats qui ont répondu (Attal, Glucksmann,
  Mélenchon, Philippe, Retailleau, Villepin).
- Le Grand Continent (entretiens du 9 au 21 décembre) : institutions de
  Glucksmann, Le Pen, Mélenchon et Retailleau.
- Riner : « pacte jeunesse industrie » (AFP, CNEWS, 16-17 décembre), aide à
  l'Ukraine, premier meeting annoncé le 26 décembre au Gosier.

Réalisme (C) : aucune nouvelle analyse indépendante lisible. L'article de LCP
reprend les chiffres des candidats. Repère de 0,4 point inchangé.

Quiz (D bis et D ter) : 4 positions nouvelles et 4 corrections, 518 → 522 sur
960, chacune avec sa preuve (extraits retrouvés mot pour mot).
- Regroupement familial (24) : Mélenchon absent → −2 (SINGA : « améliorer »).
- Réduire le nombre d'immigrés (27) : Retailleau 1 → 2 (« Réduire fortement
  l'immigration durable ») ; Villepin absent → −1 (« solde migratoire positif
  et maîtrisé »).
- Expulser les étrangers condamnés (33) : Attal absent → 1 (site de
  campagne ; seulement les étrangers en situation irrégulière, d'où 1).
- Intégration européenne (38) : Retailleau absent → −1 (contre le
  fédéralisme, mais veut conforter la construction européenne).
- Primauté du droit national (39) : Glucksmann −1 → −2 (défend la primauté du
  droit européen).
- Proportionnelle intégrale (41) : Le Pen 2 → 1 (prime à la liste arrivée en
  tête ; l'intégrale est pour elle un « idéal »).
- Élèves par classe (52) : Polony 1 → 2 (mesure explicite de son projet).
- Totaux : Mélenchon 44 → 45, Villepin 33 → 34, Attal 37 → 38, Retailleau
  41 → 42. Riner 7, Lalanne 8, Hollande 16, Polony 19 inchangés.
- D bis : les 60 questions passées par mots-clés face aux 4 programmes de
  `prog/` et aux pages Votons de 13 candidats (Polony passe à 111 mesures,
  Retailleau à 150) : rien d'autre d'explicite.
- Non retenus : Attal, nombre d'immigrés (« accueillir moins pour accueillir
  mieux », titre d'un chapitre de son site, mais il répond « améliorer »
  l'immigration de travail à SINGA) ; Attal, regroupement familial laissé à 1
  (« améliorer » pour SINGA, « durcir » sur son site) ; Villepin, asile depuis
  l'étranger (une possibilité, pas une obligation) ; Philippe et Attal, RIC
  (votations et journée référendaire non citoyennes) ; Le Pen, pensions
  indexées laissé à 1 et effectifs des classes (programme du parti) ;
  Mélenchon, expulsions (parle des OQTF).
- Lus sans résultat : riner2027.fr, Votons (Riner : aucun programme ; Lalanne,
  Arthaud, Zemmour), npolony.fr (projet, discours du 12 décembre),
  accueil de Lutte ouvrière, communiqués de Polony. Hollande : aucune
  déclaration nouvelle trouvée.
- Désormais lisibles : wearesinga.org, legrandcontinent.eu, attalpresident.fr,
  www.riner2027.fr. Toujours bloqués et utiles : fabienroussel2027.fr,
  ifrap.org, lessentieldeleco.fr, politis.fr, euronews.com,
  lagazettefrance.fr, insee.fr, ccomptes.fr, justice.gouv.fr.
- Pas de nouvelle question, même raison que les jours précédents
  (`claude/cool-tesla-f002ov` occupe les indices à partir de 60).

Sources et chiffres (E) : sources ajoutées aux questions 10 (banques), 42
(Constitution), 54 (PISA 2025), 55 (service civique) et 58 (nucléaire, 68,1 %
en 2025), d'après Wikipédia : 55 questions sur 60 ont une source ; restent 14,
38, 44, 48 et 59. Chiffres datés non revérifiés, sites officiels bloqués.

Effet sur le classement (mêmes parties avant et après, 6 000 par longueur,
réponses au hasard) : le n°1 change dans 6,0 / 8,3 / 9,2 % des parties en 10 /
20 / 30 questions ; plus gros écart, Glucksmann 6,3 → 5,7 %. Joueurs calqués
sur un candidat (≥ 17 positions, 30 % décalées, 30 questions) : bon n°1 95,2 %
avant et après (99 à 100 % pour 12 candidats, Polony 41 %).

Contrôles : script vérifié (node --check) ; Chromium : aucune erreur JS sur les
5 vues, à 320, 393 et 1280 px, clair et sombre, sans débordement ; 360 parties
jouées à l'écran sans anomalie ; clés de `PREUVES`, `PSRC`, `SRC` et `EXPL3`
cohérentes. CNAME inchangé.

Branches non fusionnées signalées : `claude/cool-tesla-f002ov` (partie de 100
questions) et `claude/funny-bell-nn5buf` (analyse seulement).

## 24 décembre 2026 – Photo de Hollande : préparation (photo pas encore ajoutée)

- La liste « Crédits photos » suit maintenant `PH` et non plus le tirage de
  l'accueil : le crédit de Hollande y figurera, alors qu'il reste exclu du
  tirage (pas candidat déclaré).
- Photo ajoutée le 25 décembre (voir plus bas).

## 25 décembre 2026 – Photos de Philippe et de Hollande

- `img/philippe.jpg` : `File:Édouard_Philippe_2019_(cropped).jpg` (Commons),
  Jacques Paquier, CC BY 2.0. Fichier envoyé par l'utilisateur, réduit à 480 px.
- Philippe entre dans le tirage de l'accueil et de la page quiz (14 candidats) ;
  sa photo s'affiche aussi quand il arrive premier du Match.
- `img/hollande.jpg` : `File:François_hollande_173638.jpg` (Commons), dédicace
  à Reims, 5 mars 2025, Protogonos69, CC BY-SA 4.0. Fichier envoyé par
  l'utilisateur, recadré sur le visage (mention « recadrée » dans le crédit).
  Affichée dans le résultat du Match ; toujours exclu du tirage de l'accueil.

## 25 décembre 2026 – Photo de Lalanne

- `img/lalanne.jpg` : `File:Lalanne_2021_(cropped).jpg` (Commons), Thomas
  Bresson, CC BY 4.0, manifestation du 17 juillet 2021 à Paris.
- Déclaré, il entre dans le tirage de l'accueil et de la page quiz (15
  candidats), avec « Sans étiquette » sous son nom (pas de fiche programme).
- Il y parle au micro, main levée : moins neutre que les autres portraits.
  Remplaçantes possibles, bloquées au téléchargement (429) :
  `File:Francis_Lalanne_2017.jpg` (Nicolas Richoffer, CC BY-SA 4.0) et celle du
  8 août 2025 à Sens-de-Bretagne (Tilly antoine, CC BY-SA 4.0).

## 25 décembre 2026 – Match : « +8 autres » se déplie

- Onglet « Réponses » : au-delà de 4 candidats du même avis, « +8 autres » est
  un bouton qui affiche tous les noms ; « Réduire » replie la liste.
- Les noms suivent l'ordre du classement du joueur, et non plus l'alphabet, qui
  montrait presque toujours les mêmes candidats. Calcul inchangé.

## 25 décembre 2026 – Match : halo sur « Comprendre le sujet »

- Après 5 secondes sur une question, un reflet traverse les lettres du bouton de
  gauche à droite, 3 fois (toutes les 5 s) : dans le texte, pas derrière (choix
  de l'utilisateur). Il ne revient plus sur la question une fois
  l'explication ouverte. Désactivé si « réduire les animations » est demandé.
- Explication ouverte : le bouton s'appelle « Réduire ».
- Ensuite, à la demande de l'utilisateur : le reflet part dès l'affichage de la
  question et tourne sans fin (toutes les 5 s) jusqu'à l'ouverture.

## 25 décembre 2026 – Mise à jour quotidienne (programmes, quiz, sources)

Sondages (A) : rien de nouveau. Dernière enquête : Toluna Harris Interactive
du 15-17 décembre (sondax.fr, liste Wikipédia, notices de la Commission
jusqu'au n° 10443, relus le 25). Aucun chiffre modifié.

Programmes (B) : « Programmes mis à jour le 25 décembre 2026 ». Aucun retrait,
ralliement ni nouveau candidat trouvé.
- Hollande : toujours pas déclaré. Vidéo de vœux du 25 décembre ; « A la fin
  de janvier, il y aura des décisions à prendre » (franceinfo).
- Mélenchon (ni sortie de l'euro ni de l'UE) et Le Pen (compétences rendues
  aux communes) : leurs entretiens au Grand Continent, relus.
- Riner : premier meeting le 26 décembre au Gosier, pas encore de mesures. À
  relire demain.

Réalisme (C) : avis de Brigitte Dormont (Paris-Dauphine) sur l'assurance
maladie de Lisnard (Public Sénat, 18 décembre), avec l'argument du candidat.
Institut Montaigne toujours annoncé pour le 1er trimestre 2027. Repère de
0,4 point inchangé.

Quiz (D bis et D ter) : 2 positions nouvelles et 1 correction, 522 → 524 sur
960, chacune avec sa preuve (extraits retrouvés mot pour mot dans la page).
- Aides sociales réservées (28) : Mélenchon absent → −2 (« la préférence
  nationale est contraire à l'égalité devant la loi », Grand Continent, 21
  décembre ; même lecture que pour Villepin). 45 → 46.
- Quitter l'UE (35) : Mélenchon −1 → −2 (« on ne sortira pas de l'Union
  européenne », même entretien).
- Plus de pouvoirs aux maires (44) : Le Pen absent → 1 (« On sanctuarise les
  mairies, on leur rend des libertés », Grand Continent, 9 décembre ; rien sur
  les hôpitaux, d'où 1). 43 → 44.
- D bis : les 60 questions passées par mots-clés face aux 4 programmes de
  `prog/` ; les questions sans position, face aux pages Votons de 14 candidats
  (554 mesures relevées pour Dupont-Aignan). Rien d'autre d'explicite.
- Non retenus : Hollande, heures supplémentaires (il regrette de les avoir
  retaxées, « pas une bonne décision au moment où elle a été prise », LCP,
  16 septembre : un regret, pas une proposition ; **à trancher par
  l'utilisateur**) ; Attal, renouvelables (« doivent accélérer », rien sur les
  subventions), jours de carence (« plan contre la dérive des arrêts
  maladie »), heures supplémentaires (supprimer le plafond, pas l'impôt) ;
  Le Pen, budget de l'UE (déjà à −2) ; Lisnard, 65 ans laissé à 2 (son
  programme fixe l'âge légal à 65 ans, mais il parle aussi d'un âge « choisi
  librement » : à revoir quand sa réforme sera publiée).
- Lus sans résultat : 224 pages de mesures d'attalpresident.fr, accueil et
  vidéos de npolony.fr (le « cahier » contient les avis des visiteurs),
  nathalie-arthaud.info et accueil de Lutte ouvrière, franceinfo (Polony, 17
  décembre ; Hollande, 7 septembre), LCP (Riner, Lisnard, Villepin), Public
  Sénat (retraites), Grand Continent (guide du 24 décembre ; l'entretien de
  Lisnard est annoncé). Rien de neuf pour Lalanne, Roussel ni Zemmour.
- Riner 7, Lalanne 8, Hollande 16, Polony 19 : inchangés.
- Bloqués et utiles : observalgerie.com (Hollande sur LCI, 19 novembre),
  comparattal.fr (comparateur d'Attal), data.assemblee-nationale.fr (votes),
  politiquematin.fr, bfmtv.com, conseil-constitutionnel.fr, insee.fr,
  senat.fr, justice.gouv.fr, service-public.gouv.fr.
- Pas de nouvelle question, même raison que les jours précédents
  (`claude/cool-tesla-f002ov` occupe les indices à partir de 60).

Sources et chiffres (E) : sources ajoutées aux 5 dernières questions qui n'en
avaient pas, 14 (cotisations), 38 (intégration européenne), 44 (maires), 48
(centres de santé) et 59 (énergies fossiles) : **les 60 questions ont une
source**. Smic : inchangé au 1er janvier 2027 hors Mayotte, d'après une
recherche (page officielle bloquée), donc rien à corriger. Budgets 2027 devant
le Conseil constitutionnel : relire la question 28 après sa décision. Autres
chiffres non revérifiés, sites officiels bloqués.

Effet sur le classement (mêmes parties avant et après, 10 000 par longueur,
4 000 en 60, réponses au hasard) : le n°1 change dans 2,0 / 2,5 / 3,0 / 3,1 %
des parties en 10 / 20 / 30 / 60 questions ; plus gros écart, Mélenchon
6,7 → 5,7 % en 30. Joueurs calqués sur un candidat (≥ 17 positions, 30 %
décalées, 30 questions) : bon n°1 94,6 % (94,3 % avant ; 96 à 100 % pour 12
candidats, Polony 54 %).

Contrôles : script vérifié (node --check) ; Chromium : aucune erreur JS sur les
5 vues, à 320, 393 et 1280 px, clair et sombre, sans débordement ; 360 parties
jouées à l'écran sans anomalie, plus 90 pour la famille en tête ; clés de
`PREUVES`, `PSRC`, `SRC` et `EXPL3` cohérentes. CNAME inchangé.

Branches non fusionnées signalées : `claude/cool-tesla-f002ov` (partie de 100
questions) et `claude/funny-bell-nn5buf` (analyse seulement).

## 26 décembre 2026 – Mise à jour quotidienne (programmes, quiz, sources)

Sondages (A) : rien de nouveau. Dernière enquête : Toluna Harris Interactive
du 15-17 décembre (sondax.fr, liste Wikipédia, notices de la Commission
jusqu'au n° 10443). Moyenne franceinfo toujours au 11 décembre, 47 sondages.
Aucun chiffre modifié. Note de bas de page corrigée : clôture des parrainages
le **5 mars 2027**, et non le 12 (Élysée, franceinfo, 23 décembre).

Programmes (B) : « Programmes mis à jour le 26 décembre 2026 ». Aucun retrait,
ralliement ni nouveau candidat trouvé. Hollande : toujours pas déclaré.
- Le Pen et Dupont-Aignan (Parcoursup), Philippe (uniforme), Lisnard (armée
  européenne, chômage), Mélenchon (carburants), Villepin (Smic), Roussel
  (armée européenne) : une ligne ou une précision, avec sa source.
- Riner : engagements généraux de son site. Son premier meeting a lieu ce soir
  au Gosier, après cette mise à jour : **à relire demain**. Sa promesse sur
  l'eau en Guadeloupe (France-Antilles, 25 décembre) n'a été vue que dans des
  résumés de recherche : pas reprise.

Réalisme (C) : aucune nouvelle analyse indépendante lisible. Institut
Montaigne toujours annoncé pour le 1er trimestre 2027. Repère inchangé.

Quiz (D bis et D ter) : 5 positions nouvelles et 3 corrections, 524 → 529 sur
960, chacune avec sa preuve (extraits retrouvés mot pour mot dans la page).
- **Supprimer Parcoursup (53) : Le Pen −1 → 2** (« Il faut supprimer
  Parcoursup », vidéo du 16 novembre, AFP ; elle hésitait encore en octobre).
- **Supprimer Parcoursup (53) : Dupont-Aignan −1 → 2** (franceinfo, 16
  octobre). La page de son parti dit encore « réformer ».
- **Uniforme obligatoire (50) : Philippe 1 → −1** (« La décision appartiendra à
  chaque établissement », site de campagne).
- Smic à 1 600 € (5) : Villepin absent → −1 (programme, chapitre 12).
- TVA sur l'énergie et les carburants (9) : Mélenchon absent → −1 (Public
  Sénat, 23 septembre ; ne parle que des carburants, d'où −1).
- Chômage limité dans le temps (12) : Lisnard absent → 1 (réforme des durées,
  sans chiffre, d'où 1 ; site de Nouvelle Énergie, 4 décembre).
- Intégration européenne (38) : Lisnard absent → −1 (contre le fédéralisme et
  l'armée européenne, mais pour des projets communs ; L'Express, 18 décembre) ;
  Roussel absent → −1 (« Je ne vois pas comment il pourrait y avoir une armée
  européenne », Sud Radio, 26 février 2025 : parle de la défense, contrairement
  à la phrase écartée le 21 décembre).
- Totaux : Lisnard 44 → 46, Mélenchon 46 → 47, Roussel 34 → 35, Villepin
  34 → 35. Riner 7, Lalanne 8, Hollande 16, Polony 19 inchangés.
- D bis : questions sans position passées par mots-clés face aux pages Votons
  de 14 candidats (124 pages) : rien d'autre d'explicite.
- Méthode : Swipe Your President publie, pour chaque candidat, des citations
  avec leur lien (https://swipeyourpresident.com/candidats/<prénom-nom>).
  Utilisé **seulement comme piste**, jamais comme preuve. Comparé aux
  positions du site : c'est ce qui a fait trouver les 3 erreurs.
- **Pistes sérieuses, page d'origine bloquée** (à ajouter si l'accès s'ouvre) :
  - Polony, à une position du seuil de 20 : OTAN (elle ne veut pas sortir du
    commandement intégré, BFMTV, 24 novembre), préférence nationale (contre,
    Grand Jury, 1er novembre), Ve République (à garder, rtl.fr, 1er novembre) ;
  - Retailleau : budget de l'UE (réduire la contribution, politico.eu, 13
    octobre), uniforme « encouragé » (avecretailleau.fr), pensions indexées
    (capital.fr, 8 décembre), ISF (contre, rmc.bfmtv.com, 2019) ;
  - Philippe : OTAN (rester dans le commandement intégré, bfmtv.com, 5
    novembre), baisse des taxes sur les carburants (contre, ladepeche.fr) ;
  - Zemmour : chômage à un an (capital.fr, 27 novembre) ; Mélenchon : règle
    d'or et peines planchers (melenchon.fr, refuse la lecture : 403) ; Attal :
    peines minimales (doc.parti.re), aides aux étrangers (comparattal.fr) ;
    Roussel : droit du sol (humanite.fr) ; Lisnard : uniforme au choix de
    l'établissement (extrait introuvable sur la page citée).
- **À trancher par l'utilisateur** :
  - Lisnard, nouvelle Constitution (42), laissé à 1 : il juge « solides » les
    institutions de la Ve (L'Opinion, octobre 2025, non lisible) mais propose
    une réforme constitutionnelle ; −1 serait peut-être plus juste ;
  - Retailleau, droit national (39), laissé à 1 : il veut limiter le droit
    européen par la Constitution, mais écrit qu'il « restera au-dessus de nos
    lois » ;
  - Attal, nombre d'immigrés (27), laissé vide : « accueillir moins pour
    accueillir mieux » (franceinfo, 26 mai, et son site), déjà écarté le 24.
- Non retenus : Arthaud, TVA sur l'énergie laissée à 2 (elle dénonce la baisse
  des taxes comme « trompe-l'œil » en septembre, mais veut supprimer toute la
  TVA) ; Retailleau, OTAN (parle de l'OTAN, pas du commandement intégré) ;
  Villepin, service civique (idée d'un service volontaire, surtout pour les
  retraités) ; Attal, Smic (constat, pas de refus) et subventions aux
  renouvelables (parle d'un moratoire) ; Philippe et Retailleau, RIC (propos de
  2019) ; Roussel et Glucksmann, usage des armes et prisons (textes du parti).
- Lus sans résultat : riner2027.fr, 42 pages de npolony.fr, L'Hémicycle
  (Riner), Public Sénat (Roussel à l'EHPAD), franceinfo (entourage de Lisnard,
  assurance maladie néerlandaise, vœux de Hollande), Grand Continent
  (entretiens de Philippe, Retailleau, Glucksmann ; guide du 24 décembre).
- Pas de nouvelle question, même raison que les jours précédents
  (`claude/cool-tesla-f002ov` occupe les indices à partir de 60).

Sources et chiffres (E) : les 60 questions ont déjà une source. Budgets 2027 :
aucune décision du Conseil constitutionnel trouvée, donc questions 19 et 28
inchangées, à relire après sa décision. Durée du chômage (question 12) : un
résumé de recherche parle de 15 mois pour tous depuis septembre, au lieu de 18 ;
non vérifiable (Unédic bloqué), rien de modifié. Autres chiffres non
revérifiés, sites officiels bloqués (insee.fr, senat.fr).

Effet sur le classement (mêmes parties avant et après, 8 000 par longueur,
3 000 en 60, réponses au hasard) : le n°1 change dans 6,4 / 8,3 / 9,5 / 14,7 %
des parties en 10 / 20 / 30 / 60 questions ; plus gros écart, Le Pen
5,9 → 5,2 % en 60. Joueurs calqués sur un candidat (≥ 17 positions, 30 %
décalées, 30 questions) : bon n°1 95,7 % (95,8 % avant ; 98 à 100 % pour 12
candidats, Polony 54 %).

Contrôles : script vérifié (node --check) ; Chromium : aucune erreur JS sur les
5 vues, à 320, 393 et 1280 px, clair et sombre, sans débordement ; 360 parties
jouées à l'écran sans anomalie ; clés de `PREUVES`, `PSRC`, `SRC` et `EXPL3`
cohérentes. CNAME inchangé.

Branches non fusionnées signalées : `claude/dazzling-bell-gp6ssl` (25 décembre :
« Je passe » supprimé, notes rangées par page ; elle touche la ligne des
parrainages corrigée ici, garder « 5 mars » en la fusionnant),
`claude/cool-tesla-f002ov` (partie de 100 questions) et
`claude/funny-bell-nn5buf` (analyse seulement).

## 27 décembre 2026 – Mise à jour quotidienne (programmes, quiz, sources)

Sondages (A) : rien de nouveau. Dernière enquête : Toluna Harris Interactive
du 15-17 décembre (sondax.fr, liste Wikipédia, notices de la Commission
jusqu'au n° 10443, relus le 27). Aucun chiffre modifié.

Programmes (B) : « Programmes mis à jour le 27 décembre 2026 ». Aucun retrait,
ralliement ni nouveau candidat trouvé. Hollande : toujours pas déclaré.
- Riner : premier meeting du 26 décembre en Guadeloupe (franceinfo avec AFP) :
  eau, vie chère, chlordécone, aucune mesure précise rapportée.
- Le Pen : réforme des retraites du 17 novembre et discours de Mayotte du 13
  décembre (marinelepen.com). Lisnard : pensions de plus de 2 200 €.
  Retailleau : carburants. Villepin : autoroutes, avance de 400 € aux 18-25 ans
  (LCP, 17 décembre). Attal : voiture électrique. Glucksmann : Smic à 1 700 €.

Réalisme (C) : aucune nouvelle analyse indépendante trouvée. Institut Montaigne
toujours annoncé pour le 1er trimestre 2027. Repère inchangé.

Quiz (D bis et D ter) : 2 positions nouvelles et 1 correction, 529 → 531 sur
960, chacune avec sa preuve (extraits retrouvés mot pour mot dans la page).
- Pensions toujours indexées (19) : Lisnard absent → −1 (« désindexation
  partielle et provisoire des pensions au-dessus de 2 200 euros », site de
  Nouvelle Énergie, 11 décembre ; même lecture que pour Polony). 46 → 47.
- Pensions toujours indexées (19) : Le Pen 1 → 2 (sa réforme « garantit
  l'indexation de toute les pensions pendant cinq ans », site de campagne, 24
  novembre, faute d'accord d'origine gardée). C'est l'engagement qui manquait
  le 21 décembre. Total inchangé (44).
- TVA sur l'énergie et les carburants (9) : Retailleau absent → −1 (veut baisser
  le prix « sans toucher à la TVA », franceinfo, 18 septembre ; ne parle que des
  carburants, d'où −1, comme Mélenchon). 42 → 43.
- D bis : questions sans position passées par mots-clés face aux 4 programmes de
  `prog/` (fichiers inchangés) : aucune correction.
- Non retenus : Le Pen, capitalisation laissée à 1 (financée par des cotisations
  patronales réorientées, 1 % logement par exemple, pas des cotisations
  retraite) ; Philippe, TVA sur les carburants (demande de doubler les aides
  ciblées, ne dit rien de la TVA) ; Roussel, TVA laissée à 1 (baisse sans
  taux) ; Arthaud, armée européenne (dénonce le discours, sans position nette) ;
  Roussel, AME et droit du sol (tribune de 2023 supprimée de pcf.fr, L'Humanité
  bloquée ; rien dans ses discours de 2025 et 2026).
- Pistes du 26 décembre recherchées dans les reprises d'Orange, de Yahoo et de
  Public Sénat, sans succès : Polony (OTAN, préférence nationale, Ve
  République), Philippe (OTAN), Zemmour (chômage), Retailleau (uniforme). Ces
  pistes restent ouvertes.
- Lus sans résultat : site de Riner, npolony.fr (accueil, communiqués), site de
  Lisnard (RTL, Valeurs actuelles, LEGEND, Lyon, programme), articles récents
  d'attalpresident.fr, discours de Le Pen à Colmar et à Rome, une trentaine de
  pages de pcf.fr, Public Sénat et franceinfo sur Glucksmann.
- Riner 7, Lalanne 8, Hollande 16, Polony 19 : inchangés.
- Pas de nouvelle question, même raison que les jours précédents
  (`claude/cool-tesla-f002ov` occupe les indices à partir de 60).

Sources et chiffres (E) :
- Prisons (30) : 91 511 détenus, 63 434 places, 144,3 %, 9 297 matelas au sol au
  1er novembre (ministère de la Justice, d'après BFMTV repris par Yahoo).
- Heures supplémentaires (7) : exonérées d'impôt jusqu'à 7 500 € par an,
  relèvement à 10 000 € annoncé (LCP, 9 novembre). Pas de confirmation qu'il
  figure dans le budget adopté.
- Aides sociales (28) : la condition d'un an de résidence vaut aussi pour les
  APL (franceinfo). Budgets 2027 : le Conseil constitutionnel ne s'est pas
  encore prononcé, décision attendue d'ici au 31 décembre ; relire alors 7, 19
  et 28.
- Autres chiffres non revérifiés, sites officiels bloqués (insee.fr, senat.fr,
  justice.gouv.fr, conseil-constitutionnel.fr, unedic.org).

Effet sur le classement (mêmes parties avant et après, 8 000 par longueur,
3 000 en 60, réponses au hasard) : le n°1 change dans 1,2 / 1,7 / 2,4 / 4,1 %
des parties en 10 / 20 / 30 / 60 questions ; plus gros écart, Retailleau
6,9 → 7,3 % en 30. Joueurs calqués sur un candidat (≥ 17 positions, 30 %
décalées, 30 questions) : bon n°1 97,2 % (97,1 % avant ; 99 à 100 % pour 12
candidats, Polony 70 %).

Contrôles : script vérifié (node --check) ; Chromium : aucune erreur JS sur les
5 vues, à 320, 393 et 1280 px, clair et sombre, sans débordement ; 360 parties
jouées à l'écran sans anomalie ; 107 preuves affichées, liens de 44 px ; clés
de `PREUVES`, `PSRC`, `SRC` et `EXPL3` cohérentes. CNAME inchangé.

Branches non fusionnées signalées : `claude/dazzling-bell-gp6ssl` (25 décembre :
« Je passe » supprimé, notes rangées par page ; garder « 5 mars » en la
fusionnant), `claude/cool-tesla-f002ov` (partie de 100 questions) et
`claude/funny-bell-nn5buf` (analyse seulement).

## 28 décembre 2026 – Mise à jour quotidienne (programmes, preuves du quiz)

Sondages (A) : rien de nouveau. Dernière enquête : Toluna Harris Interactive
du 15-17 décembre (sondax.fr, liste Wikipédia, notices de la Commission
jusqu'au n° 10443, relus le 28). Page de la moyenne franceinfo non relue.
Aucun chiffre modifié.

Programmes (B) : « Programmes mis à jour le 28 décembre 2026 ». Aucun retrait
ni nouveau candidat trouvé. Hollande : toujours pas déclaré.
- Riner : premières mesures (LCP, 28 décembre) : plan pour l'eau outre-mer
  (2 à 2,5 Md€), prix limités sur dix produits, narcotrafic, école.
- Lisnard : entretien au Grand Continent et résumé de LCP (28 décembre) :
  septennat, ordonnances, référendum élargi, charte de l'immigration,
  dérogation européenne, provinces.
- Attal : logement et police municipale armée (site de campagne, 26 et 28
  décembre). Villepin : tribune de soutien de 120 élus et personnalités (La
  Tribune Dimanche, 27 décembre, d'après Yahoo).
- Non repris : réactions aux frappes américaines sur Cuba (LCP, franceinfo),
  des prises de position sur l'actualité et non des mesures.

Réalisme (C) : aucune nouvelle analyse indépendante trouvée. Institut Montaigne
toujours annoncé pour le 1er trimestre 2027. Repère inchangé.

Quiz (D bis et D ter) : **aucune position changée** (531 sur 960). Deux preuves
ajoutées à des positions existantes de Lisnard (Grand Continent, 28 décembre,
extraits retrouvés mot pour mot) :
- droit national (39), laissé à 1 : la primauté ne vaut que pour les « intérêts
  vitaux » (immigration, sécurité), pas pour tout le droit européen ;
- nouvelle Constitution (42), laissé à 1 : plusieurs révisions importantes, mais
  dans l'esprit de la Ve ; un texte nouveau (« Ve République bis ») n'est que
  sa troisième voie. Cela répond au doute noté le 26 décembre (−1 écarté).
- D bis : questions sans position des 4 programmes de `prog/` repassées par
  mots-clés : aucune correction.
- Non retenus : Riner, fondamentaux (54) (« lire, écrire, compter » : un
  principe, rien sur les programmes scolaires) ; Attal, uniforme (50)
  (généralisation promise le 30 janvier 2024 « si cette expérimentation est
  concluante », comme Premier ministre : conditionnel, et rien dans son projet) ;
  Hollande, proportionnelle (41) (tribune du 8 février 2026, sans
  « intégrale ») ; Polony, heures supplémentaires (7) (exonération de
  cotisations, sur sa page outre-mer seulement).
- **Piste importante, page d'origine non lisible** : Polony, départ plus tôt
  pour pénibilité et carrières longues (21). Elle l'aurait dit au Grand Jury du
  1er novembre (« nous allons évidemment prendre en compte les carrières longues
  et la pénibilité », d'après monvote2027.fr, qui renvoie à YouTube ; aussi
  Ouest-France, bloqué). Ce serait sa 20e position, le seuil pour être classée
  en 60 questions.
- Lus sans résultat : npolony.fr (projet, discours du 12 décembre, communiqués ;
  le « cahier », avis des visiteurs, n'est pas à lire), actualités
  d'attalpresident.fr, accueil des éditoriaux de Lutte ouvrière, questions
  fréquentes de lafrancehumaniste.fr, accords de coalition de melenchon2027.fr
  (texte collectif, pas une preuve), accueil de riner2027.fr. Swipe Your
  President et monvote2027.fr : pistes seulement.
- Riner 7, Lalanne 8, Hollande 16, Polony 19 : inchangés.
- Pas de nouvelle question, même raison que les jours précédents
  (`claude/cool-tesla-f002ov` occupe les indices à partir de 60).

Sources et chiffres (E) : les 60 questions ont déjà une source. Chômage (12) :
les 15 mois ne valent qu'après une rupture conventionnelle (Boursorama, 3 juin
2026) ; le texte du site est donc juste, doute du 26 décembre levé. Budgets
2027 : aucune décision du Conseil constitutionnel trouvée, attendue d'ici au 31
décembre ; relire alors 7, 19 et 28. Autres chiffres non revérifiés (insee.fr,
senat.fr, justice.gouv.fr, unedic.org, conseil-constitutionnel.fr bloqués).
vie-publique.fr et assemblee-nationale.fr répondent, mais les pages de
vie-publique essayées sont revenues vides.

Effet sur le classement : aucun, aucune position n'a changé. Joueurs calqués sur
un candidat (≥ 17 positions, 30 % décalées, 30 questions) : bon n°1 94,8 % (97 à
100 % pour 12 candidats, Polony 55 %).

Contrôles : script vérifié (node --check) ; Chromium : aucune erreur JS sur les
5 vues, à 320, 393 et 1280 px, clair et sombre, sans débordement ; 360 parties
jouées à l'écran sans anomalie ; clés de `PREUVES`, `PSRC`, `SRC` et `EXPL3`
cohérentes. CNAME inchangé.

Branches non fusionnées signalées : `claude/dazzling-bell-gp6ssl` (25 décembre :
« Je passe » supprimé, notes rangées par page ; garder « 5 mars » en la
fusionnant), `claude/cool-tesla-f002ov` (partie de 100 questions) et
`claude/funny-bell-nn5buf` (analyse seulement).

## 29 décembre 2026 – Mise à jour quotidienne (programmes, positions du Match)

Sondages (A) : rien de nouveau. Dernière enquête : Toluna Harris Interactive
du 15-17 décembre (sondax.fr et notices de la Commission jusqu'au n° 10446,
relus le 29 ; les trois nouvelles sont des baromètres). Moyenne franceinfo
toujours au 11 décembre, 47 sondages. Aucun chiffre modifié.

Programmes (B) : « Programmes mis à jour le 29 décembre 2026 ». Aucun retrait
ni nouveau candidat (liste franceinfo identique). Hollande : toujours pas
déclaré.
- Attal : politique européenne de l'intelligence artificielle, premiers soins
  en pharmacie et vaccin contre les papillomavirus (site de campagne, 27 et 29
  décembre).
- Philippe : une ligne santé, qui manquait (site de campagne).
- Le Pen : communes et conseiller territorial (lettre aux maires, novembre).
- Villepin : métiers de l'enseignement (programme, chapitre 20).
- Non repris : décompte des promesses de parrainage (franceinfo, 29 décembre),
  réactions aux frappes sur Cuba.

Réalisme (C) : aucune nouvelle analyse indépendante trouvée. Institut Montaigne
toujours annoncé pour le 1er trimestre 2027 (sa note « le compromis regagne du
terrain » est bloquée). Repère inchangé.

Quiz (D bis et D ter) : 2 positions nouvelles et 1 correction, 531 → 533 sur
960, chacune avec sa preuve (extraits retrouvés mot pour mot dans la page).
- Assureurs privés (47) : Philippe absent → −2 (« assume ses désaccords avec
  David Lisnard sur […] la mise en concurrence de la Sécurité sociale avec les
  assureurs privés », son site, émission « Franc Jeu » du 6 décembre). C'est la
  déclaration claire qui manquait le 21 décembre. 43 → 44.
- Enseignants +15 % (51) : Villepin absent → 1 (« au moins 10 % », proposition
  189 : sous le seuil, d'où 1). Oubliée par les audits précédents alors qu'elle
  est dans `prog/villepin.json`. 35 → 36.
- Aides sociales réservées (28) : Roussel −1 → −2 (tribune du 7 avril 2026
  contre la « préférence nationale » ; même lecture que pour Mélenchon et
  Villepin). Total inchangé (35).
- D bis : Villepin et Philippe relus mesure par mesure ; Mélenchon et
  Dupont-Aignan, questions sans position repassées par mots-clés. Rien d'autre.
- Non retenus : Philippe, ARS (46) (interrogé dessus, il répond « diviser par
  deux le nombre d'agences sanitaires », sans dire s'il les supprime),
  renouvelables (57) (« développer », rien sur les subventions), ISF (0)
  (seulement l'IFI des logements loués) ; Glucksmann et Attal, aides sociales
  (28) (débat du 16 novembre : parlent du seul logement social) ; Glucksmann,
  pensions (19) (petites retraites seulement) ; Retailleau, 65 ans laissé à 1
  (minimum 63 ans, taux plein à 65) ; Villepin, chômage (12) (« revenu de
  transition » de deux ans, déjà écarté) ; Glucksmann et Roussel, usage des
  armes (31) (communiqués de parti) ; Le Pen, grandes fortunes (8) (impôt sur la
  fortune financière, mais successions allégées).
- Lus sans résultat : tout edouardphilippe.fr, marinelepen.com et
  lafrancehumaniste.fr (par mots-clés), nathalie-arthaud.info, npolony.fr
  (communiqués), riner2027.fr, dix pages de pcf.fr, republicains.fr et
  debout-la-france.fr (articles de novembre et décembre), Votons (Riner,
  Zemmour, Lalanne), franceinfo et Sud Radio sur le meeting de Riner. Swipe Your
  President : pistes seulement.
- Bloqués et utiles : dupontaignan.fr, ericzemmour.fr, glucks2027.fr,
  comparattal.fr, doc.parti.re, avecretailleau.fr, fabienroussel2027.fr,
  la1ere.franceinfo.fr (Riner en Martinique et en Guyane, 28 et 29 décembre).
- Riner 7, Lalanne 8, Hollande 16, Polony 19 : inchangés. La piste de Polony
  sur la pénibilité (21) reste sans page d'origine lisible.
- Pas de nouvelle question, même raison que les jours précédents
  (`claude/cool-tesla-f002ov` occupe les indices à partir de 60).

Sources et chiffres (E) :
- **Conseil constitutionnel : décisions sur les deux budgets le mercredi 30
  décembre** (LCP, 29 décembre). Questions 28 (aides sociales) et 57
  (renouvelables : contrats photovoltaïques de 2006-2010 résiliés) complétées en
  ce sens. **À relire demain : 7, 19, 28 et 57.**
- Smic : inchangé au 1er janvier 2027, d'après plusieurs résumés de recherche.
  Autres chiffres non revérifiés (insee.fr, senat.fr, unedic.org,
  service-public.gouv.fr, conseil-constitutionnel.fr bloqués).

Effet sur le classement (mêmes parties avant et après, 8 000 par longueur,
3 000 en 60, réponses au hasard) : le n°1 change dans 2,5 / 4,0 / 5,1 / 5,5 %
des parties en 10 / 20 / 30 / 60 questions ; plus gros écart, Villepin
14,1 → 13,5 % en 30. Joueurs calqués sur un candidat (≥ 17 positions, 30 %
décalées, 30 questions) : bon n°1 94,6 % (94,8 % avant ; 96 à 100 % pour 12
candidats, Polony 53 %).

Contrôles : script vérifié (node --check) ; Chromium : aucune erreur JS sur les
5 vues, à 320, 393 et 1280 px, clair et sombre, sans débordement ; 390 parties
jouées à l'écran sans anomalie ; 112 preuves affichées ; clés de `PREUVES`,
`PSRC`, `SRC` et `EXPL3` cohérentes. CNAME inchangé.

Branches non fusionnées signalées : `claude/dazzling-bell-gp6ssl` (25 décembre :
« Je passe » supprimé, notes rangées par page ; garder « 5 mars » en la
fusionnant), `claude/cool-tesla-f002ov` (partie de 100 questions) et
`claude/funny-bell-nn5buf` (analyse seulement).

## 30 décembre 2026 – Mise à jour quotidienne (programmes, positions du Match)

Sondages (A) : rien de nouveau. Dernière enquête : Toluna Harris Interactive
du 15-17 décembre (sondax.fr, liste Wikipédia et notices de la Commission
jusqu'au n° 10447, un classement de personnalités, relus le 30). Page de la
moyenne franceinfo non relue. Aucun chiffre modifié.

Programmes (B) : « Programmes mis à jour le 30 décembre 2026 ». Aucun retrait
ni nouveau candidat (liste LCP mise à jour le 30 décembre). Hollande : toujours
pas déclaré.
- Attal : PME, tabac, garantie Visale (courriers du 11 décembre, publiés du 28
  au 30) ; énergie, plan « Messmer II », qui manquait (site de campagne).
- Lisnard : âge de 65 ans présenté comme une étape, projet détaillé annoncé pour
  janvier, France 2 non privatisée (franceinfo, 30 décembre) ; voile (Grand
  Continent, 28 décembre) ; accise sur l'électricité (meeting de Lyon).
- Arthaud : retraite à 60 ans. Polony : meeting à Bordeaux le 16 janvier, pas de
  mesure nouvelle, rien ajouté.

Réalisme (C) : aucune nouvelle analyse indépendante lisible. Institut Montaigne
toujours annoncé pour début 2027. The Conversation a publié une analyse du projet
de Lisnard (site bloqué, non lue). Repère inchangé.

Quiz (D bis et D ter) : 1 position nouvelle et 1 correction, 533 → 534 sur 960,
extraits retrouvés mot pour mot dans la page.
- Subventions au solaire et à l'éolien (57) : Attal absent → −2 (« certains
  veulent stopper leur financement […] Ce contresens historique et scientifique
  est incompréhensible », L'Info durable, 2 juillet 2025 ; son plan énergie veut
  aussi les accélérer). C'est la phrase sur le financement qui manquait les 23,
  25 et 26 décembre. 38 → 39.
- Retraite à 60 ans (17) : Arthaud 1 → 2 (« une retraite à 60 ans », éditorial
  signé, 24 juin 2024 ; CNews, 2 octobre 2026 : « défend la retraite à 60 ans
  avec 40 annuités »). Total inchangé (31).
- Deux preuves ajoutées à des positions inchangées de Retailleau (entretien du 2
  septembre) : droit national (39) laissé à 1 et Constitution (42) laissé à 1
  (« La révision de la Constitution est la mère de toutes les batailles », mais
  il dit bonnes les institutions de la Ve).
- D bis : `prog/` n'a pas changé depuis la veille ; seule la pénibilité (21) y a
  été recherchée de nouveau, sans correction. Les 60 questions ont été
  confrontées aux citations de Swipe Your President pour 15 candidats (piste
  seulement).
- Non retenus : Philippe, budget de l'UE (37) (contre une baisse unilatérale, ne
  parle pas de hausse) ; Lisnard, TVA (9) (l'accise n'est pas la TVA) ; Attal,
  pénalités pour les arrêts maladie (rien sur la carence) ; Arthaud, TVA laissée à 2
  (déjà tranché) ; Mélenchon, peines planchers et expulsions (communiqués de LFI).
- Pistes sérieuses, page d'origine non lisible : Arthaud, usage des armes (31)
  (« c'est non, mille fois non », X, 10 septembre) ; Villepin, pensions (19)
  (« une erreur que de désindexer », LCI, 17 septembre) ; Zemmour, chômage à un an
  (12) (capital.fr et economiematin.fr, 27 novembre) ; Polony, pénibilité (21) :
  la page de Public Sénat sur le Grand Jury n'a pas de transcription.
- Bloqués et utiles : la1ere.franceinfo.fr et franceguyane.fr (Riner en Guyane, 29
  et 30 décembre), ladepeche.fr, theconversation.com, objectif2027.fr.
- Riner 7, Lalanne 8, Hollande 16, Polony 19 : inchangés.
- Pas de nouvelle question, même raison que les jours précédents
  (`claude/cool-tesla-f002ov` occupe les indices à partir de 60).

Sources et chiffres (E) : les 60 questions ont une source. **Conseil
constitutionnel : décisions sur les budgets attendues ce jour, pas encore parues
à 17 h 50 (heure de Paris). À relire demain : 7, 19, 28 et 57.** Détenus : le
chiffre du 1er novembre reste le dernier trouvé. Autres chiffres non revérifiés
(insee.fr, senat.fr, unedic.org, conseil-constitutionnel.fr bloqués).

Effet sur le classement (mêmes parties avant et après, 8 000 par longueur, 2 666
en 60, réponses au hasard) : le n°1 change dans 2,7 / 3,9 / 4,7 / 5,4 % des
parties en 10 / 20 / 30 / 60 questions ; plus gros écart, Arthaud 13,8 → 13,3 % en
10. Joueurs calqués sur un candidat (≥ 17 positions, 30 % décalées, 30
questions) : bon n°1 94,8 % (94,9 % avant ; 98 à 100 % pour 12 candidats, Polony
44 %).

Contrôles : script vérifié (node --check) ; Chromium : aucune erreur JS sur les
5 vues, à 320, 393 et 1280 px, clair et sombre, sans débordement ; 390 parties
jouées à l'écran sans anomalie, plus 90 pour la famille en tête ; clés de
`PREUVES`, `PSRC`, `SRC` et `EXPL3` cohérentes. CNAME inchangé.

Branches non fusionnées signalées : `claude/vibrant-mayer-bj1jdf` (29 et 30
décembre : vidéos promo), `claude/dazzling-bell-gp6ssl` (25 décembre : « Je
passe » supprimé ; garder « 5 mars » en la fusionnant),
`claude/cool-tesla-f002ov` (partie de 100 questions) et
`claude/funny-bell-nn5buf` (analyse seulement).

## 31 décembre 2026 – Mise à jour quotidienne (programmes, sources du Match)

Sondages (A) : rien de nouveau. Dernière enquête : Toluna Harris Interactive
du 15-17 décembre (sondax.fr, liste Wikipédia et notices de la Commission
jusqu'au n° 10447, relus le 31). Moyenne franceinfo non relue. Aucun chiffre modifié.

Programmes (B) : « Programmes mis à jour le 31 décembre 2026 ». Aucun retrait
ni nouveau candidat. Hollande : toujours pas déclaré (vœux du 31 décembre :
« à la place qui sera la mienne », Sud Radio).
- Attal : santé mentale (courrier aux psychologues, publié le 31 décembre).
- Le Pen : reviendrait sur la garantie « émeutes » des contrats d'assurance
  (CNEWS, 30 décembre).
- Zemmour : CSG supprimée pour tous les actifs, Arcom supprimée (meeting de
  Toulon du 21 novembre, franceinfo). Ces deux mesures manquaient.
- Roussel : candidature maintenue, selon Ian Brossat, son directeur de campagne
  (franceinfo, 31 décembre).
- À suivre : Xavier Bertrand doit se déclarer en janvier (Sud Radio) ; pas
  ajouté tant qu'il ne l'est pas. Les vœux des candidats (Sud Radio) ne
  contiennent pas de mesure.

Réalisme (C) : aucune nouvelle analyse indépendante trouvée. Institut Montaigne
toujours annoncé pour le 1er trimestre 2027. Repère inchangé.

Quiz (D bis et D ter) : **aucune position changée** (534 sur 960).
- D bis : `prog/` inchangé ; questions sans position des 4 programmes complets
  repassées par mots-clés, sans correction.
- Non retenus : Lisnard et Retailleau, service civique obligatoire (55)
  (franceinfo, 18 novembre : « service national obligatoire », sujet voisin déjà
  écarté le 22 décembre) ; Glucksmann, pensions (19) (faire contribuer les
  retraités aisés, rien sur l'indexation) ; Lisnard, uniforme (50) (le mot
  désigne les policiers dans son entretien au Grand Continent) ; Riner, 35 heures
  (déjà à 1).
- Hollande, TVA sur l'énergie (9) : revérifiée, 2 confirmé (« sur l'énergie, y
  compris les carburants […] ramené à 0 % », LCP, août).
- Parcourus par mots-clés, sans résultat : discours d'Arthaud (juin et 26 sept.),
  discours de Roussel d'août 2025, de septembre 2025, de mai et d'août 2026,
  communiqués de Polony, franceinfo (Polony, 17 décembre ; Glucksmann, 27
  décembre ; service national), Orange, CNEWS et Yahoo sur le livre de Hollande,
  Sud Radio sur Lisnard. Swipe Your President : pistes seulement, pages pas
  modifiées depuis le 28 décembre.
- Pistes toujours sans page d'origine lisible : Zemmour, chômage à douze mois
  (12) (economiematin.fr, bloqué) ; Arthaud, usage des armes (31) ; Villepin,
  pensions (19) ; Polony, OTAN (36) et pénibilité (21).
- Riner 7, Lalanne 8, Hollande 16, Polony 19 : inchangés.
- Pas de nouvelle question, même raison que les jours précédents
  (`claude/cool-tesla-f002ov` occupe les indices à partir de 60).

Sources et chiffres (E) : **budgets 2027 validés pour l'essentiel par le Conseil
constitutionnel le 30 décembre** (LCP, Yahoo, franceinfo).
- Aides sociales (28) : le délai d'un an de résidence est validé sur le fond.
  Numéro d'article retiré du texte : les sources divergent (37 ou 64).
- Renouvelables (57) : résiliation des contrats photovoltaïques validée.
- Pensions (19) : rien à corriger, toutes restent indexées en 2027.
- Heures supplémentaires (7) : toujours aucune confirmation que le plafond de
  10 000 € figure dans la loi votée ; rejeté au Sénat en novembre (résumé de recherche). Texte
  inchangé, à relire quand la loi sera publiée.
- Autres chiffres non revérifiés (insee.fr, senat.fr, unedic.org,
  conseil-constitutionnel.fr bloqués).

Effet sur le classement : aucun, aucune position n'a changé. Joueurs calqués sur
un candidat (≥ 17 positions, 30 % décalées, 30 questions) : bon n°1 95,7 % (98 à
100 % pour 12 candidats, Polony 55 %).

Contrôles : script vérifié (node --check) ; Chromium : aucune erreur JS sur les
5 vues, à 320, 393 et 1280 px, clair et sombre, sans débordement ; 390 parties
jouées à l'écran sans anomalie ; clés de `PREUVES`, `PSRC`, `SRC` et `EXPL3`
cohérentes. CNAME inchangé.

Branches non fusionnées signalées : `claude/vibrant-mayer-bj1jdf` (vidéos
promo), `claude/dazzling-bell-gp6ssl` (« Je passe » supprimé ; garder « 5 mars »
en la fusionnant), `claude/cool-tesla-f002ov` (partie de 100 questions) et
`claude/funny-bell-nn5buf` (analyse seulement).

## 1er janvier 2027 – Mise à jour quotidienne (programmes, positions du Match)

Sondages (A) : rien de nouveau. Dernière enquête : Toluna Harris Interactive
du 15-17 décembre (sondax.fr « mis à jour le 1er janvier », liste Wikipédia ;
aucune notice 2027 à la Commission). Moyenne franceinfo relue : toujours au 11
décembre, 47 sondages. Aucun chiffre modifié.

Programmes (B) : « Programmes mis à jour le 1er janvier 2027 ». Aucun retrait
ni nouveau candidat. Hollande : toujours pas déclaré. Vœux des candidats
(franceinfo, 1er janvier) : pas de mesure nouvelle.
- Attal : taxis et VTC (courrier publié le 1er janvier) ; Smic et semaine de
  quatre jours (CNEWS, 24 décembre).
- Retailleau : candidature maintenue et détail de la décote avant 65 ans, selon
  son porte-parole (franceinfo, 30 décembre).
- Lisnard : coalition s'il n'a pas de majorité absolue, selon un porte-parole de
  son parti (Sud Radio, 29 décembre).
- **À suivre** : un retrait de Retailleau est évoqué par la presse (La Dépêche,
  reprise par Orange), sans annonce ; Xavier Bertrand doit se déclarer en
  janvier ; projet chiffré de Polony et projet détaillé de Lisnard annoncés pour
  janvier. Rien changé aux statuts.
- Non repris : facture d'électricité de Retailleau (« deux à trois mensualités »
  de moins) : vue seulement dans un résumé de recherche.

Réalisme (C) : aucune nouvelle analyse indépendante lisible. Institut Montaigne
toujours annoncé pour le 1er trimestre 2027. Un article du JDD cite un économiste
de Rexecode sur plusieurs programmes (site qui refuse la lecture). Repère
inchangé.

Quiz (D bis et D ter) : 1 position nouvelle, 534 → 535 sur 960, extraits
retrouvés mot pour mot dans la page.
- Smic à 1 600 € (5) : Attal absent → −1 (« Il ne veut pas augmenter
  mécaniquement le SMIC mais veut rapprocher le net du brut », CNEWS, 24
  décembre ; la page « droit au brut » de son site critique aussi un Smic à
  1 700 €). −1 et non −2 : il a salué la hausse de décembre. C'est le refus qui
  manquait le 26 décembre. 39 → 40.
- Preuve ajoutée à une position inchangée : Mélenchon, pénibilité (21), laissé à 1
  (départ dès 55 ou 57 ans selon les secteurs, CNEWS, 2 octobre ; rien
  d'équivalent trouvé dans `prog/melenchon.json`).
- D bis : `prog/` inchangé ; questions sans position des 4 programmes complets
  repassées par mots-clés, sans correction.
- Non retenus : Attal, 35 heures (6) (semaine de quatre jours à nombre d'heures
  constant) ; Retailleau, pénibilité (21), laissé à 1 (renvoyée aux branches).
- Lus sans résultat : vœux des candidats, sites de Riner, Polony, Le Pen, Arthaud
  et Lutte ouvrière, Dupont-Aignan (Sud Radio, 21 décembre), Votons (Lalanne,
  Polony, Zemmour, Riner). Recherches sur Hollande, Lalanne, Riner et Arthaud :
  aucune déclaration nouvelle. Swipe Your President : pistes seulement, pages
  pas modifiées depuis le 28 décembre.
- Pistes toujours sans page d'origine lisible : Zemmour, chômage (12) ; Arthaud,
  usage des armes (31) ; Villepin, pensions (19) ; Polony, OTAN (36) et
  pénibilité (21).
- Riner 7, Lalanne 8, Hollande 16, Polony 19 : inchangés.
- Pas de nouvelle question, même raison que les jours précédents
  (`claude/cool-tesla-f002ov` occupe les indices à partir de 60).

Sources et chiffres (E) :
- Pensions (19) : +1,8 % au 1er janvier 2027 pour toutes les pensions de base
  (Yahoo, 20 décembre).
- Smic et assurance chômage : inchangés au 1er janvier, d'après des résumés de
  recherche. Heures supplémentaires (7) : toujours aucune confirmation du
  plafond de 10 000 €.
- Autres chiffres non revérifiés (insee.fr, senat.fr, justice.gouv.fr,
  unedic.org, legifrance.gouv.fr, conseil-constitutionnel.fr bloqués).

Effet sur le classement (mêmes parties avant et après, 8 000 par longueur,
3 000 en 60, réponses au hasard) : le n°1 change dans 0,4 / 0,6 / 0,5 / 1,9 %
des parties en 10 / 20 / 30 / 60 questions ; plus gros écart, Attal 9,3 → 9,1 %
en 60. Joueurs calqués sur un candidat (≥ 17 positions, 30 % décalées, 30
questions) : bon n°1 97,2 % (97,1 % avant ; 99 à 100 % pour 12 candidats, Polony
70 %).

Contrôles : script vérifié (node --check) ; Chromium : aucune erreur JS sur les
5 vues, à 320, 393 et 1280 px, clair et sombre, sans débordement ; 390 parties
jouées à l'écran sans anomalie ; clés de `PREUVES`, `PSRC`, `SRC` et `EXPL3`
cohérentes. CNAME inchangé.

Branches non fusionnées signalées : `claude/vibrant-mayer-bj1jdf` (vidéos
promo), `claude/dazzling-bell-gp6ssl` (« Je passe » supprimé ; garder « 5 mars »
en la fusionnant), `claude/cool-tesla-f002ov` (partie de 100 questions) et
`claude/funny-bell-nn5buf` (analyse seulement).
