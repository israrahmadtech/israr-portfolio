export const dynamic = "force-dynamic";
import EditorialProjects from "./EditorialProjects";
import { getProjects } from "@/services/projects.js";

/**
 * Act 3 — Proof. SharkNutrition leads: it is the newest production
 * work (live ecommerce, separate Next.js admin, Brevo email). Facts
 * only, no invented metrics, one line of copy per project — the
 * heading scene and project scenes live in EditorialProjects.
 */
const FEATURED = {
  id: "sharknutrition",
  title: "Shark Nutrition",
  role: "Full-stack build",
  year: "2026",
  accent: "#a678ff",
  preview: "https://www.sharknutrition.pk",
  outcome: "Live ecommerce + its own admin. Orders, coupons, blog, email.",
  tech: ["Next.js", "MongoDB", "Brevo"],
};

async function ProjectSection() {
  let projects = [];
  try {
    projects = await getProjects();
  } catch {
    projects = [];
  }
  const top = projects.filter((p) => p.category === "Top");
  const rest = (top.length ? top : projects).slice(0, 2);

  return (
    <section id="projects" className="relative w-full overflow-hidden px-[var(--story-gutter)] py-[var(--story-section-y)]">
      <EditorialProjects featured={FEATURED} projects={rest} count={projects.length} />
    </section>
  );
}

export default ProjectSection;
