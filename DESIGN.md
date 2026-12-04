# DESIGN.md — Alex Savage Author Website

## 1. Brand & Aesthetic Direction
**Identity:** Pulp Editorial Dark — a sharp, high-contrast modern indie imprint built for action haremlit, LitRPG, and progression fantasy.
**Core Principle:** The book covers are the primary visual art. The UI frame must stay quiet, dark, and architectural so illustrated covers pop without visual clutter.
**Reference Tone:** Modern genre imprint / pulp dossier. Zero generic SaaS templates, zero frosted-glass "Atmospheric Glass" aesthetics, zero glowing neon gamer tropes.

## 2. Color Palette & Tokens
```css
:root {
  /* Surfaces */
  --bg-primary: #121214;      /* Matte charcoal ink — main page canvas */
  --bg-surface: #1A1A1E;      /* Elevated panel / selector container */
  --bg-hover: #232329;        /* Subtle interactive hover state */

  /* Borders & Rules */
  --border-subtle: #2A2A30;   /* 1px structural dividers */
  --border-strong: #3E3E47;   /* Active filter / card focus border */

  /* Typography */
  --text-primary: #F2EFE9;    /* Warm bone — headings and primary copy */
  --text-secondary: #A8A49E;  /* Muted stone — blurbs and descriptions */
  --text-muted: #726F6A;      /* Monospace metadata, book counts, KU status */

  /* Accent (Strictly reserved for primary conversion CTAs & active states) */
  --accent-primary: #E05A2B;  /* Punchy burnt blood-orange — Amazon/KU CTAs */
  --accent-hover: #F26B3B;    /* CTA hover */
  --accent-secondary: #D4A359;/* Warm brass — secondary Free Book / KU badges */
}
```

**Color Discipline:** Never apply `--accent-primary` to decorative icons, background glows, or section headings. Reserve it strictly for Amazon/KU buttons, active matcher tabs, and primary conversion actions.

## 3. Typography
- **Display / Headings:** High-impact condensed or bold editorial serif/sans (`Oswald` / `Bebas Neue` / `Space Grotesk Bold` — loaded cleanly via Google Fonts with system fallbacks). Tight letter-spacing on large headlines.
- **Body Copy:** Clean, readable neo-grotesque (`Inter` or `Plus Jakarta Sans`, 16px–18px base, `line-height: 1.6`, max measure `65ch`).
- **Metadata / Labels:** Crisp monospace (`JetBrains Mono` or `IBM Plex Mono`, 12px–13px, uppercase, `letter-spacing: 0.06em`) for series length, Kindle Unlimited status, and genre tags.

## 4. Layout & Spacing
- **Stack:** Plain static HTML, modern vanilla CSS (CSS Grid, Flexbox, Custom Properties), and minimal vanilla JS (only for the homepage "Pick Your Poison" series matcher). No frameworks or build steps.
- **Container:** Max-width `1200px`, generous vertical rhythm (`64px–96px` between major sections), crisp `1px solid var(--border-subtle)` section dividers.
- **Corners:** Sharp, physical-book geometry (`border-radius: 2px` to `4px` max). No `16px+` rounded SaaS bubbles.
- **Book Covers:** Always preserve natural 2:3 book-cover aspect ratio (`aspect-ratio: 2 / 3; object-fit: cover;`). Never crop titles off covers or bury them under muddy dark text overlays.

## 5. Homepage Architecture ("Pick Your Poison" Funnel)
1. **Compact Header:** Wordmark (`ALEX SAVAGE`), clean horizontal nav (`Start Here`, `Series`, `Reading Order`, `Free Book`, `Patreon`), single subtle accent link. Sticky on scroll with solid `#121214` background and `1px` bottom border.
2. **Hero Section (Above the Fold):**
   - Left: Punchy brand headline + 1-sentence value prop + primary CTA (Start Reading / Amazon KU) + secondary brass-outlined CTA (Get the Free Novella).
   - Right: Clean featured cover display (no cheesy 3D tilt animations).
3. **Interactive "Pick Your Poison" Matcher (Core Feature):**
   - Replaces long vertical blurb walls.
   - Row of clickable vibe/trope filter buttons (e.g., Tradecraft & Fireballs, Sci-Fi Chaos, Academy & Magic, Grimdark Mercenaries, Cozy Monster Girls, All 7 Series).
   - Selecting a vibe immediately highlights or filters the matching series card(s) below with: Cover + Series Title + Monospace metadata (`3 BOOKS • KINDLE UNLIMITED • COMPLETE`) + 1-line hook + Read Book 1 on Amazon (primary) and Series Details (secondary link to the dedicated series page).
4. **Newsletter / Free Book Strip:** High-contrast horizontal band (`--bg-surface` with `1px` brass/subtle border) featuring the Free Novella hook and signup CTA.
5. **Patreon & Community Strip:** Clean two-column footer lead-in for Savagery & Co. Patreon and `harem-lit.com`, followed by a minimal copyright/nav footer.

## 6. Strict Negative Guardrails (DO NOT DO)
- **No tag-cloud spam:** Never render rows of colorful pill badges for genres. Use a single quiet monospace line separated by middots (`ISEKAI · PROGRESSION FANTASY · HAREMLIT`).
- **No copy rewriting:** Preserve all existing hooks, series titles, blurbs, Amazon/Patreon links, and author bio verbatim.
- **No drop-shadow soup or neon glows:** Use crisp `1px` borders and subtle surface contrast (`#121214` vs `#1A1A1E`) for depth.
- **No marathon scroll:** Keep full book-by-book lists and Audible breakdowns on the individual series pages; the homepage is a fast, high-converting router.
