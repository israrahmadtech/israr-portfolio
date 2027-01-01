export const dynamic = "force-dynamic";
import { ProjectCard } from '../../components/ProjectCard/ProjectCard';
import { getProjects } from '@/services/projects';

export const metadata = {
  title: "Projects",
  description:
    "Projects by Israr Ahmad — personal and collaborative builds with the MERN stack and Next.js.",
};

async function Projects() {
  const projects = await getProjects();

  // Filter Top projects
  const topProjects = projects.filter(p => p.category === "Top");
  // Filter Featured projects
  const advanceProjects = projects.filter(p => p.category === "Advance");
  // Filter Core projects
  const intermediateProjects = projects.filter(p => p.category === "Intermediate");
  // Filter Learning projects
  const beginnerProjects = projects.filter(p => p.category === "Beginner");

  return (
    <div className='w-full h-auto container'>
      <h2 className="text-center pt-10 pb-5 text-3xl md:text-4xl 2xl:text-5xl font-bold text-zinc-900 dark:text-white">
        My{" "}
        <span className="relative inline-block text-violet-500">
          Projects
          <span className="text-sm md:text-base 2xl:text-lg font-semibold px-2 py-0.5 rounded-full bg-violet-500/15 text-violet-500 relative -top-5">
            {projects?.length}
          </span>
          <span className="absolute left-0 -bottom-1 w-full h-[3px] bg-violet-500/40 rounded-full" />
        </span>
      </h2>
      <p className="text-center max-w-2xl mx-auto text-violet-500 dark:text-violet-300 2xl:text-lg">
        A showcase of my personal and collaborative projects built with the MERN
        stack and Next.js — React.js, Node.js, Express, MongoDB, and Tailwind CSS.
        Each project highlights clean UI, robust APIs, and practical real-world
        implementations.
      </p>

      {/* TOP PROJECTS */}
      {
        topProjects.length > 0 &&
        <section id='feature-projects' className='py-[6vw] md:py-[3vw] w-full'>
          <h2 className='text-violet-500 font-semibold text-lg 2xl:text-2xl inline-block border-s-2 border-violet-500 ps-2 leading-6'>TOP PROJECTS</h2>
          <p className="text-violet-400 dark:text-violet-300 mt-2 text-sm 2xl:text-lg">
            A selection of projects demonstrating my skills and problem-solving approach through complete, end-to-end systems.
          </p>
          <div className="pt-[6vw] sm:pt-[2vw] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
            {topProjects.map(project => (
              <ProjectCard key={project?.id + "-1"} project={project} largeText />
            ))}
          </div>
        </section>
      }

      {/* ADVANCE PROJECTS */}
      {
        advanceProjects.length > 0 &&
        <section id='advance-projects' className='py-[6vw] md:py-[3vw] w-full'>
          <h2 className='text-violet-500 font-semibold text-lg 2xl:text-2xl inline-block border-s-2 border-violet-500 ps-2 leading-6'>ADVANCE PROJECTS</h2>
          <p className="text-violet-400 dark:text-violet-300 mt-2 text-sm 2xl:text-lg">
            Best work that represents my strongest skills and problem-solving ability.
          </p>
          <div className="pt-[6vw] sm:pt-[2vw] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
            {advanceProjects.map(project => (
              <ProjectCard key={project?.id + "-1"} project={project} largeText />
            ))}
          </div>
        </section>
      }

      {/* INTERMEDIATE PROJECTS */}
      {
        intermediateProjects.length > 0 &&
        <section id='intermediate-projects' className='py-[6vw] md:py-[3vw] w-full'>
          <h2 className='text-violet-500 font-semibold text-lg 2xl:text-2xl inline-block border-s-2 border-violet-500 ps-2 leading-6'>INTERMEDIATE PROJECTS</h2>
          <p className="text-violet-400 dark:text-violet-300 mt-2 text-sm 2xl:text-lg">
            Solid, well-structured projects built to strengthen real-world development skills.
          </p>
          <div className="pt-[6vw] sm:pt-[2vw] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
            {intermediateProjects.map(project => (
              <ProjectCard key={project?.id + "-2"} project={project} largeText />
            ))}
          </div>
        </section>
      }

      {/* BEGINNER PROJECTS */}
      {
        beginnerProjects.length > 0 &&
        <section id='beginner-projects' className='py-[6vw] md:py-[3vw] w-full'>
          <h2 className='text-violet-500 font-semibold text-lg 2xl:text-2xl inline-block border-s-2 border-violet-500 ps-2 leading-6'>BEGINNER PROJECTS</h2>
          <p className="text-violet-400 dark:text-violet-300 mt-2 text-sm 2xl:text-lg">
            Smaller projects and experiments created while learning new concepts and tools.
          </p>
          <div className="pt-[6vw] sm:pt-[2vw] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
            {beginnerProjects.map(project => (
              <ProjectCard key={project?.id + "-3"} project={project} largeText />
            ))}
          </div>
        </section>
      }
    </div>
  )
}

export default Projects
