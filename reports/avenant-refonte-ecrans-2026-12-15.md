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

Le parcours suit TikTok pour la vidéo et la photo, LinkedIn pour le texte. Aucun écran d'étapes, aucune barre de progression, aucun récapitulatif.

- Le bouton Ajouter ouvre une page en plein écran. En bas, la barre de modes propose Vidéo, Photo et Texte. Un mode que le rôle interdit reste visible mais grisé.
- Vidéo et Photo montrent directement le viseur (`react-native-vision-camera` v5 sur mobile, `expo-camera` sur le web). Le déclencheur filme jusqu'à 60 secondes ou prend jusqu'à quatre photos. À droite du viseur, deux boutons : changer de caméra et afficher les filtres.
- Huit filtres se choisissent sous le viseur : Normal, Chaud, Froid, N&B, Vintage, Éclat, Pastel et Contraste. Ils sont rendus par Skia (`@shopify/react-native-skia`) sur mobile et par un filtre CSS sur le web.
- Le bouton Galerie ouvre la vraie galerie du téléphone (`expo-image-picker`) : une vidéo en mode Vidéo, jusqu'à quatre photos en mode Photo.
- Après la prise, l'aperçu montre le média en plein écran avec les filtres. « Suivant » ouvre l'écran de publication : légende à côté d'une vignette, puis « Publier ».
- Une photo publiée garde son filtre, écrit dans le fichier au passage à l'écran de publication. Une vidéo garde son filtre comme une donnée, appliquée par Skia à la lecture dans le fil. Le fichier enregistré reste brut : vision-camera n'enregistre pas les images traitées par Skia.
- Texte ouvre un éditeur plein écran façon LinkedIn : auteur, champ libre « De quoi souhaitez-vous parler ? » et bouton « Publier » en haut. La barre d'outils du bas joint au texte une photo, un sondage, un document, un événement ou, pour une organisation, une offre.
- Chaque outil, sauf la photo, ouvre son propre éditeur plein écran avec tous ses champs sur une page. « Terminé » revient au texte avec l'élément joint ; l'élément se modifie ou se retire depuis sa carte.
- Droits : l'offre est réservée aux organisations ; l'événement, le sondage, le document et la photo sont ouverts à tous.
- vision-camera v5 n'a pas de plugin Expo. Le plugin `expo-camera` reste dans `app.json` pour les textes d'autorisation de la caméra et du micro ; celui d'`expo-image-picker` fournit le texte d'accès à la galerie.
- Skia, vision-camera et la galerie demandent une nouvelle build native (dev client ou prebuild). Expo Go et le web servent à vérifier l'interface, pas la capture réelle.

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

## 8. Fil vidéo, notes vocales et chat

### Vidéos et sons du fil

Six vidéos verticales 720x1280 de la bibliothèque Mixkit (licence Mixkit Stock Video Free License) sont intégrées dans `assets/videos`. Elles n'ont pas de piste son : chaque page joue un son séparé, comme sur TikTok. Le son est en boucle, coupé hors de la page visible, quand les commentaires sont ouverts et quand on quitte l'onglet Accueil.

Les quatre sons viennent de la licence Mixkit Free Music License. Ce sont des MP3 en 256 kbit/s, coupés à trente secondes sans réencodage. Aucune normalisation de volume n'est faite : il n'y a pas d'outil audio installé sur la machine.

| Fichier | Titre | Auteur |
|---|---|---|
| `rnb-arulo.mp3` | RnB | Arulo |
| `eyes-in-the-puddle-arulo.mp3` | Eyes in the Puddle | Arulo |
| `i-do-michael-ramir.mp3` | I Do! | Michael Ramir C. |
| `deep-techno-alejandro-magana.mp3` | Deep Techno | Alejandro Magaña |

### Clavier

Une marge suit la hauteur du clavier en bas des sheets, de la rédaction, des formulaires d'ajout, de la légende et du chat. Elle remplace `KeyboardAvoidingView`, sans effet sur Android en bord à bord. Le champ reste au-dessus du clavier sur iOS et Android.

### Notes vocales

Le champ des commentaires affiche un micro quand il est vide. L'enregistrement se fait en haute qualité (AAC 44,1 kHz, 128 kbit/s). La barre d'enregistrement montre le temps et permet de supprimer ou d'envoyer la note. Une note de moins d'une seconde est ignorée. L'envoi est automatique à deux minutes. Les notes se lisent dans la liste, avec la progression et la durée.

### Chat

La conversation s'ouvre en plein écran, comme dans WhatsApp. L'écran a un en-tête, des intitulés de jour et des bulles avec l'heure. On peut y envoyer du texte, des notes vocales, des photos et vidéos de la galerie (dix au plus), une photo ou vidéo prise à la caméra, et tout document du téléphone. Les photos gardent leur format et les vidéos se lisent dans la bulle. Les documents affichent leur nom et leur taille.

### Permissions

`expo-audio` et `expo-document-picker` demandent une build native. L'option `cameraPermission: false` d'`expo-image-picker` retirait la permission caméra Android, et `microphonePermission: false` retirait le micro. Les deux options sont remplacées par des textes en français.

## 9. Reste à faire

- Test sur iPhone et sur Android physique : retour Android dans le parcours, icônes, cartes.
- Photos réelles des événements et des portfolios.
- Test de la caméra sur appareil, après une build native.
- Test sur appareil du son du fil, des notes vocales, du clavier et des pièces jointes du chat.
- Envoi réel des messages et des notes à un serveur : tout reste local à la session.
- Test des filtres Skia sur appareil, dans le viseur, sur les photos écrites et à la lecture des vidéos.
- Les modifications en cours du porteur sur `ProfileScreen.tsx` et `ScreenScroll.tsx` ne sont pas commitées. Elles sont nécessaires au nouveau profil.

## 10. Contrôles

`tsc`, ESLint, Vitest (316 tests), `check_code_style.py`, `check_docs.py` et `check_kpi.py` passent. Le bundle Android se construit sous Metro. La revue Playwright du web couvre le chat, le menu trombone, l'enregistrement et la lecture des notes vocales, sans erreur console.
