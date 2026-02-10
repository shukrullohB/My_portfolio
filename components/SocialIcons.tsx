"use client";

import { motion } from "framer-motion";
import { FaGithub, FaTelegramPlane, FaLinkedinIn } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

const socials = [
  {
    name: "GitHub",
    href: "https://github.com/shukrullohB", // TODO: вставь свою ссылку
    icon: FaGithub,
  },
  {
    name: "Telegram",
    href: "https://t.me/a_witcher", // TODO
    icon: FaTelegramPlane,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/shukrullo-bakhtiyorov-60911a221/", // TODO
    icon: FaLinkedinIn,
  },
  {
    name: "Email",
    href: "mailto:bshukrulloh05@gmail.com",
    icon: MdEmail,
  },
];

export function SocialIcons() {
  return (
    <div className="flex items-center gap-3">
      {socials.map((s) => {
        const Icon = s.icon;
        return (
          <motion.a
            key={s.name}
            href={s.href}
            target={s.href.startsWith("http") ? "_blank" : undefined}
            rel={s.href.startsWith("http") ? "noreferrer" : undefined}
            whileHover={{ y: -3 }}
            className="group relative w-11 h-11 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:border-white/25 transition"
            aria-label={s.name}
          >
            <Icon className="text-white/80 text-xl group-hover:text-white transition" />

            {/* tooltip */}
            <span className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs px-3 py-1 rounded-lg bg-black/70 border border-white/10 text-white/90 opacity-0 group-hover:opacity-100 transition">
              {s.name}
            </span>
          </motion.a>
        );
      })}
    </div>
  );
}
