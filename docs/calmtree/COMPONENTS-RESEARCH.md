# CalmTree: UI component research log

Date: 2026-12-16. Scope: installable UI component libraries that a CalmTree redesign of this Next.js site could use, with what each one actually requires. Research only: nothing was installed into `D:\sites\mindcare`, no `npm install` ran in the project, nothing was committed.

## How this was gathered

- Component facts (dependencies, imports, props, class names) come from each library's own registry JSON, which is the exact file the shadcn CLI would write into the project. Each was downloaded with `curl` to `%TEMP%\ctres` and inspected with a read-only Node script. Registry URL patterns:
  - Magic UI: `https://magicui.design/r/<name>.json`
  - Aceternity UI: `https://ui.aceternity.com/registry/<name>.json`
  - React Bits: `https://reactbits.dev/r/<Name>-TS-CSS.json` (the TypeScript + plain CSS variant)
  - motion-primitives: `https://motion-primitives.com/c/<name>.json`
- Install requirements, licences and pricing come from each site's docs pages, cited inline.
- npm package names and versions come from `npm view <name> version`, run on 2026-12-16 (table in section 9).
- Next.js facts come from the docs that ship inside the installed package: `node_modules/next/dist/docs/` (Next 16.5.1).
- A dependency is marked "(not in registry deps)" when the source imports a package that the registry's `dependencies` field leaves out. The shadcn CLI would not install that package for you.

## 1. Project baseline (what the libraries must fit)

Read from `D:\sites\mindcare\package.json` and project files on 2026-12-16:

| Item | Value | Source |
|---|---|---|
| next | 16.5.1 (App Router, Turbopack) | package.json:19 |
| react / react-dom | 19.3.1 | package.json:20-21 |
| motion | 15.0.2, imported as `motion/react` (14 imports in app/ and components/) | package.json:18, grep |
| typescript | 6.0.3 | package.json:33 |
| Tailwind | not installed; no `postcss.config.*`; no `components.json` | package.json, `ls` |
| Styling | 21 `*.module.css` files + `app/globals.css` tokens (`--green`, `--cream`, `--olive`...) | `find`, app/globals.css:5-38 |
| Path alias | `"@/*": ["./*"]` | tsconfig.json:18 |
| Existing motion helpers | `components/ui/Reveal.tsx` (entrance on view/load), `components/ui/TextEffect.tsx` (word blur-fade presets), `lib/motion.ts` (spring helpers) | files read |
| Existing `components/ui/Button.tsx` | yes | `ls components/ui` |
| CSP | `img-src 'self' blob: data:`, `font-src 'self'`, `connect-src 'self'` | next.config.ts:7-20 |

Three of these change how third-party components behave here:

