import ScrollReveal from "./ScrollReveal";
import { Code, Database, Layers, Zap } from "lucide-react";

const highlights = [
  {
    icon: Code,
    title: "Full Stack Development",
    desc: "Building end-to-end web applications with React and Node.js",
  },
  {
    icon: Layers,
    title: "Modern Technologies",
    desc: "Passionate about learning cutting-edge tools and frameworks",
  },
  {
    icon: Database,
    title: "Strong DSA Foundation",
    desc: "Solid fundamentals in data structures, algorithms, and problem solving",
  },
  {
    icon: Zap,
    title: "Quick Learner",
    desc: "Enthusiastic about contributing to real-world projects and teams",
  },
];

export default function About() {
  return (
    <section id="about" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              About <span className="text-primary">Me</span>
            </h2>
            <div className="w-20 h-1 bg-primary rounded-full mx-auto" />
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* Text Content */}
          <ScrollReveal direction="left">
            <div className="space-y-5">
              <p className="text-lg leading-relaxed text-light-muted dark:text-dark-muted">
                I&apos;m currently studying{" "}
                <span className="font-semibold text-light-text dark:text-dark-text">
                  B.Tech in Computer Science and Engineering
                </span>{" "}
                at{" "}
                <span className="font-semibold text-primary dark:text-primary-light">
                  COEP Technological University, Pune
                </span>
                . I have a deep interest in web development, the React ecosystem,
                backend systems, and building scalable applications.
              </p>
              <p className="text-lg leading-relaxed text-light-muted dark:text-dark-muted">
                I&apos;m passionate about learning modern technologies, exploring
                new frameworks, and contributing to real-world projects that make
                a difference. My strong foundation in Data Structures &
                Algorithms and programming drives my problem-solving approach.
              </p>
              <p className="text-lg leading-relaxed text-light-muted dark:text-dark-muted">
                When I&apos;m not coding, you&apos;ll find me exploring new tech
                trends, contributing to open-source, or brainstorming ideas for
                the next cool project to build.
              </p>
            </div>
          </ScrollReveal>

          {/* Highlight Cards */}
          <div className="grid grid-cols-2 gap-4">
            {highlights.map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 0.1} direction="right">
                <div className="glass-card rounded-2xl p-5 glow-hover group cursor-default h-full">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                    <item.icon className="w-5 h-5 text-primary dark:text-primary-light" />
                  </div>
                  <h3 className="font-semibold text-sm mb-1">{item.title}</h3>
                  <p className="text-xs text-light-muted dark:text-dark-muted leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
