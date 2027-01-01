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
  /* Only the fields EditorialProjects actually reads cross into the
     client component: full DB rows (description, tech, timestamps…)
     were serialised into every home page payload for two projects
     that render a title, an image and a link. */
  const rest = (top.length ? top : projects).slice(0, 2).map((p) => ({
    id: p.id,
    title: p.title,
    image: p.image,
    preview: p.preview,
    github: p.github,
    role: p.role,
    year: p.year,
    outcome: p.outcome,
  }));

  return (
    <section id="projects" className="relative w-full overflow-hidden px-[var(--story-gutter)] py-[var(--story-section-y)]">
      <EditorialProjects featured={FEATURED} projects={rest} count={projects.length} />
    </section>
  );
}

export default ProjectSection;
