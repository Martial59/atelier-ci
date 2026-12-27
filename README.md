# atelier-ci

[![CI](https://github.com/Martial59/atelier-ci/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Martial59/atelier-ci/actions/workflows/ci.yml)

Petit projet Node.js avec un pipeline d'intégration continue (GitHub Actions) : lint, test, build.

## Prérequis
- Node.js 20 ou plus
- Git

## Commandes de démarrage
```bash
npm ci
npm run lint
npm test
npm run build
```

## Pipeline CI
- Déclenché à chaque push sur `main` et à chaque pull request
- Trois jobs : `lint`, `test`, `build`
- Artefacts conservés 7 jours : rapport JUnit (`junit.xml`) et dossier `dist/`
