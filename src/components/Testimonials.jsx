import React from "react";
import { motion } from "framer-motion";
import { EXPERIENCES } from "../constants/index";
import { FaQuoteLeft } from "react-icons/fa";

const Testimonials = () => {
  return (
    <div className="pb-32 px-4 lg:px-12">
      <motion.div
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: 40 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="text-center mb-20"
      >
        <span className="text-xs font-bold uppercase tracking-[0.4em] text-indigo-500 dark:text-emerald-500 mb-4 block">
          Feedback
        </span>
        <h2 className="text-4xl lg:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
          Client <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-indigo-400 dark:from-emerald-400 dark:to-emerald-600">Testimonials</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {EXPERIENCES?.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="group relative"
          >
            <div className="absolute inset-0 bg-indigo-500/5 dark:bg-emerald-500/5 rounded-[2rem] blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

            <div className="relative p-10 bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl border border-slate-200/50 dark:border-slate-800/50 rounded-[2rem] shadow-xl hover:shadow-2xl transition-all duration-500 h-full flex flex-col">
              <FaQuoteLeft className="text-3xl text-indigo-500/20 dark:text-emerald-500/20 mb-6" />

              <p className="text-slate-600 dark:text-slate-400 italic mb-10 flex-grow leading-relaxed font-medium">
                "{item?.description}"
              </p>

              <div className="flex items-center gap-4 mt-auto">
                <div className="relative">
                  <div className="absolute -inset-1 bg-gradient-to-tr from-indigo-500 to-emerald-500 rounded-full blur opacity-20 group-hover:opacity-40 transition-opacity"></div>
                  <img
                    src={item?.img}
                    alt={item?.role}
                    className="relative w-14 h-14 rounded-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 border-2 border-white dark:border-slate-800"
                  />
                </div>
                <div>
                  <h3 className="text-slate-900 dark:text-white font-bold leading-tight group-hover:text-indigo-600 dark:group-hover:text-emerald-400 transition-colors">
                    {item?.role}
                  </h3>
                  <p className="text-[10px] text-indigo-500 dark:text-emerald-500 font-black uppercase tracking-widest mt-1">
                    Strategic Partner
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
