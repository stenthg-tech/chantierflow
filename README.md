
# 🏗️ ChantierFlow - Suivi de Réserves

Application web moderne pour la gestion des réserves sur chantier.

## 🚀 Développement Local

1. Installez les dépendances :
   ```bash
   npm install
   ```
2. Lancez le serveur de développement :
   ```bash
   npm run dev
   ```

## 📦 Déploiement

Pour générer les fichiers prêts pour la production (à mettre sur GitHub Pages, Vercel ou Netlify) :

```bash
npm run build
```

Les fichiers générés se trouveront dans le dossier `/dist`.

### Déploiement sur GitHub Pages (Recommandé)
1. Si votre projet est sur `https://github.com/votre-nom/chantierflow`
2. Modifiez `vite.config.ts` et décommentez la ligne `base: '/chantierflow/'`.
3. Lancez `npm run build`.
4. Envoyez le contenu du dossier `dist` sur la branche `gh-pages`.

## 🛠️ Technologies
- React 19
- Vite (Build Tool)
- Tailwind CSS
- Lucide React
