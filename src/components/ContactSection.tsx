import { useState } from "react";
import { Github, Linkedin, Mail, Check, Copy, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { CONTACT_LINKS } from "@/lib/constants";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";

const ContactSection = () => {
  const { t, language } = useLanguage();
  const [copied, setCopied] = useState(false);

  const whatsappHref = language === "pt" ? CONTACT_LINKS.whatsappPt : CONTACT_LINKS.whatsappEn;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_LINKS.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${CONTACT_LINKS.email}`;
    }
  };

  return (
    <section id="contato" className="relative border-t border-border/40 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden rounded-3xl border border-border/75 bg-card/85 p-7 text-center shadow-2xl sm:p-12"
        >
          {/* Ambient glow inside CTA box */}
          <div className="pointer-events-none absolute -top-24 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-primary/15 blur-[90px]" />

          <div className="relative">
            <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-primary">
              {t.contact.sectionLabel}
            </p>
            <h2 className="mx-auto max-w-xl text-2xl font-extrabold tracking-tight sm:text-4xl">
              {t.contact.title}{" "}
              <span className="text-gradient-cyan">{t.contact.titleHighlight}</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              {t.contact.description}
            </p>

            {/* Primary WhatsApp CTA */}
            <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="h-12 w-full gap-2.5 rounded-full bg-emerald-500 px-8 text-sm font-semibold text-slate-950 transition-all hover:bg-emerald-400 glow-emerald sm:w-auto"
              >
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className="h-5 w-5" />
                  {t.contact.whatsappBtn}
                </a>
              </Button>

              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-12 w-full gap-2 rounded-full border-border/80 bg-background/60 px-7 text-sm font-medium hover:border-primary/50 hover:bg-secondary sm:w-auto"
              >
                <a href={CONTACT_LINKS.github} target="_blank" rel="noopener noreferrer">
                  <Github size={17} />
                  {t.contact.githubBtn}
                  <ArrowUpRight size={15} className="text-muted-foreground" />
                </a>
              </Button>
            </div>

            {/* Secondary Channels */}
            <div className="mt-10 border-t border-border/60 pt-7">
              <p className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                {t.contact.directChannels}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href={`mailto:${CONTACT_LINKS.email}`}
                  className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/50 px-4 py-2 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground sm:text-sm"
                >
                  <Mail size={15} className="text-primary" />
                  <span>{CONTACT_LINKS.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-secondary/50 px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-secondary"
                >
                  {copied ? (
                    <>
                      <Check size={14} className="text-emerald-400" />
                      <span className="text-emerald-400">{t.contact.emailCopied}</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} className="text-muted-foreground" />
                      <span>{t.contact.copyEmail}</span>
                    </>
                  )}
                </button>

                <a
                  href={CONTACT_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/50 px-4 py-2 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground sm:text-sm"
                >
                  <Linkedin size={15} className="text-primary" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
