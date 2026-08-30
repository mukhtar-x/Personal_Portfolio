import React from "react";
import { TIMELINE, EXPERIENCES } from "../constants";
import { Briefcase, Code, GraduationCap, Quote, Star } from "./Icons";

const iconMap = { briefcase: Briefcase, code: Code, graduation: GraduationCap };

const Experience = () => {
  return (
    <section id="experience" className="relative px-4 sm:px-6 lg:px-8 py-20 sm:py-32 overflow-hidden">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-0 w-[450px] h-[450px] bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl">
        
        {/* Header */}
        <div className="reveal mb-12 sm:mb-16 pb-4 border-b border-white/10" style={{ "--d": "0.1s" }}>
          <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-white/40 mb-2 block">
            Journey
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
            Experience &amp; <span className="gradient-text">Feedback</span>
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-[7px] sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-white/20 via-white/10 to-transparent sm:-translate-x-1/2" />

          <div className="space-y-10 sm:space-y-16">
            {TIMELINE.map((item, i) => {
              const Icon = iconMap[item.icon] || Briefcase;
              const isLeft = i % 2 === 0;
              return (
                <div
                  key={i}
                  className={`reveal relative flex sm:items-center gap-6 sm:gap-0 ${
                    isLeft ? "sm:flex-row" : "sm:flex-row-reverse"
                  }`}
                  style={{ "--d": `${0.2 + i * 0.1}s` }}
                >
                  <div className="absolute left-0 sm:left-1/2 sm:-translate-x-1/2 z-10 flex items-center justify-center">
                    <span className="radar-dot relative flex h-3.5 w-3.5">
                      <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                      <span className="relative inline-flex h-3.5 w-3.5 rounded-full bg-emerald-400 border-2 border-[#0b0b0c] shadow-lg shadow-emerald-400/50" />
                    </span>
                  </div>

                  <div className={`pl-8 sm:pl-0 sm:w-1/2 ${isLeft ? "sm:pr-14 sm:text-right" : "sm:pl-14"}`}>
                    <div className="group relative rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-7 backdrop-blur-xl transition-all duration-500 hover:border-emerald-500/30 hover:bg-white/[0.05] hover:-translate-y-1.5 shadow-xl shadow-black/40">
                      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none" />

                      <div className={`relative z-10 flex items-center gap-2.5 mb-3.5 ${isLeft ? "sm:justify-end" : ""}`}>
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 text-white border border-white/10 transition-all duration-300 group-hover:bg-emerald-500/10 group-hover:border-emerald-500/30 group-hover:text-emerald-400 group-hover:scale-105 shadow-sm">
                          <Icon width={16} height={16} />
                        </span>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/40">
                          {item.period}
                        </span>
                      </div>

                      <h3 className="relative z-10 text-lg font-bold text-white mb-1 transition-colors group-hover:text-emerald-300">{item.role}</h3>
                      <p className="relative z-10 text-xs font-semibold text-emerald-400/90 mb-3 tracking-wide">{item.org}</p>
                      <p className="relative z-10 text-xs sm:text-sm text-white/65 leading-relaxed">{item.description}</p>
                    </div>
                  </div>

                  <div className="hidden sm:block sm:w-1/2" />
                </div>
              );
            })}
          </div>
        </div>

        {/* Enhanced Continuous Marquee Testimonials Section with extra vertical pacing */}
        <div className="reveal mt-32 sm:mt-40 pt-10" style={{ "--d": "0.6s" }}>
          
          <div className="text-center max-w-xl mx-auto mb-12">
            <div className="inline-flex items-center justify-center gap-2 mb-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.02] text-emerald-400 shadow-sm">
                <Quote width={16} height={16} />
              </span>
            </div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-white/40 mb-2 block">
              What clients say
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Trusted by <span className="gradient-text">clients worldwide</span>
            </h3>
          </div>

          <div className="relative w-full overflow-hidden py-6">
            
            {/* Smooth Edge Fades */}
            <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-44 bg-gradient-to-r from-[#0b0b0c] to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-44 bg-gradient-to-l from-[#0b0b0c] to-transparent z-10 pointer-events-none" />

            <div className="flex w-max animate-marquee gap-6 marquee-pause items-stretch">
              {[...EXPERIENCES, ...EXPERIENCES, ...EXPERIENCES].map((item, i) => (
                <div
                  key={i}
                  className="group relative w-[320px] sm:w-[400px] shrink-0 rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-7 backdrop-blur-xl transition-all duration-500 hover:border-emerald-500/30 hover:bg-white/[0.05] hover:-translate-y-1.5 shadow-xl shadow-black/40 flex flex-col justify-between"
                >
                  <div>
                    {/* Stars */}
                    <div className="flex items-center gap-1 mb-4 text-emerald-400">
                      {[...Array(5)].map((_, idx) => (
                        <Star key={idx} width={13} height={13} className="fill-emerald-400/20 text-emerald-400" />
                      ))}
                    </div>

                    <p className="text-xs sm:text-sm text-white/75 italic leading-relaxed mb-6">
                      "{item.description}"
                    </p>
                  </div>

                  <div className="flex items-center gap-3.5 pt-4 border-t border-white/[0.06]">
                    <img
                      src={item.img}
                      alt={item.role}
                      loading="lazy"
                      className="h-11 w-11 rounded-full object-cover border border-white/15 shadow-md"
                    />
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-white tracking-wide">{item.role}</h4>
                      <p className="text-[10px] uppercase tracking-wider text-emerald-400/80 font-semibold mt-0.5">
                        {item.type}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Experience;