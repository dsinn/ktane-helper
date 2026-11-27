# ktane-helper

Live site: <https://dsinn.github.io/ktane-helper>

A tool (some say cheat) for defusing bombs in [Keep Talking and Nobody Explodes](https://keeptalkinggame.com/). Can replace [the manual](https://www.bombmanual.com/) for all modules except for the maze (not yet implemented).

## Local setup

 1. Ensure Node.js >=20.19 and npm are installed ([Download](https://nodejs.org/en/download/))
 2. Run `npm ci`
 3. Run `npm run start` and open the URL that Vite prints

## Scripts

| Command           | What it does                                 |
|-------------------|----------------------------------------------|
| `npm run start`   | Start the Vite dev server                    |
| `npm run build`   | Build the production bundle into `build/`    |
| `npm run preview` | Serve the production build locally           |
| `npm test`        | Run the Vitest suite once                    |
| `npm run test:ui` | Run Vitest in watch mode with its browser UI |
| `npm run lint`    | Lint `src/` with ESLint                      |

## Project layout

```
src/
  App.jsx               Page shell: navigation plus one section per module
  components/           One React component per module, with a co-located *.test.jsx
    KtaneModule.jsx     Base class shared by every module
  css/                  Per-module stylesheets
public/keypads/         Keypad symbol images
```

## Tech stack

* [React](https://react.dev/) 18
* [Vite](https://vite.dev/)
* [Vitest](https://vitest.dev/)
* [Testing Library](https://testing-library.com/)

## CI and deployment

GitHub Actions runs lint and tests on every pull request and push to `master`. Pushes to `master` also build the app and deploy `build/` to GitHub Pages.

## License

See [LICENSE](LICENSE).
