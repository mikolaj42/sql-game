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
- When `config.js` has a Supabase URL and anon key, the page gets the class `gate` (script in `<head>`) and the game cannot be played without logging in: splash, then the login/register screen (`#auth`), then the home screen with the mode cards (`#intro`). Classes `authchecked` and `authed` on `<html>` drive what is visible (see the CSS block "login required").
- With empty keys there is no gate and the game runs as a guest. Use this for quick local tests.
- The gate is only a UI gate: everything runs in the browser, so a technical user can bypass it. Anything that must be protected (paid content, leaderboards) needs server-side checks.
- Usernames: unique, case-insensitive, 3-20 characters of letters, digits and `_`. Uniqueness is enforced in the database (unique index on `lower(username)`), the form only gives early feedback via the `username_available` function. Email sign-ups send the name in the sign-up metadata and a trigger creates the profile. Accounts without a profile (Google, older accounts) get the unskippable `#usernameDlg` after login. The name cannot be changed yet.
- The Google button is hidden in the home-screen app (`html.standalone`); email and password works there.

## Modes
- **Library**: a searchable reference of SQL commands and functions. Replaced the old Path mode (guided lessons, removed). The lessons now live in Career.
- **Freeplay** (internal mode id `classic`, function `startCareer`, element `#mCareer`; it used to be called Career): random tasks by difficulty, pay (balance), awards, daily task. Locked until every Career chapter is finished (`freeplayOpen()`, `careerFinished()`; admin mode opens it). Difficulties unlock by solving tasks, databases unlock by balance (`LEVEL_LOCK`, `UNLOCK`). The difficulty **Random** serves any question of any difficulty and is unlocked at exactly the same moment as Senior (`lockFor`, `isLevelUnlocked`). It has no task of the day, and it is also available in Endless.
- **Endless**: timed run, one mistake ends it. Does not pay into the account. Level and time are chosen in the `#endlessSetup` dialog.
- The home screen (`#intro`) is a dashboard: big logo and a Settings button (`#homeSettings` -> `showAccount()`) on top; left column: one stats panel with its own tint (`--panel`: "Career account balance", day streak with a flame `#hFlame`, skills per topic, daily earnings goal progress, latest awards via `renderHomeAwards()`, "See all" opens `#trophies`); right column only the modes: a Career hero card with a map of the chapters (`#hTrack`) and progress, then Library, Freeplay and Endless cards. From 960px the stats panel is a full-height sidebar docked to the left edge with the logo on top (`.hm-side-logo`; the top-bar logo is hidden there). On narrow screens the panel comes first, then the modes. `renderMenu()` fills it, `launchMode()` starts the modes. There is no theme icon or profile icon on this screen on purpose (dark mode lives in Account & settings).
- **Admin mode** (toggle bottom right) also accepts every submission in Freeplay, Career and Endless without looking at the query (empty editor and empty gaps included; the status line says so). It is a testing aid and, like the rest of admin mode, only a client-side switch.
- **Admin mode** (toggle bottom right) bypasses every lock. Use it to test. With accounts configured it is visible only to emails listed in the `admins` table (`supabase_admins.sql`), checked with the `is_admin()` function after login. Without keys (local development) it is always visible. It is a UI convenience: it only skips client-side locks, so real protection of paid content still needs server-side checks.

## Rules and gotchas
- Answers are compared by **result**, not by query text (`check()`); column names are ignored, numbers are rounded to 2 decimals. Tasks with `ordered: true` need a sort key without ties, or the check is unfair.
- Every solution must run on the browser's SQLite (about 3.39), not only on newer versions.
- The tables panel (`#dataPanel`, and `#schemaMini` on phones via the Tables button) shows the first rows of every table of the current task's database, read live from the sql.js databases. It sits under the chat, or in a third column from 1480 px.
- Gap and bug exercises are checked by **result** too. A gap must accept exactly one combination of its word bank (the validator brute-forces this), a bug starter must really be broken. Exercises are not in `TASKS`, so Freeplay, Endless and the skill map never see them.
- Bank account (replaced player levels and XP): every correct query pays into the account. Internally the balance is still `points` (saved and synced as before); on screen 1 point = $10 (`RATE`, `cash(points)`). Savings goals (`SAVINGS`, thresholds in points: 50, 150, 300, 500, 750, 1050, 1400, 1800, 2250, 5000) replace levels; `goalsReached`, `nextSaving`, and `savingsNote()` writes the "Savings goal reached" message. The balance with the savings goals is shown on the Career board (`careerBank()`, class `.cbank`); the menu shows only the balance. The database unlocks (`UNLOCK`: HR 50, Library 150) match the first two goals on purpose, so change both together. Award ids `promo`, `lvl5`, `lvl10` are kept (saved progress) but now mean 1, 4 and 9 goals reached. The word "difficulty" always means Intern/Analyst/Senior (`LEVEL_NAMES`); there are no player levels any more.
- The logo in the header is the menu button (`#logoBtn` -> `goHome()`, which asks before abandoning a lesson).
- Career and Freeplay pay into the same account (`addPoints`), so savings goals and database thresholds (`UNLOCK`) react to Career pay too. Re-tune them if the path feels too fast.
- Progress is keyed by `tid(task)` = hash of database plus task text. Editing a task's text resets that task for existing players. `id` is the stable name used by `career.js`.
- Progress lives in `localStorage` key `sqlgame` and syncs to Supabase table `progress` by merging (max and union, see `mergeData`). A new stat field must be added in three places: the defaults (two spots), `mergeData`.
- `sw.js`: bump `VERSION` when cached files change and add new files to `SHELL`, otherwise phones keep the old version.
- CSS order matters: later rules override earlier ones. Start-screen (`#intro`) overrides are at the end of the stylesheet on purpose.
- Login with Google is hidden in the home-screen app (iOS keeps its storage separate); email and password works there.

