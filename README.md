# Prisma Blast (anciennement « Casseur de forme »)

Jeu de tir néon en portrait : en haut, une grande forme géométrique lance des vagues d'ennemis, puis devient un boss qui se déplace et attaque. En bas, ton canon **tire tout seul droit vers le haut** : il **suit ton doigt** partout sur l'écran (attention à ne pas foncer dans le boss). Les pièces améliorent le canon pendant la partie ; les diamants et les gemmes le rendent plus fort pour toujours.

- **Jouer sur le web (téléphone ou PC)** : https://vernieradrien-gif.github.io/casseur-de-forme/
  (ajouter `?reset` à l'adresse efface la sauvegarde, `?autoplay` lance une démonstration automatique)
- **APK Android (test)** : https://github.com/vernieradrien-gif/casseur-de-forme/releases/download/android-latest/casseur-de-forme.apk
- Cahier des charges (source de vérité, version 5) : [docs/cahier-des-charges.md](docs/cahier-des-charges.md) ·
  recherche : [docs/recherche-design.md](docs/recherche-design.md) · publication : [docs/publication.md](docs/publication.md)

## Installer l'APK sur Android

1. Sur le téléphone, ouvrir le lien de l'APK ci-dessus (Chrome) et télécharger `casseur-de-forme.apk`.
2. Ouvrir le fichier téléchargé. Android demande d'**autoriser l'installation d'applications inconnues** pour Chrome (ou le
   gestionnaire de fichiers) : *Paramètres › Autoriser depuis cette source*, puis revenir et **Installer**.
3. Si Play Protect affiche un avertissement (application de test non publiée) : *Plus de détails › Installer quand même*.
4. Pour une mise à jour : réinstaller le nouvel APK par-dessus (même signature de test, la sauvegarde est conservée).

## État : version 1.5.1 (production)

- **AAB de production** : même jeu que la 1.5.0, signé avec la clé d'envoi, versionCode 105, vraies pubs
  AdMob (vidéos récompensées uniquement). Il reste la configuration AdMob côté compte (docs/publication.md § 1.3).

### Version 1.5.0

- **Demande d'avis Google Play** dans le jeu, juste après une victoire contre un boss (dès le niveau 8, 3 fois au
  plus, espacées de 45 jours ; Google décide seul de l'afficher).
- **Kit de promotion** ([docs/promotion.md](docs/promotion.md)) : fiche en 6 langues, captures avec accroche
  (`npm run store:promo`), vidéo de gameplay (`npm run store:video`), textes pour réseaux, Reddit et presse.

### Version 1.4.2

- **Ennemis et boss** : plus aucun ennemi ne passe sur la forme ni ne s'arrête dessus (retour du test fermé).
- **Menu d'accueil fixe** : tout tient dans l'écran, sans glisser.
- **AAB de production** : thème Android sans réglages obsolètes (Android 15+), permission de service au premier plan
  retirée. Versions précédentes : 1.4.0 (sauvegarde Google Play Jeux), 1.4.1 (vrais identifiants AdMob).

### Version 6 (1.3.0)

- **Nouveau nom : Prisma Blast**, et nouvelle icône (un prisme néon brisé par le rayon du canon). L'identifiant Android, la
  sauvegarde, l'adresse du site et le lien de l'APK ne changent pas.
- **10 musiques de jeu** : un thème de vagues et un thème de boss par monde, plus graves, avec deux mélodies qui alternent.
- **Pubs contre des gemmes** : +7 gemmes par vidéo, 3 par jour au plus (21 gemmes), bouton sur le menu principal.
- **Contre les ralentissements** : qualité d'affichage adaptative ; **contre les craquements du son** : audio plus robuste.
- Rond central du canon réduit (il reste dans le corps du canon) ; même numéro de version dans l'APK et dans le jeu.

### Version 5

- **11 canons** : en plus des six premiers, Jumeaux, Ricochet, Gatling et Foudre s'obtiennent **seulement en jouant**
  (atteindre les mondes 2 à 5), et le **Prisme**, canon légendaire, en terminant les 5 mondes. Plusieurs canons ont un
  **bonus passif** (PV, pièces, diamants, recharge des capacités, points faibles, réparation, dégâts).
