import React, { useState, useMemo } from "react";
import { PROJECTS, PROJECT_CATEGORIES } from "../constants";
import { Code, Layers, Smartphone, Palette, FolderGit, Automation, ExternalLink, GitHub } from "./Icons";

const catIcons = { code: Code, layers: Layers, smartphone: Smartphone, palette: Palette, git: FolderGit, automation: Automation };

const ProjectCard = ({ item, index }) => (
  <article
    className="reveal-scale card-hover group relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.02] flex flex-col transition-all duration-500 hover:border-white/30 hover:bg-white/[0.05] hover:-translate-y-1.5 shadow-xl shadow-black/40"
    style={{ "--d": `${index * 0.08}s` }}
  >
    {/* Thumbnail */}
    <div className="relative aspect-[16/9] overflow-hidden border-b border-white/10 bg-white/[0.03]">
      <img
        src={item.image}
        alt={item.title}
        loading="lazy"
        className="h-full w-full object-cover opacity-60 transition-all duration-700 ease-out group-hover:scale-110 group-hover:opacity-100"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0c] via-transparent to-transparent opacity-80" />
      {/* Category tag */}
      <span className="absolute top-2.5 right-2.5 rounded-md border border-white/10 bg-black/70 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-white/70 backdrop-blur-md shadow-sm">
        {item.category}
      </span>
    </div>

    {/* Content */}
    <div className="flex flex-1 flex-col gap-2.5 p-4 sm:p-4.5">
      <h3 className="text-sm font-bold tracking-tight text-white leading-snug transition-colors group-hover:text-emerald-300">
        {item.title}
      </h3>
      <p className="text-xs text-white/50 leading-relaxed line-clamp-2">
        {item.description}
      </p>

      {/* Tech tags */}
      <div className="flex flex-wrap gap-1 mt-1">
        {item.technologies.map((tech, i) => (
          <span
            key={i}
            className="rounded-md border border-white/10 bg-white/[0.02] px-1.5 py-0.5 text-[9px] font-medium text-white/60 transition-colors hover:border-white/20 hover:text-white"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Links */}
      <div className="flex items-center gap-4 mt-auto pt-3 border-t border-white/[0.06]">
        <a
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          className="group/link inline-flex items-center gap-1.5 text-xs font-medium text-white/60 hover:text-emerald-400 transition-colors duration-300"
        >
          <span className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5">
            <ExternalLink width={13} height={13} className="text-white/60 group-hover/link:text-emerald-400 transition-colors" />
          </span>
          Live
        </a>
        <a
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          className="group/link inline-flex items-center gap-1.5 text-xs font-medium text-white/60 hover:text-white transition-colors duration-300"
        >
          <span className="transition-transform duration-300 group-hover/link:scale-110">
            <GitHub width={13} height={13} className="text-white/60 group-hover/link:text-white transition-colors" />
          </span>
          Source
        </a>
      </div>
    </div>
  </article>
);

const Projects = () => {
  const [active, setActive] = useState("All");

  const filtered = useMemo(() => {
    if (active === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === active);
  }, [active]);

  return (
    <section id="work" className="relative px-4 sm:px-6 lg:px-8 py-16 sm:py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl">
        
        {/* Header & Filter Tabs Combined Row */}
        <div className="reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 pb-4 border-b border-white/10" style={{ "--d": "0.1s" }}>
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-white/40 mb-1.5 block">
              Selected Work
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Projects that <span className="gradient-text">ship</span>
            </h2>
          </div>

          {/* Filter tabs */}
          <div className="flex flex-wrap items-center gap-1.5">
            {PROJECT_CATEGORIES.map((cat) => {
              const Icon = catIcons[cat.icon];
              const isActive = active === cat.label;
              return (
                <button
                  key={cat.label}
                  onClick={() => setActive(cat.label)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium transition-all duration-300 active:scale-95 ${
                    isActive
                      ? "border-white/30 bg-white text-black shadow-md shadow-white/10 scale-105"
                      : "border-white/10 bg-white/[0.02] text-white/60 hover:text-white hover:border-white/25 hover:bg-white/[0.04]"
                  }`}
                >
                  {Icon && <Icon width={13} height={13} className={isActive ? "text-black" : "text-white/60"} />}
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filtered.map((item, i) => (
            <ProjectCard key={item.title} item={item} index={i} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-white/30">
            <p className="text-sm">No projects in this category yet.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;