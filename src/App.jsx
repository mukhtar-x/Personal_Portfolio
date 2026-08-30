import React, { useState, useEffect } from "react";
import NavBar from "./components/NavBar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Preloader from "./components/Preloader";
import useReveal from "./hooks/useReveal";

const App = () => {
  const [isLoading, setIsLoading] = useState(true);
  useReveal();

  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 1800);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#0b0b0c]">
      {isLoading && <Preloader />}

      {/* Ambient background glows — very subtle, drifting */}
      <div
        className="ambient-glow ambient-drift"
        style={{ width: 400, height: 400, background: "#ffffff", top: "-8%", left: "-6%" }}
      />
      <div
        className="ambient-glow ambient-drift"
        style={{ width: 440, height: 440, background: "#ffffff", bottom: "-10%", right: "-8%", animationDelay: "7s" }}
      />

      {/* Subtle grid texture */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.012] z-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <NavBar />

      <main className="relative z-10">
        <Hero />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>
    </div>
  );
};

export default App;
