import RolesRail from "../components/scrolly/RolesRail";
import CallToAction from "../components/CTA/CTA";
import Hero from "../components/Hero/Hero";
import JourneyScene from "../components/JourneyScene/JourneyScene";
import ProjectSection from "../components/ProjectSection/ProjectSection";
import Strands from "../components/scrolly/Strands";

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
    <div>
      {/* No global fixed hairline: on the 070fd3f preview it read as a
          stray artefact crossing text at the bottom of every screen.
          The motif lives scene-locally only (roles rail, journey
          wire, strands fan) — one line system per screen. */}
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
