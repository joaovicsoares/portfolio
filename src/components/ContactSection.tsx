import { useState } from "react";
import { Send, Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

const socials = [
  { icon: Github, label: "GitHub", href: "https://github.com/joaovicsoares" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/joão-victor-soares-2573352ba" },
  { icon: MessageCircle, label: "WhatsApp", href: "https://wa.me/5547984826040" },
  { icon: Mail, label: "Email", href: "mailto:joaovictorsoares730@gmail.com" },
];

const ContactSection = () => {
  const { toast } = useToast();
  const { t } = useLanguage();
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);

    const formData = new FormData(e.currentTarget);
    
    // Adiciona a chave de acesso do Web3Forms
    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
    
    if (!accessKey) {
      toast({
        title: "Configuration Error",
        description: "Web3Forms access key is not configured.",
        variant: "destructive",
      });
      setSending(false);
      return;
    }
    
    formData.append("access_key", accessKey);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        toast({
          title: t.contact.toast.title,
          description: t.contact.toast.description,
        });
        (e.target as HTMLFormElement).reset();
      } else {
        toast({
          title: "Error",
          description: data.message || "Something went wrong. Please try again.",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">{t.contact.sectionLabel}</p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {t.contact.title}{" "}
            <span className="text-gradient-cyan">{t.contact.titleHighlight}</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-muted-foreground">
            {t.contact.description}
          </p>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Contact form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-4"
          >
            <Input
              name="name"
              placeholder={t.contact.form.name}
              required
              className="rounded-lg border-border/50 bg-card/50 placeholder:text-muted-foreground/60 focus-visible:ring-primary"
            />
            <Input
              name="email"
              type="email"
              placeholder={t.contact.form.email}
              required
              className="rounded-lg border-border/50 bg-card/50 placeholder:text-muted-foreground/60 focus-visible:ring-primary"
            />
            <Textarea
              name="message"
              placeholder={t.contact.form.message}
              required
              rows={5}
              className="rounded-lg border-border/50 bg-card/50 placeholder:text-muted-foreground/60 focus-visible:ring-primary"
            />
            <Button
              type="submit"
              disabled={sending}
              className="gap-2 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 glow-cyan"
            >
              <Send size={16} />
              {sending ? t.contact.form.sending : t.contact.form.submit}
            </Button>
          </motion.form>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col justify-center gap-4"
          >
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-muted-foreground">
              {t.contact.orFindMe}
            </p>
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-xl border border-border/50 bg-card/50 p-4 transition-all hover:border-primary/30 hover:bg-card"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                  <social.icon size={20} />
                </div>
                <span className="font-medium text-foreground">{social.label}</span>
              </a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
