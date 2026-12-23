import { Github, Linkedin, Mail } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { CONTACT_LINKS } from "@/lib/constants";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";

const Footer = () => {
  const { t, language } = useLanguage();
  const whatsappHref = language === "pt" ? CONTACT_LINKS.whatsappPt : CONTACT_LINKS.whatsappEn;

  const socials = [
    { label: "WhatsApp", icon: WhatsAppIcon, href: whatsappHref },
    { label: "GitHub", icon: Github, href: CONTACT_LINKS.github },
    { label: "LinkedIn", icon: Linkedin, href: CONTACT_LINKS.linkedin },
    { label: "E-mail", icon: Mail, href: `mailto:${CONTACT_LINKS.email}` },
  ];

  return (
    <footer className="border-t border-border/50 bg-background py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left">
        <div>
          <p className="text-sm font-semibold text-foreground">João Victor Soares</p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {t.footer.role} · © {new Date().getFullYear()} {t.footer.rights}
          </p>
        </div>

        <div className="flex items-center gap-3">
          {socials.map((s) => {
            const Icon = s.icon;
            return (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={s.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                aria-label={s.label}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-border/60 bg-card/60 text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
              >
                <Icon className="h-4 w-4" />
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