1. **CSP.** Remote demo images (Unsplash etc.) and Google Fonts are blocked. React Bits CircularGallery loads `https://fonts.googleapis.com/css2?family=Figtree...` by default (`DEFAULT_FONT_URL` in https://reactbits.dev/r/CircularGallery-TS-CSS.json); it would be blocked and, on a mental-health site, it would also leak visitor IPs to Google. Use local images and local fonts only.
2. **Windows file casing.** `components/ui/Button.tsx` exists. Magic UI Bento Grid declares `registryDependencies: ["button"]` (https://magicui.design/r/bento-grid.json), so `shadcn add` would write `components/ui/button.tsx`. On NTFS, which is case-insensitive, that path is the same file as `Button.tsx`. If any registry item pulls in shadcn `button`, set `aliases.ui` to a separate folder or use `--dry-run` first.
3. **Motion version.** The project runs motion 15. React Bits registry items pin `motion@^12.23.12` (e.g. https://reactbits.dev/r/BlurText-TS-CSS.json). Running `shadcn add` for those would make npm install `motion@^12.23.12`, which downgrades the project from 15 to 12. Copy React Bits files by hand, or remove the version from the dependency before installing. The motion changelog shows no public-API break between 12 and 15 for the hooks these components use: 13.0.0 removed the optional `@emotion/is-prop-valid` dependency, 14.0.0 removed internal APIs, and 15.0.0 writes SVG attributes such as `strokeWidth` as styles (https://raw.githubusercontent.com/motiondivision/motion/main/CHANGELOG.md, sections 13.0.0 / 14.0.0 / 15.0.0). Not tested in this project.

---

## 2. Magic UI

Docs: https://magicui.design/docs/installation

| Topic | Finding | Source |
|---|---|---|
| Install | `pnpm dlx shadcn@latest init`, then `pnpm dlx shadcn@latest add @magicui/<name>` (npm/yarn/bun tabs exist) | https://magicui.design/docs/installation |
| Hard requirements | shadcn setup (so `components.json` + Tailwind, see section 7), `cn` from `@/lib/utils`. Current sources use Tailwind v4 syntax, e.g. `gap-(--gap)` in Marquee | https://magicui.design/r/marquee.json |
| Tailwind v3 | Legacy v3 components live at https://v3.magicui.design | https://magicui.design/docs/legacy |
| Motion package | Every animated component imports `motion/react` and lists `motion` as a dependency, which matches this project | registry JSONs below |
| Custom CSS | Marquee, Orbiting Circles and Animated Gradient Text ship `@keyframes` + `--animate-*` theme vars that the CLI writes into the Tailwind CSS file | `css` / `cssVars` fields in the registry JSONs |
| Licence | MIT | https://github.com/magicuidesign/magicui (README "License" + LICENSE.md) |
| Paid tier | Magic UI Pro (templates) at https://pro.magicui.design; not priced here | site responded 200 |
| React 19 / Next 16 notes | None in the docs | https://magicui.design/docs/installation |

### Components

| Component | URL | Does visually | Deps (npm) | Tailwind? | Props worth knowing | Reduced motion in source |
|---|---|---|---|---|---|---|
| Blur Fade | https://magicui.design/docs/components/blur-fade | Fades + un-blurs content in from a direction, optionally on scroll into view | motion | 1 className; trivial to port | `duration=0.4`, `delay=0`, `offset=6`, `direction="down"`, `inView=false`, `inViewMargin="-50px"`, `blur="6px"` | no |
| Word Rotate | https://magicui.design/docs/components/word-rotate | Cycles words vertically | motion | 2 classNames | `words[]`, `duration=2500`, `motionProps` | yes (`MotionConfig reducedMotion="user"`). Renders each word as `motion.h1` | 
| Marquee | https://magicui.design/docs/components/marquee | Infinite horizontal/vertical scroll of children | none | yes, plus keyframes | `reverse`, `pauseOnHover`, `vertical`, `repeat=4`; speed via `--duration`, gap via `--gap` | yes (`motion-reduce:animate-none`) |
| Animated Beam | https://magicui.design/docs/components/animated-beam | A gradient light travelling along a curved SVG path between two elements | motion | 2 classNames | `containerRef`, `fromRef`, `toRef`, `curvature=0`, `pathColor`, `gradientStartColor="#ffaa40"`, `gradientStopColor="#9c40ff"`, `duration=5`, `reverse` | no |
| Orbiting Circles | https://magicui.design/docs/components/orbiting-circles | Children orbit a centre on a circular path | none | yes, plus `orbit` keyframes | `radius=160`, `duration=20`, `speed=1`, `reverse`, `path=true`, `iconSize=30` | yes |
| Dock | https://magicui.design/docs/components/dock | macOS-style dock with icon magnification | motion, class-variance-authority (not in registry deps) | yes (cva variants) | `iconSize`, `iconMagnification`, `iconDistance`, `disableMagnification`, `direction` | no |
| Animated Gradient Text | https://magicui.design/docs/components/animated-gradient-text | Text filled with a moving two-colour gradient | none | yes, plus `gradient` keyframes | `speed=1`, `colorFrom="#ffaa40"`, `colorTo="#9c40ff"` | no |
| Text Animate | https://magicui.design/docs/components/text-animate | Splits text by text/word/character/line and animates segments | motion | 3 classNames | `by`, `animation` (`fadeIn`, `blurIn`, `blurInUp`, `slideUp`, `scaleUp`...), `as`, `startOnView`, `once`, `delay`, `duration`, `accessible=true` | no |
| Number Ticker | https://magicui.design/docs/components/number-ticker | Counts a number up/down with a spring when in view | motion | 1 className | `value`, `startValue=0`, `direction="up"`, `delay=0`, `decimalPlaces=0` | no |
| Bento Grid | https://magicui.design/docs/components/bento-grid | Feature tiles in an asymmetric grid with hover lift + CTA | @radix-ui/react-icons; registry dep shadcn `button` | yes (14 classNames) | `BentoCard`: `name`, `description`, `href`, `cta`, `Icon`, `background` | no |
| Magic Card | https://magicui.design/docs/components/magic-card | Card whose border/background glows where the cursor is | motion | yes (5 classNames) | `mode` (`"gradient"` / `"orb"`), `gradientSize`, `gradientColor`, `gradientFrom`, `gradientTo`, `gradientOpacity` | no |

Registry JSON for each: `https://magicui.design/r/<name>.json` (blur-fade, word-rotate, marquee, animated-beam, orbiting-circles, dock, animated-gradient-text, text-animate, number-ticker, bento-grid, magic-card).

---

## 3. Aceternity UI

Docs: https://ui.aceternity.com/components

| Topic | Finding | Source |
|---|---|---|
| Install (CLI) | `npx shadcn@latest add @aceternity/<component>` or `npx shadcn@latest add https://ui.aceternity.com/registry/<component>.json`. Namespace needs `"registries": { "@aceternity": "https://ui.aceternity.com/registry/{name}.json" }` in `components.json` | https://ui.aceternity.com/docs/cli |
| Install (manual) | `npm i motion clsx tailwind-merge` + `lib/utils.ts` with `cn = twMerge(clsx(inputs))` | https://ui.aceternity.com/docs/add-utilities |
| Tailwind | Docs install Tailwind v4 (`tailwindcss @tailwindcss/postcss`), with v3 marked "Legacy" | https://ui.aceternity.com/docs/install-tailwindcss |
| Manual CSS steps | Some components need keyframes added to `app/globals.css` by hand, e.g. Spotlight's `--animate-spotlight` + `@keyframes spotlight` (Tailwind v4 tab) | https://ui.aceternity.com/components/spotlight |
| Motion package | All animated sources import `motion/react` | registry JSONs below |
| React 19 note | The utilities page still carries a stale workaround: framer-motion "not compatible with React 19 yet" and overrides pinning a motion 12 alpha + React RC. It does not apply to motion 15 / React 19.3 | https://ui.aceternity.com/docs/add-utilities |
| Licence (free components) | Pricing page: free tier is "Free for personal and commercial projects". The licence page only covers purchased items (no redistribution as a template/library). 21st.dev lists Aceternity's mirrored components as `License: mit` (e.g. https://21st.dev/@manuarora700/components/aurora-background.md). No LICENSE file was found for the free components | https://ui.aceternity.com/pricing, https://ui.aceternity.com/licence |
| Paid tier | All-Access: 1-year $169, Lifetime $199, Team $1,590 (one-time) | https://ui.aceternity.com/pricing |

### Components

Page slugs differ from registry names in two cases: Lamp is `/components/lamp-effect` (registry `lamp`) and 3D Card is `/components/3d-card-effect` (registry `3d-card`; `/components/3d-card` returned 404).

| Component | URL | Does visually (from page meta description) | Deps (npm) | Tailwind? | Props worth knowing |
|---|---|---|---|---|---|
| Spotlight | https://ui.aceternity.com/components/spotlight | Large blurred SVG light beam behind hero copy | none (needs `animate-spotlight` keyframes) | yes | `className`, `fill` |
| Spotlight New | https://ui.aceternity.com/components/spotlight | Left + right animated spotlights | motion (not in registry deps) | yes | `gradientFirst/Second/Third`, `translateY=-350`, `width=560`, `height=1380` |
| Background Beams | https://ui.aceternity.com/components/background-beams | Many SVG beams animating along paths; hero background | motion | 2 classNames (9.8 KB of SVG paths) | `className` |
| Background Gradient | https://ui.aceternity.com/components/background-gradient | Animated gradient border/glow behind a card or button | motion | yes | `animate=true`, `containerClassName` |
| Background Gradient Animation | https://ui.aceternity.com/components/background-gradient-animation | Full-section moving colour blobs, pure CSS keyframes, pointer-following blob | none (needs `animate-first`...`animate-fifth` keyframes) | yes | `gradientBackgroundStart/End`, `firstColor`...`fifthColor` (as `"r, g, b"`), `pointerColor`, `size="80%"`, `blendingValue="hard-light"`, `interactive=true` |
| Bento Grid | https://ui.aceternity.com/components/bento-grid | Asymmetric tile grid, collapses to one column | @tabler/icons-react (demo icons) | yes | `BentoGridItem`: `title`, `description`, `header`, `icon` |
| Sticky Scroll Reveal | https://ui.aceternity.com/components/sticky-scroll-reveal | Text list scrolls while a sticky panel swaps content | motion | yes | `content[]` (`title`, `description`, `content`), `contentClassName`. Scrolls inside its own `h-[30rem] overflow-y-auto` box, not the page |
| Parallax Scroll | https://ui.aceternity.com/components/parallax-scroll | 3-column image grid, columns move at different speeds | motion | yes | `images: string[]`. Also scrolls inside an `h-[40rem] overflow-y-auto` box. An image grid, not a landscape parallax |
| Text Generate Effect | https://ui.aceternity.com/components/text-generate-effect | Words fade (and un-blur) in one by one on load | motion | yes | `words`, `filter=true`, `duration=0.5` |
| Text Reveal Card | https://ui.aceternity.com/components/text-reveal-card | Mouse-move wipes to reveal hidden text on a dark card | motion, tailwind-merge | yes | `text`, `revealText` |
| Card Hover Effect | https://ui.aceternity.com/components/card-hover-effect | A highlight slides to whichever card is hovered | motion | yes | `items[]` (`title`, `description`, `link`) |
| 3D Card | https://ui.aceternity.com/components/3d-card-effect | Card tilts in 3D with layered depth on children | none | yes | `CardItem`: `translateX/Y/Z`, `rotateX/Y/Z`, `as` |
| Floating Dock | https://ui.aceternity.com/components/floating-dock | macOS-style dock nav, collapses on mobile | motion, @tabler/icons-react | yes | `items[]` (`title`, `icon`, `href`), `desktopClassName`, `mobileClassName` |
| Timeline | https://ui.aceternity.com/components/timeline | Vertical timeline, sticky headings, scroll progress beam | motion (not in registry deps) | yes (14 classNames) | `data: TimelineEntry[]` |
| Tracing Beam | https://ui.aceternity.com/components/tracing-beam | SVG beam down the side of content that grows with scroll | motion | yes | `children`, `className`. Source checks reduced motion |
| Images Slider | https://ui.aceternity.com/components/images-slider | Full-page autoplaying image slider, keyboard navigable | motion | yes | `images[]`, `autoplay=true`, `direction="up"`, `overlay` |
| Lamp | https://ui.aceternity.com/components/lamp-effect | Conic "lamp" glow over a section header | motion | yes (16 classNames) | `children`, `className` |
| Wobble Card | https://ui.aceternity.com/components/wobble-card | Card translates/scales with mouse move | motion | yes | `containerClassName`, `className` |
| Focus Cards | https://ui.aceternity.com/components/focus-cards | Hovered card stays sharp, others blur | none | yes | `cards: { title, src }[]` |
| Apple Cards Carousel | https://ui.aceternity.com/components/apple-cards-carousel | Horizontal card carousel; card opens to a modal | motion, @tabler/icons-react; imports `next/image`; registry dep `use-outside-click` hook | yes (25 classNames) | `Carousel`: `items`, `initialScroll`; `Card`: `card`, `index`, `layout` |

Registry JSON for each: `https://ui.aceternity.com/registry/<name>.json`. Only Tracing Beam's source references reduced motion; none of the other 19 do.

---

## 4. React Bits

Docs: https://reactbits.dev/get-started/installation. Repo: https://github.com/DavidHDev/react-bits

| Topic | Finding | Source |
|---|---|---|
| Variants | Every component comes in JS or TS, styled with CSS or Tailwind: suffix `-JS-CSS`, `-TS-CSS`, `-JS-TW`, `-TS-TW`. All four returned HTTP 200 for SplitText | README; `curl https://reactbits.dev/r/SplitText-<variant>.json` |
| Install | `npx shadcn@latest add @react-bits/SplitText-TS-TW`, or `npx jsrepo@latest add https://reactbits.dev/r/SplitText-TS-TW`, or copy from the Code tab | https://reactbits.dev/get-started/installation, README |
| Plain-CSS variant | Yes. `-TS-CSS` ships a `.tsx` plus a plain `.css` file imported as `import './X.css'` (global class names such as `.scroll-stack-card`, `.text-rotate-word`). No `cn`, no Tailwind | registry JSONs below |
| Licence | MIT + Commons Clause: free in apps/sites (commercial included); you may not sell or redistribute the components themselves | https://raw.githubusercontent.com/DavidHDev/react-bits/main/LICENSE.md |
| Paid tier | React Bits Pro (blocks, templates); the free library stays free | README |
| Runtime libraries | The current backgrounds (Aurora, Silk, Threads, Waves, etc.) use raw WebGL via `getContext('webgl'/'webgl2')` and declare **no** npm deps; no `ogl` or `three` import was found in any of the 25 sources checked. GSAP is used by SplitText, FadeContent, ScrollReveal, ScrollFloat. Motion by BlurText, RotatingText, Stack | registry JSONs below |
| Reduced motion | All 25 checked sources reference `prefers-reduced-motion` or `useReducedMotion` | same |

Global CSS note: Next's bundled docs say global styles "can be imported into any layout, page, or component inside the `app` directory" and are not removed on navigation (`node_modules/next/dist/docs/app/getting-started/css.md`, "Global CSS"). This project keeps components in `components/`, outside `app/`. The safest fit is to rename `X.css` to `X.module.css` and map the class strings to `styles.x`. That is a mechanical edit per file.

### Components (TS-CSS variant)

| Component | Page | Does visually (registry description) | npm deps (TS-CSS) | Props worth knowing |
|---|---|---|---|---|
| Split Text | https://reactbits.dev/text-animations/split-text | Splits text into chars/words for a staggered entrance | gsap@^3.13.0, @gsap/react@^2.1.2 (uses `gsap/SplitText`, `gsap/ScrollTrigger`) | `text`, `splitType`, `from`, `to`, `delay`, `duration`, `ease`, `threshold`, `rootMargin`, `tag`, `effect`, `trigger`, `loop` |
| Blur Text | https://reactbits.dev/text-animations/blur-text | Blurred text resolves crisply | motion@^12.23.12 | `text`, `animateBy`, `direction`, `delay`, `stepDuration`, `blur`, `distance`, `threshold`, `trigger`, `loop` |
| Rotating Text | https://reactbits.dev/text-animations/rotating-text | Cycles phrases with rotate/flip transitions | motion@^12.23.12 | `texts`, `rotationInterval`, `staggerDuration`, `staggerFrom`, `splitBy`, `loop`, `auto`, `pauseOnHover`, `blur`, `effect`. Has a screen-reader-only text class (`.text-rotate-sr-only`) |
| Scroll Reveal | https://reactbits.dev/text-animations/scroll-reveal | Text un-blurs and reveals as you scroll | gsap@^3.13.0 | `enableBlur`, `baseOpacity`, `baseRotation`, `blurStrength`, `splitBy`, `scrollContainerRef` |
| Scroll Float | https://reactbits.dev/text-animations/scroll-float | Text floats/parallax-shifts on scroll | gsap@^3.13.0 | `splitBy`, `direction`, `distance`, `stagger`, `scrollStart`, `scrollEnd`, `animationDuration`, `ease` |
| Fade Content | https://reactbits.dev/animations/fade-content | Wrapper that fades content in on scroll (plain, blur, grain, mist...) | gsap@^3.13.0 | `effect`, `blur`, `duration`, `delay`, `threshold`, `initialOpacity`, `once`, `scrub` |
| Magnet | https://reactbits.dev/animations/magnet | Element eases toward the cursor, springs back | none | `padding`, `magnetStrength`, `maxOffset`, `axis`, `tilt`, `scale`, `spring`, `disabled` |
| Click Spark | https://reactbits.dev/animations/click-spark | Spark burst on every click | none (canvas) | `sparkColor`, `sparkCount`, `sparkRadius`, `duration`, `shape`, `disabled` |
| Scroll Stack | https://reactbits.dev/components/scroll-stack | Cards pin and stack as you scroll, settling into a dimmed deck | none | `itemDistance`, `itemStackDistance`, `stackPosition`, `itemScale`, `baseScale`, `dimAmount`, `blurAmount`, `useWindowScroll`, `smoothScroll`, `snap`, `onStackComplete` |
| Circular Gallery | https://reactbits.dev/components/circular-gallery | Curved, draggable WebGL image gallery | none (raw WebGL). Loads a Google Font by default (blocked by this CSP) | `items`, `bend`, `font`, `fontUrl`, `scrollSpeed`, `autoScroll`, `snap`, `openOnClick` |
| Flowing Menu | https://reactbits.dev/components/flowing-menu | Full-height menu with a liquid band and per-row marquee | @hugeicons/react, @hugeicons/core-free-icons | `items`, `speed`, `direction`, `followCursor`, `textColor`, `bgColor`, `showArrow` |
| Stack | https://reactbits.dev/components/stack | Pile of cards you drag/flick/click through | motion@^12.23.12 | `cards`, `spread`, `depth`, `sendToBackOnClick`, `autoplay`, `autoplayDelay`, `pauseOnHover` |
| Masonry | https://reactbits.dev/components/masonry | Masonry gallery that springs into place, with lightbox | react-dom@^19, @hugeicons/react, @hugeicons/core-free-icons (39 KB source) | `items`, `columns`, `gap`, `animateFrom`, `stagger`, `blurToFocus`, `lightbox`, `draggable` |
| Aurora (background) | https://reactbits.dev/backgrounds/aurora | Soft flowing aurora across the top of the page | none (raw WebGL) | `colorStops`, `amplitude`, `blend`, `speed`, `lightMode`, `opacity`, `paused`, `dpr`, `mouseInteraction` |
| Silk (background) | https://reactbits.dev/backgrounds/silk | Flowing satin folds with glossy highlights | none (raw WebGL) | `speed`, `scale`, `color`, `sheenColor`, `noiseIntensity`, `lightMode`, `paused` |
| Threads (background) | https://reactbits.dev/backgrounds/threads | Flowing threads, "from fine silk to contour lines" | none (raw WebGL) | `color`, `accentColor`, `amplitude`, `lineCount`, `thickness`, `softness`, `speed`, `fade`, `paused` |
| Waves (background) | https://reactbits.dev/backgrounds/waves | Dense flowing lines that sway and bend around the cursor | none (raw WebGL) | `lineColor`, `backgroundColor`, `spacing`, `amplitude`, `speed`, `lightMode`, `paused` |

Also fetched and confirmed to exist (all raw WebGL, no npm deps): Particles, Iridescence, LiquidChrome, Orb, Beams, FloatingLines, GridDistortion, Ballpit. Registry JSON for each: `https://reactbits.dev/r/<Name>-TS-CSS.json`. The page URLs above returned HTTP 200, but the site is a single-page app, so the registry JSON is the real existence check.

---

## 5. 21st.dev

Site: https://21st.dev

| Topic | Finding | Source |
|---|---|---|
| What it is | Community catalog of shadcn-style components from many authors (each with its own library and licence) | https://21st.dev |
| Install | `npx shadcn@latest add "https://21st.dev/r/<author>/<component>?api_key=$API_KEY_21ST"`. The registry returns `403 {"error":"Authentication required"}` without a key | https://21st.dev/@kokonutd/components/background-paths.md; `curl https://21st.dev/r/kokonutd/background-paths` |
| Machine-readable pages | Append `.md` to a component URL to get author, library, licence, npm deps, install command | same |
| Free vs paid | Free: "2 free copies / day". Builder: $6/mo yearly or $8/mo quarterly (unlimited). Builder + AI from $15. Team $7.50/seat/mo yearly | https://21st.dev/pricing |
| Requirements | shadcn CLI, so Tailwind + `components.json` (section 7). Each component lists its own npm deps; some still use `framer-motion` instead of `motion` | `.md` pages below |
| Licence | Per component, and often missing: entries below show `mit`, `unknown` and `no-license`. `no-license` means no rights are granted. Check every component before use | `.md` pages below |

Sampled components in the requested categories:

| Category | Component | Licence | npm deps | Source |
|---|---|---|---|---|
| Hero | Animated hero (tommyjepsen) | mit | lucide-react, framer-motion | https://21st.dev/@tommyjepsen/components/animated-hero.md |
| Hero | Centered Hero with Image Fan (felipemenezes098) | MIT | motion, react-wrap-balancer | https://21st.dev/@felipemenezes098/components/hero-10.md |
| Hero / background | Background Paths (Kokonut UI) | mit | framer-motion | https://21st.dev/@kokonutd/components/background-paths.md |
| Navbar | Header 3 (Efferd) | unknown | lucide-react | https://21st.dev/@shaban/components/header-3.md |
| Pricing | Pricing Section (UI Layouts) | unknown | motion, lucide-react, @number-flow/react | https://21st.dev/@uilayout.contact/components/pricing-section-3.md |
| Pricing | Toggle Pricing Cards (diarmuradi) | no-license | motion, lucide-react | https://21st.dev/@diarmuradi/components/pricing-7.md |
| Pricing | Pricing Card (Efferd) | unknown | (none listed) | https://21st.dev/@shaban/components/pricing-card.md |
| Testimonials | Stagger Testimonials (vaib215) | unknown | lucide-react | https://21st.dev/@vaib215/components/stagger-testimonials.md |
| Testimonials | Unique Testimonial (jatin-yadav05) | unknown | (none listed) | https://21st.dev/@jatin-yadav05/components/unique-testimonial.md |
| Features | Features 8 (Tailark) | mit | lucide-react | https://21st.dev/@meschacirung/components/features-8.md |
| Features | How It Works (chamaac) | no-license | motion | https://21st.dev/@chamaac/components/how-it-works.md |
| Text | Text Rotate (Fancy Components) | mit | motion | https://21st.dev/@danielpetho/components/text-rotate.md |
| Text | Hand Writing Text (Kokonut UI) | mit | framer-motion | https://21st.dev/@kokonutd/components/hand-writing-text.md |

Category listing pages: https://21st.dev/community/components/s/hero, `/s/navigation-menu`, `/s/pricing-section`, `/s/testimonials`, `/s/features`.

---

## 6. motion-primitives

Docs: https://motion-primitives.com/docs/installation (WebFetch got 403; the page was read with `curl` and a browser user agent)

| Topic | Finding | Source |
|---|---|---|
| Install | Install Tailwind, `npm install motion`, create `lib/utils.ts` `cn` with clsx + tailwind-merge, `npm install lucide-react`, then `npx motion-primitives@latest add text-effect` (or copy manually) | https://motion-primitives.com/docs/installation |
| CLI package | `motion-primitives` exists on npm, 0.1.0 | `npm view` |
| shadcn registry | `https://motion-primitives.com/c/<name>.json` (shadcn registry-item format) | curl |
| Motion package | `motion/react` everywhere | registry JSONs |
| Licence | MIT | https://raw.githubusercontent.com/ibelick/motion-primitives/main/README.md ("License") |
| Paid tier | None found on the docs pages read | - |
| React 19 / Next 16 notes | None stated | installation page |

### Components

| Component | URL | Does visually (page meta) | Deps (npm) | Tailwind? | Props worth knowing |
|---|---|---|---|---|---|
| Text Effect | https://motion-primitives.com/docs/text-effect | Animates text per char/word/line with presets | motion | yes (light) | `per` (`word`/`char`/`line`), `preset` (`blur`, `fade-in-blur`, `scale`, `fade`, `slide`), `as='p'`, `delay`, `speedReveal`, `speedSegment`, `trigger` |
| In View | https://motion-primitives.com/docs/in-view | Animates children when they enter the viewport | motion | no classNames | `variants`, `transition`, `viewOptions`, `once`, `as` |
| Transition Panel | https://motion-primitives.com/docs/transition-panel | Switches between panels with enter/exit animation | motion | 1 className | `activeIndex`, `variants` (`enter`/`center`/`exit`), `transition` |
| Morphing Dialog | https://motion-primitives.com/docs/morphing-dialog | Card morphs into a focused dialog via layout animation; Escape + click-outside close | motion, lucide-react (not in registry deps); portal; ships `hooks/useClickOutside.tsx` | yes | `MorphingDialog`: `transition`; `MorphingDialogTrigger`: `triggerRef` |
| Carousel | https://motion-primitives.com/docs/carousel | Draggable carousel with navigation + indicators | motion, lucide-react (not in registry deps) | yes | `index`, `onIndexChange`, `initialIndex`, `disableDrag`; `CarouselNavigation`: `alwaysShow` |
| Infinite Slider | https://motion-primitives.com/docs/infinite-slider | Continuous loop of children (marquee) | motion, react-use-measure | 2 classNames | `gap=16`, `speed=100`, `speedOnHover`, `direction`, `reverse` |
| Scroll Progress | https://motion-primitives.com/docs/scroll-progress | Bar that fills with page scroll | motion | 1 className | `springOptions`, `containerRef` |
| Spotlight | https://motion-primitives.com/docs/spotlight | Soft radial light following the cursor inside its parent | motion | 1 className | `size=200`, `springOptions` |
| Animated Number | https://motion-primitives.com/docs/animated-number | Springs between numeric values when `value` changes | motion | 1 className | `value`, `springOptions`, `as='span'` |

No motion-primitives source checked handles reduced motion itself (grep for `useReducedMotion`/`prefers-reduced-motion`/`reducedMotion` found nothing).

---

## 7. shadcn/ui (the installer most of these libraries ride on)

Docs: https://ui.shadcn.com

| Topic | Finding | Source |
|---|---|---|
| Next.js install | Existing app: install Tailwind first, set `@/*` alias, `pnpm dlx shadcn@latest init`, `pnpm dlx shadcn@latest add button`. New app: `shadcn init -t next` | https://ui.shadcn.com/docs/installation/next |
| What `init` does | "installs dependencies, adds the `cn` util and configures CSS variables"; also adds `@import "shadcn/tailwind.css"` | https://ui.shadcn.com/docs/cli |
| Works without Tailwind? | **No, not through the CLI.** `preflight-init.ts` sets `TAILWIND_NOT_CONFIGURED` when no Tailwind version is detected, or when v4 is found without a Tailwind CSS file. `preflight-add.ts` exits if `components.json` is missing. The manual guide says "You need to install Tailwind CSS in your project." | https://raw.githubusercontent.com/shadcn-ui/ui/main/packages/shadcn/src/preflights/preflight-init.ts, .../preflight-add.ts, https://ui.shadcn.com/docs/installation/manual |
| `components.json` | `style` (`new-york`; `default` deprecated), `tailwind.config` (leave blank for v4), `tailwind.css`, `tailwind.baseColor`, `tailwind.cssVariables`, `tailwind.prefix`, `rsc`, `tsx`, `aliases` (`components`, `ui`, `lib`, `hooks`, `utils`), `registries` (`{name}` URL templates, optional headers/params, `${ENV}` expansion). Only required when using the CLI | https://ui.shadcn.com/docs/components-json |
| `cn` util today | The manual guide now installs a `cn` package (`pnpm add shadcn class-variance-authority cn lucide-react tw-animate-css`) and `export { cn } from "cn"`. npm: `cn` 0.5.2, "Drop-in replacement for clsx + tailwind-merge", repo shadcn-ui/cn. Third-party registries (Magic UI, Aceternity, motion-primitives) still import `cn` from `@/lib/utils`, so that file must exist either way | https://ui.shadcn.com/docs/installation/manual; `npm view cn` |
| Tailwind v4 / React 19 | Supported in `latest`; `tw-animate-css` replaced `tailwindcss-animate`; `forwardRef` removed; colours in OKLCH; `data-slot` attributes | https://ui.shadcn.com/docs/tailwind-v4 |
| npm + React 19 peer deps | Page marked "might be outdated"; it says `latest` added full React 19 support, so `--force` / `--legacy-peer-deps` may no longer be needed | https://ui.shadcn.com/docs/react-19 |
| Preview without installing | `npx shadcn@latest view <items>` and `add --dry-run` / `--diff` | https://ui.shadcn.com/docs/cli |
| Licence | MIT (from memory, unverified this session) | - |

---

## 8. hover.dev and GSAP

### hover.dev

| Topic | Finding | Source |
|---|---|---|
| Stack | "All components are built with React and styled with Tailwind CSS"; code tabs show `react/javascript/tailwind/motion` and `react/typescript/tailwind/motion` | https://www.hover.dev/pricing, https://www.hover.dev/components/text |
| Install | Copy-paste ("Copy & paste them into your code with 2 clicks") | https://www.hover.dev |
| Free vs paid | Hover Pro is a one-time lifetime purchase, shown as $49 next to $149, "+ local taxes" | https://www.hover.dev/pricing |
| Free share by category (counted 2026-12-16) | Heros 3 free / 11 pro (free: Smooth Scroll Hero, Aurora Hero, Shuffle Hero). Pricing 0 / 4. Testimonials 0 / 9. Text 5 / 1. Cards 7 / 8. Features 2 / 8 (free: Text Parallax Content, Bouncy Card Features) | https://www.hover.dev/components/{heros,pricing,testimonials,text,cards,features} |
| Licence | Commercial + non-commercial, unlimited projects, no attribution; no resale/redistribution as standalone products | https://www.hover.dev/license |

### GSAP

| Topic | Finding | Source |
|---|---|---|
| Licence | Standard "No Charge" licence: all of GSAP, including the formerly members-only plugins (SplitText, MorphSVG), is free for commercial use. Restriction: no tools that let users build visual animations without code in competition with Webflow. Licence effective 2025-04-30 | https://gsap.com/licensing/ |
| npm | `gsap` 3.15.1, licence field "Standard 'no charge' license"; "GSAP and all the plugins are now freely available on" npm | `npm view gsap`; https://gsap.com/docs/v3/Installation/ |
| ScrollTrigger | Part of the free `gsap` package; React Bits imports it as `import { ScrollTrigger } from 'gsap/ScrollTrigger'` and SplitText as `gsap/SplitText` | https://reactbits.dev/r/SplitText-TS-CSS.json |
| @gsap/react | 2.1.2; peer deps `gsap ^3.12.5`, `react >=17` (React 19 OK). `useGSAP()` is a drop-in for `useEffect` that reverts animations/ScrollTriggers/SplitText on unmount; `scope`, `dependencies`, `revertOnUpdate`, `contextSafe` for event handlers; `gsap.registerPlugin(useGSAP)` | `npm view @gsap/react`; https://gsap.com/resources/React/ |
| Next.js App Router | Use in client components: add `"use client"` | https://gsap.com/resources/React/ |
| Overlap with this project | motion 15 already covers scroll-linked (`useScroll`) and in-view animation. GSAP earns its ~bundle only if a GSAP-only effect (React Bits SplitText/ScrollReveal/ScrollFloat/FadeContent) is chosen | inference |

---

## 9. npm packages confirmed (`npm view <name> version`, 2026-12-16)

| Package | Version | Package | Version |
|---|---|---|---|
| gsap | 3.15.1 | motion | 15.0.3 |
| @gsap/react | 2.1.2 | framer-motion | 15.0.3 |
| tailwindcss | 4.3.5 | three | 0.187.0 |
| @tailwindcss/postcss | 4.3.5 | @react-three/fiber | 9.8.2 |
| @tailwindcss/turbopack | 4.3.5 | ogl | 1.0.11 (Unlicense) |
| @tailwindcss/vite | 4.3.5 | lenis | 1.3.30 (MIT) |
| postcss | 8.5.35 | shadcn | 4.24.1 |
| clsx | 2.1.1 | cn | 0.5.2 |
| tailwind-merge | 3.7.3 | class-variance-authority | 0.7.1 |
| tw-animate-css | 1.5.0 | lucide-react | 1.92.0 |
| react-use-measure | 2.1.7 | @tabler/icons-react | 3.59.0 |
| @radix-ui/react-icons | 1.3.2 | @hugeicons/react | 1.1.11 |
| motion-primitives | 0.1.0 | jsrepo | 3.8.5 |
| embla-carousel-react | 8.6.0 | cobe | 2.2.1 |
| @tsparticles/react | 4.6.0 | | |

`motion` peer deps: `react ^18.0.0 || ^19.0.0` (`npm view motion peerDependencies`). The project pins motion 15.0.2; 15.0.3 is the current patch.

---

## 10. Recommendation

### (a) Using these libraries without adding Tailwind

| Library | Without Tailwind? | How |
|---|---|---|
| React Bits | **Yes, as shipped** | Use the `-TS-CSS` variant. Copy files by hand (CLI would downgrade motion, see section 1). Rename `X.css` to `X.module.css` and switch class strings to `styles.*` so they fit the CSS Modules setup. Backgrounds need zero npm packages |
| Magic UI | Port by hand | Logic is plain motion code in 1-10 KB files; replace Tailwind classes with a CSS Module and `cn` with plain strings or `clsx`. Copy keyframes from the registry `css` field into the module. Marquee, Orbiting Circles, Number Ticker, Word Rotate, Blur Fade, Animated Beam have 1-3 classNames each |
| motion-primitives | Port by hand | Same approach; Transition Panel, In View, Animated Number, Spotlight, Scroll Progress have 0-1 classNames |
| Aceternity UI | Port by hand, heavier | Most layout lives in long Tailwind strings (Timeline 14, Lamp 16, Apple Cards Carousel 25 classNames); keyframes must be copied from the docs page |
| 21st.dev | Not practical | Tailwind + shadcn components behind an API key, licences often missing |
| hover.dev | Port by hand | Tailwind-only; most relevant sections are Pro |
| GSAP | Yes | Framework- and CSS-agnostic |
| shadcn CLI | No | `init` refuses without Tailwind (section 7). Read sources from the registry JSON URLs or `npx shadcn view` instead |

### (b) What adding Tailwind v4 to this CSS-Modules project would involve

1. **Packages and config (Next 16.5.1 way).** The docs shipped with the installed Next say: `npm install -D tailwindcss @tailwindcss/turbopack`, add `turbopack.rules: { '*.css': { loaders: ['@tailwindcss/turbopack'] } }` to `next.config.ts` (merge with the existing `turbopack: { root: __dirname }`), and put `@import 'tailwindcss';` in `app/globals.css` (`node_modules/next/dist/docs/app/getting-started/css.md`, "Tailwind CSS"). The PostCSS route (`@tailwindcss/postcss` + `postcss.config.mjs`) is documented there only for `--webpack`/Rspack builds. The Tailwind site's own Next guide still shows the PostCSS route (https://tailwindcss.com/docs/installation/framework-guides/nextjs). Turbopack does process PostCSS configs, so both should work (`.../app/api-reference/turbopack.md`, "CSS and styling"). Not verified here: whether the `'*.css'` rule also runs the loader over the 21 `*.module.css` files. Check build output before committing to it.
2. **Cascade conflict, the real cost.** Tailwind v4 puts Preflight in `@layer base` and utilities in `@layer utilities` (https://tailwindcss.com/docs/preflight). The project's resets in `app/globals.css` are **unlayered**, and unlayered rules beat every layer whatever the specificity. So imported components would lose their utilities on exactly these elements:
   - `h1..h6, p, ul, ol, figure { margin: 0; padding: 0 }` (globals.css:79-91) cancels `mt-*`, `mb-*`, `p-*`, `py-*` on those tags.
   - `button { background: none; border: 0; padding: 0 }` (globals.css:117-122) cancels `bg-*`, `border`, `p-*` on buttons (e.g. Apple Cards Carousel's `bg-gray-100` arrow buttons).
   - `img, svg { display: block; max-width: 100% }` (globals.css:103-107) cancels `hidden`, `inline-block` on images/icons.
   - `:where(a) { color: inherit }` (globals.css:98-101) still beats `text-*` utilities on links, because unlayered wins even at zero specificity.
   Fix: wrap these element resets in `@layer base` (Preflight already does almost all of them, so most can be deleted), and keep the `:root` tokens and `.t-h*` presets as they are. CSS Module classes are also unlayered, so they will win over utilities on the same element. Use one system per element.
3. **What Preflight adds that globals.css does not have** (https://raw.githubusercontent.com/tailwindlabs/tailwindcss/main/packages/tailwindcss/preflight.css): `* { border: 0 solid }`, headings `font-size/font-weight: inherit`, `img, video { height: auto }`, `table { border-collapse: collapse }`, `::placeholder` colour, `[hidden]` forced to `display: none !important`, an `html` font stack from the theme (overridden by the existing `body` font-family). Option: skip Preflight with `@layer theme, base, components, utilities; @import "tailwindcss/theme.css" layer(theme); @import "tailwindcss/utilities.css" layer(utilities);` (https://tailwindcss.com/docs/preflight).
4. **Tokens.** Map the existing variables into `@theme` under non-clashing names (Tailwind already defines a `green` palette, and the project has `--green: #80bf41`), so components can use `bg-brand-green` and the like.
5. **Source scanning.** v4 scans the project automatically and respects `.gitignore`. `.reference/`, `test-results/` and `visual-diff/` are already ignored (`.gitignore`), so they will not be scanned.
6. **shadcn on top (optional).** Only needed for CLI installs: `components.json` with `tailwind.config: ""`, `tailwind.css: "app/globals.css"`, `aliases.ui` pointed away from `components/ui` (Button.tsx casing clash, section 1), `lib/utils.ts` exporting `cn`. `shadcn init` would also write its own `:root` colour tokens and `@import "shadcn/tailwind.css"` into globals.css. Review that diff, because it overlaps the existing tokens.
7. **Proof.** The repo already has a Playwright visual project (`npm run visual`, package.json:15). Run it before and after adding Tailwind to catch reset drift.

### (c) Shortlist for a calm, organic wellbeing site (15)

Picked for slow, soft motion, with one library per job and the smallest new dependency footprint. The project's own `Reveal` and `TextEffect` already cover Blur Fade, In View, Text Animate, Text Effect and Text Generate Effect, so none of those are on the list.

| # | Component | Library | Where on CalmTree | Why this one | New npm deps |
|---|---|---|---|---|---|
| 1 | Aurora | React Bits (TS-CSS) | Hero sky behind the illustrated hills | Soft drifting light in `lightMode` with green/cream `colorStops`; raw WebGL, no packages, honours reduced motion, `paused` prop | none |
| 2 | Hills parallax (hand-built) | motion `useScroll`/`useTransform` (installed) | Hero hill/tree layers | Aceternity Parallax Scroll is an image grid inside a scroll box, not a layered landscape; 3-4 transformed SVG layers do the job with what is installed | none |
| 3 | Rotating Text | React Bits (TS-CSS) | Hero line: "support for stress / sleep / burnout" | Has an sr-only full-text class and `useReducedMotion`; Magic UI Word Rotate renders each word as an `h1` | none (motion present; copy by hand to avoid the `^12` pin) |
| 4 | Magnet | React Bits (TS-CSS) | Primary "Book a session" CTA only | Gentle pull toward the cursor with spring settle; `magnetStrength`, `disabled` for touch | none |
| 5 | Transition Panel | motion-primitives | Individuals / Organisations switch; assessment question steps | 1 KB, motion only, `activeIndex` driven, so it can be keyboard-accessible tabs | none |
| 6 | Magic Card | Magic UI | Service cards in a CSS Grid bento | Soft cursor-following glow tinted with brand greens; skips Magic UI Bento Grid, which drags in shadcn `button` and Radix icons | none |
| 7 | Morphing Dialog | motion-primitives | Service or therapist card opens into detail | Layout morph, Escape + click-outside close, portal | lucide-react (or swap the X icon for the project's own icons) |
| 8 | Timeline | Aceternity UI | "How it works": reach out, assessment, matched, sessions | Sticky step headings with a scroll progress line; reads as a journey | none |
| 9 | Scroll Stack | React Bits (TS-CSS) | Organisation programmes (workshops, EAP, manager training) | Cards settle into a dimmed deck; `useWindowScroll`, reduced motion handled; Aceternity Sticky Scroll Reveal scrolls inside a fixed 30rem box instead of the page | none |
| 10 | Number Ticker | Magic UI | Outcome stats ("people supported", "organisations") and assessment score reveal | Counts up once in view with a spring; 1 className | none |
| 11 | Animated Number | motion-primitives | Pricing monthly/annual toggle | Springs between values when `value` changes, which Number Ticker's in-view trigger is not built for | none |
| 12 | Marquee | Magic UI | Partner-organisation logos; testimonial columns (`vertical`, `pauseOnHover`) | CSS keyframes only, `motion-reduce` handled; one component for both strips. Preferred over motion-primitives Infinite Slider, which needs react-use-measure | none |
| 13 | Threads | React Bits (TS-CSS) | Background band behind the assessment CTA | Contour-line texture reads as topography, matching the landscape theme; `fade`, `paused`, soft colours | none |
| 14 | Focus Cards | Aceternity UI | "What we help with" (anxiety, grief, sleep...) illustrated cards | Hovered card stays sharp, others soften; zero deps, local images only (CSP) | none |
| 15 | Animated Beam | Magic UI | "You, CalmTree, your therapist / your employer" diagram | Curved paths with brand gradient read as roots or branches; set `gradientStartColor`/`StopColor` to greens. Optional, cut if it looks like a SaaS integrations diagram | none |

Net new npm packages for the whole shortlist: **lucide-react** (Morphing Dialog only, avoidable). No gsap, ogl, three or lenis is needed. If the shortlist is ported to CSS Modules, Tailwind is not needed either.

Deliberately left out: GSAP-based React Bits text effects (they duplicate `TextEffect` and would add gsap), Spotlight/Lamp/Background Beams (dark, tech look), Dock/Floating Dock (desktop-app idiom), Click Spark (playful, not calm), Images Slider (autoplaying full-page slides), 21st.dev pricing/testimonial blocks (licences `unknown`/`no-license`), hover.dev pricing/testimonials (all Pro).

## Unverified or not reached

- motion-primitives `/docs/installation`: WebFetch got HTTP 403; read via `curl` with a browser user agent instead.
- 21st.dev component source: registry needs an API key (HTTP 403), so the source was not inspected. Only `.md` metadata was read.
- hover.dev component source: not inspected (copy-paste behind the site UI); free/pro counts come from category pages.
- Aceternity free-component licence: no LICENSE text found. "Free for personal and commercial projects" comes from the pricing page.
- Magic UI Pro pricing: not read.
- shadcn/ui's own licence: stated from memory, not opened this session.
- Whether the `@tailwindcss/turbopack` `'*.css'` rule affects `*.module.css` files: not tested.
- No component was rendered or run in this project; compatibility with motion 15 is inferred from the changelog.
