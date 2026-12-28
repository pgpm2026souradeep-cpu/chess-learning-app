#!/usr/bin/env python3
"""Makes the website version of the chess app from the same source files.
Run: python3 -I build.py   Result: ../chess-website/ (upload this folder) and ../chess-website.zip"""
import base64, hashlib, json, os, re, shutil, sys, zipfile
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
SRC, OUT, A = f'{ROOT}/chess-trainer', f'{ROOT}/chess-website', f'{HERE}/assets'
FILES = ['app.js', 'bot.js', 'chess.js', 'coach.js', 'course.js', 'data.js', 'engine.js', 'facts.js', 'lessons2.js', 'look.js', 'openings.json', 'pieces.js', 'puzzles.json', 'stockfish-license.txt', 'sync.js', 'stockfish.js', 'stockfish.wasm', 'teach.js']
html = open(f'{SRC}/index.html', encoding='utf-8').read()
# cloud-config.json holds the public Firebase web settings and the web addresses where sign-in is offered. Without it the site has no accounts.
CLOUD = json.load(open(f'{HERE}/cloud-config.json')) if os.path.exists(f'{HERE}/cloud-config.json') else None
EMAIL = bool(CLOUD and CLOUD.get('email'))
PRIVACY = f'''<section><h2>If you create an account</h2><p>An account is optional. It lets your progress follow you between devices.</p><ul><li>{"If you use an email address and password, the app saves your email address. Your password goes straight to Google Firebase, which keeps it scrambled. The person who runs this app cannot see it." if EMAIL else "You log in with Google."}</li><li>If you continue with Google, Google tells this app your name, email address and the link to your profile picture. The app never sees your Google password.</li><li>These things are saved online: the lessons you finished, your puzzle score and which puzzles you solved, your training days, your coach's notes with the positions and player names from the games it studied, and the Chess.com and Lichess usernames you linked. Your full list of imported games stays on each device.</li><li>They are kept in Google Firebase, a service that stores data for apps. Your progress is stored in Mumbai, India. Other learners cannot see it. The person who runs this app can see the list of accounts and what is saved, because they look after the database. Google handles it under the <a href="https://firebase.google.com/support/privacy">Firebase privacy terms</a>.</li><li>You can delete your account and the online copy at any time: press Account at the top, then Delete my account.</li><li>Google is contacted only when you open the login window, or if you logged in here before.</li></ul></section>
 '''
def swap(pattern, new, n=1):
    global html
    html, k = re.subn(pattern, lambda m: new, html, flags=re.S)
    if k != n: sys.exit(f'expected {n} match(es), got {k}: {pattern}')
