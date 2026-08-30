import React from "react";
import { CONTACT, PERSON } from "../constants";
import { Mail, MapPin, Send, ArrowUpRight } from "./Icons";

const Contact = () => {
  return (
    <section id="contact" className="relative px-4 sm:px-6 lg:px-8 py-20 sm:py-28 overflow-hidden">
      
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl">
        
        {/* Header */}
        <div className="reveal mb-12" style={{ "--d": "0.1s" }}>
          <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-white/40 mb-2 block">
            Connect
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
            Let's start a <span className="gradient-text">conversation</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          
          {/* Left: Info */}
          <div className="reveal-left flex flex-col gap-6" style={{ "--d": "0.2s" }}>
            <p className="text-sm sm:text-base text-white/60 leading-relaxed max-w-md">
              Whether you need a full-scale web application or a technical consultation, I'm here to bring your vision to life with precision and elegance.
            </p>

            <div className="flex flex-wrap gap-2">
              {["Available for Work", "Worldwide", "MERN Expert"].map((badge) => (
                <span
                  key={badge}
                  className="rounded-lg border border-white/10 bg-white/[0.02] px-3.5 py-1.5 text-xs font-medium text-white/70 backdrop-blur-sm transition-all duration-300 hover:border-white/25 hover:bg-white/[0.05]"
                >
                  {badge}
                </span>
              ))}
            </div>

            <div className="flex flex-col gap-4 pt-4">
              <a
                href={`mailto:${CONTACT.email}`}
                className="group inline-flex items-center gap-3 text-white/70 hover:text-white transition-all duration-300 w-max"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.02] text-white/80 group-hover:border-emerald-500/40 group-hover:bg-emerald-500/10 group-hover:text-emerald-400 transition-all duration-300 shadow-sm">
                  <Mail width={18} height={18} />
                </span>
                <span className="text-sm font-medium tracking-wide">{CONTACT.email}</span>
              </a>

              <div className="inline-flex items-center gap-3 text-white/70 w-max">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.02] text-white/80 shadow-sm">
                  <MapPin width={18} height={18} />
                </span>
                <span className="text-sm font-medium tracking-wide">{CONTACT.address}</span>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="reveal-scale" style={{ "--d": "0.3s" }}>
            <div className="relative rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 backdrop-blur-xl shadow-2xl shadow-black/50 transition-all duration-500 hover:border-white/20">
              
              <form
                className="flex flex-col gap-5"
                onSubmit={(e) => {
                  e.preventDefault();
                  window.location.href = `mailto:${CONTACT.email}`;
                }}
              >
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="hello@example.com"
                    className="rounded-xl border border-white/10 bg-white/[0.03] px-4.5 py-3.5 text-sm text-white placeholder-white/20 outline-none transition-all duration-300 focus:border-emerald-500/50 focus:bg-white/[0.05] focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
                    Your Message
                  </label>
                  <textarea
                    required
                    rows="4"
                    placeholder="How can I help you?"
                    className="resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4.5 py-3.5 text-sm text-white placeholder-white/20 outline-none transition-all duration-300 focus:border-emerald-500/50 focus:bg-white/[0.05] focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>

                <button
                  type="submit"
                  className="group relative inline-flex items-center justify-center gap-2.5 rounded-xl bg-white px-6 py-4 text-sm font-semibold text-black transition-all duration-300 hover:bg-white/90 shadow-lg shadow-white/5 active:scale-95 overflow-hidden"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-teal-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <span className="relative z-10 transition-colors duration-300 group-hover:text-black">Send Message</span>
                  <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                    <Send width={15} height={15} />
                  </span>
                </button>
              </form>
            </div>
          </div>

        </div>

        {/* Footer */}
        <footer className="reveal mt-20 pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4" style={{ "--d": "0.4s" }}>
          <p className="text-xs text-white/40 tracking-wide">
            © {new Date().getFullYear()} {PERSON.name}. Crafted with precision and care.
          </p>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="group inline-flex items-center gap-1.5 text-xs font-medium text-white/50 hover:text-white transition-colors duration-300"
          >
            Back to top
            <span className="transition-transform duration-300 group-hover:-translate-y-1">
              <ArrowUpRight width={14} height={14} />
            </span>
          </a>
        </footer>

      </div>
    </section>
  );
};

export default Contact;