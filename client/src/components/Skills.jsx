import ScrollReveal from "./ScrollReveal";
import { motion } from "framer-motion";

import {
  Code2,
  FileCode2,
  Braces,
  Coffee,
  Globe,
  Palette,
  Atom,
  Layers3,
  Flame,
  Database,
  GitBranch,
  MonitorSmartphone,
  Package,
  FileText,
  Cpu,
  Layout,
  Wrench,
  Server,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

const skillCategories = [
  {
    title: "Languages",
    icon: Code2,
    skills: [
      { name: "C", icon: FileCode2 },
      { name: "C++", icon: Braces },
      { name: "Java", icon: Coffee },
      { name: "JavaScript", icon: FileCode2 },
      { name: "HTML", icon: Globe },
      { name: "CSS", icon: Palette },
    ],
  },
  {
    title: "Frameworks & Libraries",
    icon: Layout,
    skills: [
      { name: "React", icon: Atom },
      { name: "Next.js", icon: Layers3 },
      { name: "Tailwind CSS", icon: Flame },
      { name: "Firebase", icon: Database },
    ],
  },
  {
    title: "Core Concepts",
    icon: Cpu,
    skills: [
      { name: "DSA", icon: Code2 },
      { name: "OOP", icon: Database },
      { name: "Problem Solving", icon: Cpu },
      { name: "DBMS", icon: Server },
      { name: "Responsive Design", icon: MonitorSmartphone },
    ],
  },
  {
    title: "Web",
    icon: Globe,
    skills: [
      { name: "REST APIs", icon: Globe },
      { name: "DOM Manipulation", icon: Layout },
    ],
  },
  {
    title: "Tools",
    icon: Wrench,
    skills: [
      { name: "Git", icon: GitBranch },
      { name: "GitHub", icon: FaGithub },
      { name: "VS Code", icon: MonitorSmartphone },
      { name: "Postman", icon: Package },
      { name: "npm", icon: Package },
      { name: "LaTeX", icon: FileText },
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative py-24 px-6 overflow-hidden"
    >
      <div className="relative max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="uppercase tracking-[0.3em] text-cyan-400 text-sm mb-3">
              Expertise
            </p>

            <h2 className="text-4xl md:text-5xl font-black text-light-text dark:text-dark-text mb-5">
              My <span className="text-cyan-400">Skills</span>
            </h2>

            <p className="text-light-muted dark:text-dark-muted max-w-2xl mx-auto">
              Technologies and tools I use to build modern, scalable,
              and interactive applications.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {skillCategories.map((cat, ci) => (
            <ScrollReveal key={cat.title} delay={ci * 0.08}>
              <motion.div
                whileHover={{ y: -8 }}
                className="group relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-7 overflow-hidden"
              >
                {/* Glow Effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-black/5 dark:bg-white/5" />

                <div className="relative z-10">
                  {/* Header */}
                  <div className="flex items-center gap-4 mb-7">
                    <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center shadow-md">
                      <cat.icon className="text-white text-2xl" />
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-light-text dark:text-dark-text">
                        {cat.title}
                      </h3>

                      <p className="text-sm text-light-muted dark:text-dark-muted">
                        {cat.skills.length} Technologies
                      </p>
                    </div>
                  </div>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-3">
                    {cat.skills.map((skill, si) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          delay: ci * 0.08 + si * 0.05,
                        }}
                        whileHover={{
                          scale: 1.08,
                        }}
                        className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-black/30 border border-white/10 hover:border-cyan-400/40 transition-all duration-300 cursor-default"
                      >
                        <skill.icon className="text-cyan-400 w-4 h-4" />

                        <span className="text-sm font-medium text-light-text dark:text-dark-text">
                          {skill.name}
                        </span>
                      </motion.div>
                    ))}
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