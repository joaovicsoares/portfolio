import { ExternalLink, Github } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Calendario",
    description: "A calendar scheduling application built with C# for managing events and appointments efficiently.",
    tags: ["C#", ".NET", "Calendar"],
    github: "https://github.com/joaovicsoares/Calendario",
  },
  {
    title: "SSO",
    description: "Single Sign-On authentication system implementing secure, centralized identity management.",
    tags: ["C#", ".NET", "Auth"],
    github: "https://github.com/joaovicsoares/SSO",
  },
  {
    title: "StalkerBot",
    description: "An automation bot built with Python for monitoring and tracking activities across platforms.",
    tags: ["Python", "Bot", "Automation"],
    github: "https://github.com/joaovicsoares/StalkerBot",
  },
  {
    title: "Task-Hub",
    description: "A task management hub built with TypeScript for organizing and tracking development workflows.",
    tags: ["TypeScript", "React", "Tasks"],
    github: "https://github.com/joaovicsoares/Task-Hub",
  },
  {
    title: "App-Financas",
    description: "A personal finance application for tracking expenses, income, and financial goals.",
    tags: ["TypeScript", "React", "Finance"],
    github: "https://github.com/joaovicsoares/App-Financas",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">Portfolio</p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Featured <span className="text-gradient-cyan">Work</span>
          </h2>
          <p className="mt-4 max-w-xl text-muted-foreground">
            A selection of projects that showcase my skills across different technologies and domains.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <motion.a
              key={project.title}
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group flex flex-col rounded-xl border border-border/50 bg-card/50 p-6 transition-all hover:border-primary/30 hover:bg-card hover:shadow-lg"
            >
              {/* Project icon header */}
              <div className="mb-4 flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Github size={20} />
                </div>
                <ExternalLink
                  size={16}
                  className="text-muted-foreground transition-colors group-hover:text-primary"
                />
              </div>

              <h3 className="mb-2 text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="mb-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="outline"
                    className="rounded-full border-border/50 bg-secondary/50 text-xs text-muted-foreground"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
