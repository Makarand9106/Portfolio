import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X } from "lucide-react";

export default function ChatBot() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="glass-card rounded-2xl w-80 mb-4 overflow-hidden shadow-2xl"
          >
            {/* Header */}
            <div className="bg-primary p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white text-sm font-bold">
                    AI
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">AI Assistant</p>
                    <p className="text-white/70 text-xs">Always here to help</p>
                  </div>
                </div>
                <button onClick={() => setOpen(false)} className="text-white/70 hover:text-white cursor-pointer">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Chat body */}
            <div className="p-4 space-y-3 max-h-64 overflow-y-auto">
              <div className="flex gap-2">
                <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white text-xs shrink-0 mt-0.5">
                  AI
                </div>
                <div className="bg-white/50 dark:bg-white/5 rounded-2xl rounded-tl-sm px-4 py-2.5 text-sm">
                  Hey there! 👋 I&apos;m Makarand&apos;s AI assistant. Feel free to
                  explore the portfolio or reach out via the contact form!
                </div>
              </div>
              <div className="flex gap-2">
                <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white text-xs shrink-0 mt-0.5">
                  AI
                </div>
                <div className="bg-white/50 dark:bg-white/5 rounded-2xl rounded-tl-sm px-4 py-2.5 text-sm">
                  Check out the <strong>Projects</strong> section for some cool
                  work, or scroll down to <strong>Contact</strong> to get in
                  touch! 🚀
                </div>
              </div>
            </div>

            {/* Input (UI only) */}
            <div className="p-3 border-t border-white/10">
              <div className="flex items-center gap-2 bg-white/30 dark:bg-white/5 rounded-xl px-3 py-2">
                <input
                  type="text"
                  placeholder="Type a message..."
                  disabled
                  className="flex-1 bg-transparent text-sm focus:outline-none placeholder:text-light-muted/50 dark:placeholder:text-dark-muted/50 disabled:cursor-not-allowed"
                />
                <span className="text-xs text-light-muted dark:text-dark-muted">UI only</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating button */}
      <motion.button
        onClick={() => setOpen(!open)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="relative w-14 h-14 rounded-full bg-primary text-white shadow-lg shadow-primary/30 flex items-center justify-center cursor-pointer"
      >
        {open ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
        {!open && (
          <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-20" />
        )}
      </motion.button>
    </div>
  );
}
