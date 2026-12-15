import AgencyNav from "../components/Agency/AgencyNav";
import FooterV2 from "../components/Footer/FooterV2";

/*
  Agency layout: slim fixed top nav + normal document scroll.
  The old 350px sidebar and inner scroll container fought the
  scroll-based GSAP storytelling, so both are gone. ScrollTrigger
  now works against the window like a standard agency site.
*/
export default function UserLayout({ children }) {
  return (
    <div id="root" className="relative min-h-screen w-full bg-[#0a0611]">
      <AgencyNav />
      <main id="main" className="relative w-full pt-20">
        {children}
      </main>
      <FooterV2 />
    </div>
  );
}
