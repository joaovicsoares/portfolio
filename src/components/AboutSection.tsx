import { ABOUT_HIGHLIGHTS } from '../data/portfolio'
import { Reveal } from './Reveal'

export function AboutSection() {
  return (
    <section id="sobre" aria-labelledby="heading-sobre" className="section-shell">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Reveal>
              <span className="section-index">01 // Sobre mim</span>
              <h2 id="heading-sobre" className="heading-section mt-3">
                Engenharia focada em software que funciona em produção.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                Código sustentável, contratos de API claros e entregas previsíveis para aplicações web reais.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delayMs={80}>
              <div className="space-y-4 text-[0.975rem] leading-relaxed text-[var(--color-ink-secondary)] sm:text-base">
                <p>
                  Atuo como desenvolvedor full stack desde 2025, construindo e mantendo{' '}
                  <strong className="font-medium text-[var(--color-ink-primary)]">
                    sistemas web em produção
                  </strong>{' '}
                  com foco em estabilidade, segurança e evolução contínua. Meu trabalho concentra-se na estrutura que sustenta o produto: APIs bem definidas, regras de negócio isoladas, banco de dados relacional consistente e interfaces objetivas.
                </p>
                <p>
                  Trabalho com{' '}
                  <strong className="font-medium text-[var(--color-ink-primary)]">
                    C#/.NET, React, TypeScript e Node.js
                  </strong>
                  , organizando cada projeto em entregas por etapas para validar valor cedo e reduzir retrabalho. Recursos de automação e IA são integrados quando fazem sentido para otimizar rotinas do sistema — sempre como complemento à engenharia principal.
                </p>
              </div>
            </Reveal>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {ABOUT_HIGHLIGHTS.map((item, idx) => (
                <Reveal key={item.value} delayMs={120 + idx * 55}>
                  <div className="surface-card h-full p-5">
                    <span className="font-mono text-[0.7rem] uppercase tracking-wider text-[var(--color-accent)]">
                      {item.label}
                    </span>
                    <h3 className="mt-1.5 text-base font-semibold tracking-tight text-[var(--color-ink-primary)]">
                      {item.value}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                      {item.detail}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
