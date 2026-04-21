# Huginn — Design MD
**Brand:** Huginn  
**Category:** Spatial Intelligence / Aerial Data Studio  
**Last updated:** 2026-04-21

---

## Overview

Huginn is a spatial intelligence studio that deploys aerial systems to capture, process, and deliver decision-grade data. The name references Odin's raven of thought — an entity that flies out, observes everything, and returns with pure intelligence. This is the brand's north star: every flight is a data mission, not a photo opportunity.

The visual identity draws from three reference worlds: **defence-tech precision** (Anduril-grade confidence), **algorithmic research culture** (structured, information-dense), and **aerial spatial aesthetics** (topographic line-work, drone optics, altitude perspective). The result is a studio that feels inevitable — the kind of operator that infrastructure, governments, and construction groups trust with critical ground truth.

Design character: dark-first, grid-ruled, sharp-edged. No border radius anywhere. Minimal ornamentation. Every element earns its place. Motion is functional — it either conveys data loading, system activation, or spatial orientation. The ASCII aesthetic on device/service cards creates a bridge between raw machine output and polished intelligence — it signals: we speak the language of the machine.

---

## Colors

| Token | Hex | Usage |
|---|---|---|
| `--black` | `#191918` | Primary dark background; all text on cream sections |
| `--cream` | `#FFFEF1` | Primary light background; all text on dark sections |
| `--grey` | `#B0B0A9` | Separators, inactive states, secondary UI, default/non-active borders |
| `--orange` | `#FF5A0E` | Primary accent — use sparingly. CTAs, key stat callouts, single active state |
| `--yellow` | `#F3FF44` | Secondary accent — slightly more presence than orange. Data viz, graphs, image overlays, dark-section labels |

**Color rules:**
- `#191918` is used on light sections as text and on dark sections as the canvas
- `#FFFEF1` is used on dark sections as text and on light sections as the canvas
- `#B0B0A9` never appears as a primary heading — always secondary/supporting role
- `#FF5A0E` appears at most 1–2 times per section — never as a background fill except the dedicated CTA strip
- `#F3FF44` is the data colour — valid on dark backgrounds (`#191918` canvas) and on images as graph overlays, halftone dot colour, and ASCII character colour. Never as text on `#FFFEF1` (contrast ratio 1.4:1 — fails WCAG)
- 0px border radius everywhere — non-negotiable

**Contrast-checked pairs:**
- `#191918` on `#FFFEF1` → 17.2:1 ✓ AAA
- `#FFFEF1` on `#191918` → 17.2:1 ✓ AAA
- `#FF5A0E` on `#191918` → 4.8:1 ✓ AA
- `#F3FF44` on `#191918` → 14.8:1 ✓ AAA
- `#B0B0A9` on `#191918` → 5.4:1 ✓ AA
- `#F3FF44` on `#FFFEF1` → 1.4:1 ✗ FAIL — never use

---

## Typography

**Primary family:** Archivo  
**Monospace stack (ASCII/code labels):** `'Courier New', 'Lucida Console', monospace`  
**Base unit:** `1rem = 14px`

| Role | Size | Weight | Letter-spacing | Line-height | Usage |
|---|---|---|---|---|---|
| Display | 5rem | 700 | -0.03em | 1.0 | Hero headline, splash |
| H1 | 3.85rem | 700 | -0.02em | 1.05 | Section hero, service headline |
| H2 | 3rem | 600 | -0.015em | 1.1 | Section titles |
| H3 | 2.48rem | 600 | -0.01em | 1.15 | Sub-section, card title |
| H4 | 1.5rem | 500 | -0.005em | 1.2 | Labels, callout headers |
| Body | 1rem (14px) | 400 | 0 | 1.6 | Paragraph, descriptions |
| Small | 0.857rem | 400 | 0.02em | 1.5 | Captions, metadata |
| Mono Label | 0.786rem | 400 | 0.08em | 1 | `[ 01 ]` bracket labels, technical tags |
| Data Stat | 2.48rem | 700 | -0.02em | 1 | Metric callouts (orange-coloured) |

**Heading style rules:**
- All headings: negative letter-spacing (tight tracking) — mirrors defence-tech authority
- No italic anywhere — italic implies softness the brand doesn't carry
- Uppercase is reserved for `[ BRACKET ]` labels and navigation only
- Headings on dark sections: `#FFFEF1`; on cream: `#191918`
- Yellow (`#F3FF44`) may be used for a single word emphasis within H2/H3 on dark sections only

