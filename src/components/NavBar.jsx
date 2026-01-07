import React from "react";
import { Socials } from "../constants/index";
import { motion } from "framer-motion";

import ThemeToggle from "./ThemeToggle";

export const NavBar = () => {
  const name = "Mukhtar Shaikh";

  return (
    <motion.nav
      whileInView={{ opacity: 1, y: 0 }}
      initial={{ opacity: 0, y: -50 }}
      transition={{ duration: 1 }}
      className="flex items-center justify-between py-8 px-0 sm:px-5 lg:px-1 bg-transparent sticky top-0 z-50 backdrop-blur-sm"
    >
      <div className="flex flex-shrink-0 items-center">
        <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
          {name}
        </h1>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex gap-4">
          {Socials.map((item, index) => (
            <a
              href={item?.link}
              key={index}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 dark:text-gray-400 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors duration-300 text-2xl"
            >
              {item?.icon()}
            </a>
          ))}
        </div>
        <ThemeToggle />
      </div>
    </motion.nav>
  );
};
