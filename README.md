# Projet – Trouver le mot (M1 SDL/IHM, 2026–2027)

## Participants
- NOM Prénom : à compléter
- NOM Prénom : à compléter
- NOM Prénom (si trinôme) : à compléter
- Groupe de TP : à compléter
- Bonus réalisés : aucun / à compléter (12, 13, 14, 15)

## Démarrage
Node.js 24 LTS recommandé ; Node.js 22.12+ (branche 22) également accepté.
Dans un terminal à la racine de ce dossier :

```sh
node --version
npm --version
npm install
npm run dev
```

Ouvrez l'adresse affichée par Vite (par défaut http://localhost:5173/).
Pour vérifier la compilation : `npm run build`.
Pour prévisualiser le build : `npm run preview`.

## Fichiers fournis
- `index.html` : point d'entrée HTML ; charge `src/main.js`.
- `src/main.js` : initialise Vue et monte `App.vue`.
- `src/App.vue` : composant racine minimal à compléter.
- `src/words.js` : export nommé `words`, tableau de 1223 entrées pédagogiques uniques de cinq lettres (non exhaustif). Sans accents, en minuscules. Aucun algorithme n'est fourni.
- `vite.config.js` : configuration Vite et plugin Vue.
- `package.json` : dépendances et commandes npm.

Le tronc commun ne requiert ni Axios, ni Vue Router, ni Vuex, ni Cypress.
Installez uniquement les bibliothèques des bonus que vous entreprenez, selon le sujet.

## Rendu
Complétez les participants et les bonus ci-dessus. Déposez une seule archive ZIP du dossier projet sur Moodle : sources, configuration, README et `package-lock.json` généré par `npm install`, ainsi que les fichiers de tests si vous réalisez le bonus Cypress. Excluez `node_modules/`, `dist/`, `.idea/`, `.git/` et les captures/vidéos de test. Aucun dépôt Git n'est exigé.
