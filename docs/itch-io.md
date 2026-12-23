# Prisma Blast sur itch.io

But : faire essayer le jeu dans le navigateur, recueillir des avis et envoyer des joueurs vers Google Play. Jeu gratuit, dons
facultatifs. Aucune pub : itch.io n'en rémunère pas et AdMob ne marche que dans l'application.

## Fichiers

- **Jeu** : `store-assets/itch/prisma-blast-itch.zip` (`npm run build:itch`, à refaire à chaque version)
- **Couverture** (630 × 500) : `store-assets/itch/couverture.png` (`npm run store:itch`)
- **Captures** : `store-assets/en/1-titan.png`, `2-vagues.png`, `3-super-boss.png`, `6-canons.png`

La variante itch.io remplace les boutons de fausse pub par un lien Google Play (`src/edition.ts`), sans service worker.
Elle est testée par `e2e/itch.spec.ts`.

## Réglages de la page

| Champ | Valeur |
|---|---|
| Title | Prisma Blast |
| Project URL | `prisma-blast` |
| Short description | One-finger neon arcade shooter: slide, shoot, shatter giant shapes. |
| Classification | Games |
| Kind of project | HTML |
| Release status | Released |
| Pricing | $0 or donate |
| Uploads | le ZIP, case « This file will be played in the browser » |
| Embed options | Embed in page, 450 × 800 |
| Frame options | Mobile friendly (portrait) · Fullscreen button · pas de barres de défilement |
| Genre | Shooter |
| Tags | arcade, neon, shoot-em-up, boss-battle, mobile, singleplayer |
| App store links | Google Play : https://play.google.com/store/apps/details?id=io.github.vernieradrien.prismablast |
| Community | Comments |
| Visibility | Draft jusqu'à l'accord du propriétaire |

**IA générative** : itch.io demande de le déclarer. Le code et les textes du jeu sont écrits avec Claude : répondre **Yes**,
cocher **Code** et **Text & Dialog**. Aucune image ni aucun son n'est généré par un modèle : le code les dessine et les
synthétise. Choix à confirmer par le propriétaire avant publication.

## Description (à coller)

> **Slide. Shoot. Shatter.**
>
> Your cannon follows your finger (or mouse) and fires on its own. At the top of the screen, a giant neon shape sends waves
> of enemies. Then its shield drops, and it becomes the boss.
>
> - 250 levels across 5 worlds
> - Block-built super bosses every 10 levels, titans every 50
> - 11 cannons, secret weapons, abilities and permanent upgrades
> - No ads in this version, no account
>
> **Controls**
> Click and drag, use the arrow keys, or slide your finger on mobile. Shooting is automatic.
>
> **Also on Android**
> Free on Google Play, with offline play and cloud saves. The browser version keeps its own progress in this browser.
>
> **How it's made**
> Every shape is drawn in code and all the music is synthesized in code: no image or audio files. The code and texts were
> written with the help of an AI assistant (Claude).
>
> I'd love your feedback on the difficulty and the first 5 minutes!
>
> *Jeu disponible en français : Settings › Language.*

## État

- 23/12/2026 : compte `avappsgames` créé par le propriétaire ; page https://avappsgames.itch.io/prisma-blast **publique**
  (accord du propriétaire le même jour) avec le jeu, la couverture, 4 captures et les textes.
- Vérifié sans connexion, en format téléphone simulé et sur PC : lancement, partie, lien Google Play, plein écran (PC),
  aucune erreur. Souris, flèches et sauvegarde vérifiées dans Chrome. Pas encore essayé sur un vrai téléphone.
- Sur ordinateur, le jeu laisse une bande libre de 42 px en bas (`.itch-strip`) sous le bouton plein écran d'itch.io.
- Retirer la page du public : *Edit game › Visibility & access › Draft*.
- Dons : inactifs tant que le propriétaire n'a pas configuré le paiement (compte et informations fiscales).
- Mise à jour du jeu : `npm run build:itch`, puis envoyer le ZIP dans *Uploads* : même nom, il remplace
  l'ancien. Recocher « played in the browser », puis *Save*.
- Mots-clés : choisir dans la liste ; Entrée valide la suggestion affichée (« 2D » devient « love2d »).
