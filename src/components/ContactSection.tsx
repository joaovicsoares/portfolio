import { useState } from "react";
import { Send, Github, Linkedin, Twitter, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

const socials = [
  { icon: Github, label: "GitHub", href: "https://github.com/joaovicsoares" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/in/joaovicsoares" },
  { icon: Twitter, label: "Twitter/X", href: "https://x.com/joaovicsoares" },
  { icon: Mail, label: "Email", href: "mailto:contact@joaovictor.dev" },
];

const ContactSection = () => {
  const { toast } = useToast();
  const [sending, setSending] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      toast({
        title: "Message sent!",
        description: "Thanks for reaching out. I'll get back to you soon.",
      });
      (e.target as HTMLFormElement).reset();
    }, 1000);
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
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">Get in Touch</p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Ready to build something{" "}
            <span className="text-gradient-cyan">extraordinary?</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-muted-foreground">
            Whether you have a project idea or just want to connect, I'd love to hear from you.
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
              placeholder="Your name"
              required
              className="rounded-lg border-border/50 bg-card/50 placeholder:text-muted-foreground/60 focus-visible:ring-primary"
            />
            <Input
              type="email"
              placeholder="Your email"
              required
              className="rounded-lg border-border/50 bg-card/50 placeholder:text-muted-foreground/60 focus-visible:ring-primary"
            />
            <Textarea
              placeholder="Your message..."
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
              {sending ? "Sending..." : "Let's Talk"}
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
              Or find me on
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
