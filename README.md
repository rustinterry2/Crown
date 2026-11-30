# Crown — browser edition

A browser-compatible recreation of the Crown Pyto strategy game, with its existing graphics and a JavaScript port of the campaign engine. The browser game uses HTML5 Canvas with the original 852 × 1846 coordinate layout. No server-side runtime is necessary.

## Start locally

```bash
python -m http.server 8000
```

Open http://localhost:8000 in a modern browser. You must use HTTP rather than `file://` because the game uses JavaScript modules and fetches `assets/font_metrics.json`.

## Controls

Tap anywhere on the opening splash to select a character, difficulty, and kingdom. Tap map provinces to inspect, move into, or attack them depending on the current Orders screen. Use Seek Conquest → Transfer Troops to raise a field army before marching. Home castles require at least one catapult to attack. The AI automatically plays after each paid or hostile human action. There is no save/resume feature: each session is one continuous campaign, matching the Pyto game.

## Architecture

- `engine.js`: game-state model, troop accounting, battle probabilities, casualties, diplomacy, balanced Norman AI
- `app.js`: canvas rendering, touch controls, invitations, scene transitions, random-map generation, Robin Hood visits, and victory scenes
- `assets/`: original Pyto artwork and font atlas, reproduced with permission review pending
- `tests/`: Node's built-in test runner

Run tests with `npm test` (Node 20+). The browser engine uses its own seeded PRNG, not Python's Mersenne Twister, so outcomes are compared by rule invariants, not identical random sequences.

## Validation status

The engine passed automated tests over thousands of simulated AI turns, three difficulty levels, core troop accounting, leadership changes and siege restrictions. Automated graphical interaction was not verified in an iOS browser during creation. This is an initial browser port, not a line-for-line reproduction of every Pyto animation. No browser audio is included.

## Copyright

The strategy systems have been implemented for this project. The image collection includes assets related to Cinemaware's *Defender of the Crown* and should undergo a rights/permission review before public release. Code and artwork should not be assumed to share licensing.

## Hosting and repository

This is the standalone **Crown** repository. The full browser game (including `index.html`, `app.js`, `engine.js`, `assets/`, and `tests/`) lives at the root.

To publish via GitHub Pages, open [Settings → Pages](https://github.com/rustinterry2/Crown/settings/pages), choose **Deploy from a branch**, branch **main** and folder **/(root)**, then save. After GitHub deploys it, the project URL should be `https://rustinterry2.github.io/Crown/`.

The legacy homepage-hosted copy remains at `https://rustinterry2.github.io/crown/` until the new Pages deployment is verified. The homepage project link should only be updated after verifying the new address.

## Recent browser parity fixes

- Disabled saves and extraneous footer controls
- Tiny black Option B horse map marker
- Damsel rescue timing matched to Pyto, with tournament events retained
- Lady Catherine's dedicated portrait rather than Robin's
- Lord-color log markers, outlined territory selection, Sherwood visits, unopposed captures, victory ending


## Install Crown on iPhone / offline play

Open the published Crown URL in Safari, choose Share → Add to Home Screen, enable Open as Web App, and launch the Home Screen icon while online. Wait for **Ready for offline play** in the installed app before testing in airplane mode. All required game files, including the exact query-versioned JavaScript modules, fonts, map data and illustrations, are precached. Uploaded images are processed locally as before. No campaign save/resume was added.

For future releases, update `sw.js`: increment the cache version and update the precache resource URLs whenever `index.html`, module imports, the asset manifest or art dependencies change. The worker installs the new complete cache in the background and activates when old game clients close, avoiding a mid-campaign reload. Keep `manifest.webmanifest` scope relative to this repository. No other GitHub Pages project should share this worker scope. Offline storage is subject to browser/iOS eviction.
