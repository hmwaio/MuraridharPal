import { motion } from "framer-motion";
import ProjectCard from "../components/ui/ProjectCard";
import { PROJECTS } from "../data/projects";

function ProjectsPage() {
  const featuredProjects = PROJECTS.filter((project) => project.featured);

  const otherProjects = PROJECTS.filter((project) => !project.featured);

  return (
    <main className="relative min-h-screen overflow-hidden bg-bg-primary text-[#EAE7DF]">
      {/* Ambient Glow */}
      <div className="absolute -left-24 top-0 h-80 w-[400px] rounded-full bg-[#C89B63]/10 blur-[120px]" />

      <div className="absolute bottom-0 -right-24 h-80 w-[400px] rounded-full bg-[#6D83F2]/10 blur-[120px]" />

      <section className="relative mx-auto max-w-7xl px-6 pb-24 pt-32 md:px-10">
        {/* Hero */}
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.6,
          }}
          className="mb-20"
        >
          <p className="mb-4 text-sm uppercase tracking-[0.25em] text-[#C89B63]">
            Selected Work
          </p>

          <h1 className="heading-font text-5xl leading-[0.95] md:text-7xl">
            Engineering products
            <br />
            with thoughtful
            <span className="text-[#C89B63]"> craftsmanship</span>
          </h1>

          <p className="mt-8 max-w-3xl text-lg leading-8 text-zinc-400">
            A collection of systems, applications, and ideas I’ve been building
            across real-time communication, DevOps, AI/ML, and modern web
            engineering.
          </p>
        </motion.div>

        {/* Featured Projects */}
        {featuredProjects.length > 0 && (
          <section className="mb-28">
            <div className="mb-10 flex items-center gap-4">
              <div className="h-px w-14 bg-[#C89B63]/40" />

              <h2 className="heading-font text-4xl">Featured Projects</h2>
            </div>

            <div className="grid gap-10 lg:grid-cols-2">
              {featuredProjects.map((project) => (
                <ProjectCard key={project.id} {...project} />
              ))}
            </div>
          </section>
        )}

        {/* Other Projects */}
        {otherProjects.length > 0 && (
          <section>
            <div className="mb-10 flex items-center gap-4">
              <div className="h-px w-14 bg-white/20" />

              <h2 className="heading-font text-4xl">
                Experiments & Explorations
              </h2>
            </div>

            <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
              {otherProjects.map((project) => (
                <ProjectCard key={project.id} {...project} />
              ))}
            </div>
          </section>
        )}
      </section>
    </main>
  );
}

export default ProjectsPage;
