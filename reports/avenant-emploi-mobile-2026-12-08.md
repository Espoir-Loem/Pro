# Avenant : réouverture mobile du périmètre pour les offres d'emploi

**Date.** 8 décembre 2026.
**Porteur.** Espoir LOEMBA, titulaire nommé.
**Portée.** Client mobile uniquement, dans `apps/mobile`.
**Statut.** réouverture temporaire et révocable, limitée à un prototype local.

## 1. Demande

Le porteur demande que le client mobile permette de tester, avant la Phase 2, une première version des offres d'emploi :

1. une liste d'offres accessibles depuis l'onglet Job ;
2. le détail d'une offre dans une feuille ;
3. la publication d'une offre au nom d'une page d'organisation, par un rôle recruteur.

La demande est datée du 8 décembre 2026. Elle complète la réouverture mobile du même jour sur les comptes multiples, les pages d'organisation et la publication texte, tracée dans `avenant-reouverture-mobile-2026-12-08.md`, et s'appuie sur la dérogation du 7 décembre 2026 qui autorise le démarrage du code du client mobile avant la sortie de la Phase 0.

## 2. Nouvelle preuve ou nouvelle contrainte

Le prototype mobile actuel affiche un écran Job vide. Le porteur veut éprouver le parcours d'offre avant de figer les écrans, les contrats et les permissions de la Phase 2. La contrainte nouvelle est donc la volonté explicite du porteur de tester ce parcours sur le client mobile dès maintenant, avec des données locales et sans backend.

Cette contrainte ne vient pas d'une mesure de terrain et ne confirme aucune hypothèse H1 à H8. Elle ne remplace pas la sortie de la Phase 0.

## 3. Décisions remplacées

La réouverture modifie les points suivants :

- D-003, dans sa portée Phase 1, pour ajouter une première version mobile des offres d'emploi.
- D-025, dans sa portée du 8 décembre 2026, qui excluait explicitement les offres d'emploi, les candidatures et le rôle recruteur.
- PRD, section 3.2, qui classe les offres d'emploi hors MVP.
- PRD, section 14.2 et 14.4, qui réservent le rôle recruteur et les offres à la Phase 2.
- Roadmap, Phase 2, qui garde les offres d'emploi hors Phase 1.
- Histoires US-15, qui reste la référence de la Phase 2 pour les offres vérifiées et les candidatures.

Les candidatures, la vérification N2 et N3 réelle, la messagerie recruteur et le niveau payant restent hors de cette réouverture.

## 4. Ce qui est réouvert

La réouverture autorise, sur le seul client mobile et dans un prototype local :

- un écran Job qui liste les offres locales, avec un état vide explicite ;
- une feuille de détail qui affiche le titre, la page, le métier, la ville, le contrat, la description et la date ;
- un formulaire de publication dans la feuille Add, avec un titre, un métier, une ville, un contrat et une description de 20 à 800 caractères ;
- un rôle recruteur propre à chaque page, attribuable par un propriétaire ou un administrateur ;
- une publication d'offre réservée à une page d'organisation dont le rôle actif est recruteur ;
- une offre publiée apparaît immédiatement dans la liste, sans rechargement.

Aucun de ces parcours n'est déclaré terminé au sens de la section 11 du PRD. Le prototype ne remplace ni la vérification réelle, ni le backend, ni les preuves de la Phase 2.

## 5. Ce qui reste hors périmètre

- Aucune candidature, aucun dossier de candidature et aucune boîte de réception recruteur.
- Aucune vérification N2 ou N3 réelle, aucun badge et aucun contrôle d'identité.
- Aucune messagerie entre recruteur et candidat.
- Aucun backend, aucune base de données, aucun stockage de média et aucune authentification réelle.
- Aucune publication web ou desktop.
- Aucun niveau payant, aucune offre signalée et aucun classement payant dans la recherche.
- Aucune donnée de mesure ou de production.

## 6. Règles maintenues

Les règles de sécurité, de TDD, de typographie, de version épinglée, de lockfile commité et de traçabilité restent opposables. Le client mobile reste limité aux six catégories de A-13 et n'embarque aucun mécanisme de mise à jour de code exécutable hors store. Aucun identifiant d'appareil n'est écrit. Aucune ombre n'est ajoutée sans demande explicite. Aucun code n'est écrit sans test qui échoue d'abord. D-019 reste intacte : aucune offre signalée et aucun classement payant dans la recherche.

## 7. Documents touchés

- `docs/Product/decisions.md` : nouvelle décision D-026, portée de D-003 et de D-025 mise à jour.
- `docs/Product/prd.md` : sections 2.1, 3.1, 3.2, 4, 5, 7, 8, 13 et 14.
- `docs/Product/roadmap.md` : Phase 0, Phase 1 et Phase 2.
- `docs/Product/arbitrage.md` : décisions retenues et procédure de réouverture.
- `docs/UX/userstories.md` : ajout de US-20 et note de périmètre.
- `docs/UX/userflow.md` : parcours mobile des comptes, des textes et des offres.
- `docs/README.md` : état des dossiers et renvoi vers le présent avenant.
- `AGENT.md` : liste des décisions retenues.
- `apps/mobile` : modèle d'offre, rôle recruteur, écran Job, feuille de détail et formulaire de publication.

## 8. Historique

- 8 décembre 2026 : demande du porteur, réouverture écrite, portée limitée au client mobile et à un prototype local.
- La régularisation est attendue à la sortie de la Phase 0 ou avant toute publication réelle. Si le modèle éprouvé contredit la Phase 2, l'écart est écrit dans ce même avenant avant toute mise en production.
