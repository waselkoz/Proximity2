@AGENTS.md

# Proximity V2

Marketing site for Proximity. For now it sells software engineering only; the branding and video pages were removed (recoverable from git history) and `/software`, `/branding`, `/video` 307-redirect to `/` via `next.config.ts`.
Next.js 16.3 (App Router), React 19.2, Tailwind CSS v4, Framer Motion, TypeScript. No backend, no tests.

Next.js 16 differs from older versions: check `node_modules/next/dist/docs/` before using framework APIs (see AGENTS.md).

## Commands

- `npm run dev`: dev server on http://localhost:3000
- `npm run build`: production build; also the type check
- `npm run lint`: ESLint (flat config, `eslint-config-next`)

No test runner exists. Verify changes with `npm run build` and by viewing the page, mobile viewport first.

## Layout

Pages are server components; only small interactive pieces are client components.

- Languages: English, French, Arabic. Every page lives under `src/app/[lang]/` (static: `generateStaticParams`, `dynamicParams = false`). English keeps the bare URLs (`/`, `/portfolio/...`) through `rewrites` in `next.config.ts`; `/en/...` redirects there. French and Arabic are `/fr/...` and `/ar/...`; Arabic pages get `dir="rtl"`.
  - Copy lives in `src/i18n/en.ts`, `fr.ts`, `ar.ts` (same shape, type-checked against `Dict`; `{name}` placeholders filled by `fill`). `src/i18n/dict.ts` (`getDict`) is server-only: pages pass each client component only its slice of strings as props, so no dictionary ships to the browser. `src/i18n/config.ts` (safe in client code): `LOCALES`, `localPath`, `homeHash`, `dirOf`.
  - Build links with `localPath(lang, "/portfolio")` / `homeHash(lang, "contact")`, never bare paths. Don't make rendered output depend on `usePathname()`: before the rewrite the server sees `/en/...`, the browser `/...` (the language menu strips the prefix, so both match).
  - RTL: use logical classes (`ps-`/`pe-`, `ms-`, `start-`/`end-`, `text-start`, `border-s`). `globals.css` mirrors lucide arrows in RTL, drops letter-spacing on Arabic and raises `font-display` line height. The English product mockups (service scenes, process artifacts) and `ScrollMarquee` are pinned `dir="ltr"`; their text stays English.
