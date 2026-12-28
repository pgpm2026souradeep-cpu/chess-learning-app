# Chess learning app: source files

This branch holds everything used to make the app. The finished website is on the `main` branch, and GitHub Pages publishes only that branch.

| Folder | What is in it |
| --- | --- |
| `chess-trainer` | The app itself: pages, lessons, puzzles, coach, engine and styles. Make changes here. |
| `chess-website-build` | `build.py`, which turns the app into the website, plus the login, offline and icon files. Its README explains the steps. |
| `chess-trainer-build` | Tests, the sources of the course lessons, and notes on the lesson format. |

## Update the website
1. Change the files in `chess-trainer` or `chess-website-build/assets`.
2. Run `python3 build.py` inside `chess-website-build`. It writes the finished site to a new `chess-website` folder.
3. Copy that folder's contents, except `_headers`, to the `main` branch and push.

The tests use Playwright and Google Chrome. Some have folder paths from the computer they were written on, so change those paths before you run them.

## Settings
`chess-website-build/cloud-config.json` holds the public Firebase web settings, which every visitor's browser also receives. The database rules in `chess-website-build/cloud-src/firestore.rules` protect people's data. Never add a service account file, a private key or a password here.

## Credits and licences
See the README on the `main` branch and the app's About page. No licence has been chosen yet for the app's own code.
