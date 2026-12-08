# Commentaires mobile façon TikTok

**Date.** 8 décembre 2026.
**Portée.** Client mobile, sheet des commentaires FS-06.
**Conclusion.** La zone de saisie est en bas du sheet. Les commentaires affichent l'avatar, l'auteur, le texte, la date, le like, le dislike, la réponse et les réponses. Le like et le dislike sont réversibles et mutuellement exclusifs. Le like, le dislike et **Répondre** sont sur une même ligne, le like et le dislike avant **Répondre**. Aucun espace ne sépare le nom de l'auteur de son message. Les commentaires et sous-commentaires sont contenus dans un `ScrollView`. La saisie utilise `KeyboardAvoidingView`, et le `ScrollView` accepte les taps pendant que le clavier est ouvert. La séparation entre commentaires et sous-commentaires est de 18 pixels, les espacements internes de 8 pixels. **Voir** ou **Masquer les réponses** est placé après la liste. Au premier dépliage, dix sous-commentaires sont affichés, avec un accès **Voir plus** si nécessaire. Une réponse peut viser un commentaire ou une réponse. Les sous-commentaires se déplient dans une pile récursive avec le nombre total de réponses.

## Fichiers modifiés

- `apps/mobile/src/shared/components/CommentPanel.tsx`
- `apps/mobile/src/shared/components/CommentComposer.tsx`
- `apps/mobile/src/shared/components/CommentList.tsx`
- `apps/mobile/src/shared/components/CommentRow.tsx`
- `apps/mobile/src/shared/components/CommentThread.tsx`
- `apps/mobile/src/shared/components/Composer.tsx`
- `apps/mobile/src/shared/components/ReplyStack.tsx`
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
- `apps/mobile/tests/hooks/useSocialComments.test.tsx`

## Contrôles

- `npm run check` : passe, 29 fichiers de test, 141 tests, lint, typecheck, typographie, documents, KPI et style.
- `pre-commit run --all-files` : non exécuté, outil absent.
- `python3 -m pre_commit run --all-files` : non exécuté, module absent.
- Vérification visuelle sur appareil réel : non exécutée.

## Choix

Le modèle `Comment` porte `parentId`, `likeCount`, `liked`, `dislikeCount`, `disliked` et `mascot`. Le `parentId` d'une réponse peut désigner un commentaire racine ou une autre réponse. La fonction `commentTree` construit l'arbre récursif. `toggleCommentLike` et `toggleCommentDislike` gèrent les réactions. L'avatar reprend le composant `Avatar`, alimenté par l'auteur et sa mascotte. La saisie réutilise `Composer`, avec ciblage `Répondre à`, annulation, notice et clavier évité. Les nouveaux boutons respectent une cible minimale de 44 pixels.
