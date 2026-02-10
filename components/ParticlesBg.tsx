"use client";

import { useCallback } from "react";
import Particles from "react-tsparticles";
import type { Engine } from "tsparticles-engine";
import { loadSlim } from "tsparticles-slim";

export function ParticlesBg() {
  const particlesInit = useCallback(async (engine: Engine) => {
    await loadSlim(engine);
  }, []);

  return (
    <div className="absolute inset-0 -z-10">
      <Particles
        init={particlesInit}
        options={{
          fullScreen: { enable: false },
          background: { color: { value: "transparent" } },
          fpsLimit: 60,
          detectRetina: true,

          particles: {
            number: { value: 55, density: { enable: true, area: 900 } },
            color: { value: ["#2dd4bf", "#38bdf8", "#ffffff"] },

            links: {
              enable: true,
              distance: 150,
              color: "#9ca3af",
              opacity: 0.12,
              width: 1,
            },

            move: {
              enable: true,
              speed: 0.7,
              direction: "none",
              outModes: { default: "out" },
            },

            opacity: { value: 0.25 },
            size: { value: { min: 1, max: 2 } },
          },

          interactivity: {
            events: {
              onHover: { enable: true, mode: "grab" },
              resize: true,
            },
            modes: {
              grab: { distance: 180, links: { opacity: 0.22 } },
            },
          },
        }}
      />
    </div>
  );
}
