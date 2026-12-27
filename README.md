# Trading Codex Academy

A free app that teaches chart reading as a game: six short levels with quizzes and tap the chart tasks. Built for the Solana Seeker.

* `src/` app source
* `pages.mjs` privacy policy and terms
* `docs/` built site, served by GitHub Pages
* `npm install && node build.mjs` rebuilds into `dist/site`

The wallet connection is optional and reads the public address only. The app never requests a signature or a transaction. All charts are simulated. For education only, not financial advice.

Version 1.1: Unit 2 with six levels on candles and price patterns, plus a daily drill. Checks: `node unit2.cjs`, `node test.cjs`, `node drill-test.cjs`.

Greek: `src/el.js` holds every Greek string, keyed by the English text. `node lang-test.cjs` fails if one is missing.
