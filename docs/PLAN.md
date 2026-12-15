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
| 6 | Forms: route handlers, validation, email | unit + e2e tests incl. L12 rows below |
| 7 | Independence: export folder renamed, clean install, build, run, grep for leaks | zero references to the export, framer domains or the editor |
| 8 | Final: build, lint, typecheck, all tests, full-page diffs, discrepancy list | REPORT |

## L12 rows for the two forms

T1 double submit sends one email (server dedupe on an idempotency key, button disabled as UI only) ·
T2 abort mid-request leaves the form filled and retryable · T5 clumsy input (spaces, pasted newlines, emoji,
max length+1, malformed email) trimmed/rejected with the field named · T6 slow network shows the loading state and
surfaces a timeout · abuse: honeypot field + per-IP rate limit on the route handler.
T3, T4, T7, T8, T10 do not apply (no accounts, no stored records, no money). T9: phone browser only, covered by
the T2 behaviour.

## Validation method

`tests/visual/` captures the reference (served locally from the export) and the rebuild at identical viewport
sizes after fonts load and after scrolling through the page, so in-view animations have finished. pixelmatch
writes the diff images. The Framer badge region is masked. Animated regions (the hero carousel) are compared with
the timer paused on a fixed slide.
