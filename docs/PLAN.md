# MindCare rebuild: phase plan

Source of truth for what is being built and in what order. Reference: the Framer export at
`D:\exporter\exports\mindcare.framer.media` (captured 2026-12-15), used for reading only. The app never imports,
links or loads anything from it. Template licence: purchased by Chirag; a 1:1 rebuild is covered (confirmed 2026-12-15).

## Scope

| Route | Original | Sections |
| --- | --- | --- |
| `/` | `index.html` | nav, hero (auto-cycling card + 4 thumbs), about + stats, services (6 tabs), why choose us, process (3 steps), testimonials (6), FAQ (6), pricing (monthly/annual), comparison table, team (6), contact form, footer |
| `/contact` | `contact/index.html` | nav, heading, form + illustration, contact information + socials, footer |
| `/bookappointment` | `bookappointment/index.html` | nav, heading, booking form (name, email, service select, message), footer |

Breakpoints copied from the original CSS: desktop ≥1200px, tablet 810–1199px, phone ≤809px.
Reference widths for validation: 1440, 1000, 390.

Out of scope, on purpose: the Framer badge ("Use for free" / "Made in Framer") and the Framer editor iframe. Both are
injected by Framer's hosting, not part of the template.

## Phases

Each phase ends with its gate run and a report before the next one starts.

| # | Phase | Gate |
| --- | --- | --- |
| 1 | Discovery: reference captures (`.reference/`), audit files (`docs/audit/`) | all three audit files present; NOT FOUND items listed |
| 2 | Checklist: `docs/CHECKLIST.md`, one row per element group, interaction and animation | every section of every page has rows |
| 3 | Foundation: tokens, fonts, assets, layout, nav, footer, shared primitives | `typecheck`, `build` green; nav + footer diff at 3 widths |
| 4 | Home, section by section | per-section visual diff at 3 widths; interactions e2e |
| 5 | `/contact`, `/bookappointment` | same |
| 6 | Forms, UI only (D6): validation, states, nothing sent | e2e tests incl. the L12 rows below |
| 7 | Independence: export server stopped, build, run, grep source and `.next` for leaks | zero references to the export, framer domains or the editor |
| 8 | Final: build, lint, typecheck, all tests, full-page diffs, discrepancy list | REPORT |

## L12 rows for the two forms

The forms send nothing (D6), so the rows are about what the person sees.
T1 double click shows one pending state and one "Form Submitted!" (`tests/e2e/forms.spec.ts`) ·
T5 a required field of only spaces counts as empty; a missing email keeps the form and shows nothing sent (same file).
T2, T6 wait for a real send: today `lib/forms.ts` `deliver()` resolves after 800 ms locally and cannot fail or stall.
T3, T4, T7, T8, T10 do not apply (no accounts, no stored records, no money). T9: phone browser only, nothing in flight
to lose.

## Validation method

`tests/visual/` captures the reference (served locally from the export) and the rebuild at identical viewport
sizes after fonts load and after scrolling through the page, so in-view animations have finished. pixelmatch
writes the diff images. The Framer badge region is masked. Both sites run on Playwright's virtual clock, but the
original starts its timers after hydration, on real time, so the hero carousel and the Why Choose Us cycle can land
on different slides in a capture. Those two were checked separately in real time, slide by slide
(`.reference/cycle.mjs`). Run: `REFERENCE_URL=http://127.0.0.1:4810/ npm run visual` with the export served on 4810.
