# Five-page redesign: Individuals, Organisations, Partners, Human Signals, Pricing

Brief: Chirag, 2026-12-17. Fernway (fernway.framer.website) sets the feel; calmtree.in sets the words, numbers and links.
One page at a time: build, self-test, hand over screenshots for an independent review, fix, repeat. The next page starts
only when the current one has no open critical issue.

## 1. What Fernway actually does (measured 2026-12-17, 1440 x 900)

Read from its rendered DOM and its Framer bundles, not guessed.

- Section height follows content: home sections run 757 to 1171 px (0.8 to 1.3 screens), 47 to 219 words each,
  140 px of space above each section's content. Only the hero fills the first screen (877 px).
- One entrance for almost everything: opacity 0 to 1 and 32 px up, spring 0.9 s, no bounce, once, on entering view.
  Section heads rise as one block (no per-letter or per-word effect). Cards and stat tiles rise one by one.
- Hero photo is held still while the page scrolls (its transform equals scrollY), so the next section slides over it.
- Photo card (Pathways): 24 px radius, text on a gradient shade `linear-gradient(0deg, rgba(20,29,23,.88), rgba(20,29,23,.5) 45%, transparent)`,
  photo scales 1 to 1.1 on hover, spring stiffness 400, damping 60.
- List rows (Experiences): already ported to `AssessmentRow` (commit cefc3c0).
- Section head: small eyebrow led by a short rule, a two-line serif heading with one italic phrase, a short lead
  and an outline pill on the right.
- One dark band per page (Philosophy: three numbered principles on hairlines). Statement band with four rotated
  word pills and three stat tiles. Testimonial fan (cards rotate about a point 1500 px below). Closing CTA is a
  rounded photo card with the text on the photo.
- No parallax on other images, no clip-path masks, no scroll hijacking.

## 2. Where our five pages stand (measured 2026-12-17, `.reference/pagelen.mjs`)

| Page | 1440 px | 390 px | First button | Problem |
|---|---|---|---|---|
| Individuals | 4,470 px, 5.0 screens | 5.5 | 1,837 px down | no action in the first view; tree art |
| Organisations | 5,570 px, 6.2 | 7.6 | 618 px | three benefit rows repeat the hero lead; pricing repeats /pricing |
| Partners | 4,014 px, 4.5 | 3.8 | 428 px | about 140 words stretched over 4.5 screens; tree and meadow art twice |
| Human Signals | 10,293 px, 11.4 | 15.3 | 9,427 px down | all 50 articles listed; 46 of them have no picture |
| Pricing | 3,680 px, 4.1 | 6.3 | 428 px | organisation block is 3.1 phone screens; trust strip floats alone |

## 3. Shared rules for all five

- Brand stays: tokens in `app/globals.css` (paper, forest, leaf, lime, area tints), Fraunces over Plus Jakarta Sans,
  `ui/Button`, radii `--r-tile 20`, `--r-panel 32`, pills.
- Motion: Fernway's entrance only (`RISE` preset: 32 px, spring 0.9 s, bounce 0, once). First-view content enters by
  CSS (MAP known trap). Held hero photo through GSAP ScrollTrigger inside `MOTION_OK`. Photo hover 1 to 1.1.
  Reduced motion: everything visible, no movement.
- Photography, not illustration, on these five pages: editorial, candid, Indian settings, natural light, muted
  palette that sits with paper and forest. No tree pictures, no faces staring into the lens, no stock gloss.
  Made in ChatGPT (built-in browser), saved to `assets/art/photos/<page>-<role>.webp`, imported through next/image.
- A primary action in every first view; a contextual action at most every two sections; nothing important only at the bottom.
- Every section answers: what is offered, why it matters, how it works, or what to do next.
- Words, numbers, prices and links stay calmtree.in's (`lib/content`, CONTENT.md). Headings may be shortened from the
  source text; every reworded heading is listed in section 5 for Chirag.

## 4. Pages

Each page gets its own composition. Archetypes per page, in order:

### 4.1 Individuals (first)

Target: 5 sections, about 3,700 px at 1440, primary action in the first view.

1. Held photo hero, 85 svh: "Know yourself *better.*" + the rest of the source lead; "Start free" (to the three free
   assessments) and "Explore assessments". A rounded paper strip at the hero's foot carries the four benefits.
   Photo: a person alone with their thoughts, morning light, at home.
2. Three tall photo cards (Fernway Pathways): the three free assessments, each card its own photo, number, question,
   "Free". Replaces the tilted illustration fan.
3. Offset composition: what every assessment gives you (four hairline rows) beside a tall photo, with the existing
   `SamplePreview` card overlapping its corner. Link: "See a sample result".
4. Ten areas as a typographic two-column index (area name ruled to its count, the row hover from `AssessmentRow`).
   Replaces the ten illustrated tiles. Head carries "100 assessments across 10 areas".
5. Closing photo card: "Complete each assessment in *3–5 minutes*" / "Get personalised insights you can use." +
   "Explore assessments".

Removed: the separate tree hero art, the illustrated free fan, the illustrated area mosaic. Merged: benefit chips into
the hero strip; "3–5 minutes" closing kept as the photo card.

### 4.2 Organisations, 4.3 Partners, 4.4 Human Signals, 4.5 Pricing

Section maps are drafted when each page starts, from the measurements above. Fixed already:
- Organisations: benefits merge into the hero; pricing shrinks to a summary plus the calculator with a link to /pricing.
- Partners: one photo-led hero (two people working together), audiences + reasons in one band, three options, contact.
- Human Signals: featured three, then five topic shelves of three each with "more on HumanSignals.in"; target under 4 screens.
- Pricing: tabs or a switch between Individuals and Organisations so each audience sees only its prices first.

## 5. Copy changes for Chirag (none touches a price, limit or policy)

| Page | Was | Now |
|---|---|---|
| Individuals | H1 "For Individuals" + lead "Know yourself better, build inner strength and make more confident life and career choices." | H1 "Know yourself better." + lead "Build inner strength and make more confident life and career choices." (eyebrow keeps "For individuals") |

## 6. Review loop

Per page: `npm run build`, full Playwright suite, axe, 1440 / 810 / 390 captures, reduced motion, slow-phone first
view, then screenshots and the preview address for the external reviewer. Scores are recorded below only when the
reviewer has actually scored the page.

| Page | Round | Reviewer score | Open issues |
|---|---|---|---|
