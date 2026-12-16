# CalmTree build log

Two records the directive asks for (Part 4 and Part 9): which outside components were used and how, and a per-section
approval with a score and its limits. Scores are mine, given after looking at the rendered page at 1440, 1000 and 390 px;
they are a builder's self-review, so each one lists what a reviewer could still take points off for.

## 1. Components taken from outside libraries

Each source file was downloaded from the library's own registry and read before it was adapted
(`.reference/components/*.json` at build time; the folder is not committed). None is used as shipped: the repo has no
Tailwind, so every one was rewritten as a CSS Module on the site's tokens.

| Component | Source (registry file) | Where it is used | What was kept | What was changed, and why |
| --- | --- | --- | --- | --- |
| Scroll Stack | React Bits, `reactbits.dev/r/ScrollStack-TS-CSS.json` | Home "How Calmtree works", `/how-it-works` (`components/home/StepStack.tsx`) | Cards that arrive, stick and pile with their top edges showing; each shrinks as the next covers it | The original moves every card with JS each frame and starts its own Lenis. Here sticking is CSS `position: sticky` and one scrubbed ScrollTrigger per card does the shrink, so it still stacks with no JS or reduced motion and there is one Lenis on the site. Step art (seed, sprout, sapling, tree) and the running count are added |
| Scroll Reveal | React Bits, `ScrollReveal-TS-CSS.json` | Home forest band (`components/home/GrowBand.tsx`) | Words go from dim and blurred to sharp as the page scrolls through | Whole-block rotation dropped (it made the three lines read as a gimmick); words stay real text in an `<h3>`; a stem and leaves grow at the same pace |
| Magnet | React Bits, `Magnet-TS-CSS.json` | Hero primary button (`components/ui/Magnet.tsx`) | Pointer pull inside a padded zone | Rebuilt on `motion` springs; mouse only |
| Focus Cards | Aceternity UI, `ui.aceternity.com/registry/focus-cards.json` | Home and `/for-individuals` free-assessment cards (`components/home/FreeFan.tsx`) | The card under the pointer stays sharp, the others soften | Laid out as a hand of cards turned about their bottom edge; the active card straightens and lifts; cards deal out of one pile on arrival; keyboard focus does the same as hover; phone gets a snap row |
| Timeline (scroll-progress line) | Aceternity UI, `registry/timeline.json` | Home organisations teaser (`components/home/OrgTeaser.tsx`) | A line that fills as the section scrolls | Bent into one year's arc with the four survey rounds on it; a round lights when the line reaches it and can be picked by click, hover or keyboard; phone gets a vertical list |
| Magic Card | Magic UI, `magicui.design/r/magic-card.json` | Ten-area tiles (`components/home/AreaTile.tsx`) | Light that follows the pointer, driven by two motion values so React does not re-render | Paper-coloured light over the area tint; the tile is a link; emblem tilts on hover |
| Marquee | Magic UI, `r/marquee.json` | Home trust line (`components/home/TrustMarquee.tsx`) | Repeated list, each copy slides by its own width plus the gap, pause on hover | Keyframes local to the module; copies after the first hidden from screen readers; still under reduced motion |
| Animated Number | motion-primitives, `c/animated-number.json` | Organisation price calculator | see the pricing entry in section 3 | see the pricing entry in section 3 |

Already in the repo and reused instead of adding a library twin: `Counter` (same job as Magic UI Number Ticker),
`TextEffect` and `Reveal` (same job as Magic UI Blur Fade / Text Animate), `Accordion`, `Button` with `RollText`.

Libraries: `gsap` 3.15.1 with `@gsap/react` 2.1.2 (scroll-linked motion), `lenis` 1.3.30 (smooth scroll, mouse only),
`motion` 15.0.2 (component state). Nothing else was added.

Looked at and left out: React Bits Aurora and Threads (WebGL background where the illustration already does the job),
Magic UI Bento Grid (ships a `button.tsx` that collides with `Button.tsx` on Windows), 21st.dev (API key, two copies a day,
mixed licences), shadcn CLI (needs Tailwind), hover.dev (paid components; its public ones overlap Magnet and Focus Cards),
ScrollTrigger `pin` (replaced by CSS sticky everywhere, so no layout jump when a pin starts).

## 2. Home page, section by section

Checks common to every section below: rendered and looked at with Playwright at 1440 × 900, 1000 × 1100 and 390 × 844
while scrolling (`.reference/steps.mjs`), sideways overflow 0 and no console errors at all three, and once more with
`prefers-reduced-motion: reduce` at 1440.

