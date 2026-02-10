"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/Section";

const facts = [
  { label: "Location", value: "Tashkent, Uzbekistan" },
  { label: "Role", value: "Junior Developer / CS Student" },
  { label: "Focus", value: "Flutter, Python, Clean UI" },
  { label: "Languages", value: "Uzbek (Native), Russian (C1), English (B1)" },
];

const highlights = [
  "Built Flutter apps with modern UI and reusable widgets",
  "Created small automation projects and Telegram bots",
  "Interested in improving UX and writing clean, maintainable code",
];

export function About() {
  return (
    <Section id="about" title="About">
      <div className="grid lg:grid-cols-2 gap-8 items-start">
        {/* Left card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="rounded-3xl bg-white/5 border border-white/10 p-6"
        >
          <p className="text-white/70 leading-relaxed">
            I’m <span className="text-white">Shukrullo</span>, a Computer Science
            student with hands-on experience in <span className="text-teal-300">Flutter</span>{" "}
            and <span className="text-teal-300">Python</span>. I build simple, useful
            applications with a clean UI and clear structure. I also worked on small
            automation projects, including Telegram bots.
          </p>

          <div className="mt-5">
            <p className="text-white/60 mb-3">Quick highlights</p>
            <ul className="space-y-2">
              {highlights.map((h) => (
                <li key={h} className="flex gap-3 text-white/75">
                  <span className="mt-2 w-2 h-2 rounded-full bg-teal-400 shrink-0" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Right: facts grid */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.05 }}
          className="grid sm:grid-cols-2 gap-4"
        >
          {facts.map((f) => (
            <div
              key={f.label}
              className="rounded-3xl bg-white/5 border border-white/10 p-5 hover:border-white/25 transition"
            >
              <p className="text-white/50 text-sm">{f.label}</p>
              <p className="text-white/85 mt-2">{f.value}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}
