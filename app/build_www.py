"""Builds app/www, the copy of the game that goes inside the iOS app.

The website loads its libraries and fonts from CDNs. The app gets local copies instead
(from app/node_modules), so it starts fast and works without internet.
Other differences from the website:
  - no service worker (the app already has every file on the phone)
  - the page gets the classes "standalone native", like the home-screen app,
    so Google sign-in is hidden (it does not work inside the app either)
Run from the app folder: python3 build_www.py   (npm run build also syncs Xcode)
"""
import os, re, shutil

APP = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(APP)
WWW = os.path.join(APP, "www")
NM = os.path.join(APP, "node_modules")

GAME_FILES = ["index.html", "tasks.js", "career.js", "library.js", "exercises.js", "config.js",
              "manifest.webmanifest", "apple-touch-icon.png", "favicon-64.png", "icon-192.png",
              "icon-512.png", "icon-maskable-512.png", "logo-dark.png", "logo-light.png"]

VENDOR = {   # local file in www/vendor  <-  file in node_modules
    "sql-wasm.js": "sql.js/dist/sql-wasm.js",
    "sql-wasm.wasm": "sql.js/dist/sql-wasm.wasm",
    "codemirror.css": "codemirror/lib/codemirror.css",
    "codemirror.js": "codemirror/lib/codemirror.js",
    "show-hint.css": "codemirror/addon/hint/show-hint.css",
    "show-hint.js": "codemirror/addon/hint/show-hint.js",
    "sql-hint.js": "codemirror/addon/hint/sql-hint.js",
    "sql-mode.js": "codemirror/mode/sql/sql.js",
    "matchbrackets.js": "codemirror/addon/edit/matchbrackets.js",
    "closebrackets.js": "codemirror/addon/edit/closebrackets.js",
    "placeholder.js": "codemirror/addon/display/placeholder.js",
    "supabase.js": "@supabase/supabase-js/dist/umd/supabase.js",
    "Geist-Variable.woff2": "geist/dist/fonts/geist-sans/Geist-Variable.woff2",
    "GeistMono-Variable.woff2": "geist/dist/fonts/geist-mono/GeistMono-Variable.woff2",
}

FONTS_CSS = """@font-face{font-family:'Geist';src:url('Geist-Variable.woff2') format('woff2');font-weight:100 900;font-display:swap}
@font-face{font-family:'Geist Mono';src:url('GeistMono-Variable.woff2') format('woff2');font-weight:100 900;font-display:swap}
"""

SITE = "https://mikolaj42.github.io/sql-game/"

CM = "https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.16/"
REPLACE = [   # (exact text on the website, text in the app); each must be found exactly once
    ('<link rel="preconnect" href="https://fonts.googleapis.com">\n', ""),
    ('<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700;800&family=Geist+Mono:wght@400;500;600;700&display=swap" rel="stylesheet">',
     '<link rel="stylesheet" href="vendor/fonts.css">'),
    ('https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.8.0/sql-wasm.js', "vendor/sql-wasm.js"),
    (CM + "codemirror.min.css", "vendor/codemirror.css"),
    (CM + "addon/hint/show-hint.min.css", "vendor/show-hint.css"),
    (CM + "codemirror.min.js", "vendor/codemirror.js"),
    (CM + "mode/sql/sql.min.js", "vendor/sql-mode.js"),
    (CM + "addon/hint/show-hint.min.js", "vendor/show-hint.js"),
    (CM + "addon/hint/sql-hint.min.js", "vendor/sql-hint.js"),
    (CM + "addon/edit/matchbrackets.min.js", "vendor/matchbrackets.js"),
    (CM + "addon/edit/closebrackets.min.js", "vendor/closebrackets.js"),
    (CM + "addon/display/placeholder.min.js", "vendor/placeholder.js"),
    ("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js", "vendor/supabase.js"),
    ("locateFile: f => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.8.0/${f}`", "locateFile: f => `vendor/${f}`"),
    ('<script>if(navigator.standalone===true||(window.matchMedia&&matchMedia("(display-mode: standalone)").matches))document.documentElement.classList.add("standalone")</script>',
     '<script>document.documentElement.classList.add("standalone","native")</script>'),
    ("Google sign-in works in the browser. In the home screen app, use your email and password.",
     "Google sign-in works on the website. In the app, use your email and password."),
]


def main():
    if os.path.isdir(WWW):
        shutil.rmtree(WWW)
    os.makedirs(os.path.join(WWW, "vendor"))
    for f in GAME_FILES:
        shutil.copy2(os.path.join(ROOT, f), os.path.join(WWW, f))
    for dst, src in VENDOR.items():
        shutil.copy2(os.path.join(NM, src), os.path.join(WWW, "vendor", dst))
    with open(os.path.join(WWW, "vendor", "fonts.css"), "w") as fh:
        fh.write(FONTS_CSS)

    path = os.path.join(WWW, "index.html")
    html = open(path, encoding="utf-8").read()
    for old, new in REPLACE:
        n = html.count(old)
        if n != 1:
            raise SystemExit(f"build_www.py: expected this text once in index.html, found {n} times:\n  {old[:120]}\n"
                             "The website changed; update REPLACE in app/build_www.py.")
        html = html.replace(old, new)
    # e-mail links (confirm sign-up, reset password) must open the website: the app's own
    # address (capacitor://localhost) means nothing outside the app
    html, n = re.subn(r"location\.origin \+ location\.pathname", f'"{SITE}"', html)
    if n != 3:
        raise SystemExit(f"build_www.py: expected 3 redirect addresses in index.html, found {n}; update the pattern.")
    # no service worker inside the app
    html, n = re.subn(r'if\(typeof navigator!=="undefined" && "serviceWorker" in navigator.*?\n.*?navigator\.serviceWorker\.register\("sw\.js"\).*?\n', "", html)
    if n != 1:
        raise SystemExit("build_www.py: could not remove the service worker registration; update the pattern.")
    left = re.findall(r'https://(?:cdnjs|cdn\.jsdelivr|fonts\.g)[^"\'` )]*', html)
    if left:
        raise SystemExit("build_www.py: these CDN links are still in the app copy:\n  " + "\n  ".join(left))
    open(path, "w", encoding="utf-8").write(html)
    print(f"www built: {len(GAME_FILES)} game files, {len(VENDOR) + 1} local library files")


if __name__ == "__main__":
    main()
