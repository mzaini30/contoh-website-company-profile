---
name: "Prakarsa Advisory"
description: "Light-mode Wiener Werkstatte architectural grid showroom for B2B strategic consulting and pitching."
colors:
  primary: "#020202"
  primary-hover: "#222220"
  silver-sheen: "#d9d8d3"
  gallery-ground: "#f7f7f7"
  alabaster-surface: "#f2f1ed"
  pure-white: "#ffffff"
  ink-secondary: "#3a3a37"
  placeholder-ink: "#595954"
  rule-hairline: "#d4d3ce"
  grid-hairline: "#e9e9e5"
  error-ink: "#991b1b"
  error-surface: "#fef2f2"
typography:
  display:
    fontFamily: "'Host Grotesk', 'Segoe UI', Arial, sans-serif"
    fontSize: "6.032vw"
    fontWeight: 700
    lineHeight: 0.94
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "'Host Grotesk', 'Segoe UI', Arial, sans-serif"
    fontSize: "clamp(28px, 2.5vw, 38px)"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.02em"
  title:
    fontFamily: "'Host Grotesk', 'Segoe UI', Arial, sans-serif"
    fontSize: "30px"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "normal"
  body:
    fontFamily: "'Host Grotesk', 'Segoe UI', Arial, sans-serif"
    fontSize: "15.5px"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "normal"
  label:
    fontFamily: "'Host Grotesk', 'Segoe UI', Arial, sans-serif"
    fontSize: "13px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.04em"
rounded:
  none: "0px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "20px"
  lg: "28px"
  xl: "48px"
  "2xl": "76px"
components:
  button-lacquer:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.gallery-ground}"
    rounded: "{rounded.none}"
    padding: "14px 28px"
  button-lacquer-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.gallery-ground}"
  button-outline:
    backgroundColor: "{colors.gallery-ground}"
    textColor: "{colors.primary}"
    rounded: "{rounded.none}"
    padding: "12px 22px"
  button-outline-hover:
    backgroundColor: "{colors.silver-sheen}"
    textColor: "{colors.primary}"
  nav-cell:
    backgroundColor: "{colors.gallery-ground}"
    textColor: "{colors.primary}"
    rounded: "{rounded.none}"
    padding: "14px 24px"
  matrix-tile:
    backgroundColor: "{colors.gallery-ground}"
    textColor: "{colors.primary}"
    rounded: "{rounded.none}"
    padding: "32px 28px"
  matrix-tile-active:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.gallery-ground}"
  bench-tab:
    backgroundColor: "{colors.gallery-ground}"
    textColor: "{colors.primary}"
    rounded: "{rounded.none}"
    padding: "16px 24px"
  bench-tab-active:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.gallery-ground}"
  input-field:
    backgroundColor: "{colors.gallery-ground}"
    textColor: "{colors.primary}"
    rounded: "{rounded.none}"
    padding: "12px 14px"
  case-frame:
    backgroundColor: "{colors.gallery-ground}"
    textColor: "{colors.primary}"
    rounded: "{rounded.none}"
    padding: "28px"
  placeholder-tag:
    backgroundColor: "{colors.silver-sheen}"
    textColor: "{colors.primary}"
    rounded: "{rounded.none}"
    padding: "3px 8px"
---

# Design System: Prakarsa Advisory

## Overview

**Creative North Star: "The Wiener Werkstatte Gridsmith Showroom"**

This design system treats a B2B strategic consultancy profile as a physical architectural showroom rather than a generic SaaS marketing stack. Every surface operates in strict light mode (`color-scheme: light only`) so executive decision makers can inspect service scopes, deliverables, and proposal briefs clearly under boardroom projectors or daylight office lighting. Structure comes from continuous `2px` black lacquer partitions, exposed orthogonal seams, and alternating gallery paper grounds that frame content with drafting-table discipline.

