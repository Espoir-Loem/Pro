# Avenant : refonte d'Ajouter, Job, Event et Profil

**Date.** 15 décembre 2026.
**Porteur.** Espoir LOEMBA, titulaire nommé.
**Portée.** Client mobile, `apps/mobile`, iOS et Android.
**Statut.** livré sur `feature/commentaires-tiktok`, non testé sur appareil.

## 1. Demande

Le porteur demande quatre refontes :

- un parcours Ajouter façon LinkedIn ;
- de vraies cartes d'offre d'emploi ;
- des événements immersifs ;
- un profil portfolio, à mi-chemin entre LinkedIn et TikTok.

Les photos réelles n'existent pas encore. Le porteur demande des images provisoires.

## 2. Ajouter

- Le bouton Ajouter ouvre une page de création en plein écran, comme une application caméra. La feuille d'ajout et la liste des types sont retirées.
- Une barre de modes en bas de la page propose Vidéo, Photo, Texte, Sondage, Document, Événement et, pour une organisation, Offre. Un mode que le rôle interdit reste visible mais grisé.
- Droits : l'offre est réservée aux organisations ; l'événement, le sondage, le document et la photo sont ouverts à tous.
- Vidéo et Photo montrent directement le viseur de la caméra (`expo-camera`). Le déclencheur filme jusqu'à 60 secondes ou prend une photo ; plusieurs photos se suivent avant « Suivant ». Le bouton Galerie garde le choix d'un visuel ou d'une photo d'exemple.
- Les autres modes affichent leurs étapes dans la page, avec la barre de progression et le récapitulatif existants. Le bouton Continuer reste inactif tant que l'étape est invalide.
- Une vidéo filmée est lue dans le fil depuis son fichier local, le temps de la session.
- La caméra demande une nouvelle build native (dev client ou prebuild). Expo Go et le web servent à vérifier l'interface, pas la capture réelle.

## 3. Icônes sur Android

`expo-symbols` n'affiche une icône sur Android que si elle est nommée en Material Symbols. Les icônes SF de l'application restaient donc vides sur Android, y compris les chevrons et la flèche d'envoi. `AppIcon` associe désormais chaque symbole SF utilisé à son équivalent Material. Les états plein et vide d'une même icône sont identiques sur Android ; seule la couleur les distingue.

## 4. Job

Le titre « Job » et le compte d'offres laissent la place, à la demande du porteur, à la rangée des filtres choisis. Chaque filtre choisi garde un simple contour et porte à droite une croix sur pastille sombre qui le retire de la liste. Les filtres choisis s'ajoutent à gauche et « + Ajouter » les suit, jusqu'à se fixer au bord droit ; il reste ainsi toujours visible pendant que les filtres choisis défilent. Il ouvre un panneau qui liste les filtres par famille (temps de travail, lieu de travail, contrat), au même design : « + » à gauche pour un filtre à ajouter, croix à droite pour un filtre choisi ; la sélection n'est appliquée qu'avec « Valider », et fermer le panneau l'abandonne. Plusieurs valeurs d'une même famille s'additionnent ; des familles différentes se combinent. Une liste vide l'explique (« Aucune offre ne correspond à ces filtres. »).

La carte suit les références fournies par le porteur : un panneau teinté qui porte le titre, et une bande blanche en pied. À la demande du porteur, le panneau teinté reçoit un fond décoratif : quatre taches de dégradé radial dans des nuances de sa propre teinte (plus claire, plus saturée, plus sombre), placées au hasard mais de façon stable pour chaque offre (tirage reproductible à partir de son identifiant), puis un grain fin (texture `assets/images/noise.png`, répétée, opacité 0,4). Le tout est dessiné en SVG et découpé à la forme squircle du panneau.

1. En tête, la fourchette de salaire mensuel en FCFA (« 350k-450k FCFA/mois »), à la demande du porteur. Le minimum et le maximum sont obligatoires. À côté, un signet enregistre l'offre, localement. Le montant repose sur un fond légèrement plus foncé que la teinte de la carte (voile encre à 7 %) ; le signet est en contour seul, comme les étiquettes, et le signet se remplit en noir une fois l'offre enregistrée.
2. L'intitulé du poste, en très grand (40 px, approche resserrée), sous le montant. La carte et son panneau coloré prennent la hauteur de leur contenu, sans hauteur minimale.
3. Deux lignes de description.
4. Le temps de travail (temps plein, temps partiel), le lieu de travail (sur place, hybride, à distance) et le contrat (CDI, CDD, stage, mission), en étiquettes à simple contour, sans fond. Les trois se choisissent à l'étape du lieu du parcours Ajouter.
5. En pied, l'entreprise, la ville et la date de publication, avec le bouton « Postuler ».
6. Sous la carte, sans espace, un bandeau de hachures obliques puis, centrée sur 90 % de sa largeur, une carte d'échéance en petit texte (« Date d'échéance », puis la date à droite), toujours sous la forme « Jusqu'au 18 déc. 2026 ». Elle passe en orange à trois jours ou moins, et devient « Candidatures closes » une fois passée.

Le salaire se saisit à l'étape « Le poste » du parcours Ajouter, en deux champs numériques. Le minimum ne peut dépasser le maximum.