DESC = 'Learn chess step by step: a course with quizzes, guided openings, puzzles, a calculation teacher, a personal coach for your own games, and the Stockfish engine. ' + ('Free, and no account is needed.' if CLOUD else 'Free, with no sign-up.')
swap(r'<html lang="en">', '<html lang="en" data-site="own"' + (' data-cloud="on"' if CLOUD else '') + '>')
swap(r'<meta name="claude:search"[^>]*>', f'<meta name="description" content="{DESC}">\n<meta property="og:title" content="Chess learning app">\n<meta property="og:description" content="{DESC}">\n<meta property="og:type" content="website">\n<meta name="theme-color" content="#2449c6">\n<link rel="manifest" href="manifest.webmanifest">\n<link rel="icon" type="image/png" href="icon-192.png">\n<link rel="apple-touch-icon" href="icon-apple.png">')
swap(r'<link rel="stylesheet" href="https://fonts.googleapis.com[^>]*>\n', '')
swap(r'<style>\n', "<style>\n@media(max-width:400px){header{column-gap:6px!important}.brand{font-size:17px!important;gap:6px!important}}#fresh{position:fixed;z-index:30;left:50%;bottom:16px;transform:translateX(-50%);display:flex;gap:14px;align-items:center;width:max-content;max-width:calc(100vw - 32px);box-sizing:border-box;padding:10px 12px 10px 18px;border-radius:10px;background:#0d1330;color:#fff;box-shadow:0 6px 24px rgb(0 0 0/.35)}\n@font-face{font-family:'Schibsted Grotesk';src:url(font.woff2) format('woff2');font-weight:400 900;font-display:swap}\n@font-face{font-family:'Schibsted Grotesk';src:url(font-ext.woff2) format('woff2');font-weight:400 900;font-display:swap;unicode-range:U+0100-02BA,U+1E00-1E9F,U+2C60-2C7F,U+A720-A7FF}\n")
swap(r'The app is hosted on claude\.ai and loads its lettering from Google Fonts, and those services have their own privacy rules\.', 'The company that hosts this website may keep short technical records of visits, such as your internet address, under its own privacy rules.')
swap(r'Lettering: Schibsted Grotesk from Google Fonts\.', 'Lettering: Schibsted Grotesk, copyright 2023 The Schibsted-Grotesk Project Authors, under the <a href="font-license.txt">SIL Open Font License 1.1</a>.')
swap(r'(?=<section><h2>Privacy</h2>)', '<section><h2>Put it on your phone</h2><p>On an iPhone, open this page in Safari, press Share, then Add to Home Screen. On Android, open it in Chrome, open the menu, then choose Install app or Add to Home screen. After the first visit it also opens without a connection. Fetching your games still needs one.</p></section>\n ')
swap(r'<script src="app\.js"></script>', '<script src="app.js"></script>\n<script src="site.js"></script>')
if CLOUD:
    swap(r'(?=</head>)' if '</head>' in html else r'(?=<header>)', '<link rel="stylesheet" href="cloud.css">\n')
    swap(r'<script src="site\.js"></script>', '<script src="cloud.js"></script>\n<script src="site.js"></script>')
    swap(r'There is no sign-up\. This app has no advertising or tracking of its own, and does not send your progress anywhere\. Your progress,', 'You do not need an account. This app has no advertising or tracking of its own. Without an account, your progress is not sent anywhere. Your progress,')
    swap(r'(?=<section><h2>How far to trust it</h2>)', PRIVACY)
    swap(r'(?=<p>This app is not made by, or connected to, Stockfish)', '<p>Accounts: <a href="https://github.com/firebase/firebase-js-sdk">Firebase JavaScript SDK</a> 13.5.1, copyright Google LLC, under the <a href="https://www.apache.org/licenses/LICENSE-2.0">Apache License 2.0</a>. Only the parts needed for logging in and saving are included.</p>')
    swap(r'Your progress and games are saved in this browser only\.', 'Your progress and games are saved in this browser. If you log in, your progress is also saved online.')
used = set(re.findall(r'<script src="([^"]+)"', html))
files = [f for f in FILES if os.path.exists(f'{SRC}/{f}')]
if missing := used - set(files) - {'site.js', 'cloud.js'}: sys.exit(f'index.html loads files that do not exist: {missing}')
if os.path.isdir(OUT): shutil.rmtree(OUT)
os.makedirs(OUT)
for f in files: shutil.copyfile(f'{SRC}/{f}', f'{OUT}/{f}')
for f in os.listdir(A):
    if f != 'sw.js' and (CLOUD or not f.startswith('cloud')): shutil.copyfile(f'{A}/{f}', f'{OUT}/{f}')
if CLOUD:
    js = open(f'{A}/cloud.js', encoding='utf-8').read()
    if js.count('/*CONFIG*/null') != 1: sys.exit('cloud.js has no place for the settings')
    open(f'{OUT}/cloud.js', 'w', encoding='utf-8').write(js.replace('/*CONFIG*/null', json.dumps(CLOUD)))
