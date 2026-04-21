# Huginn — Design System

> Fly once. Know everything.

Huginn is a spatial intelligence studio deploying aerial systems to capture, process, and deliver decision-grade data — orthomosaics, point clouds, digital twins, BIM-compatible models, and persistent surveillance contracts.

---

## Files

| File | Description |
|---|---|
| `tokens.css` | All CSS custom properties — palette, surfaces, type scale, easing, spacing |
| `typography.css` | Archivo type scale + surface-aware heading colours |
| `buttons.css` | Primary, secondary, ghost, data, bracket, arrow variants |
| `nav.css` | Fixed top navigation + fixed bottom chapter bar |
| `hud-brackets.css` | HUD corner bracket overlay + scan line animation |
| `bracket-labels.css` | `[ BRACKET ]` labels, section numbers, tag chips, CTA variants |
| `ascii-card.css` | ASCII overlay discipline cards + sensor cards |
| `signal-strip.css` | Full-width orange marquee with pause-on-hover |
| `cards.css` | Mission cards, stat bars, testimonials, feature cards |
| `accordion.css` | FAQ accordion (cream) + insight/blog rows (dark) |
| `animations.css` | Keyframes, scroll reveals, halftone reveal, horizontal scroll, view transitions, splash gate |
| `halftone.css` | Image treatment modes A / B / C + HUD image frame composite |
| `text-scramble.js` | RAF TextScramble engine — auto-inits on `[data-scramble]` elements |
| `reveal-observer.js` | All IntersectionObserver logic — reveals, counters, chapter bar, ASCII cycling, accordions, splash |
| `index.html` | Kitchen-sink component demo — open in browser, no build step needed |
| `design-md.md` | Condensed reference: colours, type, components, do/don't, voice |
| `design-system.md` | Full specification: homepage architecture, component library, motion system, engineering spec, agent prompts |

---

## Quick Start

```html
<!-- 1. Font -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700&display=swap" rel="stylesheet">

<!-- 2. Tokens first, then everything else -->
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="typography.css">
<link rel="stylesheet" href="buttons.css">
<link rel="stylesheet" href="hud-brackets.css">
<!-- add other files as needed -->

<!-- 3. JS at end of body -->
<script src="reveal-observer.js" defer></script>
<script src="text-scramble.js" defer></script>
```

Or just open `index.html` directly — all components render with no build step.

---

## Palette

| Token | Hex | Role |
|---|---|---|
| `--black` | `#191918` | Dark canvas, text on cream |
| `--cream` | `#FFFEF1` | Light canvas, text on dark |
| `--grey` | `#B0B0A9` | Separators, inactive, secondary UI |
| `--orange` | `#FF5A0E` | Primary accent — use sparingly |
| `--yellow` | `#F3FF44` | Data accent — dark surfaces only |

**Hard rules:** 0px border radius everywhere. No drop shadows. Yellow never as text on cream (1.4:1 — contrast fail).

---

## Typography

**Font:** Archivo · **Base:** `1rem = 14px`

| Role | Size | Weight |
|---|---|---|
| Display | 5rem / 70px | 700 |
| H1 | 3.85rem / 53.9px | 700 |
| H2 | 3rem / 42px | 600 |
| H3 | 2.48rem / 34.7px | 600 |
| H4 | 1.5rem / 21px | 500 |
| Body | 1rem / 14px | 400 |
| Mono Label | 0.786rem / 11px | 400 |

---

## Key Patterns

**Dual-surface:** sections alternate `.dark-section` / `.cream-section` — tokens adapt automatically.

**ASCII cards:** add `.ascii-card` + `.ascii-overlay` inside, set `data-ascii-frames='["frame1","frame2"]'` — `reveal-observer.js` cycles frames on hover.

**TextScramble:** add `data-scramble` to any heading — fires once on scroll entry.

**HUD brackets:** add `.hud-frame` to any card or image — `::before`/`::after` corner brackets reveal on hover.

**Horizontal scroll:** wrap 6 panels in `.disciplines-wrapper > .disciplines-sticky > .disciplines-track` — CSS Scroll Timeline handles translation. Collapses to vertical below 768px.

---

## Contrast

| Pair | Ratio | WCAG |
|---|---|---|
| `#191918` / `#FFFEF1` | 17.2:1 | AAA ✓ |
| `#FF5A0E` / `#191918` | 4.8:1 | AA ✓ |
| `#F3FF44` / `#191918` | 14.8:1 | AAA ✓ |
| `#B0B0A9` / `#191918` | 5.4:1 | AA ✓ |
| `#F3FF44` / `#FFFEF1` | 1.4:1 | FAIL ✗ |
