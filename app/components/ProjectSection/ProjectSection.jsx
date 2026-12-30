export const dynamic = "force-dynamic";
import Link from "next/link";
import EditorialProjects from "./EditorialProjects";
import { getProjects } from "@/services/projects.js";

/**
 * Act 3 — Proof. SharkNutrition leads: it is the newest production
 * work (live ecommerce, separate Next.js admin, Brevo email). Facts
 * only, no invented metrics. Database projects follow editorially.
 */
const FEATURED = {
  id: "sharknutrition",
  title: "Shark Nutrition",
  role: "Full-stack build",
  year: "2026",
  accent: "#a678ff",
  preview: "https://www.sharknutrition.pk",
  outcome:
    "Live ecommerce storefront rebuilt in Next.js with a separate admin on its own server — orders, coupons, blog, dashboard charts and Brevo order emails.",
  tech: ["Next.js", "MongoDB", "Tailwind", "Brevo"],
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
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="story-eyebrow text-[#ede9f7]/50">
            <span className="text-[var(--story-accent)]">02</span> — Selected work
          </p>
          <h2 className="mt-8 font-display font-extrabold uppercase leading-[0.95] text-[#ede9f7]" style={{ fontSize: "clamp(1.9rem, 7vw, 6.5rem)" }}>
            Proof,{" "}
            <span className="font-serif font-normal normal-case italic text-[var(--story-accent)]">not</span>{" "}
            promises.
          </h2>
        </div>
        <Link
          href="/projects"
          className="group py-2 font-mono text-xs uppercase tracking-[0.3em] text-[#ede9f7]"
        >
          All projects ({projects.length}) →
          <span className="mt-2 block h-[2px] w-full origin-left bg-gradient-to-r from-[var(--story-accent-deep)] to-[var(--story-accent-soft)] transition-transform duration-500 group-hover:scale-x-50 group-focus-visible:scale-x-50" />
        </Link>
      </div>

      <EditorialProjects featured={FEATURED} projects={rest} />
    </section>
  );
}

export default ProjectSection;
