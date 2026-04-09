import { motion } from "framer-motion";
import { Code2, Layers, Zap } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const AboutSection = () => {
  const { t } = useLanguage();

  const highlights = [
    { icon: Code2, title: t.about.cleanCode.title, desc: t.about.cleanCode.desc },
    { icon: Layers, title: t.about.architecture.title, desc: t.about.architecture.desc },
    { icon: Zap, title: t.about.performance.title, desc: t.about.performance.desc },
  ];
  return (
    <section id="about" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">{t.about.sectionLabel}</p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {t.about.title}{" "}
            <span className="text-gradient-cyan">{t.about.titleHighlight}</span>
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {t.about.description}
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-3">
          {highlights.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group rounded-xl border border-border/50 bg-card/50 p-6 transition-all hover:border-primary/30 hover:bg-card"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                <item.icon size={20} />
              </div>
              <h3 className="mb-2 font-semibold text-foreground">{item.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
