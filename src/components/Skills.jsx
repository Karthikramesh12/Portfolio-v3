import { useRef } from "react";
import useReveal from "../lib/useReveal";

const GROUPS = [
  {
    title: "Languages",
    icon: "</>",
    items: ["JavaScript", "SQL", "Python", "C++", "C", "PHP", "HTML", "CSS"],
  },
  {
    title: "Frameworks & Libraries",
    icon: "⌘",
    items: ["React.js", "Node.js", "Express.js", "REST APIs", "PostgreSQL", "Prisma ORM", "Redis", "MongoDB", "Tailwind CSS"],
  },
  {
    title: "Cloud & Infrastructure",
    icon: "☁",
    items: ["AWS S3", "AWS SES", "Cloudinary", "Docker", "WebSockets", "PM2", "Cloudflare Zero Trust"],
  },
  {
    title: "Concepts",
    icon: "◈",
    items: ["Multi-Tenant Architecture", "RBAC", "JWT Auth", "Microservices", "Job Queues", "CI/CD", "Agile"],
  },
];

export default function Skills() {
  const ref = useRef(null);
  useReveal(ref);

  return (
    <section id="skills" ref={ref} className="relative py-28 md:py-36 px-6 md:px-10 bg-surface">
      <div className="max-w-6xl mx-auto">
        <div data-reveal className="flex items-center gap-3 mb-6">
          <span className="font-mono-tag text-xs text-accent">02</span>
          <span className="h-px w-10 bg-line" />
          <span className="font-mono-tag text-xs text-muted">Skills</span>
        </div>
        <h2 data-reveal className="font-display text-[clamp(2rem,5vw,3.6rem)] font-semibold leading-[1.05] max-w-3xl mb-16">
          A toolbox built from shipped software.
        </h2>

        <div className="grid sm:grid-cols-2 gap-6">
          {GROUPS.map((g) => (
            <div
              key={g.title}
              data-reveal
              className="group rounded-2xl border border-line bg-surface-2/40 p-8 hover:border-accent/50 hover:bg-surface-2 transition-colors duration-300"
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="w-10 h-10 rounded-full border border-line flex items-center justify-center text-accent font-display group-hover:border-accent transition-colors">
                  {g.icon}
                </span>
                <h3 className="font-display text-lg font-semibold">{g.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <span
                    key={item}
                    className="text-sm px-3.5 py-1.5 rounded-full border border-line text-muted group-hover:text-paper transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
