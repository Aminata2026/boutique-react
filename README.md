# Mini-boutique React

Boutique en React et TypeScript : catalogue, panier, recherche et filtre par catégorie.

## Installation et lancement

```bash
npm install
npm run dev
```

## Comparaison des deux ateliers

**Appels d'affichage :** dans l'atelier 1, j'écrivais 4 fois `afficherPanier()` ou `afficherCatalogue()`, et je passais aussi `afficherCatalogue` à 2 écouteurs. Dans l'atelier 2, je ne les écris plus : React réaffiche quand l'état change.

**Fichiers identiques :** `types.ts`, `catalogue.ts`, `panier.ts` et `outils.ts`, car ils contiennent les données et la logique, sans toucher à la page.

**Avantage de React :** l'écran se met à jour automatiquement.

**Difficulté :** faire passer les fonctions en props d'un composant à l'autre.