---

## Elevation & Surface

Huginn uses a **dual-surface system** — sections alternate between dark canvas (`#191918`) and cream canvas (`#FFFEF1`). Elevation is communicated through surface layering, not shadows.

**Dark surface layers:**
- Canvas: `#191918`
- Card fill: `#222220`
- Inset/nested: `#2A2A27`
- Border: `rgba(255, 254, 241, 0.08)` (1px cream at 8% opacity)
- Blueprint grid overlay: `rgba(255, 254, 241, 0.02)` — 1px grid lines at 40px spacing

**Cream surface layers:**
- Canvas: `#FFFEF1`
- Card fill: `#F5F2E3`
- Inset/nested: `#EAE6D4`
- Border: `rgba(25, 25, 24, 0.10)` (1px black at 10% opacity)
- Paper grain: SVG noise at 4% opacity

**Interactivity (hover/active):**
- No drop shadows — ever
- Scale transforms: cards scale `1.0 → 1.02` on hover
- HUD bracket reveal: `::before` top-left + `::after` bottom-right corners, `16×16px`, `1px solid`, opacity `0 → 1` on hover, `200ms`
- Hover border colour shifts from `--grey` to `--orange` (cream sections) or `--yellow` (dark sections)

---

## Components

### Navigation
Fixed top bar, `#191918` background on all surfaces. Height `56px`. Left: wordmark `HUGINN` in Archivo 600. Right: nav links in Archivo 400 0.857rem, `#B0B0A9` default, `#FFFEF1` hover. Active page link: `#FF5A0E`. No underlines. CTA button right-end: `[ BRIEF US ]` — 0px radius, `#FF5A0E` bg, `#191918` text, Archivo 600.

### Fixed Chapter Bar
`position: fixed; bottom: 0; z-index: 100; width: 100%; height: 40px; background: #191918;`  
Space Mono 10px or Courier 10px. Section number `§ XX` in `#F3FF44`. Section name in `#B0B0A9`. Separator `·` in `rgba(255,254,241,0.2)`. Updates via IntersectionObserver.

### Signal Strip (Marquee)
Full-width, `44px` height, `#FF5A0E` background. Archivo 600 13px `#191918` uppercase. Content: `ORTHOMOSAIC · POINT CLOUD · DIGITAL TWIN · BIM INTEGRATION · GIRONDE · BORDEAUX MÉTROPOLE · AERIAL INTELLIGENCE · HUGINN`. Continuous scroll 36px/s, pauses on hover.

### Hero Section
Full-viewport dark canvas (`#191918`). Blueprint grid background. Large H1 in `#FFFEF1`. Subhead in `#B0B0A9`. Primary CTA `[ VIEW MISSIONS ]` in orange. Secondary `[ OUR PROCESS →]` in `#B0B0A9`. Below fold: one data strip showing 3 precision stats in `#FF5A0E` large monospace.

### Discipline Cards (Service Cards)
Dark canvas card. `0px` radius. 1px `rgba(255,254,241,0.08)` border. Padding `32px`. On hover: ASCII overlay fades in (`opacity: 0 → 1`) showing ASCII art of the relevant device/sensor. ASCII text in `#F3FF44`. Card back shows: discipline name (H3 cream), deliverables list (body grey), precision metric (orange stat).

**ASCII overlay mechanics:**
- Pre-rendered ASCII frames stored as `<pre>` text blocks
- `position: absolute; inset: 0; font-family: monospace; font-size: 8px; line-height: 1; color: #F3FF44; background: #191918; opacity: 0;`
- On hover: `opacity: 1; transition: opacity 300ms ease`
- Frame cycles through 3–4 ASCII frames on interval to create "scanning" effect

### HUD Overlay Card
Used for sensors/devices. Image with `mix-blend-mode: multiply` halftone dot overlay in `#F3FF44`. HUD bracket corners (`::before` top-left, `::after` bottom-right). On hover: brackets appear, scan line runs top→bottom (`1px #FF5A0E 35% opacity`, 900ms), caption tag appears bottom-left in `[ BRACKET ]` style.

### Testimonial / Quote Block
Dark section. Cream text. Client name `#B0B0A9`. Quote mark in `#FF5A0E`. Horizontal drag/scroll for multiple testimonials. Progress indicator: thin `1px #B0B0A9` line with `#FF5A0E` fill tracking scroll progress.

