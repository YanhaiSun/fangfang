import React, { useMemo } from "react";

interface Heart {
  id: number;
  x: number;
  size: number;
  color: string;
  duration: number;
  delay: number;
  drift: number;
}

interface Sparkle {
  id: number;
  x: number;
  y: number;
  duration: number;
  delay: number;
}

interface LargeHeart {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
}

export const HeartBackground: React.FC = () => {
  // Pre-calculate all values with useMemo to prevent re-renders
  const hearts = useMemo<Heart[]>(() => {
    return Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: 18 + Math.random() * 20,
      color: ["#f43f5e", "#fb7185", "#e11d48", "#fda4af"][Math.floor(Math.random() * 4)],
      duration: 14 + Math.random() * 10,
      delay: Math.random() * 15,
      drift: (Math.random() - 0.5) * 20,
    }));
  }, []);

  const sparkles = useMemo<Sparkle[]>(() => {
    return Array.from({ length: 12 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      duration: 2.5 + Math.random() * 2,
      delay: Math.random() * 4,
    }));
  }, []);

  const largeHearts = useMemo<LargeHeart[]>(() => {
    return Array.from({ length: 4 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 50 + Math.random() * 40,
      duration: 25 + Math.random() * 10,
      delay: Math.random() * 20,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <div className="absolute inset-0 background-grid opacity-20" />

      {/* Large decorative hearts - slow floating */}
      {largeHearts.map((heart) => (
        <div
          key={`large-${heart.id}`}
          className="absolute text-rose pointer-events-none"
          style={{
            left: `${heart.x}%`,
            top: `${heart.y}%`,
            fontSize: `${heart.size}px`,
            opacity: 0.06,
            animation: `largeFloat ${heart.duration}s ease-in-out infinite`,
            animationDelay: `${heart.delay}s`,
            willChange: "transform",
          }}
        >
          ❤
        </div>
      ))}

      {/* Floating hearts - rising animation */}
      {hearts.map((heart) => (
        <div
          key={`heart-${heart.id}`}
          className="absolute pointer-events-none"
          style={{
            left: `${heart.x}%`,
            bottom: "-50px",
            color: heart.color,
            animation: `floatUp ${heart.duration}s linear infinite`,
            animationDelay: `${heart.delay}s`,
            willChange: "transform, opacity",
          }}
        >
          <svg
            width={heart.size}
            height={heart.size}
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>
      ))}

      {/* Sparkles */}
      {sparkles.map((sparkle) => (
        <div
          key={`sparkle-${sparkle.id}`}
          className="absolute rounded-full bg-gold pointer-events-none"
          style={{
            left: `${sparkle.x}%`,
            top: `${sparkle.y}%`,
            width: "3px",
            height: "3px",
            boxShadow: "0 0 8px 3px rgba(212, 165, 116, 0.5)",
            animation: `sparkle ${sparkle.duration}s ease-in-out infinite`,
            animationDelay: `${sparkle.delay}s`,
            willChange: "opacity",
          }}
        />
      ))}

      {/* CSS Keyframes */}
      <style>{`
        @keyframes floatUp {
          0% {
            transform: translateY(0) translateX(0) rotate(0deg);
            opacity: 0;
          }
          5% {
            opacity: 0.25;
          }
          95% {
            opacity: 0.25;
          }
          100% {
            transform: translateY(-110vh) translateX(var(--drift, 10px)) rotate(15deg);
            opacity: 0;
          }
        }

        @keyframes largeFloat {
          0%, 100% {
            transform: translate(0, 0) rotate(0deg) scale(1);
          }
          25% {
            transform: translate(10px, -15px) rotate(5deg) scale(1.05);
          }
          50% {
            transform: translate(-5px, -25px) rotate(-3deg) scale(0.95);
          }
          75% {
            transform: translate(-15px, -10px) rotate(-5deg) scale(1.02);
          }
        }

        @keyframes sparkle {
          0%, 100% {
            opacity: 0;
            transform: scale(0);
          }
          50% {
            opacity: 0.9;
            transform: scale(1.2);
          }
        }
      `}</style>
    </div>
  );
};