- `src/app/[lang]/layout.tsx`: root layout. Instrument Sans (variable, `wdth` axis) as `--font-instrument`; Noto Sans Arabic (`wdth` axis, not preloaded) only in the Arabic body font stack. Renders `Navbar` (with the language menu), `<main>`, `Footer`. Per-language metadata. `metadataBase` is not set yet (needs the real domain), so link-preview URLs fall back to localhost.
- `src/app/globals.css`: Tailwind v4 `@theme` tokens: `crimson` #90243B (+ `-dark`, `-light`, `-soft`), `ink`, `night`, `panel`, `body`, `mist`, `line`. `font-display` utility (narrow, semibold headings). `.reveal` CSS used by `Reveal`. No `tailwind.config` file.
- Routes (each also under `/fr` and `/ar`):
  - `/` `src/app/[lang]/page.tsx`: `Hero`, services (`#services`: dark rounded stage with crimson `Ribbons`, `ScrollMarquee` words, stacking panels), process + stack (`#process`: blush `bg-crimson-soft` rounded stage with white `Ribbons`), recent work (`#work`: dark band with `WorkWall` behind the heading, then project cards), questions (`#faq`, native `<details>`), inquiry form (`#contact`: dark panel with the slowly turning logo mark, echoing the hero).
  - `/portfolio` `src/app/[lang]/portfolio/page.tsx`: project rows linking to case studies.
  - `/portfolio/[slug]` `src/app/[lang]/portfolio/[slug]/page.tsx`: case study, statically generated from the projects; unknown slugs 404 (`dynamicParams = false`).
  - `/version` `src/app/version/route.ts`: returns the live build id (`NEXT_PUBLIC_BUILD_ID`, set in `next.config.ts` from Vercel's deployment id), never cached.
  - `icon.png`, `apple-icon.png`, `favicon.ico`, `opengraph-image.png` in `src/app` are file-convention metadata (made from `public/logo-mark-lg.png`).
- `src/data/projects.ts` (`getProjects(dict)`): client projects; images, links and screenshot sizes here, case-study words in the dictionaries, all taken from the live sites. `src/data/services.ts` (`getServices(dict)`): the six services; emoji and platforms here, words in the dictionaries. Proximity has no fixed prices: never show prices.
- `src/components/`:
  - `Hero.tsx` (client): rotating headline word, spinning Proximity mark, scroll-tilted laptop + phone with real screenshots.
  - `Navbar.tsx` (client): floating pill that narrows on scroll; mobile dropdown.
  - `ServiceStack.tsx` + `ServiceArt.tsx`: the services section; one colour panel per service, at least screen height and growing with its text, that sticks and stacks on scroll on every screen size. Each sticks 12px lower than the one before, or higher if it is taller than the screen, so its whole height is seen (top set from a ResizeObserver). As the next panel slides over, the one below sinks and dims: CSS scroll-driven animation keyed on `data-deck` (far/near/covered, from IntersectionObservers on the next panel's 1px marker), running only while "near"; covered panels hold the end state as static CSS. "What's inside" is a grid of 3D emoji tiles (file names in `src/data/services.ts`, images in `public/emoji`). Panels pin, the photo drifts (parallax), devices rise in, and the screens move: the courier follows the route, real client sites scroll inside the phones, a booking drops in, stock bars fill. Each art scene is a photo from `public/photos` with realistic devices on top showing real client screenshots or product screens with real text, never grey placeholder bars. Scenes size everything in container units (`cqw`/`cqh`). No prices.
  - `Process.tsx` (client): "How we build"; sticky numbered step list on desktop (a rail with numbered dots on smaller screens) with a crimson line that fills on scroll. Each step has a wine-coloured box: photo plus a floating artifact (plan, prototype, demo, test report, launch status), "You get" and "Your part".
  - `Ribbons.tsx`: static SVG of thick brand-coloured curves (`tone` dark or light), one ribbon running down the home page: services heading, out under the last panel, through process, the work band, the FAQ and into contact. A piece with `at="end"` leaves through a section's bottom; the next section's `at="start"` piece (same `cross`) picks it up at the top. The pair lines up only if both boxes have the same height and width, so keep the stages the same width.
  - `ScrollMarquee.tsx` (client): two rows of huge words sliding opposite ways with the scroll. `WorkWall.tsx`: tilted columns of real client screenshots drifting on a CSS loop (each column holds its list twice; items use margin, not gap, so -50% loops exactly).
  - `Device.tsx`: realistic CSS `IPhone`, `Android` and `MacBook` frames, sized in `cqw` of their own width; screen content uses `em`. Don't add `relative` to their outer wrapper: callers position them with `absolute`.
  - `Configurator.tsx` (client) + `EstimateLink.tsx`: inquiry form (service type plus contact details, no extras) with a request summary (no prices); service links preselect a type via the `PICK_EVENT` window event. Contact email everywhere: proximitywa@gmail.com.
  - `Devices.tsx`: `Browser`, `Phone`, `ScrollPhone` frames (ScrollPhone = whole live page scrollable inside a phone, no JS).
  - `ProjectCard.tsx`, `Reveal.tsx` (IntersectionObserver fade-in), `Footer.tsx`.
- `next.config.ts`: redirects, `experimental.inlineCss` (no render-blocking CSS file), extra `images.imageSizes` (160/192/320 for small phone shots), and a `turbopack.resolveAlias` that swaps Next's legacy polyfill module for the empty `src/utils/empty.ts` (all browsers Next 16 supports have those features).
- `src/utils/shimmer.ts`: `SHIMMER_DARK` / `SHIMMER_LIGHT` loading placeholders; give every photo or screenshot `<Image>` one via `placeholder`. No `loading.tsx`: the pages are async (`await params`), so a loading boundary made every full page load paint the skeleton first and reveal the real page later.
- `SmoothLinks.tsx` (client, in the root layout): same-page `#` links glide when close; far jumps (hero to contact) cross-fade with a View Transition after the images on the landing screen decode (max 450ms). A moment after load it switches every lazy image to eager (skipped on data saver or 2g). `<html data-scroll-behavior="smooth">` makes page changes jump to the top instead of gliding.
- `PauseLoops.tsx` (client, in the root layout): pauses the CSS loops inside every `[data-loop]` element while it is off screen (sets `data-paused`; rule in `globals.css`). Put `data-loop` on any new looping layer.
- `FreshVersion.tsx` (client, in the root layout): when a tab comes back into view or out of the back/forward cache, it asks `/version` and reloads if a newer build is live, unless the form has text in it.
- Performance on phones: the stacking panels use plain CSS sticky and a compositor-run CSS sink; the JS photo drift runs only on `(min-width: 1024px) and (pointer: fine)`. No `backdrop-blur` or permanent `will-change` inside the panels. Measured: while any IntersectionObserver is live (framer `whileInView`, Next `<Link>` prefetch), every running CSS animation makes Chrome draw a main-thread frame per frame, even transform-only and even inside `content-visibility`. So loops must be paused when not seen: `data-loop` (PauseLoops) off screen, `data-covered` on a service scene under the next panel, and the contact mark while the form has focus. Pause, never `content-visibility: hidden` (a re-shown scene comes back blank on slow phones). Loop wrappers also keep `content-visibility: auto` (bigger than what spins, or it gets clipped): it halves first-load style and layout. Ended scroll-driven animations are also serviced every frame, hence the `data-deck` gating. Size `sizes` to the real rendered width. Delete `.next` before every build.
- `src/utils/submitInquiry.ts`: posts form data to a Google Apps Script URL with `mode: "no-cors"`, so the response is opaque and always reported as success.
- `public/work/`: screenshots and logos captured from the client sites. `public/`: also holds many untracked stray files; do not commit unrelated downloads.
- `scratch/`: separate npm package with Puppeteer, used for screenshots. Not part of the app.

## Design and copy rules

The brutalist rules in `GEMINI.md` and `.agents/skills/proximity-design/SKILL.md` are superseded by these.

- Look: polished studio/consultancy site (references: Endava, Netguru, Summ-it), blended rather than copied. Dark hero fading to white, rounded panels, real product screenshots in device frames.
- Palette: ink/night blacks, white, mist greys, crimson #90243B as the accent. Soft gradients only for the dark-to-white hero fade.
- Type: Instrument Sans throughout; `font-display` for headings. Sentence case, no all-caps eyebrows.
- Images: real screenshots for client work. Setting photos come from Unsplash (Unsplash License), stored as WebP in `public/photos` with sources in `public/photos/CREDITS.md`; they sit behind devices or artifacts, never as standalone stock people shots. No invented figures or results.
- Section backgrounds: dark rounded "stages" (`bg-night` plus the `grain` utility from `globals.css`) alternate with white and mist. Texture comes from photos, real screenshots, big type and film grain.
- Emoji: Microsoft Fluent 3D emoji (MIT), 128px WebP in `public/emoji` with `CREDITS.md`. Avoid near-black ones (busts, speaking head) on dark tiles and near-white ones on white tiles.
- Avoid the looks that read as AI-made: glowing radial gradients, faint grid backgrounds, grey skeleton bars, check-mark circles on every list.
- Motion: the user wants it immersive (hero moment, pinned service panels with parallax and live screens, drifting work wall, step photos that push in), but animate only `transform`/`opacity`. No `mix-blend-*` or heavy `backdrop-blur` on large layers. Respect `prefers-reduced-motion` (`MotionConfig reducedMotion="user"` plus the global CSS rule).
- Desktop and mobile get the same features and the same feel: no desktop-only sections or links.
- Mobile first: check 390px wide with no sideways scroll. Touch targets at least 48px.
- Copy: plain words ("Start a project", "See our work", "Send request"). No sci-fi jargon.
