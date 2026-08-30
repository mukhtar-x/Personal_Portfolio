import React, { useState, useEffect } from "react";
import { NAV_LINKS, SOCIALS, PERSON } from "../constants";
import { Logo, Menu, Close, GitHub, LinkedIn, Instagram, XTwitter } from "./Icons";

const socialMap = { github: GitHub, linkedin: LinkedIn, instagram: Instagram, twitter: XTwitter };

const NavBar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav
        className={`mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 transition-all duration-500 ${
          scrolled ? "py-2.5" : "py-4"
        }`}
        style={{ transitionTimingFunction: "cubic-bezier(0.16,1,0.3,1)" }}
      >
        {/* Logo */}
        <a
          href="#top"
          onClick={(e) => handleNav(e, "#top")}
          className="group flex items-center gap-2 text-white"
          aria-label={PERSON.name}
        >
          <span className="text-white/70 transition-all duration-500 group-hover:text-white">
            <Logo />
          </span>
          <span className="hidden sm:block text-sm font-semibold tracking-tight text-white/80 group-hover:text-white transition-colors">
            {PERSON.name.split(" ")[0]}<span className="text-white/40">.</span>
          </span>
        </a>

        {/* Desktop nav */}
        <div
          className={`hidden md:flex items-center gap-0.5 rounded-lg px-1.5 py-1.5 transition-all duration-500 ${
            scrolled ? "glass-strong" : "glass"
          }`}
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleNav(e, item.href)}
              className="group relative px-3 py-1.5 text-xs font-medium text-white/60 hover:text-white transition-colors duration-300 rounded-md"
            >
              {item.label}
              <span className="absolute left-1/2 -bottom-0.5 h-px w-0 -translate-x-1/2 bg-white/40 transition-all duration-300 group-hover:w-1/2" />
            </a>
          ))}
        </div>

        {/* Desktop socials */}
        <div className="hidden md:flex items-center gap-0.5 rounded-lg glass px-2 py-1.5">
          {SOCIALS.map((s) => {
            const Icon = socialMap[s.icon];
            return (
              <a
                key={s.name}
                href={s.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.name}
                className="group p-1.5 rounded-md text-white/50 hover:text-white hover:bg-white/5 transition-all duration-300"
              >
                <Icon width={16} height={16} />
              </a>
            );
          })}
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg glass text-white"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <Close width={20} height={20} /> : <Menu width={20} height={20} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-400 px-4 ${
          menuOpen ? "max-h-[360px] opacity-100" : "max-h-0 opacity-0"
        }`}
        style={{ transitionTimingFunction: "cubic-bezier(0.16,1,0.3,1)" }}
      >
        <div className="glass-strong rounded-lg p-3 flex flex-col gap-0.5">
          {NAV_LINKS.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleNav(e, item.href)}
              className="px-3 py-2.5 rounded-md text-sm font-medium text-white/70 hover:text-white hover:bg-white/5 transition-all duration-300"
              style={{ animation: menuOpen ? `fadeInUp 0.35s cubic-bezier(0.16,1,0.3,1) forwards` : "none", animationDelay: `${i * 0.04}s` }}
            >
              {item.label}
            </a>
          ))}
          <div className="flex items-center gap-1 px-1 pt-2.5 mt-1.5 border-t border-white/10">
            {SOCIALS.map((s) => {
              const Icon = socialMap[s.icon];
              return (
                <a
                  key={s.name}
                  href={s.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  className="p-2 rounded-md text-white/50 hover:text-white hover:bg-white/5 transition-all duration-300"
                >
                  <Icon width={18} height={18} />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
};

export default NavBar;
