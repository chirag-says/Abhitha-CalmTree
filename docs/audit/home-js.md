# Home page: animation, variant and link audit (from compiled Framer JS)

Source files (all read-only, paths relative to `D:\exporter\exports\mindcare.framer.media\_cdn\framerusercontent.com\sites\7nQ2v2SucNeFpVKjObrIU1\`). Every value below carries a `src(K)` snippet that is an exact substring of file K, so it can be re-checked with `grep -F`.

| Key | File | Holds |
|---|---|---|
| H | `DPIrrb-3LsqYF8jhatwJzrG-qp4VhPuNoeO8a7tEoUs.C1z8g67U.mjs` | Home page + its components (hero Image, Tabs, Content Wrapper, FAQs, Pricing, Counter, Team, Testimonials, Comparison) |
| T | `toplevel-deps.BOizc8uX.mjs` | Layout template: Navbar, Nav link, Hamburger, Button, Footer, Footer link, Info link, Logo, "Created by" |
| N | `NTmL4gnlc.HtTYC8p4.mjs` | Form Button (contact submit) |
| W | `WoSbgDKSk.CZoCBJtG.mjs` | Section Title pill ("About MindCare", "Our Services", ...) |
| S | `script_main.DA5SmYAO.mjs` | Route table, scroll-section names |
| F | `framer.vQqBepU6.mjs` | Framer runtime (only used to confirm what the cycle timer does) |
| X | `D:\exporter\exports\mindcare.framer.media\index.html` | SSR DOM + optimized appear-animation JSON |

Conventions used by this file:
- Framer variant ids (e.g. `z9cbpksDw`) are given with their human name.
- "spring {stiffness, damping, mass}" and "spring {bounce, duration}" are Framer Motion transition objects copied verbatim; `delay` is seconds.
- Framer image `fit:"fill"` renders as `object-fit: cover`: the SSR HTML has 61 `object-fit:cover` and 63 `object-position:center` (src(X): `` object-fit:cover ``). Only the Logo uses `fit:"fit"` (contain).
- In-view trigger = Framer "appear effect" on a wrapper: `__framer__enter` is the initial state, `__framer__animate.transition` the transition, `__framer__threshold` the visible fraction, `__framer__animateOnce:!0` = once. Target state is opacity 1 / y 0 / scale 1 (`__targetOpacity:1`).

## Routes and anchors (used by every section)

| Link target in source | Resolves to | Evidence |
|---|---|---|
| `webPageId:augiA20Il` | `/` | src(S): `` page:C(()=>import(`./DPIrrb-3LsqYF8jhatwJzrG-qp4VhPuNoeO8a7tEoUs.C1z8g67U.mjs`)),path:`/` `` |
| `webPageId:EyazweTxT` | `/bookappointment` | src(S): `` path:`/bookappointment` `` |
| `webPageId:Syt4egwDz` | `/contact` | src(S): `` path:`/contact` `` |
| hash `:I74P6bBs4` / `:N5ChDGr3A` / `:isAB2FZT8` / `:SXzFwwfME` | `#home` / `#about` / `#service` / `#pricing` | src(S): `` I74P6bBs4:`home`,isAB2FZT8:`service`,N5ChDGr3A:`about`,SXzFwwfME:`pricing` `` |

SSR ids present: `id="home"` (hero Container Wrapper), `id="about"`, `id="service"`, `id="pricing"` (src(X): `` id="service" ``). Nav links and Button use `smoothScroll:!0` (src(T): `` openInNewTab:!1,scopeId:`Y_N6wIZ4B`,smoothScroll:!0 ``).

---

## Nav (Navbar, layout template)

**On-load appear (optimized, runs at page load, not in view)**
- initial `{opacity:.001, y:-150}`, animate `{opacity:1, y:0}`, transition spring `{bounce:.2, delay:0, duration:1}`.
  - src(T): `` Hr={opacity:.001,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:-150} ``
  - src(T): `` transition:{bounce:.2,delay:0,duration:1,type:`spring`},x:0,y:0} ``
  - src(X): `` "1oqcc1n":{"default":{"initial":{"opacity":0.001 ``
- Phone breakpoint: same values plus `transformTemplate: translateX(-50%)` (centered, width `min(95.8974vw, 1200px)`, y 20). src(T): `` eN3WbByBw:{width:`min(95.8974vw, 1200px)`,y:20} ``

**Scroll state ("On Scroll" variant `i_qXLJtPy`)**
- Variant swap is driven by the scroll section ref `home` with threshold 0, not once (re-evaluates both ways).
  - src(T): `` __framer__animateOnce:!1,__framer__targets:[{ref:h,target:`i_qXLJtPy`}],__framer__threshold:0 ``
  - src(S): `` rVXuyaiQ0:{href:{hash:`:I74P6bBs4`,webPageId:`augiA20Il`},refKey:!0} ``
  - Exact viewport rule Framer applies for `__framer__targets` (top edge vs. leaving view): NOT FOUND in H/T; it lives in the Framer runtime and was not traced.
- Changes in the On Scroll variant:
  - nav outer: width 1200px → 700px, padding `0 40px` → `0 20px`. src(T): `` .framer-Epc1r.framer-v-51q67j.framer-1un4xv8 { padding: 0px 20px 0px 20px; width: 700px; } ``; default src(T): `` padding: 0px 40px 0px 40px; position: relative; width: 1200px; ``
  - inner pill padding `12px 20px` → `8px 8px 8px 24px`. src(T): `` .framer-Epc1r.framer-v-51q67j .framer-knmljj { padding: 8px 8px 8px 24px; } ``
  - inner pill radius 12 → 64. src(T): `` i_qXLJtPy:{borderBottomLeftRadius:64 ``
  - pill background `rgb(33, 44, 7)` in every variant. src(T): `` "data-framer-name":`Menu Container Wrapper` ``
- Variant transitions: Desktop/Tablet/On Scroll spring `{damping:60, stiffness:400, mass:1}`; Mobile Open spring `{bounce:.2, duration:.2}`; Mobile Close spring `{damping:40, stiffness:400, mass:1}`.
  - src(T): `` br={damping:60,delay:0,mass:1,stiffness:400,type:`spring`},xr={damping:40,delay:0,mass:1,stiffness:400,type:`spring`},Sr={bounce:.2,delay:0,duration:.2,type:`spring`} ``
  - src(T): `` VrXCln9TG:{value:Sr},Xeqynb19G:{value:xr} ``

**Links / actions**
| Element | Target | Evidence |
|---|---|---|
| Logo (svg `PX4cvjuTKMFL8YUJD8loQOxyFz4.svg`, 340x80, contain) | `/` | src(T): `` images/PX4cvjuTKMFL8YUJD8loQOxyFz4.svg?width=340&height=80 `` |
| Home | `/` | src(T): `` MD1hHEq8j:`Home` `` |
| About | `/#about` | src(T): `` MD1hHEq8j:`About` `` |
| Services | `/#service` | src(T): `` MD1hHEq8j:`Services` `` |
| Pricing | `/#pricing` | src(T): `` MD1hHEq8j:`Pricing` `` |
| Contact Us (Button, Green) | `/contact` | src(T): `` awnhvPS2V:`Contact Us`,height:`100%`,id:`YxkvLwZJc` `` |

**Mobile menu**: Hamburger tap in Mobile Close → Mobile Open; in Mobile Open the hamburger, the logo, the link list and the Contact button all set Mobile Close. src(T): `` A=O(async(...e)=>{T(`Xeqynb19G`)}),j=O(async(...e)=>{T(`CLVCOE45y`)}),M=O(async(...e)=>{T(`VrXCln9TG`)}) ``. Source defect: the Desktop-variant hamburger handler targets `CLVCOE45y`, a variant that does not exist (the hamburger only renders in mobile variants, so no visible effect).
- Hamburger: 30x30, two 20x1 white bars at top 37.5% and 62.5%; Close variant moves both to 50% and rotates `-45` (top) / `45` (bottom). Transition spring `{bounce:.2, duration:.4}`.
  - src(T): `` variants:{SxcBFzaPJ:{rotate:45}} `` / src(T): `` variants:{SxcBFzaPJ:{rotate:-45}} ``
  - src(T): `` .framer-6CZh3.framer-v-1oy2leu .framer-1k4uett, .framer-6CZh3.framer-v-1oy2leu .framer-1mexvnv { top: calc(50.00000000000002% - 1px / 2); } ``

**Nav link hover (text roll)**: two stacked copies of the label (white); at rest copy 2 sits at `bottom:-22px` (clipped), on hover copy 1 moves to `top:-22px` and copy 2 becomes relative (slides in). Spring `{damping:58, stiffness:400, mass:1}`. No colour change.
- src(T): `` ir={damping:58,delay:0,mass:1,stiffness:400,type:`spring`} ``
- src(T): `` .framer-PVSsE.framer-v-1nvg9ff.hover .framer-1o0c9fv { left: 49%; position: absolute; top: -22px; z-index: 1; } ``
- src(T): `` .framer-PVSsE .framer-4raqi2 { bottom: -22px; ``

**Button component (used by Nav, Hero, FAQ, Tab Content, Pricing, Footer)**: variants Green (default), Black, White; pill radius 1000; padding `8px 24px`.
- Green: bg `rgb(177, 217, 35)`, label `rgb(26, 26, 26)`; hover = same text-roll (copy 1 to `top:-34px`, copy 2 from `bottom:-34px`), hovered copy colour `rgb(26, 26, 26)`, no bg change, `boxShadow:none`.
- Black: bg `rgb(0, 0, 0)` with a layered shadow; hover bg `rgb(128, 191, 65)`. White: bg white, 1px border `rgba(0, 0, 0, 0.05)`.
- Transition spring `{damping:58, stiffness:400, mass:1}`.
  - src(T): `` st={damping:58,delay:0,mass:1,stiffness:400,type:`spring`} ``
  - src(T): `` .framer-ItBM5.framer-v-1t23a16.hover .framer-1inca42, ``
  - src(T): `` .framer-ItBM5 .framer-1yvniex { bottom: -34px; ``
  - src(T): `` padding: 8px 24px 8px 24px; position: relative; text-decoration: none; width: min-content; ``
  - Black shadow (exact, tokens resolved): `0px 12px 15px 0px rgba(0,0,0,0.15), inset 0px 0.3010936508871964px 0.6624060319518321px 0px rgba(255,255,255,0.02), inset 0px 1.1442666516217286px 2.517386633567803px 0px rgba(255,255,255,0.07), inset 0px 5px 11px 0px rgba(255,255,255,0.3)`. src(T): `` boxShadow:`0px 12px 15px 0px var(--token-0c0958ea-2e09-4841-afe9-fea6a9275229, rgba(0, 0, 0, 0.15)) ``

---

## Hero

**Text**: h6 "Welcome To MindCare" (colour `rgb(33, 44, 7)`), h1 "You deserve to be happy.", p "Professional, compassionate support tailored to your unique mental health journey. " (trailing space in source). No entrance animation on hero text in H (no `effect:` prop on these nodes). src(H): `` children:`Welcome To MindCare` ``

**CTA**: Button Green "Book An Appointment" → `/bookappointment` on all three breakpoints. src(H): `` awnhvPS2V:`Book An Appointment`,height:`100%`,id:`tJ50W5bjM` ``

**Carousel component "Image"** (instance width `(min(100vw,1200px) - 100px) / 2`, height 548; padding prop `0px 60px 0px 60px` desktop, `0px 20px 0px 20px` tablet + phone).
- src(H): `` WwB_Jd6PX:`0px 60px 0px 60px`,WWis9J_Fi ``
- src(H): `` QQYKvKsXh:{WwB_Jd6PX:`0px 20px 0px 20px`},sm961X_Qf:{WwB_Jd6PX:`0px 20px 0px 20px`} ``

**Timer / auto-advance**
- Interval: **5000 ms**, cycles to the next variant in order slide 1 → 2 → 3 → 4 → 1.
  - src(H): `` ae=V(async(...e)=>{await ie(()=>I(N),5e3)}) `` with src(H): `` D(A,{default:ae}) ``
  - order src(H): `` Qe=[`z9cbpksDw`,`Al2MKYQwV`,`ZNQs_qFgx`,`Tezn2H5gh`] ``
  - `N` is Framer's cycle symbol: src(F): `` cS=/* @__PURE__ */ Symbol(`cycle`) ``. The delay helper clears pending timeouts whenever the variant changes, and the variant-change hook fires on each change, so each slide gets a fresh 5 s (src(F): `` h(()=>{$f(n,t)},[e]) ``).
- Thumbnails have **no tap or hover handlers** (no `onTap`/`enabledGestures` in the Image component): clicking or hovering a thumbnail does nothing.
- Slide transition: spring `{bounce:.2, delay:0, duration:.4}` applies to the animated props (thumbnail opacity, progress-border opacity). The big image and the label text are swapped (no crossfade, no slide): the image `background` and label `text` are per-variant props, not animated values. src(H): `` tt={bounce:.2,delay:0,duration:.4,type:`spring`} ``

**Thumbnail progress border** (custom code component, one per thumbnail, only the active one visible at opacity 1, others opacity 0)
- SVG rect `viewBox 0 0 100 100`, `preserveAspectRatio="none"`, stroke `rgb(26, 26, 26)` (token `--token-86dbb439`), strokeWidth 1, rx/ry 10, fill none; `pathLength` animates 0 → 1 over `duration` = 5 s, ease `linear`; restarts every 5 s via `setInterval(duration*1000)` (re-keys the svg).
  - src(H): `` initial:{pathLength:0},animate:{pathLength:+!!u},transition:{duration:s,ease:`linear`} ``
  - src(H): `` setInterval(()=>{h(e=>e+1)},s*1e3) ``
  - src(H): `` borderWidth:1,duration:5,height:`100%`,id:`lsQzel99I` ``
- Active thumbnail image opacity **0.5**, inactive **1** (slide 1: thumb 1 = .5; slide 2: thumb 2 = .5, ...). src(H): `` opacity:.5},variants:{Al2MKYQwV:{opacity:1},Tezn2H5gh:{opacity:1},ZNQs_qFgx:{opacity:1}} ``
- Thumbnails: 4 in a row, gap 8px, height 80px, radius 12. src(H): `` gap: 8px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: var(--rmqy86) ``

**Main card layout (static, every slide)**
- Two tilted backing cards 390px tall, radius 20: `rgb(128, 191, 65)` rotate **10deg**, `rgb(177, 217, 35)` rotate **-10deg**. src(H): `` borderTopRightRadius:20,rotate:10} `` / src(H): `` borderTopRightRadius:20,rotate:-10} ``
- Image frame 460px tall (overflow hidden, radius 20); image 450px tall, radius 22, 1px border `rgb(128, 191, 65)`. src(H): `` height: 460px; ``, src(H): `` height: 450px; ``
- Label bar ("hello" layer): absolute bottom, full width, padding `12px 0 20px`, bg `rgb(128, 191, 65)`, `backdrop-filter: blur(8px)`, bottom radii 20, 1px border `rgba(255, 255, 255, 0.8)`; h5 white, centred. src(H): `` backdropFilter:`blur(8px)` ``, src(H): `` padding: 12px 0px 20px 0px; ``

**All 4 slides** (label + image; image 1200x750 slot, `sizes: width*0.7`)
| # | Variant | Label | framerusercontent image id | Alt | Evidence |
|---|---|---|---|---|---|
| 1 | `z9cbpksDw` Desktop - Hero Image 01 | Individual Psychotherapy | `uWbrkJklmmI1suGaVgdLkTJU.png` (1024x1024) | Individual Psychotherapy Illustration Person Image | src(H): `` j1SdDbuUF:`Individual Psychotherapy`,L3lyszJpi `` |
| 2 | `Al2MKYQwV` Hero Image 02 | Couples Counseling | `ojRx6BcEhAWBmXGkIDf6U0egVE.png` (1200x1200) | Couples Counseling Illustration Image | src(H): `` AgErk8Hym:`Couples Counseling`,HcwY9DmZl `` |
| 3 | `ZNQs_qFgx` Hero Image 03 | Teen Support | `iN4h18XW0RkJ8UPsFWa9pZ4.png` (1200x1200) | Teen Support image one teen riding on bycycle | src(H): `` WWis9J_Fi:`Teen Support`,ZTs_knDjs `` |
| 4 | `Tezn2H5gh` Hero Image 04 | Family Therapy | `cDCilnFA9aQyq3FlJt48LCzrMA.png` (1024x1024) | Happy Family Illustration Image . A Couple With Two Kids | src(H): `` HJa01d5WI:`Family Therapy`,id:`fsDKr8ltl` `` |

---

## About

- Section Title pill "About MindCare" (component W: dashed 1px border `rgba(0, 0, 0, 0.8)`, Leaf icon, no animation). src(W): `` "--border-style":`dashed` ``; src(H): `` VlRdrmD1h:`About MindCare` ``
- h2 "Made for Humans, by Humans" has text effect **gl** (see shared text effects below). src(H): `` children:`Made for Humans, by Humans`})}),className:`framer-v9we1y`,effect:gl ``
- Image: `s8UyoDqBjGzguUvxjWA579xUI.png` 1376x768, alt "About MindCare Image illustration. Two People one about us tree ", no animation. src(H): `` images/s8UyoDqBjGzguUvxjWA579xUI.png?width=1376&height=768 ``
- Mission / Vision / Values text is static (desktop left-aligned, phone centred).
- Closing h3 "The world's largest therapy service. 100% online." static.

**Counters** (custom code component, 3 instances)
| Value | Suffix (separate h2 text) | Label | Evidence |
|---|---|---|---|
| 25 | K+ | Total Sessions | src(H): `` FCzUNk8zj:`K+`,height:`100%`,id:`zMPZYb0Cm`,layoutId:`zMPZYb0Cm`,QZmyCi6ep:25 `` |
| 20 | + | Qualified Therapists | src(H): `` QZmyCi6ep:20 `` |
| 12 | K+ | People Got Help | src(H): `` QZmyCi6ep:12 `` |
- Trigger: `useInView` once, margin `-100px`; value goes 0 → target through `useSpring({stiffness:59, damping:44})`; rendered as `Intl.NumberFormat('en-US')` integer (0 decimals).
  - src(H): `` fe(y,{damping:l,stiffness:o}),x=ue(_,{once:!0,margin:`-100px`}) ``
  - src(H): `` damping:44,decimal:!1 `` and src(H): `` stiffness:59,suffix:!1 ``
- Number font: desktop Playfair Display 60px weight 500 line-height 1em, colour `rgb(128, 191, 65)`; tablet variant Clash Display 48px/400; mobile variant Clash Display 36px/400 (Home uses the Tablet variant on tablet and phone). src(H): `` fontSize:`60px`,fontStyle:`normal`,fontWeight:500 ``; src(H): `` QQYKvKsXh:{variant:Q(`ODfpl4DvE`)},sm961X_Qf:{variant:Q(`ODfpl4DvE`)} ``

---

## Services ("How We Support You", Tabs)

- Pill "Our Services"; h3 "How We Support You" with text effect **gl**. src(H): `` children:`How We Support You`})}),className:`framer-1en65p7`,effect:gl ``
- Whole Tabs block: in-view appear, enter `{opacity:0}` (x/y 0, scale 1), transition spring `{bounce:0, delay:.1, duration:1}`, threshold 0, once; exit state same as enter with that transition. On tablet the target opacity is **0.8** (source quirk).
  - src(H): `` _l={opacity:0,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0},vl={bounce:0,delay:.1,duration:1,type:`spring`} ``
  - src(H): `` sm961X_Qf:{__targetOpacity:.8} ``
- Tab switch: tap a tab link → Tabs variant. Tabs transition spring `{damping:60, stiffness:500, mass:1}`; Tab Links transition `{duration:0, type:tween}` (instant style swap). No hover state on tab links. Content and image swap without crossfade (per-variant props).
  - src(H): `` Lc={damping:60,delay:0,mass:1,stiffness:500,type:`spring`} ``
  - src(H): `` Ps={duration:0,type:`tween`} ``
- Tab link styles: inactive bg transparent, no border, icon stroke `rgb(26, 26, 26)` fill alpha 0; active (`B1JfigDCl`) bg white, 1px border `rgb(128, 191, 65)`, radius 12, icon colour `rgb(128, 191, 65)` fill alpha 1. Label preset `framer-styles-preset-1jhtxer`, colour `rgb(26, 26, 26)`. Tab link height 60.
  - src(H): `` variants:{B1JfigDCl:{"--1m6trwb":1 ``
- Tab links container: bg `rgb(230, 243, 163)`, 1px border green, radius 12. Tab wrapper bg `radial-gradient(50% 50% at 50% 50%, rgba(0, 0, 0, 0.1) 0%, rgba(116, 128, 125, 0) 100%)`. src(H): `` radial-gradient(50% 50% at 50% 50%, var(--token-b7ef8bea-3b17-4397-bd71-c76845e01632, rgba(0, 0, 0, 0.1)) 0%, rgba(116, 128, ``
- Tab icons (Phosphor-style, names as in source): Individual = House, Couples = Airplane, Teen = Acorn, Family = Airplay, Mindful = Alien, Workplace = Air Traffic Control. src(H): `` DFx_Ul0MU:`Couples Counseling`,DuiwCNlZo:Ho `` (Ho.displayName=`Airplane`), src(H): `` Ho.displayName=`Airplane` ``. The SVG path data for each is in H next to each displayName.
- Tab content card: h4 title, p subtitle `rgba(0, 0, 0, 0.6)`, 6 features (Star icon, colour `rgb(128, 191, 65)`, fill alpha .5), Button Green "Book An Appointment" → `/bookappointment`. src(H): `` href:{webPageId:`EyazweTxT`},implicitPathVariables:void 0}],children:e=> ``

**All 6 tabs** (tab-link label / content title / subtitle / features 1-6 / image)
| Tab link label | Title | Subtitle | Features | Image id (alt) |
|---|---|---|---|---|
| Individual Psychotherapy | Individual Therapy | Personalized one-on-one sessions to navigate life’s complexities. | Anxiety management; Trauma-informed care; Depression support; Cognitive Behavioral Therapy; Emotional regulation; Long-term healing plans. | `uWbrkJklmmI1suGaVgdLkTJU.png` 1024x1024 (Individual Psychotherapy Illustration Image one Women Siting on floor) |
| Couples Counseling | Couples Counseling | Strengthening bonds and improving communication for a  partnership. (two spaces before "partnership" in source) | Conflict resolution; Effective communication tools; Trust rebuilding; Premarital counseling; Intimacy enhancement; Parenting alignment | `ojRx6BcEhAWBmXGkIDf6U0egVE.png` 1200x1200 (Couples Counselling Illustration Image. Smiling Face a caple) |
| Teen Support | Teen Support | Specialized guidance for the unique challenges of growing up today. | Academic stress management; Peer pressure navigation; Social media boundaries; Self-harm prevention; Family dynamic support; Behavioral coaching | `iN4h18XW0RkJ8UPsFWa9pZ4.png` 1200x1200 (Teen Support Illustration Image . One kids riding on bycycle) |
| Family Dynamics Therapy | Family Therapy | Healing the whole family unit through understanding and empathy | Sibling rivalry resolution; Intergenerational trauma; Boundary setting; Divorce/Separation support; Divorce/Separation support (duplicate in source); Active listening training | `cDCilnFA9aQyq3FlJt48LCzrMA.png` 1024x1024 (Happy Family Smiling Illustration image with two kids) |
| Mindful Wellness | Mindful Coaching | Proactive strategies for daily balance and mental resilience. | Goal-setting workshops; Habit formation; Meditation guidance; Breathwork techniques; Work-life balance; Time management | `20vELDR4FFjfgOJCsY4RQ460ok.png` 1024x1024 (One women Practise mindfullness) |
| Workplace Mental Health | Workplace Mental Health | Empowering teams with the tools to thrive in high-pressure. | Burnout prevention; Leadership coaching; Team-building workshops; Conflict mediation; Mental health seminars; EAP (Employee Assistance) | `dtZiDBwEO2HmsM9c5BvhgKQiDE.png` 1536x1024 (Workplace Mental Health Illustration Image. two people stresed on working station illustration) |

Feature prop order is k8aAxyjCJ=1, UcjYud1JS=2, aJ4YQZjVc=3, ak2o4KKDO=4, cN3fba0c4=5, fMx2kfyUf=6 (src(H): `` title:`Feature 1`,type:V.String},onk8aAxyjCJChange ``). Evidence per tab: src(H): `` Wfn4tfMBY:`Individual Therapy` ``, src(H): `` UkK12Z04V:`Strengthening bonds and improving communication for a  partnership.` ``, src(H): `` Wfn4tfMBY:`Teen Support`},tAzn2pjw6 ``, src(H): `` cN3fba0c4:`Divorce/Separation support`,fMx2kfyUf:`Active listening training` ``, src(H): `` Wfn4tfMBY:`Mindful Coaching`},GugIggGIR ``, src(H): `` fMx2kfyUf:`EAP (Employee Assistance)` ``, src(H): `` DFx_Ul0MU:`Mindful Wellness` ``.
- Phone: Home sets the Tabs to `Phone - Individual Psychotherapy` (`p0smbngIt`); tab links stack full width (`max(width - 16px, 50px)`), image full width. src(H): `` QQYKvKsXh:{variant:Q(`p0smbngIt`)} ``. Tablet: gaps 8 instead of 24. src(H): `` sm961X_Qf:{iIe36AN0H:8,Lq2F5_B0I:8} ``

---

## Why Choose Us ("Expert Care With Total Privacy", Content Wrapper)

- Pill "Why Choose Us"; h2 with text effect **gl**. src(H): `` children:`Expert Care With Total Privacy`})}),className:`framer-1yyrzlp`,effect:gl ``
- No in-view wrapper animation on the cards block.
- **Auto-advance: 5000 ms**, same cycle mechanism as the hero, order Expert Doctors → 100% Private → Flexible Care → Custom Therapy → Easy Scheduling → Care for Everyone.
  - src(H): `` re=F(async(...e)=>{await ne(()=>j(N),5e3)}) ``
  - src(H): `` so=[`l75B0rh9J`,`TX4nZu_fq`,`PMOTBdyfH`,`Kh5kSMDxZ`,`K9GlfTySD`,`IvRGtgZqw`] ``
- **Click a card** → that card becomes active and the centre image swaps; the 5 s timer restarts from the clicked card (timer reset on variant change, see hero). The already-active card has no click handler.
- Transition spring `{bounce:.2, delay:0, duration:.4}`. src(H): `` fo={bounce:.2,delay:0,duration:.4,type:`spring`} ``
- Card ("Class Card") states: default bg white, 1px border `rgb(128, 191, 65)`, radius 12; **hover** bg `rgb(230, 243, 163)`; **active** bg `rgb(230, 244, 162)`; transition spring `{bounce:.2, duration:.4}`; card height 175.
  - src(H): `` Ga={r1e5dplsc:{hover:!0}} ``, src(H): `` rgb(230, 244, 162) ``
- Centre "Video Wrapper": bg `rgb(230, 243, 163)`, 1px green border, radius 8; image radius 8.

| Card (left col top→bottom, then right col) | Description | Centre image id | Size / object-position | Evidence |
|---|---|---|---|---|
| Expert Doctors | Expert therapists dedicated to your mental well-being and growth. | `zJCH48wqjXuIQiQ2EZyiHIJEkw.png` | 1200x1200, center | src(H): `` images/zJCH48wqjXuIQiQ2EZyiHIJEkw.png?width=1200&height=1200 `` |
| 100% Private | Secure, confidential sessions that protect your personal journey. | `tqNaSn6pz3xWDbLJIAR6Z2r0xo.png` | 1024x989, center | src(H): `` images/tqNaSn6pz3xWDbLJIAR6Z2r0xo.png `` |
| Flexible Care | Choose between convenient online calls or in-person visits. | `FI1WSUVje1GWGO3mDpQaZBVheE.png` | 1024x989, center | src(H): `` images/FI1WSUVje1GWGO3mDpQaZBVheE.png `` |
| Custom Therapy | Personalized healing plans designed specifically for your goals. | `zkQe8OIS29nyD51qE3RkKg3wNpo.png` | 1024x1024, center | src(H): `` images/zkQe8OIS29nyD51qE3RkKg3wNpo.png `` |
| Easy Scheduling | Quick and simple booking to get you help without the wait. | `YQFFq4n0pbtAg7oXfEq7PYkyqV4.png` | 1024x1024, position **51.1% 33.4%** | src(H): `` positionX:`51.1%`,positionY:`33.4%` `` |
| Care for Everyone | Dedicated support for individuals, teens, and families alike. | `IqnaIxrwBsdim2mzh5bT0v0SqmY.png` | 1024x1024, position **center top** | src(H): `` positionX:`center`,positionY:`top` `` |

Layout props: desktop direction row, gap 20, left/right gap 20; tablet gaps 8; phone direction column, gaps 8. src(H): `` uJAguy7K7:`column`},sm961X_Qf:{gdNaW_K3o:8 ``

---

## Process ("Your Path to Better Mental Health")

- Pill "Our Wellness Process"; h2 text effect **gl**. Paragraph says "four easy, guided steps" while there are 3 cards (source copy).
- Cards container ("Processes"): in-view, enter `{opacity:0, y:40}`, spring `{damping:80, stiffness:250, mass:1, delay:0}`, threshold .5, once.
  - src(H): `` bl={opacity:0,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:40},xl={damping:80,delay:0,mass:1,stiffness:250,type:`spring`} ``
- Card: white bg, 1px green border, radius 16; number badge (green circle, white text) centred on top edge via `translateX(-50%)`; image radius 8; no hover.

| # | Title | Description | Image id (1024x1024) | Evidence |
|---|---|---|---|---|
| 1 | Say Hello | A quick, friendly call to share your story and see how we can help. | `qtwW65fXKpE3TTxYnTYLgFZj28.png` | src(H): `` gmGUUn_Lz:`Say Hello` `` |
| 2 | Your Personal Map | We’ll build a simple, personal path focused on what you need most. | `0dVTYdRWESrUiCFBJmlS5MDHLFE.png` | src(H): `` gmGUUn_Lz:`Your Personal Map` `` |
| 3 | Feel Better | Begin your sessions and learn daily habits to help you thrive. | `Rnn1xmENda17LzszLqm815W4xZo.png` | src(H): `` gmGUUn_Lz:`Feel Better` `` |

---

## Testimonials ("Words From Our Community")

- h2 text effect **Sl**, paragraph text effect **Cl** (both on mount, see shared text effects). src(H): `` className:`framer-5sthn0`,effect:Sl ``, src(H): `` className:`framer-12vnmyb`,effect:Cl ``
- Each card: in-view, enter `{opacity:0, y:10}`, spring `{damping:58, stiffness:400, mass:1, delay:.1}`, threshold .5, once (no stagger; each card triggers on its own).
  - src(H): `` wl={opacity:0,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:10},Tl={damping:58,delay:.1,mass:1,stiffness:400,type:`spring`} ``
- Two card types, alternating; no hover state on either.
  - Text card: white bg, 1px green border, radius 16; 54px avatar radius 8; 5 stars "Light Green" `rgb(177, 217, 35)`.
  - Image card: full-bleed photo, radius 18, 1px green border; bottom "BG Blur" layer `backdrop-filter: blur(30px)`, bg `rgba(0, 0, 0, 0.6)`, mask `linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 66.21621621621621%)`; white text. src(H): `` backdropFilter:`blur(30px)` ``

| # | Type | Name | Role | Quote | Image id |
|---|---|---|---|---|---|
| 1 | text | Sarah Miller | Graphic Designer | "I finally feel like myself again. The process was so simple and the support was real and human." | `xMwdb5LBrPZtQCp5NMJO3IgluIc.jpeg` 1280x1280 |
| 2 | image | Jason Thorne | High School Teacher | "The matching call was a game-changer. They paired me with someone who actually understands my daily stress." | `eDR2TLcxTKVYWU3MS0Dnbb6xMXk.png` 1200x1200 |
| 3 | text | Elena Rodriguez | Software Engineer | "I felt heard from the very first session. It’s a truly safe, private space where I can just be myself." | `FcqUay6xBlp0K3yN0mmX3CqQQ.png` 1280x1280 |
| 4 | image | Marcus Davis | Real Estate Agent | "The scheduling is so easy. I can get the help I need without the usual stress of waiting or booking." | `Ht2evThsZtSWE7j8QEWAtfVmv8.png` 1200x992 |
| 5 | text | Chloe Watson | University Student | "I’ve learned tools that I use every single day. My anxiety is finally manageable and I feel in control." | `DqfZCIzgbmZBVUbeGomX6hO6nQ.jpeg` 1280x1280 |
| 6 | image | Daniel Kim | CEO | "A warm, friendly team that actually cares. Every session feels like a step forward for my business and life." | `eBd6TDXiOQ1ystchRhVbR2eGIyk.png` 1200x1200 |
Evidence: src(H): `` EtQuZBLKo:`Sarah Miller` ``, src(H): `` PVV_GArpk:`Jason Thorne` ``, src(H): `` EtQuZBLKo:`Elena Rodriguez` ``, src(H): `` PVV_GArpk:`Marcus Davis` ``, src(H): `` EtQuZBLKo:`Chloe Watson` ``, src(H): `` PVV_GArpk:`Daniel Kim` ``.

---

## FAQ ("Everything You Need to Know")

- Pill "FAQs"; h2 text effect **Sl**, paragraph **Cl**; Button Green "Book An Appointment" → `/bookappointment`. src(H): `` className:`framer-1v65tqh`,effect:Sl ``
- Outer list container: bg `rgba(0, 0, 0, 0.1)`, radius 16, items 87px tall when closed, 8px gaps.
- Each question item: in-view, enter `{opacity:0, scale:.95, y:18}`, spring `{damping:58, stiffness:400, mass:1, delay:0}`, threshold .5, once.
  - src(H): `` un={opacity:0,rotate:0,rotateX:0,rotateY:0,scale:.95,skewX:0,skewY:0,x:0,y:18},dn={damping:58,delay:0,mass:1,stiffness:400,type:`spring`} ``
- **Open/closed** (Accordion component, variants Closed `hoKIeXjNS` / Opened `IIUzzr4ge`), transition spring `{damping:60, stiffness:500, mass:1}` for both the item and the list.
  - src(H): `` Gt={damping:60,delay:0,mass:1,stiffness:500,type:`spring`} ``
  - Icon: 22px green circle (radius 100) with 12px white plus (stroke width 3.5); open → plus rotates **45deg** (becomes x). src(H): `` "--pgex8v":3.5,rotate:0},variants:{IIUzzr4ge:{rotate:45}} ``
  - Answer opacity 0 → 1. src(H): `` style:{opacity:0},variants:{IIUzzr4ge:{opacity:1}} ``
  - Height: closed = answer is `position:absolute; bottom:-120px` inside an `overflow:hidden` card (clipped, contributes no height); open = answer `position:relative` and content gap 16 → 12. The height change is a Framer layout animation using the same spring (no explicit height keyframes). src(H): `` .framer-UUeUk.framer-v-1owdv6w .framer-1fej1i1 { bottom: unset; left: unset; position: relative; } ``, src(H): `` bottom: -120px; ``
  - Card: white bg, 1px border `rgb(128, 191, 65)`, radius 16, padding 24. Answer text width 90%, colour `rgba(0, 0, 0, 0.6)`.
- Behaviour: one open at a time. Tapping a closed item sets the list variant "Question N / Opened" (closes the others). Tapping the open item closes it locally (its own `setVariant(Closed)` after calling the list handler). Interpretation of the two handlers, from src(H): `` D(`IIUzzr4ge`)}),N=A(async(...e)=>{if(E({isPressed:!1}),v&&await v(...e)===!1)return!1; `` . Default: all closed.

| # | Question | Answer (exact) |
|---|---|---|
| 1 | How do I get started? | Just click "Say Hello" to book a free call. We’ll chat about your needs and find the right path for you. |
| 2 | Is my information private? | Absolutely. We use secure, encrypted platforms to ensure your sessions and data stay 100% confidential. |
| 3 | Can I choose my own therapist? | Yes. While we provide a recommendation based on your goals, the final choice is always yours. |
| 4 | Do you offer online sessions? | Yes, we offer flexible video sessions so you can get help from the comfort of your own home. |
| 5 | How long is each session? | Standard sessions typically last 45 to 50 minutes, depending on your personalized plan. |
| 6 | What if I’m not sure what I need? | That’s perfectly okay. Our initial consultation is designed to help you figure out exactly where to start. |
Evidence: src(H): `` qQefXa5XK:`How do I get started?` ``, src(H): `` qQefXa5XK:`Is my information private?` ``, src(H): `` qQefXa5XK:`Can I choose my own therapist?` ``, src(H): `` qQefXa5XK:`Do you offer online sessions?` ``, src(H): `` qQefXa5XK:`How long is each session?` ``, src(H): `` qQefXa5XK:`What if I’m not sure what I need?` ``, src(H): `` DR_6QqGeh:`Standard sessions typically last 45 to 50 minutes ``.

---

## Pricing ("Invest in Your Inner Peace")

- Pill "PRICING PLANS"; h2 text effect **gl**. src(H): `` VlRdrmD1h:`PRICING PLANS` ``
- Each plan card: in-view, enter `{opacity:0}` (no offset), spring `{damping:58, stiffness:340, mass:1, delay:.1}`, threshold .5, once.
  - src(H): `` Jr={opacity:0,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:0},Yr={damping:58,delay:.1,mass:1,stiffness:340,type:`spring`} ``
- **Toggle** ("Switcher"): pill white bg, 1px green border, radius 9999; active option bg `rgb(177, 217, 35)` radius 9999, inactive transparent; both labels `rgb(26, 26, 26)`. The active background swaps between the two option divs (no sliding knob element exists). Transition spring `{bounce:.2, delay:0, duration:.4}`.
  - src(H): `` qr={bounce:.2,delay:0,duration:.4,type:`spring`} ``
  - src(H): `` variants:{BkyQOmmhD:{backgroundColor:`rgba(0, 0, 0, 0)`},oXbmJYLTc:{backgroundColor:`rgba(0, 0, 0, 0)`}} ``
- Toggle handlers: Annually (desktop) → Desktop Yearly; Monthly (in Desktop Yearly) → Desktop Monthly; phone pair likewise. Source defect: Monthly in the default Desktop Monthly and in Phone Monthly calls `setVariant("HiItlVE00")`, a variant that does not exist. src(H): `` A=O(async(...e)=>{T(`HiItlVE00`)}) ``
- Card: outer bg `rgba(0, 0, 0, 0.1)` radius 16; top and bottom inner panels white, 1px green border, radius 12; User Circle icon; Tag pill (bg `rgb(26, 26, 26)`, white text, radius 999); price preset h3; period label Open Sauce Two 500, `-0.03em`, `rgba(0, 0, 0, 0.6)`; "Features included:" h6; 8 features with Check icon; Button Green "Contact Us" → `/contact`. No hover on cards. src(H): `` href:{webPageId:`Syt4egwDz`},implicitPathVariables:void 0}],children:e=> ``

| Card | Title | Tag | Monthly price / label | Desktop Annually price / label | Phone Annually price / label |
|---|---|---|---|---|---|
| 1 | Personal Growth | Basic | **$99** / Monthly | **$74** / **Year (Save 25%)** | **$74** / Monthly (label not changed in phone variant) |
| 2 | Complete Wellness | Popular | **$199** / Monthly | **$1,49** (typo in source, comma misplaced) / **Year (Save 25%)** | **$149** / Monthly |
Evidence: src(H): `` s6_tANu1L:`$99` ``, src(H): `` BkyQOmmhD:{s6_tANu1L:`$74`},oXbmJYLTc:{f5uJ_4xf8:`Year (Save 25%)`,s6_tANu1L:`$74`} ``, src(H): `` s6_tANu1L:`$199` ``, src(H): `` BkyQOmmhD:{s6_tANu1L:`$149`},oXbmJYLTc:{f5uJ_4xf8:`Year (Save 25%)`,s6_tANu1L:`$1,49`} ``. No separate discount badge exists; "(Save 25%)" is inside the period label.

Features (Feature 01 → 08):
- Card 1: 2 Private Video Sessions; Personal Wellness Map; Unlimited Chat Support; Daily Mindfulness Tools; Secure Patient Dashboard; Goal Tracking System; Access to Resource Library; Core hashtag research. src(H): `` HOxanmZ2q:`Core hashtag research` ``
- Card 2: 4 Private Video Sessions; Priority Therapist Matching; 24/7 Crisis Chat Support; Family & Partner Options; Guided Meditation Packs; Monthly Specialist Review; Advanced Habit Tracking; Early Access to Workshops. src(H): `` HOxanmZ2q:`Early Access to Workshops` ``
- Prop to slot map: mECAk92CH=01, tWZMaaFiL=02, PGuBHHl33=03, MeNXsCvHO=04, lES7mYiLv=05, GtbBSMoMV=06, LHNCWrsfC=07, HOxanmZ2q=08 (src(H): `` title:`Feature 08`,type:V.String} `` region of the Pricing Card property controls).
- Phone: Home sets the wrapper to Phone - Monthly (`cOaus7Opd`), cards stacked full width. src(H): `` QQYKvKsXh:{variant:Q(`cOaus7Opd`)} ``

---

## Comparison ("MindCare vs. Traditional Platforms")

- Section rendered only when not on phone (`hidden-1wczqsf` class + render guard). src(H): `` le=()=>!ul()||S!==`QQYKvKsXh` ``
- Section container and header container: in-view, enter `{opacity:0, y:40}`, tween `duration 1, ease [0.22, 1, 0.36, 1], delay 0`, threshold 0, once; exit state `{opacity:0, y:40}` with the same tween.
  - src(H): `` El={delay:0,duration:1,ease:[.22,1,.36,1],type:`tween`} ``
- Each row ("Content For Comparison"): its own in-view, same values (enter y 40, tween 1 s, ease `[.22,1,.36,1]`, threshold 0, once). src(H): `` Na={delay:0,duration:1,ease:[.22,1,.36,1],type:`tween`} ``
- Header columns: "Plan Features" / "MindCare (Ours)" / "Traditional Platforms", h5 white. Row: 1px green border with top width 0; middle column Inter SemiBold 20px `-0.03em` line-height 1.4em centred; side columns preset `1jhtxer`. src(H): `` "--framer-font-size":`20px`,"--framer-font-weight":`600` ``

| Row | Feature | MindCare (Ours) | Traditional Platforms |
|---|---|---|---|
| 1 | Matching Process | Personal human touch | Algorithmic & cold |
| 2 | Wait Times | Matches in 24 hours | 1–2 weeks |
| 3 | First Impression | Warm & welcoming | Clinical & sterile |
| 4 | Therapist Choice | You choose your fit | Often assigned to you |
| 5 | Care Approach | Fully personalized map | One-size-fits-all |
| 6 | Crisis Support | 24/7 Priority chat | Standard email only |
| 7 | Daily Tools | Custom habit trackers | Generic meditation |
| 8 | Scheduling | One-click flexibility | Rigid & difficult |
| 9 | Hidden Fees | 100% Transparent pricing | Common "extra" costs |
Evidence: src(H): `` LXkFJ1hby:`Matching Process` ``, src(H): `` SfBlDsz3U:`Common "extra" costs` ``. Row 2 uses an en dash: src(H): `` SfBlDsz3U:`1–2 weeks` ``.

---

## Team ("Meet Your Support Circle")

- Pill "Our Specialized Therapists"; h2 text effect **gl**.
- Each card: in-view, enter `{opacity:0}`, spring `{damping:58, stiffness:340, mass:1, delay:.1}`, threshold .5, once. src(H): `` Ol={damping:58,delay:.1,mass:1,stiffness:340,type:`spring`} ``
- Card: bg `rgb(251, 253, 232)`, 1px green border, radius 16; 100px avatar radius 999 with green border; white text panel radius 14; 3 social buttons.
- **Social button** (34x34, white bg, green border, radius 999, `overflow:hidden`, opens in new tab): hover slides the icon up out (`top:-18px`) and a second copy up from `bottom:-18px`; spring `{damping:42, stiffness:400, mass:1}`. Icon 18px (copy 16px).
  - src(H): `` Ei={damping:42,delay:0,mass:1,stiffness:400,type:`spring`} ``
  - src(H): `` .framer-pmXzh.framer-v-1lh95t3.hover .framer-1lyj0me { left: calc(50.00000000000002% - 18px / 2); position: absolute; top: -18px; z-index: 1; } ``
  - src(H): `` openInNewTab:!0,scopeId:`coYYNjbw_` ``
- Social links on every card: Instagram `https://www.instagram.com/` (icon `L7SGjy2tJDHzxbH5osiaX8X42o.svg`), LinkedIn `https://www.linkedin.com/` (icon `NurTX5rEj1oJz9tsZ4wKttyOtFY.svg`), X `https://x.com/` (icon `RywPI06OWOwKu7MD3nDY5EHCiD0.svg`). src(H): `` gSQhfwKMy:`https://www.instagram.com/` ``, src(H): `` v33MYobXn:`https://www.linkedin.com/` ``, src(H): `` lIU_xQp1b:`https://x.com/` ``

| # | Name | Degree | Avatar id |
|---|---|---|---|
| 1 | Dr. Arlo Sterling | PhD in Clinical Psychology | `5OpGupNTYTIRUmzkUgHkqvT8YAo.png` 1200x992 |
| 2 | Julian Thorne | MA in Counseling Psychology | `eBd6TDXiOQ1ystchRhVbR2eGIyk.png` 1200x1200 |
| 3 | Dr. Sarah Chen | PsyD (Doctor of Psychology) | `Ht2evThsZtSWE7j8QEWAtfVmv8.png` 1200x992 |
| 4 | Dr. Rajesh Patel | MS in Mental Health Counseling | `eDR2TLcxTKVYWU3MS0Dnbb6xMXk.png` 1200x1200 |
| 5 | Elena Vance | MEd in Counseling | `hH6fIpAlE5CVqtSips7a52Wr9rw.png` 1200x1200 |
| 6 | Dr. Robert Hales | PhD in Neuropsychology | `dlhgx3fMLQZlK7XF8F8pg5OGE.png` 1200x1200 |
Evidence: src(H): `` Nln1FMQS5:`Dr. Arlo Sterling` ``, src(H): `` Nln1FMQS5:`Dr. Robert Hales` ``. All avatars share alt "Ou Specialized Theropist Avatar Image" (typo in source).

---

## Contact ("We’re Here to Listen")

- Pill "GET IN TOUCH"; h2 text effect **gl**.
- **On-load appear (optimized; fires at page load even though the section is far below the fold)** on three nested layers: Row, Right (image), Form+Title. initial `{opacity:.001, y:170}`, animate `{opacity:1, y:0}`, spring `{damping:27, stiffness:121, mass:.3, delay:.5}`.
  - src(H): `` kl={opacity:1,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,transition:{damping:27,delay:.5,mass:.3,stiffness:121,type:`spring`} ``
  - src(H): `` Al={opacity:.001,rotate:0,rotateX:0,rotateY:0,scale:1,skewX:0,skewY:0,x:0,y:170} ``
  - src(X): `` "16t8e6m":{"default":{"initial":{"opacity":0.001 ``
- Image: `jdh9owhZuwKyPTU04K6qdsw4eo.png` 1024x1024, alt "Contact Us Illustration Image". src(H): `` images/jdh9owhZuwKyPTU04K6qdsw4eo.png?width=1024&height=1024 ``
- Form fields: Name (`text`, required, placeholder "Your Name Here"), Email (`email`, required, "example@company.com"), Message (`textarea`, optional, "Type here..."). src(H): `` inputName:`Name`,placeholder:`Your Name Here`,required:!0,type:`text` ``
- Submit = Form Button, variant mapped to form state: pending → Loading, success → Success, error → Error, else Default. src(H): `` variant:jl(e,{error:`CTdZGXHk7`,pending:`g0KUMFUN_`,success:`MjJfdAixd`} ``
  - Default: bg `rgb(177, 217, 35)`, height 50, min-width 100, padding `0 16px`, label "Submit" `rgb(26, 26, 26)`; hover = text roll (copy 1 to `top:-40px`, copy 2 from `bottom:-40px`); pressed `filter: brightness(0.85)`. Spring `{damping:48, stiffness:400, mass:1}`. src(N): `` L={damping:48,delay:0,mass:1,stiffness:400,type:`spring`} ``, src(N): `` .framer-dar5B.framer-v-oy3wtt.hover .framer-sqq75r { left: 50%; position: absolute; top: -40px; z-index: 1; } ``
  - Loading: `brightness(0.9)`, conic-gradient spinner masked by `pGiXYozQ3mE4cilNOItfe2L2fUA.svg` (20x20), rotate 0 → 360, tween 1 s ease `[0,0,1,1]`, loop, repeatDelay 0. src(N): `` z={delay:0,duration:1,ease:[0,0,1,1],type:`tween`},B={opacity:1,rotate:360 ``
  - Success: label "Form Submitted!", `brightness(0.9)`. Error: bg `rgba(255, 34, 68, 0.15)`, label "Something went wrong" red. Disabled variant: opacity .5.
- Form endpoint: NOT FOUND. The SSR form is `<form class="framer-xadx8e" method="post" data-framer-form="">` with no `action` (src(X): `` <form class="framer-xadx8e" method="post" ``); Framer posts it through its runtime, which was not traced.

---

## Footer (layout template)

- No entrance animation. Container bg `rgb(33, 44, 7)`, radius 20; bottom bar white, radius 999 (phone 16).
- Logo → `/`. Text "A high-converting template designed for agency success and growth." Button Green "Contact Us" → `/contact`. src(T): `` awnhvPS2V:`Contact Us`,height:`100%`,id:`i2xmho2g9` ``
- **Footer link hover** (text roll, label `rgba(255, 255, 255, 0.8)` → hovered copy `rgb(255, 255, 255)`; copy 1 to `top:-28px`, copy 2 from `bottom:-28px`), spring `{damping:50, stiffness:400, mass:1}`.
  - src(T): `` rn={damping:50,delay:0,mass:1,stiffness:400,type:`spring`} ``
  - src(T): `` .framer-UQb5B.framer-v-1cfpasr.hover .framer-1keglot { left: 43%; position: absolute; top: -28px; z-index: 1; } ``
- **Info link hover** (icon in 38px-radius `rgb(177, 217, 35)` chip rolls up 16px and the text rolls up 22px; text `rgba(255, 255, 255, 0.8)` → `rgb(255, 255, 255)`), spring `{damping:50, stiffness:400, mass:1}`, opens in new tab.
  - src(T): `` St={damping:50,delay:0,mass:1,stiffness:400,type:`spring`} ``
  - src(T): `` .framer-3G7Gx.framer-v-xsvvbr.hover .framer-3bednj { ``
- **Crafted by hover**: avatar scale 1 → 1.4, "Crafted By" `rgba(0, 0, 0, 0.6)` → `rgb(26, 26, 26)`, name → `rgba(0, 0, 0, 0.6)`, order of children reshuffles; tween `duration .5, ease [0.96, -0.02, 0.38, 1.01]`.
  - src(T): `` Lt={delay:0,duration:.5,ease:[.96,-.02,.38,1.01],type:`tween`} ``
  - src(T): `` variants:{"M3aIGeCrG-hover":{scale:1.4}} ``

| Column | Label | Target | New tab | Evidence |
|---|---|---|---|---|
| Links | Home | `/` | no | src(T): `` JoJW3a37N:`Home` `` |
| Links | About | `/#about` | no | src(T): `` JoJW3a37N:`About` `` |
| Links | Services | `/#service` | no | src(T): `` JoJW3a37N:`Services` `` |
| Links | Pricing | `/#pricing` | no | src(T): `` JoJW3a37N:`Pricing` `` |
| Socials | Instagram | `instagram.com` (as written, no scheme) | yes | src(T): `` ZvN8v3wYu:`instagram.com` `` |
| Socials | Twitter | `x.com` | yes | src(T): `` ZvN8v3wYu:`x.com` `` |
| Socials | Linkedin | `linkedin.com` | yes | src(T): `` ZvN8v3wYu:`linkedin.com` `` |
| Socials | Dribbble | `dribbble.com` | yes | src(T): `` ZvN8v3wYu:`dribbble.com` `` |
| Other info: | test@gmail.com (Envelope icon) | `mailto:test@gmail.com` | yes | src(T): `` gFUhnwniW:`mailto:test@gmail.com` `` |
| Other info: | +123 456 000 (Phone Call icon) | `tel:+123 456 000` | yes | src(T): `` gFUhnwniW:`tel:+123 456 000` `` |
| Other info: | California, USA (Map Pin icon) | `https://www.google.com/maps` | yes | src(T): `` gFUhnwniW:`https://www.google.com/maps` `` |
| Bottom | Crafted By Anayatul Islam (avatar `XymqDyW7WbDQW0rljE4UEjEy4o.png` 180x180) | `https://x.com/anayatul_islam` | yes | src(T): `` KPKntq0BL:`https://x.com/anayatul_islam` `` |
- Copyright: "©2026 MindCare" (© in `rgb(33, 37, 48)`). src(T): `` children:`©`}) ``

**Template-only overlays (not MindCare content, likely dropped in the rebuild)**: "Use for free" remix badge → `https://framer.link/F6IU2Lc`, appears on load after 2 s (initial `{opacity:.001, y:50}`, spring `{damping:50, stiffness:300, mass:1, delay:2}`); Framer badge `n0ccwk`. src(T): `` MG5zqYWOr:`https://framer.link/F6IU2Lc` ``, src(X): `` "1hk5kn":{"default":{"initial":{"opacity":0.001 ``

---

## Shared text effects (Framer text "appear" effect, per token)

| Name | Used on | Trigger | Token | Effect (from) | Transition | Start delay | Evidence |
|---|---|---|---|---|---|---|---|
| gl | h2/h3 of About, Services, Why Choose Us, Process, Pricing, Team, Contact | in view, threshold .5, no repeat | word | `filter: blur(3px)`, opacity .001, y 10 | spring `{bounce:0, delay:.075, duration:.7}` | 0 | src(H): `` gl={effect:{filter:`blur(3px)`,opacity:.001,rotate:0,scale:1,skewX:0,skewY:0,x:0,y:10},repeat:!1,startDelay:0,threshold:.5,tokenization:`word` `` |
| Sl | h2 of Testimonials and FAQ | on mount | word | opacity .001, y 7 | spring `{damping:48, stiffness:400, mass:1, delay:.05}` | .1 s | src(H): `` startDelay:.1,tokenization:`word`,transition:{damping:48,delay:.05,mass:1,stiffness:400,type:`spring`},trigger:`onMount` `` |
| Cl | intro paragraph of Testimonials and FAQ | on mount | line | opacity .001, y 10 | spring `{damping:52, stiffness:340, mass:1, delay:.05}` | .2 s | src(H): `` startDelay:.2,tokenization:`line`,transition:{damping:52,delay:.05,mass:1,stiffness:340,type:`spring`},trigger:`onMount` `` |

Whether `transition.delay` is the per-token stagger (vs. a one-off delay) is decided inside the Framer runtime and was not traced: treat as unverified.

---

## Image slot → local file map

Local folder: `D:\exporter\exports\mindcare.framer.media\assets\images\` (and `assets\svg\`). Several ids have more than one local file: they are different `scale-down-to` sizes of the same image; pick the largest file.

| Image id | Used in | Local file(s) |
|---|---|---|
| uWbrkJklmmI1suGaVgdLkTJU | Hero slide 1, Tab Individual | `uWbrkJklmmI1suGaVgdLkTJU-788487.png`, `-f87f09.png` |
| ojRx6BcEhAWBmXGkIDf6U0egVE | Hero slide 2, Tab Couples | `ojRx6BcEhAWBmXGkIDf6U0egVE-0abee3.png`, `-3ce772.png`, `-a76d16.png` |
| iN4h18XW0RkJ8UPsFWa9pZ4 | Hero slide 3, Tab Teen | `iN4h18XW0RkJ8UPsFWa9pZ4-078979.png`, `-3304d2.png`, `-95b59a.png` |
| cDCilnFA9aQyq3FlJt48LCzrMA | Hero slide 4, Tab Family | `cDCilnFA9aQyq3FlJt48LCzrMA-496f8d.png`, `-4a4f93.png` |
| s8UyoDqBjGzguUvxjWA579xUI | About image | `s8UyoDqBjGzguUvxjWA579xUI-200453.png`, `-ad380b.png`, `-c67cf3.png` |
| 20vELDR4FFjfgOJCsY4RQ460ok | Tab Mindful | NOT FOUND locally (searched `find . -name "*20vELDR4FFjfgOJCsY4RQ460ok*"`) |
| dtZiDBwEO2HmsM9c5BvhgKQiDE | Tab Workplace | NOT FOUND locally |
| zJCH48wqjXuIQiQ2EZyiHIJEkw | Why Choose Us: Expert Doctors | `zJCH48wqjXuIQiQ2EZyiHIJEkw-874291.png`, `-a6f469.png`, `-eff5fb.png` |
| tqNaSn6pz3xWDbLJIAR6Z2r0xo | Why: 100% Private | NOT FOUND locally |
| FI1WSUVje1GWGO3mDpQaZBVheE | Why: Flexible Care | NOT FOUND locally |
| zkQe8OIS29nyD51qE3RkKg3wNpo | Why: Custom Therapy | NOT FOUND locally |
| YQFFq4n0pbtAg7oXfEq7PYkyqV4 | Why: Easy Scheduling | NOT FOUND locally |
| IqnaIxrwBsdim2mzh5bT0v0SqmY | Why: Care for Everyone | NOT FOUND locally |
| qtwW65fXKpE3TTxYnTYLgFZj28 | Process 1 | `qtwW65fXKpE3TTxYnTYLgFZj28-4e3504.png`, `-91c484.png` |
| 0dVTYdRWESrUiCFBJmlS5MDHLFE | Process 2 | `0dVTYdRWESrUiCFBJmlS5MDHLFE-e4bb44.png`, `-f8c55e.png` |
| Rnn1xmENda17LzszLqm815W4xZo | Process 3 | `Rnn1xmENda17LzszLqm815W4xZo-4c7e59.png`, `-6e9457.png` |
| xMwdb5LBrPZtQCp5NMJO3IgluIc | Testimonial 1 | `xMwdb5LBrPZtQCp5NMJO3IgluIc-55696d.jpeg`, `-9113a8.jpeg`, `-c6d7e3.jpeg` |
| eDR2TLcxTKVYWU3MS0Dnbb6xMXk | Testimonial 2, Team 4 | `eDR2TLcxTKVYWU3MS0Dnbb6xMXk-4893d3.png`, `-80287a.png`, `-ae5715.png` |
| FcqUay6xBlp0K3yN0mmX3CqQQ | Testimonial 3 | `FcqUay6xBlp0K3yN0mmX3CqQQ-5d50db.png`, `-a99353.png`, `-d22bf9.png` |
| Ht2evThsZtSWE7j8QEWAtfVmv8 | Testimonial 4, Team 3 | `Ht2evThsZtSWE7j8QEWAtfVmv8-1b35e4.png`, `-26af24.png`, `-ac0402.png` |
| DqfZCIzgbmZBVUbeGomX6hO6nQ | Testimonial 5 | `DqfZCIzgbmZBVUbeGomX6hO6nQ-490cb0.jpeg`, `-91000c.jpeg`, `-b2856b.jpeg` |
| eBd6TDXiOQ1ystchRhVbR2eGIyk | Testimonial 6, Team 2 | `eBd6TDXiOQ1ystchRhVbR2eGIyk-592ebc.png`, `-6775ef.png`, `-a8ba60.png` |
| 5OpGupNTYTIRUmzkUgHkqvT8YAo | Team 1 | `5OpGupNTYTIRUmzkUgHkqvT8YAo-78ee8f.png`, `-7fa5b4.png`, `-9b3ed9.png` |
| hH6fIpAlE5CVqtSips7a52Wr9rw | Team 5 | `hH6fIpAlE5CVqtSips7a52Wr9rw-6e2c2a.png`, `-8b135c.png`, `-e25c17.png` |
| dlhgx3fMLQZlK7XF8F8pg5OGE | Team 6 | `dlhgx3fMLQZlK7XF8F8pg5OGE-084d6f.png`, `-c35fa7.png`, `-cfb42c.png` |
| jdh9owhZuwKyPTU04K6qdsw4eo | Contact image | `jdh9owhZuwKyPTU04K6qdsw4eo-62bf57.png`, `-b87981.png` |
| XymqDyW7WbDQW0rljE4UEjEy4o | Footer "Crafted by" avatar | `XymqDyW7WbDQW0rljE4UEjEy4o-a16ebe.png` |
| PX4cvjuTKMFL8YUJD8loQOxyFz4 | Logo (nav + footer) | `assets\svg\PX4cvjuTKMFL8YUJD8loQOxyFz4-916c7f.svg` |
| L7SGjy2tJDHzxbH5osiaX8X42o | Team social: Instagram | `assets\svg\L7SGjy2tJDHzxbH5osiaX8X42o-74093d.svg` |
| NurTX5rEj1oJz9tsZ4wKttyOtFY | Team social: LinkedIn | `assets\svg\NurTX5rEj1oJz9tsZ4wKttyOtFY-c86042.svg` |
| RywPI06OWOwKu7MD3nDY5EHCiD0 | Team social: X | `assets\svg\RywPI06OWOwKu7MD3nDY5EHCiD0-fcf5de.svg` |
| pGiXYozQ3mE4cilNOItfe2L2fUA | Form spinner mask | NOT FOUND locally |
| UrL3MhOTRiPiluAQoN0CIAVvqfk, 0Y8gocbZLbKVU2ZUCBny1K7kY | apple-touch-icon / favicon `<link>` in index.html, not in the page body | `UrL3MhOTRiPiluAQoN0CIAVvqfk-7ea6b8.png`, `0Y8gocbZLbKVU2ZUCBny1K7kY-d6f484.png` |
| mBgPf9ZdMgpJ2T51V60eU1IKE | not referenced in H, T or index.html | `mBgPf9ZdMgpJ2T51V60eU1IKE-882277.jpg`, `-ca35f4.jpg` |

Missing locally (8 images + spinner mask) can be fetched from `https://framerusercontent.com/images/<id>.png` (URLs are in H); the download was not attempted here.

---

## NOT FOUND (with the searches tried)

1. Viewport rule behind the nav "On Scroll" switch (`__framer__targets`, threshold 0): read T's Template; the evaluation code is in the Framer runtime (F) and was not traced.
2. Contact form submit endpoint / action URL: SSR `<form method="post">` has no action; grepped H for `action`, found only the `FormContainer` (`R`) wrapper.
3. Whether text-effect `transition.delay` is a per-token stagger: values extracted, semantics live in F, not traced.
4. Local copies of 7 images (`20vELDR4FFjfgOJCsY4RQ460ok`, `dtZiDBwEO2HmsM9c5BvhgKQiDE`, `tqNaSn6pz3xWDbLJIAR6Z2r0xo`, `FI1WSUVje1GWGO3mDpQaZBVheE`, `zkQe8OIS29nyD51qE3RkKg3wNpo`, `YQFFq4n0pbtAg7oXfEq7PYkyqV4`, `IqnaIxrwBsdim2mzh5bT0v0SqmY`) and the spinner mask `pGiXYozQ3mE4cilNOItfe2L2fUA`: `find D:\exporter\exports\mindcare.framer.media -name "*<id>*"` returned nothing.
5. Marquee/ticker: none on the home page (no `Ticker`/marquee component in H; grep `displayName` lists 36 components, none a ticker).
6. Hero thumbnail click/hover behaviour: none exists (no `onTap`, `enabledGestures` or hover CSS in the Image component).
7. Card hovers for Process, Testimonial, Pricing, Team cards and tab links: none exist in source (only Class Card, Social, Button, Nav link, Footer link, Info link, Crafted-by and Form Button have hover).

## Source defects worth deciding on (reproduce or fix)

- Desktop annual price for Complete Wellness is `$1,49` (phone annual is `$149`).
- Phone annual state keeps the label "Monthly".
- Pricing "Monthly" option in the default state targets the missing variant `HiItlVE00`.
- Family tab lists "Divorce/Separation support" twice.
- Couples subtitle has a double space ("for a  partnership.").
- Process intro says "four easy, guided steps" with 3 steps shown.
- Tablet Tabs appear target opacity is 0.8.
