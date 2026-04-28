import { motion } from "framer-motion";

export const SectionHeader = ({
  eyebrow,
  title,
  highlight,
  description,
}: {
  eyebrow: string;
  title: string;
  highlight: string;
  description?: string;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.5 }}
    className="text-center mb-14 max-w-2xl mx-auto"
  >
    <p className="font-mono text-sm text-primary mb-3">// {eyebrow}</p>
    <h2 className="text-4xl md:text-5xl font-bold mb-4">
      {title} <span className="text-gradient">{highlight}</span>
    </h2>
    {description && (
      <p className="text-muted-foreground">{description}</p>
    )}
  </motion.div>
);