import ScrollReveal from "./ScrollReveal";
import { Calendar, Award } from "lucide-react";
import { motion } from "framer-motion";

const education = [
  {
    institution: "COEP Technological University, Pune",
    degree: "B.Tech in Computer Science and Engineering",
    score: "CGPA: 9.07",
    period: "Aug 2024 – Present",
    color: "bg-primary",
    current: true,
  },
  {
    institution: "Rajarshi Shahu Mahavidyalaya, Latur",
    degree: "HSC Science",
    score: "Percentage: 87.17%",
    period: "March 2024",
    color: "bg-primary",
    current: false,
  },
  {
    institution: "Shripatrao Bosale High School, Dharashiv",
    degree: "SSC",
    score: "Percentage: 98.00%",
    period: "April 2022",
    color: "bg-primary",
    current: false,
  },
];

export default function Education() {
  return (
    <section id="education" className="section-padding">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              <span className="text-primary">Education</span>
            </h2>
            <div className="w-20 h-1 bg-primary rounded-full mx-auto" />
          </div>
        </ScrollReveal>

        <div className="relative">
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-slate-300 dark:bg-slate-700 md:-translate-x-px" />

          {education.map((edu, i) => (
            <ScrollReveal key={edu.institution} delay={i * 0.15} direction={i % 2 === 0 ? "left" : "right"}>
              <div className={`relative flex items-start mb-12 last:mb-0 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10">
                  <motion.div whileHover={{ scale: 1.3 }} className={`w-4 h-4 rounded-full ${edu.color} shadow-md ${edu.current ? "ring-4 ring-primary/20" : ""}`} />
                </div>
                <div className={`ml-16 md:ml-0 md:w-[calc(50%-2rem)] ${i % 2 === 0 ? "md:pr-8" : "md:pl-8"}`}>
                  <div className="glass-card rounded-2xl p-6 glow-hover group">
                    {edu.current && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary dark:text-primary-light bg-primary/10 px-2.5 py-1 rounded-full mb-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                        Current
                      </span>
                    )}
                    <h3 className="text-lg font-bold mb-1 group-hover:text-primary dark:group-hover:text-primary-light transition-colors">{edu.institution}</h3>
                    <p className="text-sm font-medium text-light-muted dark:text-dark-muted mb-3">{edu.degree}</p>
                    <div className="flex flex-wrap items-center gap-4 text-sm">
                      <span className="flex items-center gap-1.5 font-semibold text-primary dark:text-primary-light"><Award className="w-4 h-4" />{edu.score}</span>
                      <span className="flex items-center gap-1.5 text-light-muted dark:text-dark-muted"><Calendar className="w-4 h-4" />{edu.period}</span>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
