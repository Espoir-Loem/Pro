# Mémoire média persistante : hors ligne, bornée et synchronisée

**Date.** 2026-12-19.
**Sujet.** Garder localement tout média déjà lu, pour tous les types de contenu, avec une limite, une éviction du plus ancien non consulté, une resynchronisation avec la source distante et un accès hors ligne.

## Question

Où stocker les médias distants déjà lus pour les resservir hors ligne, comment borner cette mémoire et décider quoi supprimer quand elle est pleine ?

## Sources

- Code du projet lu le 2026-12-19 (source primaire) : `apps/mobile/src/shared/data/videoSources.ts`, `apps/mobile/src/shared/hooks/useFeedSound.ts`, `apps/mobile/src/shared/hooks/useVoicePlayer.ts`, `apps/mobile/src/shared/components/FeedMedia.tsx`, `apps/mobile/src/shared/components/ChatBubble.tsx`, `apps/mobile/src/shared/components/PostPhotos.tsx`.
- Type `CapturedUri` dans `apps/mobile/src/shared/types/index.ts` (source primaire) : les schémas `file`, `blob`, `data`, `content`, `ph`, `http` et `https` sont déjà prévus.
- Source `expo-file-system` dans `node_modules`, consultée le 2026-12-19 (source primaire) : `documentDirectory` survit aux purges système, `cacheDirectory` peut être vidé, `downloadAsync` remplace le fichier cible, et l'API legacy expose `getInfoAsync`, `readAsStringAsync`, `writeAsStringAsync`, `deleteAsync` et `moveAsync`.
- Source `expo-video` dans `node_modules`, consultée le 2026-12-19 (source primaire) : `VideoSourceObject.useCaching`, `BufferOptions` et les fonctions de cache natif.
- Fiches du dépôt lues le 2026-12-19 (source primaire) : `docs/Technique/video.md` et `docs/Technique/performance.md` pour les budgets de préchargement et de bande passante.

## Options examinées

| Option | Motif pour | Motif contre | Source |
|---|---|---|---|
| Stocker dans `documentDirectory` | Survit aux purges et permet le hors ligne durable | Prend de l'espace utilisateur, à borner strictement | `expo-file-system`, 2026-12-19 |
| Stocker dans `cacheDirectory` | Rien à gérer côté limite | Le système peut vider la mémoire, donc pas de hors ligne garanti | `expo-file-system`, 2026-12-19 |
| Index JSON dans le dossier de cache | Aucun module natif de plus, lisible et borné | Écriture à sérialiser et à récupérer après corruption | `expo-file-system`, 2026-12-19 |
| AsyncStorage pour l'index | Déjà installé | Mélange un stockage clé-valeur à un dossier de fichiers, et le test jsdom existant échoue déjà sur ce module | `package.json`, 2026-12-19 |
| Éviction par ancienneté de consultation, mémoire vive | Correspond au « plus ancien non consulté », simple et testable | Un contenu en cours de lecture doit être protégé explicitement | `mediaCachePolicy.ts`, 2026-12-19 |
| Resynchronisation par `HEAD` avec ETag et Last-Modified | Coût réseau minimal, garde la copie hors ligne si le réseau échoue | Un serveur sans validateur retombe sur la taille | `expo-file-system`, 2026-12-19 |
| Télécharger avant de lire les vidéos distantes | Lecture locale fiable et hors ligne, comme demandé | Attend le téléchargement au premier accès | `useCachedMedia.ts`, 2026-12-19 |

## Conclusion

Retenu :

1. Les fichiers vivent dans `documentDirectory/media-cache`, avec un index JSON borné à 1 Mo.
2. La limite est de 512 Mo et 400 contenus. Chaque accès met à jour `lastAccess` ; quand la limite est dépassée, le plus ancien est supprimé en premier, sauf un contenu encore épinglé par une lecture en cours.
3. Une source distante est téléchargée en local avant d'être donnée au lecteur vidéo ou audio. Une source déjà locale, un asset embarqué ou un fichier du téléphone n'est pas recopié.
4. La resynchronisation fait un `HEAD` sur les dix contenus les plus récents au lancement. Un ETag ou un Last-Modified inchangé garde le fichier ; un contenu changé est retéléchargé dans un fichier temporaire puis remplacé, seulement s'il n'est pas en cours de lecture. Un échec réseau conserve la copie locale.
5. Le même service sert les vidéos, les sons, les notes vocales, les photos de posts et les pièces jointes du chat. Les documents passent par le même stockage quand un lecteur les demandera.

Écarté : le dossier temporaire système, AsyncStorage pour l'index, une éviction sans protection du contenu en lecture et un cache uniquement natif sans index ni hors ligne.

## Conséquence

Fichiers touchés, un par commit :

- `apps/mobile/src/shared/types/utils/mediaCache.ts` : types de l'entrée, de l'index, des limites, du stockage, du service et du hook.
- `apps/mobile/src/shared/utils/mediaCachePolicy.ts` : nom de fichier stable, LRU, éviction et lecture défensive de l'index.
- `apps/mobile/tests/mediaCachePolicy.test.ts` : couverture de la politique.
- `apps/mobile/src/shared/utils/mediaCache.ts` : service de téléchargement, épinglage, éviction et synchronisation.
- `apps/mobile/tests/mediaCache.test.ts` : couverture du service avec un stockage mémoire.
- `apps/mobile/src/shared/utils/mediaCacheFs.ts` : adaptateur `expo-file-system` et requêtes `HEAD`.
- `apps/mobile/src/shared/utils/mediaCacheClient.ts` : instance unique, limites de 512 Mo et 400 contenus.
- `apps/mobile/src/shared/hooks/useCachedMedia.ts` : résolution d'une source avec attente du téléchargement.
- `apps/mobile/app/_layout.tsx` : chargement et resynchronisation au lancement.
- `apps/mobile/src/shared/components/CachedImage.tsx`, `FeedMedia.tsx`, `ChatBubble.tsx`, `PostPhotos.tsx` et les types associés : branchement des images et des vidéos.
- `apps/mobile/src/shared/hooks/useFeedSound.ts` et `useVoicePlayer.ts` : branchement des sons et notes vocales.

Portes ouvertes :

- Aucune reprise de téléchargement partielle : un fichier interrompu est supprimé et retéléchargé.
- Une seule limite globale, sans quota par type de contenu.
- L'ouverture d'un document du chat résout la copie locale avant l'ouverture externe ; le rendu interne des PDF reste un aperçu de pages, pas le document réel.
- La mesure sur l'iPhone, cache froid et cache chaud, reste à faire avant de changer les 512 Mo ou la fenêtre de préchargement.

## Lien

- Décision ou question : aucune décision de `../docs/Product/decisions.md` n'est modifiée.
- Fiche technique concernée : `../docs/Technique/video.md` et `../docs/Technique/performance.md`.
- Note liée : `2026-12-19-prechargement-feed-lecture-instantanee.md`.