Instead of decorative drop shadows, pastel gradients, or rounded pill cards, hierarchy relies on scale contrast, crisp geometric inversion, and restrained metallic warmth. Interactive tiles, tabs, and primary actions flip cleanly from light gallery paper to solid lacquer black, while forged silver sheen highlights mark hover states, mandate callouts, and honest draft-placeholder tags.

**Key Characteristics:**
- Binding light-mode gallery canvas (`#f7f7f7` and `#f2f1ed`) with zero dark mode theme or surface inversion outside active interactive cells.
- Continuous `2px` lacquer black (`#020202`) orthogonal grid partitions replacing floating cards and ambient drop shadows.
- Signature pierced-square perforated border strip (`6px` black and `6px` pure white `#ffffff` repeating lattice) crowning every major section header bar.
- Single geometric sans-serif typeface (`Host Grotesk`) spanning condensed display headlines, modular pillar tiles, and dense tabular deliverable specifications.
- Transparent draft-data labeling via bordered metallic silver-sheen badges (`CONTOH LINGKUP PITCH`, `[TEMPLATE KASUS 01: ISI PROYEK RIIL]`).

## Colors

An achromatic architectural palette anchored in bright gallery paper and high-gloss lacquer black, accented by forged silver sheen and reserved crimson exclusively for form error recovery.

### Primary
- **Lacquer Black** (`#020202`): Primary ink, structural `2px` orthogonal dividers, `3px` focus outlines, solid CTA buttons, and active matrix/tab cell fills.
- **Charcoal Lacquer** (`#222220`): Subtle hover lightening for solid Lacquer Black action buttons so interactive feedback remains legible without breaking monochrome discipline.
- **Forged Silver Sheen** (`#d9d8d3`): Metallic surface accent used on navigation/tab hover washes and as the midpoint of the `135deg` brushed-silver gradient (`#f2f1ed`, `#d9d8d3`, `#e9e8e4`) behind mandate blocks and placeholder tags.

### Neutral
- **Gallery Ground** (`#f7f7f7`): Default full-bleed page background, inactive tile/tab fill, input interior, and inverted text color inside active Lacquer Black cells.
- **Alabaster Paper** (`#f2f1ed`): Secondary surface plane separating section header bars, specification table headers, FAQ columns, proposal summary columns, and neutral status banners from the main gallery ground.
- **Pure White** (`#ffffff`): Crisp alternating tooth inside the pierced-square perforated border strip, brand emblem cutouts, and print media ground.
- **Graphite Secondary** (`#3a3a37`): Body copy for section leads, pillar descriptions, case-frame answers, and phase duration metadata.
- **Muted Slate** (`#595954`): Input and textarea placeholder text keeping field prompts distinct from entered executive data.
- **Hairline Stone** (`#d4d3ce`): Soft `1px` internal dividers inside case template grids and firm contact coordinate lists where full `2px` lacquer borders would feel heavy.
- **Blueprint Grid Line** (`#e9e9e5`): Subtle `1px` orthogonal drafting grid (`10.6vw` square module) etched behind the header bar and hero thesis column.
- **Crimson Signal** (`#991b1b`): Semantic error ink, invalid input borders, and error state square badges.
- **Rose Paper** (`#fef2f2`): Semantic error background tint for invalid inputs and interrupted form submission banners.

### Named Rules
**The Light-Mode Showroom Rule.** Never introduce a dark theme, dark page background, or user-facing dark-mode toggle. Lacquer Black (`#020202`) is reserved for structural grid lines, ink, primary buttons, and active selection states.

**The Chromatic Restraint Rule.** Chromatic color is forbidden outside validation and submission errors (`#991b1b` on `#fef2f2`). All emphasis, hover feedback, and section separation must operate within the gallery paper, alabaster, silver sheen, and lacquer black register.

## Typography

**Display Font:** Host Grotesk (fallback: `'Segoe UI', Arial, sans-serif`)
**Body Font:** Host Grotesk (fallback: `'Segoe UI', Arial, sans-serif`)

