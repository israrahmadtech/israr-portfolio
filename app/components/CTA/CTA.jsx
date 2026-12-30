import Link from "next/link";

/**
 * Act 4 — Contact. One huge line, one button. The old version had a
 * paragraph, divider and three competing buttons.
 */
export default function CallToAction() {
  return (
    <section className="w-full px-[8vw] py-[22vh]">
      <p className="font-mono text-xs tracking-[0.35em] text-[var(--story-accent)]">
        NEXT
      </p>
      <h2
        className="mt-10 font-bold leading-[1.02] tracking-tight"
        style={{ fontSize: "clamp(2.6rem, 7vw, 6.5rem)" }}
      >
        Let&apos;s build
        <br />
        something real.
      </h2>
      <Link
        href="/contact"
        className="mt-14 inline-block rounded-full bg-[var(--story-accent)] px-9 py-4 text-sm font-medium text-white transition hover:opacity-90"
      >
        Start a project
      </Link>
    </section>
  );
}
