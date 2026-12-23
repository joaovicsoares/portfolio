import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { CONTACT_LINKS } from "@/lib/constants";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { t, language } = useLanguage();

  const whatsappHref = language === "pt" ? CONTACT_LINKS.whatsappPt : CONTACT_LINKS.whatsappEn;

  const navLinks = [
    { label: t.nav.about, href: "#sobre" },
    { label: t.nav.stack, href: "#stack" },
    { label: t.nav.projects, href: "#projetos" },
    { label: t.nav.process, href: "#como-trabalho" },
    { label: t.nav.contact, href: "#contato" },
  ];

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45 }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-xl"
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6" aria-label="Principal">
        <a
          href="#inicio"
          className="group flex items-center gap-2.5 text-base font-bold tracking-tight sm:text-lg"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 font-mono text-xs font-bold text-primary transition-colors group-hover:border-primary/60 group-hover:bg-primary/15">
            JV
          </span>
          <span className="text-foreground">
            João Victor<span className="hidden text-muted-foreground sm:inline"> Soares</span>
          </span>
        </a>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-6 md:flex lg:gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
          <div className="flex items-center gap-2 border-l border-border/70 pl-4">
            <LanguageSwitcher />
            <Button
              asChild
              size="sm"
              className="gap-2 rounded-full bg-emerald-500 font-semibold text-slate-950 hover:bg-emerald-400"
            >
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="h-4 w-4" />
                {t.nav.whatsappCta}
              </a>
            </Button>
          </div>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-1.5 md:hidden">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-secondary"
            aria-label={t.nav.toggleMenu}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-border/60 bg-background/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary/70 hover:text-foreground"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-3 border-t border-border/60 pt-3">
                <Button
                  asChild
                  className="w-full gap-2 rounded-full bg-emerald-500 font-semibold text-slate-950 hover:bg-emerald-400"
                >
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setIsOpen(false)}
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    {t.hero.whatsappBtn}
                  </a>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
