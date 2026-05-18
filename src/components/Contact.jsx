import React from "react";
import { motion } from "framer-motion";
import { FaPaperPlane } from "react-icons/fa";

const Contact = () => {
  return (
    <div className="w-full border-t border-slate-100 dark:border-slate-800/50 pt-10 px-4 lg:px-12">
      <motion.div
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: 40 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="text-center mb-20"
      >
        <span className="text-xs font-bold uppercase tracking-[0.4em] text-violet-500 dark:text-cyan-500 mb-4 block">
          Connect
        </span>
        <h2 className="text-4xl lg:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
          Let's Start a <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-400 dark:from-violet-400 dark:to-cyan-400">Conversation</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="flex flex-col space-y-10">
          <div className="space-y-6">
            <h3 className="text-3xl font-black text-slate-900 dark:text-white leading-tight">
              Have a project <br /> in mind?
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-lg font-medium leading-relaxed max-w-md">
              Whether you need a full-scale web application or a technical consultation,
              I'm here to bring your vision to life with precision and elegance.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            {["Available for Work", "Worldwide", "MERN Expert"].map((badge) => (
              <span key={badge} className="px-5 py-2 bg-violet-500/5 dark:bg-cyan-500/5 text-violet-600 dark:text-cyan-400 rounded-xl text-xs font-black uppercase tracking-widest border border-violet-500/10 dark:border-cyan-500/10">
                {badge}
              </span>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative group"
        >
          <div className="absolute -inset-1 bg-gradient-to-tr from-violet-500 to-cyan-500 rounded-[2rem] blur opacity-10 group-hover:opacity-20 transition-opacity duration-700"></div>

          <div className="relative bg-white/40 dark:bg-slate-900/40 backdrop-blur-md border border-slate-200/50 dark:border-slate-800/50 p-10 rounded-[2rem] shadow-2xl">
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-[0.2em] ml-2">Email Address</label>
                <input
                  type="email"
                  placeholder="hello@example.com"
                  className="w-full bg-white/50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-2xl px-6 py-4 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500/30 dark:focus:ring-cyan-500/30 transition-all font-medium"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-[0.2em] ml-2">Your Message</label>
                <textarea
                  placeholder="How can I help you?"
                  rows="4"
                  className="w-full bg-white/50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-2xl px-6 py-4 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500/30 dark:focus:ring-cyan-500/30 transition-all font-medium resize-none"
                />
              </div>

              <button className="group relative w-full py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl font-black uppercase tracking-widest text-sm transition-all duration-300 shadow-xl overflow-hidden active:scale-[0.98]">
                <span className="relative z-10 flex items-center justify-center gap-3">
                  Send Message <FaPaperPlane className="text-xs transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </span>
                <div className="absolute inset-0 bg-violet-600 dark:bg-cyan-500 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
