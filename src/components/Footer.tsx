import { CONTACT_LINKS } from '../data/portfolio'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-line-subtle)] py-8">
      <div className="container-page flex flex-col items-start justify-between gap-4 text-xs text-[var(--color-ink-muted)] sm:flex-row sm:items-center">
        <p>
          © {CURRENT_YEAR} João Victor Soares · Desenvolvedor Full Stack (.NET, React &amp; Node.js)
        </p>

        <div className="flex items-center gap-5">
          <a
            id="footer-whatsapp-link"
            href={CONTACT_LINKS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--color-ink-primary)]"
          >
            WhatsApp
          </a>
          <a
            id="footer-github-link"
            href={CONTACT_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--color-ink-primary)]"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  )
}
