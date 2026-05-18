import React, { useState, useEffect } from "react";
import { NavBar } from "./components/NavBar";
import Hero from "./components/Hero";
import Technologies from "./components/Technologies";
import Projects from "./components/Projects";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Preloader from "./components/Preloader";
import { AnimatePresence } from "framer-motion";
import { ThemeProvider } from "./context/ThemeContext";
import ThreeBackground from "./components/ThreeBackground";

const App = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const handleLoad = () => {
      setTimeout(() => {
        setIsLoading(false);
      }, 2000);
    };

    if (document.readyState === "complete") {
      handleLoad();
    } else {
      window.addEventListener("load", handleLoad);
    }
    return () => window.removeEventListener("load", handleLoad);
  }, []);

  return (
    <ThemeProvider>
      <AnimatePresence mode="wait">
        {isLoading && <Preloader />}
      </AnimatePresence>

      {/* Main Container - Relies on HTML scroll snap for whileInView compatibility */}
      <div className="w-full transition-colors duration-500 selection:bg-violet-500/30">
        
        {/* Three.js Background replacing the Video */}
        <div className="fixed inset-0 -z-10 h-full w-full pointer-events-auto">
          <ThreeBackground />
        </div>

        <div className="relative z-10 w-full flex flex-col">
          {/* Hero Section */}
          <div className="snap-start snap-always h-screen w-full flex flex-col items-center justify-center shrink-0">
            <div className="container mx-auto px-4 lg:px-8 w-full h-full flex flex-col">
              <NavBar />
              <div className="flex-1 flex flex-col justify-center">
                <Hero />
              </div>
            </div>
          </div>

          {/* Projects Section */}
          <div className="snap-start snap-always h-screen w-full flex flex-col items-center justify-center shrink-0">
            <div className="w-full h-full flex flex-col justify-center">
              <Projects />
            </div>
          </div>

          {/* Technologies Section */}
          <div className="snap-start snap-always h-screen w-full flex flex-col items-center justify-center shrink-0">
            <div className="container mx-auto px-4 lg:px-8 w-full h-full flex flex-col justify-center">
              <Technologies />
            </div>
          </div>

          {/* Testimonials Section */}
          <div className="snap-start snap-always h-screen w-full flex flex-col items-center justify-center shrink-0">
            <div className="container mx-auto px-4 lg:px-8 w-full h-full flex flex-col justify-center">
              <Testimonials />
            </div>
          </div>

          {/* Contact Section */}
          <div className="snap-start snap-always h-screen w-full flex flex-col items-center justify-center shrink-0">
            <div className="container mx-auto px-4 lg:px-8 w-full h-full flex flex-col justify-center">
              <Contact />
            </div>
          </div>
        </div>
      </div>
    </ThemeProvider>
  );
};

export default App;
