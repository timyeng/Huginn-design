# Huginn — Comprehensive Design System
**Version:** 1.0  
**Date:** 2026-04-21  
**Brand:** Huginn — Spatial Intelligence Studio  
**Tagline:** Fly once. Know everything.

---

## § 1 — Brand Thesis

Huginn is named after Odin's raven of thought. In Norse mythology, Huginn flew across the world each day and returned to whisper intelligence into Odin's ear. This is not metaphor — it is operational specification. Huginn the company deploys aerial systems to capture ground truth, process it into actionable spatial data, and deliver decision-grade intelligence to the clients who need it.

This is not a drone photography service. Photography is a byproduct. The product is data: georeferenced orthomosaics, dense point clouds, digital twins, BIM-compatible models, persistent aerial surveillance contracts, thermal NDVI analysis, and 3D mesh deliverables that integrate with Revit, ArchiCAD, QGIS, and ArcGIS on day one.

The brand communicates from a position of operational authority. We do not explain our domain. We demonstrate mastery of it. Every word, every frame, every hover state should feel like a briefing, not a brochure.

**Brand pillars:**
1. **Precision** — Sub-centimetre GSD. RTK/GNSS lock. GCP-corrected. Numbers carry the argument.
2. **Intelligence** — Data outlives the flight. Raw capture is the beginning, not the end.
3. **Persistence** — Long-term contracts, recurring overflights, change-detection analysis. We are always watching.
4. **Transparency** — Airspace compliance, NOTAM coordination, CTR clearance. We operate within the rules and communicate exactly how.

---

## § 2 — Color System

### Palette

| Token | Hex | Name | Role |
|---|---|---|---|
| `--black` | `#191918` | Near-Black | Primary dark canvas; text on cream |
| `--cream` | `#FFFEF1` | Warm Cream | Primary light canvas; text on dark |
| `--grey` | `#B0B0A9` | Ash Grey | Separators, inactive states, secondary labels, default borders |
| `--orange` | `#FF5A0E` | Signal Orange | Primary accent — maximum restraint. CTAs, active stats, single highlights |
| `--yellow` | `#F3FF44` | Data Yellow | Secondary accent — more presence. Graphs, data viz, ASCII chars, image overlays, dark labels |

### Derived Tokens

```css
:root {
  /* Core palette */
  --black:    #191918;
  --cream:    #FFFEF1;
  --grey:     #B0B0A9;
  --orange:   #FF5A0E;
  --yellow:   #F3FF44;

  /* Orange variants */
  --orange-hover: #E04A00;
  --orange-dim:   rgba(255, 90, 14, 0.10);
  --orange-glow:  rgba(255, 90, 14, 0.20);

  /* Yellow variants */
  --yellow-dim:  rgba(243, 255, 68, 0.10);
  --yellow-text: #C8D400; /* yellow darkened for rare cream-surface use in chips only */

  /* Dark surface stack */
  --dark-canvas: #191918;
  --dark-card:   #222220;
  --dark-inset:  #2A2A27;
  --dark-border: rgba(255, 254, 241, 0.08);
  --dark-border-active: rgba(255, 254, 241, 0.20);

  /* Cream surface stack */
  --cream-canvas: #FFFEF1;
  --cream-card:   #F5F2E3;
  --cream-inset:  #EAE6D4;
  --cream-border: rgba(25, 25, 24, 0.10);
  --cream-border-active: rgba(25, 25, 24, 0.30);

  /* Text */
  --text-dark:    #191918;           /* headings on cream */
  --text-dark-2:  #3D3B33;           /* body on cream */
  --text-dark-3:  #B0B0A9;           /* muted/secondary on cream */
  --text-light:   #FFFEF1;           /* headings on dark */
  --text-light-2: rgba(255,254,241,0.70); /* body on dark */
  --text-light-3: rgba(255,254,241,0.40); /* muted on dark */
}
```

### Usage Rules

**Orange (`#FF5A0E`) — deploy with restraint:**
- 1–2 occurrences per section maximum
- Valid surfaces: cream canvas (as text/border), dark canvas (as text/fill for CTA buttons), Signal Strip (as full background)
- Never as a section background fill except the Signal Strip / CTA strip component
- Never combined with Yellow in the same section element (keep them isolated by surface)

**Yellow (`#F3FF44`) — data colour:**
- Valid on dark canvas only as text/character colour (`#191918` behind it = 14.8:1 contrast)
- Valid as filled chip on cream IF text inside is `#191918` (chip bg = `#F3FF44`, text = `#191918` = 17.2:1)
- NEVER as text on cream (`#FFFEF1`) — 1.4:1 ratio, full WCAG fail
- Free to use for: ASCII characters, halftone dot overlay, graph lines, progress bars, bracket labels on dark

**Grey (`#B0B0A9`):**
- The system's neutral register — anything inactive, secondary, or supporting
- Border default state before hover activation
- Never used as a heading or primary CTA text

**0px border radius — system-wide, non-negotiable.**

---

## § 3 — Typography

**Primary family:** Archivo (Google Fonts)  
**Monospace stack:** `'Courier New', 'Lucida Console', 'Andale Mono', monospace`  
**Base:** `font-size: 14px` (1rem = 14px)

```css
@import url('https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700&display=swap');

html { font-size: 14px; }
body { font-family: 'Archivo', sans-serif; }
.mono { font-family: 'Courier New', 'Lucida Console', monospace; }
```

### Type Scale

