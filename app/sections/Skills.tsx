import { Section } from "@/components/Section";

const skills = [
  "Flutter",
  "Dart",
  "Python (basic-intermediate)",
  "SQL (basic)",
  "Git / GitHub",
  "Telegram Bot Development",
  "Computer Networking",
  "C++ (basic)",
  "Java (basic)",
];

export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="flex flex-wrap gap-3">
        {skills.map((s) => (
          <span
            key={s}
            className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white/80"
          >
            {s}
          </span>
        ))}
      </div>
    </Section>
  );
}
