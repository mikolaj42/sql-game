---
name: Report Due Yesterday
description: A cool, friendly consumer app for learning SQL, where the one bright colour is always something you can press.
colors:
  action-blue: "#3b8ef0"
  action-blue-press: "#2a7de0"
  button-blue: "#1f6fd1"
  button-blue-press: "#195db1"
  on-action: "#ffffff"
  sky-tint: "#dcebfc"
  sky-ink: "#134a8c"
  cool-ground: "#f3f6fa"
  card-white: "#ffffff"
  mist-fill: "#e6ecf3"
  mist-press: "#d7e0ea"
  sunk-paper: "#f6f8fb"
  ink: "#121821"
  slate-grey: "#2c3a50"
  slate-muted: "#46566e"
  mist-line: "#dde4ec"
  ok-blue: "#1f6fd1"
  ok-blue-tint: "#e2eefc"
  bad-red: "#c2362b"
  bad-red-tint: "#fbe7e4"
  warn-amber: "#b26a00"
  warn-amber-tint: "#fdf0d9"
  code-keyword: "#1f6fd1"
  code-string: "#a0522d"
  code-number: "#9a5b00"
  code-comment: "#919aa6"
  code-function: "#6a4fb5"
  night-ground: "#0f141b"
  night-card: "#171e28"
  night-fill: "#1f2834"
  night-fill-press: "#2a3442"
  night-sunk: "#121821"
  night-ink: "#e9eef5"
  night-slate: "#c6d4e8"
  night-muted: "#9aaac2"
  night-line: "#263040"
  night-blue: "#62aefc"
  night-blue-press: "#80befd"
  night-on-action: "#06121f"
  night-sky-tint: "#172a43"
  night-sky-ink: "#aacff8"
typography:
  display:
    fontFamily: "Instrument Sans, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(3rem, 4.6vw, 5rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Instrument Sans, system-ui, -apple-system, sans-serif"
    fontSize: "2rem"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Instrument Sans, system-ui, -apple-system, sans-serif"
    fontSize: "1.35rem"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Instrument Sans, system-ui, -apple-system, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1.5
  label:
    fontFamily: "Instrument Sans, system-ui, -apple-system, sans-serif"
    fontSize: "0.78rem"
    fontWeight: 700
    lineHeight: 1.3
  button-label:
    fontFamily: "Instrument Sans, system-ui, -apple-system, sans-serif"
    fontSize: "0.82rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "0.07em"
  code:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.95rem"
    fontWeight: 400
    lineHeight: 1.7
  data:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.84rem"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "tnum"
rounded:
  sm: "5px"
  md: "7px"
  lg: "10px"
  sheet: "12px"
  panel: "12px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  base: "16px"
  lg: "20px"
  xl: "24px"
  2xl: "32px"
  3xl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.button-blue}"
    textColor: "{colors.on-action}"
    typography: "{typography.button-label}"
    rounded: "{rounded.md}"
    padding: "10px 20px"
    height: "46px"
  button-primary-hover:
    backgroundColor: "{colors.button-blue-press}"
    textColor: "{colors.on-action}"
  button-secondary:
    backgroundColor: "{colors.mist-fill}"
    textColor: "{colors.ink}"
    typography: "{typography.button-label}"
    rounded: "{rounded.md}"
    padding: "10px 20px"
    height: "46px"
  button-secondary-hover:
    backgroundColor: "{colors.mist-press}"
    textColor: "{colors.ink}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.slate-grey}"
    typography: "{typography.button-label}"
    rounded: "{rounded.md}"
    padding: "10px 20px"
  button-ghost-hover:
    backgroundColor: "{colors.mist-fill}"
    textColor: "{colors.ink}"
  card:
    backgroundColor: "{colors.card-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "20px"
  field:
    backgroundColor: "{colors.mist-fill}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "12px 14px"
  field-focus:
    backgroundColor: "{colors.card-white}"
    textColor: "{colors.ink}"
  chip:
    backgroundColor: "{colors.mist-fill}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "9px 14px"
  chip-hover:
    backgroundColor: "{colors.mist-press}"
  filter-chip:
    backgroundColor: "{colors.card-white}"
    textColor: "{colors.slate-grey}"
    rounded: "{rounded.pill}"
    padding: "7px 13px"
  choice:
    backgroundColor: "{colors.mist-fill}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "12px 14px"
  choice-hover:
    backgroundColor: "{colors.mist-press}"
  choice-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cool-ground}"
  segmented-tabs:
    backgroundColor: "{colors.mist-fill}"
    textColor: "{colors.slate-grey}"
    typography: "{typography.button-label}"
    rounded: "14px"
    padding: "4px"
  segmented-tab-active:
    backgroundColor: "{colors.card-white}"
    textColor: "{colors.ink}"
    rounded: "10px"
  boss-bubble:
    backgroundColor: "{colors.mist-fill}"
    textColor: "{colors.ink}"
    padding: "12px 16px"
  task-bubble:
    backgroundColor: "{colors.sky-tint}"
    textColor: "{colors.sky-ink}"
    padding: "12px 16px"
  progress-bar:
    backgroundColor: "{colors.mist-fill}"
    rounded: "{rounded.pill}"
    height: "8px"
  dialog:
    backgroundColor: "{colors.card-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sheet}"
    padding: "28px"
