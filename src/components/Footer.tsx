import { Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const socials = [
  { icon: Github, href: "https://github.com/joaovicsoares" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/joão-victor-soares-2573352ba" },
  { icon: MessageCircle, href: "https://wa.me/5547984826040" },
  { icon: Mail, href: "mailto:joaovictorsoares730@gmail.com" },
];

const Footer = () => {
  const { t } = useLanguage();
  return (
    <footer className="border-t border-border/50 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 sm:flex-row sm:justify-between">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} João Victor Soares. {t.footer.rights}
        </p>
        <div className="flex gap-4">
          {socials.map((s) => (
            <a
              key={s.href}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-primary"
            >
              <s.icon size={18} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
