import { motion } from "framer-motion";
import { Code2, Layers, Zap } from "lucide-react";

const highlights = [
  { icon: Code2, title: "Clean Code", desc: "Writing maintainable, well-tested code that scales." },
  { icon: Layers, title: "Architecture", desc: "Designing robust systems with clean architecture patterns." },
  { icon: Zap, title: "Performance", desc: "Optimizing for speed and efficiency at every layer." },
];

const AboutSection = () => {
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
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">The Journey</p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Building the future,{" "}
            <span className="text-gradient-cyan">one commit at a time.</span>
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            I'm João Victor Soares — a passionate developer focused on crafting scalable, 
            performant applications. From backend APIs in C# to front-end experiences with 
            React and TypeScript, I thrive on turning complex requirements into elegant solutions. 
            I believe in clean architecture, continuous learning, and shipping software that makes a difference.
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
