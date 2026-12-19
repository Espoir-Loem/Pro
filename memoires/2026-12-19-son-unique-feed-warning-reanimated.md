# Son unique dans le feed et warning Reanimated au rendu

**Date.** 2026-12-19.
**Sujet.** Deux sons du feed se superposaient et Reanimated avertissait d'une lecture de `value` pendant le rendu. Cause dans le code du projet et dans la librairie Skia, correctifs retenus.

## Question

Pourquoi le son de la carte précédente continuait-il après le passage à la carte suivante, et pourquoi Reanimated signalait-il une lecture de shared value pendant le rendu alors que le projet ne lit aucune shared value au rendu ?

## Sources

- Code du projet lu le 2026-12-19 (source primaire) : `apps/mobile/src/shared/utils/audioFocus.ts`, `apps/mobile/src/shared/hooks/useFeedSound.ts`, `apps/mobile/src/shared/hooks/useFeedPlayback.ts`, `apps/mobile/src/screens/FeedScreen.tsx` (`windowSize: 7`), `apps/mobile/tests/audioFocus.test.ts`.
- Source `expo-audio` dans `node_modules`, consultée le 2026-12-19 (source primaire) : `useAudioPlayer` repose sur `useReleasingSharedObject`, le lecteur change d'identité quand la source change, et `sharedObjectWillRelease` arrête le lecteur natif côté iOS.
- Source Skia dans `node_modules/@shopify/react-native-skia`, consultée le 2026-12-19 (source primaire) : le champ `react-native` du `package.json` pointe sur `src/index.ts`, et `src/external/reanimated/useVideo.ts` contient `useOption`, qui lit `value.value` pendant le rendu quand l'option reçue est une SharedValue.
- Source Reanimated 4 dans `node_modules/react-native-reanimated`, consultée le 2026-12-19 (source primaire) : le warning se déclenche sur toute lecture de `value` pendant le rendu React, hors premier rendu.
- Logs Metro de la session du 2026-12-19 : quatre warnings Reanimated au lancement, bundle de 2861 modules réussi, téléphone connecté sur le port 8001. Erreur `Failed to get NitroModules` observée pendant la même session, hors périmètre de cette note.

## Options examinées

| Option | Motif pour | Motif contre | Source |
|---|---|---|---|
| Mettre en pause dans `releaseAudio` avant de retirer le lecteur du set exclusif | Garantit l'arrêt sur tous les chemins (arrêt, démontage, changement de source), y compris un lecteur en attente de lecture dont `player.playing` vaut encore faux | Aucun écart notable, `pause()` est idempotent | `audioFocus.ts` et son test, 2026-12-19 |
| Compter sur la libération native expo-audio au démontage | Déjà en place dans la librairie | Un lecteur retiré du set ne peut plus être arrêté par `playExclusive` ; le test existant attendait même un lecteur libéré toujours en lecture | `tests/audioFocus.test.ts`, 2026-12-19 |
| Généraliser `audioFocus` à un type structurel `ExclusivePlayer` partagé par les sons et les vidéos à son propre | Même mécanisme que les notes vocales, un seul set pour tout le feed, aucune duplication | Élargit la portée du module aux lecteurs `expo-video` | `useVoicePlayer.ts`, `useFeedPlayback.ts`, 2026-12-19 |
| Dupliquer un set exclusif pour `expo-video` | Isole les deux APIs | Duplication interdite par `AGENT.md` section 7, et une piste d'une carte doit pouvoir taire la vidéo propre d'une autre carte | `AGENT.md` section 7 |
| Patcher `useOption` de Skia via patch-package pour ne pas lire `value.value` au rendu | Corrige la cause sans changer le comportement, `seek` reste une SharedValue pilotable | Le patch doit survivre aux réinstallations, voir porte ouverte ci-dessous | `useVideo.ts` de Skia, 2026-12-19 |
| Passer `seek` en nombre simple à Skia | Supprime la lecture au rendu | La boucle de trim exige des seeks répétés pendant la lecture et Skia n'expose aucun seek impératif dans le hook | `useVideo.ts` de Skia, 2026-12-19 |
| Désactiver le mode strict du logger Reanimated | Fait disparaître le warning | Masque les vrais warnings futurs, raccourci écarté | `common/logger.js` de Reanimated, 2026-12-19 |

## Conclusion

Trois correctifs sont retenus :

1. `releaseAudio` met le lecteur en pause avant de le retirer du set exclusif. Un son ne survit plus à sa carte.
2. Le set exclusif accepte tout lecteur de forme `play` et `pause` via le type `ExclusivePlayer`. La vidéo qui joue son propre son y entre comme une note vocale ; la vidéo couverte par une piste séparée joue muette hors set. Seul le son de la carte actuelle sort.
3. Le patch Skia supprime la lecture de shared value pendant le rendu dans `useOption`. Le warning disparaît sans toucher à la logique de trim.

Sont écartés : compter sur la seule libération native, dupliquer un set pour la vidéo, passer `seek` en nombre simple et désactiver le mode strict du logger. Le développement suit le cycle rouge puis vert documenté dans les commits : test qui échoue d'abord (`paused` attendu vrai après libération, puis `VideoPlayer` refusé par le typecheck), correctif minimal ensuite.

## Conséquence

Fichiers touchés par les correctifs, un fichier par commit :

- `apps/mobile/src/shared/types/utils/audioFocus.ts` : type `ExclusivePlayer`.
- `apps/mobile/src/shared/utils/audioFocus.ts` : signatures élargies et pause dans `releaseAudio`.
- `apps/mobile/src/shared/hooks/useFeedPlayback.ts` : branchement des trois cas (couverte, propre, arrêt) et nettoyage au démontage.
- `apps/mobile/tests/audioFocus.test.ts` : attentes corrigées et cas mixte son et vidéo.
- `apps/mobile/patches/@shopify+react-native-skia+2.14.0.patch` : correctif Skia.

Portes ouvertes :

- `Failed to get NitroModules` au montage de la caméra (vision camera et Skia) : module natif absent du build rn-xtool, à trancher après essai sur l'appareil. Aucun correctif dans cette note.
- `patch-package` refuse de travailler sans lockfile npm dans ce dépôt sous pnpm (constaté le 2026-12-19, préexistant, le postinstall est concerné pour tous les patches) : le patch Skia est appliqué manuellement dans `node_modules` pour la session courante et son format est vérifié par `git apply --check`. Sa survie à une réinstallation complète reste à trancher.
- Watchman absent de la machine : Metro retombe sur le crawler `sane` pour surveiller le projet. Installation à trancher par le titulaire, redémarrage de Metro ensuite.
- Échecs préexistants hors périmètre : chargement du test `useCreateFlow` (import async-storage en environnement jsdom) et quatre écarts du contrôle de style dans `audioEnhancement.ts`, `ProfileContentTabs.tsx` et `TabBar.tsx`.
- Vérification sur l'appareil encore requise : recharger l'app, scroller rapidement entre cartes dont `v4` (son propre) et `v5` (piste séparée), puis ouvrir le flux de création avec une vidéo filtrée et confirmer l'absence de nouveau warning dans les logs Metro.

Propriétaire : Espoir LOEMBA, titulaire par défaut selon `AGENT.md`.

## Lien

- Décision : D-009 dans `../docs/Product/decisions.md`, stack mobile React Native via Expo.
- Règles appliquées : `../AGENT.md` sections 7, 9, 10 et 15.
- ADR concerné : `../docs/Technique/adr-001-stack.md`.
