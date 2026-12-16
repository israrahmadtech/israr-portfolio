# Animation Blueprint - Pinned Scrollytelling Homepage (v6)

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

## Stages and pin budgets (v6)

Total pinned scroll: 100 + 90 + 100 + 100 + 150 = 540% of
viewport height (v5 610%, v4 715%, v3 1200%). v6 rule: every
0.25-viewport step must show SUBSTANTIAL motion (position/scale/
rotation), not just opacity or glow drift; panel/portrait/card
drift tweens fill every window including stage entry and exit.

| Stage | Pin | Continuous motion |
| --- | --- | --- |
| Preloader | ~0.9s | Counter, curtain lifts 0.85s; hero states SET first, intro 0.95s, no sliced text. Once per session, click skips, CSS auto-hide 1.55s. |
| Hero ring | `+=100%` | Ring rotates -180deg whole timeline = exactly one 45deg card per 0.25-viewport step; camera scale 1.07; headline stays 0.85 opacity, only bottom furniture fades. Title 3.6rem, ring 250px, radius 215/300/300px, fixed-height ring scene: whole hero ~670px, fits 959px rest height with margin. |
| Particle | `+=90%` | Particles coalesce 0-62%, scatter 66-100% overlapping heading crossfade. Cap 2600/900, radius 2-3.7, caption drifts full timeline clear of title. |
| Person+wipe | `+=100%` | ONE pin. Wipe clips 0-18%; portrait reveals horizontally (inset sides 27%->0, 0-36%), img scale 1.18->1 across the WHOLE timeline; copy 16-46% then drifts to -16; symmetric fan 40-72%, arc lift+scale to 100%. Portrait container aspect 3/4 max-h 56svh (image is square; object-cover, no stretch), pt-24 header safe zone. |
| Orbit | `+=100%` | Orbit 270deg whole timeline, chips counter-rotate upright; EVERY panel drifts (scale/y) in its window including Frontend entry, sequential crossfades 24-44% / 57-77%. Radius `min(29svh,252px)`, small chips so ScrollTrigger/JWT stay inside orbit and clear of tags. |
| Corridor | `+=150%` | EQUAL-SCALE in-place corridor (v6): phase t 0->2, card i centred at t=i at scale exactly 1.0, full opacity, clickable (|d|<0.3). Crossfade only |d| 0.32-0.5 with 34% side offset + rotationY 16deg; fully hidden outside, zero ghost overlap. Counter = round(t), switches at crossfade midpoint. Replaced perspective ramp: card depth never actually moved, so projects 2-3 stayed miniature. Mobile stacked panels. |
| Finale | flow | Masked reveal, liquid magnetic CTA, socials, back-to-top. |

Chip sets: Frontend React/Next.js/TypeScript/Tailwind; Motion
GSAP/ScrollTrigger/Lenis/Canvas; Full Stack Node.js/Express/MongoDB/JWT.

## Self-check before shipping animation changes

- [ ] 0.25-viewport steps: NO step pixel-identical, none blank.
- [ ] Reverse scroll clean; corridor projects 2-3 centred both ways.
- [ ] Progress bar 100% only at true bottom.
- [ ] Hero at rest fully inside viewport, giant type readable.
- [ ] Each corridor card reaches scale 1.0 centred (all three EQUAL size), counter matches, VISIT clickable, no ghost cards.
- [ ] Orbit chips upright; chip set matches active tab.
- [ ] Portrait head never cropped; portrait + fan together at end.
- [ ] Reload: no preloader repeat, no sliced hero text.
- [ ] Mobile: no horizontal overflow, chips inside viewport.
- [ ] Reduced motion: static readable, no pins/Lenis.

## Tuning knobs

- Lenis `lerp` 0.1, `SCRUB` 0.35 top of AgencyHome.jsx.
- Pin lengths `end: "+=X%"` - lengthen pin = stretch tweens, never add holds.
- Ring `--ring-radius` 215/300/300px; 8 cards = 45deg steps CSS+JS.
- Particles caps 2600/900, sample step 5.
- Corridor phase t 0->2; fade band |d| 0.32-0.5, clickable |d|<0.3, counter round(t).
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