- **Armes cachées** dans l'armurerie, offertes à la fin des mondes 1 à 4 : Drones, Gel, Nova, Trou de ver ; 4e
  emplacement au niveau 151.
- **45 succès**, dont « terminer le monde N sans prendre de dégât » pour chaque monde.
- **Barre du monde** du menu remplie selon le niveau max atteint.
- **Plus aucune pub automatique** : seulement des vidéos récompensées que le joueur demande.
- **RGPD** : consentement Google UMP demandé avant de démarrer les publicités ; bouton de consentement là où la loi
  l'exige.
- **Suivi du doigt** exact (même distance que le doigt, recalage contre les bords).
- **Textes allégés** (paramètres, aides).
- Check-list de publication : [docs/publication.md](docs/publication.md) · textes de la fiche :
  [docs/fiche-google-play.md](docs/fiche-google-play.md).

### Version 4 (retours après le test de l'APK)

- **Canon libre** : il suit le doigt de haut en bas et de gauche à droite ; toucher le boss ou son bouclier = gros dégâts.
- **Visée auto dans un cône** : 20° au départ, élargi par la capacité « Angle de visée » jusqu'à 160°.
- **6 canons** (écran Canons) : Classique, Rafale, Pompe, Rayon, Missiles, Plasma ; débloqués par un exploit ou en gemmes.
- **Nouveaux ennemis** : Tourelle (tire sans bouger) et Mitrailleur (tire en allant de gauche à droite).
- **Super boss en blocs** tous les 10 niveaux et **Titan** tous les 50 : seuls le cœur et les canons prennent des dégâts.
- **5 mondes** visibles dès le départ (« Monde 1 / 5 », carte des mondes) : Nébuleuse, Champ d'astéroïdes, Supernova,
  Trou noir, Tempête ionique ; chacun a son fond et un effet sur le canon. Campagne de 250 niveaux, puis mode infini.
- **3 objectifs du jour** + bonus ; **récompenses des succès et objectifs à récupérer** en les touchant (pastilles sur le menu).
- **Sauvegarde Google** (Android) : la progression suit le compte Google Play Jeux d'un téléphone à l'autre
  (à activer côté Google Play : voir [docs/publication.md](docs/publication.md) § 3 bis).
- **Musique** : thème de jeu épique sans les nappes du menu, thème de boss dès que le bouclier tombe, silence pendant les pubs.
- **Équilibrage revu** : départ plus lent, améliorations rapides au début, difficulté qui monte vers la fin de chaque monde.

### Socle (version 3)

- **Niveaux en deux temps** : la forme, protégée par un bouclier, lance 3 vagues (4 dès le niveau 21, 5 dès le 51) en
  formations lisibles (ligne, V, serpent, pluie, côtés, éventail) ; puis elle devient un boss qui se déplace, tire
  (visé, éventail, rafale, anneau, spirale), lance des renforts et s'énerve sous 50 % de PV.
- **Grand boss** tous les 10 niveaux, **boss doré** rare (×10 pièces), **zones faibles** ×3, une **propriété** par palier
  (rotation rapide, blindage, régénération, bouclier, fragmentation, blindage fort, bouclier + régénération, anneaux,
  toutes), **mode infini** après le niveau 100.
- **8 ennemis** présentés un à un (Éclat, Virevolteur, Bloc, Chasseur, Tireur, Diviseur, Kamikaze, Blindé) + **étoile dorée** (1 gemme).
- **Armes** (armurerie) : Orbes, Laser, Éclairs ; **capacités** : Visée auto, Bouclier, Onde de choc, Multi-tir.
- **Progression** : pièces (partie), diamants (atelier, armes), gemmes (capacités, armes), **30 succès**, **objectif du jour**,
  **collection**, **gains hors ligne**, **seconde chance**, **boost ×2**, **mondes de 50 niveaux** comme points de reprise.
