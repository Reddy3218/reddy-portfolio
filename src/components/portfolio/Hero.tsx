import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import portrait from "@/assets/portrait.jpg";

const handleResumeDownload = async () => {
  try {
    const response = await fetch("/Harsha_Vardhan_Reddy_Resume.pdf", {
      method: "GET",
      credentials: "same-origin",
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Failed to download resume");
    }

    const fileBlob = await response.blob();
    const downloadUrl = URL.createObjectURL(fileBlob);
    const link = document.createElement("a");
    link.href = downloadUrl;
    link.download = "Harsha_Vardhan_Reddy_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(downloadUrl);
  } catch (error) {
    console.error("Resume download failed", error);
  }
};

export const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
    >
      <div className="absolute inset-0 bg-hex opacity-60 pointer-events-none" />
      <div className="absolute top-24 left-12 w-32 h-32 border border-primary/20 rotate-45 animate-float pointer-events-none" />
      <div className="absolute bottom-32 right-16 w-24 h-24 border border-accent/20 rotate-12 animate-float pointer-events-none" style={{ animationDelay: "2s" }} />

      <div className="container relative grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-mono text-sm text-primary mb-4">
            &gt; Hello, I'm<span className="animate-blink">_</span>
          </p>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-3">
            Harsha Vardhan
            <span className="block text-gradient">Reddy</span>
          </h1>
          <p className="text-2xl text-muted-foreground mb-6 font-light">
            Full Stack Developer
          </p>
          <p className="text-base text-muted-foreground/90 max-w-lg mb-8 leading-relaxed">
            Building dynamic, responsive, and scalable web applications with
            React, TypeScript, and modern technologies. Passionate about
            crafting intuitive user experiences.
          </p>

          <div className="flex flex-wrap gap-3 mb-6">
            <Button asChild variant="hero" size="lg">
              <a href="#contact">
                Get in Touch <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button asChild variant="outlineGlow" size="lg">
              <a href="#projects">View Projects</a>
            </Button>
          </div>

          <div className="flex gap-3">
            {[
              { Icon: Github, href: "https://github.com/Reddy3218", label: "GitHub" },
              { Icon: Linkedin, href: "#", label: "LinkedIn" },
              { Icon: Mail, href: "mailto:harshavardhandevarapalli32@gmail.com", label: "Email" },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full border border-border bg-card/60 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative justify-self-center"
        >
          <div className="relative w-72 h-72 md:w-96 md:h-96">
            <div className="absolute inset-0 rounded-full border-2 border-primary animate-pulse-glow" />
            <div className="absolute inset-2 rounded-full overflow-hidden">
              <img
                src={portrait}
                alt="Harsha Vardhan Reddy portrait"
                className="w-full h-full object-cover"
                loading="eager"
              />
            </div>
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-card border border-primary/40 text-xs font-mono text-primary whitespace-nowrap">
              <span className="inline-block w-2 h-2 rounded-full bg-primary mr-2 animate-pulse" />
              Available for Work
            </div>
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 w-6 h-10 rounded-full border-2 border-primary/40 flex items-start justify-center pt-2"
        aria-label="Scroll down"
      >
        <span className="w-1 h-2 rounded-full bg-primary animate-float" />
      </a>

      <button
        type="button"
        onClick={handleResumeDownload}
        className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-primary to-secondary text-primary-foreground text-sm font-medium shadow-lg shadow-primary/30 hover:scale-105 transition-transform"
      >
        <Download className="h-4 w-4" /> Resume
      </button>
    </section>
  );
};