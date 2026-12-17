# Brush Quest

**[Open the app](https://githubacct54385.github.io/brush-quest/)**

A phone-first, offline PWA that helps kids build a toothbrushing habit. Spec coming in the first pull request.

## Screenshots

Coming once the brushing screens exist. Tracked in #26.

## Development

```
npm ci
npm run dev        # local dev server
npm run lint
npm run typecheck
npm test
npm run build
```

## Deployment

Every push to `main` builds the app and deploys it to GitHub Pages at https://githubacct54385.github.io/brush-quest/. The Vite `base` is `/brush-quest/`.

One-time setup: in the repository settings, set Pages source to "GitHub Actions".

## Licence

MIT. See [LICENSE](LICENSE).
