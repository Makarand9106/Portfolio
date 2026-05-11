import ScrollReveal from "./ScrollReveal";
import { Briefcase, Calendar } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="section-padding">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              <span className="text-primary">Experience</span>
            </h2>
            <div className="w-20 h-1 bg-primary rounded-full mx-auto" />
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="glass-card rounded-2xl p-8 glow-hover group">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center shrink-0 shadow-md">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <h3 className="text-xl font-bold group-hover:text-primary dark:group-hover:text-primary-light transition-colors">
                    Web and Tech Co-ordinator
                  </h3>
                  <span className="flex items-center gap-1.5 text-sm text-light-muted dark:text-dark-muted">
                    <Calendar className="w-4 h-4" />
                    Pune Startup Fest — 8th Edition
                  </span>
                </div>
                <ul className="space-y-2 mt-4">
                  <li className="flex items-start gap-2 text-light-muted dark:text-dark-muted">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                    Worked as Web and Tech co-ordinator in the 8th edition of Pune Startup Fest
                  </li>
                  <li className="flex items-start gap-2 text-light-muted dark:text-dark-muted">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                    Contributed to website management and handled technical operations during event days
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
