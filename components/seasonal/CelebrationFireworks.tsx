// components/seasonal/CelebrationFireworks.tsx
"use client";

import { useMemo } from "react";

interface CelebrationFireworksProps {
  palette?: string[];
}

export function CelebrationFireworks({
  palette = ["#fbbf24", "#f87171", "#60a5fa", "#34d399", "#a78bfa", "#ec4899"],
}: CelebrationFireworksProps) {
  const rockets = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => ({
        id: i,
        left: 5 + i * 10,
        delay: i * 0.25,
        color: palette[i % palette.length],
      })),
    [palette]
  );

  const stars = useMemo(
    () =>
      Array.from({ length: 40 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 65,
        delay: Math.random() * 2,
        duration: 1.2 + Math.random() * 1.2,
        color: palette[i % palette.length],
      })),
    [palette]
  );

  const confetti = useMemo(
    () =>
      Array.from({ length: 60 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 3,
        duration: 3 + Math.random() * 3,
        rotate: Math.random() * 360,
        color: palette[i % palette.length],
      })),
    [palette]
  );

  return (
    <>
      <style jsx global>{`
        @keyframes cfLaunch {
          0% {
            transform: translateY(100vh) scale(0.3);
            opacity: 1;
          }
          70% {
            opacity: 1;
          }
          100% {
            transform: translateY(-15vh) scale(1);
            opacity: 0;
          }
        }
        @keyframes cfSparkle {
          0%,
          100% {
            opacity: 0;
            transform: scale(0);
          }
          50% {
            opacity: 1;
            transform: scale(1);
          }
        }
        @keyframes cfConfetti {
          0% {
            transform: translateY(-10vh) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(110vh) rotate(720deg);
            opacity: 0;
          }
        }
      `}</style>

      <div className="fixed inset-0 pointer-events-none z-[100] overflow-hidden">
        {rockets.map((r) => (
          <div
            key={`rocket-${r.id}`}
            className="absolute bottom-0 w-3 h-3 rounded-full"
            style={{
              left: `${r.left}%`,
              background: r.color,
              boxShadow: `0 0 20px ${r.color}, 0 0 40px ${r.color}`,
              animation: `cfLaunch 2.2s ease-out ${r.delay}s infinite`,
            }}
          />
        ))}

        {stars.map((s) => (
          <div
            key={`star-${s.id}`}
            className="absolute w-2 h-2 rounded-full"
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
              background: s.color,
              boxShadow: `0 0 10px ${s.color}`,
              animation: `cfSparkle ${s.duration}s ease-in-out ${s.delay}s infinite`,
            }}
          />
        ))}

        {confetti.map((c) => (
          <div
            key={`conf-${c.id}`}
            className="absolute w-2 h-3"
            style={{
              left: `${c.left}%`,
              top: 0,
              background: c.color,
              transform: `rotate(${c.rotate}deg)`,
              animation: `cfConfetti ${c.duration}s linear ${c.delay}s infinite`,
            }}
          />
        ))}
      </div>
    </>
  );
}