import { Github, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { CONTACT_LINKS } from "@/lib/constants";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";

const HeroSection = () => {
  const { t, language } = useLanguage();
  const whatsappHref = language === "pt" ? CONTACT_LINKS.whatsappPt : CONTACT_LINKS.whatsappEn;

  return (
    <section
      id="inicio"
      className="relative flex min-h-[92vh] items-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-24"
    >
      {/* Subtle architectural background grid & ambient glow */}
      <div className="pointer-events-none absolute inset-0 bg-grid-subtle [mask-image:radial-gradient(ellipse_75%_60%_at_50%_35%,#000_55%,transparent_100%)]" />
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-16 h-[380px] w-[380px] -translate-x-1/2 rounded-full bg-primary/10 blur-[130px]" />
        <div className="absolute right-0 bottom-10 h-[320px] w-[320px] rounded-full bg-emerald-500/8 blur-[120px]" />
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
        {/* Main Copy */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:col-span-7"
        >
          <Badge
            variant="outline"
            className="mb-5 w-fit gap-2 rounded-full border-primary/30 bg-primary/10 px-3.5 py-1.5 font-mono text-xs font-medium text-primary"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            {t.hero.roleBadge}
          </Badge>

          <p className="mb-2 text-base font-semibold tracking-wide text-foreground/90 sm:text-lg">
            {t.hero.name}
          </p>

          <h1 className="text-3xl font-extrabold leading-[1.15] tracking-tight text-foreground sm:text-5xl lg:text-[3.35rem]">
            {t.hero.headlineStart}{" "}
            <span className="text-gradient-cyan">{t.hero.headlineHighlight}</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {t.hero.subtitle}
          </p>

          {/* Primary CTAs: WhatsApp + GitHub */}
          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
            <Button
              asChild
              size="lg"
              className="h-12 w-full gap-2.5 rounded-full bg-emerald-500 px-7 text-sm font-semibold text-slate-950 transition-all hover:bg-emerald-400 glow-emerald sm:w-auto"
            >
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="h-5 w-5" />
                {t.hero.whatsappBtn}
              </a>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-12 w-full gap-2.5 rounded-full border-border/80 bg-card/70 px-6 text-sm font-medium text-foreground backdrop-blur-sm transition-all hover:border-primary/50 hover:bg-secondary sm:w-auto"
            >
              <a href={CONTACT_LINKS.github} target="_blank" rel="noopener noreferrer">
                <Github size={18} />
                <span>{t.hero.githubBtn}</span>
                <ArrowUpRight size={15} className="text-muted-foreground" />
              </a>
            </Button>
          </div>

          {/* Factual Technical Pillars */}
          <div className="mt-9 grid grid-cols-1 gap-2.5 border-t border-border/60 pt-6 sm:grid-cols-2">
            {t.hero.quickPillars.map((pillar) => (
              <div key={pillar} className="flex items-center gap-2 text-xs font-medium text-muted-foreground sm:text-sm">
                <CheckCircle2 size={15} className="shrink-0 text-primary" />
                <span>{pillar}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* System Architecture Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.15 }}
          className="lg:col-span-5"
        >
          <div className="relative mx-auto max-w-lg rounded-2xl border border-border/70 bg-card/85 p-5 shadow-2xl backdrop-blur-md sm:p-6">
            <div className="mb-4 flex items-center justify-between border-b border-border/60 pb-3.5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                <span className="ml-1.5 font-mono text-xs text-muted-foreground">
                  {t.hero.blueprint.headerTitle}
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                {t.hero.blueprint.status}
              </span>
            </div>

            <div className="space-y-3">
              {t.hero.blueprint.layers.map((layer) => (
                <div
                  key={layer.tag}
                  className={`rounded-xl border p-3.5 transition-colors ${
                    layer.isComplement
                      ? "border-dashed border-border/80 bg-background/40"
                      : "border-border/60 bg-secondary/40 hover:border-primary/35"
                  }`}
                >
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[11px] font-semibold uppercase tracking-wider ${
                        layer.isComplement ? "text-muted-foreground" : "text-primary"
                      }`}
                    >
                      {layer.tag}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-foreground">{layer.title}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{layer.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
