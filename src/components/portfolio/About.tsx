import { motion } from "framer-motion";
import { Code2, Palette, Zap, Users } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const features = [
  { Icon: Code2, title: "Clean Code", desc: "Writing maintainable, scalable code", color: "text-primary" },
  { Icon: Palette, title: "UI/UX Focus", desc: "Crafting intuitive user experiences", color: "text-secondary" },
  { Icon: Zap, title: "Performance", desc: "Optimizing for speed and efficiency", color: "text-accent" },
  { Icon: Users, title: "Collaboration", desc: "Working effectively in teams", color: "text-pink" },
];

const stats = [
  { value: "3+", label: "Projects" },
  { value: "10+", label: "Technologies" },
  { value: "2", label: "Internships" },
];

export const About = () => (
  <section id="about" className="py-24 relative">
    <div className="container">
      <SectionHeader
        eyebrow="About Me"
        title="Turning Ideas Into"
        highlight="Digital Reality"
      />

      <div className="grid md:grid-cols-2 gap-10 items-start">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-5 text-muted-foreground leading-relaxed"
        >
          <p>
            I'm a Full Stack Developer proficient in building dynamic, responsive,
            and scalable web applications. With expertise in frontend development
            using React, TypeScript, and modern UI frameworks, I create seamless
            user experiences.
          </p>
          <p>
            My backend skills include Node.js, Express, REST API integration, and
            database management. I'm passionate about automation workflows and
            delivering end-to-end solutions that make a real impact.
          </p>
          <p>
            Currently pursuing B.Tech in Computer Science (AI) at Parul University,
            I combine academic knowledge with practical experience from my Data
            Science internship at Campalin Innovations.
          </p>

          <div className="flex gap-10 pt-6">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="text-3xl font-bold text-gradient">{s.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-2 gap-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="p-6 rounded-xl bg-card/60 border border-border hover:border-primary/40 hover:-translate-y-1 transition-all shadow-card"
            >
              <div className={`w-11 h-11 rounded-lg bg-muted flex items-center justify-center mb-4 ${f.color}`}>
                <f.Icon className="h-5 w-5" />
              </div>
              <h3 className="font-semibold mb-1">{f.title}</h3>
              <p className="text-sm text-muted-foreground">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);