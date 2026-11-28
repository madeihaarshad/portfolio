import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Intro from "./components/Intro";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

export default function App() {
  const [entered, setEntered] = useState(false);

  const handleEnter = () => {
    window.scrollTo(0, 0);
    setEntered(true);
  };

  return (
    <>
      <AnimatePresence>
        {!entered && <Intro key="intro" onEnter={handleEnter} />}
      </AnimatePresence>

      {entered && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative isolate overflow-x-hidden"
        >
          {/* soft pastel glow behind the page */}
          <div className="pointer-events-none fixed inset-0 -z-10">
            <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-blue-100/70 blur-3xl" />
            <div className="absolute -right-32 top-1/3 h-96 w-96 rounded-full bg-violet-100/70 blur-3xl" />
            <div className="absolute bottom-0 left-1/4 h-80 w-80 rounded-full bg-emerald-100/70 blur-3xl" />
          </div>

          <Navbar />
          <main>
            <Hero />
            <Experience />
            <Skills />
            <Projects />
            <Contact />
          </main>
        </motion.div>
      )}
    </>
  );
}