Scoring: visual design 20, layout 15, typography 10, component quality 10, animation 15, brand 10, responsive 10,
accessibility 5, technical 5.

| Section | References | Motion | Score | What still costs points |
| --- | --- | --- | --- | --- |
| H1 Hero | Supplied landing image; Calmly and Quietude load sequence | Scene opens from a rounded frame, layers rise in order, headline words un-blur, underline draws, buttons spring in; layers move at different depths on scroll and lean with the pointer; tree sways, petals fall, birds flap | 94 | The landscape is four generated layers, so the far hills repeat a little at very wide screens; the three tick pills sit over the hills and can cover a tree at some widths between 1200 and 1300 |
| Trust line | Fernway moving text | Constant drift, pauses on hover | 92 | Sits directly under the hero's meadow, so the first view after scrolling has two strong horizontals close together |
| H2 About | Mindcare About (kept as the directive asks) | Heading un-blurs; arched window opens with a wipe and its sun, hills and tree drift at different speeds; figures count up; the closing three words rise out of their lines | 93 | The picture is the hero's tree again (no second illustration was made); "Our Story" shows the first of its two source sentences |
| H3 Free assessments | Fernway card hover; Aceternity Focus Cards | Cards dealt from one pile; hover or focus straightens and lifts one, softens the others; emblem tilts | 95 | Two of the three cards' real areas share one tint, so the cards use their own three tints here |
| H4 Ten areas | Mindflow illustrated tiles | Tiles rise in a wave; pointer light; emblem shifts and tilts; arrow turns | 94 | Wide tiles keep some empty tint between name and emblem at 1440; phone tiles drop the arrow for room |
| H5 How it works | Calmly "Every Step Mapped Out" | Sticky heading, cards stack with edges showing and shrink as covered; step count follows | 95 | On tablet the heading scrolls away (only desktop keeps it beside the cards) |
| H6 Forest band | Quietude "starting feels lighter here" | Words light up with scroll; stem draws and leaves open; notes slide in | 93 | The stem is a thin line and reads as secondary at 1440; the side notes sit at uneven heights when a phrase wraps |
| H7 Organisations | Aceternity Timeline | Arc draws with scroll; rounds light as reached; pick a round to read it | 93 | Three of the four rounds carry the same source sentence, so picking them changes little text |
| H8 Human Signals | Fernway "Experiences" rows | Row title slides, topic chip fills, article picture follows the pointer on a spring; touch gets the picture in the row | 92 | Only the feed's four featured articles have pictures; if the feed is down the section falls back to five topic rows |
| H10 Questions | Mindcare FAQ | Heading stays put on desktop; accordion springs | 91 | A plain section by design; the "What is free?" answer says 10 free while the hero says 3 (the live site's own contradiction, listed for Chirag) |
| Closing | Supplied landing image | Hills rise into place as the band scrolls in, nearest layer furthest | 94 | Reuses the hero's hills (intended as a bookend) |
| Footer | calmtree.in footer wording | Link underline grows on hover | 90 | Static apart from hovers |

Home as a whole: 93. Not 100. To get closer a second illustration set (an About scene and a result tree) and a designer's
pass on the 1200 to 1300 px range would be the next two things.

Accessibility checks made on the home page: one `<h1>`; headings in order; every control is a link or button with a
visible focus ring; hover-only behaviour has a keyboard or touch path (fan: focus, arc: click and Enter, signals: picture
in the row on touch); decorative art has empty `alt`; moving text is duplicated only in `aria-hidden` copies.
Not yet measured with a contrast tool at the time of writing: see section 4.

## 3. Other pages

Built by three page agents working from PLAN.md, each on its own set of files, then reviewed by me: every page looked at
at 1440 (dev server), 1000 (production build) and 390 px while scrolling, sideways overflow 0 and no console errors in
every capture. What I changed after review is in commits `1c853c8` to `dd54da6`. Same scoring as section 2.

| Page | What it is made of | Motion | Score | What still costs points |
| --- | --- | --- | --- | --- |
| `/assessments` | Split hero with a three-line ledger of counts; a shelf of the ten area emblems; the library (search, area chips, free and paid tabs, hairline rows grouped by area); three bundles on forest | Counts run up; emblems drop onto the shelf; a row fills with its area's tint on hover or focus; filters act in place and the list is brought back into view | 92 | A hundred text rows have no art of their own; the labels "Show all N in …", "Clear filters" and "Related in this area" are mine, the source has none; the bundle wording ("10 Assessments") is one of the open decisions |
| `/assessments/[slug]` (100 pages) | Area-tinted hero with the emblem in an arch; what you get (Notes); the hand-over button; other assessments in the same area | Heading words rise; arch rises on load; button pull on desktop | 90 | The source publishes a name, a line and an area per assessment, so every page is the same shape with different words; the assessment itself runs on calmtree.in (free: straight in, paid: log in first) |
| `/sample-result` | "Sample" notice above the heading; score dial; five dimension bars; contents rail; strengths and growth areas; actions on a time line; questions; "Take this one yourself" | Dial draws to the score while the number counts; bars fill in turn; gold line draws between actions with the scroll; contents rail follows the section | 93 | Direction from Templens Auraness, but the figures are the source's own sample (30 of 50 and its five percentages), nothing invented; "Download Report (PDF)" is left out because there is no file to give |
| `/for-organizations` | Hero with the year drawn as a ring round the tree; benefits; the four rounds on a year line; ten dimensions as an index that opens; price table and calculator; the group-of-7 privacy fact | Ring draws on load; year line advances with the scroll under a held band and lights each round; index rows open on hover, focus or tap | 93 | Three of the four rounds carry the same source sentence; on phones the year line is a plain vertical list |
| `/pricing` | Plain hero; three individual plans (the bundle raised on forest); workplace price table; calculator with a slider and a number box | The rupee figure springs to each new value (motion-primitives Animated Number, rebuilt on `useSpring`, Indian grouping, instant under reduced motion) | 92 | The published tiers make 15 people (₹12,000) dearer than 16 (₹11,520); shown as published and listed for Chirag; calculator stops at 500 |
| `/partners` | Centred hero over a wide meadow; who can partner; why partner; partnership options; a way to the contact form with "Partnerships" chosen | Layers rise in turn; hills drift and the tree grows with the scroll | 91 | Short page: the source has little to say here and nothing was added to pad it |
| `/about` | Hero with the tree scene; a large statement; what we do; foundations; team; commitment | Statement words come up to strength with the scroll | 91 | Team shown as initials, there are no photographs; the scene is the hero's tree again |
| `/approach` | Centred hero over a panorama; four principles; the Understand, Reflect, Grow ring; the Calmtree difference; commitment | Ring draws clockwise with the scroll, lighting each stop while the tree in the middle grows | 93 | The four principles are a text grid |
| `/how-it-works` | Hero; the four steps for individuals and the four for organisations as stacking cards; closing band | Same Scroll Stack as the home page | 92 | Two stacks in a row is a lot of the same movement |
| `/for-individuals` | Hero with an arched scene and four benefit pills; the three free cards; what every assessment gives (forest); the ten areas; a tilted preview of the sample result | Pills drop in; cards deal; preview sheet straightens on hover | 93 | The benefit pills still wait for script (a second or so on a slow phone); the hero says "3 free" where the FAQ and pricing say 10 (open decision) |
| `/humansignals` | Hero; topic chips and search; four featured reads with pictures; the full index | Featured pictures wipe open; in the index the picture follows the pointer; touch gets the picture in the row | 91 | 46 of the feed's 50 articles have no picture; every article opens on humansignals.in |
| `/faq` | Plain hero; questions in groups | Accordion springs | 90 | A plain page by design |
| `/contact` | Hero with the tree scene; form (name, email, mobile, reason for reaching out, message, consent) | Fields mark errors in place; the send state replaces the form | 90 | There is no backend: Send opens the visitor's own email app with a draft to the published address, and the page says so ("Nothing has been sent yet") |
| 404 | Large figure, one line, a way home | Figure and words rise | 90 | — |

Inner pages as a whole: 92. Not 100. The two things that would move it most are a second illustration set (every scene
is the one tree and its hills) and real photographs for the team.

Known duplication left in the code, named so it is not mistaken for intent: three components compose the hill layers
(`home/About` window, `ui/Scene`, `partners/GrowScene`) and two do the pointer-following picture (`home/SignalRows`,
`signals/SignalsBrowser`).

## 4. Whole-site checks

Run on 2026-12-16 against the production build (`npm run build`, then `next start` on 127.0.0.1:3210).

| Check | Command | Result |
| --- | --- | --- |
| Types | `npx tsc --noEmit` | clean |
| Lint | `npx eslint .` | clean |
| Build | `npm run build` | passes; 117 pages (100 assessment pages prerendered, `/contact` and `/humansignals` on request, `/` refreshed hourly) |
| Behaviour and accessibility | `npx playwright test` | 128 passed in 2.4 min |

What the 128 tests cover: every route answers 200 with one `h1`, no console error and no request to another host; no
sideways scroll at 390 and 320 px; every link and every `#section` target; the two old pricing addresses; 404s; menu by
mouse, keyboard and on a phone; the calculator's published figures and clumsy input; the contact form (empty, bad
input, double send, `?kind=`); library filters and Back; hand-over links; the sample result; reduced motion; axe WCAG
2.2 A and AA on 15 routes at 1440 and 390 (no violations); the main heading readable with scripts off; the page rise
only between pages.

