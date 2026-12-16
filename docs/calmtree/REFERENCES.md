# Reference sites: what was observed

Captured 2026-12-16 with `.reference/refshots.mjs` (headless Chromium, 1440×900 unless noted): 22 frames of the
first viewport during load, then one frame per 85% viewport of scroll. Sheets are in `.reference/sheets/` (gitignored).
Everything below was seen in those frames. Hover behaviour was not captured yet and is marked so.

## Calmly (calmly.framer.website): landing motion, "Every Step Mapped Out"

- Load, 0 to 1.6 s: nav pills fade in first; the headline arrives word by word, each word fading from a lighter tint;
  the CTA starts as a small faded pill and scales up to full size with its icon. Nothing else is on the first screen.
- First scroll: the CTA keeps growing as the page moves and leaves through the top edge (frame `scroll-01`).
- Statement block: one centred sentence at heading size under a small icon.
- "Your Path, Our Passion": heading and two buttons stay pinned on the left while cards on the right stack over each
  other, one per scroll step.
- Services: a bento of square tiles with outline icons; a category label stays pinned in the left margin per group.
- "Every Step Mapped Out": full-width step cards (number, title, line of copy, icon panel). Each card pins near the
  top and the next slides up over it, slightly lower, so the stack shows the edge of every earlier card.
- Stats bento, then a one-line word marquee. FAQ with a pinned heading on the left.

## Quietude (quietude.framer.website): hero landscape, "Starting feels lighter here", phone nav

- Load, 3 to 7 s: the landscape starts inset in a rounded frame at reduced scale, its layers arriving in order (sky and
  far hills, pink tree, trees on the right, foreground hill, flowers, birds), then the frame scales to fill the first
  screen. The headline then blurs in word by word, two small floating pills and the CTA follow.
- This is the composition the supplied CalmTree landing image follows: headline and CTA centred in the upper half,
  landscape rising from the bottom.
- "Care that meets you where you are": white rounded tiles of unequal size, each with one small illustration in the
  same grainy style; one tile is dark, one is lime.
- "Starting feels lighter here": three numbered tiles (01, 02, 03) with a title, one line, and a small illustration.
- Phone (390): a single white bar with logo left and "Menu" right, fixed at the top; tiles go full width.

## Mindflow (mindflow.framer.website): illustrated assessment-style tiles

- "How We Support You": a 3×2 grid where each tile is mostly a flat-colour character illustration with the title and
  two lines beneath, and tiles alternate lavender and lime tints. The picture carries the tile; no icon-in-circle.
- "Your Path to Better Mental Health": pinned heading on the left, numbered steps on the right, each with its own
  small illustration.

## Fernway (fernway.framer.website): experiences rows, floating pills, card fan

- "Find the ritual that fits you" (the Experiences section): a two-column list of rows, each a small rounded photo, a
  title, a price on the right, and two tags. Movement of the photos on hover: not captured yet.
- "Less pressure. More presence.": small coloured pills float around the heading at slight angles.
- "Real change starts with small moments": testimonial cards fanned like a hand of cards, centre card upright.
- Serif display type with italic for the second half of each heading ("Three paths back to *balance.*").
- Dark green band for the philosophy section; giant wordmark across the footer.

## Auraness (Templens listing; live demo zany-work-849113.framer.app)

- The demo is one page with anchors (#home, #services, #specialist, #contact, #ethos, #treatment). It has no results
  page. Its look: cream background, forest-green bands, gold accent, white tiles with thin gold icons, a three-step
  band on green.
- So "the Auraness results design" cannot be matched to a specific screen. Open question for Chirag.
