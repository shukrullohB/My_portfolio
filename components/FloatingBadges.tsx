"use client";

import { motion } from "framer-motion";

const badges = [
  { label: "Flutter", x: 60, y: 30 },
  { label: "Dart", x: 140, y: 190 },
  { label: "Python", x: 260, y: 110 },
  { label: "Git", x: 330, y: 35 },
];

export function FloatingBadges() {
  return (
    <div className="relative w-[420px] h-[260px] hidden lg:block">
      {badges.map((b, i) => (
        <motion.div
          key={b.label}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: [0, -8, 0],
          }}
          transition={{
            duration: 3.2,
            repeat: Infinity,
            delay: i * 0.2,
            ease: "easeInOut",
          }}
          className="absolute"
          style={{ left: b.x, top: b.y }}
        >
          <div className="px-4 py-2 rounded-2xl bg-white/5 border border-white/10 backdrop-blur text-white/85 hover:border-white/25 transition cursor-default">
            {b.label}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
