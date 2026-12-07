# Préparation du client mobile du sprint 1

**Statut** : préparée le 7 décembre 2026, aucun code applicatif, aucun binaire construit, aucune porte levée
**Sources canoniques** : [PRD, section 7 et section 10.1](../../docs/Product/prd.md), [Stack D-009](../../docs/Technique/adr-001-stack.md), [Arbitrage A-13](../../docs/Product/arbitrage.md), [Parcours utilisateur](../../docs/UX/userflow.md), [Histoires](../../docs/UX/userstories.md), [Contrats typés](./sprint/contrats-typés.md), [Observation](../../docs/Technique/observation.md), [Sécurité](../../docs/Technique/securite.md), [Décisions](../../docs/Product/decisions.md), [Roadmap](../../docs/Product/roadmap.md)
**Règle** : cette fiche prépare la lecture mobile du sprint 1. Elle ne choisit ni hébergeur, ni fournisseur, ni compte de store. Elle ne contient aucun fichier TypeScript, JavaScript, Rust ou de configuration. Elle ne lève aucune porte.

## 1. Ce qui est déjà décidé

Le client mobile est retenu en React Native via Expo managé, SDK 58 et React Native 0.88, en TypeScript, dans le dossier canonique `apps/mobile` selon [D-009](../../docs/Technique/adr-001-stack.md). Il partage les contrats et les règles de `packages/domain` avec le web et le desktop. Aucun choix de stack n'est rouvert ici.

Les règles opposables qui encadrent le client mobile :

| Règle | Source | Conséquence pour le mobile |
|---|---|---|
| Six catégories servies hors binaire natif | [A-13](../../docs/Product/arbitrage.md) | Règles, contenus, textes et traductions, taxonomies, indicateurs de fonctionnalité et valeurs de configuration peuvent venir du serveur, sans code exécutable téléchargé |
| Mise à jour sans couper la session | [D-024](../../docs/Product/decisions.md) | Un changement de règle est tracé avec l'acteur `system` et un identifiant de règle |
| Aucun identifiant permanent | [D-012](../../docs/Product/decisions.md) | Ni identifiant d'appareil, ni identifiant d'installation, ni empreinte matérielle |
| Push réservé aux comptes | [D-013](../../docs/Product/decisions.md) | Aucun abonnement poussé pour un visiteur, aucun jeton dans une réponse publique |
| Plateforme nommée `mobile` | [Observation](../../docs/Technique/observation.md) | La valeur est distincte de `city`, `trade` et `campaign_ref` |
| Sous-titres corrigés avant publication | [D-021](../../docs/Product/decisions.md) | Une vidéo avec son reste en brouillon tant que la correction n'est pas faite |

Deux points ne sont pas encore écrits et ne sont pas tranchés par cette fiche :

1. Le référentiel d'accessibilité propre au mobile. Le parcours utilisateur décrit WCAG 2.2 AA pour le web et les directives natives pour le desktop, mais ne fixe pas de norme mobile équivalente. La reprise de WCAG telle quelle serait une règle inventée. Une décision écrite reste nécessaire avant la revue d'accessibilité mobile.
2. Les comptes développeur App Store et Google Play, à nommer avant toute construction de binaire destiné aux stores. Aucun titulaire n'est proposé ici.

## 2. Écrans du MVP et parcours couverts

Chaque écran renvoie à un parcours écrit et à une spécification du PRD. Les critères d'acceptation restent dans le PRD, section 7, et ne sont pas recopiés.

