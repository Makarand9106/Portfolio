import { useState } from "react";
import ScrollReveal from "./ScrollReveal";
import { motion } from "framer-motion";
import axios from "axios";
import toast from "react-hot-toast";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const contactInfo = [
  { icon: Mail, label: "Email", value: "kulkarnimd24.comp@coeptech.ac.in", href: "mailto:kulkarnimd24.comp@coeptech.ac.in" },
  { icon: Phone, label: "Phone", value: "+91 93595 25330", href: "tel:+919359525330" },
  { icon: MapPin, label: "Location", value: "Pune, India", href: null },
  { icon: FaGithub, label: "GitHub", value: "github.com/Makarand9106", href: "https://github.com/Makarand9106" },
  { icon: FaLinkedin, label: "LinkedIn", value: "linkedin.com/in/makarandkulkarni", href: "https://linkedin.com/in/makarandkulkarni" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setLoading(true);
    try {
      await axios.post("/api/contact", form);
      toast.success("Message sent successfully! I'll get back to you soon. 🚀");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      toast.error(err.response?.data?.error || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Get In <span className="text-primary">Touch</span>
            </h2>
            <div className="w-20 h-1 bg-primary rounded-full mx-auto mb-4" />
            <p className="text-light-muted dark:text-dark-muted max-w-lg mx-auto">
              Have a project in mind or want to collaborate? Feel free to reach out!
            </p>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Contact Info */}
          <ScrollReveal direction="left" className="lg:col-span-2">
            <div className="space-y-4">
              {contactInfo.map((item) => (
                <div key={item.label} className="glass-card rounded-xl p-4 glow-hover group">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                      <item.icon className="w-5 h-5 text-primary dark:text-primary-light" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-light-muted dark:text-dark-muted">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-sm font-medium hover:text-primary dark:hover:text-primary-light transition-colors truncate block">
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-sm font-medium">{item.value}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* Contact Form */}
          <ScrollReveal direction="right" className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 sm:p-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium mb-1.5">Name *</label>
                  <input name="name" value={form.name} onChange={handleChange} required placeholder="Your name"
                    className="w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-white/5 border border-white/20 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Email *</label>
                  <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="your@email.com"
                    className="w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-white/5 border border-white/20 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Subject</label>
                <input name="subject" value={form.subject} onChange={handleChange} placeholder="What's this about?"
                  className="w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-white/5 border border-white/20 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Message *</label>
                <textarea name="message" value={form.message} onChange={handleChange} required rows={5} placeholder="Your message..."
                  className="w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-white/5 border border-white/20 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm resize-none" />
              </div>
              <motion.button type="submit" disabled={loading} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-primary text-white font-semibold rounded-xl shadow-md hover:bg-primary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer">
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <Send className="w-4 h-4" /> Send Message
                  </>
                )}
              </motion.button>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
