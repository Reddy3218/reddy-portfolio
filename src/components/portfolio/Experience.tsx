import { motion } from "framer-motion";
import { Briefcase, TrendingUp, CheckCircle2, Code2, Calendar } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const experiences = [
  {
    Icon: Code2,
    role: "Web Developer Intern",
    company: "Infotact Solutions",
    period: "Dec 25, 2025 — Mar 25, 2026",
    points: [
      {
        Icon: Code2,
        text: (
          <>
            Building responsive web interfaces using{" "}
            <span className="text-primary font-medium">React</span>,{" "}
            <span className="text-primary font-medium">TypeScript</span> and modern UI frameworks.
          </>
        ),
      },
      {
        Icon: CheckCircle2,
        text: (
          <>Integrating REST APIs and implementing reusable components for scalable production apps.</>
        ),
      },
      {
        Icon: CheckCircle2,
        text: (
          <>Collaborating with designers and backend engineers to ship polished features end-to-end.</>
        ),
      },
    ],
  },
  {
    Icon: Briefcase,
    role: "Data Science Intern",
    company: "Campalin Innovations",
    period: "Internship",
    points: [
      {
        Icon: TrendingUp,
        text: (
          <>
            Improved data preprocessing pipelines, reducing execution time by{" "}
            <span className="text-primary font-medium">15%</span>.
          </>
        ),
      },
      {
        Icon: CheckCircle2,
        text: (
          <>
            Generated insights improving model accuracy by{" "}
            <span className="text-primary font-medium">8%</span>.
          </>
        ),
      },
      {
        Icon: CheckCircle2,
        text: (
          <>Collaborated cross-functionally to deliver data-driven solutions aligned with business goals.</>
        ),
      },
    ],
  },
];

export const Experience = () => (
  <section id="experience" className="py-24 relative">
    <div className="container max-w-4xl">
      <SectionHeader
        eyebrow="Experience"
        title="Professional"
        highlight="Journey"
      />

      <div className="relative space-y-6">
        <div className="absolute left-6 top-4 bottom-4 w-px bg-gradient-to-b from-primary/60 via-primary/20 to-transparent hidden md:block" />
        {experiences.map((exp, i) => (
          <motion.div
            key={exp.company}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="relative rounded-2xl bg-card/60 backdrop-blur-sm border border-border p-7 shadow-card hover:border-primary/40 transition-colors md:ml-2"
          >
            <div className="flex items-start gap-5">
              <div className="w-12 h-12 rounded-xl bg-primary/15 text-primary flex items-center justify-center shrink-0 ring-4 ring-background/50">
                <exp.Icon className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-baseline gap-3 mb-1">
                  <h3 className="text-lg font-semibold">{exp.role}</h3>
                  <span className="text-sm text-primary">@ {exp.company}</span>
                </div>
                <p className="flex items-center gap-1.5 text-xs text-muted-foreground font-mono mb-4">
                  <Calendar className="h-3 w-3" /> {exp.period}
                </p>
                <ul className="space-y-2.5 text-sm text-muted-foreground">
                  {exp.points.map((p, idx) => (
                    <li key={idx} className="flex gap-3">
                      <p.Icon className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                      <span>{p.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);