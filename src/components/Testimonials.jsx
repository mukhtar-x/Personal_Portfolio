import React from "react";
import { motion } from "framer-motion";
import { EXPERIENCES } from "../constants/index";
import { FaQuoteLeft } from "react-icons/fa";

const Testimonials = () => {
  return (
    <div className="w-full overflow-hidden">
      <motion.div
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: 40 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="text-center mb-20 px-4"
      >
        <span className="text-xs font-bold uppercase tracking-[0.4em] text-indigo-500 dark:text-emerald-500 mb-4 block">
          Feedback
        </span>
        <h2 className="text-4xl lg:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
          Client <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-indigo-400 dark:from-emerald-400 dark:to-emerald-600">Testimonials</span>
        </h2>
      </motion.div>

      {/* Infinite Marquee Container */}
      <div className="relative flex overflow-x-hidden group">
        {/* We double the content to create a seamless loop */}
        <div className="animate-marquee flex whitespace-nowrap gap-6 sm:gap-8 py-4 px-4 group-hover:[animation-play-state:paused]">
          {[...EXPERIENCES, ...EXPERIENCES].map((item, index) => (
            <div
              key={index}
              className="w-[300px] sm:w-[400px] flex-shrink-0 relative group/card"
            >
              <div className="p-8 bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 h-full flex flex-col whitespace-normal">
                <FaQuoteLeft className="text-3xl text-indigo-500/20 dark:text-emerald-500/20 mb-6" />

                <p className="text-slate-600 dark:text-slate-300 italic mb-8 flex-grow leading-relaxed font-medium line-clamp-4">
                  "{item?.description}"
                </p>

                <div className="flex items-center gap-4 mt-auto">
                  <img
                    src={item?.img}
                    alt={item?.role}
                    className="w-12 h-12 rounded-full object-cover grayscale group-hover/card:grayscale-0 transition-all duration-500 border border-slate-200 dark:border-slate-600"
                  />
                  <div>
                    <h3 className="text-slate-900 dark:text-white font-bold leading-tight group-hover/card:text-indigo-600 dark:group-hover/card:text-emerald-400 transition-colors line-clamp-1">
                      {item?.role}
                    </h3>
                    <p className="text-[10px] text-indigo-500 dark:text-emerald-500 font-black uppercase tracking-widest mt-1">
                      Strategic Partner
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
