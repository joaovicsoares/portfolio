import { ArrowUpRight } from 'lucide-react'
import { CONTACT_LINKS } from '../data/portfolio'
import { GitHubIcon, WhatsAppIcon } from './Icons'
import { Reveal } from './Reveal'

export function ContactSection() {
  return (
    <section id="contato" aria-labelledby="heading-contato" className="section-shell">
      <div className="container-page">
        <Reveal>
          <div className="surface-card p-7 sm:p-10 md:p-12">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="section-index">05 // Contato</span>
                <h2 id="heading-contato" className="heading-section mt-3">
                  Precisa tirar um sistema web do papel ou evoluir uma API?
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--color-ink-secondary)]">
                  Me envie uma mensagem no WhatsApp com o contexto do seu projeto. Respondo de forma direta para alinharmos escopo, arquitetura e cronograma por etapas.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col lg:items-stretch">
                <a
                  id="cta-contact-whatsapp"
                  href={CONTACT_LINKS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>Falar pelo WhatsApp</span>
                </a>

                <a
                  id="cta-contact-github"
                  href={CONTACT_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary w-full"
                >
                  <GitHubIcon className="h-4 w-4 shrink-0" />
                  <span>{CONTACT_LINKS.githubHandle}</span>
                  <ArrowUpRight className="h-4 w-4 text-[var(--color-ink-muted)]" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