| Role | rem | px | Weight | Letter-spacing | Line-height |
|---|---|---|---|---|---|
| Display | 5rem | 70px | 700 | -0.03em | 1.0 |
| H1 | 3.85rem | 53.9px | 700 | -0.02em | 1.05 |
| H2 | 3rem | 42px | 600 | -0.015em | 1.1 |
| H3 | 2.48rem | 34.7px | 600 | -0.01em | 1.15 |
| H4 | 1.5rem | 21px | 500 | -0.005em | 1.2 |
| Body | 1rem | 14px | 400 | 0 | 1.6 |
| Small | 0.857rem | 12px | 400 | 0.02em | 1.5 |
| Mono Label | 0.786rem | 11px | 400 | 0.08em | 1 |
| Data Stat | 2.48rem | 34.7px | 700 | -0.02em | 1 |
| Caption | 0.786rem | 11px | 400 | 0.04em | 1.4 |

**Rules:**
- Negative letter-spacing on all headings — no exceptions. Creates the dense, authoritative feel.
- No italic — softness is not in the brand's register
- Uppercase only for `[ BRACKET ]` labels, navigation links, and the Signal Strip marquee
- Single yellow word emphasis allowed within H2/H3 on dark sections only
- Data Stat type is always `--orange` on cream, `--yellow` on dark

---

## § 4 — Surface System & Elevation

### Dual-Surface Architecture
Page sections alternate between **dark** (`#191918`) and **cream** (`#FFFEF1`) canvases. This alternation creates rhythm and prevents visual fatigue across long-scroll pages.

**Recommended section order:**
Dark → Cream → Dark → Dark → Cream → Dark → Cream → Dark → Dark

(Consecutive dark sections are valid for emphasis / immersion — e.g. the horizontal scroll Disciplines section followed by the Process section.)

### Surface Layering (No Shadows)
Elevation is created through background shifts, not drop shadows.

**Dark surface:**
```
Canvas  #191918         z=0
Card    #222220         z=1
Inset   #2A2A27         z=2
Border  rgba(fff,0.08)  always 1px
Active border rgba(fff,0.20)
```

**Cream surface:**
```
Canvas  #FFFEF1         z=0
Card    #F5F2E3         z=1
Inset   #EAE6D4         z=2
Border  rgba(000,0.10)  always 1px
Active border rgba(000,0.30)
```

### Texture Layers
- **Blueprint grid (dark sections):** `background-image: linear-gradient(rgba(255,254,241,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,254,241,0.02) 1px, transparent 1px); background-size: 40px 40px;`
- **Paper grain (cream sections):** SVG noise filter at 4% opacity applied via `::after` pseudo-element
- Neither texture should be visible at arm's length — they add depth in close-up only

---

## § 5 — Homepage Architecture

### § 00 — Splash Gate
**Surface:** Dark  
**Height:** 100vh  
Full-screen `#191918`. Centered: `HUGINN` in Archivo 700 Display size. Below: `[ ENTER ]` in monospace. Stores `localStorage.setItem('h-visit', '1')` — fires first visit only. Fade to black exit, 400ms.

### § 01 — Navigation (Fixed)
**Surface:** Dark, always  
Height `56px`. Position fixed, top. `z-index: 200`.  
Left: `HUGINN` wordmark, Archivo 700 1.5rem `#FFFEF1`.  
Centre: links — `MISSIONS · DISCIPLINES · PROCESS · INTELLIGENCE · CONTACT` — Archivo 400 0.857rem uppercase `#B0B0A9`, hover `#FFFEF1`. Active page: `#FF5A0E`.  
Right: `[ BRIEF US ]` — 0px radius, `#FF5A0E` bg, `#191918` text, Archivo 600 0.857rem, padding `10px 18px`.

### § 02 — Hero
**Surface:** Dark  
**Height:** 100vh  
Blueprint grid texture. Left-aligned content. Vertical center.

```
[ SPATIAL INTELLIGENCE STUDIO ]    ← mono label, yellow
HUGINN                             ← Display, cream
Fly once.                          ← H1, cream
Know everything.                   ← H1, cream

We deploy, process, and deliver    ← Body, cream/70%
aerial intelligence to the clients
who build the world's infrastructure.

[ VIEW MISSIONS ]   [ OUR DISCIPLINES → ]
orange fill          grey text
```

Below-fold anchor: `↓` chevron in grey, slow bounce.

**Stats bar (80vh from top):**
3-column: `< 1.5cm GSD` / `6 Active Disciplines` / `100+ Missions Delivered`  
Numbers in `#FF5A0E` Archivo 700 2.48rem. Labels in `#B0B0A9` 0.857rem.

### § 03 — Signal Strip (Marquee)
**Surface:** Orange fill  
Height `44px`. `#FF5A0E` background. `#191918` text. Archivo 600 13px uppercase.  
Content: `ORTHOMOSAIC · POINT CLOUD · DIGITAL TWIN · BIM INTEGRATION · GIRONDE · BORDEAUX MÉTROPOLE · AERIAL INTELLIGENCE · HUGINN · BVLOS AUTHORISED · RTK PRECISION ·`  
Continuous loop at 36px/s. Pause on hover.

### § 04 — Positioning Statement
**Surface:** Cream  
Two-column. Left: large H2 `#191918`. Right: 3 paragraphs body text `#3D3B33`.

```
Left (H2):
This is not
photography.
This is data.

Right (body):
Every flight Huginn runs returns a dataset — not just footage. 
We capture to centimetre-level precision, process through 
photogrammetry pipelines, and deliver outputs your engineers, 
architects, and analysts can put to work immediately.

Paragraph 2: Products list teaser — aerial mapping, 3D reconstruction, 
thermal analysis, persistent surveillance, virtual tour generation.

Paragraph 3: Airspace compliance note — CTR clearance, NOTAM filing, 
BVLOS authorisation where applicable.
```

`[ READ THE PROCESS → ]` link in orange, right-aligned below text.

### § 05 — Disciplines (Horizontal Scroll)
**Surface:** Dark  
**Height:** 600vh (sticky container)  

