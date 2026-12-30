export const dynamic = "force-dynamic";
import Link from "next/link";
import { ProjectCard } from "../ProjectCard/ProjectCard";
import { getProjects } from "@/services/projects.js";

/**
 * Act 3 — Proof. Big heading, three projects, one link. No intro
 * paragraph, no gradient button chrome.
 */
async function ProjectSection() {
  const projects = await getProjects();
  const topProjects = projects.filter((p) => p.category === "Top");

  if (!topProjects?.length) return null;

  return (
    <section id="projects" className="w-full px-[8vw] py-[18vh]">
      <p className="font-mono text-xs tracking-[0.35em] text-[var(--story-accent)]">
        SELECTED WORK
      </p>
      <h2
        className="mt-10 font-bold leading-[1.05] tracking-tight"
        style={{ fontSize: "clamp(2.2rem, 5.5vw, 5rem)" }}
      >
        Proof, not promises.
      </h2>

      <div className="mt-20 grid grid-cols-1 gap-14 md:grid-cols-2 lg:grid-cols-3">
        {topProjects.slice(0, 3).map((project) => (
          <ProjectCard key={project?.id} project={project} />
        ))}
      </div>

      <Link
        href="/projects"
        className="mt-16 inline-block font-mono text-sm tracking-[0.25em] text-[var(--story-accent)] transition-opacity hover:opacity-60"
      >
        ALL PROJECTS ({projects.length}) →
      </Link>
    </section>
  );
}

export default ProjectSection;
