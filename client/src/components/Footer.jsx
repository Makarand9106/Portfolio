import { Mail, Heart } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const socials = [
  { icon: FaGithub, href: "https://github.com/Makarand9106", label: "GitHub" },
  { icon: FaLinkedin, href: "https://linkedin.com/in/makarandkulkarni", label: "LinkedIn" },
  { icon: Mail, href: "mailto:kulkarnimd24.comp@coeptech.ac.in", label: "Email" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 dark:border-white/5">
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-1 text-sm text-light-muted dark:text-dark-muted">
            Built with <Heart className="w-4 h-4 text-red-500 mx-1 fill-red-500" /> by{" "}
            <span className="font-semibold gradient-text">Makarand Kulkarni</span>
          </div>

          <div className="flex items-center gap-3">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 dark:bg-white/5 flex items-center justify-center hover:bg-primary/20 hover:text-primary dark:hover:text-primary-light transition-all"
                aria-label={s.label}>
                <s.icon className="w-4 h-4" />
              </a>
            ))}
          </div>

          <p className="text-xs text-light-muted dark:text-dark-muted">
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
