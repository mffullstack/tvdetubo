---
name: Paddock Diary
colors:
  surface: '#111319'
  surface-dim: '#111319'
  surface-bright: '#373940'
  surface-container-lowest: '#0c0e14'
  surface-container-low: '#191b22'
  surface-container: '#1d1f26'
  surface-container-high: '#282a30'
  surface-container-highest: '#33343b'
  on-surface: '#e2e2ea'
  on-surface-variant: '#e9bcb5'
  inverse-surface: '#e2e2ea'
  inverse-on-surface: '#2e3037'
  outline: '#af8781'
  outline-variant: '#5e3f3a'
  surface-tint: '#ffb4a8'
  primary: '#ffb4a8'
  on-primary: '#680200'
  primary-container: '#e10600'
  on-primary-container: '#fff2f0'
  inverse-primary: '#c00500'
  secondary: '#ffb4ac'
  on-secondary: '#690007'
  secondary-container: '#c90018'
  on-secondary-container: '#ffd7d3'
  tertiary: '#00dbe9'
  on-tertiary: '#00363a'
  tertiary-container: '#007c84'
  on-tertiary-container: '#d7fbff'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffdad4'
  primary-fixed-dim: '#ffb4a8'
  on-primary-fixed: '#410100'
  on-primary-fixed-variant: '#930300'
  secondary-fixed: '#ffdad6'
  secondary-fixed-dim: '#ffb4ac'
  on-secondary-fixed: '#410003'
  on-secondary-fixed-variant: '#93000f'
  tertiary-fixed: '#7df4ff'
  tertiary-fixed-dim: '#00dbe9'
  on-tertiary-fixed: '#002022'
  on-tertiary-fixed-variant: '#004f54'
  background: '#111319'
  on-background: '#e2e2ea'
  surface-variant: '#33343b'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '800'
    lineHeight: 56px
    letterSpacing: -0.03em
  display-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 34px
    fontWeight: '800'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 30px
    fontWeight: '700'
    lineHeight: 38px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 30px
    letterSpacing: -0.015em
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 26px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: -0.005em
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: 0em
  body-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
    letterSpacing: 0.01em
  label-mono-lg:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 18px
    letterSpacing: 0.02em
  label-mono-sm:
    fontFamily: JetBrains Mono
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 14px
    letterSpacing: 0.04em
  label-ui:
    fontFamily: Plus Jakarta Sans
    fontSize: 13px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.01em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1rem
  gutter-md: 1.5rem
  margin: 1rem
  margin-md: 2rem
  margin-lg: 3.5rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system establishes an obsessive, cinephile-grade social journal tailored for Formula 1 enthusiasts. Inspired by the quiet, catalog-first aesthetic of platforms like Letterboxd, the UI strips away noisy sports-broadcast clutter in favor of high-legibility telemetry, weekend diaries, driver performance ratings, and curated Grand Prix logs.

The visual style merges technical motorsport precision with refined dark minimalism:
- **Atmospheric Carbon:** Deep, cinematic charcoal and slate backdrops that place race photography, circuit layouts, and team liveries front and center.
- **Telemetry Precision:** Technical metadata (lap times, sector splits, intervals, finishing positions) treated with monospace authority alongside fluid editorial typography.
- **Understated Velocity:** Electric crimson and scarlet accents reserved strictly for focal actions, podium badges, and active state indicators—never for ambient decoration.
- **Matte Micro-Surfaces:** Low-reflectance slate cards with hairline borders to emulate engineered carbon composite finishes.

## Colors

The color palette is built around an asphalt-dark hierarchy calibrated for night viewing and intense contrast with track imagery:

- **Primary (`#e10600`):** Racing scarlet used for primary call-to-actions, logged race state indicators, and top-tier podium badges.
- **Secondary (`#ff3838`):** Electric crimson for hover states, telemetry highlights, and driver rating accents.
- **Tertiary (`#00f0ff`):** An electric cyan reserved exclusively for timing deltas, personal records, and technical telemetry callouts.
- **Neutral Surface Palette:**
  - Base Background: `#0b0c10` (deep asphalt void)
  - Surface Container Low: `#12141a` (matte slate card base)
  - Surface Container Medium: `#1a1d26` (elevated drawers, popovers, and interactive modules)
  - Surface Container High: `#242834` (hover overlays and segmented controls)
  - Border Hairline: `rgba(255, 255, 255, 0.08)` (subtle structural separation)
  - Text Primary: `#f4f5f8` (near-pure white, optical grade)
  - Text Secondary: `#9ca3af` (muted slate for metadata, session names, and dates)
  - Text Tertiary: `#5a6272` (ghost labels and passive markers)

## Typography

Typography balances clean editorial narrative with timing board efficiency:

- **Primary UI & Editorial (`Plus Jakarta Sans`):** Clean, geometric grotesque curves bring human warmth to reviews, race reflections, driver bios, and general navigation without sacrificing density.
- **Timing & Telemetry (`JetBrains Mono`):** Assigned exclusively to numerical data points: lap sectors, interval deltas, grid slots (e.g., `P01`, `+1.248s`), chassis codes, and rating indicators.
- **Scale Usage:**
  - `display-lg`: Major Grand Prix hero headings and season review statistics.
  - `headline-lg` / `headline-sm`: Review titles, circuit names, and profile handles.
  - `body-lg` / `body-md`: User commentary, race journals, and paddock feed logs.
  - `label-mono-*`: Sector timings, finish classifications, telemetry tags, and weekend timestamps.

