# Animation Blueprint - Pinned Scrollytelling Homepage (v4)

Inspiration: https://noa-vale.aura.build/ (observed behaviour; library use inferred).
Stack: GSAP ScrollTrigger + CSS 3D + 2D canvas + Lenis inertia scrolling.
No Three.js / WebGL anywhere. Palette: background `#0a0611`,
accent `#8e51ff`, soft purple `#b388ff`, label purple `#c9a7ff`.

Main file: `app/components/Agency/AgencyHome.jsx`
Nav: `app/components/Agency/AgencyNav.jsx`
CSS helpers: `app/global.css` (ring/corridor/orbit 3D, liquid CTA, preloader)

## The dead-scroll rule (v4, from live audit)

Scroll must NEVER feel stopped. Concretely:

1. Every pinned timeline is short and contains NO holds, empty
   padding, or tweens that finish long before the pin ends.
2. Every tween overlaps its neighbours; at any timeline position
   at least two things are moving (a stage-wide background glow or
   giant-type drift runs the full timeline as a safety net).
3. No stage ends blank. Each stage's final frame is a complete
   composition (ring visible, solid heading, portrait + fan,
   orbit panel 03, Local Caregiver centred) that scrolls away
   naturally into the next stage - no blank unpin gaps.
4. Transitions overlap: next stage elements start entering before
   the previous stage fully exits (wipe reveals portrait mid-clip;
   particle scatter overlaps heading crossfade).
5. Progress bar uses a function-based end
   (`end: () => ScrollTrigger.maxScroll(window)`,
   `invalidateOnRefresh: true`) so pin spacers are always counted.
   No fixed stage label - each stage carries its own label in
   layout, so nothing fixed collides with controls or footer.
6. Lenis `lerp: 0.1`, ScrollTrigger `scrub: 0.7` - inertia
   without rubberiness.

## Stages and pin budgets (v4)

Total pinned scroll: 140 + 105 + 150 + 135 + 185 = 715% of
viewport height (v3 was 1200% plus a separate wipe viewport).

| Stage | Pin | Continuous motion |
| --- | --- | --- |
| Preloader | ~0.9s | Counter, curtain lifts 0.85s; hero states SET first, intro 0.95s, no sliced text. Once per session, click skips, CSS auto-hide 1.55s. |
| Hero ring | `+=140%` | Ring rotates -270deg whole timeline; giant FRONTEND drifts; camera scale capped 1.45; UI fades only last quarter to 0.25. Composition fits 100svh at rest. Radius 250/340/400px. |
| Particle | `+=105%` | Coalesce 0-68%, scatter 68-100% overlapping heading crossfade 62-92%. Cap 1800/700. Caption below, label top-left. |
| Person+wipe | `+=150%` | ONE pin. Wipe clips away 0-30% while portrait reveals 8-50% beneath. Copy 30-65%, mirrored fan 50-86%, arc 80-100%, glow throughout. Portrait+fan fit one viewport, head-safe crop. |
| Orbit | `+=135%` | Orbit 240deg whole timeline; chips counter-rotate by base angle + orbit (always upright); chip sets swap per tab overlapping panel crossfades 26-44% and 60-78%; final scale 1.03. Diameter `min(58svh,500px)`. |
| Corridor | `+=185%` | 3 project cards only, depths 0/-950/-1900, camera ends exactly 1900. Opacity/offset/z/click computed from live camera distance - counter, centred card and VISIT link always agree. Final frame Local Caregiver centred. Mobile stacked parallax panels. |
| Finale | flow | Masked reveal, liquid magnetic CTA, socials, back-to-top. |

Chip sets: Frontend React/Next.js/TypeScript/Tailwind; Motion
GSAP/ScrollTrigger/Lenis/Canvas; Full Stack Node.js/Express/MongoDB/JWT.

## Self-check before shipping animation changes

- [ ] 0.25-viewport steps: NO step pixel-identical, none blank.
- [ ] Reverse scroll clean; corridor projects 2-3 centred both ways.
- [ ] Progress bar 100% only at true bottom.
- [ ] Hero at rest fully inside viewport, giant type readable.
- [ ] Each corridor counter matches centred readable clickable card.
- [ ] Orbit chips upright; chip set matches active tab.
- [ ] Portrait head never cropped; portrait + fan together at end.
- [ ] Reload: no preloader repeat, no sliced hero text.
- [ ] Mobile: no horizontal overflow, chips inside viewport.
- [ ] Reduced motion: static readable, no pins/Lenis.

## Tuning knobs

- Lenis `lerp` 0.1, `SCRUB` 0.7 top of AgencyHome.jsx.
- Pin lengths `end: "+=X%"` - lengthen pin = stretch tweens, never add holds.
- Ring `--ring-radius` 250/340/400px; 8 cards = 45deg steps CSS+JS.
- Particles caps 1800/700, sample step 5.
- Corridor depths/camera z equal-opposite; 950px spacing drives counter.
- Orbit `--orbit-r` in global.css.
- Preloader: counter 0.8s, exit 0.85s, introDelay 0.95, CSS 1.55s together.

## Performance / accessibility

Transform/opacity/clip-path only; canvas redraws only on scrub
update; mobile smaller ring/fewer particles/stacked work, Lenis
off on touch; reduced-motion static fallback; no-JS content
visible; admin/api/services/lib untouched.

## Verify locally

```bash
npm install
npm run dev
npm run build   # needs Supabase env vars, placeholder values work
```