- **Menus** : jouer/continuer, choix du monde, atelier, armurerie, capacités, collection, succès, paramètres.
- **Explosion du canon** en plusieurs temps au ralenti, puis écran de défaite.
- **Musique** composée et synthétisée en code (menu calme, jeu rythmé, boss intense, fondus) et **effets sonores** ; volumes réglables.
- **Français et anglais**, **PWA** (jouable hors connexion), **politique de confidentialité** publiée.
- **Android** (Capacitor) : portrait, plein écran, icône tracée en code, vibration, bouton retour, AdMob (vrais
  identifiants du compte du propriétaire) avec consentement RGPD (UMP).

## Commandes (pour développer)

```
npm install
npm run dev      # serveur local
npm test         # tests unitaires (Vitest)
npm run e2e      # tests de bout en bout au format téléphone (Playwright)
npm run sim      # simulation d'équilibrage sans rendu (joueurs automatiques)
npm run build:itch  # variante itch.io et son archive ZIP (docs/itch-io.md)
npm run build    # vérification TypeScript + construction dans dist/
npm run icons    # régénère les icônes PNG depuis public/icon.svg
npm run store    # images de la fiche Google Play (captures 1080 × 1920, présentation 1024 × 500) dans store-assets/
npx cap sync android && cd android && gradlew assembleRelease   # APK local (JDK 21 + SDK Android)
```

Chaque push sur `main` publie le jeu sur GitHub Pages (`.github/workflows/deploy.yml`). Chaque push sur `main` ou sur une
branche `ccr-*` construit l'APK et le publie dans la release `android-latest` (`.github/workflows/android.yml`).

## Décisions prises

### Variante itch.io (23/12/2026)
- **Sans fausse pub** : `npm run build:itch` remplace les boutons de pub par un lien Google Play ; les versions Android et
  GitHub Pages ne changent pas. Les bonus liés aux pubs (continuer, doubler, boost, gemmes) n'existent donc pas sur itch.io.
- **Stockage bloqué** : dans un cadre intégré, l'accès à `localStorage` peut lever une erreur ; le jeu démarre alors sans
  sauvegarde au lieu de planter (toutes versions).
- Textes, réglages et étapes : [docs/itch-io.md](docs/itch-io.md).

### Version 1.5.0
- **Avis** : demandé après une victoire contre un boss (moment positif), jamais après une défaite ni en mode
  `?autoplay`, jamais contre une récompense (interdit par Google). La demande est comptée même si Google n'affiche
  rien (quota) : le jeu ne peut pas le savoir. La fenêtre met l'appli en pause comme un retour au bureau.
- **Fiches étrangères** : le jeu reste en anglais et en français ; les fiches espagnole, portugaise, allemande et
  italienne le précisent. Leurs captures sont les captures anglaises avec une accroche traduite.
- **Vidéo** : enregistrée par Playwright dans une seule partie (sauts de niveau par victoire contre le boss, vagues
  écourtées), sans son ; WebM accepté par YouTube et TikTok.
- **API de test** : `window.__game` expose aussi `selectCannon` et `refreshMaxHp` (utilisés par la vidéo).

### Version 1.4.2
- **Chevauchement** : les ennemis gardent une marge (`boss.enemyClearance`) autour de la forme, bouclier, anneaux et
  canons du super boss compris. Ceux qui apparaîtraient dessus sortent de son bord inférieur, ceux qui la frôlent la
  contournent, ceux qui s'arrêtent pour tirer s'arrêtent sous elle.
- **Menu** : contenu calé en bas, espace du haut variable ; sous 600 px de haut (écran partagé), le menu redevient
  déroulant plutôt que coupé.
- **Orientation** : le portrait reste imposé. Sur tablette et pliable, Android 16 l'ignore ; le jeu s'affiche alors
  en colonne centrée, comme sur ordinateur. L'avertissement « grands écrans » de la Play Console est donc accepté.
- **Permission `WAKE_LOCK`** : gardée (utilisée par les bibliothèques Google) ; seule `FOREGROUND_SERVICE` est retirée.

