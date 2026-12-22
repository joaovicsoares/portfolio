import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { CONTACT_LINKS, NAV_ITEMS } from '../data/portfolio'
import { GitHubIcon, WhatsAppIcon } from './Icons'

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        scrolled || menuOpen
          ? 'border-b border-[var(--color-line-subtle)] bg-[hsl(216_19%_5.3%/0.88)] backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <a
          id="nav-brand-home"
          href="#inicio"
          className="group inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[var(--color-ink-primary)]"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--color-line-strong)] bg-[var(--color-bg-elevated)] font-mono text-xs font-medium text-[var(--color-accent)] transition-colors group-hover:border-[var(--color-accent)]">
            JV
          </span>
          <span>João Victor Soares</span>
        </a>

        <nav aria-label="Navegação principal" className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              id={item.id}
              href={item.href}
              className="text-sm text-[var(--color-ink-secondary)] transition-colors hover:text-[var(--color-ink-primary)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <a
            id="nav-github-link"
            href={CONTACT_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Perfil no GitHub de João Victor Soares"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--color-line-subtle)] bg-[var(--color-bg-elevated)] text-[var(--color-ink-secondary)] transition-colors hover:border-[var(--color-line-strong)] hover:text-[var(--color-ink-primary)]"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            id="nav-whatsapp-cta"
            href={CONTACT_LINKS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--color-accent)] px-3.5 py-2 text-xs font-semibold text-[hsl(218_28%_6%)] transition-colors hover:bg-[var(--color-accent-hover)]"
          >
            <WhatsAppIcon className="h-3.5 w-3.5" />
            <span>WhatsApp</span>
          </a>
        </div>

        <button
          id="nav-mobile-menu-toggle"
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="nav-mobile-drawer"
          aria-label={menuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--color-line-subtle)] bg-[var(--color-bg-elevated)] text-[var(--color-ink-primary)] md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="nav-mobile-drawer"
          aria-label="Menu mobile"
          className="border-t border-[var(--color-line-subtle)] bg-[var(--color-bg-canvas)] px-5 pt-3 pb-5 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  id={`mobile-${item.id}`}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-[var(--color-ink-secondary)] transition-colors hover:bg-[var(--color-bg-elevated)] hover:text-[var(--color-ink-primary)]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-[var(--color-line-subtle)] pt-4">
            <a
              id="mobile-nav-whatsapp"
              href={CONTACT_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="btn-primary py-2.5 text-xs"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>
            <a
              id="mobile-nav-github"
              href={CONTACT_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="btn-secondary py-2.5 text-xs"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