### Speed on a slow phone

Profile: 390 × 844 at 2x, CPU four times slower, 1.6 Mbps down with 150 ms latency, cold cache
(`.reference/vitals.mjs`). Local `next start` speaks HTTP/1.1; a host with HTTP/2 should do no worse. Pass marks are the
Core Web Vitals ones: largest paint 2.5 s, layout shift 0.1.

| Page | Largest paint before | after | Layout shift before | after |
| --- | --- | --- | --- | --- |
| `/` | 7436 ms | 2368 ms | 0.000 | 0.000 |
| `/assessments` | 2492 | 1156 | 0.197 | 0.000 |
| `/assessments/leadership-dna` | 1920 | 1092 | 0.000 | 0.000 |
| `/sample-result` | 2352 | 1208 | 0.018 | 0.000 |
| `/pricing` | 1952 | 1064 | 0.000 | 0.000 |
| `/for-organizations` | 2468 | 1088 | 0.001 | 0.001 |
| `/for-individuals` | 4212 | 1460 | 0.073 | 0.001 |
| `/partners` | 1128 | 996 | 0.000 | 0.000 |
| `/humansignals` | not comparable (probe fault) | 1284 | — | 0.001 |
| `/how-it-works` | 1284 | 1112 | 0.037 | 0.001 |
| `/approach` | 4208 | 1548 | 0.054 | 0.000 |
| `/about` | 3620 | 984 | 0.119 | 0.001 |
| `/faq` | 1436 | 1152 | 0.000 | 0.000 |
| `/contact` | 3620 | 1084 | 0.001 | 0.001 |

