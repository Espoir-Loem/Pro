# Avenant : démarrage du code mobile avant la sortie de la Phase 0

**Date.** 7 décembre 2026.
**Porteur.** Espoir LOEMBA, titulaire nommé.
**Portée.** Client mobile uniquement, dans `apps/mobile`.
**Statut.** dérogation temporaire et révocable, aucune autre porte levée.

## 1. Demande

Le porteur demande à voir une première version de l'application mobile sans attendre la clôture de la Phase 0. La demande est datée du 7 décembre 2026. Elle ne contredit pas la stack retenue en D-009 et n'ouvre aucun choix d'hébergement, de fournisseur ou de compte de store.

## 2. Règle remplacée temporairement

`AGENT.md`, section 1, interdit tout code applicatif avant la sortie de la Phase 0. `AGENT.md`, section 4, porte 1, exige la clôture de la Phase 0 avant le premier commit de code. La présente dérogation suspend ces deux points pour le seul client mobile.

## 3. Ce que la dérogation ne fait pas

- Elle ne lève pas A-12 et ne choisit ni hébergeur ni région de stockage.
- Elle ne lève pas la porte des prestataires `desktop`.
- Elle ne déclare aucune hypothèse H1 à H8 confirmée ou infirmée.
- Elle ne fixe aucune date de lancement et ne remplace pas la décision d'opportunité attendue à J10.
- Elle n'autorise ni secret dans le dépôt, ni dépendance non épinglée, ni version `latest`, `canary`, `beta`, `rc` ou alpha.

## 4. Règles maintenues

Les règles de sécurité, de TDD, de typographie, de version épinglée, de lockfile commité et de traçabilité restent opposables. Le client mobile reste limité aux six catégories de A-13 et n'embarque aucun mécanisme de mise à jour de code exécutable hors store. Aucun identifiant d'appareil n'est écrit.

## 5. Historique

- 7 décembre 2026 : demande du porteur, dérogation écrite, portée limitée au client mobile.
- La régularisation est attendue à la clôture de la Phase 0. Si la Phase 0 contredit le périmètre mobile livré, l'écart est écrit dans ce même avenant avant toute publication.