**Character:** Single-family geometric precision. Setting condensed uppercase headlines at `700` weight and tight `-0.02em` tracking above neutral tabular specifications turns the whole showroom into one cohesive architectural dossier.

### Hierarchy
- **Display** (700, `6.032vw` on desktop stepping to `clamp(46px, 7.2vw, 76px)` below `1220px` and `clamp(38px, 11vw, 52px)` below `600px`, line-height `0.94`, letter-spacing `-0.02em`): Uppercase hero showroom statement anchored to the left thesis column.
- **Headline** (700, `clamp(28px, 2.5vw, 38px)`, line-height `1.12`, letter-spacing `-0.02em`): Major section headings inside perforated header bars and split-column dossier headings.
- **Title** (700, `30px` on active bench pillars with `20px` to `21px` on phase and case sub-titles, line-height `1.15`): Pillar headings, methodology phase names, and case template titles.
- **Body** (400, `15.5px` core table/form/mandate copy with `17px` section leads, line-height `1.55`): Deliverable specifications, FAQ answers, input values, and executive summaries, constrained to `68ch` max width on section leads.
- **Label** (700, `13px`, line-height `1.2`, letter-spacing `0.04em`, uppercase): Table column headers, control group captions, phase input/output terms, and coordinate labels, paired with `tabular-nums` on numerical codes and stages.

### Named Rules
**The Single-Face Authority Rule.** Do not pair `Host Grotesk` with decorative serifs or monospace body overrides. Keep numeric codes and deliverable stage columns aligned using `font-variant-numeric: tabular-nums`.

## Layout

The showroom runs edge to edge across `100%` of the viewport without outer card wrappers, floating page margins, or boxed max-width containers. Asymmetric structural grids divide each band cleanly with `2px` solid borders:
- **Header & Hero Split:** `51.5% / 48.5%` two-column composition (`7.267vw` min `76px` header height; `48.546vw` hero height) pairing a `10.6vw` drafting-grid thesis column on the left with a `2x2` equal-cell pillar matrix (`1fr 1fr` by `1fr 1fr`) on the right.
- **Bench & Dossier Splits:** `38% / 62%` interactive deliverable bench beneath a 4-column tab strip (`repeat(4, 1fr)`), followed by a `repeat(4, 1fr)` methodology sequence, a `58% / 42%` case-study and FAQ split, and a `40% / 60%` scope-summary and proposal-form split.
- **Spacing Rhythm:** Built on `8px` (`xs`), `12px` (`sm`), `20px` (`md`), `28px` (`lg`), `48px` (`xl`), and a signature `76px` (`2xl`) left showroom alignment gutter across desktop sections.
- **Responsive Breakpoints:**
  - `1220px`: Multi-column splits collapse to `1fr`, the 4-column methodology grid becomes `2x2`, header locks to `84px`, and the `76px` left gutter tightens to `36px`.
  - `920px`: Primary navigation collapses behind a bordered `MENU` drawer button (`min-height: 72px`), header controls stack vertically, bench tabs wrap to `2x2`, and 2-column form/case sub-grids stack to `1fr`.
  - `600px`: Hero matrix tiles and bench tabs collapse to single-column stacks, section padding tightens to `20px`, and deliverable tables convert to stacked block rows with hidden headers.

### Named Rules
**The Edge-to-Edge Partition Rule.** Sections span full viewport width and touch edge to edge; content breathing room lives inside each cell (`20px` to `76px` internal padding), never outside the grid frame.

## Elevation & Depth

This system uses **zero drop shadows**. Depth and visual separation are achieved strictly through tonal plane alternation (`#f7f7f7` Gallery Ground versus `#f2f1ed` Alabaster Paper and brushed `#d9d8d3` silver-sheen mandate blocks), continuous `2px` orthogonal borders, and full background/foreground inversion (`#020202` / `#f7f7f7`) when a cell is active.

