import FeaturesSectionDemo from '@/app/components/AboutSection/features-section-demo-1'
import React from 'react'
import { portfolioProfile } from '@/app/data/portfolio'

function AboutSection() {
  return (
    <section id='about-section' className='pt-[8vw] md:pt-[5vw] pb-[3vw] w-full'>
      <h2 className='text-violet-500 font-semibold text-lg inline-block border-s-2 border-violet-500 ps-2 leading-6'>ABOUT ME</h2>
      <p className="text-violet-400 dark:text-violet-300 mt-2 text-sm">
        {portfolioProfile.aboutDescription}
      </p>
      <FeaturesSectionDemo />
    </section>
  )
}

export default AboutSection
