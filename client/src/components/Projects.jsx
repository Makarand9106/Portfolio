import ScrollReveal from "./ScrollReveal";
import { motion } from "framer-motion";

import {
  ExternalLink,
  Atom,
  Flame,
  Database,
  FileCode2,
  Coffee,
  Layout,
  Braces,
  GitBranch,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

const projects = [
  {
    title: "BidWars – Bidding Game",
    tech: [
      { name: "React", icon: Atom },
      { name: "Tailwind CSS", icon: Flame },
      { name: "Firebase", icon: Database },
    ],
    description: [
      "Interactive bidding game with live auction system",
      "Dynamic bidding logic with real-time updates",
      "Competitive gameplay experience",
    ],
    github: "https://github.com/Makarand9106/Bidwars",
    live: "https://bidding-system-flax.vercel.app/",
    color: "bg-primary",
  },

  {
    title: "Movie Theater Management System",
    tech: [{ name: "C", icon: FileCode2 }],
    description: [
      "Console-based movie theater management system",
      "Ticket booking and showtime management",
      "Persistent storage using file handling",
    ],
    github: "https://github.com/Makarand9106/Movie-Theater-Management",
    live: null,
    color: "bg-accent",
  },

  {
    title: "Event Voting Platform",
    tech: [
      { name: "React", icon: Atom },
      { name: "Tailwind CSS", icon: Flame },
      { name: "Firebase", icon: Database },
    ],
    description: [
      "Real-time event voting platform",
      "Admin dashboard for event management",
      "Live vote updates and analytics",
    ],
    github: "#",
    live: "#",
    color: "bg-slate-700 dark:bg-slate-500",
  },

  {
    title: "College Courses Management system",
    tech: [
      { name: "Java", icon: Coffee },
      { name: "Swing", icon: Layout },
      { name: "OOP", icon: Braces },
      { name: "GitHub", icon: GitBranch },
    ],
    description: [
      "Desktop-based Java Swing application using Object-Oriented Programming",
      "Interactive GUI with modular and scalable architecture",
      "Automated execution using shell scripting with run.sh",
    ],
    github: "https://github.com/Makarand9106/OOPS-Project",
    live: null,
    color: "bg-emerald-600",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              My <span className="gradient-text">Projects</span>
            </h2>

            <div className="w-20 h-1 bg-primary rounded-full mx-auto" />
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ScrollReveal key={project.title} delay={i * 0.15}>
              <motion.div
                whileHover={{ y: -8 }}
                className="glass-card rounded-2xl overflow-hidden glow-hover group h-full flex flex-col"
              >
                <div className={`h-2 ${project.color}`} />

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary dark:group-hover:text-primary-light transition-colors">
                    {project.title}
                  </h3>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((t) => (
                      <span
                        key={t.name}
                        className="flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-lg bg-primary/10 dark:bg-primary/20 text-primary dark:text-primary-light"
                      >
                        <t.icon className="w-3 h-3" />
                        {t.name}
                      </span>
                    ))}
                  </div>

                  <ul className="space-y-2 mb-6 flex-1">
                    {project.description.map((d) => (
                      <li
                        key={d}
                        className="flex items-start gap-2 text-sm text-light-muted dark:text-dark-muted"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                        {d}
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center gap-3 pt-4 border-t border-white/10 dark:border-white/5">
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-lg bg-white/10 dark:bg-white/5 hover:bg-primary/10 transition-colors"
                    >
                      <FaGithub className="w-4 h-4" />
                      Code
                    </motion.a>

                    {project.live && (
                      <motion.a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-lg bg-primary hover:bg-primary/90 text-white shadow-md"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Live
                      </motion.a>
                    )}
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}