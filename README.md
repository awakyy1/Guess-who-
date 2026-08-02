# Guess Who Browser Game

A dependency-free, single-player board for playing Guess Who with another person over a call or in the same room. The browser randomly assigns one of 24 cards, and clicking a card flips it down as it is eliminated.

## Run

Open `index.html` in a modern browser. No build step or web server is required.

## Test

Requirements: Node.js 20 or newer.

```sh
npm test
```

The tests cover random-card boundaries and invalid configuration. The application script also validates the required board elements before starting.

## Structure

- `index.html`, `style.css`, `script.js`: browser-ready application
- `src/`: original Haml, Sass, and JavaScript source material
- `mulheres.html`: an accompanying educational gallery about women in computing
- `imagens/`: local gallery images

## Current limitations

The game does not synchronize state between browsers; players communicate outside the application. The gallery content is static and should receive a separate source-attribution review before being presented as authoritative educational material.
