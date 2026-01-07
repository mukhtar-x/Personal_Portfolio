import React from "react";
import img from "../assets/pfp.jfif";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <div className="pb-8 lg:mb-32 pt-20">
      <div className="flex flex-wrap lg:flex-row-reverse justify-between items-center">
        <div className="w-full lg:w-5/12">
          <div className="flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative group"
            >
              <div className="absolute -inset-1 bg-gradient-to-tr from-violet-500 to-cyan-500 rounded-full blur opacity-20 group-hover:opacity-40 transition-opacity duration-700"></div>
              <div className="relative bg-white/20 dark:bg-slate-900/40 backdrop-blur-2xl rounded-full p-3 border border-white/30 dark:border-slate-800/50 shadow-2xl overflow-hidden">
                <img
                  src={img}
                  className="rounded-full w-64 h-64 sm:w-72 sm:h-72 lg:w-[470px] lg:h-[470px] object-cover transition-transform duration-700 group-hover:scale-105"
                  alt="Mukhtar Shaikh"
                />
              </div>
            </motion.div>
          </div>
        </div>

        <div className="w-full lg:w-7/12">
          <div className="flex flex-col items-center lg:items-start mt-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h1 className="text-slate-900 dark:text-white lg:text-8xl font-black tracking-tight leading-none mb-6">
                Mukhtar <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-400 dark:from-violet-400 dark:to-cyan-400">Shaikh</span>
              </h1>
            </motion.div>

            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.3em] bg-violet-500/10 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400 mb-8 border border-violet-500/20 dark:border-violet-500/20"
            >
              MERN Stack Architect
            </motion.span>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              className="text-slate-600 dark:text-slate-400 text-lg lg:text-xl font-medium leading-relaxed max-w-xl text-center lg:text-left mb-10"
            >
              I build immersive digital experiences by combining elegant front-end aesthetics with
              highly efficient, scalable architectural design. High-performance MERN applications are my forte.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
              className="flex flex-wrap gap-5"
            >
              <a
                href="./Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                download
                className="group relative px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl font-bold transition-all duration-300 shadow-xl hover:shadow-violet-500/20 dark:hover:shadow-cyan-500/10 overflow-hidden"
              >
                <span className="relative z-10">Download CV</span>
                <div className="absolute inset-0 bg-violet-600 dark:bg-cyan-500 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
              </a>
              <button className="px-8 py-4 bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-2xl font-bold transition-all duration-300 hover:border-violet-600 dark:hover:border-cyan-500">
                Let's Talk
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
