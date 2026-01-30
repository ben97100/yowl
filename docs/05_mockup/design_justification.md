# Justification des choix de design

Ce document présente les principaux choix de design réalisés pour les maquettes haute fidélité du produit.
L’objectif est de proposer une expérience sociale simple et ciblée, centrée sur la publication et la lecture de contenus courts, tout en restant réaliste dans le cadre d’un MVP.

---

## 1. Principes généraux de design

L’interface adopte une approche volontairement sobre afin de favoriser la lecture et l’écriture plutôt que la consommation passive de contenu.

Principes directeurs :
- **Approche centrée sur le contenu** : le texte est l’élément principal, les éléments visuels servent uniquement de support.
- **Réduction de la charge cognitive** : peu d’actions simultanées, hiérarchie visuelle claire.
- **Cohérence de l’interface** : composants réutilisables (boutons, cartes, espacements) sur l’ensemble des écrans.
- **Réalisme MVP** : les choix graphiques restent compatibles avec une implémentation rapide et limitée.

---

## 2. Écran d’accueil – Liste des contenus

### Intention
L’écran d’accueil doit permettre à l’utilisateur de comprendre rapidement le concept et de découvrir des contenus sans effort.

### Choix de design
- **Affichage sous forme de cartes** : facilite le balayage visuel et la sélection rapide d’un contenu.
- **Grille structurée** : équilibre entre densité d’information et lisibilité.
- **Titre visible sur chaque carte** : identification immédiate du contenu sans action supplémentaire.
- **Présence d’éléments d’engagement secondaires** (classement, défi hebdomadaire) : incitation à l’interaction sans perturber le flux principal.

---

## 3. Écran de lecture d’un contenu

### Intention
Favoriser une lecture confortable tout en permettant l’interaction sociale (commentaires).

### Choix de design
- **Zone de lecture large et dégagée** : améliore le confort sur des textes plus longs.
- **Séparation claire entre contenu et interactions** : le texte principal et les commentaires sont distincts pour éviter les distractions.
- **Informations contextuelles visibles** (auteur, titre) : renforce la compréhension et la crédibilité du contenu.
- **Commentaires accessibles sans masquer le contenu** : équilibre entre lecture et participation.

---

## 4. Écran de publication – Modal de création

### Intention
Permettre à l’utilisateur de publier rapidement un contenu sans interrompre sa navigation.

### Choix de design
- **Utilisation d’une modal** : évite un changement de page et maintient le contexte utilisateur.
- **Formulaire volontairement minimal** : un titre et un champ de texte pour limiter la friction.
- **Actions explicites** (Publier / Annuler) : contrôle clair et rassurant pour l’utilisateur.
- **Hiérarchie visuelle simple** : concentration sur la tâche principale.

---

## 5. Justification globale

L’ensemble des choix de design vise à :
- soutenir le parcours utilisateur principal (découvrir → lire → interagir → publier),
- limiter la complexité fonctionnelle,
- garantir une expérience cohérente et compréhensible dès la première utilisation.

Ces décisions ont été prises en cohérence avec les contraintes du MVP et les besoins identifiés lors de la phase de recherche.
