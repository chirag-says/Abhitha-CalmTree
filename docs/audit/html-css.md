# MindCare (mindcare.framer.media): HTML/CSS audit

Extraction only. Sources, all read-only:

- `D:\exporter\exports\mindcare.framer.media\index.html`, `contact\index.html`, `bookappointment\index.html` (abbrev. **H**, **C**, **B**). Style block #2 of each file (`<style data-framer-css-ssr-minified>`) holds the layout/preset CSS; block #1 (`data-framer-font-css`) holds the `@font-face` rules.
- Page modules: `js\DPIrrb-…-5c9bae.mjs` (home), `js\sxm-…-6fb663.mjs` (contact), `js\h9Gdfz…-db14b3.mjs` (book), `js\toplevel-deps…-12f737.mjs` (nav, footer, buttons), `js\NTmL4gnlc…-46495a.mjs` (Form Button), `js\framer.vQqBepU6-bd6c58.mjs` (runtime). The page-to-module map is in `script_main.DA5SmYAO-344b3a.mjs`: ``import(`./sxm-…`)),path:`/contact` ``.
- Measured boxes: `D:\sites\mindcare\.reference\export\{page}-{1440,1000,390}.json`, captured at viewport height 900 (the fixed Remix link sits at y=802 on every width: 900-62-36).

Breakpoints. Layout CSS uses `@media (min-width:810px) and (max-width:1199.98px)` and `@media (max-width:809.98px)`. Text presets use different bounds: `@media (max-width:1199px) and (min-width:810px)` and `@media (max-width:809px) and (min-width:0)`, so widths 1199.01–1199.98 and 809.01–809.98 get tablet/phone layout with desktop/tablet type. The appear script's list is `[{"hash":"72rtr7","mediaQuery":"(min-width: 1200px)"},…]` (H, `__framer__breakpoints`).

---

## 1. Fonts

### 1a. Every @font-face (identical 56 rules on H, C, B)

Paths are `./assets/fonts/<file>` relative to each page. "UR" = unicode-range.

| # | family | style | weight | display | UR | local file | snippet |
|---|---|---|---|---|---|---|---|
| 1 | Playfair Display | normal | 500 | swap | none | `nuFvD-vYSZviVYUb_rj3ij__anPXJzDwcbmjWBN2PKd3vUDVZNLo_U2r-afa0e1.woff2` | `PKd3vUDVZNLo_U2r-afa0e1.woff2"); font-display: swap` |
| 2 | Playfair Display | normal | 700 | swap | none | `nuFvD-…PKeiukDVZNLo_U2r-0207f5.woff2` | `PKeiukDVZNLo_U2r-0207f5.woff2` |
| 3 | Playfair Display | italic | 700 | swap | none | `nuFRD-…KN_k-UbtPK-F2rA0s-bc8f5d.woff2` | `KN_k-UbtPK-F2rA0s-bc8f5d.woff2` |
| 4 | Playfair Display | italic | 500 | swap | none | `nuFRD-…KN_pqTbtPK-F2rA0s-0b162c.woff2` | `KN_pqTbtPK-F2rA0s-0b162c.woff2` |
| 5 | Playfair Display | normal | 600 | swap | none | `nuFvD-…PKebukDVZNLo_U2r-12f4ad.woff2` | `PKebukDVZNLo_U2r-12f4ad.woff2` |
| 6 | Playfair Display | normal | 900 | (none) | none | `nuFvD-…PKfsukDVZNLo_U2r-5ae1e0.woff2` | `PKfsukDVZNLo_U2r-5ae1e0.woff2"); font-style: normal; font-weight: 900` |
| 7 | Playfair Display | italic | 900 | (none) | none | `nuFRD-…KN_gGUbtPK-F2rA0s-a051cb.woff2` | `KN_gGUbtPK-F2rA0s-a051cb.woff2` |
| 8 | Playfair Display | italic | 600 | swap | none | `nuFRD-…KN_naUbtPK-F2rA0s-3b7d0b.woff2` | `KN_naUbtPK-F2rA0s-3b7d0b.woff2` |
| 9–15 | Inter | normal | 400 | swap | 7 subsets, see 1b | 7 files, see 1b | `font-family: "Inter"; src: url("./assets/fonts/GrgcKw` |
| 16–22 | Inter Display | normal | 400 | swap | 7 subsets | 7 files, see 1b | `font-family: "Inter Display"` |
| 23–29 | Inter | normal | 700 | swap | 7 subsets | 7 files | `syRNPWzAMIrcJ3wIlPIP43KjQs-452fe1.woff2` |
| 30–36 | Inter | italic | 700 | swap | 7 subsets | 7 files | `ia3uin3hQWqDrVloC1zEtYHWw-7342a8.woff2` |
| 37–43 | Inter | italic | 400 | swap | 7 subsets | 7 files | `pKRFNWFoZl77qYCAIp84lN1h944-c55f5a.woff2` |
| 44–50 | Inter | normal | 600 | swap | 7 subsets | 7 files | `yDtI2UI8XcEg1W2je9XPN3Noo-a113a1.woff2` |
| 51 | Clash Display | normal | 400 | swap | none | `BSY64LPTT3OPLVKAZKL3AHKRWZ3D74AC-f064c0.woff2` | `font-family: "Clash Display"; src: url("./assets/fonts/BSY6` |
| 52 | Open Sauce Two | normal | 500 | (none) | none | `MuNMZGWeNhX5Gys174fgd0zrnbE-2f698f.woff2` | `font-family: "Open Sauce Two"; src: url("./assets/fonts/MuN` |
| 53 | Playfair Display Placeholder | – | – | – | – | `local("Times New Roman")`, ascent 97.38%, descent 22.59%, line-gap 0%, size-adjust 111.11% | `src: local("Times New Roman"); ascent-override: 97.38%` |
| 54 | Inter Placeholder | – | – | – | – | `local("Arial")`, 89.79% / 22.36% / 0% / 107.89% | `ascent-override: 89.79%; descent-override: 22.36%` |
| 55 | Inter Display Placeholder | – | – | – | – | `local("Arial")`, 98.56% / 24.54% / 0% / 98.29% | `ascent-override: 98.56%; descent-override: 24.54%` |
| 56 | Clash Display Placeholder | – | – | – | – | `local("Arial")`, 83.42% / 23.43% / 8.44% / 106.69% | `ascent-override: 83.42%; descent-override: 23.43%` |