| Écran | Parcours | Spécification | Histoire | Source du comportement |
|---|---|---|---|---|
| Fil public sans compte | A | FS-01 | US-01 | PRD section 7, parcours A |
| Lecture vidéo et lecture manuelle | A | FS-02 | US-01 | Parcours A, embranchement lecture automatique |
| Choix du métier et de la ville | A | FS-03 | US-03 | Parcours A, étapes 2 et 5 |
| Sauvegarde et création de compte | A | FS-01, FS-03 | US-01, US-03 | Parcours A, étapes 3 à 8 |
| Profil public | A, C | FS-04 | US-04 | Parcours A et C |
| Publication d'une vidéo | B | FS-05 | US-02, US-05 | Parcours B, états `draft` à `published` |
| Correction des sous-titres | B | D-021 | US-05 | Parcours B, étapes 5 et 7 |
| Interactions sociales | A, C | FS-06 | US-06 | Parcours A, embranchements de limite |
| Chat 1:1 | C | FS-07 | US-07 | Parcours C, étapes 1 à 5 |
| Recherche et filtres | A | FS-08 | US-08 | Parcours A, état vide |
| Signalement et contestation | D | FS-09 | US-09 | Parcours D |
| Notifications push | A, C | FS-10 | US-10 | Parcours A, étape 7, et parcours C |
| Événements de mesure | A à D | FS-11 | US-11 | Parcours A à D, section Événements |

Le mobile ne porte pas d'écran de modération. La file du modérateur reste sur le web, comme écrit dans l'[architecture](../../docs/Technique/architecture.md). Le mobile affiche seulement le motif au signalant et la décision à l'auteur.

## 3. Contrats et points d'accès consommés

Les noms et les règles de non-régression sont dans l'[inventaire des contrats typés](./sprint/contrats-typés.md). Le mobile consomme les mêmes contrats que les autres clients, avec la valeur `plateforme` égale à `mobile`.

| Contrat | Usage mobile | Règle rappelée |
|---|---|---|
| `guest_session` | Session visiteur du fil public | Jeton court, rotatif, sans identifiant d'appareil |
| `account` | Création et vérification par email | Aucune vérification d'identité en phase 1 |
| `profile` | Profil public et profil personnel | Aucune donnée privée dans une réponse publique |
| `video` | Fil, publication, états | Aucun passage à `published` sans modération ni sous-titres corrigés |
| `interaction`, `comment` | Like, suivi, sauvegarde, commentaire | Gestes volontaires, limites de débit du PRD |
| `message`, `block` | Chat 1:1 | Contrôle de blocage avant envoi |
| `report`, `appeal` | Signalement visiteur et contestation de l'auteur | Référence pseudonyme, jeton de contestation à usage unique |
| `analytics_event` | Mesure des parcours | Aucun champ d'appareil, conservation de 30 jours |
| `push_subscription` | Enregistrement du jeton push | Compte obligatoire, révocation possible |

Les points d'accès sont lus dans la [fiche API](../../docs/Technique/api.md). Aucun chemin nouveau n'est proposé ici. Le mobile ne parle jamais directement au stockage vidéo : la lecture passe par le chemin de lecture et le CDN décrits dans l'architecture.

## 4. Les six catégories servies sans binaire natif

Le tableau fixe ce qui peut changer à distance et ce qui exige un nouveau binaire. Il applique [A-13](../../docs/Product/arbitrage.md) sans l'élargir.

| Catégorie | Ce qui peut être servi | Ce qui reste interdit | Preuve attendue |
|---|---|---|---|
| Règles | Limites déjà écrites dans le PRD, rendues lisibles côté serveur | Une règle nouvelle non inscrite au registre | Identifiant de règle dans le journal |
| Contenus | Messages d'accueil, textes d'aide, contenus éditoriaux | Un texte qui modifie un comportement | Extrait daté et source |
| Textes et traductions | Libellés en français | Une langue non validée par décision | Attribut de langue contrôlé |
| Taxonomies | Métiers et villes validés | Une ville ou un métier hors périmètre | Liste datée et source |
| Indicateurs de fonctionnalité | Activation ou désactivation d'un écran déjà livré | Une fonctionnalité absente du binaire | Relevé de l'indicateur |
| Valeurs de configuration | Paramètres numériques et durées déjà décidés | Un seuil inventé hors décision | Valeur, source et date |

