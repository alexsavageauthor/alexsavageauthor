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

## 7. Shared Secondary Components
- **Static Guide Link Grids (`.matcher-guides`, `.footer-guides`, `.more-guides`):** With 14 reader's guides, guide indexes use responsive CSS Grid (`repeat(auto-fill, minmax(min(205px, 100%), 1fr))` in the matcher and footer; `220px` cards in `.more-guides`) rather than ragged flex rows. Quiet `--text-secondary` links with `--accent-secondary` hover and `44px` minimum tap height on mobile (`max-width: 768px`). Never apply `--accent-primary`.
- **Next-in-Series Card (`.next-book`):** Used at the bottom of individual book pages. `--bg-surface` panel, `1px solid var(--border-subtle)`, `4px` corners, 2-column grid (`120px` `2:3` cover + copy column, stacking on mobile). Eyebrow in `JetBrains Mono` uppercase `--accent-secondary`, title in `Oswald`, primary Amazon CTA in `--accent-primary`.
- **Formats Line (`p.formats`):** Placed directly beneath the primary action row on book pages. Rendered in `JetBrains Mono` (`12px`, `--text-secondary`) with underlined `--accent-secondary` links to Paperback, Audiobook, Hardcover, German, and Spanish editions via `links.alexsavageauthor.com`.
- **Reader's Guide Opener (`.g-intro`):** Capped at `65ch`. The opening paragraph renders at `17px` in `--text-primary`; when a second count/context paragraph is present (`.g-intro p + p`), it renders at `14px` in `--text-secondary` below a `1px solid var(--border-subtle)` top rule.
- **Guide Free-Novella Note (`.g-sec p.free-note`):** Quiet architectural surface inset (`--bg-surface`, `1px solid var(--border-subtle)` with a `2px solid var(--accent-secondary)` left brass rule, `14px`, `--text-secondary`, `max-width: 65ch`) so the link meets WCAG AA/AAA contrast without competing with the numbered entries.
- **Reader's Guide Entries (`.container > .pick` & `.container > .pick.own`):** Numbered entries capped at `65ch`, separated by a single `1px solid var(--border-subtle)` bottom rule (suppressed on `:last-child` to avoid double rules before `.g-sec`). Uses `var(--font-display)` for titles, `var(--font-mono)` for `.n` (`--accent-secondary`) and `.by` (`--text-secondary` for WCAG AAA contrast), `16px / 1.65` for `.take p`, and a wrapping flex `.more` link row (`44px` tap targets on mobile) supporting one or multiple links (e.g., book page + Audible). Own-book entries (`.pick.own`) display a `2:3` book cover (`aspect-ratio: 2 / 3; object-fit: cover; border: 1px solid var(--border-strong); border-radius: var(--radius-sm)`).
- **Comparison Tables (`.tbl-wrap table.picks`):** Pure-CSS sticky header, underlined `--accent-secondary` series links in column 1, `nowrap` book counts on desktop, and clean `overflow-wrap: break-word` wrapping on long deciding columns (e.g., narrator + runtime). Below `600px`, columns 2 (Author) and 3 (Start with) are hidden so Series, Books, and the deciding column fit without sideways scroll; author and Book 1 remain present in every numbered entry immediately below.

## 8. Accessibility, Contrast & 5-Width QA
- **Live token note:** `styles.css` defines `--text-muted: #A09B93` (brighter than the legacy `#726F6A` shown in §2). Treat `styles.css` as the live source of truth; do not regress `#A09B93` back to `#726F6A`.
- **Verified WCAG contrast ratios** (`>= 4.5:1` normal text, `>= 3:1` large text / essential control boundaries):
  - `#F2EFE9` (`--text-primary`) on `#121214`: **`16.30:1`** (AAA)
  - `#D4A359` (`--accent-secondary`) on `#121214` / `#1A1A1E`: **`8.18:1`** / **`7.59:1`** (AAA)
  - `#A8A49E` (`--text-secondary`) on `#121214` / `#1A1A1E`: **`7.55:1`** / **`7.00:1`** (AAA)
  - `#A09B93` (`--text-muted`) on `#121214` / `#1A1A1E`: **`6.78:1`** / **`6.28:1`** (AA/AAA)
  - `#121214` on `#E05A2B` (`--accent-primary`) & `#E05A2B` on `#121214`: **`5.05:1`** (AA)
  - `#3E3E47` (`--border-strong`) on `#121214` / `#1A1A1E`: **`1.77:1`** / **`1.64:1`** — decorative separators only; never rely on border contrast alone for essential control state.
- **Accessibility baselines:**
  - `12px` house text floor across all visible UI labels, metadata, filter buttons, table headers, and kickers (WCAG sets no universal `12px` minimum).
  - Zoom-safe `clamp()` using `rem + vw` (never pure `vw`), verified with real **200% browser zoom** rather than trusting unit syntax alone.
  - Cover rules intentionally omit CSS `aspect-ratio` (keeping `height: auto; object-fit: contain;`) so each `<img>`'s HTML `width`/`height` presentational hints reserve its exact intrinsic ratio (`5:8`, `2:3`, or Ravenwick `354×500`) without cropping, dark gaps, or `0px` lazy-load collapse (both `aspect-ratio: auto` and `aspect-ratio: revert` override HTML hints in Chromium).
  - `@media (prefers-reduced-motion: reduce)` zeroes `animation-duration`, `animation-delay`, `transition-duration`, and `transition-delay`, and disables smooth scrolling.
- **Mandatory 5-width QA:** Inspect real rendered screenshots at **`320×568`**, **`360×800`**, **`390×844`**, **`820×1180`**, and **`1440×900`** — verify zero document or nested overflow (including `.filter-row` at `320px` and `1220px`), `>= 44px` standalone mobile controls, unobstructed `:focus-visible`, Escape menu dismissal + focus restoration, and non-404 buy/signup destinations.
- **Advisory check:** Run `python3 ~/.agents/skills/author-site-design/scripts/audit_design_tokens.py --fail-a11y index.html` (heuristic only — never a substitute for real browser verification).
