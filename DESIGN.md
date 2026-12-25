---
name: Report Due Yesterday
description: SQL practice as a board game. One request at a time on a blue board, the work on a white mat.
colors:
  ground: "#2f46e4"
  field: "#4a60f2"
  field-hi: "#5a6ff8"
  seg: "#5b70f6"
  navbg: "#2538c4"
  win: "#0c7d58"
  win-field: "#2f9a75"
  on: "#ffffff"
  on2: "#e1e5ff"
  piece: "#ffffff"
  dk: "#17194a"
  done: "#6fe0b4"
  coral: "#ff7f6b"
  paper: "#ffffff"
  ink: "#17194a"
  ink2: "#3c4079"
  soft: "#5c629b"
  line: "#dfe2f7"
  tint: "#eef0fd"
  tint2: "#e3e6fb"
  tint3: "#d4d9f8"
  act: "#ffc933"
  act-hi: "#ffd45c"
  lip: "#c98f00"
  focus: "#2f46e4"
  ok: "#0b6b4b"
  ok-bg: "#d5f7e8"
  bad: "#b3261e"
  warn-bg: "#fff1c9"
  kw: "#2f46e4"
  str: "#a6341b"
  num: "#8a5200"
  com: "#5c629b"
  fn: "#7a2fb0"
  sel: "#ffe08a"
  dark-ground: "#1b2476"
  dark-field: "#303b9e"
  dark-field-hi: "#3b47b2"
  dark-seg: "#3e4ab4"
  dark-navbg: "#141b5c"
  dark-win: "#0b5c43"
  dark-win-field: "#23775c"
  dark-on2: "#cdd3ff"
  dark-piece: "#eceefe"
  dark-done: "#5fcfa4"
  dark-paper: "#12163a"
  dark-ink: "#eceefe"
  dark-ink2: "#c3c8f2"
  dark-soft: "#9fa6de"
  dark-line: "#2a3068"
  dark-tint: "#1b2050"
  dark-tint2: "#272e69"
  dark-tint3: "#323a7e"
  dark-act: "#ffc933"
  dark-act-hi: "#ffd45c"
  dark-lip: "#94690a"
  dark-focus: "#ffc933"
  dark-ok: "#7fe3bb"
  dark-ok-bg: "#12392f"
  dark-bad: "#ff9c92"
  dark-warn-bg: "#3a3116"
  dark-kw: "#a3b3ff"
  dark-str: "#ffb199"
  dark-num: "#f3c97a"
  dark-com: "#9fa6de"
  dark-fn: "#dcb0ff"
  dark-sel: "#5a4a14"
  flame: "#ff7a1c"
  flame-core: "#ffcf4a"
  flame-ink: "#6a2405"
typography:
  display: { fontFamily: "Gabarito, system-ui, sans-serif", fontSize: "clamp(2.6rem, 5.1vw, 5.4rem)", fontWeight: 800, lineHeight: 1.02, letterSpacing: "-0.025em" }
  request: { fontFamily: "Gabarito, system-ui, sans-serif", fontSize: "clamp(1.9rem, 2.8vw, 2.9rem)", fontWeight: 800, lineHeight: 1.12, letterSpacing: "-0.02em" }
  title: { fontFamily: "Gabarito, system-ui, sans-serif", fontSize: "1.9rem", fontWeight: 800, lineHeight: 1.1 }
  body: { fontFamily: "Gabarito, system-ui, sans-serif", fontSize: "16px", fontWeight: 500, lineHeight: 1.5 }
  code: { fontFamily: "JetBrains Mono, ui-monospace, monospace", fontSize: "1.06rem", fontWeight: 500, lineHeight: 1.65 }
  data: { fontFamily: "JetBrains Mono, ui-monospace, monospace", fontSize: "0.92rem", fontWeight: 500, lineHeight: 1.35 }
rounded:
  small: "9px"
  control: "12px"
  dialog: "20px"
  mat: "26px"
---

# Design System: Report Due Yesterday

The source of truth is the stylesheet at the top of `index.html`. This file explains the choices.

## Overview

**North star: the board.** Practising SQL is a board game with one thing on the board at a time. The boss, Ruth, says what she needs in very large type; one yellow button moves you forward; eleven chapters are eleven fields with a pawn on yours. Everything you work on (editor, tables, lists, lessons) lies on a white mat over the blue board. A correct answer turns the whole board green: that is the one big moment, so nothing else competes with it.

## Colour roles

- **Blue** (`ground`, `field`): the board. Text on it is white or `on2`.
- **White** (`paper`, tints of the same blue): the mat, where work happens.
- **Yellow** (`act` with the `lip` under it): only the one button that moves the player forward, plus the mark under the current mode, the timer and the current request.
- **Mint** (`done`): finished fields, segments, goals and awards.
- **Coral** (`coral`): Ruth and the pawn, and the timer in the last ten seconds.
- **Green** (`win`): only a correct answer and a finished chapter.
- Secondary text is always a tinted indigo (`ink2`, `soft`), never neutral grey. Dark mode deepens the same blue; roles do not change.

## Type

Gabarito for everything people read, JetBrains Mono only for SQL and data. Size and weight make the hierarchy. No capital-letter labels, no small label above a heading.

## Components

- **Primary button**: yellow, dark text, a 5px solid lip that presses down. The lip belongs to this button alone; it makes it a game piece.
- **Other buttons**: flat tint, or text only (`ghost`).
- **Selected choice**: ink background, paper text (chips, tables, tabs, difficulty).
- **Mat**: rounded 26px where it meets the board, 20px on phones.
- **Message**: everything Ruth says is a white bubble with a small corner next to her coral face. Never plain text on the board.
- **Shadows**: only on things that float (dialogs, menus, notices).

## Motion

Motion shows where a screen came from. Going deeper, the new screen slides up from the bottom like a sheet laid on the board (0.48 s, fast start, soft end); going back, it slides down (0.32 s). Ruth types, then her message pops out of its corner. The pawn hops when the board appears. All of it is off with reduced motion.

## Sound

Sounds belong to things on a table: wooden pawns, coins, a soft plucked note for Ruth's message. Buttons are the quietest, a right answer and a finished chapter the loudest. Screens slide silently. No voices, no music, no electronic beeps.

## Do not

- Put a second yellow button in one view.
- Join facts with middle dots, add arrows to buttons, use gradients, or cards inside cards.
- Bring back a chat panel, tabs or side panels while a request is being answered.
