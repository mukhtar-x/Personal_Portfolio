import React from "react";
import { PROJECTS } from "../constants/index";
import { motion } from "framer-motion";

const Projects = () => {
  return (
    <div className="pb-24 px-4 lg:px-12">
      <motion.div
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: 40 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="text-center mb-20"
      >
        <h2 className="text-4xl lg:text-6xl font-black tracking-tight text-slate-900 dark:text-white">
          Selected <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-400 dark:from-violet-400 dark:to-cyan-400">Projects</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {PROJECTS.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
            className="group relative"
          >
            <div className="absolute -inset-0.5 bg-gradient-to-tr from-indigo-500 to-emerald-500 rounded-2xl blur opacity-0 group-hover:opacity-20 transition-opacity duration-700"></div>

            <div className="relative h-full flex flex-col bg-white/40 dark:bg-slate-900/40 backdrop-blur-md border border-slate-200/50 dark:border-slate-800/50 rounded-2xl overflow-hidden shadow-xl transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:border-indigo-500/30">
              <div className="relative h-52 overflow-hidden p-2">
                <img
                  src={item?.image}
                  alt={item?.title}
                  className="w-full h-full rounded-lg object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                  <a
                    href={item?.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white bg-indigo-600 dark:bg-indigo-500 px-5 py-2 rounded-full text-xs font-bold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 shadow-lg hover:bg-indigo-700 dark:hover:bg-indigo-400"
                  >
                    View Project
                  </a>
                </div>
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {item?.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-4 font-medium line-clamp-3">
                  {item?.description}
                </p>
                <div className="mt-auto flex flex-wrap gap-1.5">
                  {item?.technologies?.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider bg-slate-100/80 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 rounded-md border border-slate-200 dark:border-slate-700 transition-colors group-hover:border-indigo-500/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
