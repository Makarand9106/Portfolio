import { Toaster } from "react-hot-toast";
import { useTheme } from "./hooks/useTheme";
import ParticleBackground from "./components/ParticleBackground";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Stats from "./components/Stats";
import Contact from "./components/Contact";
import ChatBot from "./components/ChatBot";
import Footer from "./components/Footer";

export default function App() {
  const { darkMode, toggleTheme } = useTheme();

  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: darkMode ? "#1e293b" : "#ffffff",
            color: darkMode ? "#e2e8f0" : "#1e293b",
            borderRadius: "12px",
            border: darkMode ? "1px solid rgba(255,255,255,0.1)" : "1px solid rgba(0,0,0,0.05)",
          },
        }}
      />
      <ParticleBackground />
      <Navbar darkMode={darkMode} toggleTheme={toggleTheme} />
      <main className="relative z-10">
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Experience />
        <Stats />
        <Contact />
      </main>
      <Footer />
      <ChatBot />
    </>
  );
}
