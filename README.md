# demo-antd-carousel

Petit projet front React avec un carousel d'images basé sur **Ant Design**.

## Stack

- [React 19](https://react.dev/)
- [Ant Design 6](https://ant.design/)
- [Vite](https://vite.dev/)
- CSS Modules (styling par composant, classes BEM-ish)

## Démarrage

```bash
npm install
npm run dev      # serveur de dev (HMR)
```

## Build

```bash
npm run build    # build de production dans dist/
npm run lint     # lint (oxlint)
```

## Structure

```
src/
  main.jsx            # point d'entrée React
  App.jsx             # composant racine (Carousel AntD)
  App.module.css      # styles du composant racine (CSS Modules)
  index.css           # reset global minimal
```
