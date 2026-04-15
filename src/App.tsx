/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import confetti from "canvas-confetti";
import { useEffect, useState, useCallback } from "react";
import { HeartBackground } from "./components/HeartBackground";
import { FlipNumber } from "./components/FlipNumber";
import { Typewriter } from "./components/Typewriter";
import { Storyline } from "./components/Storyline";

const START_DATE = new Date("2026-04-08T20:37:00");

type Page = "home" | "storyline";

export default function App() {
  const [page, setPage] = useState<Page>("home");
  const [loveQuote, setLoveQuote] = useState("亲爱的芳芳，遇见你是我生命中最美丽的意外...");
  const [timeLeft, setTimeLeft] = useState({
    days: "0",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  // 获取情话
  useEffect(() => {
    fetch("https://api.suyanw.cn/api/love.php")
      .then((res) => res.text())
      .then((data) => {
        if (data) {
          setLoveQuote(data);
        }
      })
      .catch(() => {
        // 如果失败，使用默认情话
      });
  }, []);

  const calculateTime = useCallback(() => {
    const now = new Date();
    const diff = now.getTime() - START_DATE.getTime();

    if (diff <= 0) return;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    const pad = (n: number) => n.toString().padStart(2, "0");

    setTimeLeft({
      days: days.toString(),
      hours: pad(hours),
      minutes: pad(minutes),
      seconds: pad(seconds)
    });
  }, []);

  useEffect(() => {
    calculateTime();
    const timer = setInterval(calculateTime, 1000);
    return () => clearInterval(timer);
  }, [calculateTime]);

  const handleCelebrate = () => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#fb7185", "#f43f5e", "#e11d48", "#d4a574", "#fef2f4"],
    });
  };

  return (
    <AnimatePresence mode="wait">
      {page === "storyline" ? (
        <motion.div
          key="storyline"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Storyline onBack={() => setPage("home")} />
        </motion.div>
      ) : (
        <motion.div
          key="home"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="relative min-h-screen flex flex-col items-center background-romantic"
        >
          <HeartBackground />

          <main className="relative z-10 grid grid-cols-1 xl:grid-cols-[1fr_420px] gap-12 xl:gap-12 w-full max-w-[1200px] p-6 xl:p-16 py-12">
            {/* Left Column: Hero & Timer */}
            <div className="flex flex-col justify-between min-h-[500px] order-1 xl:order-1">
              <div>
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  {/* Decorative heart */}
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-rose text-3xl sm:text-4xl mb-3 sm:mb-4"
                  >
                    ❤
                  </motion.div>

                  <h1 className="font-display text-[40px] sm:text-[56px] md:text-[72px] lg:text-[100px] leading-[1.1] font-bold tracking-wide text-text-main romantic-glow">
                    爱
                    <span className="block text-rose">芳芳</span>
                  </h1>

                  {/* Decorative line */}
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className="h-[2px] w-24 sm:w-32 bg-gradient-to-r from-rose to-transparent mt-4 sm:mt-6"
                  />
                </motion.div>

                {/* Timer Section */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  className="mt-8 sm:mt-12 md:mt-16 flex flex-wrap gap-4 sm:gap-6"
                >
                  <FlipNumber number={timeLeft.days} label="天" />
                  <FlipNumber number={timeLeft.hours} label="时" />
                  <FlipNumber number={timeLeft.minutes} label="分" />
                  <FlipNumber number={timeLeft.seconds} label="秒" />
                </motion.div>

                {/* Storyline Button */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                  className="mt-6 sm:mt-8 md:mt-10"
                >
                  {/*<motion.button*/}
                  {/*  whileHover={{ scale: 1.03, boxShadow: "0 0 25px rgba(212, 165, 116, 0.3)" }}*/}
                  {/*  whileTap={{ scale: 0.97 }}*/}
                  {/*  onClick={() => setPage("storyline")}*/}
                  {/*  className="px-5 sm:px-8 py-2 sm:py-3 bg-transparent border border-gold/40 text-gold rounded-xl font-medium text-xs sm:text-sm tracking-widest hover:bg-gold/10 transition-all duration-300 flex items-center gap-2 sm:gap-3"*/}
                  {/*>*/}
                  {/*  <span>📖</span>*/}
                  {/*  <span>我们的故事</span>*/}
                  {/*</motion.button>*/}
                </motion.div>
              </div>

              {/* Footer Stamp */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="mt-6 sm:mt-8 lg:mt-auto text-right"
              >
                <div className="text-rose font-bold text-xs sm:text-sm tracking-[2px] sm:tracking-[3px] mb-1 sm:mb-2 golden-glow">

                </div>
                <div className="text-text-main font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-wider">
                  2026.04.08
                </div>
                <div className="text-gold/60 text-xs sm:text-sm mt-1 tracking-widest">
                  20:37
                </div>
              </motion.div>
            </div>

            {/* Right Column: Message Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="gradient-border card-glow rounded-2xl order-2 xl:order-2"
            >
              <div className="gradient-border-inner rounded-2xl p-5 sm:p-8 md:p-10 flex flex-col h-full">
                <div className="flex-grow">
                  <Typewriter
                    text={loveQuote}
                    delay={1500}
                    speed={80}
                  />
                </div>

                <div className="mt-6 sm:mt-8 md:mt-10">
                  <motion.button
                    whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(244, 63, 94, 0.4)" }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleCelebrate}
                    className="w-full py-3 sm:py-4 bg-gradient-to-r from-rose to-accent text-white rounded-xl font-bold text-xs sm:text-sm tracking-widest uppercase hover:from-accent hover:to-rose transition-all duration-500 shadow-lg shadow-rose/30 flex items-center justify-center gap-2 sm:gap-3"
                  >
                    <span>彩蛋</span>
                    <span className="text-base sm:text-lg">✨</span>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </main>

          {/* Accent Elements */}
          <motion.div
            animate={{ opacity: [0.2, 0.4, 0.2], x: [0, 8, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute bottom-4 sm:bottom-8 lg:bottom-20 left-4 sm:left-10 lg:left-20 w-16 sm:w-24 md:w-40 h-[2px] bg-gradient-to-r from-rose to-transparent"
          />

          <motion.div
            animate={{ opacity: [0.2, 0.4, 0.2], x: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, delay: 2 }}
            className="absolute top-14 sm:top-16 lg:top-28 right-4 sm:right-10 lg:right-20 w-12 sm:w-20 md:w-24 h-[2px] bg-gradient-to-l from-gold to-transparent"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}