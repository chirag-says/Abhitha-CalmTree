# CalmTree build plan

Written 2026-12-16. Inputs: Chirag's 16-part directive, the supplied landing mock, `CONTENT.md` (calmtree.in
inventory), `REFERENCES.md` (reference-site observations), `COMPONENTS-RESEARCH.md` (library research).
Content rule for every section below: words, numbers and prices come from calmtree.in as recorded in `CONTENT.md`.
Nothing is invented. Where the live site has no content, the section is left out.

## 1. Assumptions made so the build can start (each is one constant or one file to change)

| # | Assumption | Why | Where to change |
| --- | --- | --- | --- |
| A1 | This site is the public front of CalmTree. Anything that needs the product (take an assessment, log in, sign up, cart, checkout, dashboard, legal pages, blog, resources) links to the live app at `https://www.calmtree.in`. | The assessment engine, accounts and Razorpay live in the CalmTree app, not in this repo. Rebuilding them here would be a mock-up of real functionality, which the directive forbids. | `APP_ORIGIN` in `lib/site.ts` |
| A2 | Nav labels follow the live site: Assessments, Individuals, Organisations, Partners, Human Signals, Pricing, then "Log In" and "Get Started". The mock's "Humans" and "Get Support" are not used. | Directive Part 6: "CalmTree's actual navigation items and naming". "Get Support" would promise something the product says it does not give (`/disclaimer`). | `NAV` in `lib/site.ts` |
| A3 | Hero headline is the live H1: "Understand yourself better. Grow into your best self." The mock's "A quieter mind for a fuller you." is the Quietude template's line. | Directive Part 3: calmtree.in is the content source. | `components/home/Hero.tsx` |
| A4 | Each page keeps the live site's own wording on free assessments: home and Individuals say "3 Free Assessments" and show the same three; Pricing, the library and the FAQ say 10. | Both are on the live site today. Picking one is a business call (listed in section 9). | page copy |
| A5 | The hero illustration is new art in the style of the mock (grainy layered meadow, pink tree, green conical trees), made as separate layers so it can move. The mock itself cannot be used: it has the headline baked in and is one flat picture. | Layers are needed for the animation the directive asks for. | `public/art/hero/*` |
| A6 | The results page is the live `/sample-result` content, labelled as a sample, in the Auraness palette (cream, forest green, gold). Auraness has no results page of its own to follow. | Directive Part 6: no fake results, nothing that implies a completed assessment. | `app/sample-result` |
| A7 | The contact form opens the visitor's email app with the message filled in, addressed to `alok@calmtree.in` (the help address printed on the live legal pages). | This repo has no backend, and a form that pretends to send would be a dead control. | `components/forms/ContactForm.tsx` |
| A8 | Team photos are not copied from calmtree.in; the About page uses initials, as the live site already does for one person. | Copying files needs Chirag's OK. | `app/about` |

## 2. Design direction

Three candidates, one line each:

1. Safe: the live site's look. White and cream, green `#026619`, Plus Jakarta Sans 800 headings, 12px corners, photo heroes, card grids.
2. Meadow print (chosen): cream paper, deep forest ink, lime and blossom-pink accents, Fraunces serif display with italic emphasis, pill controls and large soft corners, grainy layered landscape illustration, scroll storytelling.
3. Editorial photo: cream, forest green, Fraunces, CalmTree's nature photographs in arched frames, quiet motion.