## Layout & Spacing

The system implements a fluid, responsive content column that transitions smoothly from compact mobile logging to expansive desktop race analytics:

- **Mobile Viewports (< 768px):** Single-column layout with fixed bottom action dock for logging sessions. Margins sit tight at `1rem` (`16px`) to maximize horizontal track profile and poster space.
- **Tablet Viewports (768px - 1024px):** 8-column layout with `1.5rem` gutters, introducing split views for Grand Prix results paired with friend rating feeds.
- **Desktop Viewports (> 1024px):** 12-column layout capped at `1280px` maximum width. Content splits into a primary 8-column narrative thread (diaries, community commentary) and a sticky 4-column telemetry sidebar (circuit maps, weather graphs, driver-of-the-day breakdowns).
- **Rhythm:** All internal component padding scales in multiples of `4px` / `8px` to align strictly with tabular data arrays.

## Elevation & Depth

This design system avoids traditional heavy drop shadows, relying instead on structural tone layering, hairline borders, and dark matte glass:

- **Layer 0 (Base Canvas):** Pure matte asphalt (`#0b0c10`). No elevation.
- **Layer 1 (Card & Module Surfaces):** Surface container `#12141a` enclosed by a crisp, 1px perimeter border at `rgba(255, 255, 255, 0.07)`.
- **Layer 2 (Floating Modals & Pinned Navigation):** Dark frosted glass with `backdrop-filter: blur(16px)` over `#161820cc` and a highlight border of `rgba(255, 255, 255, 0.12)`.
- **Layer 3 (Active Overlays & Telemetry Tooltips):** Dense `#1f232d` surface backed by an ambient, extra-diffused tinted shadow: `0 12px 32px -8px rgba(0, 0, 0, 0.65), 0 0 1px 1px rgba(255, 255, 255, 0.08)`.

## Shapes

The design system adopts a crisp, disciplined curvature level (`0.25rem` / `4px` base):

- **Base Radius (4px):** Used across input boxes, race poster thumbnails, telemetry chips, and data row cards.
- **Large Radius (8px):** Applied to full-width containers, review cards, modal sheets, and circuit diagram wrappers.
- **Pill Radius (9999px):** Restricted solely to status pills, driver abbreviation chips (`VER`, `HAM`, `NOR`), and primary action triggers.

## Components

### Buttons
- **Primary:** Solid `#e10600` background, pure white bold text, `4px` border radius, `0 2px 8px rgba(225, 6, 0, 0.35)` subtle glow.
- **Secondary:** Transparent fill with `1px solid rgba(255, 255, 255, 0.15)`, text color `#f4f5f8`. On hover: `border-color: rgba(255, 255, 255, 0.35)`.
- **Ghost:** Minimal padding, neutral text `#9ca3af`, hover shifts to `#f4f5f8`.
- **Quick Log FAB (Mobile):** High-contrast circular or pill trigger pinned bottom-center, primary crimson fill with a simple white `+` icon.

### Grand Prix & Race Cards
- Matte carbon finish (`#12141a`), 1px outline.
- Layout holds a poster or circuit vector on the left, official race title, year, season round (e.g., `RD 04 // 2025`), aggregate star rating, and community review count on the right.
- Hover state slightly lifts surface lightness to `#181b24` with zero displacement.

### Rating & Telemetry Scoring
- **Star Rating:** Classic 5-star Letterboxd-style scale supporting half-stars, colored in high-contrast vibrant crimson (`#ff3838`).
- **Driver Performance Grade:** Monospace badge (e.g., `9.4` or `S-Tier`) contained in a rounded `4px` pill with low-opacity team color tints.
- **Tyre Compound Indicators:** Minimal color-ring dots (Soft: `#e10600`, Medium: `#ffd200`, Hard: `#ffffff`, Inter: `#39b54a`, Wet: `#00a0e9`).

### Input Fields & Selectors
- Background `#0e1015`, perimeter border `1px solid rgba(255, 255, 255, 0.1)`.
- Focus state reveals an electric red border accent (`#e10600`) with zero fuzzy glow, preserving sharp technical lines.
- Placeholder text anchored in `#5a6272`.

### Chips & Badges
- **Constructor Badges:** Compact monospace text tags paired with a 2px vertical team-color stroke on the left edge (e.g., Ferrari red, McLaren papaya, Mercedes teal).
- **Session Selector Chips:** Pills displaying `FP1`, `FP2`, `FP3`, `QUALI`, `SPRINT`, `RACE`, switching between muted transparent slate and bright solid white with black text when selected.

### Lists & Race Logs
- High-density tabular layout. Alternating subtle rows with no zebra fills, utilizing solely bottom borders (`rgba(255, 255, 255, 0.04)`).
- Left-aligned finishing index (`P01`, `P02`) set in `JetBrains Mono` bold, followed by driver name, team slug, gap interval (`+3.412s`), and individual user rating.