6 × 100vw panels. CSS Scroll Timeline drives `translateX`. Progress bar `4px #FF5A0E` fixed at `bottom: 44px` (above chapter bar).

**Panel structure (each):**
- Full-bleed dark canvas
- Blueprint grid
- Top-left: `[ 0X / 06 ]` yellow mono label
- H1 discipline name, cream, left-aligned
- Right side: ASCII art of primary sensor/device (pre `#F3FF44`, 8px mono)
- Below name: 2-line deliverable summary, grey body
- Bottom: `[ EXPLORE → ]` in grey, hover orange

**6 Disciplines:**
1. `[ 01 / 06 ]` ARCHITECTURE & REAL ESTATE — Orthomosaic, Point Cloud, BIM Integration (IFC/RCP)
2. `[ 02 / 06 ]` CARTOGRAPHY & TOPOGRAPHY — DEM, DSM, Contour Lines (DXF), GeoTIFF, SHP, KMZ
3. `[ 03 / 06 ]` INSPECTION & SURVEY — Annotated Reports, Thermal Maps (RJPEG), Multispectral NDVI
4. `[ 04 / 06 ]` PHOTOGRAMMETRY & 3D — Dense Point Cloud (E57/LAS/LAZ), Textured Mesh (OBJ/FBX)
5. `[ 05 / 06 ]` PERSISTENT SURVEILLANCE — Scheduled overflights, Change detection, Long-term contracts
6. `[ 06 / 06 ]` VIRTUAL INTELLIGENCE — Hosted Digital Twin, 360° Virtual Tour, Potree Point Cloud viewer

**Horizontal scroll code:**
```css
.disciplines-wrapper {
  height: 600vh;
  position: relative;
}
.disciplines-sticky {
  position: sticky;
  top: 0;
  height: 100vh;
  overflow: hidden;
}
.disciplines-track {
  display: flex;
  width: 600vw;
  height: 100%;
  animation: scroll-disciplines linear;
  animation-timeline: scroll(root);
  animation-range: entry 0% exit 100%;
}
@keyframes scroll-disciplines {
  from { transform: translateX(0); }
  to   { transform: translateX(-500vw); }
}
```

### § 06 — Precision Metrics
**Surface:** Dark  
4-column metric grid. Yellow numbers, grey labels.

```
< 1.5cm     |   < 2cm     |    50+        |    RTK
GSD with GCP | Horizontal  | Equipment    | GNSS Lock
             | Accuracy    | Sensors      | Standard
```

Below: body paragraph on measurement methodology. Right: halftone aerial image (Mode A — yellow dots → colour reveal on scroll).

### § 07 — Missions (Case Studies)
**Surface:** Cream  
Section header: H2 `#191918` left. `[ ALL MISSIONS → ]` orange right.

3-column card grid (or 2 + 1 featured large):
- Card: `#F5F2E3` fill, 1px `rgba(0,0,0,0.1)` border, 0px radius
- Top: aerial image with Mode B dither overlay (6% Bayer dither)
- Bottom: mission name H4, location `#B0B0A9`, discipline tag `[ CARTOGRAPHY ]` in grey chip
- Hover: HUD brackets appear (orange), image brightens, `[ VIEW MISSION → ]` slides up from bottom

### § 08 — Technology & Sensors
**Surface:** Dark  
Blueprint grid. H2 cream left.

4-column sensor grid:

| RGB | Thermal IR | Multispectral | LiDAR-Ready |
|---|---|---|---|
| ASCII drone art | ASCII thermal sensor art | ASCII lens array art | ASCII LiDAR pod art |
| DJI L2 / P4 RTK | DJI Zenmuse H20T | MicaSense Altum-PT | DJI Zenmuse L2 |
| 45MP / 20MP | Radiometric RJPEG | 5-band NDVI | 240,000 pts/sec |
| GeoTIFF, DNG | TIFF, CSV | TIFF, NDVI Index | LAS/LAZ, E57 |

Each cell: dark card `#222220`, 1px `--dark-border`, ASCII art hover overlay, sensor spec in mono labels.

### § 09 — Intelligence Section (Blog / Insights)
**Surface:** Cream  
Section header H2. Expandable accordion rows.

Each row: 72px collapsed height. `1px rgba(0,0,0,0.1)` border bottom. Title H4 `#191918`. Date `#B0B0A9` small. `[ + ]` expander right.  
Expanded: article summary body, image right, `[ READ NOW → ]` orange.  
Yellow chip tag `[ CLOSED ]` for submissions-closed articles.

### § 10 — Process
**Surface:** Dark  
5-step process. Left: numbered steps. Right: aerial image with Mode A halftone.

```
[ 01 ] MISSION BRIEF
       Define objectives, airspace assessment, NOTAM coordination

[ 02 ] FLIGHT EXECUTION
       RTK/GNSS-locked multi-pass, GCP placement, sensor calibration

[ 03 ] DATA PROCESSING
       SfM photogrammetry, point cloud densification, mesh generation

[ 04 ] QA & GEOREFERENCING
       GCP correction, absolute accuracy check, format conversion

[ 05 ] DELIVERY
       Cloud-hosted viewer + raw files (GeoTIFF, LAS/LAZ, IFC, OBJ)
```

On scroll entry: TextScramble fires on each number. Scan line runs across the image.

### § 11 — Surveillance & Long-Term Contracts
**Surface:** Dark  
Full-width section. Large H2 cream: "We don't just come once."

3-column feature cards. Each card `#222220`:
- Recurring Overflights — scheduled, automated flight logging
- Change Detection — before/after comparison, delta mapping
- Continuous Intelligence — live alerts on structural or land change

Right: animated counter — "372 scheduled flights completed to date" — number increments on entry.