---

# Design System: Report Due Yesterday

## Overview

**Creative North Star: "The Friendly Desk"**

A cool consumer app, not a developer tool. Soft white cards float on a cool oat ground, text is a deep espresso ink with cool greys, and labels are written in plain language. The player's attention is pulled along one line: who is asking (the boss), what to write (the editor), whether it worked (the result), and then the one green button to press. Everything else stays quiet, tinted and cool, so the next step is always obvious.

Density is comfortable rather than compact: generous card padding (20px), 44px minimum touch targets, a 15px medium-weight body. Depth comes from soft, cool-tinted two-layer shadows rather than borders, and controls are solid tonal fills rather than outlines: secondary buttons, chips, choices and fields sit on Sage Fill and darken one step on hover. Button labels and tab labels are short uppercase words in heavy, tracked Instrument Sans, so every pressable thing reads as a button at a glance. Motion is small and physical: cards lift 2px on hover, every button and card compresses slightly on press, chat messages and dialogs ease in on a long-tail curve.

This world replaced an earlier cool-grey dev-tool look and a sticky-note look; both are rejected. The light and dark themes are the same world: the dark theme is a cool brown-black, never a blue-grey.

**Key Characteristics:**
- Warm oat ground, white cards with no border, soft cool shadow.
- One action colour (green), used only on things you can press or that are currently active.
- Instrument Sans for all interface text, JetBrains Mono only for code and data.
- Filled controls, no outline rings: oat fills for secondary controls, ink fill for the selected choice.
- Uppercase, heavy, tracked labels on buttons and tabs.
- Crisp, lightly rounded geometry: 7px controls, 10px cards, 12px dialogs, pill chips, speech-bubble corners (3px/10px) on boss messages.
- Soft spring press on every pressable surface.

## Colors

A cool, low-chroma neutral family carries the whole interface; a single saturated green marks action.