All 52 woff2 files referenced exist in `assets\fonts\`, none missing, none unreferenced (script check: `missing set() unreferenced set()`).

### 1b. Inter / Inter Display subset files (same 7 unicode-ranges per weight/style)

| UR (subset) | Inter 400 | Inter 600 | Inter 700 | Inter 400 italic | Inter 700 italic | Inter Display 400 |
|---|---|---|---|---|---|---|
| `U+0000-00FF, U+0131, U+0152-0153, … U+2000-206F, … U+FFFD` (latin) | `GrgcKwrN6d3Uz8EwcLHZxwEfC4-d2835f` | `yDtI2UI8XcEg1W2je9XPN3Noo-a113a1` | `syRNPWzAMIrcJ3wIlPIP43KjQs-452fe1` | `pKRFNWFoZl77qYCAIp84lN1h944-c55f5a` | `ia3uin3hQWqDrVloC1zEtYHWw-7342a8` | `bHYNJqzTyl2lqvmMiRRS6Y16Es-5e3fa6` |
| `U+0100-024F, U+0259, U+1E00-1EFF, …` (latin-ext) | `JeYwfuaPfZHQhEG8U5gtPDZ7WQ-418c93` | `cRJyLNuTJR5jbyKzGi33wU9cqIQ-44c62d` | `VgYFWiwsAC5OYxAycRXXvhze58-b6c838` | `DOfvtmE1UplCq161m6Hj8CSQYg-90f495` | `WZ367JPwf9bRW6LdTHN8rXgSjw-78f4b8` | `DF7bjCRmStYPqSb945lAlMfCCVQ-31b9b1` |
| `U+0102-0103, U+0110-0111, … U+1EA0-1EF9, U+20AB` (vietnamese) | `b6Y37FthZeALduNqHicBT6FutY-22b5f2` | `A0Wcc7NgXMjUuFdquHDrIZpzZw0-619644` | `GIryZETIX4IFypco5pYZONKhJIo-bcff39` | `tKtBcDnBMevsEEJKdNGhhkLzYo-3fa31e` | `2A4Xx7CngadFGlVV4xrO06OBHY-be47bf` | `vebZUMjGyKkYsfcY73iwWTzLNag-bcbf90` |
| `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116` (cyrillic) | `EOr0mi4hNtlgWNn9if640EZzXCo-f3fd01` | `NeGmSOXrPBfEFIy5YZeHq17LEDA-dbba5b` | `4RAEQdEOrcnDkhHiiCbJOw92Lk-3be39f` | `867QObYax8ANsfX4TGEVU9YiCM-1a94dd` | `u6gJwDuwB143kpNK1T1MDKDWkMc-bba4fa` | `Zwfz6xbVe5pmcWRJRgBDHnMkOkI-a5368c` |
| `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F` (cyrillic-ext) | `5vvr9Vy74if2I6bQbJvbw7SY1pQ-197dd7` | `hyOgCu0Xnghbimh0pE8QTvtt2AU-58bbd5` | `DpPBYI0sL4fYLgAkX8KXOPVt7c-9f76c3` | `CfMzU8w2e7tHgF4T4rATMPuWosA-fb0edd` | `H89BbHkbHDzlxZzxi8uPzTsp90-e1fb1f` | `2uIBiALfCHVpWbHqRMZutfT7giU-28506d` |
| `U+0370-03FF` (greek) | `OYrD2tBIBPvoJXiIHnLoOXnY9M-ea808f` | `lEJLP4R0yuCaMCjSXYHtJw72M-a8071e` | `tUSCtfYVM1I1IchuyCwz9gDdQ-974fd1` | `cdAe8hgZ1cMyLu9g005pAW3xMo-b3ddf3` | `wccHG0r4gBDAIRhfHiOlq6oEkqw-7b0545` | `tVew2LzXJ1t7QfxP1gdTIdj2o0g-31ed49` |
| `U+1F00-1FFF` (greek-ext) | `Y9k9QrlZAqio88Klkmbd8VoMQc-bb12e1` | `oYaAX5himiTPYuN8vLWnqBbfD2s-8a68bc` | `1K3W8DizY3v4emK8Mb08YHxTbs-be9189` | `Oyn2ZbENFdnW7mt2Lzjk1h9Zb9k-4bca00` | `43sJ6MfOPh1LCJt46OvyDuSbA6o-8e7d41` | `U9LaDDmbRhzX3sB8g8glTy5feTE-829de2` |

(all files end in `.woff2`)

### 1c. Fonts actually on visible text (from the `font` field of all 9 JSON dumps)

Family/weight pairs found: `('"Playfair Display"','500')`, `('"Playfair Display"','600')`, `('Inter','400')`, `('Inter','600')`, `('"Open Sauce Two"','500')`, `('"Clash Display"','400')`, `('sans-serif','400')` (the last is the Framer badge's hidden `<p>`).

Non-ASCII glyphs in visible text: U+2019, U+00A9, U+2013, U+2026. All fall inside the Inter latin range (`U+0000-00FF … U+2000-206F`).

| family | weights in use | where | file(s) to ship | source per `fonts:[…]` in JS |
|---|---|---|---|---|
| Playfair Display | 500, 600 | all headings (presets flsp60/600, y24fiz, 1yvcxg0, 1exvcw0, 6v4vin, ad8lfm/500), desktop counters 60px/500 | `…PKd3vUDVZNLo_U2r-afa0e1.woff2` (500), `…PKebukDVZNLo_U2r-12f4ad.woff2` (600) | ``cssFamilyName:`Playfair Display`,source:`google` `` (DPIrrb). **Google Font** (the `nuFvD-…`/`nuFRD-…` names are Google file ids) |
| Inter | 400, 600 | body/nav/footer presets (400); Compare Price feature rows 20px, "Use for free" 14px (600) | latin: `GrgcKwrN6d3Uz8EwcLHZxwEfC4-d2835f.woff2` (400), `yDtI2UI8XcEg1W2je9XPN3Noo-a113a1.woff2` (600) | ``source:`framer` `` (Framer-hosted; Inter itself is also on Google Fonts) |
| Open Sauce Two | 500 | home FAQ answers (6× `16px/24.8px/-0.32px`), pricing toggle "Monthly" (2× `-0.48px`) | `MuNMZGWeNhX5Gys174fgd0zrnbE-2f698f.woff2` | ``cssFamilyName:`Open Sauce Two`,source:`builtIn` ``; `--font-selector` decodes to `BI;Open Sauce Two/Medium/v0` |
| Clash Display | 400 | home About counters at 1000 and 390 only ("25", "20", "12", 48px) | `BSY64LPTT3OPLVKAZKL3AHKRWZ3D74AC-f064c0.woff2` | ``cssFamilyName:`Clash Display`,source:`fontshare` `` (Fontshare, not Google) |
| Inter Display | 400 | home contact form "Name" input at tablet only: `@media (min-width:810px) and (max-width:1199.98px){.framer-U2Qe2 .framer-1nkxx86{…--framer-input-font-family:"Inter Display"…}` (H). Dumps carry no `font` for `<input>`, so not confirmed visually | `bHYNJqzTyl2lqvmMiRRS6Y16Es-5e3fa6.woff2` (latin) if kept | ``source:`framer` `` |

Loaded but unused on visible text: Playfair 700, 900, italic 500/600/700/900 (only reachable through `--framer-font-weight-bold:700/900` on `<strong>`; `<strong>` count = 0 and `<em>` count = 0 in all 3 pages); Inter 700 and Inter italic 400/700 (same: bold/italic preset fallbacks, no `<strong>`/`<em>`); all non-latin Inter/Inter Display subsets.

---

## 2. Design tokens

### 2a. CSS custom properties (defined once, in `body{…}`, identical on H/C/B)

Token names are UUIDs only; human names NOT FOUND (searched `--token-` definitions and JS `cssFamilyName`/`name:` near token ids).

| token | value | rgb | used as (H counts, CSS + inline + JS) | snippet |
|---|---|---|---|---|
| `--token-7d46519b-7ae3-4c0a-9383-88033d4deee8` | `#fff` | 255,255,255 | bg 56+6, text 3, input bg | `--token-7d46519b-7ae3-4c0a-9383-88033d4deee8:#fff` |
| `--token-a83649a1-3fb0-4a78-ac47-908be8944abe` | `#fbfde8` | 251,253,232 | page/template bg, Compare Price sticky header bg | `--token-a83649a1-3fb0-4a78-ac47-908be8944abe:#fbfde8` |
| `--token-86dbb439-c396-48fd-926a-93eef5aacd34` | `#1a1a1a` | 26,26,26 | heading/preset text 24, icon-wrapper bg 18, input text | `--token-86dbb439-c396-48fd-926a-93eef5aacd34:#1a1a1a` |
| `--token-aac9763f-10b4-4aa7-b48b-ab766ef819dd` | `#0009` | rgba(0,0,0,.6) | muted body text 13+9, placeholder, BG Blur 3 | `--token-aac9763f-10b4-4aa7-b48b-ab766ef819dd:#0009` |
| `--token-b7ef8bea-3b17-4397-bd71-c76845e01632` | `#0000001a` | rgba(0,0,0,.1) | pricing cards / FAQ panel bg 3, radial gradient | `--token-b7ef8bea-3b17-4397-bd71-c76845e01632:#0000001a` |
| `--token-6af0c9f6-b01c-4ccf-8265-b697c60ef641` | `#80bf41` | 128,191,65 | `--border-color` 80+4, bg 11, text 3, input focus border | `--token-6af0c9f6-b01c-4ccf-8265-b697c60ef641:#80bf41` |
| `--token-f0955bfb-a74a-46d7-9910-f73cf244f2ce` | `#b1d923` | 177,217,35 | bg 14 (Green button, submit button, icon wrappers) | `--token-f0955bfb-a74a-46d7-9910-f73cf244f2ce:#b1d923` |
| `--token-d5f064ce-6cbf-479c-987d-075d6c8e7e2a` | `#212c07` | 33,44,7 | nav bar bg, footer container bg, 1 text | `--token-d5f064ce-6cbf-479c-987d-075d6c8e7e2a:#212c07` |
| `--token-770b9292-0d85-4de1-9d54-d1ac8ee24150` | `#0003` | rgba(0,0,0,.2) | `--framer-input-border-color` | `--token-770b9292-0d85-4de1-9d54-d1ac8ee24150:#0003` |
| `--token-a12fad89-1361-4b51-b195-6accd981d2eb` | `#f3f9ce` | 243,249,206 | Why Choose Us + Pricing section bg | `--token-a12fad89-1361-4b51-b195-6accd981d2eb:#f3f9ce` |
| `--token-a931302d-0fa2-4b8f-9d26-8208c9662d2d` | `#e6f3a3` | 230,243,163 | Tab Links bar, Video Wrapper, Class Card Active | `--token-a931302d-0fa2-4b8f-9d26-8208c9662d2d:#e6f3a3` |
| `--token-125b9dbb-4dd0-40e9-8df2-ca819f841100` | `#fffc` | rgba(255,255,255,.8) | text on dark (footer/nav links) 23, 1 border | `--token-125b9dbb-4dd0-40e9-8df2-ca819f841100:#fffc` |
| `--token-a2032378-8413-49cd-b585-87ab5904c44d` | `#000c` | rgba(0,0,0,.8) | default preset text 31, borders 9 | `--token-a2032378-8413-49cd-b585-87ab5904c44d:#000c` |
| `--token-14ae815f-7b02-4daa-b021-43bd2ee09248` | **not defined** (fallback `rgb(33, 37, 48)`) | 33,37,48 | footer "©" glyph only | `var(--extracted-1w3ko1f, var(--token-14ae815f-…, rgb(33, 37, 48)))` |
| `--token-deeabff4-af8d-4aff-a541-dbe7beffda80` | **not defined** (fallback `rgb(255, 255, 255)`) | 255,255,255 | Socials Button hover fill (C, JS only) | ``fill:`var(--token-deeabff4-af8d-4aff-a541-dbe7beffda80, rgb(255, 255, 255))` `` |

Body background: `:root body { background: var(--token-a83649a1-…, rgb(251, 253, 232)); }` (style block 6) and `html body { background: var(--token-7d46519b-…, rgb(255, 255, 255)); }` (block 7). `:root body` (0,1,1) beats `html body` (0,0,2), so the body is `#fbfde8`; the dumps agree (`framer-4K56h framer-w9jhi1 … "bg":"rgb(251, 253, 232)"`).

### 2b. `--framer-*` colour properties seen

| property | value | where | snippet |
|---|---|---|---|
| `--framer-link-text-color` | `rgb(0, 153, 255)` | inline on 157 rich-text containers (H), 44 (C). No visible text in the dumps renders in this colour | `--framer-link-text-color: rgb(0, 153, 255)` |
| `--framer-link-text-color` / `-hover-` | `#000c` / `#1a1a1a`, hover underline | preset 11ztlot (C only) | `--framer-link-hover-text-decoration:underline` |
| `--framer-input-*` | see §3b | form fields | `--framer-input-focused-border-color:var(--token-6af0c9f6` |
| `--framer-text-color` | always a token, see 2a | per text node | `--framer-text-color:var(--token-aac9763f-…` |

### 2c. Colours measured on visible elements (1440 dumps, all pages)

| colour | backgrounds (count: element names) | text (count: family/size) |
|---|---|---|
| rgb(255,255,255) | 75: nav-link "Variant 1" 23, FAQ "Closed" 6, Testimonial card 3, Form+Title (B) | 68: Inter 16 (nav/footer), Playfair 24/28 on dark cards |
| rgb(177,217,35) | 28: Button "Green" 7(H)+2+2, Icon wrappers 3 per page, submit button | – |
| rgb(26,26,26) | 18: Icon wrapper 16, "Black" button 2 | 170: Playfair 40 (47), Inter 20 (36), Playfair 24 (21) |
| rgb(128,191,65) | 11: FAQ Icon 6, Number 3, hero "hello" tag | 6: counters 60px (3), "+" 40px (3) |
| rgb(251,253,232) | 10: page root, Header, 6 variants | – |
| rgb(33,44,7) | 7: Menu Container Wrapper (nav), footer Container | 1: Playfair 24 |
| rgb(243,249,206) | Why Choose Us Section, Pricing | – |
| rgb(230,243,163) | Tab Links, Video Wrapper | – |
| rgba(0,0,0,.6) | 3: "BG Blur" (testimonial overlays, with `backdrop-filter: blur(30px)`) | 175: Inter 20 (159), Open Sauce Two 16 (8) |
| rgba(0,0,0,.1) | 3: pricing "Variant 1" ×2, FAQ "All closed" | – |
| rgba(0,0,0,.8) | – | 66: Inter 20 (28), Inter 16 (25) |
| rgba(255,255,255,.8) | – | 63: Inter 16 (footer/nav) |
| rgb(33,37,48) | – | 3: footer "©" |
| rgb(0,0,238) | – | 3: Framer badge hidden `<p>` (mask, not rebuilt) |
| rgb(0,0,0) | 6: badge "Logo"/"Text" (mask) | – |
| rgb(244,250,214), rgb(241,249,203) | Class Card "Variant 1"/"Active" at y 4169/4351 | – |

The last row is a hover transition caught mid-frame by the dump. The JS values for Class Card are rest `#fff`, hover ``"r1e5dplsc-hover":{backgroundColor:`rgb(230, 243, 163)`}``, Active ``backgroundColor:`rgb(230, 244, 162)` `` (DPIrrb). The SSR has `background-color: rgb(230, 244, 162)` on `data-framer-name="Active"`.

Other colours in CSS/JS: Form Button error text ``"--extracted-r6o4lv":`rgb(255, 34, 68)` `` (NTmL4gnlc); hero radial gradient `radial-gradient(50% 50% at 50% 50%, var(--token-b7ef8bea-…, rgba(0, 0, 0, 0.1)) 0%, rgba(116, 128, 125, 0) 100%)` on "Tab Wrapper".

### 2d. Borders and shadows

| value | where | snippet |
|---|---|---|
| border 1px solid `#80bf41` | 80 inline uses (H): cards, plan rows, Form+Title (B) | `--border-color: var(--token-6af0c9f6-b01c-4ccf-8265-b697c60ef641, rgb(128, 191, 65))` |
| border 1px **dashed** | 9 uses (H) (Compare Price rows `framer-1r99h4f`) | `--border-style: dashed` |
| border 0.5px `#000c` | Socials buttons (C) | `--border-bottom-width: 0.5px; --border-color: var(--token-a2032378` |
| border `#fffc` | 1 use (H) | `--border-color: var(--token-125b9dbb-…, rgba(255, 255, 255, 0.8))` |
| box-shadow `rgba(0, 0, 0, 0.15) 0px 10px 20px 0px` | Buy Template link (`framer-pptP2`), all pages | `box-shadow: rgba(0, 0, 0, 0.15) 0px 10px 20px 0px` |
| box-shadow 3-layer + inset 1px | Framer badge only (mask) | `rgba(0, 0, 0, 0.17) 0px 0.602187px 1.56569px -1.5px` |
| `backdrop-filter: blur(8px)` | hero "hello" tag (`framer-7g4n4i`) | dump: `"backdrop":"blur(8px)"` |
| `backdrop-filter: blur(30px)` | testimonial "BG Blur" (`framer-7we9d9`) ×3 | dump: `"backdrop":"blur(30px)"` |

---

## 3. Text styles

### 3a. `framer-styles-preset-*` (all have `--framer-font-open-type-features:"blwf" on, "cv09" on, "cv03" on, "cv04" on, "cv11" on`, `text-transform:none`)

| preset (pages) | family | weight (bold) | desktop ≥1200 | tablet 810–1199 | phone ≤809 | line-height | letter-spacing | colour | para-spacing | snippet |
|---|---|---|---|---|---|---|---|---|---|---|
| flsp60 (H C B) | Playfair Display | 600 (900) | 60px | 48px | 40px | 1.1em | .01em | `#1a1a1a` | 0 | `.framer-xkkDt .framer-styles-preset-flsp60:not(.rich-text-wr` |
| y24fiz (H C B) | Playfair Display | 500 (700) | 40px | 40px | 32px | 1.2em | -.04em | `#1a1a1a` | 40px | `.framer-ROsVO .framer-styles-preset-y24fiz:not(.rich-text-wr` |
| 6v4vin (H) | Playfair Display | 500 (700) | 36px | 36px | 36px | 1.3em | -.02em | `#1a1a1a` | 40px | `.framer-a6iQd .framer-styles-preset-6v4vin:not(.rich-text-wr` |
| ad8lfm (H) | Playfair Display | 500 (700) | 32px | 28px | 24px | 1.3em | -.05em | `#1a1a1a` | 40px | `.framer-8s0Wm .framer-styles-preset-ad8lfm:not(.rich-text-wr` |
| 1exvcw0 (H B) | Playfair Display | 500 (700) | 28px | 26px | 22px | 1.4em | -.04em | `#1a1a1a` | 40px | `.framer-cAQ4l .framer-styles-preset-1exvcw0:not(.rich-text-w` |
| 1yvcxg0 (H C B) | Playfair Display | 500 (700) | 24px | 24px | 24px | 1.4em | -.03em | `#1a1a1a` | 40px | `.framer-zQ8iM .framer-styles-preset-1yvcxg0:not(.rich-text-w` |
| 1dywnwd (H C B) | Inter | 400 (700) | 28px | 24px | 20px | 1.4em | -.03em | `#000c` | 20px | `.framer-p94ei .framer-styles-preset-1dywnwd:not(.rich-text-w` |
| 1jhtxer (H C B) | Inter | 400 (700) | 20px | 16px | 16px | 1.4em | -.03em | `#000c` | 20px | `.framer-vaDFr .framer-styles-preset-1jhtxer:not(.rich-text-w` |
| 1fj6cou (H C B) | Inter | 400 (700) | 16px | 16px | 16px | 1.5em | -.03em | `#000c` | 20px | `.framer-bQoK7 .framer-styles-preset-1fj6cou:not(.rich-text-w` |
| 11ztlot (C) | link style only | – | – | – | – | – | – | link `#000c`, hover `#1a1a1a` + underline | – | `.framer-Y65Az .framer-styles-preset-11ztlot:not(.rich-text-w` |

Preset colour is a default; most nodes override `--framer-text-color` inline (see §2c). Measured: flsp60 `60px/66px/0.6px` → `48px/52.8px/0.48px` → `40px/44px/0.4px`; 1jhtxer `20px/28px/-0.6px` → `16px/22.4px/-0.48px`.

### 3b. Text not set by a preset (measured)

Most "no preset" rows in the dumps are per-word/per-letter `<span style="display: inline-block">` created by Framer text effects inside y24fiz/1jhtxer/6v4vin nodes (§5c). They inherit the parent preset. The real exceptions:

| text | family / weight | size / line-height / letter-spacing / colour | where (1440) | snippet |
|---|---|---|---|---|
| FAQ answers | Open Sauce Two 500 | 16px / 24.8px / -0.32px / rgba(0,0,0,.6), left | H FAQ, x782 | `--font-selector:Qkk7T3BlbiBTYXVjZSBUd28vTWVkaXVtL3Yw` |
| pricing toggle "Monthly" | Open Sauce Two 500 | 16px / 24.8px / -0.48px / rgba(0,0,0,.6), center | H Pricing | dump `"Open Sauce Two"\|16px\|500\|24.8px\|-0.48px` |
| Compare Price features ("Personal human touch" …, 9 rows) | Inter 600 | 20px / 28px / -0.6px / #1a1a1a, center (not rendered at 390) | H Compare Price | `Inter-SemiBold` (font-selector) |
| counters "25" "20" "12" | Playfair 500 at ≥1200; Clash Display 400 below | 1440: 60px/60px/normal; 1000 and 390: 48px/48px/normal; #80bf41 | H About | ``fontSize:`60px`,fontStyle:`normal`,fontWeight:500`` |
| footer "Crafted By" (h6) | Inter 400 | 12px / 16.8px / -0.24px / rgba(0,0,0,.6) | footer, all pages | dump `Inter\|12px\|400\|16.8px\|-0.24px` |
| contact form labels Name/Email/Message | Inter 400 | 16px / 25.6px / normal / #1a1a1a, left | C form | dump `Inter\|16px\|400\|25.6px\|normal` |
| "©" | Inter 400 | 20px / 28px / -0.6px / rgb(33,37,48) | footer | `--token-14ae815f-…, rgb(33, 37, 48)` |
| "Use for free" | Inter 600 | 14px / 16.8px / -0.7px / #1a1a1a | Buy Template link (see §8) | dump `Inter\|14px\|600\|16.8px\|-0.7px` |

The Counter Card source has a phone font ``IhxDWwQaf:{fontStyle:{fontFamily:`"Clash Display"…`,fontSize:`36px` `` (DPIrrb), but the 390 dump measures 48px. The dump is authoritative for the rebuild.

### 3c. Form inputs

| field set | font | size | line-h | padding | radius | border | focus border | placeholder | bg | snippet |
|---|---|---|---|---|---|---|---|---|---|---|
| H contact form Name/Email (`framer-1nkxx86`, `framer-m9rwj1`) | Inter 400 | 16px | 1.2em | `16px 12px 15px 12px` | 8px | 1px solid `#0003` | 1px solid `#80bf41` | `#0009` | `#fff` | `.framer-U2Qe2 .framer-1nkxx86,.framer-U2Qe2 .framer-m9rwj1` |
| same, tablet | Name: **Inter Display**; both padding 12px | 16px | – | 12px | 6px | – | – | – | – | `--framer-input-font-family:"Inter Display"` |
| same, phone | – | – | – | 12px | 8px | – | – | – | – | `@media (max-width:809.98px)` … `--framer-input-padding:12px` |
| H textarea (`framer-huufd2`) | Inter 400 | 16px | 1.2em | 12px | 8px (tablet 6px) | as above | as above | `#0009` | `#fff` | `.framer-U2Qe2 .framer-huufd2` |
| C Name/Email (`framer-ycdl93`,`framer-13qkc05`), textarea (`framer-ugvi95`) | Inter 400 | 16px | 1.2em | `16px 12px 15px 12px` / 12px; tablet+phone: 12px | 8px; tablet+phone 6px | as above | as above | `#0009` | `#fff` | `.framer-eF4HQ .framer-ycdl93,.framer-eF4HQ .framer-13qkc05` |
| B text inputs (`framer-8xrkuu`,`framer-14n4jzu`), textarea (`framer-2ktw3p`) | Inter 400 | 16px | 1.2em | 16px | 8px | as above | as above | `#0009` | NOT FOUND (no `--framer-input-background`) | `.framer-FRtw7 .framer-8xrkuu,.framer-FRtw7 .framer-14n4jzu` |
| B select (`framer-1dsqhq0`) | Inter 400 | 14px | 1.2em | 12px | 8px | as above | as above | icon `#0009` | NOT FOUND | `.framer-FRtw7 .framer-1dsqhq0` |

Input transition: `.framer-form-input-wrapper{…transition:var(--framer-input-focused-transition)`. `--framer-input-focused-transition` is NOT FOUND as a definition on any page (grep `--framer-input-focused-transition:` → 0 hits), so there is no focus animation. `--framer-input-box-shadow` / `--framer-input-focused-box-shadow`: NOT FOUND as definitions (referenced only).

---

## 4. Layout

Page canvas: `.framer-U2Qe2.framer-72rtr7{…width:1200px` (H), `width:810px` tablet, `width:390px` phone (same pattern `framer-eF4HQ.framer-1iatyd3` C, `framer-FRtw7.framer-1w20qnh` B). The template wrapper `.framer-4K56h.framer-w9jhi1{background-color:var(--token-a83649a1-…,#fbfde8)…flex-flow:column;width:100%`. Measured page heights: H 12652 / 11950 / 17914, C 2399 / 1899 / 3102, B 1574 / 1351 / 1806 (1440 / 1000 / 390).

Standard section pattern: section `padding:120px 40px` → tablet `80px 20px` → phone `60px 8px`; inner container `max-width:1200px`, `gap:60px` → `40px` → `32px`. Measured inner container widths: 1200 / 960 / 374.

### 4a. Home (`H`)

| section (data-framer-name, class) | CSS desktop | tablet | phone | measured 1440 / 1000 / 390 (x y w h) | snippet |
|---|---|---|---|---|---|
| Hero `framer-co5nqq` | row, gap 20, width 100% | – | column | 0 64 1440 990 / 0 64 1000 990 / 0 0 390 1034 | `.framer-U2Qe2 .framer-co5nqq` |
| ↳ Container Wrapper `#home` `framer-1j8taa1` | max-w 1200, **height 110vh**, padding `120px 40px 40px`, gap 20 | padding `80px 32px 40px` | column, height min-content, padding `120px 8px 60px`, gap 40 | 120 64 1200 990 / 0 64 1000 990 / 0 0 390 1034 | `.framer-U2Qe2 .framer-1j8taa1{max-width:1200px;height:110vh;overflow:v` |
| About `#about` `framer-c4hy5j` | column, bg `#fff`, z-index 1 | – | – | 0 1054 1440 1474 / 0 1054 1000 1474 / 0 1034 390 1913 | `.framer-U2Qe2 .framer-c4hy5j` |
| ↳ Containere Wrapper `framer-2lb5ts` | max-w 1200, **height 1474px**, padding `120px 40px`, gap 60 | gap 40, padding `80px 20px` | gap 32, height min-content, padding `60px 8px` | 120 1054 1200 1474 / 0 … 1000 / 0 … 390 1913 | `.framer-U2Qe2 .framer-2lb5ts{max-width:1200px;height:1474px;overflow:` |
| Service Section `#service` `framer-gqju4d` | column, gap 64, z-index 1 | – | – | 0 2528 1440 1111 / 0 2528 1000 932 / 0 2947 390 1591 | `.framer-U2Qe2 .framer-gqju4d` |
| ↳ Container Wrapper `framer-iffgwr` | max-w 1200, padding `120px 40px`, gap 60 | gap 40, padding `80px 20px` | gap 32, padding `60px 8px` | 120 2528 1200 1111 / 0 … 1000 932 / 0 … 390 1591 | `.framer-U2Qe2 .framer-iffgwr{max-width:1200px;height:min-content;over` |
| Why Choose Us Section `framer-17m2gnt` | column, bg `#f3f9ce`, padding `120px 40px` | padding `80px 20px` | padding `60px 8px` | 0 3639 1440 993 / 0 3460 1000 878 / 0 4539 390 1943 | `.framer-U2Qe2 .framer-17m2gnt{background-color:var(--token-a12fad89-13` |
| ↳ Container Wrapper `framer-trgbw7` | max-w 1200, gap 60 | gap 40 | gap 32 | 120 3759 1200 753 / 20 3540 960 718 / 8 4599 374 1823 | `.framer-U2Qe2 .framer-trgbw7{max-width:1200px;height:min-content;over` |
| Process Section `framer-buh06a` | row, padding `120px 40px` | padding `80px 20px` | column, padding `60px 8px` | 0 4632 1440 983 / 0 4338 1000 798 / 0 6482 390 1890 | `.framer-U2Qe2 .framer-buh06a{flex-flow:row;flex:none;place-content:ce` |
| ↳ Container `framer-1uqqfox` | column, **max-w 1160**, gap 60 | gap 40 | flex none, width 100%, gap 32 | 140 4752 1160 743 / 20 4418 960 638 / 8 6542 374 1770 | `.framer-U2Qe2 .framer-1uqqfox{flex-flow:column;flex:1 0 0;place-conten` |
| Testimonials `framer-7zr1sq` | row, bg `#fff`, padding `120px 40px`, gap 8 | padding `80px 20px` | column, padding `60px 8px` | 0 5615 1440 1188 / 0 5136 1000 1427 / 0 8372 390 2492 | `.framer-U2Qe2 .framer-7zr1sq{background-color:var(--token-7d46519b-7a` |
| ↳ Container Wrapper `framer-hmkijj` | column, max-w 1200, gap 60 | gap 40 | width 100%, gap 32 | 120 5735 1200 948 / 20 5216 960 1267 / 8 8432 374 2372 | `.framer-U2Qe2 .framer-hmkijj,.framer-U2Qe2 .framer-6l8tzs{flex-flow:column` |
| FAQ Section `framer-1uvkv2x` | row, padding `120px 40px`, gap 20 | padding `80px 20px` | column, padding `60px 8px` | 0 6803 1440 819 / 0 6562 1000 722 / 0 10864 390 972 | `.framer-U2Qe2 .framer-1uvkv2x{height:min-content;overflow:var(--overfl` |
| ↳ Container Wrapper `framer-1es1shm` | max-w 1200, align flex-start, gap 60 | gap 20 | column, centred, width 100%, gap 32 | 120 6923 1200 579 / 20 6642 960 562 / 8 10924 374 852 | `.framer-U2Qe2 .framer-1es1shm{max-width:1200px;height:min-content;over` |
| Pricing `#pricing` `framer-1pu5eg6` | column, bg `#f3f9ce`, padding `120px 40px`, gap 16, overflow hidden | padding `80px 20px` | padding `60px 8px` | 0 7622 1440 1190 / 0 7285 1000 1030 / 0 11836 390 1613 | `.framer-U2Qe2 .framer-1pu5eg6{background-color:var(--token-a12fad89-13` |
| ↳ Container `framer-1ga9m0l` | column, max-w 1200, gap 60, z-index 5 | gap 40 | gap 32 | 120 7742 1200 950 / 20 7365 960 870 / 8 11896 374 1493 | `.framer-U2Qe2 .framer-1ga9m0l{z-index:5;flex-flow:column;flex:none;pla` |
| Compare Price `framer-1rrj6ze hidden-1wczqsf` | row, padding `120px 40px`, gap 10 | gap 0, padding `80px 20px` | **not rendered** (class `hidden-1wczqsf`; absent from 390 dump) | 0 8813 1440 1167 / 0 8315 1000 1064 / – | `.framer-U2Qe2 .framer-1rrj6ze{flex-flow:row;flex:none;place-content:ce` |
| ↳ Container `framer-1k8nlcg` | column, max-w 1200, gap 60 | gap 40 | – | 120 8933 1200 927 / 20 8395 960 904 / – | `.framer-U2Qe2 .framer-1k8nlcg{flex-flow:column;flex:1 0 0;place-conten` |
| ↳ Header `framer-zp1ty4` | **sticky top 0, z-index 1**, bg `#fbfde8`, gap 10 | – | – | – | `.framer-U2Qe2 .framer-zp1ty4{background-color:var(--token-a83649a1-3f` |
| Team `framer-pchne9` | row, bg `#fff`, padding `120px 40px`, gap 8 | padding `80px 20px` | column, padding `60px 8px` | 0 9980 1440 1133 / 0 9380 1000 1348 / 0 13449 390 2323 | `.framer-U2Qe2 .framer-pchne9{background-color:var(--token-7d46519b-7a` |
| ↳ Container `framer-6l8tzs` | column, max-w 1200, gap 60 | gap 40 | width 100%, gap 32 | 120 10100 1200 893 / 20 9460 960 1188 / 8 13509 374 2203 | (shares rule with hmkijj) |
| Contact Us (`<main>`) `framer-1f2wjge` | column, padding `120px 40px`, overflow hidden | padding `80px 20px` | padding `60px 8px` | 0 11113 1440 1048 / 0 10727 1000 818 / 0 15771 390 1111 | `.framer-U2Qe2 .framer-1f2wjge{flex-flow:column;flex:none;place-content` |
| ↳ Container Wrapper `framer-1urtcc3` | column, max-w 1200, gap 60 | gap 40 | gap 32 | 120 11233 1200 808 / 20 10807 960 658 / 8 15831 374 991 | `.framer-U2Qe2 .framer-1urtcc3{flex-flow:column;flex:none;place-content` |

### 4b. Contact (`C`)

| section | desktop | tablet | phone | measured 1440 / 1000 / 390 | snippet |
|---|---|---|---|---|---|
| Main `framer-1pa3odo` | column, overflow hidden | – | – | 0 64 1440 1844 / 0 64 1000 1431 / 0 0 390 2071 | `.framer-eF4HQ .framer-1pa3odo` |
| Contact Us `framer-ln81o1` | padding `160px 40px 120px` | `120px 20px 80px` | `100px 8px 60px` | 0 64 1440 1090 / 0 64 1000 831 / 0 0 390 1191 | `.framer-eF4HQ .framer-ln81o1{flex-flow:column;flex:none;place-content` |
| ↳ Container Wrapper `framer-1kb6njy` | max-w 1200, gap 60 | gap 40 | gap 32 | 120 224 1200 810 / 20 184 960 631 / 8 100 374 1031 | `.framer-eF4HQ .framer-1kb6njy{flex-flow:column;flex:none;place-content` |
| Contact Information `framer-1bki9t2` | padding `120px 40px`, gap 60 | `80px 20px` | `60px 8px` | 0 1154 1440 754 / 0 895 1000 600 / 0 1191 390 879 | `.framer-eF4HQ .framer-1bki9t2{flex-flow:column;flex:none;place-content` |
| ↳ Container `framer-htbsda` | row, max-w 1200, **height 514px**, gap 60 | gap 40, height min-content | column, gap 0, height min-content | 120 1274 1200 514 / 20 975 960 440 / 8 1251 374 759 | `.framer-eF4HQ .framer-htbsda{flex-flow:row;flex:none;place-content:fl` |

### 4c. Book appointment (`B`)

| section | desktop | tablet | phone | measured 1440 / 1000 / 390 | snippet |
|---|---|---|---|---|---|
| Book Classes Section `framer-1rotc97` | column, max-w 1200, gap 60 | gap 40 | gap 32 | 120 64 1200 1019 / 0 64 1000 882 / 0 0 390 775 | `.framer-FRtw7 .framer-1rotc97` |
| ↳ Text Section Wrapper `framer-1cga0mu` | row, padding `160px 0 0`, gap 10 | padding `120px 0 0` | column, padding `100px 0 0` | 120 64 1200 226 / 0 64 1000 173 / 0 0 390 144 | `.framer-FRtw7 .framer-1cga0mu{height:min-content;overflow:var(--overfl` |
| ↳ Form Wrapper `framer-10g5ej0` | row, padding `0 0 100px`, gap 8 | padding `0 40px 80px` | column, padding `0 8px 40px` | 120 350 1200 733 / 0 277 1000 670 / 0 176 390 599 | `.framer-FRtw7 .framer-10g5ej0{height:min-content;overflow:var(--overfl` |
| ↳ Form+Title `framer-hqacb2` | column, bg `#fff`, 1px `#80bf41` border, radius 16, padding 40, gap 40 | padding 24 | width 100%, padding 20 | 420 350 600 633 / 200 277 600 590 / 8 176 374 559 | `.framer-FRtw7 .framer-hqacb2{--border-bottom-width:1px;--border-color` |

### 4d. Shared chrome

| element | desktop | tablet | phone | measured 1440 / 1000 / 390 | snippet |
|---|---|---|---|---|---|
| Nav container `framer-1oqcc1n-container` | **sticky, top 20px, z-index 10**, max-w 1200, order -1000 | same | **fixed** (`var(--framer-canvas-fixed-position,fixed)`), width 96%, left 50% + `translateX(-50%)` | 120 20 1200 64 / 95 20 810 64 / 8 20 374 58 | `.framer-4K56h .framer-1oqcc1n-container` |
| Navbar `framer-Epc1r` Desktop `framer-v-1un4xv8` | width 1200, padding `0 40px`, gap 10 | Tablet `framer-v-1fsmj35`: width 810, padding `0 20px` | Mobile Close `framer-v-d4ohur`: width 390, padding `0 8px`; Mobile Open `framer-v-6y5sa6`: padding `12px 40px` | – | `.framer-Epc1r.framer-1un4xv8{flex-flow:row;place-content:center;align` |
| Navbar "On Scroll" `framer-v-51q67j` | width **700px**, padding `0 20px`; Menu wrapper padding `8px 8px 8px 24px`, radius 64 (JS) | same | not used (see §5d) | – | `.framer-Epc1r.framer-v-51q67j.framer-1un4xv8{width:700px;padding:0 20px` |
| Menu Container Wrapper `framer-knmljj` | bg `#212c07`, radius 12, padding `12px 20px`, gap 10, max-w 1200 | – | column | 160 20 1120 64 / 115 20 770 64 / 16 20 358 58 | `.framer-Epc1r .framer-knmljj{flex-flow:row;flex:1 0 0;place-content:c` |
| Navlinks `framer-1ei3uzd` | row, gap 22 | – | (Mobile Open) column, gap 20 | – | `.framer-Epc1r .framer-1ei3uzd` |
| Footer `framer-FDRS7` Desktop `framer-1ipm9h7` | width 1200, padding `0 40px 40px`, gap 16 | `framer-v-1fjh1e0`: width 810, padding `0 20px 20px` | `framer-v-x9jnuf`: width 390, padding `0 8px 8px` | 0 12161 1440 492 / 0 11546 1000 404 / 0 16883 390 1031 (H) | `.framer-FDRS7.framer-1ipm9h7{flex-flow:column;place-content:center;al` |
| Footer Container `framer-1dy7faj` | bg `#212c07`, radius 20 (dump), max-w 1200, padding `80px 40px 40px`, gap 58, z-index 5 | padding `60px 20px 20px` | padding `40px 8px 8px` | 120 … 1200 452 / 20 … 960 384 / 8 … 374 1023 | `.framer-FDRS7 .framer-1dy7faj{z-index:5;flex-flow:column;flex:none;pla` |

---

## 5. Animations (appear, scroll, text, variant)

Common enter state for every effect below: `rotate:0, rotateX:0, rotateY:0, skewX:0, skewY:0, x:0`; blur only where stated. Target is always `opacity:1, scale:1, x:0, y:0`. Spring `bounce`+`duration` is Framer's duration-based spring; `damping/stiffness/mass` is a physics spring.

### 5a. On load ("optimized appear", inline JSON `<script type="framer/appear" id="__framer__appearAnimationsContent">`)

Runs at the first `requestAnimationFrame` after load. There is no viewport check: `function ke(e,t,r,n,o,i){for(let[a,f]of Object.entries(e))…` in the inline animator, and `IntersectionObserver` is absent from that script. The reduced-motion flag is passed as `false`: `("data-framer-appear-id","__Appear_Animation_Transform__",false)`.

| page | appear-id | data-framer-name / section | initial | transition | note | snippet |
|---|---|---|---|---|---|---|
| H C B | `1oqcc1n` | nav container (Navbar "Desktop"), top | opacity .001, y -150, scale 1 | spring, bounce .2, duration 1, delay 0 | phone variant `vw9421` adds `"transformTemplate": "translateX(-50%) __Appear_Animation_Transform__"` | `"1oqcc1n":{"default":{"initial":{"opacity":0.001` |
| H | `16t8e6m` | Row / Contact Us > Container | opacity .001, y 170 | spring, damping 27, stiffness 121, mass .3, delay .5 | far below the fold, finishes before the user scrolls there | `"16t8e6m":{"default":{"initial":{"opacity":0.001` |
| H | `oyp33p` | Right / Contact Us > Container > Row | same | same | – | `"oyp33p"` |
| H | `1ydc3ln` | Form+Title / Contact Us > Container > Row | same | same | – | `"1ydc3ln"` |
| C | `aqt4iw` | Row / Main > Contact Us > Container | same | same | – | `"aqt4iw"` |
| C | `1tku5iq` | Form+Title / Contact Us | same | same | – | `"1tku5iq"` |
| C | `1iepiqv` | Right / Contact Us | same | same | – | `"1iepiqv"` |
| B | `hqacb2` | Form+Title / Book Classes Section > Form Wrapper | same | same | – | `"hqacb2"` |
| H C B | `1hk5kn` | Template Remix Link (Buy Template button, §8) | opacity .001, y 50 | spring, damping 50, stiffness 300, mass 1, delay 2 | template promo | `"1hk5kn":{"default":{"initial":{"opacity":0.001` |
| H C B | `n0ccwk` | Framer badge `a.__framer-badge` | (in `PX9hIOIVM…mjs`) | – | mask, not rebuilt | `data-framer-appear-id="n0ccwk" data-framer-name="Light"` |

### 5b. Scroll into view (`__framer__enter` / `__framer__animate`, all `__framer__animateOnce:!0`)

Threshold = `__framer__threshold` (fraction of the element visible before it fires).

| page | element (class / data-framer-name) | section | count | initial | transition | threshold | source var / snippet |
|---|---|---|---|---|---|---|---|
| H | `framer-apw1hj-container` ("Question 1") … `framer-1sk0lsk-container` | FAQ Section > FAQs "All closed" | 6 | opacity 0, **scale .95**, y 18 | spring, damping 58, stiffness 400, mass 1, delay 0 | .5 | `dn={damping:58,delay:0,mass:1,stiffness:400,type:`spring`}` |
| H | `framer-i7ok5i-container`, `framer-hzd40b-container` | Pricing > Desktop Monthly Pricing (2 Pricing Cards) | 2 | opacity 0, y 0 (fade) | spring, damping 58, stiffness 340, mass 1, delay .1 | .5 | `Yr={damping:58,delay:.1,mass:1,stiffness:340,type:`spring`}` |
| H | `framer-1r99h4f` (Content For Comparison "Variant 1") | Compare Price > Comparison > Plans | 9 | opacity 0, y 40 | tween, duration 1, delay 0, ease `[.22,1,.36,1]` | 0 | `Na={delay:0,duration:1,ease:[.22,1,.36,1],type:`tween`}` |
| H | `framer-1y1u30o-container` (Tabs) | Service Section > Container Wrapper | 1 | opacity 0, y 0 (fade) | spring, bounce 0, duration 1, delay .1 | 0 | `vl={bounce:0,delay:.1,duration:1,type:`spring`}` |
| H | `framer-zkvzv1` "Processes" | Process Section > Container > Content | 1 | opacity 0, y 40 | spring, damping 80, stiffness 250, mass 1, delay 0 | .5 | `xl={damping:80,delay:0,mass:1,stiffness:250,type:`spring`}` |
| H | `framer-1gagy8i-container` … `framer-u60m9r-container` "Testimonial card" | Testimonials > Grid 3x | 6 | opacity 0, y 10 | spring, damping 58, stiffness 400, mass 1, delay .1 | .5 | `Tl={damping:58,delay:.1,mass:1,stiffness:400,type:`spring`}` |
| H | `framer-1k8nlcg` " Container", `framer-1hg4k8h` "Container" (header) | Compare Price | 2 | opacity 0, y 40 | tween, duration 1, ease `[.22,1,.36,1]` | 0 | `El={delay:0,duration:1,ease:[.22,1,.36,1],type:`tween`}` |
| H | `framer-12b3ujw-container` … `framer-163a6gg-container` | Team > Grid 3x (team cards) | 6 | opacity 0, y 0 (fade) | spring, damping 58, stiffness 340, mass 1, delay .1 | .5 | `Ol={damping:58,delay:.1,mass:1,stiffness:340,type:`spring`}` |
| C | `framer-k9jwxl` "Image" | Contact Information > Container | 1 | opacity 0, y 40 | tween, duration 1, ease `[.22,1,.36,1]` | 0 | `Y={delay:0,duration:1,ease:[.22,1,.36,1],type:`tween`}` |
| C | `framer-a17yr4` "Title", `framer-2yehmx` "Contact+Address" | Contact Information > Left > Top | 2 | same | same | 0 | `className:`framer-a17yr4`,"data-border":!0` |
| C | `framer-1gx1gzp` "Title", `framer-rs3w7o-container`, `framer-omepjo-container` | Contact Information > Left > Socials | 3 | same | same | 0 | `className:`framer-1gx1gzp`` |
| C | Socials Button root `framer-10istyj framer-tdwnht` (JS ``"data-framer-name":`x` ``; SSR name is the variant, e.g. "Facebook") | Contact Information > Left > Socials, each button | 1 def (3 instances) | same | same | 0 | `Be={opacity:0,…,x:0,y:40}` (sxm) |

Totals: home 25 elements, contact 7 definitions. Exit states (`__framer__exit`) exist on the threshold-0 effects but never run, because `animateOnce` is true. No breakpoint overrides of these props (grep `__framer__…:void 0` in page modules → 0 hits). No parallax or scroll-transform props (grep `__framer__(parallax|speed|scroll…)` → 0 hits).

### 5c. Text effects (Framer RichText `effect:`; SSR splits into `<span style="display: inline-block">` per word, or per letter inside `white-space:nowrap` word spans)

| page | text (element class) | section | tokenization | trigger | initial per token | transition | start delay / threshold | snippet |
|---|---|---|---|---|---|---|---|---|
| H | "Made for Humans, by Humans" (`framer-v9we1y`) | About | word | onInView | opacity .001, y 10, **filter blur(3px)** | spring, bounce 0, duration .7, delay .075 (per token) | 0 / .5 | ``effect:{filter:`blur(3px)`,opacity:.001…tokenization:`word` `` |
| H | "How We Support You" (`framer-1en65p7`, preset 6v4vin) | Service | word | onInView | same | same | 0 / .5 | (var `gl`) |
| H | "Expert Care With Total Privacy" (`framer-1yyrzlp`) | Why Choose Us | word | onInView | same | same | 0 / .5 | (var `gl`) |
| H | "Your Path to Better Mental Health" (`framer-vo7a7i`) | Process | word | onInView | same | same | 0 / .5 | (var `gl`) |
| H | "Invest in Your Inner Peace" (`framer-11c8wfm`) | Pricing | word | onInView | same | same | 0 / .5 | (var `gl`) |
| H | "Meet Your Support Circle" (`framer-1613c8j`) | Team | word | onInView | same | same | 0 / .5 | (var `gl`) |
| H | "We’re Here to Listen" (`framer-lygaal`) | Contact Us | word | onInView | same | same | 0 / .5 | (var `gl`) |
| C | "We’re Here to Listen" (`framer-mrth43`, preset flsp60) | Contact Us | word | onInView | same | same | 0 / .5 | (var `ft`, sxm) |
| H | "Words From Our Community" (`framer-5sthn0`) | Testimonials | word | **onMount** | opacity .001, y 7 | spring, damping 48, stiffness 400, mass 1, delay .05 | .1 / – | ``startDelay:.1,tokenization:`word`,transition:{damping:48`` |
| H | "Everything You Need to Know" (`framer-1v65tqh`) | FAQ | word | onMount | same | same | .1 / – | (var `Sl`; phone override only centres the text) |
| H | "Discover how personalized care…" (`framer-12vnmyb`) | Testimonials | **line** | onMount | opacity .001, y 10 | spring, damping 52, stiffness 340, mass 1, delay .05 | .2 / – | ``startDelay:.2,tokenization:`line` `` |
| H | "Find answers to common questions…" (`framer-1pmlj4v`) | FAQ | line | onMount | same | same | .2 / – | (var `Cl`) |

All have `repeat:!1`. The SSR has per-letter spans for the two `line` paragraphs (`<span style="display: inline-block; opacity: 1; transform: none;">D</span>`), which accounts for the 148 single-letter "Inter 20px" entries in the home dumps.

### 5d. Variant and number animations

| what | where | behaviour | params | snippet |
|---|---|---|---|---|
| Nav "On Scroll" variant | H only (C and B pass no scroll section) | Navbar switches to variant `i_qXLJtPy` (`framer-v-51q67j`: width 700, wrapper radius 64, padding `8px 8px 8px 24px`) while the `#home` section is in the scroll range; `animateOnce:!1`, so it reverts | threshold 0; disabled on phone (`eN3WbByBw:{__framer__variantAppearEffectEnabled:void 0`) | ``__framer__targets:[{ref:h,target:`i_qXLJtPy`}],__framer__threshold:0`` (toplevel-deps) |
| scroll trigger point (derived from runtime, not observed) | H | range starts at `offsetTop(#home) - 1` (`Gy=1`): Container Wrapper top is y 64, so the switch happens at scrollY ≥ 63. Before that the output is -1, which means the base variant | runtime `function xl(e,t=0,n){…bl(o.current,document.documentElement)-Gy-(s??0)-t` | `,Gy=1` (framer.mjs) |
| Navbar variant transitions | all | default spring damping 60 / stiffness 400 / mass 1; Mobile Open: spring bounce .2 duration .2; Mobile Close: spring damping 40 / stiffness 400 | – | `br={damping:60,delay:0,mass:1,stiffness:400,type:`spring`}` |
| Counter count-up | H About ("25", "20", "12") | counts 0 → value once, on `useInView(ref,{once:!0,margin:`-100px`})`; spring on the value | stiffness 59, damping 44 | ``damping:44,decimal:!1,…stiffness:59`` (DPIrrb) |
| Hero image auto-cycle | H Hero `framer-NCT1D` "Desktop - Hero Image 01" | after 5000 ms moves to the next variant: cycleOrder `z9cbpksDw` (01) → `Al2MKYQwV` (02) → `ZNQs_qFgx` (03) → `Tezn2H5gh` (04). Next-variant target `N` is an imported symbol (inferred to be the cycle constant, not proven) | spring bounce .2, duration .4 | `await ie(()=>I(N),5e3)` |
| Form Button loading spinner | Form Button "Loading" variant (`framer-atv0of` "Conic") | rotate 0 → 360, loop, no repeat delay | tween, duration 1, ease `[0,0,1,1]` (linear) | `__framer__loopRepeatType:`loop`,__framer__loopTransition:z` (NTmL4gnlc) |

---

## 6. Hovers, transitions, keyframes

### 6a. CSS

| kind | finding | snippet |
|---|---|---|
| `@keyframes` | none in page CSS (block 2) on any page. Only `@keyframes __framer-editorbar-spinner-spin` in the editor-bar block (not rebuilt) | `@keyframes __framer-editorbar-spinner-spin` |
| `animation:` | none in page CSS | – |
| `:hover` | 14 rules, all Framer rich-text link plumbing (`a.framer-text:hover{color:var(--framer-link-hover-text-color…`) plus `.framer-form-text-input-clear:hover` | `a.framer-text:hover,span.framer-text[data-nested-link]:hover` |
| `transition:` | `.framer-form-input-wrapper` and `:after` → `var(--framer-input-focused-transition)` (undefined, §3c); `.framer-form-text-input-clear{transition:color .15s}`; B adds `.framer-form-select-wrapper` | `.framer-form-text-input-clear` … `transition:color .15s` |

### 6b. Hover through Framer `.hover` class (CSS layout, JS-timed)

Pattern used by Nav link, Button, Footer link, Form Button, Info link, Social: two stacked copies of the label; on hover the second moves into place ("roll up").

| component | hover CSS | JS transition | snippet |
|---|---|---|---|
| Nav link `framer-PVSsE` | `.framer-1o0c9fv{position:absolute;top:-22px;left:49%}`, `.framer-4raqi2{position:relative}` | spring damping 58 / stiffness 400 | `.framer-PVSsE.framer-v-1nvg9ff.hover .framer-1o0c9fv` |
| Button `framer-ItBM5` (Black/Green/White) | label `top:-34px;left:48%`; hover also sets borders to 0px and text `#1a1a1a` | spring damping 58 / stiffness 400 | `.framer-ItBM5.framer-v-1t23a16.hover .framer-1inca42` |
| Form Button `framer-dar5B` | `top:-40px;left:50%` | spring damping 48 / stiffness 400 (`L=` in NTmL4gnlc) | `.framer-dar5B.framer-v-oy3wtt.hover .framer-sqq75r` |
| Footer link `framer-UQb5B` | `top:-28px;left:43%`; text → `#fff` | spring damping 50 / stiffness 400 | `.framer-UQb5B.framer-v-1cfpasr.hover .framer-1keglot` |
| Info link `framer-3G7Gx` | icon `top:-16px`, text `top:-22px;width:149px` | spring damping 50 / stiffness 400 | `.framer-3G7Gx.framer-v-xsvvbr.hover .framer-3bednj` |
| Social `framer-pmXzh` | icon `top:-18px;left:calc(50% - 9px)` | spring damping 42 / stiffness 400 | `.framer-pmXzh.framer-v-1lh95t3.hover .framer-1lyj0me` |
| Created by `framer-oeb2E` (footer credit) | reorders children (`order:0/1/2`), JS `scale:1.4`, text colour swap | tween .5s ease `[.96,-.02,.38,1.01]` | `.framer-oeb2E.framer-v-a2sc5o.hover .framer-1vzae36` |
| Class Card `framer-anfBO` (Why Choose Us) | JS only: bg → `rgb(230, 243, 163)` | spring bounce .2, duration .4 | `"r1e5dplsc-hover":{backgroundColor:`rgb(230, 243, 163)`}` |
| Socials Button `framer-FNcs0` (C) | JS only: `--border-color` → `#80bf41`, bg change, icon fill white | tween 1s ease `[.22,1,.36,1]` | ``"--border-color":`var(--token-6af0c9f6-…` `` |
| Buy Template `framer-pptP2` | icon/text swap (`top:217%`, `top:-81%`) | spring bounce 0, duration .4 | `.framer-pptP2.framer-v-ezo6j3.hover .framer-46l9lj` |

Click/state components and their default transitions (JS): Accordion `framer-UUeUk` and FAQs `framer-nnZdc` spring damping 60 / stiffness 500; Tabs `framer-UuGSS` spring damping 60 / stiffness 500; Tab Links `framer-daPCb` `{duration:0,type:`tween`}` (instant); Hamburger `framer-6CZh3` spring bounce .2 duration .4. The per-state styles of these components were not extracted (out of scope for HTML/CSS).

---

## 7. Per-page head

| | Home (`/`) | Contact (`/contact`) | Book (`/bookappointment`) |
|---|---|---|---|
| `<html>` | `lang="en" dir="ltr"` | same | same |
| `<title>` | `Home - MindCare — Your Path to Emotional Balance & Wellness` | `Contact Us - Get in Touch — We’re Here to Listen` | `Book Appointment - Begin Your Journey — Schedule a Session` |
| description | `Experience a more human approach to mental health. Connect with expert therapists and access personalized tools designed to help you thrive daily.` | `Have a question or need guidance? Reach out to our supportive team anytime. We’re dedicated to providing the answers and care you deserve.` | `Take the first step toward a better you. Choose your preferred specialist and find a time that fits your life. Your path to healing starts here.` |
| og:url / canonical | `https://mindcare.framer.media/` | `…/contact` | `…/bookappointment` |
| og:type | `website` | same | same |
| og:title / twitter:title | = `<title>` | = `<title>` | = `<title>` |
| og:description / twitter:description | = description | = description | = description |
| og:image / twitter:image | `https://framerusercontent.com/images/CyFbI4pZXJHhac167McunOXk.png`; **local copy NOT FOUND** (`find . -iname '*CyFbI4*'` → nothing) | same | same |
| twitter:card | `summary_large_image` | same | same |
| robots | `max-image-preview:large` | same | same |
| viewport | `width=device-width` | same | same |
| favicon | `assets/images/0Y8gocbZLbKVU2ZUCBny1K7kY-d6f484.png` (64×64 PNG), two `<link rel="icon">` for `prefers-color-scheme: light` and `dark`, same file | same | same |
| apple-touch-icon | `assets/images/UrL3MhOTRiPiluAQoN0CIAVvqfk-7ea6b8.png` (180×180 PNG) | same | same |
| hreflang | `en` and `x-default` → page URL | same | same |
| theme-color | NOT FOUND (`grep -c theme-color` → 0 on all 3) | NOT FOUND | NOT FOUND |
| og:site_name, twitter:site, og:locale, manifest | NOT FOUND (grep → 0) | NOT FOUND | NOT FOUND |

Characters: titles use U+2014 em dash and U+2019 apostrophe (checked with `ascii(title)`). Snippet: `<meta name="twitter:card" content="summary_large_image">`.

---

## 8. Fixed and sticky layers, z-index, injected elements

| layer | position | z-index | where | snippet |
|---|---|---|---|---|
| Nav container | sticky top 20px (≥810); fixed, left 50%, width 96% (≤809) | 10 | all pages | `.framer-4K56h .framer-1oqcc1n-container` |
| Template Remix Link / "Buy Template - Light" (`div.framer-1hk5kn > a.framer-pptP2`, href `https://framer.link/F6IU2Lc`, text "Use for free", 142×36, white, radius 10) | fixed, right 20px, `bottom:calc(calc(100% - min(var(--framer-viewport-height,100%), 100%)) + 62px)` | 10 | all pages; template-author promo, decide whether to rebuild or mask | `.framer-4K56h .framer-1hk5kn{bottom:calc(calc(100% - min(var(--framer` |
| Compare Price header `framer-zp1ty4` | sticky top 0 | 1 | H | `.framer-U2Qe2 .framer-zp1ty4` |
| Pricing Container `framer-1ga9m0l` | relative | 5 | H | `.framer-U2Qe2 .framer-1ga9m0l{z-index:5` |
| Footer container `framer-1dy7faj` | relative | 5 | all | `.framer-FDRS7 .framer-1dy7faj{z-index:5` |
| Contact Row `framer-16t8e6m` / Image+Info `framer-1dluzpw` | relative | 3 / 4 | H | `.framer-U2Qe2 .framer-16t8e6m` |
| hero "hello" tag `framer-7g4n4i`, testimonial image `framer-nb2106`, process `framer-tqxg0g` | relative | 2 | H | `.framer-NCT1D .framer-7g4n4i` |
| About, Service sections, hover labels | relative | 1 | H | `.framer-U2Qe2 .framer-c4hy5j` |

### Elements to mask in the diff tool (injected by Framer, not rebuilt)

| element | selector | notes | snippet |
|---|---|---|---|
| Framer badge ("Made in Framer") | `#__framer-badge-container` (fixed, bottom 0, padding 20px, `z-index:calc(var(--infinity,2147480000))`) and `a.__framer-badge` | measured at 1440: x1281 y843 w138 h36; includes hidden `<p>` "Create a free website with Framer…" | `<div id="__framer-badge-container">` |
| Editor bar | `#__framer-editorbar` (iframe, `status_hidden`, z 2147483647) and `#__framer-editorbar-container` | display none at capture | `#__framer-editorbar.status_hidden` |
| Template promo (optional) | `.framer-1hk5kn` / `a.framer-pptP2` | see table above; it is in the template, not injected by Framer | `data-framer-name="Template Remix Link"` |
| Hidden scaffolding | `#template-overlay`, `#svg-templates`, `#overlay` | no visible box | `<div id="svg-templates"` |

---

## NOT FOUND summary

| item | searches tried |
|---|---|
| Human-readable token names | `--token-` defs in CSS; token ids in JS modules: only UUIDs |
| Definition of `--token-14ae815f-…` and `--token-deeabff4-…` | `body{…}` token block; grep both ids: only `var()` uses with fallbacks |
| `--framer-input-focused-transition`, `--framer-input-box-shadow`, `--framer-input-focused-box-shadow` definitions | grep `-transition:`, `box-shadow:` with these names: references only |
| `--framer-input-background` on Book page | grep in B: absent from `.framer-FRtw7` input rules |
| Static CSS rule for `.hidden-1wczqsf` (Compare Price hidden on phone) | grep `.hidden-` in style blocks: none; runtime builds the class (``r.push(`hidden-${il(a)}`)`` in framer.mjs). Effect confirmed by the section's absence from `home-390.json` |
| CSS `@keyframes` / `animation` for page content | grep in style block 2 of H, C, B: 0 |
| Local og:image file | `find . -iname '*CyFbI4*'` in export: none |
| theme-color, og:site_name, twitter:site, og:locale, manifest | grep in all 3 heads: 0 |
| Fonts of `<input>`/`<textarea>`/`<select>` text in the dumps | the dumps have no `font` key on form controls; values come from CSS only |