### Version 6
- **Nom** : « Prisma Blast », court, compréhensible en français et en anglais, lié au canon légendaire Prisme et aux
  formes néon ; aucun jeu de ce nom trouvé. « Shard Storm » (déjà pris) et « Néoclaste » (peu parlant) ont été écartés.
  Le nom du package Google Play devient `io.github.vernieradrien.prismablast` (choix du propriétaire, avant la
  première publication : il ne pourra plus changer ensuite). Le paquet interne du code Java, la clé de sauvegarde, le
  dépôt et le fichier APK gardent l'ancien nom. Sur un téléphone, la nouvelle appli s'installe à côté de l'ancienne :
  la progression se transférait alors par export/import (retirés depuis : tout passe par Google Play Jeux).
- **Icône** : décrite une seule fois dans `scripts/icon-design.mjs`, qui écrit `public/icon.svg` et l'icône adaptative
  Android ; `npm run icons` régénère tout (PNG compris).
- **Musique** : chaque monde a son thème de vagues et son thème de boss (le mode infini les reprend dans l'ordre). Les
  mélodies sont composées par le code à partir des accords (notes de l'accord sur les temps forts, petits intervalles,
  motif rythmique répété) avec une graine fixe : elles sont toujours les mêmes. Registre baissé d'environ une octave,
  basse plus forte, sous-basse, aigus filtrés, charleston adouci. Le thème du menu ne change pas.
- **Ralentissements** : mesuré en fin de partie chargée, le calcul du jeu reste d'environ 1 ms par image sur PC ; le
  coût vient du dessin et, côté code, de la création des sons. D'où la qualité adaptative (résolution 2 → 1,5 → 1 et
  particules divisées par deux quand les images ralentissent plus d'une seconde et demie, retour à la normale après
  8 s fluides) et la limite de 12 effets sonores simultanés. **Craquements** : contexte audio en mode « lecture »
  (tampons plus grands) et musique préparée 0,5 s à l'avance au lieu de 0,15 s.
- **Version** : l'APK prend le numéro de `package.json` (affiché dans les paramètres) ; seul le `versionCode` vient du
  numéro de construction.
- **Pubs contre des gemmes** : compteur dans les objectifs du jour (remis à zéro à minuit avec eux).
- **Test de fluidité local** : seuil abaissé à 40 images/s ; sur ce PC (rendu logiciel), la même version mesure de 41 à
  58 images/s selon les jours (vérifié en mesurant l'ancienne version dans les mêmes conditions).

### Version 5
- **Bonus passifs** : actifs seulement tant que le canon est choisi (le choix du canon devient un vrai compromis). En
  changeant de canon en cours de partie, la jauge de PV garde la même proportion.
- **Canons « en jouant »** : Jumeaux (niveau 51), Ricochet (101), Gatling (151), Foudre (201) ne s'achètent pas ;
  Prisme demande d'avoir terminé le niveau 250. Rayon passe au niveau 40, Plasma à 15 super boss ou 200 gemmes.
- **Foudre** : chaque arc frappe le premier obstacle droit devant (ennemi, rocher, bloc ou boss, en respectant le
  blindage), puis rebondit sur 2 ennemis proches (×0,7).
- **Armes cachées** : invisibles tant qu'elles ne sont pas obtenues, offertes au niveau 1 (et équipées s'il reste une
  place), puis améliorées avec des diamants. Un joueur qui a déjà fini un monde les reçoit au lancement de la mise à jour.
