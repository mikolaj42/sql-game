# Report Due Yesterday: project guide

A gamified SQL-learning web game. The player is a junior data analyst, the boss sends report requests, and the player writes SQL that runs in the browser (SQLite via sql.js).
Live site (GitHub Pages): https://mikolaj42.github.io/sql-game/ · Repo: `sql-game`.

## About the owner
- Not a programmer. Works on a Mac with VS Code and git, tests on an iPhone.
- Talks in Polish: explain in Polish, keep code, UI text and comments in English.
- Always say which files changed and give the exact git commands (`git add .`, `git commit -m "..."`, `git push`).
- Plans to offer a paid version later. Keep free and premium content separable.

## Stack (no build step)
Plain HTML, CSS and JavaScript. Libraries come from CDNs with pinned versions: sql.js 1.8.0 (SQLite about 3.39), CodeMirror 5.65.16, supabase-js 2.45.4.
Hosting is GitHub Pages: deploying means `git push`, live after 1-2 minutes (hard refresh with Cmd+Shift+R).

## Files
- `index.html`: UI and all game logic (one file, scripts at the bottom). Section comments like `// --- career mode ---` mark the parts.
- `tasks.js`: the three databases (`DB_SCRIPT` shop, `HR_SCRIPT`, `LIB_SCRIPT`), `TASKS`, `TOPICS`, `SCHEMAS`.
- `library.js`: the Library mode content (`LIBRARY` entries, `LIB_CATS`): commands, clauses, operators and functions with a definition, syntax, live examples, a tip, related entries and an optional link to a Career lesson.
- `exercises.js`: extra exercise types used inside Career projects: `gap` (fill blanks of a template from a word bank) and `bug` (editor starts with a broken query). Also strict JSON-style data.
- `config.js`: Supabase URL and the public anon key (safe to commit; never commit a `service_role` key).
- `sw.js`, `manifest.webmanifest`, icons, `logo-*.png`: offline mode and home-screen app (PWA).
- `supabase_setup.sql`, `supabase_usernames.sql`, `supabase_settings.sql` (username changes, once per 14 days), `ACCOUNTS_SETUP.md`: database tables for cloud progress and for unique usernames, plus the setup steps (Google login too). Run the SQL files in that order (`supabase_setup.sql`, `supabase_usernames.sql`, `supabase_admins.sql`).
- `tools/validate_content.py`: content checker. Run it after every change to tasks or exercises.

## Login required
- When `config.js` has a Supabase URL and anon key, the page gets the class `gate` (script in `<head>`) and the game cannot be played without logging in: splash, then the login/register screen (`#auth`), then the home screen (`#intro`). Classes `authchecked` and `authed` on `<html>` drive what is visible (see the CSS block "splash and login").
- With empty keys there is no gate and the game runs as a guest. Use this for quick local tests.
- The gate is only a UI gate: everything runs in the browser, so a technical user can bypass it. Anything that must be protected (paid content, leaderboards) needs server-side checks.
- Usernames: unique, case-insensitive, 3-20 characters of letters, digits and `_`. Uniqueness is enforced in the database (unique index on `lower(username)`), the form only gives early feedback via the `username_available` function. Email sign-ups send the name in the sign-up metadata and a trigger creates the profile. Accounts without a profile (Google, older accounts) get the unskippable `#usernameDlg` after login. The name cannot be changed yet.
- The Google button is hidden in the home-screen app (`html.standalone`); email and password works there.

