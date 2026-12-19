# Préchargement borné du feed : lecture instantanée, batterie et données

**Date.** 2026-12-19.
**Sujet.** Le défilement du feed doit enchaîner la lecture sans attente, comme TikTok ou YouTube, sans garder chargées toutes les pages montées ni consommer plus de batterie et de données.

## Question

Combien de pages garder chargées autour de la page active pour démarrer la suivante sans attente mesurable, tout en réduisant le nombre de lecteurs natifs actifs ?

## Sources

- Code du projet lu le 2026-12-19 (source primaire) : `apps/mobile/src/screens/FeedScreen.tsx` (`windowSize: 7`, `initialNumToRender: 4`), `apps/mobile/src/shared/components/FeedMedia.tsx` (un `useVideoPlayer` et un `useAudioPlayer` par carte montée), `apps/mobile/src/shared/hooks/useFeedSound.ts` (`setAudioModeAsync` et `precomputeNormalizedGain` par carte), `apps/mobile/src/shared/hooks/useFeedPlayback.ts`.
- Source `expo-video` dans `node_modules`, consultée le 2026-12-19 (source primaire) : `VideoSourceObject.useCaching`, `BufferOptions` (`preferredForwardBufferDuration`, `maxBufferBytes`, `waitsToMinimizeStalling`), et les fonctions de cache `setVideoCacheSizeAsync` et `clearVideoCacheAsync`.
- Source `expo-audio` dans `node_modules`, consultée le 2026-12-19 (source primaire) : `AudioPlayerOptions.preferredForwardBufferDuration`, et `preload` / `clearPreloadedSource` pour le préchargement.
- Fiches du dépôt lues le 2026-12-19 (source primaire) : `docs/Technique/video.md` (préchargement arrêté à dix vidéos, mode faible consommation) et `docs/Technique/performance.md` (budget du fil de 12 Mo pour 10 vidéos, première image vidéo sous 300 ms).

## Options examinées

| Option | Motif pour | Motif contre | Source |
|---|---|---|---|
| Garder une fenêtre de une page de chaque côté de la page active | La page suivante est déjà chargée quand le doigt arrive, comme le fait TikTok ; trois lecteurs au plus au lieu de sept | Une page de plus peut manquer si le défilement dépasse deux pages avant le chargement | `FeedScreen.tsx`, 2026-12-19 |
| Élargir la fenêtre à deux ou trois pages | Défilement très rapide mieux couvert | Multiplie les lecteurs natifs, la mémoire et la batterie, contraire à l'objectif | `expo-video`, 2026-12-19 |
| Monter les lecteurs pour toutes les cartes montées, comme avant | Aucun changement de structure | Un `AudioPlayer` et une analyse de gain par carte, même invisible ; sept lecteurs pour une seule page lue | `FeedMedia.tsx`, `useFeedSound.ts`, 2026-12-19 |
| Ne monter les lecteurs que pour les pages de la fenêtre chaude | Supprime le travail des cartes lointaines, garde le préchargement des voisines | Au défilement très rapide, une page peut afficher son affiche de couleur un instant | `FeedMedia.tsx`, 2026-12-19 |
| Activer le cache natif pour toute source | Cache uniforme | Un asset embarqué ou un fichier local n'a pas de réseau à économiser ; le cache ne sert qu'aux URI distantes | `expo-video`, 2026-12-19 |
| Borner les buffers à 4 secondes et 8 Mo | Plafonne la lecture en avance et la mémoire, aligné sur le budget du fil | Un clip long peut attendre davantage en cas de réseau lent | `performance.md`, `expo-video`, 2026-12-19 |
| Garder les buffers par défaut | Simple | Lecture en avance non bornée sur les sources distantes, contraire au budget de données | `expo-video`, 2026-12-19 |

## Conclusion

Retenu :

1. Une fenêtre d'une page de chaque côté de la page active (`feedWarmRadius` vaut 1). Seules ces pages montent un lecteur vidéo et un lecteur de son.
2. La page active et ses voisines sont préchargées par le montage de leurs lecteurs ; les autres affichent l'affiche de couleur et ne créent aucun lecteur natif.
3. Les sources distantes passent par le cache natif (`useCaching: true`), les assets embarqués et fichiers locaux restent inchangés.
4. Les buffers sont bornés à 4 secondes en avance et 8 Mo, avec priorité au temps sur la taille.
5. Le mode audio de lecture est posé une seule fois pour toute l'app au lieu d'un appel par carte.
6. Les fondus en cours sont arrêtés au démontage pour qu'aucun intervalle n'écrive sur un lecteur libéré.

Écarté : élargir la fenêtre, garder tous les lecteurs montés, activer le cache pour les medias locaux et laisser les buffers par défaut.

Constat à ne pas masquer : les vidéos et sons de démonstration sont embarqués dans l'app, donc la consommation de données réseau est déjà nulle pour eux. Le gain de données ne s'applique qu'aux futurs médias servis par URI distante, via le cache et les buffers bornés. Le gain immédiat est la batterie et la mémoire, par la réduction des lecteurs natifs et de l'analyse de gain aux seules pages chaudes.

## Conséquence

Fichiers touchés, un par commit :

- `apps/mobile/src/shared/types/utils/feedPlayback.ts` : types `FeedMediaSource` et `FeedWarmWindow`.
- `apps/mobile/src/shared/utils/feedPlayback.ts` : fenêtre chaude, bornes de buffer et choix de source.
- `apps/mobile/tests/feedPlayback.test.ts` : couverture de la fenêtre, du cache distant et des buffers.
- `apps/mobile/src/shared/utils/audioSession.ts` : mode audio partagé.
- `apps/mobile/src/shared/hooks/useFeedSound.ts` : buffers audio bornés, fondus arrêtés au démontage.
- `apps/mobile/src/shared/hooks/useFeedPlayback.ts` : application des bornes de buffer vidéo.
- `apps/mobile/src/shared/types/components/FeedMedia.ts` et `VideoFeedCard.ts` : propagation du drapeau `warm`.
- `apps/mobile/src/shared/components/FeedMedia.tsx` : lecteurs montés uniquement pour les pages chaudes.
- `apps/mobile/src/shared/components/VideoFeedCard.tsx` : passage du drapeau.
- `apps/mobile/src/screens/FeedScreen.tsx` : calcul de la fenêtre autour de la page active.

Portes ouvertes :

- Mesurer sur l'iPhone la première image vidéo au défilement, cache froid et cache chaud, avant de changer `feedWarmRadius`.
- Le cache vidéo natif garde sa taille par défaut de 1 Go ; une taille plus petite reste à trancher si l'espace disque devient un sujet.
- Aucun cache de lecteurs entre deux passages lointains : une page revisitée après la fenêtre recrée son lecteur. Le cache natif évite le téléchargement, pas la reconstruction du décodeur.

## Lien

- Décision ou question : aucune décision de `../docs/Product/decisions.md` n'est modifiée.
- Fiche technique concernée : `../docs/Technique/video.md` et `../docs/Technique/performance.md`.
