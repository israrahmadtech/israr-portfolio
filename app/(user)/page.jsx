import AboutSection from "../components/AboutSection/AboutSection";
import CallToAction from "../components/CTA/CTA";
import Hero from "../components/Hero/Hero";
import JourneyScene from "../components/JourneyScene/JourneyScene";
import ProjectSection from "../components/ProjectSection/ProjectSection";
import ThroughLine from "../components/scrolly/ThroughLine";
import Strands from "../components/scrolly/Strands";

/**
 * One story: who I am -> what I build -> the journey -> proof ->
 * contact. Feature / TechStack / Process / Testimonial sections were
 * cut from the home page: they repeated the same claims in dense
 * grids and made the page read congested. Their components and data
 * remain in the codebase.
 */
function Home() {
  return (
    <div>
      {/* Story chrome first in DOM: the fixed thread (z-0) stays behind
          every act's positioned content, exactly as when it sat before
          <main> in the root layout — but now only the home story pays
          for its ScrollTrigger and scroll maths. */}
      <ThroughLine />
      <Hero />
      <AboutSection />
      <JourneyScene />
      <ProjectSection />
      <Strands />
      <CallToAction />
    </div>
  );
}

export default Home;
