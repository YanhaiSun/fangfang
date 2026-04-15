import { motion, AnimatePresence } from "motion/react";
import React, { useState } from "react";
import { stories, Story } from "../storyData";

interface StorylineProps {
  onBack: () => void;
}

export const Storyline: React.FC<StorylineProps> = ({ onBack }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const currentStory: Story = stories[currentIndex];
  const hasImage = currentStory.image && currentStory.image.trim() !== "";

  const goNext = () => {
    if (currentIndex < stories.length - 1) {
      setDirection(1);
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const goPrev = () => {
    if (currentIndex > 0) {
      setDirection(-1);
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const variants = {
    enter: (dir: number) => ({
      opacity: 0,
      x: dir > 0 ? 80 : -80,
      scale: 0.95,
    }),
    center: {
      opacity: 1,
      x: 0,
      scale: 1,
    },
    exit: (dir: number) => ({
      opacity: 0,
      x: dir > 0 ? -80 : 80,
      scale: 0.95,
    }),
  };

  // Story card with image background and text overlay
  const StoryCardWithImage = () => (
    <motion.div
      key={currentIndex}
      custom={direction}
      variants={variants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="relative w-full overflow-hidden rounded-2xl sm:rounded-3xl"
    >
      {/* Image container - 自适应高度 */}
      <div className="relative w-full sm:h-[50vh] md:h-[60vh]" style={{ minHeight: "280px" }}>
        <img
          src={currentStory.image}
          alt={currentStory.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/20" />

        {/* Content overlaid on image */}
        <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-6 md:p-10 pb-6 sm:pb-8">
          {/* Emoji */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.15, type: "spring", stiffness: 200 }}
            className="text-3xl sm:text-4xl md:text-5xl mb-2 sm:mb-3"
          >
            {currentStory.emoji}
          </motion.div>

          {/* Date */}
          <div className="mb-1 sm:mb-2">
            <span className="text-white/50 text-[10px] sm:text-xs tracking-[2px] sm:tracking-[3px] uppercase">
              {currentStory.date}
            </span>
          </div>

          {/* Title */}
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl sm:text-2xl md:text-4xl font-bold text-white mb-2 sm:mb-3"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {currentStory.title}
          </motion.h2>

          {/* Content */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-white/80 text-sm sm:text-base md:text-lg leading-relaxed max-w-full sm:max-w-xl line-clamp-3 sm:line-clamp-none"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            {currentStory.content}
          </motion.p>
        </div>

        {/* Decorative corner */}
        <motion.div
          animate={{ opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute top-3 right-3 sm:top-4 sm:right-4 text-white/20 text-xl sm:text-2xl"
        >
          ❤
        </motion.div>
      </div>
    </motion.div>
  );

  // Story card without image (fallback style)
  const StoryCardWithoutImage = () => (
    <motion.div
      key={currentIndex}
      custom={direction}
      variants={variants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="gradient-border card-glow rounded-2xl sm:rounded-3xl"
    >
      <div className="gradient-border-inner rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-12">
        {/* Emoji */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.15, type: "spring", stiffness: 200 }}
          className="text-4xl sm:text-5xl md:text-6xl text-center mb-4 sm:mb-6"
        >
          {currentStory.emoji}
        </motion.div>

        {/* Date */}
        <div className="text-center mb-3 sm:mb-4">
          <span className="text-gold/60 text-[10px] sm:text-xs tracking-[2px] sm:tracking-[3px] uppercase">
            {currentStory.date}
          </span>
        </div>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-xl sm:text-2xl md:text-4xl font-bold text-center text-text-main romantic-glow mb-4 sm:mb-6 md:mb-8"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {currentStory.title}
        </motion.h2>

        {/* Content */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="font-serif text-sm sm:text-base md:text-xl text-text-main/90 leading-relaxed text-center"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          {currentStory.content}
        </motion.p>

        {/* Decorative hearts */}
        <motion.div
          animate={{ opacity: [0.3, 0.6, 0.3], y: [0, -5, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="text-center mt-6 sm:mt-8 text-rose/40 text-xl sm:text-2xl"
        >
          ❤
        </motion.div>
      </div>
    </motion.div>
  );

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden background-romantic px-2 sm:px-4">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 background-grid opacity-20" />
      </div>

      {/* Back Button */}
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={onBack}
        className="absolute top-3 left-3 sm:top-6 sm:left-6 z-20 flex items-center gap-1.5 sm:gap-2 text-gold/80 hover:text-gold transition-colors text-xs sm:text-sm tracking-wider py-2 px-3 sm:py-0 sm:px-0"
      >
        <span>←</span>
        <span>返回</span>
      </motion.button>

      {/* Progress Indicator */}
      <div className="absolute top-3 right-3 sm:top-6 sm:right-6 flex gap-1 sm:gap-1.5 z-20 max-w-[60vw] sm:max-w-none">
        {stories.map((_, index) => (
          <motion.div
            key={index}
            animate={{
              width: index === currentIndex ? (index < 10 ? "16px" : "20px") : "6px",
              backgroundColor:
                index === currentIndex ? "#f43f5e" : "rgba(212, 165, 116, 0.3)",
            }}
            className="h-1.5 sm:h-2 rounded-full transition-all"
          />
        ))}
      </div>

      {/* Story Card */}
      <div className="relative z-10 w-full max-w-[95vw] sm:max-w-2xl md:max-w-3xl mt-12 sm:mt-16 mb-2 sm:mb-4">
        <AnimatePresence mode="wait" custom={direction}>
          {hasImage ? <StoryCardWithImage /> : <StoryCardWithoutImage />}
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="relative z-10 flex items-center gap-4 sm:gap-8 mt-4 sm:mt-6 mb-4 sm:mb-8">
        <motion.button
          whileHover={currentIndex > 0 ? { scale: 1.1 } : {}}
          whileTap={{ scale: 0.9 }}
          onClick={goPrev}
          disabled={currentIndex === 0}
          className={`w-11 h-11 sm:w-14 sm:h-14 rounded-full flex items-center justify-center text-lg sm:text-xl transition-all duration-300 ${
            currentIndex === 0
              ? "bg-white/5 text-white/20 cursor-not-allowed"
              : "bg-gradient-to-br from-rose to-accent text-white shadow-lg shadow-rose/30 hover:shadow-rose/50"
          }`}
        >
          ←
        </motion.button>

        <div className="text-gold/80 text-xs sm:text-sm tracking-widest text-center min-w-[60px] sm:min-w-[80px]">
          {currentIndex + 1} / {stories.length}
        </div>

        <motion.button
          whileHover={currentIndex < stories.length - 1 ? { scale: 1.1 } : {}}
          whileTap={{ scale: 0.9 }}
          onClick={goNext}
          disabled={currentIndex === stories.length - 1}
          className={`w-11 h-11 sm:w-14 sm:h-14 rounded-full flex items-center justify-center text-lg sm:text-xl transition-all duration-300 ${
            currentIndex === stories.length - 1
              ? "bg-white/5 text-white/20 cursor-not-allowed"
              : "bg-gradient-to-br from-rose to-accent text-white shadow-lg shadow-rose/30 hover:shadow-rose/50"
          }`}
        >
          →
        </motion.button>
      </div>

      {/* Bottom hint */}
      <motion.div
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-2 sm:bottom-4 text-text-dim/40 text-[10px] sm:text-xs tracking-widest"
      >
        {currentIndex === 0 ? "点击 → 翻阅下一个故事" : ""}
      </motion.div>
    </div>
  );
};