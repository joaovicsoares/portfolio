import { ExternalLink, Github, ArrowUpRight, ShieldCheck, Smartphone, Globe } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { CONTACT_LINKS } from "@/lib/constants";

const ProjectsSection = () => {
  const { t } = useLanguage();

  const projects = [
    {
      key: "sso",
      icon: ShieldCheck,
      ...t.projects.items.sso,
      live: undefined as string | undefined,
    },
    {
      key: "financas",
      icon: Smartphone,
      ...t.projects.items.financas,
      live: undefined as string | undefined,
    },
    {
      key: "despachante",
      icon: Globe,
      ...t.projects.items.despachante,
    },
  ];

  return (
    <section id="projetos" className="relative border-t border-border/40 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className="mb-12 flex flex-col justify-between gap-4 sm:mb-14 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-primary">
              {t.projects.sectionLabel}
            </p>
            <h2 className="text-2xl font-bold tracking-tight sm:text-4xl">
              {t.projects.title}{" "}
              <span className="text-gradient-cyan">{t.projects.titleHighlight}</span>
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-muted-foreground">
              {t.projects.description}
            </p>
          </div>

          <a
            href={CONTACT_LINKS.githubRepos}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-1.5 font-mono text-xs font-semibold text-primary transition-colors hover:text-primary/80 sm:text-sm"
          >
            {t.projects.viewAllGithub}
            <ArrowUpRight size={16} />
          </a>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((project, i) => {
            const Icon = project.icon;
            return (
              <motion.article
                key={project.key}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group flex flex-col justify-between rounded-2xl border border-border/70 bg-card/70 p-6 transition-all hover:border-primary/40 hover:bg-card hover:shadow-xl"
              >
                <div>
                  {/* Card Header */}
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                      <Icon size={20} />
                    </div>
                    <span className="rounded-full border border-border/80 bg-secondary/70 px-3 py-1 font-mono text-[11px] font-medium text-secondary-foreground">
                      {project.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold tracking-tight text-foreground transition-colors group-hover:text-primary">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-border/50">
                  {/* Stack tags */}
                  <div className="mb-5 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="outline"
                        className="rounded-md border-border/70 bg-background/60 px-2.5 py-0.5 font-mono text-[11px] font-normal text-muted-foreground"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {/* Action Links */}
                  <div className="flex flex-wrap items-center gap-3">
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="gap-2 rounded-full border-border/80 bg-secondary/50 text-xs font-semibold hover:border-primary/50 hover:bg-secondary"
                    >
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github size={14} />
                        {t.projects.viewRepo}
                      </a>
                    </Button>

                    {project.live && (
                      <Button
                        asChild
                        size="sm"
                        className="gap-1.5 rounded-full bg-primary/15 text-xs font-semibold text-primary hover:bg-primary/25"
                      >
                        <a href={project.live} target="_blank" rel="noopener noreferrer">
                          <ExternalLink size={14} />
                          {t.projects.viewLive}
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
