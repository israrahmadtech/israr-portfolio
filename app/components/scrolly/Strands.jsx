/**
 * Tools act. Server component on purpose: the pill stack is static
 * markup with no hooks or handlers, so it must not ship JS or
 * hydrate — the only motion here is the global thread behind it,
 * which ThroughLine already owns. (It carried "use client" from
 * the old fan-SVG build, whose animation code is long subtracted;
 * the directive outlived the code that needed it.)
 *
 * The old seven-strand fan SVG is subtracted (user
 * verdict 2027-01-01: one continuous SVG from page start to end,
 * not three section-local ones). The ONE global thread
 * (ThroughLine) now passes straight down behind this pill stack —
 * the solid pill backgrounds mask it, so the line reads as running
 * through the tools and out the other side, on its way to the
 * finale. Labels only; the detail lives on the About page. No
 * pin, no local animation: the thread's travel is the motion.
 */
const TOOLS = ["Next.js", "React", "GSAP", "TypeScript", "Node.js", "MongoDB", "Tailwind"];

export default function Strands() {
  return (
    <section
      id="strands"
      aria-labelledby="strands-heading"
      className="story-atmosphere relative flex min-h-[68svh] w-full items-center justify-center overflow-hidden py-[3svh]"
    >
      {/* sr-only heading, same as RolesRail: a named landmark with
          no heading is skipped by heading navigation, and the
          labels are the visual — no visible title competing. */}
      <h2 id="strands-heading" className="sr-only">
        Tools I build with
      </h2>
      {/* Pitch keeps the old fan rhythm (7.2svh centres) so the
          stack composes at the same height the fan plateau did;
          short screens pin the pitch in global.css so pills never
          overlap. */}
      <ul className="strand-list flex flex-col items-center justify-center gap-[max(0px,calc(7.2svh-2.25rem))]">
        {TOOLS.map((tool) => (
          <li
            key={tool}
            /* Left padding carries the pill's 1.75rem PLUS the
               tracking unit that trails the last glyph, so the word
               rests centred in the pill. Tracking reads the action
               token (0.3em desktop) instead of a hard-coded copy,
               so phones tighten like every other tracked voice.
               Solid ink background: the global thread passes behind
               the stack and the pill masks it. */
            className="strand-label rounded-full bg-[#0a0812] pl-[calc(1.75rem_+_var(--story-action-tracking))] pr-7 ring-1 ring-[#ede9f7]/10 py-1.5 font-display text-lg font-bold uppercase leading-6 tracking-[var(--story-action-tracking)] text-[#ede9f7] md:text-xl"
          >
            {tool}
          </li>
        ))}
      </ul>
    </section>
  );
}
