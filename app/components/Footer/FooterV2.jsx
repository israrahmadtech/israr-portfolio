import Link from "next/link";
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandWhatsapp,
  IconMail,
} from "@tabler/icons-react";
import { portfolioProfile, socialLinks } from "../../data/portfolio";

export default function FooterV2() {
  return (
    <footer className="relative border-t border-[#8e51ff]/25 bg-[#0a0611] text-white">
      <div className="mx-auto max-w-[1600px] px-5 py-14 sm:px-10 lg:px-16">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-4xl font-black uppercase tracking-tight sm:text-5xl">
              Israr Ahmad<span className="text-[#8e51ff]">.</span>
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-white/60">
              {portfolioProfile.footerDescription}
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-8 gap-y-3">
            {[
              { label: "Home", href: "/" },
              { label: "About", href: "/about" },
              { label: "Projects", href: "/projects" },
              { label: "Contact", href: "/contact" },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-xs font-bold uppercase tracking-[0.25em] text-white/75 transition-colors hover:text-[#b388ff]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex gap-3">
            {[
              { icon: <IconBrandGithub size={18} />, label: "GitHub", href: socialLinks.github },
              { icon: <IconBrandLinkedin size={18} />, label: "LinkedIn", href: socialLinks.linkedin },
              { icon: <IconBrandWhatsapp size={18} />, label: "WhatsApp", href: socialLinks.whatsapp },
              { icon: <IconMail size={18} />, label: "Email", href: socialLinks.email },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 transition-colors hover:border-[#8e51ff] hover:text-[#b388ff]"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-7 text-xs uppercase tracking-[0.25em] text-white/45 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {portfolioProfile.name}. All rights reserved.</p>
          <p>Built with Next.js, Tailwind CSS and GSAP</p>
        </div>
      </div>
    </footer>
  );
}