## Modes
- The look and layout are called **the board** ("Plansza", chosen by the owner in December 2026; the mockups are in `.impeccable/mocks/`, not in git). One thing on screen at a time, see "Layout".
- **Career** is the home screen: the boss's next request in large type (`#hLine`), one main button (`#hGo`) and the board with one field per chapter (`#hTrack`, `renderBoard()`): done fields are mint, the current one is white with a blue outline. The pawn was removed on the owner's request. There is no separate list of projects any more.
- **Library**: a searchable reference of SQL commands and functions.
- **Freeplay** (internal mode id `classic`, function `startFreeplay`): random tasks by difficulty, pay (balance), awards, daily task. Locked until every Career chapter is finished (`freeplayOpen()`, `careerFinished()`; admin mode opens it); pressing it while locked shows a notice (`toast()`). Difficulties unlock by solving tasks, databases unlock by balance (`LEVEL_LOCK`, `UNLOCK`). The difficulty **Random** serves any question of any difficulty and is unlocked at exactly the same moment as Senior (`lockFor`, `isLevelUnlocked`). It has no task of the day, and it is also available in Endless.
- **Endless**: timed run, one mistake ends it. Does not pay into the account. Level and time are chosen in the `#endlessSetup` dialog.
- **Admin mode** (a switch in Account & settings, `#adminToggle`) bypasses every lock and accepts every submission in Freeplay, Career and Endless without looking at the query (empty editor and empty gaps included; the win message says so). Use it to test. With accounts configured it is visible only to emails listed in the `admins` table (`supabase_admins.sql`), checked with the `is_admin()` function after login. Without keys (local development) it is always visible. It only skips client-side locks, so real protection of paid content still needs server-side checks.

## Layout
- `#app` is one box as tall as the visible area on every screen size; the page never scrolls, panes inside it do. One view at a time: `resetViews("home" | "chapter" | "library" | "play")` shows it and sets `body[data-view]`.
- Logo: the original database-with-clock logo, brought back by the owner in the sky colours. It is an inline SVG (`#logoArt` in `index.html`, class `logo`) that takes `--on`, `--logo` and `--actink`, so it follows the theme. `logo-*.png` and the icons are pictures of the same drawing.
- Header: logo (back to the board), the four modes (`#modes`), day streak flame, balance (`#moneyBtn`, opens the progress dialog `#trophies`: savings goals, daily goal, skills, awards), settings (`#settingsBtn`). Up to 820px the modes are a bar at the bottom. While playing, the header is replaced by `.playtop`: leave button, then progress segments (Career), level and daily task (Freeplay) or the timer (Endless), then the balance.
- Colours: "Niebo" (sky), chosen by the owner in December 2026 with calm accents: no yellow or orange (only the streak flame keeps its fire colours). All colours are tokens at the top of the stylesheet, light and dark; the roles are in `DESIGN.md`. The board is light in light mode, so text on it uses `--on` (dark), and `body.win` switches `--on` to white.
- Requests look like messages from the boss: her face, her name and a white bubble (`.say`, `.bubble`), on the home screen and while playing. `nextTask()` shows her typing (`#taskTyping`) for 0.9 s (0.5 s in Endless, where the timer starts only when the message is there); `#taskGhost` is a hidden copy that keeps the space.
- Motion: `slideViews()` slides a screen up over the last one when you go deeper (home, then chapter or library, then play) and slides it back down when you leave; dialogs also come from the bottom. The new request comes on a new sheet (`.newsheet`), the balance counts up (`countMoney`), a wrong answer shakes the editor. Everything is skipped with reduced motion (`calm()`); keep that for new animations.
- Sounds ("Plansza" set, chosen by the owner; the other three sets are in `.impeccable/mocks/sounds.html`): `sound(name)` plays one of the 9 in `BOARD_SOUNDS` (press, tap, typing, message, right, money, wrong, chapter, tick), synthesized with Web Audio, no files. `level` holds measured gains, so re-measure when a sound changes. Screens and dialogs slide silently (the owner removed the card sounds); do not add them back. Buttons are connected in the pointerdown listener, the end of a chapter and of an Endless run in the dialog observer. One switch in Account & settings turns everything off.
- Playing (`#work`): the request (`#taskText`) on the blue board, the editor on the white mat, a table or the result below it, and one bar of actions with the status line. There is no chat: hints and the answer go to `#helpNote`, messages to `#status`, short notices to `toast()`.
- "Look inside a table" (`renderPeek`, `openTable`): one button per table, one open table at a time in the place of the result. The table the request is about is open from the start (`firstTable`).
- A correct answer calls `showWin()`: `body.win` turns the board green, the pay and any news (goals, awards, unlocks) are listed in the bar, and one button (`#next`) leads on. In Career it goes straight to the next request.
- "Show answer" appears in Career only after the hint was used.

