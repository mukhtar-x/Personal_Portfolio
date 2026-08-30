import React, { useEffect, useState } from "react";

const Preloader = () => {
  const [exit, setExit] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setExit(true), 1400);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0b0b0c] transition-opacity duration-500"
      style={{
        opacity: exit ? 0 : 1,
        pointerEvents: exit ? "none" : "auto",
        transitionTimingFunction: "cubic-bezier(0.16,1,0.3,1)",
      }}
    >
      <div className="flex flex-col items-center gap-4">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white anim-fade-up">
          Mukhtar <span className="gradient-text">Shaikh</span>
        </h1>
        <div className="h-0.5 w-20 rounded-full bg-white/5 overflow-hidden">
          <div className="preloader-bar h-full w-full" />
        </div>
      </div>
    </div>
  );
};

export default Preloader;
