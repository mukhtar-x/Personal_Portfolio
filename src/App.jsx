import React from "react";
import { NavBar } from "./components/NavBar";
import Hero from "./components/Hero";
import bgvideo from "./assets/bgvideo.mp4";
import Technologies from "./components/Technologies";
import Projects from "./components/Projects";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";

import { ThemeProvider } from "./context/ThemeContext";

const App = () => {
  return (
    <ThemeProvider>
      <div className="overflow-x-hidden min-h-screen flex flex-col transition-colors duration-500 selection:bg-violet-500/30">
        <div className="fixed inset-0 -z-10 h-full w-full overflow-hidden">
          <div className="absolute inset-0 bg-white/40 dark:bg-black/60 backdrop-blur-[0.5px] z-10" />
          <video autoPlay muted loop className="object-cover w-full h-full opacity-60 dark:opacity-40 grayscale-[0.1] scale-105">
            <source src={bgvideo} type="video/mp4"></source>
          </video>
        </div>
        <div className="container mx-auto px-8 relative z-10">
          <NavBar />
          <Hero />
          <Technologies />
          <Projects />
          <Testimonials />
          <Contact />
          <br></br>
        </div>
      </div>
    </ThemeProvider>
  );
};

export default App;
