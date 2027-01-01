import RolesRail from "../components/scrolly/RolesRail";
import CallToAction from "../components/CTA/CTA";
import Hero from "../components/Hero/Hero";
import JourneyScene from "../components/JourneyScene/JourneyScene";
import ProjectSection from "../components/ProjectSection/ProjectSection";
import Strands from "../components/scrolly/Strands";
import ThroughLine from "../components/scrolly/ThroughLine";

/* ISR, not per-request rendering: the only server data on this page
   is the two proof projects, yet the Supabase fetch (uncached by
   default) made every home visit wait on a database round trip
   before first byte. Segment config only counts in a page/layout
   file — the `force-dynamic` export that sat in ProjectSection.jsx
   was ignored there. Five minutes keeps admin edits near-live
   while visitors get the cached page; a failed fetch at build
   self-heals on the first revalidation instead of sticking. */
export const revalidate = 300;

/**
 * One story: who I am -> what I build -> the journey -> proof ->
 * contact. Feature / TechStack / Process / Testimonial sections were
 * cut from the home page: they repeated the same claims in dense
 * grids and made the page read congested. Their components and data
 * remain in the codebase.
 */
function Home() {
  return (
    <div className="relative">
      {/* ONE continuous SVG thread, page start to end (user verdict
          2027-01-01 on 5569449: three small section-local SVGs were
          not continuous — the visitor must follow one SVG the whole
          way). It replaces the roles rail, journey wire and strands
          fan; those systems are subtracted, not layered under it. */}
      <ThroughLine />
      <Hero />
      <RolesRail />
      <JourneyScene />
      <ProjectSection />
      <Strands />
      <CallToAction />
    </div>
  );
}

export default Home;