### § 12 — Coverage Map
**Surface:** Cream  
SVG map of operational region (Gironde / Bordeaux Métropole + surrounding). Orange hotspot pins. Hover: zone popout showing airspace class (CTR / NOTAM required / open), typical GSD achieved, past mission count.

Legend: `#B0B0A9` labels. `[ REQUEST COVERAGE → ]` orange CTA below.

### § 13 — Testimonials
**Surface:** Dark  
Horizontal drag/scroll testimonials. Each card: split-view — quote left `#FFFEF1`, client photo right (Mode B dither overlay). Quote mark `#FF5A0E`. Client name `#B0B0A9`. Discipline tag `[ ARCHITECTURE ]` yellow chip.

Progress indicator: `1px #B0B0A9` track, `#FF5A0E` fill, tracks drag position.

**Sample testimonials (placeholder):**
- "The E57 file came in georeferenced and loaded into Revit in under 10 minutes. That doesn't happen." — Structural Engineer, Bordeaux
- "NOTAM clearance was handled before we even asked. The data was on the server 48 hours after the flight." — Site Manager, Infrastructure
- "We replaced two weeks of scaffolding surveys with one Huginn mission." — Construction Director

### § 14 — Signal CTA Section
**Surface:** Orange fill (`#FF5A0E`)  
Full-width, 280px height. Centered.

```
READY TO FLY?         ← H2, #191918
Brief us on your mission.  ← body, #191918/70%

[ SEND A BRIEF ]   [ DOWNLOAD CAPABILITY DECK ]
#191918 bg / cream    grey border / #191918 text
```

### § 15 — FAQ
**Surface:** Cream  
H2 left: "Common questions." Accordion blocks.

10 FAQ items:
1. What file formats do you deliver?
2. Can you fly in controlled airspace (CTR)?
3. How accurate is RTK without GCPs?
4. What's the difference between a DSM and a DEM?
5. Can your outputs integrate with Revit / ArchiCAD / QGIS?
6. Do you offer long-term surveillance contracts?
7. How long does data processing take after the flight?
8. What sensors do you fly for NDVI / agricultural analysis?
9. What is BVLOS and do you have authorisation?
10. How do you handle METAR/TAF weather monitoring on mission day?

### § 16 — Footer
**Surface:** Dark  
Full bleed. 3-column grid.

Col 1: `HUGINN` wordmark large. Tagline "Fly once. Know everything." `#B0B0A9`.  
Col 2: Navigation links in `#B0B0A9`, hover `#FFFEF1`. Sections: Missions / Disciplines / Process / Intelligence / Contact.  
Col 3: Contact block. Email `#B0B0A9`, hover orange. `[ BRIEF US ]` orange CTA.  
Bottom rule: `1px rgba(255,254,241,0.08)`. Legal text 0.786rem `rgba(255,254,241,0.30)`. Right: "© 2026 Huginn. All missions reserved."

### Fixed Chapter Bar (All Pages)
`position: fixed; bottom: 0; width: 100%; height: 40px; background: #191918; z-index: 100;`  
Archivo/mono 10px. Format: `§ XX · SECTION NAME`. Number `#F3FF44`. Separator + name `#B0B0A9`. Updates via IntersectionObserver on each section.

---

## § 6 — Component Library

### Button System
```
Primary (CTA):
  bg: #FF5A0E  |  text: #191918  |  border: none  |  radius: 0px
  hover: bg #E04A00
  padding: 12px 24px  |  Archivo 600 0.857rem uppercase

Secondary (Outline):
  bg: transparent  |  text: #191918 or #FFFEF1  |  border: 1px #B0B0A9  |  radius: 0px
  hover: border-color #FF5A0E, text #FF5A0E
  padding: 12px 24px

Ghost (Text):
  bg: transparent  |  text: #B0B0A9  |  border: none
  hover: text #FFFEF1 or #191918 (depends on surface)

Data Button (Dark section):
  bg: #F3FF44  |  text: #191918  |  radius: 0px  |  use rarely
```

### HUD Corner Brackets
```css
.hud-frame { position: relative; }

.hud-frame::before {
  content: '';
  position: absolute;
  top: 10px; left: 10px;
  width: 16px; height: 16px;
  border-top: 1px solid var(--orange);
  border-left: 1px solid var(--orange);
  opacity: 0;
  transition: opacity 200ms var(--ease-surgical);
  pointer-events: none;
}

.hud-frame::after {
  content: '';
  position: absolute;
  bottom: 10px; right: 10px;
  width: 16px; height: 16px;
  border-bottom: 1px solid var(--orange);
  border-right: 1px solid var(--orange);
  opacity: 0;
  transition: opacity 200ms var(--ease-surgical);
  pointer-events: none;
}

.hud-frame:hover::before,
.hud-frame:hover::after {
  opacity: 1;
}

/* Dark section variant: yellow brackets */
.dark-section .hud-frame::before,
.dark-section .hud-frame::after {
  border-color: var(--yellow);
}
```

### [ BRACKET ] Labels
```css
.bracket-label {
  font-family: 'Courier New', monospace;
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--grey);
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.bracket-label::before { 
  content: '['; 
  display: inline-block;
  transition: transform 150ms var(--ease-surgical);
}
.bracket-label::after { 
  content: ']'; 
  display: inline-block;
  transition: transform 150ms var(--ease-surgical);
}
.bracket-label:hover::before { transform: translateX(-4px); }
.bracket-label:hover::after  { transform: translateX(4px); }
```

### ASCII Card Effect
```css
.ascii-card {
  position: relative;
  overflow: hidden;
  background: var(--dark-card);
  border: 1px solid var(--dark-border);
}

.ascii-overlay {
  position: absolute;
  inset: 0;
  font-family: 'Courier New', monospace;
  font-size: 8px;
  line-height: 1;
  color: var(--yellow);
  background: var(--dark-canvas);
  opacity: 0;
  transition: opacity 300ms var(--ease-surgical);
  pointer-events: none;
  padding: 16px;
  letter-spacing: 0;
  white-space: pre;
  overflow: hidden;
}

.ascii-card:hover .ascii-overlay { opacity: 1; }
```

