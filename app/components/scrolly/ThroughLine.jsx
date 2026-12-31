/**
 * Background hairline only (Round 128 repair, simplified Round 133).
 * The preview showed competing orbs/lines and lines crossing text, so
 * this global thread carries no orb, lit segment, glow or morph: the
 * ONE travelling orb belongs to the local scene (roles rail / journey
 * wire). A single static, very faint curve rests in the bottom margin band on
 * desktop screens (94-96% of viewport height) behind the content,
 * below  * the hero tagline/CTA row and every centred scene's copy, so it
 * never crosses readable text; phones get no global line at all, so
 * nothing competes with the scene-local motif there. No client JS,
 * no whole-page ScrollTrigger and no per-scroll repaint for a
 * background detail nobody should be watching.
 */
export default function ThroughLine() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 hidden overflow-hidden md:block"
    >
      <svg
        viewBox="0 0 1600 900"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <path
          d="M-60 862 C 240 842, 520 872, 800 855 C 1080 838, 1360 870, 1660 850"
          fill="none"
          stroke="#c4b5fd"
          strokeOpacity="0.16"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
