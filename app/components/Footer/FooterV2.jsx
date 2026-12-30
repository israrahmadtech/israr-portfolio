import Link from "next/link";
import { portfolioProfile, socialLinks } from "../../data/portfolio";

/**
 * Typographic footer: links row, then the name cropped by the bottom
 * edge at monumental scale. No columns, no description paragraph.
 */
export default function FooterV2() {
  const socials = [
    { label: "GitHub", href: socialLinks.github },
    { label: "LinkedIn", href: socialLinks.linkedin },
    { label: "WhatsApp", href: socialLinks.whatsapp },
    { label: "Email", href: socialLinks.email },
  ];

  return (
    <footer className="relative w-full overflow-hidden border-t border-[#ede9f7]/12 px-[5vw] pt-14">
      <div className="flex flex-wrap items-center justify-between gap-6 font-mono text-[11px] uppercase tracking-[0.25em] text-[#ede9f7]/60">
        <p>© {new Date().getFullYear()} {portfolioProfile.name}</p>
        <nav className="flex flex-wrap gap-8">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="py-2 transition-colors hover:text-[var(--story-accent-soft)]"
            >
              {social.label} ↗
            </a>
          ))}
          <Link href="/resume" className="py-2 transition-colors hover:text-[var(--story-accent-soft)]">
            Resume
          </Link>
        </nav>
        <a href="#hero" className="py-2 transition-colors hover:text-[var(--story-accent-soft)]">
          Back to top ↑
        </a>
      </div>

      <p
        aria-hidden="true"
        className="text-outline pointer-events-none mt-10 translate-y-[18%] whitespace-nowrap text-center font-display font-black uppercase leading-[0.8] opacity-30"
        style={{ fontSize: "17.5vw" }}
      >
        Israr Ahmad
      </p>
    </footer>
  );
}
