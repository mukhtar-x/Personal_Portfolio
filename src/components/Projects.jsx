import React, { useRef, useState, useEffect, useMemo } from "react";
import { PROJECTS } from "../constants/index";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { ExternalLink } from "lucide-react";

const TiltCard = ({ item }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 40 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 40 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div style={{ perspective: 2000 }} className="w-full flex-none snap-center snap-always relative h-[60vh] lg:h-[70vh]">
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="w-full h-full relative rounded-[2rem] overflow-hidden group shadow-2xl border border-white/10 hover:border-cyan-500/50 bg-[#050505]/80 backdrop-blur-sm transition-colors duration-500"
      >
        {/* Parallax Image Background */}
        <div 
          className="absolute inset-0 w-full h-full"
          style={{ transform: "translateZ(20px)", transformStyle: "preserve-3d" }}
        >
          <img
            src={item?.image}
            alt={item?.title}
            className="absolute -inset-4 w-[calc(100%+2rem)] h-[calc(100%+2rem)] object-cover opacity-50 mix-blend-screen grayscale-[0.2] transition-transform duration-1000 group-hover:scale-105"
          />
        </div>
        
        {/* Deep Gradient Overlay */}
        <div 
          className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent"
          style={{ transform: "translateZ(30px)" }}
        ></div>

        {/* Floating Content */}
        <div 
          className="absolute inset-0 p-8 md:p-12 lg:p-16 flex flex-col justify-end text-white pointer-events-none"
          style={{ transform: "translateZ(60px)" }}
        >
          <div className="transform transition-transform duration-500 group-hover:-translate-y-2">
            <div className="flex flex-wrap gap-2 mb-5">
              {item?.technologies?.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-4 py-1.5 text-[10px] md:text-xs font-bold uppercase tracking-widest bg-cyan-500/10 backdrop-blur-md text-cyan-400 rounded-full border border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.3)]"
                >
                  {tech}
                </span>
              ))}
            </div>
            
            <h3 className="text-4xl md:text-5xl lg:text-6xl font-black mb-4 tracking-tight drop-shadow-2xl">
              {item?.title}
            </h3>
            
            <p className="text-slate-300 text-lg md:text-xl leading-relaxed mb-8 max-w-3xl font-medium line-clamp-2 md:line-clamp-3">
              {item?.description}
            </p>

            <a
              href={item?.link}
              target="_blank"
              rel="noopener noreferrer"
              className="pointer-events-auto inline-flex items-center gap-2 md:gap-3 bg-white/5 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full font-black text-sm md:text-base transition-all hover:bg-cyan-500 hover:border-cyan-500 hover:text-black shadow-[0_0_20px_rgba(6,182,212,0)] hover:shadow-[0_0_20px_rgba(6,182,212,0.6)] group/btn w-max"
            >
              View Source
              <ExternalLink className="w-5 h-5 transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const Projects = () => {
  const scrollContainerRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const projectsList = useMemo(() => PROJECTS, []);

  // Auto-scroll logic
  useEffect(() => {
    if (isHovered) return;

    const interval = setInterval(() => {
      if (scrollContainerRef.current) {
        const { clientWidth, scrollLeft, scrollWidth } = scrollContainerRef.current;
        const itemWidth = clientWidth + 24; 
        
        const currentIndex = Math.round(scrollLeft / itemWidth);
        let nextIndex = currentIndex + 1;
        
        if (nextIndex * itemWidth >= scrollWidth - 10) {
          nextIndex = 0;
        }
        
        scrollContainerRef.current.scrollTo({ 
          left: nextIndex * itemWidth, 
          behavior: "smooth" 
        });
      }
    }, 4000); 

    return () => clearInterval(interval);
  }, [isHovered]);

  return (
    <div className="w-full max-w-7xl mx-auto">
      <motion.div
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: 40 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="mb-12 text-center md:text-left"
      >
        <h2 className="text-4xl lg:text-6xl font-black tracking-tight text-slate-900 dark:text-white mb-4">
          Selected <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-400 dark:from-violet-400 dark:to-cyan-400">Projects</span>
        </h2>
        <p className="text-slate-600 dark:text-slate-400 font-medium max-w-xl mx-auto md:mx-0">
          Swipe to explore some of my recent work and featured applications.
        </p>
      </motion.div>

      <div 
        ref={scrollContainerRef}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onTouchStart={() => setIsHovered(true)}
        onTouchEnd={() => setIsHovered(false)}
        className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-8 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] w-full"
      >
        {projectsList.map((item, index) => (
          <TiltCard key={index} item={item} />
        ))}
      </div>
    </div>
  );
};

export default Projects;
