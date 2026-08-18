import { useRef, useEffect, useState } from "react";
import useReveal from "../lib/useReveal";
import profile from "../assets/profile.jpg";

const STATS = [
  { value: 3000, suffix: "+", label: "students on a live multi-tenant ERP" },
  { value: 6, suffix: "+", label: "roles across a full RBAC system" },
  { value: 8, suffix: "", label: "background cron jobs running in production" },
  { value: 2, suffix: "+", label: "years shipping full-stack products" },
];

function Counter({ value, suffix }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    const el = ref.current;
    let started = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          started = true;
          const duration = 1400;
          const start = performance.now();
          const tick = (now) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            setN(Math.floor(eased * value));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.4 }
    );
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref} className="font-display text-5xl md:text-6xl font-semibold text-paper">
      {n}
      <span className="text-accent">{suffix}</span>
    </span>
  );
}

export default function About() {
  const ref = useRef(null);
  useReveal(ref);

  return (
    <section id="about" ref={ref} className="relative py-28 md:py-36 px-6 md:px-10">
      <div className="max-w-6xl mx-auto">
        <div data-reveal className="flex items-center gap-3 mb-6">
          <span className="font-mono-tag text-xs text-accent">01</span>
          <span className="h-px w-10 bg-line" />
          <span className="font-mono-tag text-xs text-muted">About</span>
        </div>

        <h2 data-reveal className="font-display text-[clamp(2rem,5vw,3.6rem)] font-semibold leading-[1.05] max-w-3xl">
          Building things that survive contact with real users.
        </h2>

        <div className="mt-16 grid md:grid-cols-[1fr_1.1fr] gap-14 items-start">
          <div data-reveal className="relative">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-line">
              <img
                src={profile}
                alt="Karthik Ramesh"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-5 -right-5 bg-surface-2 border border-line rounded-xl px-5 py-4 hidden sm:block">
              <p className="font-mono-tag text-[10px] text-muted">Based in</p>
              <p className="font-display text-sm font-medium">Bengaluru, India</p>
            </div>
          </div>

          <div>
            <div data-reveal className="space-y-5 text-muted leading-relaxed text-base md:text-lg">
              <p>
                I'm a full-stack developer who cares most about the unglamorous parts — schema
                design, job queues, permission boundaries — the stuff that decides whether a
                system survives production. I architected and shipped a multi-tenant School ERP
                now running for a real institution with <span className="text-paper font-medium">3,000+ students</span>,
                and I've built AI-driven tools, exam portals and real-time collaborative systems
                along the way.
              </p>
              <p>
                Electronics &amp; Telecommunication by degree, backend engineer by trade. I like
                systems that are boring in the right places and interesting in the right places.
              </p>
            </div>

            <a
              href="#contact"
              data-hover
              data-reveal
              className="mt-8 inline-flex items-center gap-2 font-display text-lg font-medium text-paper border-b border-accent pb-1 hover:gap-3 transition-all"
            >
              Let's build something <span aria-hidden>↗</span>
            </a>

            <div className="mt-14 grid grid-cols-2 gap-x-8 gap-y-10">
              {STATS.map((s) => (
                <div key={s.label} data-reveal>
                  <Counter value={s.value} suffix={s.suffix} />
                  <p className="mt-2 text-sm text-muted leading-snug">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