**ASCII art system:**
Maintain a library of pre-composed ASCII frames for each service type:
- Drone (top-down view): shows rotors, body, gimbal
- Thermal sensor: lens array pattern
- Topographic lines: contour elevation view
- Point cloud: dot-pattern 3D view
- LiDAR pod: sensor aperture pattern

Use 3–4 frames per card, cycle every 200ms on `setInterval` on mouseenter.

**Sample ASCII drone (7×7 cells):**
```
  /|\ 
 ( o )
  \|/
--[==]--
  |||
 (   )
  ---
```

### Scan Line Animation
```css
.scan-target {
  position: relative;
  overflow: hidden;
}

.scan-target::after {
  content: '';
  position: absolute;
  left: 0; right: 0;
  top: 0%;
  height: 1px;
  background: rgba(255, 90, 14, 0.35);
  pointer-events: none;
  opacity: 0;
}

/* Triggered via JS IntersectionObserver */
.scan-target.is-scanning::after {
  opacity: 1;
  animation: scan-line 900ms linear forwards;
}

@keyframes scan-line {
  from { top: 0%; }
  to   { top: 100%; }
}
```

### TextScramble System
```javascript
class TextScramble {
  constructor(el) {
    this.el = el;
    this.chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()';
    this.flashColor = el.closest('.dark-section') ? '#F3FF44' : '#FF5A0E';
    this.update = this.update.bind(this);
  }
  setText(newText) {
    const oldText = this.el.innerText;
    const length = Math.max(oldText.length, newText.length);
    const promise = new Promise(resolve => this.resolve = resolve);
    this.queue = [];
    for (let i = 0; i < length; i++) {
      const from = oldText[i] || '';
      const to = newText[i] || '';
      const start = Math.floor(Math.random() * 16);
      const end = start + Math.floor(Math.random() * 16);
      this.queue.push({ from, to, start, end });
    }
    cancelAnimationFrame(this.frameRequest);
    this.frame = 0;
    this.update();
    return promise;
  }
  update() {
    let output = '';
    let complete = 0;
    for (let i = 0, n = this.queue.length; i < n; i++) {
      let { from, to, start, end, char } = this.queue[i];
      if (this.frame >= end) {
        complete++;
        output += to;
      } else if (this.frame >= start) {
        if (!char || Math.random() < 0.28) {
          char = this.chars[Math.floor(Math.random() * this.chars.length)];
          this.queue[i].char = char;
        }
        output += `<span style="color:${this.flashColor}">${char}</span>`;
      } else {
        output += from;
      }
    }
    this.el.innerHTML = output;
    if (complete === this.queue.length) {
      this.resolve();
    } else {
      this.frameRequest = requestAnimationFrame(this.update);
      this.frame++;
    }
  }
}

// Init on IntersectionObserver
const scrambleObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const scramble = new TextScramble(entry.target);
      scramble.setText(entry.target.dataset.text || entry.target.innerText);
      scrambleObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('[data-scramble]').forEach(el => {
  el.dataset.text = el.innerText;
  scrambleObserver.observe(el);
});
```

### Signal Strip (Marquee)
```css
.signal-strip {
  width: 100%;
  height: 44px;
  background: var(--orange);
  overflow: hidden;
  display: flex;
  align-items: center;
}

.signal-strip-track {
  display: flex;
  gap: 0;
  animation: marquee-scroll 28s linear infinite;
  white-space: nowrap;
}

.signal-strip:hover .signal-strip-track {
  animation-play-state: paused;
}

.signal-strip-item {
  font-family: 'Archivo', sans-serif;
  font-size: 13px;
  font-weight: 600;
  text-transform: uppercase;
  color: var(--black);
  padding: 0 24px;
  letter-spacing: 0.06em;
}

@keyframes marquee-scroll {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}
```

---

## § 7 — Image Treatment System

### Mode A — Halftone Reveal
Drone/aerial imagery converted to halftone dot pattern. On dark sections: `#F3FF44` dots. On cream sections: `#FF5A0E` dots. On scroll entry, CSS filter or canvas transition reveals the full-colour photograph beneath the halftone layer.

Implementation approach:
- Layer 1: original photo `opacity: 0 → 1` on scroll (1200ms ease-reveal)
- Layer 2: CSS halftone overlay (SVG filter or background-image dot pattern) `opacity: 1 → 0` on scroll
- Result: halftone → photograph reveal

```css
.halftone-container { position: relative; overflow: hidden; }

.halftone-overlay {
  position: absolute;
  inset: 0;
  background-image: radial-gradient(circle, var(--yellow) 1px, transparent 1px);
  background-size: 4px 4px;
  mix-blend-mode: screen; /* dark sections */
  opacity: 1;
  transition: opacity 1200ms var(--ease-reveal);
}

.halftone-container.is-visible .halftone-overlay { opacity: 0; }
.halftone-container.is-visible .halftone-photo   { opacity: 1; }
```

### Mode B — Bayer Dither Overlay
Subtle pixel dither pattern at 6% opacity over photographic content. Creates raw, data-capture aesthetic. Implemented via SVG `feTurbulence` filter or a small PNG tile at `opacity: 0.06`.

```css
.dither-image {
  position: relative;
}
.dither-image::after {
  content: '';
  position: absolute;
  inset: 0;
  background-image: url('data:image/png;base64,...'); /* 4x4 Bayer tile */
  background-size: 4px 4px;
  background-repeat: repeat;
  opacity: 0.06;
  mix-blend-mode: overlay;
  pointer-events: none;
}
```

