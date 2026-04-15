import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

const technologies = [
  { name: "C#", color: "hsl(270 60% 60%)" },
  { name: "TypeScript", color: "hsl(211 60% 50%)" },
  { name: "Python", color: "hsl(45 80% 55%)" },
  { name: "React", color: "hsl(193 95% 60%)" },
  { name: "Node.js", color: "hsl(120 40% 50%)" },
  { name: "PostgreSQL", color: "hsl(210 50% 55%)" },
  { name: ".NET", color: "hsl(260 60% 55%)" },
  { name: "Docker", color: "hsl(210 80% 55%)" },
];

const codeSnippet = `class Architecture {
  private readonly layers = [
    "Presentation",
    "Application",
    "Domain",
    "Infrastructure"
  ];

  build(): System {
    return this.layers
      .map(layer => new Layer(layer))
      .reduce((sys, l) => sys.add(l));
  }
}`;

const TechStackSection = () => {
  const { t } = useLanguage();

  return (
    <section id="skills" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">{t.skills.sectionLabel}</p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {t.skills.title} <span className="text-gradient-cyan">{t.skills.titleHighlight}</span>
          </h2>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Tech grid */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4"
          >
            {technologies.map((tech, i) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group flex flex-col items-center gap-3 rounded-xl border border-border/50 bg-card/50 p-5 transition-all hover:border-primary/30 hover:bg-card"
              >
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-lg text-lg font-bold"
                  style={{ backgroundColor: `${tech.color}20`, color: tech.color }}
                >
                  {tech.name.slice(0, 2)}
                </div>
                <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                  {tech.name}
                </span>
              </motion.div>
            ))}
          </motion.div>

          {/* Code snippet */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="overflow-hidden rounded-xl border border-border/50 bg-card/80"
          >
            <div className="flex items-center gap-2 border-b border-border/50 px-4 py-3">
              <div className="h-3 w-3 rounded-full bg-destructive/60" />
              <div className="h-3 w-3 rounded-full bg-yellow-500/60" />
              <div className="h-3 w-3 rounded-full bg-green-500/60" />
              <span className="ml-2 text-xs text-muted-foreground">architecture.ts</span>
            </div>
            <pre className="overflow-x-auto p-6 font-mono text-sm leading-relaxed text-muted-foreground">
              <code>{codeSnippet}</code>
            </pre>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TechStackSection;
