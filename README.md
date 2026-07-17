# Portfolio — Imran Nogueira

Portfolio personnel d'Imran Nogueira, étudiant Epitech Bachelor à Mulhouse (dev web + IA).
Single-page en React, animée, bilingue FR/EN, déployée automatiquement sur GitHub Pages.

**En ligne :** https://imran-nogueira.github.io

## Stack

- **React 19** + **Vite 8**
- **Tailwind CSS 4** (via `@tailwindcss/vite`)
- **ESLint 9**
- Déploiement : **GitHub Actions → GitHub Pages**

## Fonctionnalités

- Bilingue **FR / EN** (contenu centralisé dans `src/traduction.jsx`)
- Curseur personnalisé et barre de progression de scroll
- Sections : Hero, About, Skills, Projects, Beyond School, Contact
- SEO / Open Graph configurés (`index.html`, `public/sitemap.xml`, `robots.txt`, `og-image.png`)

## Développement

```bash
npm install      # installe les dépendances
npm run dev      # serveur local (http://localhost:5173)
npm run build    # build de production dans dist/
npm run preview  # prévisualise le build
npm run lint     # lint du projet
```

## Structure

```
src/
├── App.jsx            # assemble les sections
├── main.jsx           # point d'entrée React
├── traduction.jsx     # textes FR/EN
├── index.css          # styles globaux (Tailwind)
└── components/        # Hero, About, Skills, Projects, Contact, Nav, Footer...
public/                # CV, favicon, og-image, sitemap, robots
```

## Déploiement

Chaque `push` sur `main` déclenche le workflow `.github/workflows` : build Vite puis
publication sur GitHub Pages. Aucune action manuelle nécessaire.

## Contact

- **Portfolio :** https://imran-nogueira.github.io
- **GitHub :** https://github.com/imran-nogueira
- **Email :** imran.nogueira@gmail.com
