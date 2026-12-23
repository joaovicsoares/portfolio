import { motion } from "framer-motion";
import { FileText, Layers, MessageSquare } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const stepIcons = [FileText, Layers, MessageSquare];

const HowIWorkSection = () => {
  const { t } = useLanguage();

  return (
    <section
      id="como-trabalho"
      className="relative border-t border-border/40 bg-card/25 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className="mb-12 max-w-2xl sm:mb-14"
        >
          <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-primary">
            {t.process.sectionLabel}
          </p>
          <h2 className="text-2xl font-bold tracking-tight sm:text-4xl">
            {t.process.title}{" "}
            <span className="text-gradient-cyan">{t.process.titleHighlight}</span>
          </h2>
          <p className="mt-3.5 text-base leading-relaxed text-muted-foreground">
            {t.process.description}
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {t.process.steps.map((step, i) => {
            const Icon = stepIcons[i] ?? FileText;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: i * 0.12 }}
                className="relative flex flex-col rounded-2xl border border-border/60 bg-card/70 p-6 transition-all hover:border-primary/35 hover:bg-card"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                    <Icon size={20} />
                  </div>
                  <span className="font-mono text-2xl font-bold text-primary/35">
                    {step.number}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-foreground">{step.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowIWorkSection;
