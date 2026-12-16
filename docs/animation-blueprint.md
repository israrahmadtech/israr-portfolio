# Animation Blueprint - Pinned Scrollytelling Homepage (v5)

Inspiration: https://noa-vale.aura.build/ (observed behaviour; library use inferred).
Stack: GSAP ScrollTrigger + CSS 3D + 2D canvas + Lenis inertia scrolling.
No Three.js / WebGL anywhere. Palette: background `#0a0611`,
accent `#8e51ff`, soft purple `#b388ff`, label purple `#c9a7ff`.

Main file: `app/components/Agency/AgencyHome.jsx`
Nav: `app/components/Agency/AgencyNav.jsx`
CSS helpers: `app/global.css` (ring/corridor/orbit 3D, liquid CTA, preloader)

## The dead-scroll rule (v4/v5, from live audits)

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
5. Progress bar is created LAST with `refreshPriority: -1` and a
   function-based end (`end: () => ScrollTrigger.maxScroll(window)`,
   `invalidateOnRefresh: true`), then `ScrollTrigger.refresh()`.
   v4 created it first: on refresh it measured the page before pin
   spacers existed and hit 100% halfway. Refresh order matters.
   No fixed stage label - each stage carries its own label in
   layout, so nothing fixed collides with controls or footer.
6. Lenis `lerp: 0.1`, ScrollTrigger `scrub: 0.35` - inertia
   without rubberiness.

## Stages and pin budgets (v5)

Total pinned scroll: 120 + 90 + 125 + 115 + 160 = 610% of
viewport height (v4 was 715%, v3 1200% plus a separate wipe).

| Stage | Pin | Continuous motion |
| --- | --- | --- |
| Preloader | ~0.9s | Counter, curtain lifts 0.85s; hero states SET first, intro 0.95s, no sliced text. Once per session, click skips, CSS auto-hide 1.55s. |
| Hero ring | `+=120%` | Ring rotates -270deg whole timeline; giant FRONTEND drifts; camera scale capped 1.2 + y drift; UI fades out last fifth. Title 4.4rem, ring 295px, radius 250/340/345px so title+controls+counter fit 959px rest height. |
| Particle | `+=90%` | Particles start near letter targets (+-55% viewport scatter) and coalesce visibly 0-62% (pow 0.75 easing, bright alpha), scatter 66-100% overlapping heading crossfade 56-86%. Cap 1800/700. |
| Person+wipe | `+=125%` | ONE pin. Wipe clips away 0-22%; portrait reveals HORIZONTALLY (clip inset sides 40%->0, 4-44%) so head is never sliced by a vertical wipe; img scale 1.22->1 across 4-89%. Copy 30-65%, symmetric fan (same baseline) 46-88%, arc lift 76-100%. Nav tracks About section. |
| Orbit | `+=115%` | Orbit 240deg whole timeline; chips counter-rotate (xPercent/yPercent -50 set in GSAP so labels stay centred+upright, even 90deg spacing); panel/chip crossfades SEQUENTIAL (out 24-34%, in 34-44%; out 57-67%, in 67-77%) so titles never overlap; final panel scale 1.09. Radius `min(32svh,285px)`. |
| Corridor | `+=160%` | Depths 0/-460/-920, camera ends 920, perspective 1400: next card already 75% scale, centred card full 640px readable, full-size window |dist|<190px clickable. Counter thresholds z>340 / z>800 (next card at 92% scale, previous faded out by dist>240) so counter never runs ahead. Distant cards side-offset x1.5, no ghost overlap. Mobile stacked panels. |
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

- Lenis `lerp` 0.1, `SCRUB` 0.35 top of AgencyHome.jsx.
- Pin lengths `end: "+=X%"` - lengthen pin = stretch tweens, never add holds.
- Ring `--ring-radius` 250/340/345px; 8 cards = 45deg steps CSS+JS.
- Particles caps 1800/700, sample step 5.
- Corridor depths/camera z equal-opposite; 460px spacing, counter thresholds 340/800.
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