## Rules and gotchas
- Answers are compared by **result**, not by query text (`check()`); column names are ignored, numbers are rounded to 2 decimals. Tasks with `ordered: true` need a sort key without ties, or the check is unfair.
- Every solution must run on the browser's SQLite (about 3.39), not only on newer versions.
- Gap and bug exercises are checked by **result** too. A gap must accept exactly one combination of its word bank (the validator brute-forces this), a bug starter must really be broken. Exercises are not in `TASKS`, so Freeplay, Endless and the skill map never see them.
- Bank account (replaced player levels and XP): every correct query pays into the account. Internally the balance is still `points` (saved and synced as before); on screen 1 point = $10 (`RATE`, `cash(points)`). Savings goals (`SAVINGS`, thresholds in points: 50, 150, 300, 500, 750, 1050, 1400, 1800, 2250, 5000) replace levels; `goalsReached`, `nextSaving`, and `savingsNote()` writes the "Savings goal reached" message. The savings goals are shown in the progress dialog (`renderTrophies()`); the header shows only the balance. The database unlocks (`UNLOCK`: HR 50, Library 150) match the first two goals on purpose, so change both together. Award ids `promo`, `lvl5`, `lvl10` are kept (saved progress) but now mean 1, 4 and 9 goals reached. The word "difficulty" always means Intern/Analyst/Senior (`LEVEL_NAMES`); there are no player levels any more.
- Career and Freeplay pay into the same account (`addPoints`), so savings goals and database thresholds (`UNLOCK`) react to Career pay too. Re-tune them if the path feels too fast.
- Progress is keyed by `tid(task)` = hash of database plus task text. Editing a task's text resets that task for existing players. `id` is the stable name used by `career.js`.
- Progress lives in `localStorage` key `sqlgame` and syncs to Supabase table `progress` by merging (max and union, see `mergeData`). A new stat field must be added in three places: the defaults (two spots), `mergeData`.
- `sw.js`: bump `VERSION` when cached files change and add new files to `SHELL`, otherwise phones keep the old version.
- The stylesheet was rewritten for the board: change the rule where it is defined, do not add overrides at the end. The only override blocks are the phone, narrow and short-window media queries.
- Login with Google is hidden in the home-screen app (iOS keeps its storage separate); email and password works there.

