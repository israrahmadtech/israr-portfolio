# Animation Blueprint - Pinned Scrollytelling Homepage

Inspiration: https://noa-vale.aura.build/ (observed behaviour; library use inferred).
Stack: GSAP ScrollTrigger + CSS 3D + 2D canvas + Lenis inertia scrolling.
No Three.js / WebGL anywhere. Palette: background `#0a0611`,
accent `#8e51ff`, soft purple `#b388ff`.

Main file: `app/components/Agency/AgencyHome.jsx`
Nav: `app/components/Agency/AgencyNav.jsx`
CSS helpers: `app/global.css` (ring/corridor 3D, liquid CTA, preloader)

## Architecture

One pinned stage per screen, scrubbed timelines (`scrub: 1`),
fully reversible. Lenis (`lerp: 0.08`, fine pointers only) drives
inertia and syncs ScrollTrigger via the GSAP ticker. Anchor links
scroll through Lenis. Persistent frame: slim header with active
section tracking, mono corner furniture, stage counter
(`data-stage-counter`), scroll progress bar.

## Stages and scroll budgets

| Stage | Pin budget | What happens |
| --- | --- | --- |
| Preloader | ~1.2s max | Percentage counter bottom-left, mono corners, curtain wipe up into hero. Once per session, click skips, CSS auto-hides without JS. |
| Hero ring | `+=220%` | CSS 3D cylinder of 8 cards (CetCars, Penitans, Local Caregiver, React, Next.js, TypeScript, GSAP, MERN) rotates -315deg scrubbed; giant FRONTEND type occluded behind; counter 01/08 + title/category bottom-left sync; prev/next buttons rotate one 45deg step eased. Second half: camera dollies through the ring (scale 2.1), UI fades, ring dissolves. |
| Particle text | `+=170%` | 2D canvas particles (cap 900 desktop / 380 mobile, DPR cap 1.5) coalesce into BEHIND THE CODE, scatter, solid DOM heading crossfades in. Draws only on scrub update, so it is paused offscreen. |
| Purple wipe | `+=110%` | Full-screen purple panel clip-path wipes over MEET ISRAR, lightens through lighter purple, wipes up to reveal the person stage. Colour is the transition. |
| Person | `+=190%` | Portrait arch clip/mask reveal scrubbed, huge ISRAR AHMAD type behind, 3 cards fan in from edge-on `rotationY` (70 centre, 58/-58 sides, perspective 1200), side cards tilt/lower, then arc. |
| Practice orbit | `+=190%` | Satellite stack chips orbit 140deg around a central panel crossfading 01 Frontend / 02 Motion / 03 Full Stack. Bottom tab strip syncs with scroll and is clickable (scrolls to that third of the pin). Chips counter-rotate to stay readable. |
| Work corridor | `+=320%` desktop | CSS 3D corridor: camera dollies +3050px Z past CetCars, detail card, Penitans, detail card, Local Caregiver receding to a vanishing point. Giant LIVE PRODUCTS heading in middle depth occluded by passing cards. Counter 01/03 + title/category sync; only the centred main card link is clickable. Mobile: stacked scrub panels instead. |
| Finale | normal flow | LET'S BUILD SOMETHING LIVE masked reveal, liquid-gradient magnetic CTA with pointer specular highlight, socials, back-to-top. |

## Tuning knobs

- Inertia feel: Lenis `lerp` in AgencyHome (0.08 default;
  lower = floatier, higher = tighter). Scrub values around 1.
- Stage length: each timeline's ScrollTrigger `end: "+=X%"`.
- Ring size: `--ring-radius` in `global.css` (300 / 430 / 540px
  breakpoints). Card count is fixed at 8 (45deg steps); changing
  count means changing the step angle in CSS and JS together.
- Ring scroll rotation: `ringState.scroll` target -315 in hero timeline.
- Particle density: caps 900 / 380 and sample `step = 7` in
  `buildParticles`. Text is sampled from an offscreen canvas -
  change the two `fillText` lines to change the words.
- Corridor depth: `depths` array and camera `z: 3050`; keep camera
  travel slightly beyond the last card depth. Card side offsets
  are the `offsets` array (xPercent relative to centre).
- Preloader: counter duration 0.95s, exit delay 1.0s,
  `introDelay = 1.05`, CSS fallback delay 1.3s in `global.css`.
  Change all four together.
- Liquid CTA: `.liquid-cta` in `global.css`; specular position
  comes from `--mx` / `--my` set on mousemove.

## Performance and accessibility rules kept

- Transform / opacity / clip-path only; `will-change` sparingly.
- Canvas redraws only while its scrub timeline updates;
  resize rebuild is debounced.
- Mobile: smaller ring radius, fewer particles, corridor becomes
  stacked panels, Lenis off on touch, no horizontal overflow
  (`overflow-x-clip` on root).
- `prefers-reduced-motion`: Lenis and all stage animation off,
  preloader hidden, CSS unstacks ring/corridor cards into a
  readable static layout.
- Without JS: content is in the DOM and visible; preloader
  auto-hides via CSS animation. Initial hidden states are set
  by GSAP only.
- Admin, API, services and lib untouched. Other pages unchanged
  apart from the shared slim nav and footer.

## Verify locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # needs Supabase env vars, see .env.example / Vercel
```