## Phone layout (max-width 700px)
- On phones the page never scrolls. `#app` (wraps header, lesson bar, the career and library views and `main#work`) is `position:fixed` and exactly as tall as the visible area (`--vvh`, `--vvtop` are set from `visualViewport` in `updateVV()`), so it shrinks above the iOS keyboard. Panes inside scroll on their own (path map, result table, tables, boss chat).
- The workspace shows one pane at a time through tabs Query, Result, Tables, Boss (`setTab()`, `main[data-tab]`). Run switches to Result, a new exercise switches to Query, new boss messages put a dot on Boss. Hints and results are also written to `#status` because the chat is on another tab.
- While typing (`body.typing`, set when the editor is focused) the header, lesson bar and tabs are hidden and the quick-symbols bar (`.keys`, inside `main`) sits directly above the keyboard in the normal layout. On touch screens wider than 700px (iPad) the bar is `position:fixed` and positioned from `visualViewport` (`placeKeys()`).
- The login and start screens are compacted so they fit one screen. Dialogs are bottom sheets.
- Everything above is CSS in the last `@media (max-width:700px)` block plus `isPhone()` checks in JS. Desktop layout is unchanged. Not verified on a real iPhone yet, so test there after changes.

## Career (story mode)
- Content lives in `career.js` (loaded before the main script, listed in `sw.js` SHELL): `PROJECTS` (11 chapters), `CONCEPTS` (37 lessons with a live example each), `CAREER_TASKS` (7 extra tasks, ids `cx-..`). Item fields: `t` checklist line, `c` lesson id (shown once, before the first task that needs it), `k` task id (TASKS, EXERCISES or CAREER_TASKS), `d` difficulty 1-5, `b` what the boss says.
- Rules the validator enforces (`python3 tools/validate_career.py`, run it after every change of `career.js`): every task exists, no task is used twice, difficulty never falls inside a project, every lesson is used exactly once, every lesson example and custom task runs and returns rows, a project starts with a lesson. Keep the order of concepts equal to the order in which SQL is taught.
- Progress is in `stats.career = { done: { "<projectId>:<taskId>": 1 }, seen: { "<conceptId>": 1 } }` (merged as a union across devices in `mergeData`). A project is open when the previous one is finished (admin mode opens everything); inside a project the lines are done in order.
- Pay: the task's points (x $10) the first time (x0.7 after a mistake, half with a hint, x0.3 after "Show answer"), a quarter for repeats (Freeplay too), plus `bonus` when the project is finished. Finished projects give awards (`proj_<id>`). Solving also calls `recordSolve`, so Freeplay unlocks and awards still count.
- Tasks with `names: true` also compare the column names (used for AS lessons): `check(user, expected, ordered, names)`.
- Mode id is `career`; the engine is the block "career mode" in `index.html` (`showBoard`, `showReport`, `showConcept`, `startItem`, `beginItem`, `careerSubmit`). Freeplay's internal id is still `classic` / `startFreeplay`.

## Account and settings
- The profile icon is only in the header (the start screen has a Settings button instead). There is one dropdown, `#profileMenu`, opened by `toggleProfile(open)`. Its items: Home (phones only, hidden on the start screen), Progress, Account & settings, Dark mode. Signing out is only in Account & settings.
- "Account & settings" (`#account`) works with or without an accounts service: Profile block (username change through the RPC `change_username`, or `set_username` when there is no username yet; email; password change through `auth.updateUser`, hidden for Google accounts), Preferences (daily XP goal, dark mode), Account block (sync status, sign out, delete). The server side of username changes is `supabase_settings.sql`; without it the game shows "not available yet".

