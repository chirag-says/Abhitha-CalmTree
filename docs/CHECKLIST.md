# MindCare rebuild: checklist

Status as of 2026-12-15, commits up to the one that adds this file. Evidence columns name the test or probe that
shows it; "visual" means `tests/visual/compare.spec.ts` against the export served locally.

Visual diff, last run (pixels differing, page height ref = ours at every width):

| Page | 1440 | 1000 | 390 |
| --- | --- | --- | --- |
| `/` | 1.74% | 2.34% | 4.50% |
| `/contact` | 0.42% | 1.52% | 2.00% |
| `/bookappointment` | 0.07% | 0.46% | 0.21% |

## Shared shell

| Item | Status | Evidence |
| --- | --- | --- |
| Nav: appear from y -150, links roll on hover, Contact Us button | done | visual, all pages |
| Nav "On Scroll" pill 1200 → 700 on home past the hero, desktop and tablet only | done | e2e `site.spec.ts` nav tests |
| Phone menu: hamburger morph, height FLIP, Escape closes and refocuses, link tap closes | done | e2e `site.spec.ts` phone menu |
| Footer: logo, tagline, Links / Socials / Other info columns, info link roll, credit hover | done | visual |
| Fonts local via `next/font/local`; all images local | done | e2e "loads every resource from this site only" ×3 |
| 404 for unknown paths (Next default page; the export has none) | done | e2e `site.spec.ts` |

## `/`

| Section | Status | Evidence / note |
| --- | --- | --- |
| Hero: 4-slide carousel every 5 s, thumbnail fade, 5 s border trace, tilted cards | done | real-time slide check `.reference/cycle.mjs`; capture phase differs (PLAN.md) |
| About: counters spring in on view | done | visual |
| Services: 6 tabs, image swap, keyboard arrows/Home/End | done | e2e `home.spec.ts` services; tablet tabs keep the source's 0.8 opacity |
| Why Choose Us: 6 cards, 5 s cycle, click selects, hover tint | done | e2e `home.spec.ts` why; capture phase differs |
| Process: 3 cards, badge ring with green outline | done | visual; copy says "three" (D9) |
| Testimonials: 6 cards | done | visual |
| FAQ: one open at a time, tap open item closes it, answer slide | done | e2e `home.spec.ts` FAQ |
| Pricing: Monthly/Annually switch, $99/$199 ↔ $74/$149, "Year (Save 25%)" | done | e2e `home.spec.ts` pricing; D9 fixes |
| Compare table: sticky header, 9 rows, hidden on phone | done | visual; live geometry equal to 0.01 px at 1000 |
| Team: 6 cards, social button roll, name panel outline | done | visual; `.reference/borders.mjs` 85/85 bordered boxes match |
| Home contact form | done, UI only (D6) | e2e `forms.spec.ts` covers the shared Form |

## `/contact`

| Item | Status | Evidence / note |
| --- | --- | --- |
| Hero heading blur effect, form + illustration rise on load | done | visual |
| Contact Information: image, tel/mailto/maps rows, dividers, social pills (nested rise, 1 s hover tween) | done | visual; borders 6/6 match |
| Form: Email required, states, double-click sends once | done, UI only (D6) | e2e `forms.spec.ts` |

## `/bookappointment`

| Item | Status | Evidence / note |
| --- | --- | --- |
| Heading, form card, Services select with caret and six options | done | visual; e2e select test |
| Required Name / Email / Message, whitespace-only counts as empty | done, UI only (D6) | e2e `forms.spec.ts` |

## Intentional differences from the original

D9 copy and pricing fixes; the Framer badge, editor bar and "Use for free" link not rebuilt (D7, D8); `tel:`/`mailto:`
links without embedded spaces; heading levels made sequential (the source's h5/h6 used as section headings are h3);
Escape closes the phone menu; ARIA tabs, pressed and expanded states added; TextEffect exposes its sentence once to
screen readers.

## Known remaining differences

- Hero and Why Choose Us cycles land on different slides in the virtual-clock capture (timing of the original's
  hydration, not layout).
- Sub-pixel text and row drift of 1 px at 1000 and 390 on `/contact` and in the home compare table capture.
- Process illustrations are resampled by `next/image` from the 1024 px files; the original serves Framer's own
  scaled copy, so the glow in the artwork differs slightly at 390.
- `/contact` Email placeholder reads "jane@framer.com", as in the original.
