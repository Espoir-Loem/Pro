# Avenant : migration mobile Uniwind et vérification Feed

**Date.** 7 décembre 2026.
**Porteur.** Espoir LOEMBA.
**Portée.** Client mobile uniquement dans `apps/mobile`. Aucun changement produit, backend, donnée ou décision de classement.

## Changement structurant

Le style mobile passe de `twrnc` à Uniwind avec Tailwind CSS v4. Le `className`, la configuration CSS `global.css`, le wrapper Metro `metro.config.js` et les types Uniwind remplacent les styles locaux `StyleSheet` et la configuration Tailwind JavaScript. `twrnc`, `apps/mobile/src/tw.ts` et `apps/mobile/tailwind.config.js` sont retirés. Les exceptions restantes sont les styles dynamiques impossibles en classes statiques, les styles inline nécessaires et les propriétés React Native propres aux composants. Aucune ombre n'est ajoutée.

Le contrôle TypeScript du client mobile est renforcé avec `strict`, `noUncheckedIndexedAccess`, `noImplicitReturns`, `noUnusedLocals`, `noUnusedParameters`, `exactOptionalPropertyTypes` et `forceConsistentCasingInFileNames`.

Le Feed garde ses champs séparés `Name`, `Profession`, `Description`, `City`, `Date`. `formatFeedDate`, `appendPage`, l'infinite scroll et les dates `publishedAt` sont testés. La pagination conserve l'ordre et ne met en œuvre aucun classement personnalisé.

`expo-font`, dépendance requise signalée par `expo-doctor`, est ajoutée avec sa version pinnée et son plugin.

Le `npm audit fix` racine corrige sans rupture `cross-spawn` vers `7.1.2` et `minimatch` vers `11.0.11`. Les audits racine et mobile rendent `0 vulnerabilities`.

## Fichiers modifiés

Liste produite depuis `git diff HEAD --name-only` et `git ls-files --others --exclude-standard`. Chaque fichier est commité séparément.

- `.gitignore`
- `package-lock.json`
- `apps/mobile/app.json`
- `apps/mobile/App.tsx`
- `apps/mobile/global.css`
- `apps/mobile/metro.config.js`
- `apps/mobile/package.json`
- `apps/mobile/package-lock.json`
- `apps/mobile/src/components/AppIcon.tsx`
- `apps/mobile/src/components/Avatar.tsx`
- `apps/mobile/src/components/BrandHeader.tsx`
- `apps/mobile/src/components/Chip.tsx`
- `apps/mobile/src/components/FilterRow.tsx`
- `apps/mobile/src/components/TabBar.tsx`
- `apps/mobile/src/components/VideoCard.tsx`
- `apps/mobile/src/components/VideoFeedCard.tsx`
- `apps/mobile/src/components/VideoPoster.tsx`
- `apps/mobile/src/css.d.ts`
- `apps/mobile/src/data.ts`
- `apps/mobile/src/feedDate.test.ts`
- `apps/mobile/src/feedDate.ts`
- `apps/mobile/src/feedPagination.test.ts`
- `apps/mobile/src/feedPagination.ts`
- `apps/mobile/src/screens/EventScreen.tsx`
- `apps/mobile/src/screens/FeedScreen.tsx`
- `apps/mobile/src/screens/JobScreen.tsx`
- `apps/mobile/src/screens/MessagesScreen.tsx`
- `apps/mobile/src/screens/NotificationScreen.tsx`
- `apps/mobile/src/screens/ProfileScreen.tsx`
- `apps/mobile/src/screens/PublishScreen.tsx`
- `apps/mobile/src/screens/SearchScreen.tsx`
- `apps/mobile/src/tw.ts`, retiré
- `apps/mobile/src/types.ts`
- `apps/mobile/src/uniwind.d.ts`
- `apps/mobile/tailwind.config.js`, retiré
- `apps/mobile/tsconfig.json`
- `eslint.config.mjs`
- `reports/avenant-uniwind-mobile-2026-12-07.md`

## Contrôles

Contrôles exécutés sur le code final : `npm run check`, `npx tsc --noEmit`, `npx eslint App.tsx src`, `npx expo-doctor`, `npx expo export`, `npm audit`. Contrôles de rendu : Feed `Feed`, `Job`, `Add`, `Profile`, `Event`, champs Feed, en-tête Feed, navbar Feed et light, `shadowedElements=0`. Contrôles interdits : `twrnc`, `StyleSheet.create`, ombres, artefacts `tmp`, `tmps`, `.tmp`, `.tmps`, `temp`, et liens temporaires.

**Conclusion.** Migration Uniwind + Tailwind CSS v4 appliquée au client mobile, types renforcés, Feed et pagination testés, rendu contrôlé, aucune ombre, aucun artefact temporaire. Les fonctionnalités hors périmètre restent non implémentées.