## Progress belongs to one account
- The local copy (`localStorage` key `sqlgame`) carries `owner` = the user id it belongs to (`progressOwner`). On `SIGNED_IN` / `INITIAL_SESSION`, `claimLocalProgress()` keeps the local copy only when the owner equals the signed-in user (offline progress is then merged with the saved copy); for any other account, or when the owner is unknown, it starts from defaults (`freshProgress()`) and takes the saved copy. Never merge local progress into an account without checking the owner: that was the bug that mixed progress between accounts.
- "Reset progress" (Account & settings) overwrites the saved copy with defaults (`doResetProgress`); `resetting` stops `syncNow` during that.

## Library
- Content: `library.js` (loaded before the main script, listed in `sw.js` SHELL). Entry: name `n`, category `c`, definition `d`, syntax `s`, examples `x` (`[sql, note]`), options `g` tip, `r` related entry names, `l` Career lesson id, `b` database (shop/hr/lib), `live:false` for statements that change data (shown, never run). Examples run live on the sample databases; keep to syntax that SQLite 3.39 understands.
- Search shows one list ordered by relevance (name match first); without a search the list is grouped by category. The detail view has a Copy button per example, "See also" chips and a button that opens the full Career lesson.
- The old Path mode is gone: no `path.js`, no lesson map, no stars. The daily earnings goal is chosen only in Account & settings; the start screen just shows the progress. Old saves with menu mode "path" open on Career.
- `validate_library.py` checks unique names, categories, related entries, lesson links and that every live example runs and returns rows.

## Wide screens
- Desktop layouts are fluid: side gutters are `--gut` (clamp of 2.6vw), content is capped only by `--wrap` (2000px), and columns use `clamp()` widths (see the block "wide screens" at the end of the stylesheet). Do not add fixed `max-width` values to page-level containers.
- Career and Library views are scroll containers on phones (`#careerView`, `#libraryView`); the library shows the list first and the entry after a tap (class `open` on `#lib`, breakpoint 900px).

## Testing
- `python3 tools/validate_content.py` for tasks and exercises, `python3 tools/validate_career.py` for Career, `python3 tools/validate_library.py` for the Library. Run the one that matches after every content change.
- `/check` (in Claude Code) runs the three validators, the service-worker shell check and the browser tests.
- Browser tests (Playwright) live in `tests/`: `game.spec.js` plays the game as a new guest on desktop Chrome and on an iPhone 13 (WebKit): menu, Freeplay lock, a Career lesson with a wrong and a right answer (money is paid only for the right one), reload keeps progress, Run, Freeplay via admin mode, Library search, Endless start, settings (daily goal, dark mode), awards dialog, phone page never scrolls. Run: `cd tests && npm test` (about 20 s; needs internet for the CDN libraries). First time on a new computer: `cd tests && npm install && npx playwright install chromium webkit`. `tests/serve.py` serves the game with empty Supabase keys and without the service worker. Failures leave screenshots and traces in `tests/results/` (`npm run report` opens the report). Add a test when you add a feature; the tests reach into game globals (`cm`, `current`, `points`, `solutionOf`), so renaming those needs the tests updated.
- Open with Live Server (port 5500) on the Mac, and the live site on the iPhone.
- Phone layout is under `@media (max-width:700px)` and `(hover:none) and (pointer:coarse)`.

## iOS app (Capacitor, paused)
- Paused by the owner. `app/` exists only on the owner's Mac and is in `.gitignore`: committing it broke GitHub Pages (a symlink in `app/ios/App/CapApp-SPM/symlinks` points into `app/node_modules`, which is not in the repo). If the app is resumed, keep it out of the published site (separate repo or branch) or remove that symlink first.
- `app/` wraps the game in a native iOS app with Capacitor. `app/build_www.py` copies the game into `app/www` and swaps every CDN library and the Google fonts for local copies from `app/node_modules` (the app works offline), removes the service worker, adds the classes `standalone native` (Google sign-in hidden), points e-mail links (sign-up, password reset) at the website, and changes the sign-in note. It stops with an error when the website text it replaces has changed: update `REPLACE` there.
- After any change to the game: `cd app && npm run build` (copies the game and syncs Xcode), then run from Xcode (`npm run open`). First time on a new computer: `cd app && npm install`.
- Xcode project: `app/ios/App/App.xcodeproj`, bundle id `com.reportdueyesterday.app`. Icon and launch screen are made by `swift tools/make_images.swift` (run in `app/`) from `icon-512.png` and `logo-light.png`.
- Installed on the owner's iPhone with a free Apple ID (route A): the app stops opening after 7 days and must be run again from Xcode. TestFlight/App Store needs the paid Apple Developer Program, Sign in with Apple (if Google sign-in is offered in the app), a privacy policy URL and in-app purchases for paid content.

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
- Ideas offered, not decided: remove unused Path CSS, remove the theme icon next to the profile icon.
