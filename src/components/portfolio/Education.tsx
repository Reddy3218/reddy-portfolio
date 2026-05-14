import { motion } from "framer-motion";
import { GraduationCap, School } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const items = [
  {
    Icon: GraduationCap,
    title: "B.Tech in Computer Science (AI)",
    org: "Parul University",
    score: "CGPA: 7.42/10  •  2022 – 2026",
    current: true,
  },
  {
    Icon: School,
    title: "Class 12 (Intermediate)",
    org: "Sri Chaitanya Jr College, BIEAP",
    score: "Percentage: 60.20%  •  2020 – 2022",
  },
  {
    Icon: School,
    title: "Class 10",
    org: "Sri Chaitanya School, BSEAP",
    score: "Percentage: 97.16%  •  2019 – 2020",
  },
];

export const Education = () => (
  <section id="education" className="py-24 relative">
    <div className="container max-w-4xl">
      <SectionHeader
        eyebrow="Education"
        title="Academic"
        highlight="Background"
      />

      <div className="relative pl-10 md:pl-16">
        <div className="absolute left-3 md:left-6 top-2 bottom-2 w-px bg-gradient-to-b from-primary via-primary/40 to-transparent" />
        {items.map((it, i) => (
          <motion.div
            key={it.title}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="relative mb-6 last:mb-0"
          >
            <span
              className={`absolute -left-[34px] md:-left-[46px] top-6 w-3 h-3 rounded-full ${
                it.current ? "bg-primary glow-mint" : "bg-muted border border-border"
              }`}
            />
            <div className="rounded-xl bg-card/60 border border-border p-5 hover:border-primary/30 transition-colors shadow-card">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-lg bg-primary/15 text-primary flex items-center justify-center shrink-0">
                  <it.Icon className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-semibold">{it.title}</h3>
                    {it.current && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/15 text-primary font-mono">
                        Current
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mt-0.5">{it.org}</p>
                  <p className="text-sm text-primary mt-1">{it.score}</p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
