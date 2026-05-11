import { useEffect, useState, useRef } from "react";
import ScrollReveal from "./ScrollReveal";
import { FolderOpen, Cpu, Heart } from "lucide-react";

const stats = [
  { icon: FolderOpen, label: "Projects Completed", end: 5, suffix: "+" },
  { icon: Cpu, label: "Technologies Learned", end: 10, suffix: "+" },
  { icon: Heart, label: "Coding Enthusiast", end: 100, suffix: "%" },
];

function Counter({ end, suffix, inView }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const increment = end / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [end, inView]);

  return (
    <span className="text-4xl sm:text-5xl font-bold text-primary">
      {count}{suffix}
    </span>
  );
}

export default function Stats() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="section-padding">
      <div className="max-w-5xl mx-auto">
        <div className="glass-card rounded-3xl p-8 sm:p-12">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-4 text-center">
            {stats.map((stat, i) => (
              <ScrollReveal key={stat.label} delay={i * 0.15}>
                <div className="flex flex-col items-center gap-3">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-2">
                    <stat.icon className="w-7 h-7 text-primary dark:text-primary-light" />
                  </div>
                  <Counter end={stat.end} suffix={stat.suffix} inView={inView} />
                  <p className="text-sm font-medium text-light-muted dark:text-dark-muted">{stat.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
