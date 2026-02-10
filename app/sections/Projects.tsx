"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/Section";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

type Project = {
  title: string;
  desc: string;
  stack: string[];
  image?: string;
  github?: string;
  live?: string;
};

const projects: Project[] = [
  {
    title: "World Explorer",
    desc: "Level-based country guessing quiz with visual clues and modern dark UI.",
    stack: ["Flutter", "Dart"],
    image: "/projects/world-explorer.png",
    github: "https://github.com/shukrullohB/Quiz_Guess_Country",
  },
  {
    title: "Food Delivery App",
    desc: "Clean UI, reusable widgets, restaurant overview, details screen, dynamic pricing.",
    stack: ["Flutter", "Dart"],
    image: "/projects/food-delivery.png",
    github: "https://github.com/shukrullohB/FooDelivery_app",
  },
  {
    title: "Knowledge Quiz App",
    desc: "Categories, progress, instant feedback, and results screen.",
    stack: ["Flutter", "Dart"],
    image: "/projects/knowledge-quiz.png",
    github: "https://github.com/shukrullohB/Quiz_Mobile_app",
  },
  {
    title: "VirtualFit",
    desc: "Pose detection and movement tracking for AI-assisted fitness monitoring.",
    stack: ["Python", "OpenCV"],
    image: "/projects/virtualfit.png",
    github: "https://github.com/shukrullohB/VirtualTry-On",
  },
];

function Chip({ text }: { text: string }) {
  return (
    <span className="text-xs px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/75">
      {text}
    </span>
  );
}

export function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: i * 0.05 }}
            whileHover={{ y: -8 }}
            className="group relative rounded-3xl bg-white/5 border border-white/10 overflow-hidden hover:border-white/25 transition"
          >
            {/* Strong glow */}
            <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition">
              <div className="absolute -inset-16 bg-teal-400/15 blur-3xl" />
            </div>

            {/* Image */}
            <div className="relative h-60 bg-black/30 overflow-hidden">
              {p.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-contain bg-black/30 p-2 opacity-95 group-hover:opacity-100 transition duration-300 scale-[1.18]"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-white/40">
                  Add screenshot
                </div>
              )}

              {/* Dark gradient for readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

              {/* Big GitHub button */}
              {p.github && (
                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  className="absolute top-4 right-4 flex items-center gap-2 px-4 py-2 rounded-2xl bg-black/55 border border-white/15 text-white/90 hover:border-white/35 hover:bg-black/70 transition backdrop-blur"
                >
                  <FaGithub className="text-lg" />
                  <span className="text-sm font-semibold">GitHub</span>
                </a>
              )}
            </div>

            {/* Content */}
            <div className="relative p-6">
              <h3 className="text-xl font-semibold">{p.title}</h3>

              <p className="text-white/70 mt-3 leading-relaxed">{p.desc}</p>

              <div className="flex flex-wrap gap-2 mt-4">
                {p.stack.map((s) => (
                  <Chip key={s} text={s} />
                ))}
              </div>

              {/* Buttons */}
              <div className="flex flex-wrap gap-3 mt-6">
                {p.github && (
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-teal-400 text-black font-semibold hover:opacity-90 transition"
                  >
                    <FaGithub />
                    GitHub Repo
                  </a>
                )}

                {p.live ? (
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl border border-white/15 bg-white/5 hover:border-white/30 transition"
                  >
                    <FaExternalLinkAlt className="text-sm" />
                    Live Demo
                  </a>
                ) : (
                  <button
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl border border-white/10 bg-white/5 text-white/50 cursor-not-allowed"
                    title="Live demo is not available yet"
                    disabled
                  >
                    <FaExternalLinkAlt className="text-sm" />
                    Live Demo
                  </button>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
