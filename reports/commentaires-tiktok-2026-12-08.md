# Commentaires mobile façon TikTok

**Date.** 8 décembre 2026.
**Portée.** Client mobile, sheet des commentaires FS-06.
**Conclusion.** La zone de saisie est en bas du sheet ; depuis le 15 décembre 2026, c'est une pilule précédée de l'avatar du compte actif, le bouton d'envoi n'apparaît qu'avec du texte et le compteur seulement à vingt caractères de la limite. Des commentaires d'exemple sont fournis, avec réponses imbriquées. Les commentaires affichent l'avatar, l'auteur, le texte, le like, le dislike, la réponse et les réponses. Le like et le dislike sont réversibles et mutuellement exclusifs. Le pied de commentaire place **date | Répondre** à gauche et **like + dislike** à droite avec `justify-between items-center`. La date inclut l'heure avec une virgule ; `Hier`, `Lundi`, `12 nov.` etc. sont suivis de l'heure. Aucun espace ne sépare le nom de l'auteur de son message. Le nom est plus petit et gris clair, le texte du commentaire noir. L'avatar augmente légèrement. **Voir X réponses** a `ml-2`. Le chiffre like et dislike utilise `text-xs`. `min-h-[44px]` est remplacé par `my-2`. Les commentaires et sous-commentaires sont contenus dans un `ScrollView`. La saisie utilise `KeyboardAvoidingView`, et le `ScrollView` accepte les taps pendant que le clavier est ouvert. Les `gap` sont réduits à 8 pixels. Les tailles explicites `text-[…px]` sont remplacées par des classes Tailwind relatives (`text-sm`, `text-base`, `text-xl`, etc.), les `leading-[…px]` explicites sont retirés, et les icônes `AppIcon` sont augmentées. Le bottom nav `TabBar` est restauré : `size={24}` et `text-[11px]`. **Voir X réponses** ou **Masquer les réponses** est placé après la liste et déclenche une transition animée de hauteur. Depuis le 15 décembre 2026, un rail vertical part sous l'avatar du commentaire parent et se courbe vers chaque sous-commentaire, vers **Voir plus** et vers la bascule, qui ferme le rail ; `ReplyBranch` remplace `ReplyConnector`. Au premier dépliage, dix sous-commentaires sont affichés, avec un accès **Voir plus** si nécessaire. Les sous-commentaires sont rendus dans une pile plate sans indentation récursive ni arborescence infinie, dans la même colonne. Les sous-commentaires sont alignés sur le texte du parent, à 48 pixels. Une réponse peut viser un commentaire ou une réponse. Le nombre affiché reprend toutes les réponses descendantes.

## Fichiers modifiés

- `apps/mobile/src/shared/components/CommentPanel.tsx`
- `apps/mobile/src/shared/components/CommentComposer.tsx`
- `apps/mobile/src/shared/components/CommentList.tsx`
- `apps/mobile/src/shared/components/CommentRow.tsx`
- `apps/mobile/src/shared/components/CommentThread.tsx`
- `apps/mobile/src/shared/components/Composer.tsx`
- `apps/mobile/src/shared/components/ReplyStack.tsx`
- `apps/mobile/src/shared/data/comments.ts`
- `apps/mobile/src/shared/hooks/useAnimatedToggle.ts`
- `apps/mobile/src/shared/hooks/useCommentComposer.ts`
- `apps/mobile/src/shared/hooks/useCommentPanel.ts`
- `apps/mobile/src/shared/hooks/useSocial.ts`
- `apps/mobile/src/shared/types/components/CommentComposer.ts`
- `apps/mobile/src/shared/types/components/CommentList.ts`
- `apps/mobile/src/shared/types/components/CommentRow.ts`
- `apps/mobile/src/shared/types/components/CommentThread.ts`
- `apps/mobile/src/shared/types/components/ReplyStack.ts`
- `apps/mobile/src/shared/types/hooks/useCommentPanel.ts`
- `apps/mobile/src/shared/types/hooks/useSocial.ts`
- `apps/mobile/src/shared/types/index.ts`
- `apps/mobile/src/shared/utils/commentComposer.ts`
- `apps/mobile/src/shared/utils/comments.ts`
- `apps/mobile/src/shared/utils/sendComment.ts`
- `apps/mobile/tests/comments.test.ts`
- `apps/mobile/tests/commentThreads.test.ts`
- `apps/mobile/tests/hooks/useAnimatedToggle.test.tsx`
- `apps/mobile/tests/hooks/useSocialComments.test.tsx`

## Contrôles

- `npm run check` : passe, 30 fichiers de test, 144 tests, lint, typecheck, typographie, documents, KPI et style.
- `pre-commit run --all-files` : non exécuté, outil absent.
- `python3 -m pre_commit run --all-files` : non exécuté, module absent.
- Vérification visuelle sur appareil réel : non exécutée.

## Choix

Le modèle `Comment` porte `parentId`, `likeCount`, `liked`, `dislikeCount`, `disliked` et `mascot`. Le `parentId` d'une réponse peut désigner un commentaire racine ou une autre réponse. La fonction `commentTree` construit l'arbre récursif. `formatCommentDate` formate date + heure. `toggleCommentLike` et `toggleCommentDislike` gèrent les réactions. L'avatar reprend le composant `Avatar`, alimenté par l'auteur et sa mascotte. La saisie réutilise `Composer`, avec ciblage `Répondre à`, annulation, notice et clavier évité. Les nouveaux boutons utilisent `my-2`.