## Phone layout (max-width 820px)
- `--vvh` and `--vvtop` are set from `visualViewport` in `updateVV()` on touch screens only, so `#app` shrinks above the iOS keyboard.
- No tabs: the request, the editor, the table buttons and the result are one pane (`#mat`) that scrolls. Run puts the keyboard away and scrolls to the result.
- While typing (`body.typing`, set when the editor is focused on a touch screen) the top bar is hidden and the quick-symbols bar (`.keys`) is the last row of `#app`, directly above the keyboard, on phones and iPads alike. Hint and Skip hide on phones until the keyboard is down. The symbols are plain characters without boxes, and text fields show focus with a slightly deeper tint, never with a frame (the owner's request). The suggestion list shows three rows there, so it does not cover Run and Submit.
- Board fields show only their numbers. Dialogs are bottom sheets. `isPhone()` uses the same 820px limit as the CSS.
- Not verified on a real iPhone yet, so test there after changes.

## Career (story mode)
- Content lives in `career.js` (loaded before the main script, listed in `sw.js` SHELL): `PROJECTS` (11 chapters), `CONCEPTS` (37 lessons with a live example each), `CAREER_TASKS` (7 extra tasks, ids `cx-..`). Item fields: `t` checklist line, `c` lesson id (shown once, before the first task that needs it), `k` task id (TASKS, EXERCISES or CAREER_TASKS), `d` difficulty 1-5, `b` what the boss says.
- Rules the validator enforces (`python3 tools/validate_career.py`, run it after every change of `career.js`): every task exists, no task is used twice, difficulty never falls inside a project, every lesson is used exactly once, every lesson example and custom task runs and returns rows, a project starts with a lesson. Keep the order of concepts equal to the order in which SQL is taught.
- Progress is in `stats.career = { done: { "<projectId>:<taskId>": 1 }, seen: { "<conceptId>": 1 } }` (merged as a union across devices in `mergeData`). A project is open when the previous one is finished (admin mode opens everything); inside a project the lines are done in order.
- Pay: the task's points (x $10) the first time (x0.7 after a mistake, half with a hint, x0.3 after "Show answer"), a quarter for repeats (Freeplay too), plus `bonus` when the project is finished. Finished projects give awards (`proj_<id>`). Solving also calls `recordSolve`, so Freeplay unlocks and awards still count.
- Tasks with `names: true` also compare the column names (used for AS lessons): `check(user, expected, ordered, names)`.
- Mode id is `career`; the engine is the block "career mode" in `index.html` (`showReport`, `showConcept`, `startItem`, `beginItem`, `careerSubmit`). Freeplay's internal id is still `classic` / `startFreeplay`.

## Account and settings
- There is no profile menu: the balance in the header opens the progress dialog, the gear opens Account & settings. Dark mode, sounds, admin mode and signing out are only in Account & settings.
- "Account & settings" (`#account`) works with or without an accounts service: Profile block (username change through the RPC `change_username`, or `set_username` when there is no username yet; email; password change through `auth.updateUser`, hidden for Google accounts), Preferences (daily XP goal, dark mode), Account block (sync status, sign out, delete). The server side of username changes is `supabase_settings.sql`; without it the game shows "not available yet".

## Progress belongs to one account
- The local copy (`localStorage` key `sqlgame`) carries `owner` = the user id it belongs to (`progressOwner`). On `SIGNED_IN` / `INITIAL_SESSION`, `claimLocalProgress()` keeps the local copy only when the owner equals the signed-in user (offline progress is then merged with the saved copy); for any other account, or when the owner is unknown, it starts from defaults (`freshProgress()`) and takes the saved copy. Never merge local progress into an account without checking the owner: that was the bug that mixed progress between accounts.
- "Reset progress" (Account & settings) overwrites the saved copy with defaults (`doResetProgress`); `resetting` stops `syncNow` during that.

## Library
- Content: `library.js` (loaded before the main script, listed in `sw.js` SHELL). Entry: name `n`, category `c`, definition `d`, syntax `s`, examples `x` (`[sql, note]`), options `g` tip, `r` related entry names, `l` Career lesson id, `b` database (shop/hr/lib), `live:false` for statements that change data (shown, never run). Examples run live on the sample databases; keep to syntax that SQLite 3.39 understands.
- Search shows one list ordered by relevance (name match first); without a search the list is grouped by category. The detail view has a Copy button per example, "See also" chips and a button that opens the full Career lesson.
- The old Path mode is gone: no `path.js`, no lesson map, no stars. The daily earnings goal is chosen only in Account & settings; the progress dialog shows it.
- `validate_library.py` checks unique names, categories, related entries, lesson links and that every live example runs and returns rows.

## Wide screens
- Side gutters are `--gut`, the playing column is `--col` (both `clamp()`). Do not add fixed `max-width` values to page-level containers.
- `#careerView` (one chapter) is two columns on desktop: the boss on the board, the list of requests on the mat; on phones they are stacked. The library shows the list first and the entry after a tap on phones (class `open` on `#lib`).

## Testing
- `python3 tools/validate_content.py` for tasks and exercises, `python3 tools/validate_career.py` for Career, `python3 tools/validate_library.py` for the Library. Run the one that matches after every content change.
- `/check` (in Claude Code) runs the three validators, the service-worker shell check and the browser tests.
- Browser tests (Playwright) live in `tests/`: `game.spec.js` plays the game as a new guest on desktop Chrome and on an iPhone 13 (WebKit): home and board, Freeplay lock, a Career lesson with a wrong and a right answer (money is paid only for the right one), the end of a chapter, hint and answer, reload keeps progress, Run and table buttons, Freeplay via admin mode, Library search, an Endless run, settings, progress dialog, the page never scrolls, requests as messages, sliding screens, reduced motion and sounds. Run: `cd tests && npm test` (about 20 s; needs internet for the CDN libraries). First time on a new computer: `cd tests && npm install && npx playwright install chromium webkit`. `tests/serve.py` serves the game with empty Supabase keys and without the service worker. Failures leave screenshots and traces in `tests/results/` (`npm run report` opens the report). Add a test when you add a feature; the tests reach into game globals (`cm`, `current`, `points`, `solutionOf`), so renaming those needs the tests updated.
- Open with Live Server (port 5500) on the Mac, and the live site on the iPhone.
- Phone layout is under `@media (max-width:820px)`.

## iOS app (Capacitor, paused)
- Paused by the owner again on 26 December 2026: do not work on it unless asked. It was meant as a private app, only for the owner's iPhone. State: it has the board look and runs in the simulator; this version was never installed on the phone, because Developer Mode was off there (the owner has to turn it on). `app/` exists only on the owner's Mac and is in `.gitignore`: committing it broke GitHub Pages (a symlink in `app/ios/App/CapApp-SPM/symlinks` points into `app/node_modules`, which is not in the repo). Keep it out of the published site.
- `app/` wraps the game in a native iOS app with Capacitor. `app/build_www.py` copies the game into `app/www` and swaps every CDN library and the Google fonts for local copies from `app/node_modules` (the app works offline), removes the service worker, adds the classes `standalone native` (Google sign-in hidden), points e-mail links (sign-up, password reset) at the website, and changes the sign-in note. It stops with an error when the website text it replaces has changed: update `REPLACE` there.
- Install or refresh on the iPhone (cable, phone unlocked): `cd app && npm run phone` (`install_iphone.py`: copies the game, builds, signs, installs). Only copying the game: `npm run build`. Xcode: `npm run open`. First time on a new computer: `cd app && npm install`.
- Xcode project: `app/ios/App/App.xcodeproj`, bundle id `com.reportdueyesterday.app`. Icon and launch screen are made by `swift tools/make_images.swift` (run in `app/`) from `icon-512.png`, `logo-light.png` and `logo-dark.png` (light and dark launch screen in the board colours; `CapacitorView.swift` has the same colours, so change them together with `--ground`). The clock and battery follow the game's theme (`syncStatusBar`, added by `build_www.py`).
- Installed on the owner's iPhone with a free Apple ID (route A): the app stops opening after 7 days and must be installed again with `npm run phone` (the progress stays). Apple gives the signing profile only while the phone is connected. TestFlight/App Store needs the paid Apple Developer Program, Sign in with Apple (if Google sign-in is offered in the app), a privacy policy URL and in-app purchases for paid content.

## Roadmap (agreed direction: Duolingo-style)
1. Done: Career with lessons, Library, bank account with savings goals, daily goal, awards, accounts, phone layout, PWA.
2. Next: more exercise types (done: gap and bug; to do: multiple choice and ordering blocks), task generators, more databases and units, spaced repetition of mistakes.
3. Then: streak freeze, missions, coins and shop, spaced repetition of mistakes.
4. Later: leagues and friends (needs server-side checks), split `index.html` into modules with a bundler, App Store and Google Play via a wrapper (Sign in with Apple needed), payments for the premium units (`premium: true` in `career.js`, `hasPremium()` in `index.html`).
5. Before a public launch: privacy policy and terms (the site collects emails).

## Working in Claude Code
- The owner is not a programmer: explain in plain Polish, give deploy steps, say what was only tested in simulation and not seen on screen.
- Work directly in the repo (no more copying files). Use `/check` before committing and `/deploy` to commit and push. Bump `VERSION` in `sw.js` whenever a shell file changes.
- Still open on the owner's side: run the four `supabase_*.sql` files in Supabase, Google OAuth, Supabase Site URL/redirect URLs, test on a real iPhone, privacy policy and terms before launch. After deploying the ownership fix, accounts with mixed progress need Reset progress.