### Mode C — Background Halftone Texture
Section-level halftone as CSS background, no image needed. For dark sections:
```css
.halftone-bg {
  background-image: radial-gradient(circle, rgba(243,255,68,0.04) 1px, transparent 1px);
  background-size: 12px 12px;
}
```

### ASCII Art Overlay
Applied to discipline cards and sensor/technology sections. Pre-composed ASCII art in `<pre>` blocks. Transitions from hidden to visible on hover. Yellow characters (`#F3FF44`) on dark card background. Used for: drone hardware, sensor arrays, topographic contour art.

---

## § 8 — Motion System

### Easing Tokens
```css
:root {
  --ease-surgical: cubic-bezier(0.2, 0, 0, 1);   /* UI interactions */
  --ease-reveal:   cubic-bezier(0.23, 1, 0.32, 1); /* scroll reveals */
  --ease-data:     linear;                          /* counters, progress */
}
```

### Animation Catalogue

| Element | Trigger | Duration | Easing | Properties |
|---|---|---|---|---|
| HUD brackets | Hover | 200ms | surgical | opacity 0→1 |
| Card border | Hover | 150ms | surgical | border-color |
| Card scale | Hover | 200ms | surgical | scale 1→1.02 |
| ASCII overlay | Hover | 300ms | surgical | opacity 0→1 |
| Scan line | IO entry | 900ms | linear | top 0%→100% |
| Section fade-in | IO entry | 400ms | reveal | opacity + translateY(12px→0) |
| TextScramble | IO entry | 640ms | — | character swap, RAF |
| ASCII frames | Hover active | 200ms/frame | — | pre content swap |
| Halftone reveal | IO entry | 1200ms | reveal | overlay opacity 1→0 |
| Stat counter | IO entry | 1200ms | data | number increment |
| Horizontal scroll | Scroll | — | CSS Timeline | translateX |
| Signal Strip | Continuous | 28s loop | linear | translateX |
| View Transition | Page nav | 250ms out / 300ms in | surgical | opacity + translateY(6px) |
| Splash exit | Click | 400ms | surgical | opacity 1→0 |

### View Transition (Page Navigation)
```css
@view-transition { navigation: auto; }

::view-transition-old(root) {
  animation: 250ms var(--ease-surgical) both fade-and-lift;
}
::view-transition-new(root) {
  animation: 300ms var(--ease-reveal) both fade-and-drop;
}

@keyframes fade-and-lift {
  to { opacity: 0; transform: translateY(-6px); }
}
@keyframes fade-and-drop {
  from { opacity: 0; transform: translateY(6px); }
}
```

### IntersectionObserver Setup
```javascript
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -10% 0px' });

document.querySelectorAll('[data-reveal]').forEach(el => revealObserver.observe(el));
```

CSS counterpart:
```css
[data-reveal] {
  opacity: 0;
  transform: translateY(12px);
  transition: opacity 400ms var(--ease-reveal), transform 400ms var(--ease-reveal);
}
[data-reveal].is-visible {
  opacity: 1;
  transform: translateY(0);
}
```

---

## § 9 — Responsive Behavior

| Breakpoint | Key Changes |
|---|---|
| 1440px+ | Full layout, all columns, horizontal scroll active |
| 1280px | Container reduces to 88vw |
| 1024px | 3-col grids → 2-col; case study cards 2-col |
| 768px | Horizontal Disciplines → vertical stack; chapter bar shows `§ XX` only |
| 640px | H1 → 2.85rem; Signal Strip font 11px; Testimonials → single column drag |
| 480px | H1 → 2.5rem; Stats bar → 1-col stacked; ASCII cards show ASCII by default (no hover needed) |

**Horizontal scroll fallback (< 768px):**
```css
@media (max-width: 768px) {
  .disciplines-wrapper { height: auto; }
  .disciplines-sticky  { position: relative; height: auto; overflow: visible; }
  .disciplines-track   { flex-direction: column; width: 100%; animation: none; }
  .disciplines-track > * { width: 100%; }
}
```

---

## § 10 — Copy System

### Voice Principles (Anduril-register adaptation)

Huginn does not pitch. It briefs. Copy assumes the reader is technically literate, operationally serious, and evaluating Huginn against capable competitors. We earn trust through precision of claim, not volume.

**Five rules:**
1. **Declarative.** Short sentences. Active voice. "We process. We deliver." Not "Our team is able to provide."
2. **Technical nouns carry weight.** Let "LAS/LAZ", "BVLOS authorisation", "GCP-corrected" do the heavy lifting. Do not define them.
3. **No adjective inflation.** "Revolutionary", "innovative", "cutting-edge" are banned. Show the number instead.
4. **Mission framing.** Every project is a mission. Every output is intelligence. Every deliverable is ground truth.
5. **CTAs are orders, not invitations.** `[ BRIEF US ]` not "Get in touch". `[ VIEW MISSION ]` not "See our work".

### Headline Bank

**Hero / Above Fold:**
- "Fly once. Know everything."
- "Data outlives the flight."
- "Ground truth, from altitude."
- "Aerial intelligence. Delivered."
- "We don't record. We map."
- "The sky is the sensor. We are the intelligence."

**Mission Section:**
- "Every flight is a mission."
- "From flight plan to file delivery."
- "Orthomosaic. Point cloud. Yours."

**Surveillance:**
- "We don't just come once."
- "Persistent aerial intelligence."
- "Scheduled. Georeferenced. Always current."

**CTA:**
- "Ready to fly?"
- "Brief us on your mission."
- "Start with a conversation. End with ground truth."

### Microcopy

