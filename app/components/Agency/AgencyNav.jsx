"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { IconMenu2, IconX } from "@tabler/icons-react";
import DarkModeToggle from "../DarkMode/DarkMode";

const links = [
  { label: "Home", href: "/", section: "hero" },
  { label: "Work", href: "/#work", section: "work" },
  { label: "Services", href: "/#services", section: "services" },
  { label: "About", href: "/about", section: "about" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/#contact", section: "contact" },
];

export default function AgencyNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Active nav state tracks the homepage section in view. */
  useEffect(() => {
    if (pathname !== "/") return undefined;
    const sections = links
      .map((link) => link.section && document.getElementById(link.section))
      .filter(Boolean);
    if (!sections.length) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  const isActive = (link) =>
    pathname === "/"
      ? link.section === activeSection
      : pathname === link.href;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[60] transition-colors duration-300 ${
        scrolled || open ? "border-b border-[#8e51ff]/25 bg-[#0a0611]/85 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-[1600px] items-center justify-between px-5 sm:px-10 lg:px-16">
        <Link href="/" className="text-lg font-black uppercase tracking-tight text-white">
          Israr<span className="text-[#8e51ff]">.</span>
          <span className="ml-2 hidden text-[11px] font-semibold uppercase tracking-[0.3em] text-white/55 sm:inline">
            Frontend Developer
          </span>
        </Link>

        <div className="hidden items-center gap-9 lg:flex">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`text-xs font-bold uppercase tracking-[0.25em] transition-colors hover:text-[#b388ff] ${
                isActive(link) ? "text-[#b388ff]" : "text-white/80"
              }`}
            >
              <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[#8e51ff] align-middle opacity-0 transition-opacity data-[active=true]:opacity-100" data-active={isActive(link)} />
              {link.label}
            </Link>
          ))}
          <DarkModeToggle className="!static" />
          <a
            href="/IsrarAhmadResume.pdf"
            download
            className="rounded-full bg-[#8e51ff] px-6 py-3 text-xs font-bold uppercase tracking-widest text-white transition-colors hover:bg-[#7c3aed]"
          >
            Resume
          </a>
        </div>

        <div className="flex items-center gap-4 lg:hidden">
          <DarkModeToggle className="!static" />
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white"
          >
            {open ? <IconX className="h-5 w-5" /> : <IconMenu2 className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-white/10 px-5 pb-8 pt-4 lg:hidden">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-3xl font-black uppercase tracking-tight text-white transition-colors hover:text-[#b388ff]"
            >
              {link.label}
            </Link>
          ))}
          <a
            href="/IsrarAhmadResume.pdf"
            download
            className="mt-5 inline-block rounded-full bg-[#8e51ff] px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-white"
          >
            Download Resume
          </a>
        </div>
      )}
    </header>
  );
}
