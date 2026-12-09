# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Beginners learning SQL from zero (students, people switching careers). They play in short sessions on a phone and in longer study sessions on a laptop, equally often. Both must work equally well.

## Product Purpose

"Report Due Yesterday" teaches SQL through a game. The player is a junior data analyst; the boss sends report requests and the player writes SQL that runs in the browser (SQLite via sql.js). Success means a beginner keeps coming back daily and moves from first SELECT to window functions.

## Positioning

Answers are checked by result, not by query text, against real sample databases (shop, HR, library) in the browser. Learning is framed as office work for a demanding boss, with a story mode (Career), a reference (Library), free practice (Freeplay) and a timed run (Endless).

## Operating Context

- Modes: Career (chapters with lessons, checklist, boss chat), Library (searchable SQL reference), Freeplay (random tasks by difficulty, XP, awards, task of the day), Endless (timed, one mistake ends it).
- Workspace: boss chat, SQL editor (CodeMirror), result table, tables panel with sample rows. On phones one pane at a time through tabs Query, Result, Tables, Boss.
- Progression: XP, player levels with titles, daily XP goal, streak, awards.
- Accounts: login gate when Supabase is configured; profile menu, Account & settings.
- Installable as a home-screen app (PWA), works offline.

## Capabilities and Constraints

- Plain HTML, CSS and JS, no build step. Hosted on GitHub Pages.
- UI text in English; owner talks Polish.
- JS relies on existing IDs and classes; phone layout rules (fixed `#app`, `--vvh`, tabs, typing mode) must keep working.
- Free and premium content must stay separable (paid version planned).

## Brand Commitments

Name "Report Due Yesterday". The owner allows a full visual redesign: no logo, palette or motif is binding. Requested feel: modern, clean, smooth.

## Evidence on Hand

Real content: tasks in `tasks.js`, Career chapters in `career.js`, Library entries in `library.js`. No user counts, testimonials or reviews exist; do not invent them.

## Product Principles

1. A beginner should never feel lost: the next step is always obvious.
2. The query and its result are the heart of every screen.
3. Short phone sessions and long desk sessions are equal citizens.
4. Game feedback (XP, streak, levels) motivates but never crowds the work.
