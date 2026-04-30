import React from 'react'
import TechSnippet from '../TechSnippet/TechSnippet'
import Typing from '../Typing/Typing'
import './Hero.css'
import StackSlide from '../StackSlide/StackSlide'
import Link from 'next/link'
import { IconBriefcase, IconDownload, IconMail } from '@tabler/icons-react'
import { portfolioProfile } from '../../data/portfolio'

function Hero() {
    return (
        <section id='hero' className='relative flex min-h-screen w-full items-center overflow-y-hidden bg-[radial-gradient(circle_at_top_left,rgba(139,92,246,0.22),transparent_28%),linear-gradient(180deg,rgba(94,14,192,0.05),transparent_70%)]'>
            <div className="ms-[5vw] me-[5vw] lg:me-0 left-content w-full">
                <p className="inline-flex rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1 text-xs sm:text-sm font-medium tracking-[0.24em] text-violet-500">FULL STACK DEVELOPER</p>

                <h1 className="my-2.5" style={{ fontSize: "clamp(2rem, 5vw , 5rem)", lineHeight: "clamp(2.5rem, 5vw + 1.5rem, 5.5rem)" }}>
                    I&apos;m <span className="name font-bold">{portfolioProfile.name}</span>
                    <br />
                    A <Typing />
                </h1>

                <p className="text-sm xs:text-md sm:text-[18px] 2xl:text-xl my-5 max-w-3xl leading-[1.9] text-gray-700 dark:text-gray-300">
                    {portfolioProfile.heroDescription}
                </p>

                <div className="flex flex-wrap gap-3 text-xs sm:text-sm 2xl:text-base text-zinc-700 dark:text-zinc-300">
                    <span className="rounded-full border border-violet-500/20 bg-white/70 px-4 py-2 backdrop-blur dark:bg-white/5">{portfolioProfile.role}</span>
                    <span className="rounded-full border border-violet-500/20 bg-white/70 px-4 py-2 backdrop-blur dark:bg-white/5">{portfolioProfile.company}</span>
                    <span className="hidden sm:inline rounded-full border border-violet-500/20 bg-white/70 px-4 py-2 backdrop-blur dark:bg-white/5">Supabase + Admin Systems</span>
                </div>

                <div className="mt-5 sm:mt-8 flex flex-wrap gap-4">
                    <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 text-sm sm:text-base rounded-xl bg-violet-500 px-4 sm:px-6 py-3 text-white font-medium
                            shadow-[0_18px_60px_-20px_rgba(139,92,246,0.85)] hover:bg-violet-600 transition"
                    >
                        <IconBriefcase size={18} />
                        Let&apos;s Work
                    </Link>

                    <Link
                        href="/resume"
                        className="inline-flex items-center gap-2 text-sm sm:text-base rounded-xl border border-violet-500/40
                            px-4 sm:px-6 py-3 text-violet-600 dark:text-violet-300
                            bg-white/60 dark:bg-violet-500/10 transition"
                    >
                        <IconDownload size={18} />
                        Download Resume
                    </Link>
                    <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 text-sm sm:text-base rounded-xl border border-zinc-300/70 px-4 sm:px-6 py-3 text-zinc-800 transition hover:border-violet-500/40 hover:text-violet-500 dark:border-white/10 dark:text-zinc-200"
                    >
                        <IconMail size={18} />
                        Contact Directly
                    </Link>
                </div>
            </div>
            <div className="w-full hidden lg:block">
                <TechSnippet />
            </div>
            <StackSlide />
            <div className="absolute -bottom-20 left-[40%] h-0 w-80 rounded-full shadow-[0_0_200px_350px_rgba(138,92,246,0.315)] dark:shadow-[0_0_300px_300px_rgba(139,92,246,0.6)] -z-1"></div>
        </section>
    )
}

export default Hero
