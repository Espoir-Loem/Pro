# Avenant : réouverture mobile du périmètre pour les comptes multiples, les pages d'organisation et la publication texte

**Date.** 8 décembre 2026.
**Porteur.** Espoir LOEMBA, titulaire nommé.
**Portée.** Client mobile uniquement, dans `apps/mobile`.
**Statut.** réouverture temporaire et révocable, limitée à un prototype local.

## 1. Demande

Le porteur demande que le client mobile permette de tester, avant la Phase 2, trois capacités aujourd'hui réservées à cette phase :

1. plusieurs comptes sur un même appareil, avec un compte personnel et des comptes d'organisation ;
2. des pages d'organisation, avec une page principale et des pages rattachées ;
3. la publication de texte, en plus de la publication de vidéo.

La demande est datée du 8 décembre 2026. Elle s'appuie sur la dérogation du 7 décembre 2026 qui autorise le démarrage du code du client mobile avant la sortie de la Phase 0.

## 2. Nouvelle preuve ou nouvelle contrainte

Le prototype mobile actuel ne permet pas de vérifier le modèle de comptes multiples, de pages rattachées et de publication texte. Le porteur veut éprouver ces parcours avant de figer les écrans, les rôles et les contrats de la Phase 2. La contrainte nouvelle est donc la volonté explicite du porteur de tester ces modèles sur le client mobile dès maintenant, avec des données locales et sans backend.

Cette contrainte ne vient pas d'une mesure de terrain et ne confirme aucune hypothèse H1 à H8. Elle ne remplace pas la sortie de la Phase 0.

## 3. Décisions remplacées

La réouverture modifie les points suivants :

- D-003, dans sa portée Phase 1, pour ajouter les comptes multiples, les pages d'organisation et la publication texte au client mobile.
- D-006, dans sa portée Phase 2, pour permettre une première version mobile des pages d'organisation en Phase 1.
- PRD, section 3.2, qui classe les pages d'organisation et la publication texte hors MVP.
- Roadmap, Phase 2, qui garde les offres d'emploi, la vérification réelle, les candidatures et les rôles recruteur.

Les offres d'emploi, les candidatures, la vérification N2 et N3 réelle, la messagerie recruteur et le niveau payant restent hors de cette réouverture. Ils feront l'objet d'un avenant distinct.

## 4. Ce qui est réouvert

La réouverture autorise, sur le seul client mobile et dans un prototype local :

- un sélecteur de compte avec au moins un compte personnel et un compte d'organisation ;
- la création d'un compte personnel, d'une organisation et d'une page rattachée ;
- des rôles propriétaire, administrateur et éditeur, propres à chaque page ;
- une publication texte avec un compteur de caractères ;
- l'affichage des publications texte et vidéo sur le profil du compte actif.

Aucun de ces parcours n'est déclaré terminé au sens de la section 11 du PRD. Le prototype ne remplace ni la vérification réelle, ni le backend, ni les preuves de la Phase 2.

## 5. Ce qui reste hors périmètre

- Aucun backend, aucune base de données, aucun stockage de média et aucune authentification réelle.
- Aucun compte réel, aucun email réel, aucune vérification d'identité réelle.
- Aucune offre d'emploi, aucune candidature et aucun rôle recruteur.
- Aucune publication web ou desktop.
- Aucun niveau payant et aucun classement payant dans la recherche.
- Aucune donnée de mesure ou de production.

## 6. Règles maintenues

Les règles de sécurité, de TDD, de typographie, de version épinglée, de lockfile commité et de traçabilité restent opposables. Le client mobile reste limité aux six catégories de A-13 et n'embarque aucun mécanisme de mise à jour de code exécutable hors store. Aucun identifiant d'appareil n'est écrit. Aucune ombre n'est ajoutée sans demande explicite. Aucun code n'est écrit sans test qui échoue d'abord.

## 7. Documents touchés

- `docs/Product/decisions.md` : nouvelle décision D-025, portée de D-003 et de D-006 mise à jour.
- `docs/Product/prd.md` : sections 3.1, 3.2, 4, 5, 7 et 14.
- `docs/Product/roadmap.md` : Phase 1 et Phase 2.
- `docs/UX/userstories.md` : priorités de US-12 à US-14, ajout de US-18 et US-19.
- `docs/README.md` : état des dossiers et renvoi vers le présent avenant.
- `apps/mobile` : modèle de comptes, pages, publications texte, écran Profil et feuille Add.

## 8. Historique

- 8 décembre 2026 : demande du porteur, réouverture écrite, portée limitée au client mobile et à un prototype local.
- La régularisation est attendue à la sortie de la Phase 0 ou avant toute publication réelle. Si le modèle éprouvé contredit la Phase 2, l'écart est écrit dans ce même avenant avant toute mise en production.
