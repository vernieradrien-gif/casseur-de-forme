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
| Tags | arcade, neon, shoot-em-up, boss-battle, mobile, one-button, singleplayer, 2d, short, incremental |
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

## Étapes

1. Le propriétaire crée le compte (e-mail, mot de passe, conditions). Pseudo conseillé : `avappsgames`.
2. Claude crée la page en brouillon, envoie le ZIP et les images, puis teste le jeu dans la page.
3. Le propriétaire valide, Claude passe la page en public.
4. Dons : à activer par le propriétaire (compte de paiement et informations fiscales).
