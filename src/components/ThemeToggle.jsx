import React from "react";
import { useTheme } from "../context/ThemeContext";
import { FaSun, FaMoon } from "react-icons/fa";

const ThemeToggle = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <button
            onClick={toggleTheme}
            className="p-2 rounded-full bg-white/10 backdrop-blur-md hover:bg-white/20 transition-all duration-300 text-white dark:text-yellow-400 group"
            aria-label="Toggle Theme"
        >
            {theme === "dark" ? (
                <FaSun className="text-xl group-hover:rotate-45 transition-transform duration-300" />
            ) : (
                <FaMoon className="text-xl text-gray-800 group-hover:-rotate-12 transition-transform duration-300" />
            )}
        </button>
    );
};

export default ThemeToggle;
