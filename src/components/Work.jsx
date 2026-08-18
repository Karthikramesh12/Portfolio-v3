import { useRef } from "react";
import useReveal from "../lib/useReveal";

const FEATURED = [
  {
    index: "01",
    title: "Vega EduERP",
    sub: "Multi-Tenant School Management System",
    desc: "A production school ERP live at a real institution — 3,000+ students, 50+ staff, with three more schools onboarding. JWT auth and role-based access across six-plus roles, a Redis-backed worker queue with live WebSocket progress for bulk imports and ID-card batches, and a self-service trial-to-paid flow with signature-verified Razorpay webhooks.",
    points: [
      "Eliminated UI blocking on long-running tasks via PM2-managed background workers",
      "Self-serve trial → paid conversion with DB-configurable billing plans",
      "Signed-URL S3 & Cloudinary storage with per-tenant access control",
    ],
    tags: ["Node.js", "Express", "PostgreSQL", "Prisma", "Redis", "AWS S3"],
    visual: "erp",
  },
  {
    index: "02",
    title: "Real-Time Collaborative Editor",
    sub: "Server-Authoritative Distributed System",
    desc: "A server-authoritative real-time text editor supporting concurrent multi-user editing — operation-based syncing, versioned document state and deterministic convergence, built to survive the messy realities of distributed systems.",
    points: [
      "WebSocket-based collaboration with append-only operation logs",
      "Snapshot recovery for fast reconnect after disconnects",
      "Tested against out-of-order delivery and duplicate operations",
    ],
    tags: ["WebSockets", "Distributed Systems", "Node.js"],
    visual: "sync",
  },
];

const MORE = [
  {
    title: "Chess Engine",
    desc: "Node.js chess AI using alpha-beta pruning with scaling difficulty.",
    href: "https://github.com/Karthikramesh12/chess_game",
    icon: "♞",
  },
  {
    title: "Face Recognition",
    desc: "Two-stage ML pipeline for face detection and identity recognition.",
    href: "https://github.com/Karthikramesh12/face-recognition",
    icon: "◎",
  },
  {
    title: "Sign Language Translator",
    desc: "CV model predicting sign language letters from live user input.",
    href: "https://github.com/Karthikramesh12",
    icon: "✋",
  },
  {
    title: "Lip to Speech",
    desc: "ML pipeline translating lip movement in video to synthesized speech.",
    href: "https://github.com/Karthikramesh12",
    icon: "◔",
  },
];

function TiltCard({ children, className = "" }) {
  const ref = useRef(null);

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) scale(1.01)`;
  };
  const handleLeave = () => {
    if (ref.current) ref.current.style.transform = "perspective(900px) rotateY(0) rotateX(0) scale(1)";
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`transition-transform duration-300 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}

function ErpVisual() {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-8">
      <div className="grid grid-cols-2 gap-3 w-full max-w-xs">
        {[
          { icon: "👥", label: "3,000+ Students" },
          { icon: "⚡", label: "Real-time Jobs" },
          { icon: "🛡", label: "RBAC · 6 Roles" },
          { icon: "₹", label: "Razorpay Billing" },
        ].map((n, i) => (
          <div
            key={n.label}
            className="rounded-xl border border-line bg-ink/60 px-4 py-4 text-xs font-mono-tag text-muted flex flex-col gap-2 animate-float"
            style={{ animationDelay: `${i * 0.4}s` }}
          >
            <span className="text-xl">{n.icon}</span>
            {n.label}
          </div>
        ))}
      </div>
    </div>
  );
}

function SyncVisual() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <div className="relative w-52 h-52">
        <span className="absolute inset-0 rounded-full border border-line animate-spin-slow" />
        {["A", "B", "C"].map((n, i) => (
          <span
            key={n}
            className="absolute w-10 h-10 rounded-full bg-surface-2 border border-accent/40 flex items-center justify-center font-mono-tag text-xs text-accent"
            style={{
              top: `${50 + 42 * Math.sin((i * 2 * Math.PI) / 3)}%`,
              left: `${50 + 42 * Math.cos((i * 2 * Math.PI) / 3)}%`,
              transform: "translate(-50%,-50%)",
            }}
          >
            {n}
          </span>
        ))}
        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-accent text-ink flex items-center justify-center font-display font-semibold">
          ⚡
        </span>
      </div>
    </div>
  );
}

export default function Work() {
  const ref = useRef(null);
  useReveal(ref);

  return (
    <section id="work" ref={ref} className="relative py-28 md:py-36 px-6 md:px-10">
      <div className="max-w-6xl mx-auto">
        <div data-reveal className="flex items-center gap-3 mb-6">
          <span className="font-mono-tag text-xs text-accent">03</span>
          <span className="h-px w-10 bg-line" />
          <span className="font-mono-tag text-xs text-muted">Work</span>
        </div>
        <h2 data-reveal className="font-display text-[clamp(2rem,5vw,3.6rem)] font-semibold leading-[1.05] max-w-3xl mb-20">
          Selected projects, shipped and running.
        </h2>

        <div className="space-y-24 md:space-y-32">
          {FEATURED.map((p, i) => (
            <div
              key={p.title}
              data-reveal
              className={`grid md:grid-cols-2 gap-10 md:gap-16 items-center ${
                i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
              }`}
            >
              <TiltCard className="rounded-2xl border border-line bg-surface-2/85 aspect-[4/3] overflow-hidden">
                <div className="w-full h-full flex flex-col">
                  <div className="flex items-center gap-1.5 px-4 py-3 border-b border-line">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#ff5c5c]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd4a]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#3ddc84]" />
                  </div>
                  <div className="flex-1">
                    {p.visual === "erp" ? <ErpVisual /> : <SyncVisual />}
                  </div>
                </div>
              </TiltCard>

              <div>
                <span className="text-outline text-6xl font-display font-semibold block mb-4">{p.index}</span>
                <h3 className="font-display text-3xl md:text-4xl font-semibold mb-2">{p.title}</h3>
                <p className="text-accent font-mono-tag text-xs mb-5">{p.sub}</p>
                <p className="text-muted leading-relaxed mb-6">{p.desc}</p>
                <ul className="space-y-2.5 mb-6">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex gap-3 text-sm text-muted">
                      <span className="text-accent mt-1">—</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="text-xs px-3 py-1.5 rounded-full border border-line text-muted">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-28 md:mt-36">
          <h3 data-reveal className="font-display text-2xl font-semibold mb-10">
            Earlier builds
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {MORE.map((m) => (
              <a
                key={m.title}
                href={m.href}
                target="_blank"
                rel="noopener noreferrer"
                data-hover
                data-reveal
                className="group rounded-2xl border border-line bg-surface-2/85 p-6 hover:border-accent/50 hover:bg-surface-2 hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <span className="text-2xl mb-6">{m.icon}</span>
                <h4 className="font-display font-semibold mb-2">{m.title}</h4>
                <p className="text-sm text-muted leading-relaxed flex-1">{m.desc}</p>
                <span className="mt-5 text-xs font-mono-tag text-accent flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  View on GitHub ↗
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        .animate-float { animation: float 3.5s ease-in-out infinite; }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow { animation: spin-slow 14s linear infinite; }
      `}</style>
    </section>
  );
}
