import { ArrowRight, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

const HeroSection = () => {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-16">
      {/* Background decorations */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/4 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-primary/5 blur-[120px]" />
        <div className="absolute right-0 top-0 h-[300px] w-[300px] rounded-full bg-primary/3 blur-[80px]" />
      </div>

      <div className="relative mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-2 lg:gap-16">
        {/* Text content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex flex-col justify-center"
        >
          <Badge
            variant="outline"
            className="mb-6 w-fit gap-2 rounded-full border-primary/30 bg-primary/5 px-4 py-1.5 text-primary"
          >
            <span className="h-2 w-2 animate-pulse-glow rounded-full bg-primary" />
            Available for select projects
          </Badge>

          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Crafting Scalable{" "}
            <span className="text-gradient-cyan">Digital Solutions.</span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
            Full-stack engineer specializing in building performant, scalable systems 
            with C#, TypeScript, and Python. Turning complex problems into elegant code.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button
              asChild
              size="lg"
              className="gap-2 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 glow-cyan"
            >
              <a href="#projects">
                Explore Projects
                <ArrowRight size={16} />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="gap-2 rounded-full border-border hover:bg-secondary hover:text-foreground"
            >
              <a href="#about">
                <User size={16} />
                About Me
              </a>
            </Button>
          </div>
        </motion.div>

        {/* Decorative element */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="hidden items-center justify-center lg:flex"
        >
          <div className="relative">
            <div className="animate-float rounded-2xl border border-border/50 bg-card/80 p-8 shadow-2xl backdrop-blur-sm">
              <pre className="font-mono text-sm leading-relaxed">
                <code>
                  <span className="text-muted-foreground">{"// "}</span>
                  <span className="text-primary">João Victor Soares</span>{"\n"}
                  <span className="text-muted-foreground">{"const "}</span>
                  <span className="text-foreground">developer</span>
                  <span className="text-muted-foreground">{" = {"}</span>{"\n"}
                  <span className="text-muted-foreground">{"  role: "}</span>
                  <span className="text-green-400">{'"Full-Stack Engineer"'}</span>
                  <span className="text-muted-foreground">,</span>{"\n"}
                  <span className="text-muted-foreground">{"  stack: "}</span>
                  <span className="text-foreground">{"["}</span>
                  <span className="text-green-400">{'"C#"'}</span>
                  <span className="text-muted-foreground">,</span>
                  <span className="text-green-400">{' "TS"'}</span>
                  <span className="text-muted-foreground">,</span>
                  <span className="text-green-400">{' "Python"'}</span>
                  <span className="text-foreground">{"]"}</span>
                  <span className="text-muted-foreground">,</span>{"\n"}
                  <span className="text-muted-foreground">{"  passion: "}</span>
                  <span className="text-green-400">{'"Clean Architecture"'}</span>{"\n"}
                  <span className="text-muted-foreground">{"}"}</span>
                </code>
              </pre>
            </div>
            <div className="absolute -bottom-4 -right-4 h-24 w-24 rounded-xl bg-primary/10 blur-xl" />
            <div className="absolute -left-4 -top-4 h-16 w-16 rounded-full bg-primary/15 blur-lg" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
