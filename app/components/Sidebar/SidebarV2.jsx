'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { IconHome, IconInfoCircle, IconMenu2, IconX, IconPhoneCall, IconFileText, IconRocket, IconMail } from "@tabler/icons-react";
import { FaLinkedin, FaWhatsapp, FaGithub } from 'react-icons/fa6'
import Image from 'next/image'
import './Sidebar.css'
import { portfolioProfile, socialLinks } from '../../data/portfolio'

export default function SidebarV2() {
    const pathname = usePathname()
    const [isSidebarOpen, setIsSidebarOpen] = useState(true)

    const navItems = [
        { name: 'Home', path: '/', icon: <IconHome className="w-5 h-5" /> },
        { name: 'About', path: '/about', icon: <IconInfoCircle className="w-5 h-5" /> },
        { name: 'Projects', path: '/projects', icon: <IconRocket className="w-5 h-5" /> },
        { name: 'Contact', path: '/contact', icon: <IconPhoneCall className="w-5 h-5" /> },
        { name: 'Highlights', path: '/highlights', icon: <IconFileText className="w-5 h-5" /> },
        { name: 'My Resume', path: '/resume', icon: <IconFileText className="w-5 h-5" /> },
    ]

    const socialMedia = [
        { name: 'Linkedin', icon: <FaLinkedin className='text-2xl md:text-3xl' />, link: socialLinks.linkedin },
        { name: 'Github', icon: <FaGithub className='text-2xl md:text-3xl' />, link: socialLinks.github },
        { name: 'Whatsapp', icon: <FaWhatsapp className='text-2xl md:text-3xl' />, link: socialLinks.whatsapp },
        { name: 'Email', icon: <IconMail className='text-2xl md:text-3xl' />, link: socialLinks.email },
    ]

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth <= 1654) {
                setIsSidebarOpen(false)
            } else {
                setIsSidebarOpen(true)
            }
        };
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize)
    }, [])

    useEffect(() => {
        const handleClickOutside = (e) => {
            const sidebar = document.getElementById('sidebar')
            if (sidebar && !sidebar.contains(e.target) && window.innerWidth <= 1654) {
                setIsSidebarOpen(false)
            }
        }

        if (isSidebarOpen && window.innerWidth <= 1654) {
            document.addEventListener('click', handleClickOutside)
        }

        return () => document.removeEventListener('click', handleClickOutside)
    }, [isSidebarOpen])

    return (
        <>
            <aside
                id='sidebar'
                className={`group/sidebar static z-50 flex h-screen w-70 flex-col border-r border-violet-500/15 bg-white p-5 shadow-violet-500 transition-transform duration-500 dark:bg-[#000] md:w-88
          ${isSidebarOpen ? 'translate-x-0 shadow-md' : '-translate-x-[100%]'}`}
            >
                <div className="mb-8 flex flex-col items-center">
                    <div className="relative aspect-square w-[80%]">
                        <Image
                            src="/israr7.png"
                            alt="Israr's Profile"
                            fill
                            priority
                            sizes="(max-width: 640px) 80vw, (max-width: 1024px) 300px, 300px"
                            className="rounded-full border-3 border-violet-300 bg-[#5e0ec042] object-cover transition-all group-hover/sidebar:border-violet-500"
                        />
                    </div>
                    <strong className="mt-2 text-center text-2xl">{portfolioProfile.brand}</strong>
                    <span className="mt-1 text-center text-sm text-zinc-500 dark:text-zinc-400">{portfolioProfile.role}</span>
                </div>

                <nav className="flex-1">
                    <ul className="space-y-2 overflow-y-auto">
                        {navItems.map((item) => (
                            <li key={item.path}>
                                <Link
                                    href={item.path}
                                    onClick={() => {
                                        if (window.innerWidth <= 1654) setIsSidebarOpen(false)
                                    }}
                                    className={`flex items-center gap-2 rounded-full px-4 py-2 text-lg transition-all hover:bg-gray-700 hover:text-white
                    ${pathname === item.path ? 'bg-violet-800 text-white' : ''}`}
                                >
                                    {item.icon}
                                    {item.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="mt-auto border-t border-violet-300 pt-2">
                    <span className="text-lg text-violet-500">Find With Me</span>
                    <div className="mt-2 flex justify-center gap-3">
                        {socialMedia?.map((account, index) => (
                            <a key={index + "social"} href={account?.link} target="_blank" rel="noreferrer"
                                className="group relative flex h-11 w-11 items-center justify-center rounded-full bg-gray-300 transition-all hover:text-white dark:bg-gray-700 md:h-14 md:w-14">
                                <span className='absolute z-10'>{account?.icon}</span>
                                <span className='absolute left-0 right-0 z-[1] h-11 w-11 scale-0 rounded-full bg-violet-500 transition-transform duration-300 group-hover:scale-100 md:h-14 md:w-14'></span>
                            </a>
                        ))}
                    </div>
                </div>

                <button
                    className={`ham-burger-btn absolute top-5 rounded-md bg-gray-200 p-2 transition-all hover:bg-gray-700 dark:bg-gray-800 ${isSidebarOpen ? 'right-3' : '-right-13'}`}
                    onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                >
                    {isSidebarOpen ? <IconX className="w-6 h-6" /> : <IconMenu2 className="w-6 h-6" />}
                </button>
            </aside>
        </>
    )
}
