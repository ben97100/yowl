# Accessibilité

Ce document décrit les principales décisions prises afin de rendre le produit accessible au plus grand nombre, dès la phase de conception.
Les choix présentés concernent à la fois la lisibilité, la navigation et l’utilisation sur différents dispositifs.

---

## 1. Lisibilité et contraste

La lisibilité du contenu textuel a été considérée comme prioritaire, le produit étant centré sur la lecture et l’écriture.

Décisions prises :
- Utilisation d’un **texte sombre sur des fonds clairs**, afin de garantir un contraste suffisant.
- Limitation des textes directement superposés à des images. Lorsque cela est nécessaire (cartes de contenu), un fond semi-opaque est ajouté derrière le texte.
- Hiérarchie typographique claire (titres, sous-titres, contenu) pour faciliter la compréhension et le repérage visuel.
- Taille de texte suffisante pour la lecture prolongée, y compris sur des écrans de petite taille.

---

## 2. Navigation clavier

L’interface est conçue pour être utilisable sans souris.

Décisions prises :
- Tous les éléments interactifs (boutons, liens, champs de formulaire) sont accessibles via la touche **Tab**.
- L’ordre de navigation suit une logique naturelle : navigation principale, contenu principal, interactions secondaires.
- Le focus clavier est visible en permanence afin de permettre à l’utilisateur de se repérer facilement.
- Les modales peuvent être fermées via le clavier, évitant toute situation de blocage.

---

## 3. Structure sémantique et lecteurs d’écran

La structure de l’interface facilite l’utilisation par des technologies d’assistance.

Décisions prises :
- Utilisation d’éléments sémantiques appropriés (titres, sections, boutons).
- Hiérarchisation des titres pour permettre une navigation rapide au lecteur d’écran.
- Les éléments purement décoratifs ne portent pas d’information essentielle.
- Les actions sont clairement identifiables par leur libellé (ex. “Publier”, “Annuler”).

---

## 4. Formulaires et interactions

Les formulaires sont conçus pour être compréhensibles et tolérants aux erreurs.

Décisions prises :
- Présence de **labels visibles** pour chaque champ, et non uniquement de placeholders.
- Indication claire de l’action attendue pour chaque bouton.
- Possibilité d’annuler une action sans perte de données non intentionnelle.
- Messages de validation ou d’erreur pensés pour être compréhensibles par tous les utilisateurs.

---

## 5. Accessibilité responsive et contextuelle

L’interface reste utilisable dans différents contextes d’usage.

Décisions prises :
- Adaptation de la mise en page aux écrans mobiles et tablettes sans perte de fonctionnalités essentielles.
- Zones cliquables suffisamment larges pour une utilisation tactile.
- Priorisation du contenu principal sur les écrans réduits (les éléments secondaires passent après).

---

## Conclusion

Les décisions d’accessibilité ont été intégrées dès la phase de conception afin de proposer une expérience inclusive, cohérente et réaliste dans le cadre d’un MVP.
Elles contribuent directement à la qualité d’usage du produit, quel que soit le profil ou le contexte de l’utilisateur.
