import { WORK_PROCESS } from '../data/portfolio'
import { Reveal } from './Reveal'

export function ProcessSection() {
  return (
    <section id="como-trabalho" aria-labelledby="heading-processo" className="section-shell">
      <div className="container-page">
        <Reveal>
          <div className="max-w-2xl">
            <span className="section-index">04 // Como trabalho</span>
            <h2 id="heading-processo" className="heading-section mt-3">
              Processo direto, documentado e previsível.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--color-ink-secondary)]">
              Organização pensada para manter clareza técnica do levantamento inicial até a entrada do sistema em produção.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {WORK_PROCESS.map((item, idx) => (
            <Reveal key={item.step} delayMs={idx * 75}>
              <article className="surface-card flex h-full flex-col justify-between p-6">
                <div>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--color-line-subtle)] bg-[var(--color-bg-subtle)] font-mono text-xs font-medium text-[var(--color-accent)]">
                    {item.step}
                  </span>

                  <h3 className="heading-card mt-5">{item.title}</h3>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                    {item.summary}
                  </p>
                </div>

                <p className="mt-6 border-t border-[var(--color-line-subtle)] pt-3.5 font-mono text-xs text-[var(--color-ink-muted)]">
                  {item.deliverable}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
