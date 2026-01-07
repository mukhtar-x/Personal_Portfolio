import React from "react";
import { RiReactjsLine, RiFirebaseFill } from "react-icons/ri";
import { SiMongodb } from "react-icons/si";
import { RiNodejsLine } from "react-icons/ri";
import { TbBrandRedux } from "react-icons/tb";
import { SiTailwindcss, SiExpress } from "react-icons/si";
import { motion } from "framer-motion";

const Technologies = () => {
  const techList = [
    { icon: RiReactjsLine, color: "text-[#61DAFB]", name: "React", delay: 0 },
    { icon: RiNodejsLine, color: "text-[#339933]", name: "Node.js", delay: 0.2 },
    { icon: SiExpress, color: "text-slate-800 dark:text-white", name: "Express", delay: 0.4 },
    { icon: SiMongodb, color: "text-[#47A248]", name: "MongoDB", delay: 0.6 },
    { icon: TbBrandRedux, color: "text-[#764ABC]", name: "Redux", delay: 0.1 },
    { icon: SiTailwindcss, color: "text-[#06B6D4]", name: "Tailwind", delay: 0.3 },
    { icon: RiFirebaseFill, color: "text-[#FFCA28]", name: "Firebase", delay: 0.5 },
  ];

  return (
    <div className="pb-32">
      <motion.div
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: 40 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="text-center mb-20"
      >
        <span className="text-xs font-bold uppercase tracking-[0.4em] text-violet-500 dark:text-cyan-500 mb-4 block">
          Skills
        </span>
        <h2 className="text-4xl lg:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
          Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-400 dark:from-violet-400 dark:to-cyan-400">Stack</span>
        </h2>
      </motion.div>

      <div className="flex flex-wrap items-center justify-center gap-6 lg:gap-10">
        {techList.map(({ icon: Icon, ...tech }, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="group relative"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: tech.delay,
              }}
            >
              <Icon className={`text-5xl lg:text-6xl ${tech.color} transition-transform duration-500 group-hover:scale-110`} />
            </motion.div>
            <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              {tech.name}
            </span>
          </motion.div>
        ))}
      </div>
    </div >
  );
};

export default Technologies;
