import { motion, AnimatePresence } from "motion/react";
import React from "react";

interface FlipNumberProps {
  number: number | string;
  label: string;
}

export const FlipNumber: React.FC<FlipNumberProps> = ({ number, label }) => {
  return (
    <div className="flex flex-col items-center">
      <div className="relative h-16 w-12 sm:h-20 sm:w-16 md:h-28 md:w-24 bg-gradient-to-b from-[#2a1520] to-[#1a0a10] rounded-lg sm:rounded-xl shadow-[0_8px_30px_rgba(244,63,94,0.15)] overflow-hidden border border-rose/20">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={number}
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
            className="absolute inset-0 flex items-center justify-center text-3xl sm:text-4xl md:text-6xl font-bold text-rose"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {number}
          </motion.div>
        </AnimatePresence>
        {/* Glossy overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent pointer-events-none" />
        {/* Horizontal line for flip effect look */}
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-black/30 z-10" />
      </div>
      <span className="mt-2 sm:mt-3 text-[10px] sm:text-xs font-medium tracking-[2px] sm:tracking-[3px] text-gold/80">
        {label}
      </span>
    </div>
  );
};