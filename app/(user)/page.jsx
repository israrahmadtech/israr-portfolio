import AboutSection from "../components/AboutSection/AboutSection";
import CallToAction from "../components/CTA/CTA";
import Hero from "../components/Hero/Hero";
import ProjectSection from "../components/ProjectSection/ProjectSection";

/**
 * One story, four beats: who I am -> what I build -> proof -> contact.
 * Feature / TechStack / Process / Testimonial sections were cut from the
 * home page: they repeated the same claims in dense grids and made the
 * page read congested. Their components and data remain in the codebase.
 */
function Home() {
  return (
    <div>
      <Hero />
      <AboutSection />
      <ProjectSection />
      <CallToAction />
    </div>
  );
}

export default Home;