| Context | Text |
|---|---|
| Primary CTA | `[ BRIEF US ]` |
| Secondary CTA | `[ VIEW MISSIONS →]` |
| Section expand | `[ + ]` / `[ − ]` |
| Navigation active | Current page link in `#FF5A0E` |
| Blog tag: open | `[ OPEN ]` — grey chip |
| Blog tag: closed | `[ CLOSED ]` — yellow chip, `#191918` text |
| Discipline tag | `[ CARTOGRAPHY ]` / `[ INSPECTION ]` etc. — grey chip |
| Error state | `[ MISSION FAILED — try again ]` |
| Form success | `[ BRIEF RECEIVED — we'll respond within 24h ]` |
| Loading | `[ PROCESSING... ]` — characters scramble |

---

## § 11 — Engineering Spec

### CSS Custom Properties (Complete)
```css
:root {
  /* Palette */
  --black:        #191918;
  --cream:        #FFFEF1;
  --grey:         #B0B0A9;
  --orange:       #FF5A0E;
  --orange-hover: #E04A00;
  --orange-dim:   rgba(255, 90, 14, 0.10);
  --yellow:       #F3FF44;
  --yellow-dim:   rgba(243, 255, 68, 0.10);

  /* Dark surface */
  --dark-canvas:  #191918;
  --dark-card:    #222220;
  --dark-inset:   #2A2A27;
  --dark-border:  rgba(255, 254, 241, 0.08);

  /* Cream surface */
  --cream-canvas: #FFFEF1;
  --cream-card:   #F5F2E3;
  --cream-inset:  #EAE6D4;
  --cream-border: rgba(25, 25, 24, 0.10);

  /* Text — dark surface */
  --text-light:   #FFFEF1;
  --text-light-2: rgba(255, 254, 241, 0.70);
  --text-light-3: rgba(255, 254, 241, 0.40);

  /* Text — cream surface */
  --text-dark:    #191918;
  --text-dark-2:  #3D3B33;
  --text-dark-3:  #B0B0A9;

  /* Typography */
  --font-body:    'Archivo', sans-serif;
  --font-mono:    'Courier New', 'Lucida Console', monospace;
  --base-size:    14px;

  /* Easing */
  --ease-surgical: cubic-bezier(0.2, 0, 0, 1);
  --ease-reveal:   cubic-bezier(0.23, 1, 0.32, 1);
  --ease-data:     linear;
}

/* Hard resets */
*, *::before, *::after {
  box-sizing: border-box;
  border-radius: 0 !important;
}
html { font-size: 14px; scroll-behavior: smooth; }
body {
  font-family: var(--font-body);
  background: var(--dark-canvas);
  color: var(--text-light);
  margin: 0;
  -webkit-font-smoothing: antialiased;
}
```

### Accessibility
- All interactive elements: focus-visible outline `2px solid #FF5A0E`, offset `2px`
- Minimum tap target: 44×44px
- All images: descriptive `alt` text
- ASCII art: `aria-hidden="true"` + `role="presentation"` (decorative)
- TextScramble elements: `aria-label` set to final text before scramble fires
- Colour contrast compliance (all pairs checked):
  - `#191918` / `#FFFEF1` → 17.2:1 AAA ✓
  - `#FF5A0E` / `#191918` → 4.8:1 AA ✓
  - `#F3FF44` / `#191918` → 14.8:1 AAA ✓
  - `#B0B0A9` / `#191918` → 5.4:1 AA ✓
  - `#F3FF44` / `#FFFEF1` → 1.4:1 FAIL ✗ — never use