Le bandeau de hachures est un motif décoratif demandé par le porteur le 15 décembre 2026 : il constitue un écart consigné à la règle sans décor, au même titre que le motif de billet des cartes Event.

La couleur primaire de l'application devient, à la demande du porteur, le noir encre du bouton « Postuler » (`#171A1F`) : les jetons `accent` et `accent-ink` passent du vert `#0E5A4A` à ce noir, dans `theme.ts` et `global.css`. Le vert pâle `accent-soft` reste l'une des teintes des cartes d'offre.

Tous les rectangles arrondis ont des coins continus, style iOS, sur iOS, Android et le web, à la demande du porteur. React Native n'offrant pas cette courbe sur Android, la vue `SquircleView` la dessine en SVG derrière son contenu (contour calculé dans `squirclePath.ts`, lissage 0,6 comme Figma) ; avant la première mesure, elle affiche un arrondi simple. Cela couvre les cartes, panneaux, champs, boutons, bulles de messages et les coins hauts du sheet. Restent hors de cette approche : les pastilles entièrement arrondies, identiques en squircle ; les photos découpées par leur cadre (carte Event, grille du portfolio), qui gardent le style `squircle` (coins continus sur iOS et le web, circulaires sur Android) ; et l'encart d'aide de `ProfileScreen.tsx`, fichier en cours de modification par le porteur. Le rendu Android n'a pas été vu sur appareil.

Revue sur le web avec Playwright : signet sorti du bouton de la carte (bouton imbriqué), pastilles arrondies sur iOS, pied de la carte Event lisible, icônes système visibles sur le web, « au nom d'Espoir » élidé.

La teinte du panneau dépend de l'offre et reste stable. L'échéance devient obligatoire : `checkJobOffer` refuse une offre sans échéance valide, et l'étape « Lieu, contrat, échéance » du parcours Ajouter propose 1 semaine, 2 semaines ou 1 mois. Le détail de l'offre et le récapitulatif l'affichent aussi.

## 5. Event

- La photo occupe le haut de la carte. Un dégradé la rend lisible.
- Le bloc date affiche le jour en grand et le mois en capitales.
- Le titre, le jour de la semaine, l'heure et l'organisateur sont posés sur la photo.
- Le pied de carte reprend le talon d'un billet : un pointillé et deux encoches. Il porte le lieu, le nombre de participants et le bouton « Je participe ». L'inscription reste locale.

**Écart aux principes de design.** Le porteur demande des motifs, alors que les principes écartent l'interface décorative. Le talon de billet est retenu comme seul motif, parce qu'il a une fonction : il sépare l'annonce de l'action et signale un événement à rejoindre. Aucun autre motif n'est ajouté.

## 6. Profil

On y trouve, dans l'ordre :

1. la couverture photo, à la forme arrondie choisie par le porteur ;
2. l'avatar cerclé, le nom, le rôle, une phrase d'accroche, le métier et la ville ;
3. les chiffres sur une ligne, sans cadre ;
4. la présentation ;
5. une grille de réalisations en photos ;
6. le parcours ;
7. la gestion des comptes et des rôles, en fin de page.

Les comptes non décrits n'affichent ni réalisations ni parcours.

## 7. Images provisoires

Ce sont dix photos de la licence Unsplash, obtenues une seule fois par picsum.photos puis intégrées dans `assets/images/placeholders`. Aucun service externe n'est appelé à l'exécution. Elles seront remplacées dans les données, sans toucher aux composants.

| Fichier | Auteur | Source |
|---|---|---|
| `laptop-cafe.jpg` | Alejandro Escamilla | unsplash.com/photos/yC-Yzbqy7PY |
| `laptop-work.jpg` | Alejandro Escamilla | unsplash.com/photos/LNRyGwIJr5c |
| `workspace-wood.jpg` | Alejandro Escamilla | unsplash.com/photos/N7XodRrbzS0 |
| `design-desk.jpg` | Aleks Dorohovich | unsplash.com/photos/nJdwUHmaY8A |
| `dark-desk.jpg` | Vadim Sherbakov | unsplash.com/photos/Hi9GSwWkCJk |
| `notebook.jpg` | Galymzhan Abdugalimov | unsplash.com/photos/ICW6QYOcdlg |
| `camera.jpg` | Nicola Perantoni | unsplash.com/photos/irUQaBK3ydI |
| `city-street.jpg` | Steven Lewis | unsplash.com/photos/r4He4Btlsro |
| `typewriter.jpg` | Sergey Zolkin | unsplash.com/photos/E0Spm6XXn2Y |
| `coffee.jpg` | Carli Jean | unsplash.com/photos/UWRqlJcDCXA |

## 8. Reste à faire

- Test sur iPhone et sur Android physique : retour Android dans le parcours, icônes, cartes.
- Photos réelles des événements et des portfolios.
- Test de la caméra sur appareil, après une build native.
- Sélecteur de fichiers pour les documents et la galerie : les documents et photos d'exemple restent provisoires.
- Les modifications en cours du porteur sur `ProfileScreen.tsx` et `ScreenScroll.tsx` ne sont pas commitées. Elles sont nécessaires au nouveau profil.

## 9. Contrôles

`tsc`, ESLint, Vitest (275 tests), `check_code_style.py`, `check_docs.py` et `check_kpi.py` passent. Le bundle Android se construit sous Metro.
