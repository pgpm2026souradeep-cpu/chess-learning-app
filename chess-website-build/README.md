# Putting the chess app on its own website

`chess-website/` is the finished website and `chess-website.zip` is the same thing in one file. It needs no server program or database, so any host for static files works.

## Netlify (fewest steps)
1. Sign up or log in at https://app.netlify.com and open https://app.netlify.com/drop
2. Drag `chess-website.zip` onto the page.
3. Open the address ending in netlify.app. New apps start private: only you can open them until you change the visibility to public.
4. To update later: open the project, and drag the new zip under Production deploys.

## Cloudflare Pages
1. In the Cloudflare dashboard open Workers & Pages, then Create application, Get started, Drag and drop your files.
2. Enter a project name, drag in `chess-website.zip`, then Deploy site.
3. To update later: Create a new deployment.

Steps checked against both companies' help pages on 2026-12-28. Menus and free limits change, so check them when you sign up.

## GitHub Pages
Copy everything in `chess-website/` except `_headers` to the top of the repository, add an empty `.nojekyll` file, push to `main`, then Settings, Pages, Deploy from a branch, `main`, `/ (root)`. GitHub ignores `_headers`, so the page carries the same security rules in a meta tag. Tested locally under a `/chess-learning-app/` address on 2026-12-28.

## After it is online, check these
- My games: type a Lichess or Chess.com username once. The account is then linked, and new finished games come in when the app opens.
- Engine: a best move appears within a few seconds.
- On a phone: add it to the home screen, turn on flight mode and open it.
- To bring progress over from claude.ai: Today, Move or erase my progress, copy the code there and restore it on the new site. Imported games and the coach's notes are not in the code.

## Licences
Stockfish (GPL-3.0) is included unchanged with its licence and a link to its source. The lettering is under the SIL Open Font License. No licence has been chosen for the app's own code yet.

## Rebuilding
Change the source in `chess-trainer/`, then run `python3 -I chess-website-build/build.py`. Never edit `chess-website/` by hand, because the build replaces it.

## Optional accounts (Google sign-in and progress sync)
- `assets/cloud.js` is the code, `assets/cloud-sdk.js` the Firebase parts it uses. Both are left out of the site unless `cloud-config.json` exists next to `build.py`: `{"firebase": {apiKey, authDomain, projectId, appId}, "hosts": ["pgpm2026souradeep-cpu.github.io"]}`. These are public web settings. Never put a private key or service account there.
- `cloud-src/firestore.rules` must be the rules published in the Firebase console.
- Rebuild the SDK file: `npm i firebase@13.5.1 esbuild`, then `npx esbuild sdk.js --bundle --minify --format=iife --global-name=CloudSDK --target=es2020 --outfile=../assets/cloud-sdk.js`.
- Tests: `test-rules.mjs`, `test-merge.mjs`, `test-two-devices.js` (paths at the top need adjusting). They use the Firebase emulators with `practice-config.json` as `cloud-config.json`, on a copy, never on the live site.
