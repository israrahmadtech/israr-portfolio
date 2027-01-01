import React from 'react'
import { Toaster } from 'react-hot-toast'
import ContactHero from '../../components/ContactHero/ContactHero'
import ContactSection from '../../components/ContactSection/ContactSection'
import NewsletterSection from '../../components/NewsletterSection/NewsletterSection'
import CallToAction from '../../components/CTA/CTA'
import FAQSection from '../../components/FAQ/FAQsection'

export const metadata = {
    title: "Contact",
    description:
        "Contact Israr Ahmad — MERN Stack and Next.js developer, open to work and collaborations.",
};

function Contact() {
    return (
        <div id='contact'>
            <Toaster position="top-right" />
            <ContactHero />
            <ContactSection />
            <NewsletterSection />
            <FAQSection />
            <CallToAction />
            <p className="text-sm 2xl:text-lg text-zinc-600 dark:text-zinc-400 mt-6 text-center">
                ⚡ Always here for questions or collaborations.
            </p>
        </div>
    )
}

export default Contact
