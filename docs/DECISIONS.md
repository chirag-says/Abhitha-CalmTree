# Decisions

## D1 · Framework: Next.js App Router + TypeScript (2026-12-15)
Chosen by Chirag in the rebuild brief. Next 16.5.1, React 19.3.1.
TypeScript is pinned to 6.0.3, not 7.x: eslint-config-next 16.5.1 declares `typescript >=4.8.4 <6.1.0`.
ESLint is pinned to 9.39.5: eslint-plugin-react 7.37.5 (pulled in by eslint-config-next) supports eslint up to `^9.7`.

## D2 · Styling: CSS Modules + CSS custom properties
The original is all exact pixel values per breakpoint. A module per section keeps those values next to the markup
that uses them, and the colour/type tokens live once in `app/globals.css`. No Tailwind: utility classes would
re-encode the same numbers with a build dependency and no gain.

## D3 · Animation: `motion` 15.0.2
The original animates with Motion (Framer's runtime bundles it). Its springs are defined by stiffness/damping/mass,
and only the same solver reproduces the same curve, so CSS transitions are used only where the original uses CSS.

## D4 · Fonts: `next/font/local` with the template's woff2 files
Self-hosted from the build, so no request leaves the site at runtime.

## D5 · Routes keep the original paths
`/`, `/contact`, `/bookappointment`, and the in-page anchors `#about`, `#service`, `#pricing`, so existing links and
bookmarks keep working.

## D6 · Forms are UI only: nothing is sent
Chirag, 2026-12-15: "dont do email just do ui part". This replaces the earlier route-handler plan.
The three forms keep the original's behaviour (native validation, one submit at a time, Loading → Success/Error on
the Form Button). `deliver()` in `lib/forms.ts` waits 800 ms and resolves, so a visitor sees "Form Submitted!"
although no message goes anywhere. Before launch, replace `deliver()` with a real request; the Error state is
already wired to a rejected promise. The published template sends nothing either (no form action is set).

## D7 · Not rebuilt: the Framer badge and editor iframe
Framer hosting injects both. They are not part of the template.

## D8 · Dropped: the "Use for free" floating link
Chirag, 2026-12-15: drop the template seller's remix button; keep the footer's "Crafted By Anayatul Islam" credit
and the tagline.

## D9 · Template defects fixed on purpose
Chirag, 2026-12-15, "Fix them". Each is listed as an intentional difference in the final report:
annual price `$149` everywhere (desktop showed `$1,49`); "Year (Save 25%)" on phone too; the duplicate
"Divorce/Separation support" item removed; the double space in "for a  partnership." removed; "four easy, guided
steps" → "three"; the Monthly toggle works (it targeted a missing variant). "Core hashtag research" stays.
Also normalised: `tel:`/`mailto:` hrefs without the source's embedded spaces.

## D10 · Assets
Every image, icon and font is a local file under `assets/`, `public/` or `app/fonts/`. Eight images the export had
not saved (logo SVG, spinner mask and six photos) were downloaded once from the template's own CDN with Chirag's OK
(2026-12-15); nothing is fetched at runtime.