- **« Monde sans dégât »** : les 50 niveaux du monde dans la même partie sans un seul coup encaissé (le bouclier et
  l'invulnérabilité ne comptent pas comme un coup). Une partie qui commence au début du monde compte.
- **Publicités** : l'interstitiel est supprimé du code ; le consentement UMP est demandé avant d'initialiser le SDK ; si
  Google ne répond pas (hors ligne), aucune pub n'est demandée et une nouvelle tentative a lieu au prochain bonus ;
  contenu maximal « PG ».
- **Paramètres** : « Sauvegarde Google » et « Consentement publicités » n'apparaissent que lorsqu'ils servent.
- **Barre du monde** : la barre ne se remplissait pas (élément en ligne sans largeur) ; corrigé pour toutes les barres.
- **Fin de partie** : la simulation longue montrait que la campagne était impossible à finir (le joueur automatique
  restait au niveau 98 après 32 h) : la cadence plafonne à 20 tirs/s alors que les PV des boss montaient de 16 % par
  niveau, et les diamants ne suivaient plus le prix de l'atelier. Corrections, réglées avec `npm run sim` :
  - au-delà de 20 tirs/s, la cadence en trop se change en dégâts ;
  - après le niveau 51, PV ×1,15 et dégâts ×1,088 par niveau (au lieu de ×1,162 et ×1,09) ;
  - montée de fin de monde propre à chaque monde (6, 10, 9, 9, 3) ;
  - diamants ×1,02 par niveau après le monde 1 (gains hors ligne compris).

  Résultat (jeu continu, sans pub) : monde 1 vers 3 h, monde 2 vers 5 h, monde 3 vers 11-13 h, monde 4 vers 14-16 h,
  les 5 mondes et le Prisme vers 30-35 h selon l'adresse ; en regardant « doubler les diamants » après chaque partie :
  campagne en 15 h. Les succès « monde sans dégât » restent des défis que le joueur automatique ne réussit pas.
  `SIM_OVERRIDES='{"diamonds.lateGrowth":1.03}'` et `SIM_LOG=fichier` permettent d'essayer un réglage et de suivre une
  longue simulation au fil de l'eau.
- **Contrôle** : le canon reproduit exactement le déplacement du doigt (avant : ×1,35, d'où un décalage) et va plus vite
  (6 unités/s au lieu de 3) pour ne plus traîner derrière un geste rapide.

### Version 4
- **Déplacement** : le canon peut monter jusqu'en haut de l'écran (y ≥ 0,1) pour suivre vraiment le doigt. Le contact avec le
  boss ou son bouclier de vagues retire 35 % des PV max, repousse le canon et le rend invulnérable 1,2 s (sinon un doigt
  posé sur le boss viderait la barre en une fraction de seconde).
- **Cône de visée** : la visée auto ne choisit que des cibles dans le cône (20° + 20° par niveau d'« Angle de visée »,
  160° au plus) ; l'« Angle de visée » coûte des gemmes et n'apparaît qu'une fois la visée auto débloquée.
- **Canons** : Rafale (niveau 15 ou 60 gemmes), Pompe (20 boss ou 80), Rayon (niveau 50 ou 150), Missiles (120 gemmes
  seulement), Plasma (niveau 101 ou 250). Chacun a ses multiplicateurs pour rester comparable au Classique ; le Multi-tir
  s'applique à tous (plombs en plus pour la Pompe).
- **Super boss** : PV × 0,55 (le cœur seul), anneau de 12 blocs dont 6 trous qui tourne, 2 canons ; détruire un canon retire
  20 % des PV du cœur (sans cela le joueur restait bloqué derrière l'anneau). **Titan** : PV × 0,8, deux anneaux, 4 canons.
  Pendant les vagues, ils sont protégés par le même bouclier que les autres boss.
- **Mondes** : la campagne passe de 100 à **250 niveaux** pour que les 5 mondes visibles sur la carte en fassent partie ;
  au-delà, mode infini (les mondes recommencent, plus durs). Nébuleuse : cadence +40 % dans un nuage ; Astéroïdes :
  rochers (2,5 × PV d'un Éclat, rapportent des pièces) ; Supernova : éruption annoncée 1,2 s avant ; Trou noir : attraction
  et tirs déviés ; Tempête ionique : frappes annoncées 1 s avant, recharges × 1,25.
- **Montée dans un monde** : × (1 + 6 × p^1,3), p = position dans le monde (0 au début, 1 au niveau 50) sur les PV des boss
  (puissance 0,6 pour les super boss), et en racine carrée sur les PV et dégâts des ennemis et les tirs du boss.
- **Équilibrage** (`npm run sim`, joueurs automatiques) : parties 1 à 3 jusqu'aux niveaux 5 à 8 selon l'adresse, puis
  un ou deux niveaux de plus à chaque partie ; le premier super boss (niveau 10) résiste quelques parties ; pour le joueur
  « moyen » : niveau 10 vers 35 min, 20 vers 1 h 10, 50 vers 2 h 45, 75 vers 4 h 30, 89 après 12 h 40 (le joueur
  automatique enchaîne sans pause et dépense parfaitement). Cadence initiale 2,5 tirs/s ; atelier moins cher (3 diamants) et
  plus fort (+14 % par niveau) pour sentir chaque amélioration dès les premières parties ; les renforts lancés par le boss
  n'arrivent qu'au niveau 7 (au niveau 4, ils créaient un mur dès la deuxième partie).
- **Performance** : le fond de chaque monde (dégradé et grandes lueurs) est dessiné une seule fois dans une image à
  demi-résolution ; le repeindre à chaque image faisait tomber le jeu à 21 images/s sans carte graphique (60 maintenant).
- **Objectifs du jour** : 3 tirés au hasard (mais identiques pour tout le monde le même jour) parmi 8 ; récompense à
  récupérer ; bonus de 5 gemmes quand les 3 sont récupérés. Les anciennes récompenses de succès déjà données restent acquises.
- **Sauvegarde Google** : Google Play Jeux v2, « Jeux sauvegardés » (un seul emplacement). C'est le **seul** moyen de
  transférer sa progression : l'export/import par code et le bouton « Effacer la sauvegarde » ont été retirés (plus simple
  pour le joueur, aucun risque d'effacement par erreur). Plus d'option à activer : au démarrage, si le joueur est connecté
  à Play Jeux (connexion automatique de Google, sinon bouton « Se connecter » dans les paramètres), le jeu garde la sauvegarde la plus avancée (meilleur niveau, puis atelier et succès) ; envoi
  automatique à la fin d'un niveau (au plus toutes les 2 min), à la défaite et au passage en arrière-plan. Tant que
  l'identifiant du projet Play Jeux n'est pas renseigné, la section est cachée. `?reset` dans l'adresse efface encore la
  sauvegarde sur le web (tests uniquement).
- **Sauvegarde v4** : migration v3 → v4 (succès déjà payés marqués comme récupérés, canon Classique, nouveaux objectifs) ;
  sauvegarde envoyée à Play Jeux encodée en `CDF4.…` (les `CDF3.…` restent lus).
- **Musique** : thème de jeu « Épopée » (ré mineur, 124 bpm, cuivres et toms, sans nappes) ; thème de boss (146 bpm)
  lancé dès que le bouclier tombe avec un fondu rapide ; le son est coupé pendant une pub et reprend à sa fermeture.

### Jalons 3 et 4 (version 3)
- **Contrôle** : glisser relatif (×1,4) n'importe où sur l'écran ; flèches du clavier sur ordinateur. Tir automatique droit.
- **Bouclier de vagues** : pendant les vagues, la forme est invulnérable (les tirs étincellent sur sa bulle) ; la dernière
  vague doit être détruite ou sortie de l'écran (sécurité : durée maximale) pour que le bouclier tombe.
- **Fureur** : plus la phase boss dure, plus la forme tire vite et fort (×2 après 30 s, ×3 après 60 s…). Ce n'était pas dans le cahier
  des charges : sans cela, un joueur qui esquive bien mais ne fait pas assez de dégâts pourrait rester bloqué indéfiniment.
- **Grand boss** : PV ×1,4, plus grand, un tir de plus et des renforts plus fréquents ; gemmes au premier passage
  (3 + 1 par palier).
- **Zones faibles** : sur les sommets de la forme (1 à 5 selon le palier), ×3 dégâts, nombre affiché en jaune.
- **Blindage** : retire à chaque coup une valeur qui suit la puissance attendue du joueur, jamais plus de 80 % du coup ;
  le laser et l'onde de choc l'ignorent.
- **Anneaux** (palier 9) : 3 anneaux de 10 % des PV chacun, à briser avant de toucher le cœur.
- **Multi-tir** : tir double (2 × 75 % des dégâts) puis triple (3 × 60 %), pour que la couverture compte plus que la puissance brute.
- **Armes** : puissance = dégâts du canon × facteur de l'arme × (1 + 20 % par niveau) ; les orbes gagnent une sphère aux
  niveaux 10 et 20 ; une arme débloquée s'équipe automatiquement s'il reste un emplacement.
- **Capacités** : niveau 1 au déblocage, jusqu'au niveau 5 (Multi-tir : niveau 2 = tir triple) ; prix d'amélioration
  = prix de base × niveau, en gemmes.
- **Mondes** : reprendre au début d'un monde donne les pièces qu'on aurait gagnées jusque-là (estimation × gain de pièces
  de l'atelier) pour racheter les améliorations de partie.
- **Équilibrage** (`npm run sim`, trois joueurs automatiques plus ou moins adroits, 20 s de menus entre parties) :
  première partie jusqu'au niveau 8 à 10 ; niveau 50 vers 1 h 15 de jeu continu (le joueur automatique enchaîne les
  parties sans pause et dépense parfaitement : un humain mettra plus longtemps) ; niveau 75 vers 4 h ; niveau 100 vers
  40 h sans publicité, ou vers 16 h en regardant « doubler les diamants » après chaque partie (`SIM_ADS=1 npm run sim`).
  Les PV des boss suivent un multiplicateur par palier qui monte vite au début puis plus doucement, pour que la
  progression ne cale pas en fin de campagne.
- **Objectif du jour** : se remet à zéro à minuit (heure du téléphone) ; récompense automatique.
- **Succès** : accordés automatiquement avec une notification.
- **Hors ligne** : diamants = (2 + 0,35 × meilleur niveau) × 50 % par heure, au moins 5 min d'absence, plafond 2 h
  (+1 h par niveau de « Coffre hors ligne », jusqu'à 8 h) ; aussi au retour d'arrière-plan.
- **Boost** : ×2 dégâts et pièces pendant 5 minutes **de jeu** (le temps ne s'écoule qu'en partie) ; recharge de 10 minutes.
- **Publicités** : sur le web, une fausse pub de 1,2 s (« Publicité (démo) ») accorde la récompense ; interstitiel au plus
  toutes les 4 min, après 3 min de session, seulement en revenant au menu après une défaite.
- **Langue** : français si le téléphone est en français, anglais sinon ; modifiable dans les paramètres. Le titre reste
  « Prisma Blast » dans les deux langues.
- **Musique** : trois thèmes (la mineur / mi mineur harmonique) joués par un petit séquenceur Web Audio ; le son ne démarre
  qu'au premier toucher (règle des navigateurs).
- **Performance** : rendu Canvas 2D sans flou (halos par double trait), 300 particules maximum ; moins de 1 ms de calcul par
  image mesuré ; option « économie d'énergie » à 30 images/s (la simulation reste à 60 mises à jour/s).
- **Sauvegarde v3** : migrations v1 → v2 → v3 (Tir double → Multi-tir niveau 1, ancien atelier conservé) ; export/import par
  code texte `CDF3.…` ; toutes les 10 s, à chaque niveau et au passage en arrière-plan.
- **Android** : Capacitor 8, JDK 21 (celui d'Android Studio), SDK 36 ; APK signé avec une **clé de test commitée**
  (`android/app/casseur-test.keystore`, mot de passe `casseur-test`) : elle ne doit jamais servir pour Google Play.
- **Icônes** : tracées en code (`public/icon.svg`, vecteur Android `ic_launcher_foreground.xml`) ; les PNG sont générés par script.

### Jalon 2
- **Terrain fixe** de 1 × 1,6 unités (portrait) mis à l'échelle de l'écran : la simulation est identique sur tous les téléphones.
- **Fin de niveau** : les ennemis restants explosent et rapportent leurs pièces ; le canon récupère une partie de ses PV.
- **Ancienne sauvegarde v1** : convertie automatiquement ; la partie repart au niveau 1, le meilleur niveau est gardé.
- Le hasard de la simulation utilise une graine : les tests sont reproductibles.

### Jalon 1
- **Grands nombres** : `number` JavaScript (précis jusqu'à ~1e308), mais tout passe par `src/game/bignum.ts`.
- **Formatage** : une décimale tronquée (999 999 → « 999,9 K »), suffixes K, M, B, T, Qa, Qi, Sx, Sp, Oc, No, Dc, puis
  notation scientifique.
- **Interface en HTML/CSS** par-dessus le canvas (boutons d'au moins 56 px) ; le canvas ne dessine que le jeu.
- **Simulation à pas fixe** (60 mises à jour/s) séparée du rendu, avec interpolation pour les écrans 90/120 Hz.
