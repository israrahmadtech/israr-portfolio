import Link from "next/link";
import {
    IconBrandGithub,
    IconBrandLinkedin,
    IconBrandWhatsapp,
    IconMail,
} from "@tabler/icons-react";
import { portfolioProfile, socialLinks } from "@/app/data/portfolio";

export default function FooterV2() {
    return (
        <footer className="mt-[6vw] w-full border-t border-zinc-200 bg-violet-900 text-white dark:border-violet-500/30 dark:bg-violet-900 lg:mt-[4vw]">
            <div className="container py-14">
                <div className="flex flex-col gap-12 lg:flex-row lg:justify-between">
                    <div>
                        <h3 className="text-3xl font-bold">
                            {portfolioProfile.name}
                        </h3>
                        <p className="mt-3 max-w-md text-base leading-relaxed">
                            {portfolioProfile.footerDescription}
                        </p>
                    </div>

                    <div className="flex gap-20">
                        <div>
                            <h4 className="text-base font-semibold">
                                Navigation
                            </h4>
                            <ul className="mt-4 space-y-3 text-sm">
                                {["Home", "About", "Projects", "Contact"].map((item) => (
                                    <li key={item}>
                                        <Link
                                            href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                                            className="transform transition-colors duration-300 hover:scale-105"
                                        >
                                            {item}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-base font-semibold">
                                Socials
                            </h4>
                            <ul className="mt-4 space-y-3 text-sm">
                                {[
                                    { icon: <IconBrandGithub size={18} />, label: "GitHub", href: socialLinks.github },
                                    { icon: <IconBrandLinkedin size={18} />, label: "LinkedIn", href: socialLinks.linkedin },
                                    { icon: <IconBrandWhatsapp size={18} />, label: "WhatsApp", href: socialLinks.whatsapp },
                                    { icon: <IconMail size={18} />, label: "Email", href: socialLinks.email },
                                ].map((social) => (
                                    <li
                                        key={social.label}
                                        className="flex items-center gap-3 transition-colors duration-300 hover:text-violet-400"
                                    >
                                        {social.icon}
                                        <a
                                            href={social.href}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="hover:underline"
                                        >
                                            {social.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-zinc-200 pt-8 dark:border-violet-500/30 md:flex-row">
                    <p className="text-sm">
                        © {new Date().getFullYear()} {portfolioProfile.name}. All rights reserved.
                    </p>

                    <p className="text-sm">
                        Built with care using Next.js, Tailwind CSS, and Supabase
                    </p>
                </div>
            </div>
        </footer>
    );
}
