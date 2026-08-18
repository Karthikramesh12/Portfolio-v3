import { motion } from "framer-motion";
import HeroScene from "./HeroScene";

const TICKER = ["Node.js", "React", "PostgreSQL", "Prisma", "Redis", "AWS", "WebSockets", "Express"];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.15 },
  },
};

const lineUp = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } },
};

const fadeUp = {
  hidden: { y: 24, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.8, ease: "easeOut" } },
};

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center overflow-hidden px-6 md:px-10 pt-28 pb-16">
      <div className="absolute inset-0 -z-0 opacity-90">
        <HeroScene />
      </div>
      <div className="absolute inset-0 -z-0 bg-gradient-to-b from-ink/10 via-ink/40 to-ink pointer-events-none" />

      <motion.div
        className="relative z-10 max-w-5xl"
        initial="hidden"
        animate="show"
        variants={container}
      >
        <motion.p
          variants={fadeUp}
          className="font-mono-tag text-xs md:text-sm text-accent mb-6 flex items-center gap-2"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
          </span>
          Available for new opportunities
        </motion.p>

        <h1 className="font-display font-semibold text-[clamp(2.6rem,8vw,6.2rem)] leading-[0.95] tracking-tight">
          <span className="block overflow-hidden">
            <motion.span variants={lineUp} className="block">
              Full Stack
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span variants={lineUp} className="block italic text-accent">
              Web Developer
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span variants={lineUp} className="block text-outline">
              from Bengaluru
            </motion.span>
          </span>
        </h1>

        <motion.p variants={fadeUp} className="mt-8 max-w-xl text-base md:text-lg text-muted leading-relaxed">
          I'm <strong className="text-paper font-medium">Karthik Ramesh</strong> — I design and ship
          production backend systems and full-stack platforms. Currently building a multi-tenant
          School ERP serving thousands of real students, with real-time jobs, payments and RBAC
          baked in.
        </motion.p>

        <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#work"
            data-hover
            className="group inline-flex items-center gap-3 rounded-full bg-accent text-ink px-7 py-3.5 font-medium hover:gap-4 transition-all"
          >
            View My Work
            <span aria-hidden>→</span>
          </a>
          <a
            href="#contact"
            data-hover
            className="inline-flex items-center gap-3 rounded-full border border-line px-7 py-3.5 font-medium hover:border-accent hover:text-accent transition-colors"
          >
            Get In Touch
          </a>
        </motion.div>

        <motion.div variants={fadeUp} className="mt-10 flex items-center gap-5 text-lg">
          {[
            { href: "https://github.com/Karthikramesh12", label: "GitHub", icon: "gh" },
            { href: "https://www.linkedin.com/in/karthik-ramesh-1b50a62ba/", label: "LinkedIn", icon: "li" },
            { href: "mailto:karthiknee12@gmail.com", label: "Email", icon: "em" },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              data-hover
              aria-label={s.label}
              className="w-10 h-10 rounded-full border border-line flex items-center justify-center text-muted hover:text-accent hover:border-accent transition-colors"
            >
              <SocialIcon type={s.icon} />
            </a>
          ))}
        </motion.div>
      </motion.div>

      <div className="relative z-10 mt-16 overflow-hidden border-t border-line pt-6">
        <div className="marquee flex gap-10 whitespace-nowrap font-mono-tag text-sm text-muted/70">
          {[...TICKER, ...TICKER, ...TICKER].map((t, i) => (
            <span key={i} className="flex items-center gap-10">
              {t} <span className="text-accent">✦</span>
            </span>
          ))}
        </div>
      </div>

      <style>{`
        .marquee {
          animation: marquee 26s linear infinite;
          width: max-content;
        }
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-33.333%); }
        }
      `}</style>
    </section>
  );
}

function SocialIcon({ type }) {
  if (type === "gh")
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.93.57.1.79-.25.79-.55v-2.15c-3.2.7-3.87-1.35-3.87-1.35-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.17.08 1.78 1.2 1.78 1.2 1.04 1.77 2.72 1.26 3.38.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.64 1.58.24 2.75.12 3.04.74.8 1.18 1.82 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.05.78 2.12v3.14c0 .3.21.66.8.55A10.52 10.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
      </svg>
    );
  if (type === "li")
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.03-1.85-3.03-1.85 0-2.14 1.45-2.14 2.94v5.66H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
      </svg>
    );
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M1.5 4.5h21a1.5 1.5 0 0 1 1.5 1.5v12a1.5 1.5 0 0 1-1.5 1.5h-21A1.5 1.5 0 0 1 0 18V6a1.5 1.5 0 0 1 1.5-1.5Zm10.5 8L2.4 6h19.2L12 12.5Z" />
    </svg>
  );
}