### Stat / Metrics Bar
3-column grid. Each cell: large number in `#FF5A0E` Archivo 700 at `3rem`, label below in `#B0B0A9` Archivo 400 `0.857rem`. Separator: `1px rgba(255,254,241,0.08)` vertical line between cells.

### Blog / Insight Accordion
Collapsed state: `1px #B0B0A9` border bottom, row height `72px`, title `#FFFEF1` H4, date `#B0B0A9`, `[ + ]` expand icon right. Expanded state: full article preview + `[ READ NOW → ]` in orange. Yellow (`#F3FF44`) background chip used only for "CLOSED" tag state (closed for submissions / waitlisted).

### FAQ Accordion
Cream section. `0px` radius blocks. `1px rgba(25,25,24,0.1)` bottom border. Question: `#191918` H4. Expanded: body text `#191918` 1rem. `[ + ] → [ − ]` icon in `#FF5A0E`.

### Horizontal Scroll Section (Disciplines)
600vh sticky container. 6 × 100vw panels. CSS Scroll Timeline: `animation-timeline: scroll(root); animation-range: entry 0% exit 100%`. Each panel: dark canvas, full-bleed, discipline name H1 cream, visual (halftone/ASCII), deliverable tags in grey. Progress bar: `4px` height, `#FF5A0E` fill, `position: fixed; bottom: 40px; left: 0;` (above chapter bar). Collapses to vertical stack below 768px.

### Process Steps
Dark section. Numbered steps `[ 01 ]` through `[ 05 ]` in yellow monospace. Step title H3 cream. Description body grey. Right side: image with halftone treatment. On scroll entry: scan line fires, number flickers (TextScramble 320ms).

### Coverage Map
Cream or dark section. SVG or image base map. Hotspot pins in `#FF5A0E`. On hover: popout showing zone name, airspace classification (CTR/NOTAM status), coverage radius. Legend: `#B0B0A9` labels.

### Footer
Dark canvas, full bleed. Logo wordmark top-left. Nav links in two columns, `#B0B0A9`, hover `#FFFEF1`. Social icons (outline, `#B0B0A9`, hover orange). Legal text `0.786rem` `rgba(255,254,241,0.35)`. Orange `[ BRIEF US ]` CTA repeated bottom-right.

---

## Image Treatment

### Mode A — Halftone Reveal
Source image converted to halftone dot pattern in `#F3FF44` (on dark sections) or `#FF5A0E` (on cream sections). Dot pattern fades from halftone → full colour on scroll entry. `mix-blend-mode: multiply` for cream sections.

### Mode B — Bayer Dither Overlay
Photographic image with subtle Bayer dither pattern at 6% opacity in cream overlay. Used for aerial photography sections. Creates a raw, data-capture aesthetic.

### Mode C — Background Halftone Texture
Full-section halftone dot grid as CSS background, `rgba(243,255,68,0.04)` on dark sections. Adds depth without image cost.

### ASCII Card Mode
Pre-composed ASCII art of drone equipment, sensor arrays, or topographic contour lines. Displayed on `<pre>` blocks in `#F3FF44` monospace. Used exclusively on service/discipline cards as a hover reveal.

---

## Motion System

**Easing tokens:**
- `--ease-surgical: cubic-bezier(0.2, 0, 0, 1)` — all UI interactions (hover, click)
- `--ease-reveal: cubic-bezier(0.23, 1, 0.32, 1)` — scroll entry reveals
- `--ease-data: linear` — data counters, progress fills

| Animation | Trigger | Duration | Easing | Property |
|---|---|---|---|---|
| HUD bracket reveal | hover | 200ms | surgical | opacity 0→1 |
| Card border glow | hover | 150ms | surgical | border-color |
| Scan line | scroll entry (IntersectionObserver) | 900ms | linear | top 0%→100% |
| Section fade-in | scroll entry | 400ms | reveal | opacity + translateY(12px→0) |
| TextScramble | scroll entry | 640ms | — | character swap RAF |
| ASCII frame cycle | hover active | 200ms/frame | — | pre content swap |
| Horizontal scroll | wheel/scroll | — | CSS Scroll Timeline | translateX |
| Stat counter | scroll entry | 1200ms | data | number increment |
| Marquee | continuous | 36px/s | linear | translateX loop |
| View Transition | page nav | 250ms out / 300ms in | surgical | opacity + translateY(6px) |

**TextScramble spec:**
- 640ms duration, 16 frames, RAF-driven
- Character pool: `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()`
- Flash colour: `#F3FF44` (dark sections) / `#FF5A0E` (cream sections)
- Triggers on IntersectionObserver entry for H1/H2 elements

