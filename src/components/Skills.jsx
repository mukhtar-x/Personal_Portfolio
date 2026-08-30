import React from "react";
import { SKILLS } from "../constants";
import { Sparkle } from "./Icons";

const Skills = () => {
  return (
    <section id="skills" className="relative px-4 sm:px-6 lg:px-8 py-16 sm:py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl">
        
        {/* Header */}
        <div className="reveal mb-10 sm:mb-12 pb-4 border-b border-white/10" style={{ "--d": "0.1s" }}>
          <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-white/40 mb-1.5 block">
            Expertise
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Technical <span className="gradient-text">Stack</span>
          </h2>
        </div>

        {/* Skills Grid with stagger and scale animations */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
          {SKILLS.map((skill, i) => (
            <div
              key={skill.name}
              className="reveal-scale group relative flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3.5 transition-all duration-300 hover:border-white/30 hover:bg-white/[0.05] hover:-translate-y-1 shadow-lg shadow-black/20"
              style={{ "--d": `${0.15 + i * 0.04}s` }}
            >
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full transition-all duration-300 shadow-sm group-hover:scale-125"
                style={{ backgroundColor: skill.color || "#38bdf8" }}
              />
              <span className="text-xs font-medium text-white/80 transition-colors duration-300 group-hover:text-white truncate">
                {skill.name}
              </span>
            </div>
          ))}
        </div>

        {/* Marquee strip */}
        <div className="reveal mt-12 overflow-hidden rounded-xl border border-white/10 bg-white/[0.02] py-4 marquee-pause shadow-inner" style={{ "--d": "0.6s" }}>
          <div className="flex w-max animate-marquee gap-8 items-center">
            {[...SKILLS, ...SKILLS, ...SKILLS].map((skill, i) => (
              <span key={i} className="inline-flex items-center gap-2 text-xs font-medium text-white/50 whitespace-nowrap hover:text-white transition-colors">
                <Sparkle width={13} height={13} style={{ color: skill.color || "#38bdf8" }} />
                {skill.name}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Skills;