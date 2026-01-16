import React from "react";
import { motion } from "framer-motion";

const Preloader = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950"
        >
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="text-center"
            >
                <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-white">
                    Mukhtar <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-cyan-500">Shaikh</span>
                </h1>
                <div className="mt-4 h-1 w-24 mx-auto bg-slate-800 rounded-full overflow-hidden">
                    <motion.div
                        className="h-full bg-gradient-to-r from-violet-500 to-cyan-500"
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                    />
                </div>
            </motion.div>
        </motion.div>
    );
};

export default Preloader;
