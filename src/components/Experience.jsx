import { useRef } from "react";
import useReveal from "../lib/useReveal";

const ITEMS = [
  {
    role: "Full Stack Web Developer",
    org: "Ryo Forge",
    place: "Remote",
    date: "Mar 2026 — Present",
    desc: "Building backend services for Vega EduERP, a multi-tenant school management SaaS platform — database design, API logic and cross-functional work with the frontend.",
  },
  {
    role: "Full Stack Web Developer",
    org: "Deepcept AI",
    place: "Bengaluru, Karnataka",
    date: "Jan 2025 — Feb 2026",
    desc: "Developed and maintained a full-stack exam portal with JWT auth and RBAC. Engineered Deepcept AI's official websites in React and Bootstrap, driving a 70% increase in visitor engagement. Built a MERN-based AI virtual try-on platform with ML-powered image preprocessing, deployed securely via Cloudflare Zero Trust.",
  },
  {
    role: "Bachelor of Engineering — E&TC",
    org: "Sir M Visvesvaraya Institute of Technology",
    place: "Bengaluru",
    date: "Dec 2021 — May 2025",
    desc: "Electronics and Telecommunication Engineering. CGPA: 8.05. Certified in Web Development (Gao Tek) and completed an On-the-Job Training Program at Deepcept AI.",
  },
];

export default function Experience() {
  const ref = useRef(null);
  useReveal(ref);

  return (
    <section id="experience" ref={ref} className="relative py-28 md:py-36 px-6 md:px-10 bg-surface">
      <div className="max-w-4xl mx-auto">
        <div data-reveal className="flex items-center gap-3 mb-6">
          <span className="font-mono-tag text-xs text-accent">04</span>
          <span className="h-px w-10 bg-line" />
          <span className="font-mono-tag text-xs text-muted">Experience</span>
        </div>
        <h2 data-reveal className="font-display text-[clamp(2rem,5vw,3.6rem)] font-semibold leading-[1.05] mb-20">
          Where I've been putting in the work.
        </h2>

        <div className="relative pl-8 md:pl-12 border-l border-line">
          {ITEMS.map((item) => (
            <div key={item.role + item.date} data-reveal className="relative pb-16 last:pb-0">
              <span className="absolute -left-[calc(2rem+5px)] md:-left-[calc(3rem+5px)] top-1.5 w-2.5 h-2.5 rounded-full bg-accent ring-4 ring-ink" />
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-2">
                <h3 className="font-display text-xl md:text-2xl font-semibold">{item.role}</h3>
                <span className="font-mono-tag text-xs text-accent whitespace-nowrap">{item.date}</span>
              </div>
              <p className="text-sm text-muted mb-3">
                {item.org} <span className="opacity-60">· {item.place}</span>
              </p>
              <p className="text-muted leading-relaxed max-w-2xl">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
