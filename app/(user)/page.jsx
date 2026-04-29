import AboutSection from "../components/AboutSection/AboutSection"
import CallToAction from "../components/CTA/CTA"
import FeatureSection from "../components/FeatureSection/FeatureSection"
import Hero from "../components/Hero/Hero"
import { ProcessSectionV2 } from "../components/ProcessSection/ProcessSectionV2"
import ProjectSection from "../components/ProjectSection/ProjectSection"
import { TechStackSectionV2 } from "../components/TechStackSection/TechStackSectionV2"
import { TestimonialSection } from "../components/TestimonialSection/TestimonialSection"


function Home() {
  return (
    <div>
      <Hero />
      <div className="container">
        <AboutSection />
      </div>
      <div className="container">
        <FeatureSection />
      </div>
      <div className="container">
        <ProjectSection />
      </div>
      <div className="container">
        <TechStackSectionV2 />
      </div>
      <div className="container">
        <ProcessSectionV2 />
      </div>
      <div className="container">
        <TestimonialSection />
      </div>
      <div className="container">
        <CallToAction />
      </div>
    </div>
  )
}

export default Home