"Before" figures were taken at different points of the same day as each cause was found, so a few rows mix states; the
"after" column is one run on commit `36b6797`. Four causes, all fixed there: the home hero's opening and every inner
heading waited for script; the page body was painted at opacity 0 on a first load (the page-to-page rise); a first-view
scene sent a phone 498 kB of pictures; the italic words of a heading re-wrapped it when the font arrived. JavaScript per
page is 274 to 340 kB transferred.

### What is still open

- **Font swap at other widths.** The two Fraunces files are 118 and 146 kB, so on mobile data the real faces arrive
  after the first paint. The stand-in faces are within about 3% of the real widths (measured: upright 1.143 against the
  generated 1.1545; italic 1.092 against my 1.08; body 1.059 against 1.0498), which is as close as one number per face
  gets. A text block that sits within that 3% of its wrapping edge still gains or loses a line when the font lands.
  `.reference/mixed.mjs` compares the first view in every combination of loaded and missing faces at 360, 375, 390, 393,
  412 and 430 px: 20 of 90 route-and-width pairs disagree somewhere: 14 by one or two lines of lead text (23 to 64 px, most of them
  27 px) and 6 by one heading line (40 to 44 px). The cure is lighter fonts, not more tuning: a
  Fraunces instance pinned to weight 400 and SOFT 60 (the only values the site uses) would be a fraction of the size.
  That needs a font tool and a decision on how fonts are sourced, so it is proposed, not done.
- **Entrances that still wait for script:** the benefit pills on `/for-individuals`, the emblem shelf on `/assessments`,
  the arch on an assessment page, the 404 figure. All decorative or secondary; the headings and leads do not wait.
- **Human Signals with the feed down** was rendered once with the feed switched off (`.reference/nofeed.cjs`): the page
  shows a notice and the five topics as links. On the home page the same state was read in code only.
- **Not measured:** interaction delay (INP) as a field number; a real phone; Firefox and Safari (every check here is
  Chromium); a screen reader pass by a person (axe finds rule breaks, not confusion).
- **Android** has no Times New Roman or Arial, so the stand-in faces do not apply there and the fallback is the
  system serif and sans. Not measured.
