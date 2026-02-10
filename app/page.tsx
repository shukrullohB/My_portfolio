// app/page.tsx
"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { SocialIcons } from "@/components/SocialIcons";
import { FloatingBadges } from "@/components/FloatingBadges";
import { ParticlesBg } from "@/components/ParticlesBg";

import { CursorGlow } from "@/components/CursorGlow";
import { About } from "./sections/About";
import { Skills } from "./sections/Skills";
import { Projects } from "./sections/Projects";
import { Contact } from "./sections/Contact";

export default function Home() {
  return (
  <main className="min-h-screen text-white relative overflow-hidden site-bg bg-[#0B1220]">
      <Navbar />
      {/* ONE background for the whole website */}
      <ParticlesBg />
      <CursorGlow />

      {/* HERO */}
      <section id="home" className="min-h-screen flex items-center pt-16 relative">
        <div className="max-w-5xl mx-auto px-6 py-16 w-full">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            {/* Left */}
            <div>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-teal-400 tracking-widest mb-4"
              >
                DEVELOPER PORTFOLIO
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.05 }}
                className="text-5xl md:text-7xl font-bold mb-6"
              >
                Hi, I’m <span className="text-teal-400">Shukrullo</span>.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.12 }}
                className="text-white/70 max-w-xl mb-8"
              >
                I build modern applications using Flutter, Python and web
                technologies.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="flex flex-wrap gap-4 mb-6"
              >
                <a
                  href="/resume/resume.pdf"
                  download
                  className="bg-teal-400 text-black px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition"
                >
                  Download Resume
                </a>

                <a
                  href="#contact"
                  className="border border-white/15 px-6 py-3 rounded-xl hover:border-white/30 transition"
                >
                  Connect with me →
                </a>
              </motion.div>

              {/* Social icons */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.28 }}
              >
                <SocialIcons />
              </motion.div>
            </div>

            {/* Right: floating widgets */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.12 }}
              className="flex justify-center lg:justify-end"
            >
              <div className="relative">
                <div className="absolute -inset-6 rounded-[32px] bg-teal-400/10 blur-2xl" />
                <div className="relative rounded-[32px] border border-white/10 bg-white/5 backdrop-blur p-6">
                  <p className="text-white/70 mb-4">Tech stack</p>

                  <FloatingBadges />

                  {/* Mobile fallback */}
                  <div className="lg:hidden flex flex-wrap gap-3">
                    {[
                      "Flutter",
                      "Dart",
                      "Python",
                      "Git",
                      "SQL",
                      "Telegram Bots",
                    ].map((t) => (
                      <span
                        key={t}
                        className="px-4 py-2 rounded-2xl bg-white/5 border border-white/10 text-white/85"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTIONS */}
      <About />
      <Skills />
      <Projects />
      <Contact />

      <footer className="py-10 text-center text-white/40">
        © {new Date().getFullYear()} Shukrullo Baxtiyorov
      </footer>
    </main>
  );
}
