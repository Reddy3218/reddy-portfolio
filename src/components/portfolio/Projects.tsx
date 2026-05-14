// import { motion } from "framer-motion";
// import { Github, Gamepad2, Globe, Bot, MessageCircle, Film } from "lucide-react";
// import { SectionHeader } from "./SectionHeader";

// const projects = [
//   {
//     Icon: Gamepad2,
//     iconColor: "text-accent bg-accent/15",
//     title: "Game Arcade",
//     desc: "A modern web-based arcade with 10+ games and AI opponents. Features component-based architecture and backend services for score tracking.",
//     highlights: ["10+ Games", "AI Opponents", "Score Tracking"],
//     tags: ["React", "TypeScript", "Tailwind CSS"],
//   },
//   {
//   Icon: Globe,
//   iconColor: "text-secondary bg-secondary/15",
//   title: "Reddy Portfolio",   
//   desc: "My personal portfolio with latest projects and modern UI.",  
//   highlights: ["Fast", "Responsive", "Modern UI"], 
//   tags: ["React", "Tailwind", "JavaScript"],  
//   },
//   {
//     Icon: Bot,
//     iconColor: "text-primary bg-primary/15",
//     title: "Desktop Bot using AI",
//     desc: "Intelligent desktop assistant for automation and voice commands. Integrates speech recognition and NLP for workflow automation.",
//     highlights: ["Voice Commands", "NLP Integration", "Task Automation"],
//     tags: ["Python", "SpeechRecognition", "pyttsx3", "Gemini API"],
//   },
//   {
//     Icon: MessageCircle,
//     iconColor: "text-accent bg-accent/15",
//     title: "Customer Support Chat",
//     desc: "Real-time customer support chat application with modern UI and responsive design for seamless communication.",
//     highlights: ["Real-time Chat", "Modern UI", "Node Backend"],
//     tags: ["Vite", "TypeScript", "React", "Tailwind CSS", "Node.js"],
//   },
//   {
//     Icon: Film,
//     iconColor: "text-pink bg-pink/15",
//     title: "MoviesHub",
//     desc: "Movie discovery platform with search, ratings, and detailed movie information powered by external movie APIs.",
//     highlights: ["Movie Search", "API Integration", "Full Stack"],
//     tags: ["React", "Node.js", "Express", "MongoDB", "TMDB API"],
//   },
// ];

// const highlightColors = ["text-primary", "text-secondary", "text-accent", "text-pink"];

// export const Projects = () => (
//   <section id="projects" className="py-24 relative">
//     <div className="container">
//       <SectionHeader
//         eyebrow="My Work"
//         title="Featured"
//         highlight="Projects"
//         description="A selection of projects that showcase my skills in full-stack development."
//       />

//       <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {projects.map((p, i) => (
//           <motion.article
//             key={p.title}
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, margin: "-50px" }}
//             transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
//             className="group rounded-2xl bg-card/60 border border-border p-6 hover:border-primary/40 hover:-translate-y-1 transition-all shadow-card"
//           >
//             <div className="flex items-start justify-between mb-5">
//               <div className={`w-11 h-11 rounded-lg flex items-center justify-center ${p.iconColor}`}>
//                 <p.Icon className="h-5 w-5" />
//               </div>
//               <a
//                 href="#"
//                 aria-label={`${p.title} GitHub`}
//                 className="text-muted-foreground hover:text-primary transition-colors"
//               >
//                 <Github className="h-5 w-5" />
//               </a>
//             </div>
//             <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
//               {p.title}
//             </h3>
//             <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
//               {p.desc}
//             </p>
//             <div className="flex flex-wrap gap-2 mb-3">
//               {p.highlights.map((h, idx) => (
//                 <span
//                   key={h}
//                   className={`text-[11px] px-2 py-0.5 rounded-md bg-muted/60 ${highlightColors[idx % highlightColors.length]}`}
//                 >
//                   {h}
//                 </span>
//               ))}
//             </div>
//             <div className="flex flex-wrap gap-2 pt-3 border-t border-border">
//               {p.tags.map((t) => (
//                 <span
//                   key={t}
//                   className="text-[11px] px-2 py-0.5 rounded-md bg-muted/40 text-muted-foreground"
//                 >
//                   {t}
//                 </span>
//               ))}
//             </div>
//           </motion.article>
//         ))}
//       </div>
//     </div>
//   </section>
// );

