import { ArrowUpRight } from 'lucide-react'
import { CONTACT_LINKS } from '../data/portfolio'
import { GitHubIcon, WhatsAppIcon } from './Icons'
import { Reveal } from './Reveal'

const ARCHITECTURE_SPEC = [
  {
    term: 'Especialidade',
    detail: 'Sistemas web sob medida & APIs REST',
  },
  {
    term: 'Stack Principal',
    detail: 'C# / .NET · React / TypeScript · Node.js',
  },
  {
    term: 'Dados & Infra',
    detail: 'SQL Server · PostgreSQL · Docker',
  },
  {
    term: 'Complemento',
    detail: 'Automação com n8n & integrações de IA',
  },
] as const

export function HeroSection() {
  return (
    <section id="inicio" className="pt-12 pb-16 sm:pt-16 sm:pb-24 md:pt-20 md:pb-28">
      <div className="container-page">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="section-index">
                Desenvolvedor Full Stack · .NET, React &amp; Node.js
              </p>

              <h1 className="heading-hero mt-4">
                <span className="block text-[var(--color-ink-primary)]">
                  João Victor Soares
                </span>
                <span className="mt-3 block text-[clamp(1.35rem,2.8vw,2.05rem)] font-medium leading-[1.22] tracking-[-0.024em] text-[var(--color-ink-secondary)]">
                  Construo sistemas web e APIs sob medida, projetados para operar em produção com segurança e clareza técnica.
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--color-ink-secondary)] sm:text-[1.0625rem]">
                Desenvolvimento de ponta a ponta — da modelagem de banco de dados e arquitetura de APIs em{' '}
                <strong className="font-medium text-[var(--color-ink-primary)]">.NET</strong> e{' '}
                <strong className="font-medium text-[var(--color-ink-primary)]">Node.js</strong> até interfaces rápidas em{' '}
                <strong className="font-medium text-[var(--color-ink-primary)]">React</strong> e{' '}
                <strong className="font-medium text-[var(--color-ink-primary)]">TypeScript</strong>. Automação e IA entram como complemento prático para ganho operacional, não como foco.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  id="cta-hero-whatsapp"
                  href={CONTACT_LINKS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full sm:w-auto"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>Conversar no WhatsApp</span>
                </a>

                <a
                  id="cta-hero-github"
                  href={CONTACT_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary w-full sm:w-auto"
                >
                  <GitHubIcon className="h-4 w-4 shrink-0" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-4 w-4 text-[var(--color-ink-muted)]" />
                </a>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5 lg:pt-2">
            <Reveal delayMs={110}>
              <aside
                aria-label="Resumo de posicionamento técnico"
                className="surface-card p-6 sm:p-7"
              >
                <div className="flex items-center justify-between border-b border-[var(--color-line-subtle)] pb-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-[var(--color-ink-muted)]">
                    Perfil Técnico
                  </span>
                  <span className="font-mono text-xs text-[var(--color-accent)]">
                    Full Stack · 2025—Atual
                  </span>
                </div>

                <dl className="mt-4 divide-y divide-[var(--color-line-subtle)]">
                  {ARCHITECTURE_SPEC.map((item) => (
                    <div key={item.term} className="py-3.5 first:pt-1 last:pb-1">
                      <dt className="font-mono text-[0.72rem] uppercase tracking-wider text-[var(--color-ink-muted)]">
                        {item.term}
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-[var(--color-ink-primary)]">
                        {item.detail}
                      </dd>
                    </div>
                  ))}
                </dl>
              </aside>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
