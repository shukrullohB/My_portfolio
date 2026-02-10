"use client";

import { useEffect } from "react";

export function CursorGlow() {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      document.documentElement.style.setProperty("--mx", `${e.clientX}px`);
      document.documentElement.style.setProperty("--my", `${e.clientY}px`);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div
      className="pointer-events-none fixed left-0 top-0 z-[2] h-[40px] w-[40px] rounded-full blur-lg opacity-100"
      style={{
        transform:
          "translate3d(calc(var(--mx, 50vw) + 4px), calc(var(--my, 50vh) + 9px), 0) translate(-50%, -50%)",
        background:
          "radial-gradient(circle, rgba(45,212,191,1) 0%, rgba(56,189,248,0.85) 38%, transparent 80%)",
      }}
    />
  );
}
