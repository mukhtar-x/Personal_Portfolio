import React from "react";
import { motion } from "framer-motion";
import { 
  SiPostgresql, SiNextdotjs, SiNestjs, SiMysql, SiC, 
  SiMongodb, SiTailwindcss, SiExpress 
} from "react-icons/si";
import { RiReactjsLine, RiNodejsLine, RiFirebaseFill } from "react-icons/ri";
import { TbBrandRedux } from "react-icons/tb";

const Technologies = () => {
  const techList = [
    { icon: RiReactjsLine, color: "text-[#61DAFB]", name: "React" },
    { icon: SiNextdotjs, color: "text-slate-900 dark:text-white", name: "Next.js" },
    { icon: RiNodejsLine, color: "text-[#339933]", name: "Node.js" },
    { icon: SiNestjs, color: "text-[#E0234E]", name: "Nest.js" },
    { icon: SiExpress, color: "text-slate-800 dark:text-white", name: "Express" },
    { icon: SiPostgresql, color: "text-[#336791]", name: "PostgreSQL" },
    { icon: SiMysql, color: "text-[#4479A1]", name: "SQL" },
    { icon: SiMongodb, color: "text-[#47A248]", name: "MongoDB" },
    { icon: RiFirebaseFill, color: "text-[#FFCA28]", name: "Firebase" },
    { icon: TbBrandRedux, color: "text-[#764ABC]", name: "Redux" },
    { icon: SiTailwindcss, color: "text-[#06B6D4]", name: "Tailwind" },
    { icon: SiC, color: "text-[#A8B9CC]", name: "C Language" },
  ];

  return (
    <div className="w-full flex flex-col justify-center h-full max-h-screen overflow-hidden py-4">
      <motion.div
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: 40 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="text-center mb-8 lg:mb-16"
      >
        <span className="text-[10px] lg:text-xs font-bold uppercase tracking-[0.4em] text-violet-500 dark:text-cyan-500 mb-2 lg:mb-4 block">
          Expertise
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-6xl font-black tracking-tight text-slate-900 dark:text-white">
          Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-400 dark:from-violet-400 dark:to-cyan-400">Stack</span>
        </h2>
      </motion.div>

      <div className="max-w-6xl mx-auto w-full px-2 lg:px-8">
        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4 lg:gap-8">
          {techList.map(({ icon: Icon, ...tech }, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group relative flex flex-col items-center justify-center p-3 sm:p-4 lg:p-6 bg-white dark:bg-slate-800/50 rounded-2xl lg:rounded-[2rem] border border-slate-200 dark:border-slate-700 hover:border-indigo-500/50 dark:hover:border-indigo-400/50 shadow-sm hover:shadow-2xl transition-all duration-300"
            >
              <Icon className={`text-3xl sm:text-4xl lg:text-5xl ${tech.color} mb-2 lg:mb-4 transition-transform duration-500 group-hover:-translate-y-1 lg:group-hover:-translate-y-2 group-hover:scale-110`} />
              <span className="text-[9px] sm:text-[10px] lg:text-sm font-bold text-slate-600 dark:text-slate-300 transition-colors duration-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 text-center leading-tight">
                {tech.name}
              </span>
              
              <div className="absolute inset-0 rounded-2xl lg:rounded-[2rem] bg-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </div >
  );
};

export default Technologies;