Aucune mise à jour de code JavaScript n'est poussée à distance. Un outil de mise à jour de type CodePush ou EAS Update sur la logique applicative contredirait la règle du code exécutable. Tout changement de logique repasse par un binaire et le circuit du store. Les textes Apple et Google ont été consultés le 26 novembre 2026 selon [A-13](../../docs/Product/arbitrage.md), sans qu'une règle de store soit affirmée ici sans preuve.

## 5. Plan de test mobile du sprint 1

Les tests se lisent comme des points à rejouer, pas comme des résultats obtenus. Chaque passage produit une preuve datée avec le modèle d'appareil, la version du système, le profil réseau et le relecteur nommé.

| Test | Ce qui est vérifié | Source | État |
|---|---|---|---|
| Comptes séparés iOS et Android | Un rendu par système, jamais transféré de l'un à l'autre | [D-004](../../docs/Product/decisions.md) | À rejouer |
| Profil réseau R1 | Comportement sur réseau mobile modeste | [Performance](../../docs/Technique/performance.md) | À rejouer |
| Six catégories | Aucun code exécutable téléchargé, session maintenue | [A-13](../../docs/Product/arbitrage.md), [D-024](../../docs/Product/decisions.md) | À rejouer |
| Absence d'identifiant d'appareil | Aucun identifiant d'appareil ou d'installation écrit | [D-012](../../docs/Product/decisions.md) | À rejouer |
| Push sans compte | Aucun abonnement poussé pour un visiteur | [D-013](../../docs/Product/decisions.md) | À rejouer |
| Sous-titres non corrigés | La vidéo reste en `draft` | [D-021](../../docs/Product/decisions.md) | À rejouer |
| Retrait d'une vidéo publiée | Le retrait s'applique aussi sur mobile, cache compris | [Test T1](../../docs/Technique/architecture.md) | À rejouer |
| Envoi interrompu | La file locale propose « Réessayer » sans reselectionner le fichier | Parcours B | À rejouer |
| Limites de débit | 11 commentaires par minute et 20 messages par minute bloqués avec un message clair | Parcours A et C | À rejouer |
| État vide de recherche | Deux filtres actifs sans résultat, proposition de retirer un filtre | Parcours A, FS-08 | À rejouer |
| Notification touchée | Ouverture directe de l'élément concerné | Parcours A et C | À rejouer |
| Accessibilité mobile | Lecteur d'écran, ordre de focus, contraste, mouvement réduit, taille de cible | [Principes de design](../../docs/UX/design-principles.md) | Référentiel à écrire |

Les preuves de signature, de retour arrière et de non interruption de session restent celles de la [fiche du premier rendu signé](./fiche-premier-rendu-signe.md). Le mobile n'y ajoute pas de scénario.

## 6. Portes et dépendances encore ouvertes

1. La Phase 0 n'est pas terminée. Aucun code mobile n'est écrit avant sa sortie, comme pour le web et le desktop, selon la [porte 1 du sprint 1](./README.md).
2. A-12 reste à lever. Elle ne vise pas le mobile directement, mais elle bloque le choix de l'hébergeur, la région de stockage et la première migration, donc l'API que le mobile consommera.
3. Le référentiel d'accessibilité mobile reste à écrire, sans reprise abusive de WCAG ni invention d'une norme.
4. Les comptes développeur App Store et Google Play restent à nommer avant toute construction de binaire de store.
5. Toute dépendance ajoutée au projet Expo suit la règle d'évaluation de [l'ADR 001](../../docs/Technique/adr-001-stack.md) et reste épinglée, sans version `latest`, `canary`, `beta`, `rc` ou alpha.

## 7. Ce que cette fiche ne fait pas

Elle ne crée pas `apps/mobile`, n'installe pas Expo, n'ouvre aucun compte de store, ne construit aucun binaire, ne pousse aucune mise à jour, ne relève aucune mesure, ne fixe aucune date de lancement, ne tranche pas l'hébergement, ne choisit aucun fournisseur et ne lève aucune porte. Aucun résultat de test n'y est avancé.
