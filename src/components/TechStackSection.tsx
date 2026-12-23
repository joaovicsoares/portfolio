import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  DotNetIcon,
  ReactTsIcon,
  NodeIcon,
  PythonIcon,
  DatabaseSqlIcon,
  DockerIcon,
  RestApiIcon,
  AutomationAiIcon,
} from "@/components/icons/BrandIcons";

const TechStackSection = () => {
  const { t } = useLanguage();

  const stackItems = [
    {
      key: "dotnet",
      icon: DotNetIcon,
      accent: "text-violet-400 bg-violet-500/10 border-violet-500/25",
      data: t.stack.items.dotnet,
      isComplement: false,
    },
    {
      key: "react",
      icon: ReactTsIcon,
      accent: "text-sky-400 bg-sky-500/10 border-sky-500/25",
      data: t.stack.items.react,
      isComplement: false,
    },
    {
      key: "node",
      icon: NodeIcon,
      accent: "text-emerald-400 bg-emerald-500/10 border-emerald-500/25",
      data: t.stack.items.node,
      isComplement: false,
    },
    {
      key: "python",
      icon: PythonIcon,
      accent: "text-amber-400 bg-amber-500/10 border-amber-500/25",
      data: t.stack.items.python,
      isComplement: false,
    },
    {
      key: "database",
      icon: DatabaseSqlIcon,
      accent: "text-cyan-400 bg-cyan-500/10 border-cyan-500/25",
      data: t.stack.items.database,
      isComplement: false,
    },
    {
      key: "docker",
      icon: DockerIcon,
      accent: "text-blue-400 bg-blue-500/10 border-blue-500/25",
      data: t.stack.items.docker,
      isComplement: false,
    },
    {
      key: "rest",
      icon: RestApiIcon,
      accent: "text-teal-400 bg-teal-500/10 border-teal-500/25",
      data: t.stack.items.rest,
      isComplement: false,
    },
    {
      key: "automation",
      icon: AutomationAiIcon,
      accent: "text-slate-300 bg-slate-500/10 border-slate-500/25",
      data: t.stack.items.automation,
      isComplement: true,
    },
  ];

  return (
    <section id="stack" className="relative border-t border-border/40 bg-card/25 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className="mb-12 max-w-2xl sm:mb-14"
        >
          <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-primary">
            {t.stack.sectionLabel}
          </p>
          <h2 className="text-2xl font-bold tracking-tight sm:text-4xl">
            {t.stack.title} <span className="text-gradient-cyan">{t.stack.titleHighlight}</span>
          </h2>
          <p className="mt-3.5 text-base leading-relaxed text-muted-foreground">
            {t.stack.description}
          </p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stackItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.key}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className={`group flex flex-col justify-between rounded-2xl border p-5 transition-all ${
                  item.isComplement
                    ? "border-dashed border-border/80 bg-background/50 hover:border-border"
                    : "border-border/60 bg-card/65 hover:border-primary/40 hover:bg-card"
                }`}
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border ${item.accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    {item.isComplement && (
                      <Badge
                        variant="outline"
                        className="rounded-full border-border bg-secondary/60 font-mono text-[11px] font-medium text-muted-foreground"
                      >
                        {t.stack.complementBadge}
                      </Badge>
                    )}
                  </div>

                  <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                    {item.data.category}
                  </p>
                  <h3 className="mt-1 text-base font-bold text-foreground">{item.data.name}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {item.data.desc}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-border/40 pt-3.5">
                  {item.data.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-secondary/70 px-2 py-0.5 font-mono text-[11px] text-secondary-foreground/90"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TechStackSection;
