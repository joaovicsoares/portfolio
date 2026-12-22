import { ArrowUpRight } from 'lucide-react'
import { CONTACT_LINKS, FEATURED_PROJECTS } from '../data/portfolio'
import { GitHubIcon } from './Icons'
import { Reveal } from './Reveal'

export function ProjectsSection() {
  return (
    <section id="projetos" aria-labelledby="heading-projetos" className="section-shell">
      <div className="container-page">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="section-index">03 // Projetos em destaque</span>
              <h2 id="heading-projetos" className="heading-section mt-3">
                Arquitetura aplicada em projetos reais.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--color-ink-secondary)]">
                Seleção de repositórios públicos demonstrando organização em camadas, APIs seguras, integração mobile e performance web.
              </p>
            </div>

            <a
              id="projects-view-all-github"
              href={CONTACT_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 self-start font-mono text-xs font-medium text-[var(--color-ink-secondary)] transition-colors hover:text-[var(--color-ink-primary)] sm:self-auto"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>Ver todos no GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {FEATURED_PROJECTS.map((project, idx) => (
            <Reveal key={project.id} delayMs={idx * 75}>
              <article className="surface-card surface-card-interactive flex h-full flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-3 border-b border-[var(--color-line-subtle)] pb-3.5">
                    <span className="font-mono text-xs text-[var(--color-accent)]">
                      {project.highlight}
                    </span>
                    <span className="font-mono text-xs text-[var(--color-ink-muted)]">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="heading-card mt-4 text-xl">{project.title}</h3>
                  <p className="mt-1 text-xs font-medium text-[var(--color-ink-muted)]">
                    {project.subtitle}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 pt-2">
                  <ul
                    aria-label={`Tecnologias utilizadas em ${project.title}`}
                    className="flex flex-wrap gap-1.5"
                  >
                    {project.stack.map((tech) => (
                      <li key={tech} className="chip-tech">
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-[var(--color-line-subtle)] pt-4">
                    <a
                      id={`project-repo-${project.id}`}
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-ink-primary)] transition-colors hover:text-[var(--color-accent)]"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      <span>Repositório</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>

                    {project.liveUrl && (
                      <a
                        id={`project-live-${project.id}`}
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-medium text-[var(--color-ink-secondary)] transition-colors hover:text-[var(--color-ink-primary)]"
                      >
                        <span>Ver online</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