json.dump({'name': 'Chess learning app', 'short_name': 'Chess', 'description': DESC, 'start_url': './', 'scope': './', 'display': 'standalone', 'background_color': '#0d1330', 'theme_color': '#2449c6',
  'icons': [{'src': 'icon-192.png', 'sizes': '192x192', 'type': 'image/png'}, {'src': 'icon-512.png', 'sizes': '512x512', 'type': 'image/png'}, {'src': 'icon-mask.png', 'sizes': '512x512', 'type': 'image/png', 'purpose': 'maskable'}]}, open(f'{OUT}/manifest.webmanifest', 'w'), indent=1)
inline = re.findall(r'<script>(.*?)</script>', html, re.S)
hashes = ' '.join("'sha256-" + base64.b64encode(hashlib.sha256(s.encode()).digest()).decode() + "'" for s in inline)
google = {k: '' for k in ('script', 'connect', 'frame')}
if CLOUD:
    google = {'script': ' https://apis.google.com', 'connect': ' https://firestore.googleapis.com https://identitytoolkit.googleapis.com https://securetoken.googleapis.com', 'frame': f"; frame-src https://{CLOUD['firebase']['authDomain']}"}
    if e := CLOUD.get('emulator'): google['connect'] += f" {e['auth']} http://127.0.0.1:{e['db']}"   # practice database, tests only
csp = f"default-src 'self'; script-src 'self' 'wasm-unsafe-eval' {hashes}{google['script']}; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self' https://lichess.org https://api.chess.com{google['connect']}{google['frame']}; worker-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'self' https://app.netlify.com"
# hosts such as GitHub Pages ignore _headers, so the page carries the same rules itself (frame-ancestors only works as a header)
swap(r'<meta charset="utf-8">', f'<meta charset="utf-8">\n<meta http-equiv="Content-Security-Policy" content="{csp.split("; frame-ancestors")[0]}">\n<meta name="referrer" content="no-referrer">')
# every script address carries its version, so that a browser never pairs a new page with a script it saved earlier
v = hashlib.sha256()
for f in sorted(os.listdir(OUT)): v.update(open(f'{OUT}/{f}', 'rb').read())
html = re.sub(r'(<script src="|<link rel="stylesheet" href=")([\w-]+\.(?:js|css))"', lambda m: f'{m[1]}{m[2]}?v={v.hexdigest()[:10]}"', html)
open(f'{OUT}/index.html', 'w', encoding='utf-8').write(html)
open(f'{OUT}/_headers', 'w').write(f'/*\n  Content-Security-Policy: {csp}\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: no-referrer\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n/sw.js\n  Cache-Control: no-cache\n/\n  Cache-Control: no-cache\n')
open(f'{OUT}/404.html', 'w').write('<!DOCTYPE html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page not found</title><body style="font:18px/1.5 system-ui;padding:12vh 24px;max-width:36em;margin:auto"><h1>This page does not exist</h1><p><a href="./">Open the chess learning app</a></p></body></html>\n')
names = sorted(f for f in os.listdir(OUT) if f not in ('_headers', '404.html'))
h = hashlib.sha256()
for f in names: h.update(open(f'{OUT}/{f}', 'rb').read())
sw = open(f'{A}/sw.js').read().replace('%VERSION%', 'chess-' + h.hexdigest()[:12]).replace('%FILES%', json.dumps(['./'] + [f for f in names if f != 'index.html']))
open(f'{OUT}/sw.js', 'w').write(sw)
z = f'{ROOT}/chess-website.zip'
with zipfile.ZipFile(z, 'w', zipfile.ZIP_DEFLATED) as q:
    for f in sorted(os.listdir(OUT)): q.write(f'{OUT}/{f}', f)
print(len(os.listdir(OUT)), 'files,', round(sum(os.path.getsize(f'{OUT}/{f}') for f in os.listdir(OUT)) / 1e6, 1), 'MB, zip', round(os.path.getsize(z) / 1e6, 1), 'MB')