The sole `box-shadow` declaration in the system is an **inset double-matte hairline frame** on case templates (`inset 0 0 0 4px #f7f7f7, inset 0 0 0 5px #020202`), which draws an engraved inner architectural rule without lifting the surface off the page.

### Named Rules
**The Flat-Grid Inversion Rule.** Never apply blurred `box-shadow`, `backdrop-filter`, or vertical `translateY` hover lifts to cards or buttons. Communicate hierarchy through tonal plane shifts and crisp `#020202` state inversion.

## Shapes

Every element in the showroom adheres strictly to **zero-radius orthogonal geometry (`0px`)**. Corners are unrounded across buttons, navigation cells, matrix tiles, tabs, tags, case frames, inputs, and status squares.

Recurring structural geometry defines the visual signature:
- **Pierced-Square Perforated Border Motif:** A continuous `8px` top band (`repeating-linear-gradient(to right, #020202 0, #020202 6px, #ffffff 6px, #ffffff 12px)` closed by a `1px solid #020202` rule) crowning every major section header bar.
- **Square Grid Junction Nodes:** `8px x 8px` solid Lacquer Black squares anchored at the top intersections of adjacent methodology phase dividers.
- **Geometric Square Markers:** `36px x 36px` pierced-square brand emblem in the header, `14px x 14px` solid footer mark, and `24px x 24px` square status badges in loading/error banners.

### Named Rules
**The Zero-Radius Orthogonal Rule.** `border-radius` is always `0px` across all interactive controls, inputs, badges, and containers. Never introduce rounded pills or softened corners.

## Components

### Buttons
Crisp unrounded rectangular blocks with `2px solid #020202` borders, uppercase geometric lettering, and instant `160ms ease` color fills.
- **Shape:** Zero-radius rectangle (`0px`).
- **Primary:** Solid Lacquer Black (`#020202`) fill with Gallery Ground (`#f7f7f7`) uppercase text; standard `14px 28px` padding (`min-height: 54px`, `min-width: 280px` in forms; compact `12px 22px`, `min-height: 46px` for `.btn-sm`; full-bleed proportional `24.128vw x 5.378vw` in desktop hero).
- **Hover / Focus:** Transitions over `160ms ease` to Charcoal Lacquer (`#222220`) on primary fills or Forged Silver Sheen (`#d9d8d3`) on outline buttons; focus displays a `3px solid #020202` ring with `2px` offset (`-5px` inset in inverted active cells).
- **Secondary / Outline:** Gallery Ground (`#f7f7f7`) fill with Lacquer Black (`#020202`) text and `2px solid #020202` border (`12px 22px` padding, `min-height: 48px`); toggles to `.is-selected` (`#020202` fill, `#f7f7f7` ink) when selected for proposal scope.

### Chips
Sharp rectangular status and scope tags without rounded pill edges.
- **Style:** Placeholder tags (`placeholder-tag`) use the `135deg` brushed silver-sheen gradient over `#d9d8d3` with a `1px solid #020202` border, `3px 8px` padding, and `12px` uppercase `600`-weight text. Selected scope items (`scope-pill-item`) use `#f7f7f7` fill, `1px solid #020202` border, `10px 14px` padding, paired with a `44px x 44px` minimum target `Hapus` button.
- **State:** Segmented toggle controls (`cell-toggle`, `min-height: 44px`, `10px 18px` padding) sit inside a `2px solid #020202` frame; hover washes `#d9d8d3` and `.is-active` inverts to `#020202` with `#f7f7f7` text.

