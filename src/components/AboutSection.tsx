import { motion } from "framer-motion";
import { Server, Database, GitBranch } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const pillarIcons = [Server, Database, GitBranch];

const AboutSection = () => {
  const { t } = useLanguage();

  return (
    <section id="sobre" className="relative border-t border-border/40 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-primary">
              {t.about.sectionLabel}
            </p>
            <h2 className="text-2xl font-bold tracking-tight sm:text-4xl">
              {t.about.title}{" "}
              <span className="text-gradient-cyan">{t.about.titleHighlight}</span>
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
              {t.about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          {/* Highlights */}
          <div className="grid gap-4 lg:col-span-6">
            {t.about.highlights.map((item, i) => {
              const Icon = pillarIcons[i] ?? Server;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.45, delay: i * 0.1 }}
                  className="group flex items-start gap-4 rounded-2xl border border-border/60 bg-card/60 p-5 transition-all hover:border-primary/35 hover:bg-card"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary transition-colors group-hover:bg-primary/15">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
