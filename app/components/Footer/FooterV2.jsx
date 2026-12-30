import Link from "next/link";
import { portfolioProfile, socialLinks } from "../../data/portfolio";

/**
 * Minimal footer: name, four social links, one line. The old footer had
 * a description paragraph plus Navigation and Socials columns repeating
 * the top bar.
 */
export default function FooterV2() {
  const socials = [
    { label: "GitHub", href: socialLinks.github },
    { label: "LinkedIn", href: socialLinks.linkedin },
    { label: "WhatsApp", href: socialLinks.whatsapp },
    { label: "Email", href: socialLinks.email },
  ];

  return (
    <footer className="w-full border-t border-zinc-200 px-[8vw] py-12 dark:border-white/10">
      <div className="flex flex-wrap items-center justify-between gap-6">
        <p className="font-mono text-sm tracking-[0.25em]">
          {portfolioProfile.name.toUpperCase()}
        </p>
        <nav className="flex gap-8">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-zinc-500 transition-colors hover:text-[var(--story-accent)] dark:text-zinc-400"
            >
              {social.label}
            </a>
          ))}
          <Link
            href="/resume"
            className="text-sm text-zinc-500 transition-colors hover:text-[var(--story-accent)] dark:text-zinc-400"
          >
            Resume
          </Link>
        </nav>
      </div>
      <p className="mt-10 text-xs text-zinc-400 dark:text-zinc-500">
        © {new Date().getFullYear()} {portfolioProfile.name}
      </p>
    </footer>
  );
}
