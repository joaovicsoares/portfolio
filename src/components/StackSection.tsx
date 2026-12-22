import { STACK_ITEMS } from '../data/portfolio'
import { StackIcon } from './Icons'
import { Reveal } from './Reveal'

export function StackSection() {
  return (
    <section id="stack" aria-labelledby="heading-stack" className="section-shell">
      <div className="container-page">
        <Reveal>
          <div className="max-w-2xl">
            <span className="section-index">02 // Stack técnica</span>
            <h2 id="heading-stack" className="heading-section mt-3">
              Tecnologias para sistemas web, APIs e dados.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--color-ink-secondary)]">
              Base sólida em ecossistemas tipados e bancos relacionais para construir aplicações escaláveis, com automação e IA aplicadas de forma complementar.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STACK_ITEMS.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 45}>
              <article
                className={`surface-card surface-card-interactive flex h-full flex-col justify-between p-5 ${
                  item.isComplement ? 'bg-[hsl(218_17%_7.6%)]' : ''
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--color-line-subtle)] ${
                        item.isComplement
                          ? 'bg-[var(--color-complement-soft)] text-[var(--color-complement)]'
                          : 'bg-[var(--color-accent-soft)] text-[var(--color-accent)]'
                      }`}
                    >
                      <StackIcon icon={item.icon} className="h-5 w-5" />
                    </div>

                    <span
                      className={`rounded-md border border-[var(--color-line-subtle)] px-2 py-0.5 font-mono text-[0.68rem] uppercase tracking-wider ${
                        item.isComplement
                          ? 'bg-[var(--color-complement-soft)] text-[var(--color-complement)]'
                          : 'bg-[var(--color-bg-subtle)] text-[var(--color-ink-muted)]'
                      }`}
                    >
                      {item.isComplement ? 'Complemento' : 'Core'}
                    </span>
                  </div>

                  <h3 className="heading-card mt-4 text-[1.0625rem]">{item.name}</h3>
                  <p className="mt-0.5 font-mono text-xs text-[var(--color-ink-muted)]">
                    {item.category}
                  </p>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                  {item.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
