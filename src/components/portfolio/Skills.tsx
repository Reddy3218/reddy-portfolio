import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";

const groups = [
  {
    title: "Frontend",
    color: "text-secondary",
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Tailwind CSS", "Bootstrap"],
  },
  {
    title: "Backend",
    color: "text-accent",
    items: ["Node.js", "Express", "REST APIs", "MongoDB", "Python"],
  },
  {
    title: "Tools & Others",
    color: "text-primary",
    items: ["Git", "GitHub", "VS Code", "Postman", "Microsoft Office"],
  },
];

export const Skills = () => (
  <section id="skills" className="py-24 relative">
    <div className="container">
      <SectionHeader
        eyebrow="My Skills"
        title="Technologies I"
        highlight="Work With"
        description="A comprehensive toolkit for building modern web applications from frontend to backend."
      />

      <div className="grid md:grid-cols-3 gap-6">
        {groups.map((g, idx) => (
          <motion.div
            key={g.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="rounded-2xl bg-card/60 border border-border p-7 hover:border-primary/30 transition-colors shadow-card"
          >
            <h3 className={`text-center text-xl font-semibold mb-6 ${g.color}`}>
              {g.title}
            </h3>
            <div className="flex flex-wrap justify-center gap-2">
              {g.items.map((item) => (
                <span
                  key={item}
                  className="px-3.5 py-1.5 rounded-full bg-muted/60 border border-border text-xs font-medium text-foreground/90 hover:border-primary/50 hover:text-primary transition-colors"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);