### Cards / Containers
Flush architectural cells joined by shared `2px` borders rather than floating cards.
- **Corner Style:** `0px` orthogonal corners.
- **Background:** Gallery Ground (`#f7f7f7`) at rest; Forged Silver Sheen (`#d9d8d3`) on hover; Lacquer Black (`#020202`) on active matrix tiles and active bench tabs.
- **Shadow Strategy:** No outer drop shadows; `.case-frame` uses an inset double-matte frame (`inset 0 0 0 4px #f7f7f7, inset 0 0 0 5px #020202`).
- **Border:** Continuous `2px solid #020202` grid seams between adjacent cells, collapsing outer touching borders so seams never double in thickness.
- **Internal Padding:** `28px` to `32px` on matrix tiles and case frames; `44px` to `56px` vertical and `42px` to `76px` horizontal padding inside desktop section columns (`20px` vertical/horizontal on `<600px`).

### Inputs / Fields
Drafting-form fields built for high contrast and zero ambiguity under office lighting.
- **Style:** Gallery Ground (`#f7f7f7`) interior, `2px solid #020202` border, `0px` radius, `min-height: 48px`, `12px 14px` padding, `15.5px` body text, and `#595954` placeholder ink.
- **Focus:** `3px solid #020202` outline with `2px` outer offset.
- **Error / Disabled:** Validation failure (`aria-invalid="true"`) shifts border to Crimson Signal (`#991b1b`), fill to Rose Paper (`#fef2f2`), and reveals `13.5px` bold `#991b1b` inline error text (`min-height: 18px`).

### Navigation
Full-width partitioned header bar (`min-height: 76px`) split `51.5% / 48.5%` between brand emblem + uppercase wordmark and three equal uppercase navigation cells (`32.6% / 33.0% / 34.4%`).
- **States:** Default cells sit on `#f7f7f7` separated by `2px solid #020202` vertical rules; hover fills `#d9d8d3` over `160ms ease`; focus uses an inset `outline-offset: -4px` ring.
- **Mobile Treatment:** Below `920px`, navigation links hide behind a right-aligned `MENU` button (`min-width: 108px`, `min-height: 72px`) with a `12px x 12px` bordered square icon; opening expands a stacked `1fr` vertical drawer with `min-height: 54px` rows and `Escape` key dismissal.

### Perforated Section Header & Interactive Showroom Bench
The signature showroom module combining a pierced-square header strip (`#020202` and `#ffffff` alternating `6px` teeth) with a 4-tab numbered pillar switcher (`01` to `04` with bordered `.tab-code` badges), an executive/technical depth toggle, a brushed-silver mandate callout block, and a `1px`/`2px` ruled deliverable specification table (`benchReveal` `320ms cubic-bezier(0.16, 1, 0.3, 1)` on tab switch).

## Do's and Don'ts

### Do:
- **Do** keep every surface in light mode (`#f7f7f7`, `#f2f1ed`, `#ffffff`) with `color-scheme: light only` and minimum `44px` tap targets on all interactive controls.
- **Do** separate adjacent modules using shared `2px solid #020202` grid borders rather than card spacing gaps and drop shadows.
- **Do** crown major section header bars with the `8px` pierced-square perforated border motif (`6px` black / `6px` white alternating strip).
- **Do** invert active interactive cells (matrix tiles, bench tabs, segmented toggles, selected scope buttons) completely to `#020202` background with `#f7f7f7` text and inset focus rings.
- **Do** label unverified or sample pitching data honestly with bordered silver-sheen `placeholder-tag` badges.

### Don't:
- **Don't** introduce dark mode, dark page sections, or glowing gradient cards anywhere in the product.
- **Don't** add `border-radius` above `0px`, blurred `box-shadow` elevation, or `translateY` hover lift animations to buttons or cards.
- **Don't** use chromatic colors outside `#991b1b` / `#fef2f2` validation and submission error states.
- **Don't** duplicate adjacent `2px` cell borders where tiles or columns meet (strip trailing right/bottom rules on edge cells so dividers stay `2px`).
- **Don't** strip `prefers-reduced-motion: reduce` safeguards or `@media print` dossier overrides when adding interactive transitions.