Chosen: 2. It is the direction of the mock Chirag supplied, it uses fonts CalmTree already loads (Fraunces is declared as the live site's display font, Plus Jakarta Sans is its heading font), and the tree-in-a-meadow picture is the brand's own name. It would not fit another product.

### Tokens

| Token | Value | Use |
| --- | --- | --- |
| `--paper` | `#fbf8f1` | page background (live site's cream `#fcf9f3`) |
| `--paper-deep` | `#f2ecdf` | quiet bands, inputs |
| `--forest` | `#14301f` | dark surfaces, nav, footer, primary button, headings (from live footer `#024819`, pulled toward the mock's olive) |
| `--forest-soft` | `#1f4a30` | hover on dark, borders on dark |
| `--leaf` | `#0b6a22` | links, small green text (live primary `#026619`) |
| `--lime` | `#cdea68` | accent fill only, always with forest text |
| `--blossom` | `#f3b3c8` | second accent, illustration pink |
| `--gold` | `#c9a24b` | results page accent only |
| `--ink` / `--ink-soft` | `#14201a` / 72% | body text |
| Area tints | sage `#dcebd0`, blush `#f8dce5`, butter `#f5e8b5`, mist `#dbe8ee`, lilac `#e6dff3`, peach `#f8dfc8` | assessment areas and tiles |

Type: Fraunces (display, 400 to 600, italic for the emphasised word) and Plus Jakarta Sans (body and UI, 400 to 700), both self-hosted through `next/font` so the CSP `font-src 'self'` stands.
Scale: display 88/64/44 (desktop/tablet/phone), h2 56/44/34, h3 32/28/24, lead 22/20/18, body 17, small 14. Tight tracking on display, 1.05 line height.
Radius: pill for controls, 32px panels, 20px tiles, arch (`999px 999px 28px 28px`) for portrait art.
Spacing: 4px base scale; section gap 160/120/88.
Breakpoints: unchanged, desktop >= 1200, tablet 810 to 1199, phone <= 809.

### Motion system

| Layer | Tool | Used for |
| --- | --- | --- |
| Smooth scroll | Lenis 1.3 (new) | whole site on pointer devices; off under reduced motion |
| Scroll-linked and pinned | GSAP 3.15 + ScrollTrigger + `@gsap/react` (new) | hero landscape, stacking steps, word-by-word statement, programme year line |
| Component state | motion 15 (already installed) | hovers, menus, accordion, tabs, counters, page-enter |

One tool per job, so there are not two ways to do one thing. Eases: `expo.out` for entrances, `power2.inOut` for scrubbed moves, springs for hover. Every scroll effect has a still fallback under `prefers-reduced-motion`.

## 3. Routes

| Route | Source page | Status in this build |
| --- | --- | --- |
| `/` | `/` | full |
| `/assessments` | `/assessments` | full: 100 assessments, search, area filter, free/paid tabs, `?free=true`, `?paid=true`, `?category=` honoured |
| `/assessments/[slug]` | 100 detail pages | full, statically generated; "Start Assessment" goes to the app |
| `/sample-result` | `/sample-result` | full (results experience) |
| `/for-individuals` | same | full |
| `/for-organizations` | same | full |
| `/partners` | same | full |
| `/humansignals` | same | full; reads `GET https://www.calmtree.in/api/humansignals` on the server, hourly |
| `/pricing` | `/pricing`, `/pricing/individuals`, `/pricing/organizations` | full; the two sub-URLs redirect to `/pricing#individuals` and `/pricing#organisations` |
| `/how-it-works` | same | full |
| `/approach` | same | full |
| `/about` | same | full |
| `/faq` | same | full (all 14 answers) |
| `/contact` | same | full (`?kind=partner`, `?kind=demo` pre-select the reason) |
| not-found | 404 | full |
| login, signup, cart, legal x8, blog, resources, ebooks | | links to the app (A1) |
| `/bookappointment` | Mindcare only | removed |

## 4. Shared frame

**Nav** (extends `components/layout/Nav.tsx`). Floating forest pill, shrinks on scroll as it does today. Logo (leaf mark + "Calmtree"), the six items, "Log In" as text, "Get Started" as a lime pill. "Assessments" opens a panel: three links with their live sub-lines, then the 10 areas with their emblems. Phone (Quietude): a paper bar with logo left and "Menu" right, opening a full-height sheet with the same groups, items rising in sequence. Current page is underlined with the hand-drawn lime stroke from the mock. Keyboard: Escape closes, focus is trapped in the sheet.

**Footer** (extends `components/layout/Footer.tsx`). Forest band: brand block with "Understand · Reflect · Grow", the four live columns (Explore, Resources, Company, Legal), the live disclaimer line, the bottom bar, and the wordmark "Calmtree" set very large and cropped by the bottom edge (Fernway), rising into view as the footer is reached. The landscape's foreground hill sits on the footer's top edge.

**Page enter**: `app/template.tsx` plays a short rise-and-unblur on each route change (motion).

## 5. Home, section by section

| # | Section | Content (live source) | Layout | Component and source | Motion | Phone |
| --- | --- | --- | --- | --- | --- | --- |
| H1 | Hero | Eyebrow "Self-awareness for everyday life"; H1; body; CTAs "Start 3 Free Assessments" and "See How It Works"; the three ticks | Centred headline over a full-width layered landscape (sky, far hills, mid hills with green trees, pink tree, front meadow with flowers, birds). The three ticks are small pills floating over the hills | Hand-built layer stack on GSAP ScrollTrigger (no library has a landscape parallax; checked Aceternity Parallax Scroll, it is an image grid). Headline uses the repo's `TextEffect`. CTA uses React Bits Magnet, ported | Load (Quietude/Calmly): landscape starts inset in a rounded frame, layers rise in order, frame opens to full width, headline words un-blur one by one, pills drift in, CTA grows from a small pill. Scroll: layers move at different speeds, the tree rises, birds cross, headline lifts away | Same sequence, shorter; landscape cropped to the tree; pills in a row under the buttons |
| H2 | About | From `/about`: "Our Story", "Our Mission", "Our Vision"; figures 100 assessments, 10 life areas, 3 to 5 minutes; closing line "Understand · Reflect · Grow" | Mindcare's About kept as the directive asks: section pill, heading and lead, picture left with three pillars right, counter row, closing line | Existing `About` + `Counter` (same job as Magic UI Number Ticker, so not added twice) | Heading words un-blur; picture arch reveals with a mask wipe; counters spring up | stacked |
| H3 | Free assessments | "Start with 3 Free Assessments"; the three live cards with their questions | Three tall illustrated cards, fanned and overlapping like a hand of cards (Fernway), each in its area tint | Aceternity Focus Cards, ported: the hovered card stays sharp, the others soften | Cards fan out from a stack as the section arrives; hover lifts and straightens a card | swipe row with snap, no hover needed |
| H4 | Ten areas | "Explore More on Calmtree"; the 10 areas; "Browse All Assessments (100)" | Uneven mosaic of illustrated tiles, two sizes, each area with its own emblem and tint (Mindflow) | Magic UI Magic Card, ported, for the cursor-following glow | Tiles rise in a wave; emblem shifts and tilts on hover (Fernway image movement) | two columns |
| H5 | How it works | Four individual steps from `/how-it-works` | Heading pinned at the left, four full-width step cards that pin and stack with their top edges showing (Calmly "Every Step Mapped Out") | React Bits Scroll Stack, ported to GSAP ScrollTrigger (its own Lenis instance is dropped; the site has one) | Each card scales down slightly as the next covers it | same stack, smaller offset |
| H6 | What changes | "Know Yourself Better", "Make Meaningful Choices", "Keep Growing" with their lines | Forest band. One long statement in display type, with a seed, a sapling and a tree drawn beside the three lines | React Bits Scroll Reveal, ported | Words light up as the page scrolls through; the tree drawing grows with it | same, shorter pin |
| H7 | Organisations | H1 and body from `/for-organizations`; the four rounds; CTA "Explore Workplace Programme" | Split 5/7: copy left, a year drawn as a curved line with four stops right | Aceternity Timeline's scroll-progress line, ported and bent into an arc | The line draws with scroll; each stop pops as the line reaches it | vertical line |
| H8 | Human Signals | Three featured reads from the feed; "View All Articles" | Editorial index: big numbered rows, title and dek, topic chip | Hand-built row list (Fernway Experiences rows) | Row hover slides the title and reveals the article image beside the cursor | image inline above each title |
| H9 | Trust strip | "Secure & Private", "Non-Clinical", "Evidence-Informed", "Practical & Actionable" | One moving line of words between two sections | Magic UI Marquee, ported (pure CSS) | Constant drift, pauses on hover | same |
| H10 | Questions and close | Five individual FAQs; "Ready to begin?" with "Explore Assessments" and "Register Your Organisation" | FAQ left-aligned in a narrow column; closing call over the meadow that runs into the footer | Existing `Accordion` | Existing accordion motion; closing headline un-blurs | same |

## 6. Other pages

Each page opens with a different hero composition so the site is not one template repeated.

**Individuals** `/for-individuals`. (1) Hero: "For Individuals" beside an arched illustration, the four benefit chips floating around the arch. (2) Free band, reusing the H3 cards. (3) "What You Get with Every Assessment": four items beside a tilted preview of the sample result, labelled "Sample". (4) The ten areas (H4 component). (5) Closing band "Complete each assessment in 3–5 minutes".

**Organisations** `/for-organizations`. (1) Hero: headline left, forest panel right holding the four-round year. (2) Three benefits as an offset list. (3) "How the Programme Works": horizontal year that scrubs with scroll, Foundation Scan then three Pulses. (4) "10 Workplace Dimensions": a numbered index, two columns, each row expanding on hover or tap. (5) Pricing table plus a headcount calculator that applies the published formula "price × 4 rounds × employees" (motion-primitives Animated Number, ported). (6) CTA "Get Started for Your Organisation".

**Partners** `/partners`. Hero, "Who can partner?" as four floating pills, "Why partner" as an offset list, the three partnership options as stepped panels, closing CTA to `/contact?kind=partner`.

**Human Signals** `/humansignals`. Hero, topic chips that filter in place (and honour `?category=`), three featured reads with images, the full list grouped by topic, links out to humansignals.in, closing CTA to assessments. Falls back to the titles in `CONTENT.md` if the feed is down.

**Pricing** `/pricing`. Hero, "For Individuals" three plans (existing `Plans` structure restyled, the bundle raised), "For Organisations" table and the same calculator, trust strip. Prices exactly as published, with "GST extra".

**Assessments** `/assessments`. Header with the three live figures, search, area chips, free/paid tabs, illustrated cards coloured by area, "Category Bundles". Filters work in place and are shareable through the URL.

**Assessment detail** `/assessments/[slug]`. Area emblem and tint, name, question line, description, the three benefits, "About This Assessment", start button (free) or the unlock block (paid) linking to the app, the five reassurance notes, "See a Sample Result".

**Sample result** `/sample-result`. Auraness direction. Sample banner first. Profile name in display type, a drawn score dial for "30 out of 50", nine dimension bars that fill on arrival, the two focus questions as large quotes, three growth actions on a today / this week / this month line, "How this was measured" accordion, the support note and the educational-use line.

**How it works**, **Approach**, **About**, **FAQ**, **Contact**: built from the shared sections above (step stack, statement band, pillars, accordion, form), each with its own hero.

## 7. Artwork

Made with ChatGPT image generation in the browser tab Chirag opened, then cut and compressed locally. All in one style: flat shapes, risograph grain, the token palette.

| Asset | Use |
| --- | --- |
| Hero layers: sky and far hills, mid hills with green trees, pink tree, front meadow with flowers | H1, footer meadow |
| Ten area emblems (one sheet, cut into ten) | H4, library, detail pages, nav panel |
| Three free-assessment card scenes | H3 |
| About picture (people under a tree) | H2 |
| Result tree | sample result |

Birds, the hand-drawn underline, the seed-to-tree drawing and the logo mark are SVG drawn in code.

## 8. Component log (planned; actuals are recorded in `LOG.md` as each lands)

| Component | Source | Where | Adapted how |
| --- | --- | --- | --- |
| Scroll Stack | React Bits, `reactbits.dev/r/ScrollStack-TS-CSS.json` | H5, how-it-works | rewritten on GSAP ScrollTrigger, CSS Module, reduced-motion fallback |
| Scroll Reveal | React Bits, `ScrollReveal-TS-CSS.json` | H6, approach | CSS Module, token colours, word spans kept readable for screen readers |
| Magnet | React Bits, `Magnet-TS-CSS.json` | primary CTAs | pointer-only, off under reduced motion |
| Focus Cards | Aceternity, `registry/focus-cards.json` | H3 | Tailwind classes rewritten as CSS Module, fanned layout added |
| Timeline | Aceternity, `registry/timeline.json` | H7, organisations | progress line kept, layout redrawn as an arc |
| Magic Card | Magic UI, `r/magic-card.json` | H4, library cards | CSS Module, glow in area tint |
| Marquee | Magic UI, `r/marquee.json` | H9 | CSS Module, keyframes local |
| Animated Number | motion-primitives, `c/animated-number.json` | price calculator | CSS Module |
| Number Ticker | already in repo as `Counter` | H2 | reused |
| Text Effect / Blur Fade | already in repo as `TextEffect`, `Reveal` | headings | reused |
| Accordion, Button, RollText | Mindcare rebuild | FAQ, all CTAs | restyled to tokens |

Looked at and left out: React Bits Aurora and Threads (need a WebGL library for a background the illustration already provides), Magic UI Bento Grid (its `button.tsx` collides with `Button.tsx` on Windows), 21st.dev (API key, two copies a day, mixed licences), shadcn CLI (needs Tailwind, which this repo does not use).

## 9. Decisions that are Chirag's (the build does not wait on them)

1. Where the product lives (A1): keep linking to the app, or mount this design inside the CalmTree app codebase.
2. Free count wording: "3 free" (home, Individuals) or "10 free" (pricing, library, FAQ).
3. Bundle size wording: "9–11", "10" or "9" assessments.
4. Is there a Calmtree Pass? `/pricing/individuals` says no, `/refunds` says yes.
5. Programme round names: "Pulse 1/2/3" or "Progress Pulse / Focused Deep Dive / Annual Review Pulse".
6. Contact form destination (A7) and whether a phone number or address should appear.
7. OK to copy the team photos and brand photos from calmtree.in into this repo (A8).

## 10. Order of work

1. Foundation: tokens, fonts, GSAP + Lenis, nav, footer, page-enter, data files (`lib/content/*`), every route present with its real copy in plain sections. Gate: typecheck, lint, build, every link resolves.
2. Artwork.
3. Home H1 to H10, one section at a time: build, look at it in the browser at 1440, 1000 and 390, critique, score, fix, record in `LOG.md`.
4. Other pages in the order of section 6, same loop.
5. Whole-site pass: links, console, reduced motion, overflow, contrast, keyboard, production build. Delivery report.