### Primary
- **Ledger Green** (#2a9259, night #4cc485): the bright accent for non-text marks only: progress-bar fill, the level ring, the editor cursor, focus rings, completed checklist ticks and the current-step ring, notification dots, active switches. It is too light for white text (3.1:1), so it never carries a label.
- **Button Green** (#1d6b45, hover #175a3a): the solid fill of primary buttons (Run/Submit, Sign in, task-of-the-day Start, the primary mode's go arrow, the current chapter number). White text on it reaches AA (4.56:1). In dark mode the button fill is the brighter night green with near-black ink (#07150d, 6.7:1).

### Secondary
- **Mint Tint** (#dcefe3) with **Mint Ink** (#174d33): the soft "yours / current" highlight. The boss's task message, the current checklist line, filled gap slots, text selection, active menu items and autocomplete rows. Ink on tint is 7:1. Selected choices no longer use it (see Ink Select).

### Neutral
- **Cool Paper** (#f3f4ef): page background, header background, full-screen login and home screens.
- **Card White** (#ffffff): every card, dialog, dropdown, and the resting fill of outlined controls.
- **Sage Fill** (#e7e9e1): the resting fill of every secondary control (buttons, word-bank chips, choice tiles, goal picks, form fields) and of quiet surfaces: boss chat bubbles, stat pills, segmented-tab tracks, icon tiles, locked chapter cards, the unfilled part of bars.
- **Sage Press** (#dcdfd4, night #2d362f): the hover step of an Sage Fill control.
- **Sunk Paper** (#f6f7f2): recessed wells with no ring: editor, gap exercises, result-table header, code samples, level box, lists inside dialogs.
- **Forest Ink Ink** (#151a16): primary text and the brand-mark tile.
- **Walnut Grey** (#4b544d): secondary text, ghost-button labels, hover rings on outlined controls.
- **Taupe Muted** (#5f685f): captions, metadata, placeholders, table headers (5.4:1 on the ground).
- **Sand Line** (#dfe2d8): hairlines between rows and sections, empty switch tracks, dashed empty ticks, scrollbar thumbs. It no longer outlines controls or wells.

### Status
- **OK Green** (#1d6b45 on #e1f1e7), **Bad Red** (#c2362b on #fbe7e4), **Warn Amber** (#b26a00 on #fdf0d9): result messages, validation hints, the low-time timer, tip boxes. Status colours always pair a deep ink with its own pale tint.

### Code
- Syntax colours are cool and muted so they never compete with the action colour: keyword rust (#1d6b45, weight 600), string green (#1d6b45), number ochre (#9a5b00), comment taupe italic (#a3988b), function slate (#3c4f8a). Dark mode lifts each to a pastel of the same hue.

### Named Rules
**The Press-Me Rule.** Green appears only on something you can press or something that is currently active (a selected choice, the current step, progress you have made). Static text, headings, decorative marks and illustrations are never green.

**The Two Greens Rule.** Button Green fills surfaces that carry text; Ledger Green draws marks that carry no text. Never put white text on Ledger Green.

**The Ink Select Rule.** A selected choice (difficulty, time, goal pick, library category) flips to solid Forest Ink Ink with Cool Paper text (15:1). Selection is shown by inverting, not by an green ring.

**The Warm Dark Rule.** The dark theme mirrors the light one with cool brown-blacks (ground #101512, cards #18201b, fill #212a24, sunk #131915). No blue or neutral greys in either theme.

## Typography

**Display Font:** Instrument Sans (with system-ui, -apple-system, sans-serif)
**Body Font:** Instrument Sans
**Label/Mono Font:** JetBrains Mono (with ui-monospace, monospace), for code and data only

**Character:** Instrument Sans is light-footed and modern, with clear shapes at semibold, which keeps headings confident without shouting; JetBrains Mono marks everything the player types or the database returns as "the work".

### Hierarchy
- **Display** (800, clamp(3rem, 4.6vw, 5rem) on desktop, 2.6rem base, 1.6rem on phones, line-height 1.05, -0.04em): the home-screen greeting and the login hero line (clamp(2.4rem, 3.6vw, 3.6rem), 14ch max).
- **Headline** (800, 2rem, -0.03em; 1.6rem on phones): Career board and chapter titles; the sign-in title (1.7rem) and game-over title (1.6rem) sit in this tier.
- **Title** (800, 1.35rem, -0.02em): dialog titles; mode-card names (1.2rem, primary card 1.5rem) and chapter-card names (1.08rem) are smaller steps of the same weight.
- **Body** (500, 15px, line-height 1.5): all running text. Lesson and library definitions open up to line-height 1.6 and cap at 70ch. Section headings inside cards use 700 at 0.95rem.
- **Label** (700, 0.78rem): the "who" line on chat bubbles, table column headers, small meta. These stay sentence case, no tracking.
- **Button Label** (800, 0.82rem, uppercase, 0.07em tracking): every button label; full-width form buttons 0.88rem; phone action bar 0.74rem at 0.05em. Segmented tabs use the same voice at 0.74-0.8rem with 0.06em. Dropdown triggers, icon buttons and the Copy button are exempt and stay sentence case.
- **Code** (JetBrains Mono 400, 0.95rem, line-height 1.7): the editor, gap exercises, word-bank chips, quick-symbol keys.
- **Data** (JetBrains Mono 400, 0.84rem, tabular numbers): result tables; table previews drop to 0.74rem. The library entry name uses mono 600 at 1.9rem as its headline.

### Named Rules
**The Mono Means Work Rule.** JetBrains Mono is reserved for SQL and what the database returns: the editor, gap exercises, word-bank chips, quick-symbol keys, table names, result tables, SQL error messages and library entry names. Everything else, including numbers that are not SQL (account balance, savings goal amounts, award counts, streak, score, timer, chapter numbers), uses Instrument Sans with tabular figures. Interface labels, buttons and headings are always Instrument Sans.

**The Shouted Button Rule.** Buttons and tabs speak in short uppercase words, weight 800, tracked 0.06-0.07em. Headings and body text are never uppercase.

**The Heavy Heads Rule.** Headings are weight 800 with negative tracking that grows with size (-0.015em to -0.04em); body text is weight 400.

## Layout

Desktop is fluid: side gutters are `clamp(16px, 2.6vw, 56px)` and content is capped only at 2000px. The workspace is a card grid: boss chat (`clamp(320px, 28vw, 470px)`) beside the query card; from 1480px a third column holds the tables panel (`clamp(360px, 26vw, 540px)`). Gaps are `clamp(16px, 1.6vw, 28px)`. Career and Library use two columns that collapse to one at 900px. The home screen splits greeting and summary from the mode cards at 900px and above.

On phones (max-width 700px) the page never scrolls: the app is one fixed box the height of the visible viewport, showing one card pane at a time under a segmented tab bar (Query, Result, Tables, Boss) with a full-width action bar pinned at the bottom, respecting safe-area insets. Dialogs become bottom sheets with 24px top corners.

Spacing follows a 4px base with the steps 4, 8, 12, 16, 20, 24, 32, 48. Cards pad at 20px (28px for dialogs and library detail, 14px on phones). Touch targets are at least 44px; primary actions 48-52px.

## Elevation & Depth

Depth is soft and cool. Cards are lifted off the ground by a two-layer brown-tinted shadow instead of a border; overlays (dropdowns, dialogs, autocomplete, hovered cards) use a deeper pop shadow. Recessed wells (editor, gap exercises, code samples) go the other way: a flat Sunk Paper fill with no ring. Controls are flat tonal fills with no shadow and no ring; only primary buttons glow. The header is flat and gains a 1px hairline only once content scrolls under it.

### Shadow Vocabulary
- **Card** (`box-shadow: 0 1px 2px rgba(60,40,20,.06), 0 8px 24px rgba(60,40,20,.06)`): every resting card, icon button, mode card, search field.
- **Pop** (`box-shadow: 0 2px 6px rgba(60,40,20,.08), 0 18px 48px rgba(60,40,20,.16)`): dialogs, menus, autocomplete, and cards on hover.
- **Action glow** (`box-shadow: 0 1px 2px rgba(200,60,10,.2), 0 6px 16px rgba(255,90,31,.22)`): primary buttons only.
- **Tab lift** (`box-shadow: 0 1px 3px rgba(60,40,20,.12)`): the selected segment in a segmented control.

In dark mode the same roles use black shadows at higher opacity (.25 to .45).

### Named Rules
**The No-Border Card Rule.** Cards never carry a stroke; they are separated by shadow and the ground colour. Controls and wells carry no stroke either; the only ring in the system is the 2px green focus ring.

**The Lift On Intent Rule.** Cards rest on the Card shadow and move to Pop with a 2px rise only on hover; on touch devices they stay flat.

## Shapes

Friendly, consistently rounded geometry. Small marks (kbd, slots, quick keys) use 6-8px; buttons, fields, wells and choices use 12px; cards use 16px; dialogs 20px; the login card and phone bottom sheets 24px. Chips, switches, progress bars, level rings and avatars are fully round. Boss speech bubbles have one tight corner (4px top-left, 16-18px elsewhere) pointing back at the speaker. Mode and chapter icon tiles are 40-48px rounded squares (12-14px). Locked chapter cards lose their shadow and sit on flat Sage Fill; empty checklist ticks are dashed Sand Line circles.

## Components

### Buttons
Tactile and confident: every button compresses on press (scale .97, 0.25s, `cubic-bezier(.22,1,.36,1)`).
- **Shape:** gently rounded (12px), minimum 46px tall (44px on touch screens); Run/Submit 48px; full-width form buttons 52px.
- **Label:** uppercase, 800, 0.07em tracking (see Button Label).
- **Primary:** Button Green fill, white label, action-glow shadow; hover darkens to #175a3a with a slightly larger glow. One primary per view.
- **Secondary:** Sage Fill with an ink label, no ring and no shadow; hover steps to Sage Press.
- **Ghost:** transparent with a Walnut Grey label; Sage Fill on hover.
- **Link button:** underlined Walnut Grey text with a Sand Line underline, 4px offset.
- **Disabled:** 45% opacity.
- **Focus:** 2px Ledger Green outline, offset 2px.

### Chips
- **Style:** pill. Word-bank chips are Sage Fill with ink mono text (0.9rem), Sage Press on hover, press to scale .96. Library category filters are Card White pills on the Card shadow with Walnut Grey 0.82rem bold text.
- **State:** a selected category filter is solid Forest Ink Ink with Cool Paper text. Lesson badges are static Sage Fill pills.

### Choice Cards (pickers)
Difficulty, time, daily-goal and setup choices: 12px rounded tiles (goal picks 10px) with a bold title and a muted caption. Unselected: Sage Fill, no ring; hover steps to Sage Press. Selected: solid Forest Ink Ink with Cool Paper text, caption at 75% opacity.

### Cards / Containers
- **Corner Style:** 16px.
- **Background:** Card White on Cool Paper.
- **Shadow Strategy:** Card shadow at rest, Pop on hover for pressable cards (see Elevation).
- **Border:** none.
- **Internal Padding:** 20px (24px for the primary mode card, 14px on phones).

### Inputs / Fields
- **Style:** Sage Fill, no ring, 12px radius, 12px 14px padding, 16px text on touch devices (prevents iOS zoom). The library search is the exception: a Card White field on the Card shadow.
- **Focus:** a 2px Ledger Green inset ring appears and the fill turns Card White.
- **Error / OK:** hint line below in Bad Red or OK Green, 0.82rem.
- **Editor:** CodeMirror in a ringless Sunk Paper well; on focus it gains the 2px Ledger Green inset ring. Line numbers in comment taupe, an green 2px cursor, apricot selection.

### Navigation
- **Top bar:** Cool Paper, brand mark at left (32px ink tile with the initials plus the wordmark), then difficulty dropdown, level chip (conic ring in Ledger Green around the level number), stat pills on Sage Fill, and 40px round icon buttons on cards.
- **Dropdowns:** Card White, 16px radius, Pop shadow, 10px-rounded rows; the active row is Mint Tint.
- **Segmented tabs:** Sage Fill track (14px radius, 4px inset) with uppercase 800 tracked labels; the selected segment is a Card White pill with a tab-lift shadow. Used for login/register and for the phone workspace tabs; an green dot marks unread boss messages.
- **Mobile:** header collapses to brand tile, level and profile; typing mode hides header and tabs and shows the quick-symbol bar above the keyboard.

### Boss Chat Bubble (signature)
Speech bubbles with a 4px top-left corner and 16px elsewhere, a bold 0.78rem "who" line above the message. Ordinary messages sit on Sage Fill; the current task is Mint Tint with Mint Ink at weight 600; correct and wrong answers use the OK and Bad tints. New messages rise 6px and fade in.

### Level Ring and Progress
Progress is always Ledger Green on an Sage Fill track: pill bars (8px; 10-12px for lesson and chapter progress) animate width over 0.6s; the level badge is a conic ring around the level number. Checklist ticks are dashed Sand Line circles that fill solid green with a white check when done; the current line gets a solid green ring on an Mint Tint row.

### Switches
Pill track in Sand Line with a white knob; on, the track is Ledger Green and the knob slides on the long-tail ease.

## Do's and Don'ts

### Do:
- **Do** keep green for pressable or active things: Button Green (#1d6b45) for filled buttons with text, Ledger Green (#2a9259) for bars, rings, dots, ticks and focus outlines.
- **Do** put content in white cards (16px radius, Card shadow, no border) on the Cool Paper (#f3f4ef).
- **Do** fill secondary controls (buttons, chips, choices, fields) with Sage Fill (#e7e9e1), stepping to Sage Press (#dcdfd4) on hover.
- **Do** show a selected choice as solid Forest Ink Ink (#151a16) with Cool Paper (#f3f4ef) text.
- **Do** write button and tab labels as short uppercase words, weight 800, tracked 0.06-0.07em.
- **Do** show focus with a 2px Ledger Green ring.
- **Do** use JetBrains Mono for SQL, table data and entry names, and Instrument Sans for everything else.
- **Do** give every button and pressable card the soft press (scale .97 to .985) and keep motion inside `prefers-reduced-motion: no-preference`.
- **Do** keep touch targets at 44px or more and primary actions at 48px or more.
- **Do** mirror every light token in the cool dark theme.

### Don't:
- **Don't** use green for headings, static numbers, icons that do nothing, or decoration.
- **Don't** put white text on Ledger Green (#2a9259); it fails contrast.
- **Don't** draw borders around cards or outline rings around controls and wells, or use cool or blue-grey neutrals in either theme.
- **Don't** mark a selected choice with an green ring or apricot tint; selection inverts to ink.
- **Don't** bring back the cool grey dev-tool look or the sticky-note look this world replaced.
- **Don't** use monospace for interface labels or buttons.
- **Don't** add a second accent colour; status green, red and amber appear only as feedback, always paired with their own pale tint.


## Text hierarchy (2026-12 update)

Four tiers, kept apart by weight, size and colour together:
1. **Titles** (screen titles, card titles, mode names): ink, 700-800, negative tracking.
2. **Content** (boss messages, task text, results): ink, 400-500, 0.9-0.95rem.
3. **Supporting copy** (mode descriptions, definitions): ink2, 400.
4. **Meta** (tags, counts, captions, "who" lines): muted, 400, 0.72-0.8rem.
Panel labels ("Messages from your boss", "Your query", the tables panel title) are small uppercase muted labels (0.72rem, 600, 0.08em tracking), so the content inside the panel outranks its label.

Radius scale is now 5 / 7 / 10 / 12px (small marks / controls / cards / dialogs) plus pill. Values above in this file that still name 12-16px for controls and cards are superseded by this scale.


## Palette change (2026-12): Ledger Green

The orange-on-cream "Warm Desk" palette was replaced by **Ledger Green**: cool off-white paper (#f3f4ef), white cards, sage fills (#e7e9e1), forest ink (#151a16) and a bookkeeping green. Button Green #1d6b45 fills buttons with white text; Ledger Green #2a9259 marks things without text (progress, streak flame, active dots). The current task bubble is Mint (#dcefe3 with #174d33). Success uses the same green family, so the task bubble and a success bubble are told apart by position and the "who" line, not by hue. Dark mode: #101512 ground, #18201b cards, #4cc485 green with near-black text. Earlier wording in this file that mentions warm or orange tones was rewritten to the new names automatically; where it still reads oddly, this section wins.
