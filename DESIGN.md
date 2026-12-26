---
name: Report Due Yesterday
description: SQL practice as a board game. One request at a time on a sky-blue board, the work on a white mat.
colors:
  ground: "#95d3fc"
  field: "#cbe9fe"
  field-hi: "#e5f4ff"
  seg: "#71b3e1"
  navbg: "#80c3f2"
  win: "#0c7d58"
  win-field: "#2f9a75"
  on: "#001c38"
  on2: "#12375a"
  piece: "#ffffff"
  dk: "#001c38"
  done: "#3fcf9b"
  coral: "#aaa9eb"
  alert: "#d9566b"
  paper: "#ffffff"
  ink: "#001f3c"
  ink2: "#1d4266"
  soft: "#3e6389"
  line: "#d8e4f1"
  tint: "#ecf5fe"
  tint2: "#dcebfc"
  tint3: "#c5def8"
  act: "#1d6fb6"
  act-hi: "#2878c0"
  actink: "#ffffff"
  lip: "#0d4980"
  focus: "#1d6fb6"
  ok: "#0b6b4b"
  ok-bg: "#d5f7e8"
  bad: "#b3261e"
  warn-bg: "#e9e9ff"
  kw: "#0159ba"
  str: "#8a3362"
  num: "#066565"
  com: "#3e6389"
  fn: "#673ba2"
  sel: "#aadbff"
  dark-ground: "#014069"
  dark-field: "#1d5d89"
  dark-field-hi: "#296c9b"
  dark-seg: "#316e9b"
  dark-navbg: "#003053"
  dark-win: "#0b5c43"
  dark-win-field: "#23775c"
  dark-on: "#ffffff"
  dark-on2: "#c0e0f6"
  dark-piece: "#e8eff8"
  dark-dk: "#001c38"
  dark-done: "#5fcfa4"
  dark-coral: "#b1b0ec"
  dark-alert: "#ff8d9b"
  dark-paper: "#05182b"
  dark-ink: "#e8eff8"
  dark-ink2: "#bed4eb"
  dark-soft: "#94b1d0"
  dark-line: "#23374c"
  dark-tint: "#0e243a"
  dark-tint2: "#1a354f"
  dark-tint3: "#284767"
  dark-act: "#6fbaed"
  dark-act-hi: "#91ccf6"
  dark-actink: "#001c38"
  dark-lip: "#2f6e9e"
  dark-focus: "#6fbaed"
  dark-ok: "#7fe3bb"
  dark-ok-bg: "#12392f"
  dark-bad: "#ff9c92"
  dark-warn-bg: "#2d2b4d"
  dark-kw: "#8dccf9"
  dark-str: "#efaecc"
  dark-num: "#8adbdb"
  dark-com: "#94b1d0"
  dark-fn: "#cdb7f6"
  dark-sel: "#19517b"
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

**North star: the board.** Practising SQL is a board game with one thing on the board at a time. The boss, Ruth, says what she needs in very large type; one button moves you forward; eleven chapters are eleven fields, yours is outlined. Everything you work on (editor, tables, lists, lessons) lies on a white mat over the sky-blue board. A correct answer turns the whole board green: that is the one big moment, so nothing else competes with it.

## Colour roles

- **Sky blue** (`ground`, `field`): the board. Text on it is dark navy (`on`, `on2`); in dark mode the board is deep blue and the text white.
- **White** (`paper`, tints of the same blue): the mat, where work happens.
- **Strong blue** (`act` with the `lip` under it, text `actink`): only the one button that moves the player forward, plus the outline of the current chapter, the mark under the current mode, progress bars, the timer and the current request.
- **Mint** (`done`): finished fields, segments, goals and awards.
- **Periwinkle** (`coral`, the token kept its old name): Ruth, and in a pale form the hint notes (`warn-bg`).
- **Rose** (`alert`): only the timer in the last ten seconds.
- **Green** (`win`): only a correct answer and a finished chapter.
- Secondary text is always a tinted indigo (`ink2`, `soft`), never neutral grey. Dark mode deepens the same blue; roles do not change.

## Type

Gabarito for everything people read, JetBrains Mono only for SQL and data. Size and weight make the hierarchy. No capital-letter labels, no small label above a heading.

## Components

- **Primary button**: strong blue with white text (light blue with dark text in dark mode), a 5px solid lip that presses down. The lip belongs to this button alone; it makes it a game piece.
- **Other buttons**: flat tint, or text only (`ghost`).
- **Selected choice**: ink background, paper text (chips, tables, tabs, difficulty).
- **Logo**: database with a clock, `on` for the database and "Report Due", `logo` (#125c9f light, #6fbaed dark) for the clock, the bar and "Yesterday". App icon: white and #6fbaed on #014069.
- **Text fields and the editor**: no frame on focus, only the caret and a slightly deeper tint (`tint2`). Buttons keep the outline for keyboard users.
- **Symbols row** (phone keyboard open): plain characters on the mat, no key boxes.
- **Mat**: rounded 26px where it meets the board, 20px on phones.
- **Message**: everything Ruth says is a white bubble with a small corner next to her periwinkle face. Never plain text on the board.
- **Shadows**: only on things that float (dialogs, menus, notices).

## Motion

Motion shows where a screen came from. Going deeper, the new screen slides up from the bottom like a sheet laid on the board (0.48 s, fast start, soft end); going back, it slides down (0.32 s). Ruth types, then her message pops out of its corner. All of it is off with reduced motion.

## Sound

Sounds belong to things on a table: wooden pieces, coins, a soft plucked note for Ruth's message. Buttons are the quietest, a right answer and a finished chapter the loudest. Screens slide silently. No voices, no music, no electronic beeps.

## Do not

- Put a second main button in one view.
- Bring back yellow or orange accents, or the pawn.
- Join facts with middle dots, add arrows to buttons, use gradients, or cards inside cards.
- Bring back a chat panel, tabs or side panels while a request is being answered.