import { motion } from "framer-motion";
import { Github, Gamepad2, Globe, Bot, MessageCircle, Film } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const projects = [
  {
    Icon: Gamepad2,
    iconColor: "text-accent bg-accent/15",
    title: "Game Arcade",
    desc: "A modern web-based arcade with 10+ games and AI opponents. Features component-based architecture and backend services for score tracking.",
    highlights: ["10+ Games", "AI Opponents", "Score Tracking"],
    tags: ["React", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/Reddy3218/Game-Arcade",
  },
  {
    Icon: Globe,
    iconColor: "text-secondary bg-secondary/15",
    title: "Reddy Portfolio",
    desc: "My personal portfolio with latest projects and modern UI.",
    highlights: ["Fast", "Responsive", "Modern UI"],
    tags: ["React", "Tailwind", "JavaScript"],
    github: "https://github.com/Reddy3218/reddy-portfolio",
  },
  {
    Icon: Bot,
    iconColor: "text-primary bg-primary/15",
    title: "Desktop Bot using AI",
    desc: "Intelligent desktop assistant for automation and voice commands. Integrates speech recognition and NLP for workflow automation.",
    highlights: ["Voice Commands", "NLP Integration", "Task Automation"],
    tags: ["Python", "SpeechRecognition", "pyttsx3", "Gemini API"],
    github: "https://github.com/Reddy3218/DesktopBotUsingAI",
  },
  {
    Icon: MessageCircle,
    iconColor: "text-accent bg-accent/15",
    title: "Customer Support Chat",
    desc: "Real-time customer support chat application with modern UI and responsive design for seamless communication.",
    highlights: ["Real-time Chat", "Modern UI", "Node Backend"],
    tags: ["Vite", "TypeScript", "React", "Tailwind CSS", "Node.js"],
    github: "https://github.com/Reddy3218/Customer-Support-Chat",
  },
  {
    Icon: Film,
    iconColor: "text-pink bg-pink/15",
    title: "MoviesHub",
    desc: "Movie discovery platform with search, ratings, and detailed movie information powered by external movie APIs.",
    highlights: ["Movie Search", "API Integration", "Full Stack"],
    tags: ["React", "Node.js", "Express", "MongoDB", "TMDB API"],
    github: "https://github.com/Reddy3218/MovieHub",
  },
];

const highlightColors = ["text-primary", "text-secondary", "text-accent", "text-pink"];

export const Projects = () => (
  <section id="projects" className="py-24 relative">
    <div className="container">
      <SectionHeader
        eyebrow="My Work"
        title="Featured"
        highlight="Projects"
        description="A selection of projects that showcase my skills in full-stack development."
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
            className="group rounded-2xl bg-card/60 border border-border p-6 hover:border-primary/40 hover:-translate-y-1 transition-all shadow-card"
          >
            <div className="flex items-start justify-between mb-5">
              <div className={`w-11 h-11 rounded-lg flex items-center justify-center ${p.iconColor}`}>
                <p.Icon className="h-5 w-5" />
              </div>

              <a
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${p.title} GitHub`}
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Github className="h-5 w-5" />
              </a>
            </div>

            <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
              {p.title}
            </h3>

            <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
              {p.desc}
            </p>

            <div className="flex flex-wrap gap-2 mb-3">
              {p.highlights.map((h, idx) => (
                <span
                  key={h}
                  className={`text-[11px] px-2 py-0.5 rounded-md bg-muted/60 ${highlightColors[idx % highlightColors.length]}`}
                >
                  {h}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 pt-3 border-t border-border">
              {p.tags.map((t) => (
                <span
                  key={t}
                  className="text-[11px] px-2 py-0.5 rounded-md bg-muted/40 text-muted-foreground"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);
