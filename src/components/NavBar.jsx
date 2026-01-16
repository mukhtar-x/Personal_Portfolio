import React, { useState } from "react";
import { Socials } from "../constants/index";
import { motion, AnimatePresence } from "framer-motion";
import { MdMenu, MdClose } from "react-icons/md";

import ThemeToggle from "./ThemeToggle";

export const NavBar = () => {
  const name = "Mukhtar Shaikh";
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.nav
      whileInView={{ opacity: 1, y: 0 }}
      initial={{ opacity: 0, y: -50 }}
      transition={{ duration: 1 }}
      className="flex items-center justify-between py-8 px-4 sm:px-5 lg:px-1 bg-transparent sticky top-0 z-50 backdrop-blur-sm"
    >
      <div className="flex flex-shrink-0 items-center">
        <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
          {name}
        </h1>
      </div>

      <div className="flex items-center gap-6">
        <div className=" gap-4 hidden md:flex">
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
        <button
          className={`md:hidden hover:bg-white/20 p-2 transition-transform bg-white/10 rounded-full transition-colors duration-300 flex items-center justify-center text-gray-700 dark:text-gray-200 ${menuOpen ? "-rotate-90" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Menu"
        >
          <MdMenu size={25} />
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full right-0 w-1/6 rounded-lg bg-white/20 backdrop-blur-md shadow-lg flex flex-col items-center gap-8 py-8 md:hidden border-t-2 dark:border-purple-500 border-gray-200 dark:border-gray-800"
          >
            {Socials.map((item, index) => (
              <a
                href={item?.link}
                key={index}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 dark:text-gray-400 hover:scale-110 hover:text-indigo-500 dark:hover:text-indigo-400 transition-all duration-300 text-3xl"
                onClick={() => setMenuOpen(false)}
              >
                {item?.icon()}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};
