# Brush Quest

**[Open the app](https://githubacct54385.github.io/brush-quest/)**

A phone-first, offline web app that helps a young child brush well, twice a day. He brushes four quarters of the mouth with a timer, music and a friendly creature, and earns original creatures to collect. Everything stays on the device: no accounts, no cloud, no tracking.

The full plan is in [SPEC.md](SPEC.md) and the security approach is in [SECURITY.md](SECURITY.md).

## Screenshots

| Home | Brushing | My friends |
| --- | --- | --- |
| ![Home screen](docs/screenshots/home.png) | ![Brushing screen](docs/screenshots/brushing.png) | ![Creature collection](docs/screenshots/collection.png) |

## Art, audio and licences

All creatures, art, music and sound effects are original. Art is hand-written SVG and CSS. Music and cues are generated in the browser with the Web Audio API, and the voice uses the device's built-in speech. There are no image or audio files, no third-party fonts and no copied characters or songs. The only runtime dependency is Preact (MIT).

## Development

```
npm ci
npm run dev        # local dev server
npm run lint
npm run typecheck
npm test
npm run build
npm run check:security   # checks the built site for inline scripts, external URLs and the CSP
```

Changes go in through pull requests. CI runs lint, type checks, tests, the build, the security check, `npm audit` and CodeQL.

## Deployment

Every push to `main` runs the full CI checks again, and only if they pass is that same build deployed to GitHub Pages at https://githubacct54385.github.io/brush-quest/. The Vite `base` is `/brush-quest/`.

One-time setup: in the repository settings, set Pages source to "GitHub Actions".

## Licence

MIT. See [LICENSE](LICENSE).
