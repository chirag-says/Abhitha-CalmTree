# MindCare: shared JS audit (Framer modules)

Source dir (read-only): `D:\exporter\exports\mindcare.framer.media\_cdn\framerusercontent.com\sites\7nQ2v2SucNeFpVKjObrIU1\`
Method: grep/node slicing of minified files, nothing executed. Every value below carries a grep-able snippet from the named file.
Abbreviations: `TD` = `toplevel-deps.BOizc8uX.mjs`, `FR` = `framer.vQqBepU6.mjs`, `CP` = `sxm-XJCC…BAsaXVk0.mjs` (/contact), `BA` = `h9GdfzE7…BYgezRdX.mjs` (/bookappointment), `HM` = `DPIrrb-3Ls…C1z8g67U.mjs` (home, 405 KB, read only for its form).

## 0. Scope correction: where nav and footer live

The brief assumed `toplevel-deps.*.mjs` is a library. It is not: it holds the site's own shared components (Navbar, Footer, Button, Nav link, Footer link, Info link, Hamburger Icon, Logo, icons, text presets, the page Template). I audited those component segments in TD because the nav, footer, buttons and mobile menu exist nowhere else. React/Motion code is in `react.*`/`motion.*` and was not audited.
Evidence: `grep -oE 'displayName=\`[^\`]+\`' TD` returns Button, Footer, Footer link, Hamburger Icon, Info link, Logo, Nav link, Navbar, Template, Map Pin, Phone Call, Envelope Simple, Created by Anayatul Islam, Buy Template - Light.

## 1. Component map

| Module | Component (displayName) | Variants (title → id) | Used on |
|---|---|---|---|
| `NTmL4gnlc.HtTYC8p4.mjs` | Form Button | Default `p_H3HEEL2`, Loading `g0KUMFUN_`, Disabled `iOSEIEdJH`, Success `MjJfdAixd`, Error `CTdZGXHk7`; gestures hover+pressed on Default only | all 3 forms |
| `WoSbgDKSk.CZoCBJtG.mjs` | Section Title (+ internal icon "Leaf") | one variant `LULktQLHW` ("Variant 1") | home, /contact ("GET IN TOUCH") |
| `tgMwHdv9D.aI5tb6Wq.mjs` | text style preset `framer-styles-preset-1exvcw0` (h5, Playfair) | — | home, /bookappointment labels |
| `shared-lib.C5w28a3S.mjs` | text style preset `framer-styles-preset-flsp60` (h1, Playfair) | — | all pages |
| `EyazweTxT / Syt4egwDz / augiA20Il` | page metadata (title, description, breakpoints, section ids) | — | book / contact / home |
| `PX9hIOIVM.BAjOuJYW.mjs` | Badge ("Made in Framer" free-plan badge, href https://www.framer.com) | `HK2sXlagE` "Light" | lazy, all pages |
| CP | Socials Button | x `n7zsoIRYB`, Linkedin `iIqN2bYLw`, Instagram `WYBAjQNb8`, Facebook `ZnRULRIVV`, X/Linkedin/Instagram/Facebook Mobile `imirKfvV5`/`ylhOndIw7`/`ZqfZ4t2pc`/`kJxqGnuc4` | /contact |
| CP | Page (/contact) | Desktop `n2hsgcQiy`, Tablet `AF9s9gbLE`, Phone `jyyYQrIy8` | /contact |
| BA | Contact (/bookappointment page) | Desktop `uzTAHa4tJ`, Tablet `aMq682ncM`, Phone `FuQLRQf2W` | /bookappointment |
| TD | Navbar | Desktop `cMu5GhxrY`, Tablet `JOeUASq7Y`, Mobile Close `Xeqynb19G`, Mobile Open `VrXCln9TG`, On Scroll `i_qXLJtPy` | all |
| TD | Hamburger Icon | Menu `w6wvwRMqK`, Close `SxcBFzaPJ` | Navbar (mobile) |
| TD | Nav link | `smryvZAFV` + hover | Navbar |
| TD | Button | Green `QORTN2_wJ` (default), Black `GzWRAeqLd`, White `XFQh6wki7`; hover on all 3 | Navbar, Footer, pages |
| TD | Logo | `ZaDv32lfH` | Navbar, Footer |
| TD | Footer | Desktop `M6RVCMx33`, Tablet `b0aQq4VHD`, Phone `D7HPixfY_` | all |
| TD | Footer link | Desktop/Tablet `B0RG5S9Zh` (hover), Phone `W1vLRQPHv` (no hover) | Footer |
| TD | Info link | Desktop `hiZnucJW7` (hover), Mobile `ymJBo2Pu_` (no hover) | Footer "Other info" |
| TD | Created by Anayatul Islam | Desktop `M3aIGeCrG` (hover), Phone `Qibeh7BWq` | Footer bottom bar |
| TD | Envelope Simple `Re`, Phone Call `Ae`, Map Pin `Se` (24px stroke icons) | — | Footer, /contact |
| TD | Template (layout wrapping every page) | Desktop `piFnjSjdp`, Tablet `NcVXOXzXa`, Phone `eN3WbByBw` | all |
| TD | Buy Template - Light ("Use for free" floating link) | `kk64WpXa8` + hover | Template, all pages |

Route ids (from `script_main.DA5SmYAO.mjs` `path:` + page modules): `augiA20Il` = `/`, `Syt4egwDz` = `/contact`, `EyazweTxT` = `/bookappointment`, `JUhTx7mWm` = `/404`.
Home section anchors (`augiA20Il.CCdXL2e2.mjs`): `elements:{I74P6bBs4:\`home\`,isAB2FZT8:\`service\`,N5ChDGr3A:\`about\`,SXzFwwfME:\`pricing\`}`.
Breakpoints (all pages): `(min-width: 1200px)` / `(min-width: 810px) and (max-width: 1199.98px)` / `(max-width: 809.98px)`.

Page meta:
- /: title `Home - MindCare — Your Path to Emotional Balance & Wellness`; description `Experience a more human approach to mental health. Connect with expert therapists and access personalized tools designed to help you thrive daily.` (augiA20Il)
- /contact: `Contact Us - Get in Touch — We’re Here to Listen`; `Have a question or need guidance? Reach out to our supportive team anytime. We’re dedicated to providing the answers and care you deserve.` (Syt4egwDz)
- /bookappointment: `Book Appointment - Begin Your Journey — Schedule a Session`; `Take the first step toward a better you. Choose your preferred specialist and find a time that fits your life. Your path to healing starts here.` (EyazweTxT)
- all: `robots:\`max-image-preview:large\``, `viewport:\`width=device-width\``.

## 2. Template (page layout: nav + footer placement, page-level animations), TD

- Page background: `:root body { background: var(--token-a83649a1-…, rgb(251, 253, 232)); }` (`$r,{value:\`:root body { background`). /contact and /bookappointment override: `html body { background: var(--token-7d46519b-…, rgb(255, 255, 255)); }` (CP and BA, `value:\`html body { background`).
- Navbar wrapper: `.framer-1oqcc1n-container { … max-width: 1200px; order: -1000; position: sticky; top: 20px; … z-index: 10; }`. Phone: `.framer-1oqcc1n-container { left: 50%; position: var(--framer-canvas-fixed-position, fixed); width: 96%; }` + `transformTemplate:Wr` = `translateX(-50%)`, override `width:\`min(95.8974vw, 1200px)\`,y:20`.
- Navbar appear on page load: initial `Hr={opacity:.001,…,x:0,y:-150}`, animate `Vr={opacity:1,…,transition:{bounce:.2,delay:0,duration:1,type:\`spring\`},x:0,y:0}`. Trigger: mount (`data-framer-appear-id":\`1oqcc1n\``).
- Navbar variant per breakpoint: Desktop → `cMu5GhxrY`, Tablet → `variant:Ur(\`JOeUASq7Y\`)`, Phone → `variant:Ur(\`Xeqynb19G\`)` (Mobile Close) with `__framer__variantAppearEffectEnabled:void 0`.
- Navbar "On Scroll" variant: `__framer__animateOnce:!1,__framer__targets:[{ref:h,target:\`i_qXLJtPy\`}],__framer__threshold:0`. `h` is the `scrollSection` prop; `script_main.DA5SmYAO.mjs` passes it only on home: `rVXuyaiQ0:{href:{hash:\`:I74P6bBs4\`,webPageId:\`augiA20Il\`},refKey:!0}` and `rVXuyaiQ0:void 0` for EyazweTxT/JUhTx7mWm/Syt4egwDz. Runtime math (FR `function xl(`, `function Np(`, `Gy=1`): trigger start = top of `#home` − 1px; ranges are clamped, so once past that point the variant stays On Scroll until the user scrolls back above it. `#home` (`framer-1j8taa1`) sits at y=64 in `home-1440.json`, so the switch happens at scrollY ≈ 63px. Not verified in a browser.
- Footer: `.framer-19pyyj2-container { flex: none; height: auto; order: 1002; position: relative; width: 100%; }`; variant Desktop `M6RVCMx33`, Tablet `variant:Ur(\`b0aQq4VHD\`)`, Phone `variant:Ur(\`D7HPixfY_\`)`.
- "Template Remix Link" ("Use for free", href `https://framer.link/F6IU2Lc`, new tab): fixed `bottom: calc(calc(100% - min(var(--framer-viewport-height, 100%), 100%)) + 62px)`, `right: 20px`, 142×36, z 10. Appear: initial `Kr={opacity:.001,…,y:50}`, animate `Gr={…transition:{damping:50,delay:2,mass:1,stiffness:300,type:\`spring\`}}`. This is the template seller's marketing link; whether to keep it is the owner's call.

## 3. Navbar, TD (`Ar.displayName=\`Navbar\``)

Structure: `nav` > "Menu Container Wrapper" (`framer-knmljj`) > ["Logo+ Hamburger Icon" (`framer-12qnh9c`) > Logo, Hamburger] + ["Menu List + Button" (`framer-1b5vha8`) > "Navlinks" (`framer-1ei3uzd`, 4 Nav links) + "Button wrapper" (`framer-pdhjvf`, Button "Contact Us")].

Values:
- Wrapper bg: `backgroundColor:\`var(--token-d5f064ce-6cbf-479c-987d-075d6c8e7e2a, rgb(33, 44, 7))\``; radius 12 (`borderBottomLeftRadius:12,…`), On Scroll radius 64 (`i_qXLJtPy:{borderBottomLeftRadius:64`).
- nav radius: 0 base and On Scroll; 12 in Mobile Open/Close (`VrXCln9TG:{borderBottomLeftRadius:12`).
- Desktop CSS: `.framer-1un4xv8 { … padding: 0px 40px 0px 40px; … width: 1200px; }`, `.framer-knmljj { … max-width: 1200px; … padding: 12px 20px 12px 20px; }`, `.framer-1ei3uzd { … gap: 22px; … justify-content: center; }`, `.framer-1b5vha8 { … justify-content: space-between; }`, logo `.framer-12ezwt8-container { aspect-ratio: 3.125 / 1; … height: …34px; … width: 106px; }`, height default 64 (`Ar.defaultProps={height:64,width:1200}`).
- Tablet: `.framer-v-1fsmj35.framer-1un4xv8 { padding: 0px 20px 0px 20px; width: 810px; }`.
- On Scroll: `.framer-v-51q67j.framer-1un4xv8 { padding: 0px 20px 0px 20px; width: 700px; }`, `.framer-v-51q67j .framer-knmljj { padding: 8px 8px 8px 24px; }`.
- Mobile Close: `.framer-v-d4ohur.framer-1un4xv8 { padding: 0px 8px 0px 8px; width: 390px; }`; `.framer-knmljj { flex-direction: column; }`; `.framer-12qnh9c { gap: unset; justify-content: space-between; width: 100%; }`.
- Mobile Open: `.framer-v-6y5sa6.framer-1un4xv8 { padding: 12px 40px 12px 40px; width: 390px; }`, `.framer-v-6y5sa6 .framer-1b5vha8 { cursor: pointer; flex: none; flex-direction: column; gap: 40px; justify-content: center; padding: 20px 0px 20px 0px; width: 100%; }`, `.framer-v-6y5sa6 .framer-1ei3uzd { flex: none; flex-direction: column; gap: 20px; width: 100%; }`.
- Logo image: `src:\`https://framerusercontent.com/images/PX4cvjuTKMFL8YUJD8loQOxyFz4.svg?width=340&height=80\`` (local copy NOT FOUND in `assets/images`, searched prefix `PX4cvjuTKMFL8YUJD8loQOxyFz4`).
- Transitions: base `br={damping:60,delay:0,mass:1,stiffness:400,type:\`spring\`}`; while Mobile Open `Sr={bounce:.2,delay:0,duration:.2,type:\`spring\`}`; while Mobile Close `xr={damping:40,delay:0,mass:1,stiffness:400,type:\`spring\`}` (`$({VrXCln9TG:{value:Sr},Xeqynb19G:{value:xr}}`).
- Hrefs: Logo → `/` (`webPageId:\`augiA20Il\``); Home → `/`; About → `/#about` (`hash:\`:N5ChDGr3A\``); Services → `/#service` (`:isAB2FZT8`); Pricing → `/#pricing` (`:SXzFwwfME`); Contact Us → `/contact` (`webPageId:\`Syt4egwDz\``). Rendered: `href="./#about"` etc. Nav links and Button use `smoothScroll:!0`, `openInNewTab:!1`.

### 3a. Mobile menu behaviour (Navbar + Hamburger)

- Hamburger renders only in Mobile Close/Open: `U=()=>!![\`Xeqynb19G\`,\`VrXCln9TG\`].includes(_)`. Menu list renders in every variant except Mobile Close: `G=()=>_!==\`Xeqynb19G\`` (conditional mount; no enter/exit keyframes are defined, so the list appears by mount plus Framer layout animation under the `Sr` spring; nodes carry `layoutId`/`layoutDependency`).
- Open: in Mobile Close the hamburger click handler is `XheTii6y2:M` where `M=O(async(...e)=>{T(\`VrXCln9TG\`)})`.
- Close (all set variant `Xeqynb19G`): hamburger in Mobile Open `XheTii6y2:F`; tap anywhere on "Menu List + Button" `VrXCln9TG:{"data-highlight":!0,onTap:I}` (so tapping a nav link closes it); Contact Us button `VrXCln9TG:{MvhJcAtR6:ne,…}`; Logo `VrXCln9TG:{yobczhv92:A,…}`.
- Menu contents (Mobile Open): Home, About, Services, Pricing (column, gap 20), then green "Contact Us" Button (gap 40 above).
- Scroll lock: NOT FOUND. Searched TD, script_main, CP, BA for `body.style`, `overflow=\`hidden\``, `lockScroll`, `preventScroll`, `scroll-lock` (0 hits).
- Escape-to-close / aria-expanded: NOT FOUND (`Escape`, `aria-` → 0 hits in TD). Hamburger is a `div` with `onTap`, not a button.
- Hamburger icon (TD `Qn.displayName=\`Hamburger Icon\``): 30×30 (`.framer-1au0aqf { cursor: pointer; height: 30px; overflow: hidden; … width: 30px; }`); two white bars 20×1px (`backgroundColor:\`var(--token-7d46519b-…, rgb(255, 255, 255))\``); Top at `top: calc(37.5…% - 1px / 2)`, Bottom at `top: calc(62.5…% - 1px / 2)`. Close: both `top: calc(50…% - 1px / 2)`, Bottom `SxcBFzaPJ:{rotate:45}`, Top `SxcBFzaPJ:{rotate:-45}`. Transition `Kn={bounce:.2,delay:0,duration:.4,type:\`spring\`}`.

## 4. Nav link, TD (`Q.displayName=\`Nav link\``)

- Text white, preset 1fj6cou: `--framer-text-color":\`var(--extracted-r6o4lv, var(--token-7d46519b-…, rgb(255, 255, 255)))`.
- Hover (text roll): two copies of the label; copy 2 parked below `.framer-4raqi2 { bottom: -22px; … left: 0px; position: absolute; … }`; on hover copy 1 goes up `.hover .framer-1o0c9fv { left: 49%; position: absolute; top: -22px; z-index: 1; }` and copy 2 becomes in-flow `.hover .framer-4raqi2 { bottom: unset; left: unset; position: relative; }`. Container clips: `overflow: var(--overflow-clip-fallback, clip)`. No colour change.
- Transition `ir={damping:58,delay:0,mass:1,stiffness:400,type:\`spring\`}`. Pressed state: none (`tr={smryvZAFV:{hover:!0}}`).

## 5. Button, TD (`K.displayName=\`Button\``)

- Base CSS: `.framer-1t23a16 { … cursor: pointer; … gap: 5px; … padding: 8px 24px 8px 24px; … }`; default 128×40; radius `borderBottomLeftRadius:1e3`; label preset 1fj6cou (Inter 16px).
- Green (default): bg `var(--token-f0955bfb-a74a-46d7-9910-f73cf244f2ce, rgb(177, 217, 35))`, label `rgb(26, 26, 26)`. Hover: same bg; incoming label colour `"QORTN2_wJ-hover":{"--extracted-r6o4lv":\`var(--token-86dbb439-…, rgb(26, 26, 26))`.
- Black: bg `var(--token-6659e3e2-…, rgb(0, 0, 0))`, shadow `0px 12px 15px 0px var(--token-0c0958ea-…, rgba(0, 0, 0, 0.15)), inset 0px 0.3010936508871964px 0.6624060319518321px 0px rgba(255, 255, 255, 0.02), inset 0px 1.1442666516217286px 2.517386633567803px 0px rgba(255, 255, 255, 0.07), inset 0px 5px 11px 0px rgba(255, 255, 255, 0.3)`; label white. Hover bg `"GzWRAeqLd-hover":{… backgroundColor:\`var(--token-6af0c9f6-…, rgb(128, 191, 65))\`,boxShadow:\`none\``.
- White: bg `var(--token-b8d3ccc4-…, rgb(255, 255, 255))`, border 1px `rgba(0, 0, 0, 0.05)` solid (`XFQh6wki7:{"--border-bottom-width":\`1px\``), label black.
- Hover text roll (all variants): `.framer-1yvniex { bottom: -34px; … left: 48%; position: absolute; … }`; hover `.framer-1inca42 { left: 48%; position: absolute; top: -34px; z-index: 1; }`, `.framer-1yvniex { bottom: unset; left: unset; position: relative; }`; wrapper `.framer-gap44d { … overflow: hidden; … }`; absolute copies use `ct=(e,t)=>\`translateX(-50%) ${t}\``.
- Transition `st={damping:58,delay:0,mass:1,stiffness:400,type:\`spring\`}`. Pressed: none (`rt={GzWRAeqLd:{hover:!0},QORTN2_wJ:{hover:!0},XFQh6wki7:{hover:!0}}`). `smoothScroll:!0`.

## 6. Form Button, `NTmL4gnlc.HtTYC8p4.mjs` (`J.displayName=\`Form Button\``)

- Element `C.button` with `type:\`submit\`` passed by pages. CSS `.framer-oy3wtt { … cursor: pointer; … height: 50px; justify-content: center; min-width: 100px; overflow: hidden; padding: 0px 16px 0px 16px; … }`. Pages set width 100% (`style:{width:\`100%\`}`).
- Default: bg `var(--token-f0955bfb-…, rgb(177, 217, 35))`, radius `borderBottomLeftRadius:100`, label `Submit` in preset 1fj6cou, colour `rgb(26, 26, 26)`.
- Hover (Default only): text roll. Copy 2 `.framer-rzxicj { … bottom: -40px; … left: 50%; position: absolute; … }`; hover `.framer-v-oy3wtt.hover .framer-sqq75r { left: 50%; position: absolute; top: -40px; z-index: 1; }` and `.hover .framer-rzxicj { bottom: unset; left: unset; position: relative; }`; `filter:\`none\`` unchanged.
- Pressed: `"p_H3HEEL2-pressed":{filter:\`brightness(0.85)\``.
- Loading `g0KUMFUN_`: `filter:\`brightness(0.9)\``; label hidden (`X=()=>b!==\`g0KUMFUN_\``); spinner 20×20 (`.framer-1j2y1w0 { aspect-ratio: 1 / 1; … width: 20px; }`), masked by `https://framerusercontent.com/images/pGiXYozQ3mE4cilNOItfe2L2fUA.svg?width=20&height=20` (local copy NOT FOUND), fill `conic-gradient(from 0deg at 50% 50%, rgba(255, 255, 255, 0) 7.208614864864882deg, rgb(255, 255, 255) 342deg)`; loops `B={opacity:1,rotate:360,…}` with `z={delay:0,duration:1,ease:[0,0,1,1],type:\`tween\`}`, `__framer__loopRepeatType:\`loop\``, `__framer__loopRepeatDelay:0`.
- Success `MjJfdAixd`: `filter:\`brightness(0.9)\``, bg unchanged, visible label `Form Submitted!` colour `rgb(26, 26, 26)` (a hidden second copy reads `Thank you`, white, Inter SemiBold 14px, parked at bottom −40px).
- Error `CTdZGXHk7`: `backgroundColor:\`rgba(255, 34, 68, 0.15)\``, visible label `Something went wrong` colour `rgb(255, 0, 0)` (`CTdZGXHk7:{"--extracted-r6o4lv":\`rgb(255, 0, 0)\``); hidden copy `rgb(255, 34, 68)` Inter SemiBold 14px.
- Disabled `iOSEIEdJH`: `opacity:.5`. No page maps a form state to it.
- Non-default variants: `cursor: unset`.
- Transition `L={damping:48,delay:0,mass:1,stiffness:400,type:\`spring\`}`.

## 7. Forms (home contact section, /contact, /bookappointment)

### 7a. Submission and state machine (FR `Dx=…forwardRef(function({action:e,…`)
- `<form method="post" data-framer-form>`; `onSubmit:Id(x)?M:Ld`. State starts `incomplete` (`useReducer(Fd,Cx)`, `Cx={state:\`incomplete\`}`); on every change it becomes `incomplete` if any `required` field is empty, else `complete` (`function zd(`).
- Submit: native HTML validation (`required`, `type=email`) runs first. Then `if(!e||!O||A.current)return;` → state `pending` → `fetch(e,{body:t,method:\`POST\`,headers:a})` with headers `"Framer-Site-Id"`, `"Framer-POW"` (proof-of-work), `"Framer-Form-Fields"`; body = `FormData` (File entries removed). `o.ok` → `success`, then navigate to `redirectUrl` if set; else `error`, message from `e.error.message` logged.
- Enter key in an input (not textarea) submits when `n.checkValidity()` passes (`r===\`Enter\`&&n.checkValidity()`).
- Re-entrancy guard: `A.current` blocks a second submit while one is pending (double-click sends once).
- Honeypots: hidden inputs `website, company, message, subject, title, description, feedback, notes, details, remarks, comments` with `autocomplete="one-time-code"`, `aria-hidden="true"`, `style="position:absolute;transform:scale(0)"` (rendered in all 3 `index.html`); a `<noscript>` input `framer-noscript` blocks submit without JS.
- State → Form Button variant (same on all 3 pages): `variant:pt(e,{error:\`CTdZGXHk7\`,pending:\`g0KUMFUN_\`,success:\`MjJfdAixd\`},q(\`p_H3HEEL2\`))` (CP; BA `G(e,…)`, HM `jl(e,…)`). `incomplete`/`complete` show Default.
- FINDING: no page passes an `action` prop. CP: `s(re,{className:\`framer-r362pm\`,nodeId:\`r3ww5aElz\`,children:…`; BA: `o(ae,{className:\`framer-py87li\`,nodeId:\`LQL5mBM6S\`,…`; HM: `c(R,{className:\`framer-xadx8e\`,nodeId:\`zu_ypg6Wv\`,…`. With `action` undefined, `if(!e||…)return` exits before `pending`, so on the published template a valid submit does nothing visible: no request, no Loading/Success/Error. Inferred from code, not run in a browser. The rebuild needs a real endpoint; the three visible states are Loading, Success, Error.
- Validation UI: browser-native bubbles only (FR input hook calls `setCustomValidity`/`reportValidity`); no custom error text. Select: `select:required:invalid` uses `--framer-input-invalid-text-color`.
- autocomplete: NOT SET on any real field (FR input `xS` only forwards `autofillEnabled`, which no page sets; rendered inputs have no `autocomplete`).
- Input chrome (FR `kS`): focus swaps border to `--framer-input-focused-border-color`; no `--framer-input-focused-transition` is set by any page, so the change is instant.

### 7b. Home contact form (HM, `framer-xadx8e`)
| Label (h6 preset 1yvcxg0) | name | type | required | placeholder |
|---|---|---|---|---|
| Name | `Name` | text | yes (`required:!0`) | `Your Name Here` |
| Email | `Email` | email | yes | `example@company.com` |
| Message | `Message` | textarea | no (`required:!1`) | `Type here...` |
- Inputs: `--framer-input-background: …#ffffff`, border 1px `rgba(0, 0, 0, 0.2)` (token 770b9292), radius 8px, focus border `#80bf41`, font Inter 16px / 1.2em, colour `#1a1a1a`, placeholder `rgba(0, 0, 0, 0.6)`, `--framer-input-padding: 16px 12px 15px 12px`. Textarea `--framer-input-padding: 12px`, flex-fills a 200px label (`.framer-o1b4fy { … gap: 10px; height: 200px; …}`).
- Tablet (810–1199): radius 6px, padding 12px, Name field `--framer-input-font-family: "Inter Display"` (`.framer-1nkxx86 { … --framer-input-font-family: "Inter Display"; --framer-input-padding: 12px; }`), textarea label 160px, card padding 24px. Phone: padding 12px, card `flex: none; padding: 20px; width: 100%`.
- Card `.framer-1ydc3ln`: white, 1px solid `#80bf41` border, radius 16, `gap: 40px`, `max-width: 600px`, `padding: 40px`. Form gap 20px (12px tablet/phone).
- Appear on load: initial `Al={opacity:.001,…,y:170}`, animate `kl={…transition:{damping:27,delay:.5,mass:.3,stiffness:121,type:\`spring\`}}`.

### 7c. /contact form (CP, `framer-r362pm`)
| Label (Inter, `--framer-line-height":\`1.6em\``, #1a1a1a) | name | type | required | placeholder |
|---|---|---|---|---|
| Name | `Name` | text | no (`required:!1`) | `Your Name Here` |
| Email | `Email` | email | yes (`required:!0`) | `jane@framer.com` |
| Message | `Message` | textarea | no | `Type here...` |
- Input CSS identical to home (`--framer-input-padding: 16px 12px 15px 12px`, radius 8px). Textarea label `.framer-4fusp1 { … height: 200px; }`. Tablet+Phone: radius 6px, padding 12px, textarea label 160px.
- Card `.framer-1tku5iq`: white, 1px solid #80bf41, radius 16, gap 40, max-width 600, padding 40 (tablet 16, phone 12). Form gap 20 (tablet/phone 12).

### 7d. /bookappointment form (BA, `framer-py87li`)
| Label (h5 preset 1exvcw0) | name | type | required | placeholder |
|---|---|---|---|---|
| `Name *` | `Name` | text | yes | `Your Name` |
| `Email *` | `Email` | email | yes | `Email Here` |
| `Services` | `Services List` | select | no (`required:!1`), `defaultValue:\`\`` | — |
| `Message*` | `Message` | textarea | yes | `What’s in you mind?` (typo is in the source) |
- Select options, in order (`selectOptions:[…]`): `Select…` (value `""`, disabled, selected), `Individual Psychotherapy`, `Couples Counseling`, `Teen Support`, `Family Dynamics Therapy`, `Mindful Wellness`, `Workplace Mental Health` (value = title).
- Text inputs: height 48px, `--framer-input-padding: 16px`, radius 8px, Inter 16px, icon colour `#999999`. Select: height 48px, font 14px, `--framer-input-padding: 12px`, icon `rgba(0, 0, 0, 0.6)`; option colour `#000`, disabled option `rgba(0, 0, 0, 0.4)` (FR `select option:disabled`). Textarea: `min-height: 120px`, `--framer-textarea-resize: vertical`.
- Form gap 12px; label gap 8px (Services label 10px).
- Card `.framer-hqacb2`: white, 1px solid #80bf41, radius 16, gap 40, max-width 600, padding 40 (tablet 24, phone 20). Page heading `Book Appointment` (h1 flsp60, centred), section padding-top 160/120/100.
- Appear on load: initial `U={opacity:.001,…,y:170}`, animate `H={…transition:{damping:27,delay:.5,mass:.3,stiffness:121,type:\`spring\`}}`.

## 8. /contact page animations and content (CP)

- Section Title pill `VlRdrmD1h:\`GET IN TOUCH\``.
- h1 `We’re Here to Listen` (flsp60, centred) with per-word appear `ft={effect:{filter:\`blur(3px)\`,opacity:.001,…,y:10},repeat:!1,startDelay:0,threshold:.5,tokenization:\`word\`,transition:{bounce:0,delay:.075,duration:.7,type:\`spring\`},trigger:\`onInView\`,type:\`appear\`}`. Reading `delay:.075` as the per-word stagger is a guess: the field name is `delay`, and the stagger semantics are in FR, which I did not trace.
- Subtitle (preset 1jhtxer, `rgba(0, 0, 0, 0.6)`, centred, `max-width: 70%`, `text-wrap: balance`): `Have a question or ready to start? Reach out however you feel most comfortable. Our team is ready to support you.`
- Appear on load (mount): "Row" `framer-aqt4iw`, "Form+Title" `framer-1tku5iq`, "Right" image `framer-1iepiqv`, each initial `K={opacity:.001,…,y:170}`, animate `G={…transition:{damping:27,delay:.5,mass:.3,stiffness:121,type:\`spring\`}}`.
- Scroll-in (whileInView, once): image `framer-k9jwxl`, title block `framer-a17yr4`, `framer-2yehmx`, `framer-1gx1gzp`, 3 Socials Buttons: enter `J={opacity:0,…,x:0,y:40}`, `Y={delay:0,duration:1,ease:[.22,1,.36,1],type:\`tween\`}`, `__framer__animateOnce:!0`, `__framer__threshold:0`.
- Illustration: `jdh9owhZuwKyPTU04K6qdsw4eo.png` 1024² (local `jdh9owhZuwKyPTU04K6qdsw4eo-62bf57.png`, `-b87981.png`), alt `Contact Us Illustration Image`, in a 1px #80bf41 bordered radius-16 frame; phone height 320px.
- Contact Information block: image `mBgPf9ZdMgpJ2T51V60eU1IKE.jpg` 1024×572 (local `-882277.jpg`, `-ca35f4.jpg`), alt `Contact Information Concept Illustration Image`, radius 24, height 514 (tablet 440, phone 279, moved below text: `order: 1`), `positionY:\`top\``. h2 `Contact Information` (preset y24fiz), paragraph `Have a question? We’re here to listen and help. Reach out anytime.` (`rgba(0, 0, 0, 0.6)`), bottom border 0.33px `rgba(0, 0, 0, 0.2)`.
- "Contact With Us" (h6 1yvcxg0), rows with 24px icons (stroke `rgba(0, 0, 0, 0.8)`, stroke width 1: `.framer-1tnvi2d … --21h8s6: var(--token-a2032378-…, rgba(0, 0, 0, 0.8)); --pgex8v: 1;`), gap 8. Links (preset 11ztlot: colour `rgba(0, 0, 0, 0.8)`, hover `#1a1a1a` + underline):
  - Phone Call icon → `tel: +1 (555) 000-0000`, text `+1 (555) 000-0000`, new tab
  - Envelope → `mailto: hello@finex.com`, text `hello@finex.com`, new tab
  - Map Pin → `https://maps.app.goo.gl/DZpkt9UaKmgLkQE78`, text `LZ Amsterdam, Netherlands`, new tab
  (the leading space after `tel:`/`mailto:` is in the source: `href:\`tel: +1 (555) 000-0000\``).
- "Follow us on Socials" (h6), then Socials Buttons Facebook → `facebook.com`, Linkedin → `linkedin.com`, Instagram → `instagram.com` (rendered `https://facebook.com` etc., `target="_blank"`), gap prop 24 (`FgTRlu2f8:24`), padding `8px 12px 8px 12px`. Row gap 12, column on phone.

### 8a. Socials Button (CP `V.displayName=\`Socials Button\``)
- Pill: border 0.5px solid `var(--token-a2032378-…, rgba(0, 0, 0, 0.8))`, bg `rgba(0, 0, 0, 0)`, radius 100, `gap: var(--1cqjlbk)`, `padding: var(--h4h4yi)`, overflow hidden; icon 24×24 fill `rgb(26, 26, 26)` (Linkedin variant `rgb(0, 0, 0)`); label preset 1jhtxer colour `rgba(0, 0, 0, 0.8)`.
- Hover: `"ZnRULRIVV-hover":{"--border-color":\`var(--token-6af0c9f6-…, rgb(128, 191, 65))\`,backgroundColor:\`var(--token-6af0c9f6-…, rgb(128, 191, 65))\``; icon fill and label turn white (`fill:\`var(--token-deeabff4-…, rgb(255, 255, 255))\``).
- Transition `He={duration:0,type:\`tween\`}` (instant). Mobile variants: no hover (`cursor: unset`). Link `openInNewTab:!0`.
- The component also carries its own scroll-in: `__framer__enter:Be` = `{opacity:0,…,y:40}`, transition `B={delay:0,duration:1,ease:[.22,1,.36,1],type:\`tween\`}`, once, threshold 0.

## 9. Section Title, `WoSbgDKSk.CZoCBJtG.mjs`
- Pill: 1px dashed border `rgba(0, 0, 0, 0.8)` (`"--border-style":\`dashed\``), radius 60, `gap: 4px`, `padding: 4px 12px 4px 12px`, default 117×32. Leaf icon 20×21 stroke 1.5 `rgba(0, 0, 0, 0.8)`; text preset 1fj6cou same colour. Default text `About me`.
- Transition `U={bounce:.2,delay:0,duration:.4,type:\`spring\`}`; no hover/gesture defined.

## 10. Footer, TD (`Bn.displayName=\`Footer\``)
- Outer `.framer-1ipm9h7 { … gap: 16px; … padding: 0px 40px 40px 40px; … width: 1200px; }`; tablet `padding: 0px 20px 20px 20px; width: 810px`; phone `padding: 0px 8px 8px 8px; width: 390px`.
- Container: bg `var(--token-d5f064ce-…, rgb(33, 44, 7))`, radius 20, `gap: 58px`, `max-width: 1200px`, `padding: 80px 40px 40px 40px` (tablet `60px 20px 20px 20px`, phone `40px 8px 8px 8px`).
- Left column (`flex: 0.6 0 0px`, gap 18; phone centred, gap 16): Logo 150×48 → `/`; tagline (preset 1jhtxer, `rgba(255, 255, 255, 0.8)`, max-width 290px; phone centred): `A high-converting template designed for agency success and growth.`; green Button `Contact Us` → `/contact` (wrapper `padding: 8px 0px 0px 0px`).
- Columns (headings white; desktop/tablet h6 preset 1yvcxg0, phone h2 preset y24fiz):
  - `Links`: Home → `/`, About → `/#about`, Services → `/#service`, Pricing → `/#pricing` (same tab; `M7MUn9LIK:!1`).
  - `Socials`: Instagram → `instagram.com`, Twitter → `x.com`, Linkedin → `linkedin.com`, Dribbble → `dribbble.com` (new tab; `M7MUn9LIK:!0`; rendered `https://instagram.com` etc.).
  - `Other info:` (Info links, always new tab `openInNewTab:!0`): Envelope `mailto:test@gmail.com` "test@gmail.com"; Phone Call `tel:+123 456 000` "+123 456 000"; Map Pin `https://www.google.com/maps` "California, USA".
  - Link list gap 13px (phone 8px, centred). Column wrapper gap 20. Tablet `.framer-mm2yir { gap: 34px 0px; }`, Links/Socials `flex: 0.8 0 0px`. Phone: everything stacks centred, `gap: 50px 10px` / `40px 10px`.
- Bottom bar `.framer-oxae39`: white, radius 999 (phone 16), `padding: 12px 0px 12px 0px` (phone `8px 0px 8px 0px`, column, gap 4), content centred with gap 10. Text `©2026 MindCare` (preset 1fj6cou, `rgb(26, 26, 26)`; the `©` span is `rgb(33, 37, 48)` token 14ae815f) + "Created by" component.
- Footer transition `jn={bounce:.2,delay:0,duration:.4,type:\`spring\`}` (variant changes only).

### 10a. Footer link (TD `J.displayName=\`Footer link\``)
- Text preset 1fj6cou `rgba(255, 255, 255, 0.8)` (token 125b9dbb); Phone variant uses preset 1dywnwd (28/24/20px) centred.
- Hover (Desktop/Tablet): text roll, copy 2 `bottom: -28px; … left: 43%`, hover copy 1 `left: 43%; position: absolute; top: -28px`; incoming copy colour white (`"B0RG5S9Zh-hover":{"--extracted-r6o4lv":\`var(--token-7d46519b-…, rgb(255, 255, 255))\``).
- Transition `rn={damping:50,delay:0,mass:1,stiffness:400,type:\`spring\`}`.

### 10b. Info link (TD `q.displayName=\`Info link\``)
- Green circle 25×25 (`backgroundColor:\`var(--token-f0955bfb-…, rgb(177, 217, 35))\``, radius 38) holding a 16px icon stroke `rgb(26, 26, 26)` width 1.5; text `rgba(255, 255, 255, 0.8)`; gap 10.
- Hover (Desktop only): icon roll (copy 2 `bottom: -16px; … left: 52%`, hover copy 1 `top: -16px`) and text roll (copy 2 `bottom: -22px`, hover copy 1 `top: -22px`); incoming text white.
- Transition `St={damping:50,delay:0,mass:1,stiffness:400,type:\`spring\`}`.

### 10c. Created by Anayatul Islam (TD)
- Link `https://x.com/anayatul_islam`, new tab. "Crafted By" Inter 12px, `-0.02em`, `1.4em`, `rgba(0, 0, 0, 0.6)`; 32×32 avatar radius 8 (`XymqDyW7WbDQW0rljE4UEjEy4o.png`, local `XymqDyW7WbDQW0rljE4UEjEy4o-a16ebe.png`, alt `Profile portrait of a man in a grey shirt`); name h6 preset 1yvcxg0 (#1a1a1a). Gap 6.
- Hover: "Crafted By" → `rgb(26, 26, 26)`, name → `rgba(0, 0, 0, 0.6)`, avatar `scale:1.4` (`"M3aIGeCrG-hover":{scale:1.4}`). Hover CSS also sets `order` 0/1/2, which matches DOM order, so nothing moves.
- Transition `Lt={delay:0,duration:.5,ease:[.96,-.02,.38,1.01],type:\`tween\`}`.

### 10d. Logo (TD `Y.displayName=\`Logo\``)
- 100×32 default, `cursor: pointer`, image `fit:\`fit\``, aspect `3.1578947368421053 / 1`; transition `gn={bounce:.2,delay:0,duration:.4,type:\`spring\`}`; no hover.

## 11. Text style presets (for reference)
| preset | tag | font | size desktop / tablet / phone | letter-spacing | line-height | colour | source |
|---|---|---|---|---|---|---|---|
| flsp60 | h1 | Playfair Display 600 | 60 / 48 / 40 | 0.01em | 1.1em | #1a1a1a | shared-lib |
| y24fiz | h2 | Playfair Display 500 | 40 / 40 / 32 | -0.04em | 1.2em | #1a1a1a | TD |
| 1exvcw0 | h5 | Playfair Display 500 | 28 / 26 / 22 | -0.04em | 1.4em | #1a1a1a | tgMwHdv9D |
| 1yvcxg0 | h6 | Playfair Display 500 | 24 (one size) | -0.03em | 1.4em | #1a1a1a | TD |
| 1jhtxer | p | Inter 400 | 20 / 16 / 16 | -0.03em | 1.4em | rgba(0,0,0,0.8) | TD |
| 1dywnwd | p | Inter 400 | 28 / 24 / 20 | -0.03em | 1.4em | rgba(0,0,0,0.8) | TD |
| 1fj6cou | p | Inter 400 | 16 (one size) | -0.03em | 1.5em | rgba(0,0,0,0.8) | TD |
| 11ztlot | a | — | — | — | — | rgba(0,0,0,0.8); hover #1a1a1a underline | CP |
All Inter/Playfair presets set `--framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on`. Media blocks: `(max-width: 1199px) and (min-width: 810px)` and `(max-width: 809px) and (min-width: 0px)`.

## 12. Framer badge, `PX9hIOIVM.BAjOuJYW.mjs`
- displayName `Badge`, 140×38, white backdrop radius 10, opens `https://www.framer.com/r/badge/?utm_campaign=freeplanbadge&utm_source=…` on click. Appear `he={…transition:{damping:40,delay:1,mass:1.5,stiffness:350,type:\`spring\`}}` from `Z={opacity:.001,…,y:10}`. This is Framer's free-plan badge, not template design; a self-hosted rebuild should leave it out.

## 13. Every href (rendered `index.html` files, cross-checked against JS)
| Target | Where | Tab |
|---|---|---|
| `/` | Logo (nav, footer), nav Home, footer Home | same |
| `/#about`, `/#service`, `/#pricing` | nav + footer links (smooth scroll in nav) | same |
| `/contact` | nav Contact Us, footer Contact Us | same |
| `/bookappointment` | 3 links on home (home module not audited in detail) | same |
| `https://instagram.com`, `https://x.com`, `https://linkedin.com`, `https://dribbble.com` | footer Socials | `_blank` |
| `https://facebook.com`, `https://linkedin.com`, `https://instagram.com` | /contact Socials Buttons | `_blank` |
| `mailto:test@gmail.com`, `tel:+123 456 000`, `https://www.google.com/maps` | footer Other info | `_blank` |
| `tel: +1 (555) 000-0000`, `mailto: hello@finex.com`, `https://maps.app.goo.gl/DZpkt9UaKmgLkQE78` | /contact Contact With Us | `_blank` |
| `https://x.com/anayatul_islam` | footer Created by | `_blank` |
| `https://framer.link/F6IU2Lc` | "Use for free" floating link | `_blank` |
| `https://www.framer.com` | Framer badge | `rel="noopener"` |
| `https://x.com/`, `https://www.instagram.com/`, `https://www.linkedin.com/` (6 each) | home only (team cards etc., HM not audited) | `_blank` |

## 14. NOT FOUND / not verified
- Mobile menu scroll lock: NOT FOUND (`body.style`, `overflow=\`hidden\``, `lockScroll`, `preventScroll`, `scroll-lock` in TD, script_main, CP, BA: 0 hits).
- Escape-to-close, focus trap, `aria-expanded` on the hamburger: NOT FOUND (`Escape`, `aria-` in TD: 0 hits).
- Form submit endpoint: no `action` on any of the 3 FormContainers (see 7a). Request shape is known from FR; the URL is NOT FOUND.
- `autocomplete` on real form fields: NOT FOUND (props not passed; rendered HTML has none).
- Pressed/active styles for Button, Nav link, Footer link, Info link, Socials Button: NOT FOUND (gesture maps declare `hover` only). Only Form Button has pressed (`brightness(0.85)`).
- Local copies of the logo SVG `PX4cvjuTKMFL8YUJD8loQOxyFz4` and the spinner mask `pGiXYozQ3mE4cilNOItfe2L2fUA`: NOT FOUND in `assets\images` (listed by prefix).
- Exact On Scroll trigger point (~63px on home) and per-word stagger of the /contact h1: derived from code and the element dump, not observed in a browser.
- HM (home page module, 405 KB): only its form was audited; its other components (Accordion/FAQ, Pricing Card, Tabs, Testimonial, Counter Card, Process Card, etc.) are out of scope for this file.
