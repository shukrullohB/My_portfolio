"use client";

import { useEffect, useState } from "react";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={[
        "fixed top-0 left-0 right-0 z-50 transition",
        scrolled ? "bg-[#0B1220]/80 backdrop-blur border-b border-white/10" : "",
      ].join(" ")}
    >
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
            <img
            src="/avatar.jpg"
            alt="Shukrullo Baxtiyorov"
            className="w-9 h-9 rounded-full object-cover border border-white/10"
            />
          <span className="font-semibold">BSh</span>
          <span className="w-2 h-2 rounded-full bg-teal-400 inline-block" />
        </div>

        <nav className="hidden md:flex items-center gap-6 text-sm text-white/80">
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} className="hover:text-white">
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="text-sm border border-white/15 px-4 py-2 rounded-xl hover:border-white/30 transition"
        >
          Contact
        </a>
      </div>
    </header>
  );
}