---

## [ BRACKET ] Syntax

Space-padded brackets used for labels, section numbers, CTAs, and status tags.

```css
.bracket-label::before { content: '[ '; }
.bracket-label::after  { content: ' ]'; }
.bracket-label {
  font-family: 'Courier New', monospace;
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--grey);
}
.bracket-label:hover::before { transform: translateX(-4px); }
.bracket-label:hover::after  { transform: translateX(4px); }
```

---

## Responsive Behavior

| Breakpoint | Change |
|---|---|
| < 1280px | Container max-width reduces, horizontal scroll gets narrower panels |
| < 1024px | 3-column grids → 2-column |
| < 768px | Horizontal scroll → vertical stack; chapter bar hides section name, shows `§ XX` only |
| < 480px | H1 scales to 2.5rem; signal strip marquee slows to 24px/s; ASCII cards show ASCII by default (no hover required) |

---

## Do's and Don'ts

**Do:**
- Use `#B0B0A9` for all separators, secondary text, and inactive UI — it is the system's neutral register
- Apply HUD bracket corners on every card/image hover state
- Run TextScramble on all H1/H2 elements on scroll entry
- Use ASCII overlays on all discipline/device cards
- Keep `#FF5A0E` count per section to 1–2 instances max
- Use `#F3FF44` freely on dark surfaces for data, graphs, ASCII, and secondary labels
- Write headlines in the Anduril register: short, declarative, mission-grade

**Don't:**
- Add border radius anywhere — 0px is a hard system rule
- Use `#F3FF44` as text on `#FFFEF1` backgrounds — contrast fails
- Use orange as a section background fill (only the Signal Strip CTA section is permitted)
- Add drop shadows — elevation lives in borders and surface layering only
- Write in passive voice — Huginn copy is always active tense, first-person plural ("We fly. We map. We deliver.")
- Use more than 2 typefaces — Archivo for all display/body, monospace stack for ASCII/labels only
- Introduce any other colour outside the 5-palette system

---

## Voice & Copy Direction

Inspired by Anduril's register: authority without explanation. The reader is assumed capable. Technical terms land without definition. Confidence is demonstrated through precision of claim, not volume of copy.

**Core patterns:**
- Short declarative headers: "Fly once. Know everything." / "Data outlives the flight." / "Ground truth, from altitude."
- Technical nouns as power words: orthomosaic, point cloud, GCP, BVLOS, digital twin
- Mission framing: every project is a mission, every output is intelligence
- No adjective inflation ("revolutionary", "innovative", "cutting-edge") — let the data speak
- CTAs are instructions, not invitations: `[ BRIEF US ]` not "Get in touch"

**Vocabulary in rotation:**
- Spatial intelligence, aerial intelligence, persistent surveillance, ground truth
- Data-to-decision, mission-grade, BIM-compatible, georeferenced
- Orthomosaic, point cloud, DSM/DEM, LAS/LAZ, NDVI, IFC/RCP
- CTR clearance, NOTAM coordination, BVLOS authorisation, RTK/GNSS

---

## Assets

**Fonts (self-host or Google Fonts CDN):**
- Archivo: `https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700&display=swap`
- Monospace fallback stack: `'Courier New', 'Lucida Console', 'Andale Mono', monospace`

**CSS custom properties (root):**
```css
:root {
  --black:    #191918;
  --cream:    #FFFEF1;
  --grey:     #B0B0A9;
  --orange:   #FF5A0E;
  --yellow:   #F3FF44;

  /* Dark surface layers */
  --dark-canvas:  #191918;
  --dark-card:    #222220;
  --dark-inset:   #2A2A27;
  --dark-border:  rgba(255, 254, 241, 0.08);

  /* Cream surface layers */
  --cream-canvas: #FFFEF1;
  --cream-card:   #F5F2E3;
  --cream-inset:  #EAE6D4;
  --cream-border: rgba(25, 25, 24, 0.10);

  /* Typography */
  --font-body: 'Archivo', sans-serif;
  --font-mono: 'Courier New', 'Lucida Console', monospace;

  /* Easing */
  --ease-surgical: cubic-bezier(0.2, 0, 0, 1);
  --ease-reveal:   cubic-bezier(0.23, 1, 0.32, 1);
  --ease-data:     linear;

  /* Base */
  font-size: 14px; /* 1rem = 14px */
  border-radius: 0 !important;
}
```
