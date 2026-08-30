import React, { useRef } from "react";
import portrait from "../assets/pfp.jpeg";
import { PERSON, SOCIALS } from "../constants";
import { GitHub, LinkedIn, Instagram, XTwitter, ArrowUpRight, Download } from "./Icons";

const socialMap = { github: GitHub, linkedin: LinkedIn, instagram: Instagram, twitter: XTwitter };

const Hero = () => {
  const btnRef = useRef(null);

  const handleMagnetic = (e) => {
    const el = btnRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    el.style.transform = `translate(${x * 0.15}px, ${y * 0.2}px)`;
  };
  
  const resetMagnetic = () => {
    if (btnRef.current) btnRef.current.style.transform = "translate(0,0)";
  };

  return (
    <section id="top" className="relative min-h-[90vh] flex items-center pt-[150px] pb-16 px-6 sm:px-8 lg:px-12 overflow-hidden">
      <div className="hero-grid hero-grid-motion absolute inset-0 opacity-40 pointer-events-none" />
      
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 lg:gap-16 md:grid-cols-[1.2fr_0.9fr]">
        
        {/* Left Text Column with Staggered Entrance Animations */}
        <div className="flex flex-col items-start text-left">
          
          {/* Status pill */}
          <div className="reveal inline-flex items-center gap-2.5 rounded-md border border-white/10 bg-white/[0.02] px-3.5 py-1.5 mb-6 shadow-sm" style={{ "--d": "0.1s" }}>
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="text-xs font-medium tracking-wide text-white/70">Available for new projects</span>
          </div>

          {/* Headline */}
          <h1 className="reveal text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.02] text-white mb-4" style={{ "--d": "0.2s" }}>
            <span className="block">Mukhtar<span className="gradient-text"> Shaikh</span></span>
          </h1>

          {/* Role badge */}
          <p className="reveal text-sm sm:text-base font-semibold tracking-wide text-emerald-400/90 mb-4 uppercase" style={{ "--d": "0.3s" }}>
            {PERSON.role}
          </p>

          {/* Tagline */}
          <p className="reveal max-w-xl text-sm sm:text-base text-white/60 leading-relaxed mb-8" style={{ "--d": "0.4s" }}>
            {PERSON.tagline}
          </p>

          {/* CTAs */}
          <div className="reveal flex flex-wrap items-center gap-4 mb-10" style={{ "--d": "0.5s" }}>
            <a
              ref={btnRef}
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              onMouseMove={handleMagnetic}
              onMouseLeave={resetMagnetic}
              className="group inline-flex items-center gap-2.5 rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-black transition-all duration-300 hover:bg-white/90 shadow-lg shadow-white/5 active:scale-95"
            >
              <span className="relative z-10">Let's Talk</span>
              <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight width={16} height={16} className="text-black" />
              </span>
            </a>

            <a
              href="./Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download
              className="group inline-flex items-center gap-2.5 rounded-lg border border-white/15 bg-white/[0.02] px-6 py-3.5 text-sm font-semibold text-white/80 hover:text-white hover:border-white/30 hover:bg-white/[0.05] transition-all duration-300 active:scale-95"
            >
              <span>Download CV</span>
              <span className="transition-transform duration-300 group-hover:translate-y-0.5">
                <Download width={16} height={16} className="text-white/80 group-hover:text-white" />
              </span>
            </a>
          </div>

          {/* Metrics / Quick Stats Bar */}
          <div className="reveal w-full grid grid-cols-3 gap-4 pt-6 border-t border-white/10 max-w-lg" style={{ "--d": "0.6s" }}>
            <div className="transition-transform duration-300 hover:-translate-y-1">
              <p className="text-2xl font-bold text-white tracking-tight">3+</p>
              <p className="text-xs text-white/50 uppercase tracking-wider mt-0.5">Years Exp.</p>
            </div>
            <div className="transition-transform duration-300 hover:-translate-y-1">
              <p className="text-2xl font-bold text-white tracking-tight">15+</p>
              <p className="text-xs text-white/50 uppercase tracking-wider mt-0.5">Projects Built</p>
            </div>
            <div className="transition-transform duration-300 hover:-translate-y-1">
              <p className="text-2xl font-bold text-white tracking-tight">100%</p>
              <p className="text-xs text-white/50 uppercase tracking-wider mt-0.5">Dedication</p>
            </div>
          </div>

          {/* Socials */}
          <div className="reveal flex items-center gap-3 mt-8" style={{ "--d": "0.7s" }}>
            {SOCIALS.map((s) => {
              const Icon = socialMap[s.icon];
              return (
                <a
                  key={s.name}
                  href={s.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  className="group p-3 rounded-lg border border-white/10 bg-white/[0.02] text-white/90 hover:text-white hover:border-white/30 hover:bg-white/[0.05] transition-all duration-300 hover:-translate-y-0.5"
                >
                  {Icon && <Icon width={18} height={18} className="text-white/60 group-hover:text-white transition-colors" />}
                </a>
              );
            })}
          </div>

        </div>

        {/* Right Portrait Column with Scale-In Animation & Glow Pulse */}
        <div className="reveal-scale relative mx-auto w-full max-w-[320px] sm:max-w-[380px] lg:max-w-[420px]" style={{ "--d": "0.4s" }}>
          <div className="absolute -inset-2 rounded-2xl bg-gradient-to-tr from-emerald-500/20 to-transparent opacity-75 blur-md animate-pulse" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-white/15 bg-[#121214] shadow-2xl transition-transform duration-500 hover:scale-[1.02]">
            <img
              src={portrait}
              alt="Mukhtar Shaikh"
              className="h-full w-full object-cover object-top grayscale-[0.1] transition-all duration-700 hover:scale-105 hover:grayscale-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0c]/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between border-t border-white/20 pt-3 backdrop-blur-sm">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/75">M. Shaikh</span>
              <span className="text-xs text-emerald-400/80 font-mono">ARCHITECT_01</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;