### Suggested Stack
- **Framework:** Astro (static first, islands for interactive) or Next.js
- **CSS approach:** CSS custom properties + vanilla CSS modules. No Tailwind (too many utility classes would break the system's intentionality).
- **Motion:** GSAP for complex sequences, native CSS for standard reveals
- **Scroll:** CSS Scroll Timeline (native) with `@starting-style` for older browser fallback
- **3D / Point Cloud viewer:** Potree.js for embedded point cloud delivery
- **Map:** Mapbox GL JS or Leaflet for coverage map
- **Font loading:** `<link rel="preconnect">` + `font-display: swap`

---

## § 12 — Agent Prompt Guide

Use the following prompts when asking an AI agent to generate content, code, or design assets for Huginn.

**Color reference (always include in agent prompts):**
```
Brand: Huginn — Spatial Intelligence Studio
Palette: #191918 (near-black), #FFFEF1 (warm cream), #B0B0A9 (ash grey), #FF5A0E (signal orange — use sparingly), #F3FF44 (data yellow — dark surfaces only)
Font: Archivo. Base: 1rem=14px. H1=3.85rem, H2=3rem, H3=2.48rem, H4=1.5rem, body=1rem.
Rules: 0px border radius everywhere. No drop shadows. Yellow only on dark (#191918) backgrounds.
Voice: Anduril-register. Declarative. Mission-framed. No adjective inflation. CTAs are orders.
```

**8 Example Prompts:**

1. **Hero section (dark):**
"Build an HTML hero section for Huginn using: bg #191918, blueprint grid (rgba(255,254,241,0.02) 1px/40px), H1 Archivo 700 3.85rem #FFFEF1 reading 'Fly once. / Know everything.', subhead #B0B0A9, primary CTA [ VIEW MISSIONS ] #FF5A0E bg #191918 text, secondary [ OUR DISCIPLINES → ] #B0B0A9 text. HUD bracket corners on both buttons. TextScramble on H1 on IO entry. Stats bar below: 3 cols, numbers #FF5A0E 2.48rem 700, labels #B0B0A9 0.857rem."

2. **Discipline card (dark, with ASCII):**
"Build a discipline card for 'Cartography & Topography'. Card: #222220 bg, 1px rgba(255,254,241,0.08) border, 0px radius, 32px padding. Front: [ 02 ] yellow mono label, discipline name H3 #FFFEF1, deliverables body #B0B0A9. ASCII overlay on hover: pre block, font-size 8px, color #F3FF44, bg #191918, opacity 0→1 300ms. ASCII shows topographic contour lines as ASCII art. HUD brackets appear on hover (yellow, 16×16px corners)."

3. **Stat / metrics bar (dark):**
"Create a 4-column metrics bar: bg #191918, 1px rgba(255,254,241,0.08) vertical dividers. Each cell: large number Archivo 700 2.48rem #FF5A0E, label below Archivo 400 0.857rem #B0B0A9. Values: < 1.5cm GSD / < 2cm Accuracy / 50+ Sensors / RTK GNSS. Animate each number from 0 to value on IntersectionObserver entry, 1200ms linear."

4. **Case study card (cream):**
"Build a mission card: bg #F5F2E3, 1px rgba(25,25,24,0.1) border, 0px radius. Top: aerial image with Mode B dither overlay (pseudo-element, Bayer dither 6% opacity, mix-blend-mode overlay). Bottom: mission title H4 #191918, location small #B0B0A9, discipline tag chip [ CARTOGRAPHY ] 0px radius #EAE6D4 bg #B0B0A9 text. Hover: HUD brackets (orange, 16×16px), [ VIEW MISSION → ] text slides up from bottom edge, image brightens filter(brightness(1.05))."

5. **Process step (dark):**
"Build a numbered process step. Left: [ 01 ] in 'Courier New' 11px #F3FF44, label below H3 Archivo 600 2.48rem #FFFEF1, description body #B0B0A9. Right: aerial image with Mode A halftone (yellow dot overlay opacity 1→0 on IO entry). On IO entry: TextScramble fires on [ 01 ] number (640ms, flash yellow chars), then scan line runs across image (1px #FF5A0E 35% opacity, 900ms top to bottom)."

6. **FAQ accordion (cream):**
"Build FAQ accordion: cream canvas #FFFEF1, paper grain texture (SVG noise ::after 4% opacity). Each item: 1px rgba(25,25,24,0.1) border-bottom, no other borders, 0px radius, 64px collapsed height. Question Archivo 500 1.5rem #191918. [ + ] icon right in #FF5A0E. Expanded: body Archivo 400 1rem #3D3B33, 16px gap. Smooth height animation 300ms ease-surgical. Multiple items can be open simultaneously."

7. **Signal CTA section (orange):**
"Build the CTA strip: 100% width, 280px height, bg #FF5A0E. Centered flex column. H2 Archivo 600 3rem #191918 'Ready to fly?'. Subhead Archivo 400 1rem rgba(25,25,24,0.70). Two buttons: [ SEND A BRIEF ] — bg #191918, text #FFFEF1, 0px radius; [ DOWNLOAD CAPABILITY DECK ] — bg transparent, border 1px #191918, text #191918. Gap 16px. 24px gap between H2 and buttons."

8. **Horizontal scroll disciplines (§ 05):**
"Build the horizontal scroll disciplines section: sticky wrapper 600vh, track 6×100vw panels. CSS Scroll Timeline: animation-timeline scroll(root), animation-range entry 0% exit 100%, translateX 0→-500vw. Each panel: bg #191918, blueprint grid. Top-left: [ 0X / 06 ] yellow mono. H1 Archivo 700 3.85rem #FFFEF1 discipline name. Right side: pre ASCII art of relevant sensor, 8px monospace #F3FF44. Bottom: [ EXPLORE → ] #B0B0A9 hover #FF5A0E. Progress bar: 4px height, bg #FF5A0E, position fixed bottom 44px, width tracks scroll progress. Mobile (<768px): vertical stack, animation: none."

---

## § 13 — Spatial Intelligence Terminology Reference

| Term | Definition | Context in Huginn |
|---|---|---|
| GSD | Ground Sampling Distance — real-world size of one pixel | Precision metric: < 1.5cm GSD with GCP |
| SfM | Structure from Motion — photogrammetry pipeline | Core processing method |
| RTK | Real-Time Kinematic — GPS correction to cm accuracy | Standard on all mapping missions |
| GNSS | Global Navigation Satellite System | RTK GNSS lock = default hardware requirement |
| GCP | Ground Control Point — physical markers for georeferencing | Required for highest accuracy deliverables |
| DSM | Digital Surface Model — elevation including objects | Delivered on all topographic missions |
| DEM | Digital Elevation Model — bare-earth elevation | Distinction from DSM — vegetation/structure removed |
| Orthomosaic | Geometrically corrected aerial mosaic image | GeoTIFF primary deliverable, every mapping mission |
| Point Cloud | 3D array of georeferenced points | LAS/LAZ/E57 format, BIM-compatible |
| LAS/LAZ | Point cloud binary format (raw/compressed) | Standard output for AEC and survey clients |
| NDVI | Normalized Difference Vegetation Index | Multispectral analysis — agricultural/environmental |
| CTR | Controlled Traffic Region — regulated airspace | Requires coordination for Bordeaux Métropole operations |
| NOTAM | Notice to Air Missions — airspace restriction alert | Filed before every controlled-airspace mission |
| BVLOS | Beyond Visual Line of Sight — extended-range flight | Requires DGAC authorisation in France |
| Digital Twin | Full 3D spatial model of a real-world asset | Hosted Potree viewer or BIM-compatible export |
| IFC | Industry Foundation Classes — BIM open standard | Architecture/construction deliverable format |
| RCP/RCS | Recap Point Cloud — Autodesk native format | Revit-direct import format |
| E57 | Point cloud interchange format | Scanner-compatible, CAD-neutral |
| GeoTIFF | Georeferenced raster image format | Standard orthomosaic delivery |
| SHP/KMZ | Shapefile / Google Earth format | GIS deliverable for cadastral/environmental clients |
