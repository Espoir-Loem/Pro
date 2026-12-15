# Avenant : sheet façon iOS sur le client mobile

**Date.** 15 décembre 2026.
**Porteur.** Espoir LOEMBA, titulaire nommé.
**Portée.** Client mobile, `apps/mobile`, iOS et Android.
**Statut.** livré sur `feature/commentaires-tiktok`, non testé sur appareil.

## 1. Demande

Le porteur demande que les sheets de Pro se comportent comme ceux d'iOS en SwiftUI, sur iPhone comme sur Android. Le sheet natif `formSheet` est écarté : sur Android il affiche le sheet Material, pas celui d'iOS. Le sheet est donc rendu en JavaScript, identique sur les deux plateformes. Sur iOS, c'est une imitation fidèle et non la classe `UISheetPresentationController` d'UIKit : pas de Liquid Glass natif.

## 2. Comportement livré

- Le sheet suit le doigt au pixel près, depuis la poignée et l'en-tête.
- Au relâcher, un ressort sans rebond le renvoie en place, ou le ferme au-delà d'un tiers de sa hauteur ou sur un geste rapide vers le bas.
- Une traction vers le haut rencontre une résistance élastique.
- Le voile est calculé à partir de la même position que la carte.
- Toute fermeture est animée, et le parent n'est prévenu qu'une fois l'animation terminée : bouton Fermer, tap sur le voile, retour Android ou glisser.
- Le bas du sheet reste au-dessus de la barre système.
- Le glisser n'est jamais le seul moyen de fermer (WCAG 2.2, critère 2.5.7). Le réglage système de réduction des animations est respecté par Reanimated (`ReduceMotion.System`).

## 3. Dépendances ajoutées

Versions choisies par `expo install` pour le SDK 58.

| Paquet | Version | Licence | Mainteneur |
|---|---|---|---|
| `react-native-reanimated` | 4.7.1 | MIT | Software Mansion |
| `react-native-gesture-handler` | 3.3.0 | MIT | Software Mansion |
| `react-native-worklets` | 0.13.0 | MIT | Software Mansion |

`pnpm audit --prod` ne remonte aucune alerte sur ces trois paquets. Les cinq alertes modérées relevées le 15 décembre 2026 portent sur `minimatch`, via `@expo/fingerprint`, et sur `css-what`, via `react-native-svg`. Elles préexistent à cet avenant et doivent être traitées avant fusion, selon la règle zéro CVE. Le score OSSF Scorecard des trois dépôts reste à mesurer.

## 4. Reste à faire

- Effet de recul de l'écran d'arrière-plan.
- Glisser depuis le contenu d'une liste quand elle est en haut.
- Test sur iPhone et sur Android physique.

## 5. Contrôles

Typecheck, ESLint, 161 tests Vitest, `scripts/check_code_style.py` et export du bundle Android passés le 15 décembre 2026.
