import { useCallback, useEffect, useRef, useState } from "react";
import { PROFILE, PROOF, SERVICES, HOW_I_WORK, PROJECTS, EARLIER } from "./content";
import { useLocalTime, useHashProject, useReveal, useSmoothScroll } from "./hooks";
import CaseStudyPanel from "./components/CaseStudyPanel";
import PaintCursor from "./components/PaintCursor";

// Karthik Ramesh's portfolio. Warm pastel sections that change colour as you scroll, question-led
// copy, outlined display type that fills, a paint-brush cursor and a side section menu; a top nav
// with mono labels and local time; and full-screen case-study panels for each project.

const SECTIONS = [
  { id: "hello", label: "Home", bg: "#f1e3db" },
  { id: "now", label: "Right now", bg: "#f1e3db" },
  { id: "background", label: "Background", bg: "#c9d3cf" },
  { id: "work", label: "Projects", bg: "#d5e5d1" },
  { id: "frontend", label: "Frontend", bg: "#dcd6ea" },
  { id: "services", label: "Services", bg: "#ecb4a4" },
  { id: "where", label: "Where", bg: "#e6d3cc" },
  { id: "contact", label: "Contact", bg: "#f1b98c" },
];

// Frontend work: sites built in React to a given design. Screenshots in public/work/.
const FRONTEND = [
  {
    title: "Deepcept AI",
    line: "The company's website, reworked in React and Bootstrap to the design: video hero, partner and solution carousels. Visitor engagement rose 70% after launch.",
    stack: "React · Bootstrap · Responsive",
    credit: "Solo · Deepcept AI",
    href: "https://deepcept.ai/",
    shot: "/work/deepcept.webp",
  },
  {
    title: "Electrax",
    line: "An aviation brand site rebuilt in React to the design, with a loading intro and scroll-triggered fade-ups.",
    stack: "React · Framer Motion · Vite",
    credit: "Co-built · Deepcept AI",
    href: "https://electrax-avaition.netlify.app/",
    shot: "/work/electrax.webp",
  },
  {
    title: "VistaHaven",
    line: "A real-estate site with a cut-corner hero, live stats and property carousels, matched to the design.",
    stack: "React · Vite · Responsive",
    credit: "Co-built",
    href: "https://vistahaven.netlify.app/",
    shot: "/work/vistahaven.webp",
  },
  {
    title: "Realtyr",
    line: "A property-listing site with featured listings, category browsing and testimonials, matched to the design.",
    stack: "React · Vite · Responsive",
    credit: "Co-built",
    href: "https://realtry.netlify.app/",
    shot: "/work/realtyr.webp",
  },
];

const ERAS = [
  {
    from: "2026",
    to: "Now",
    title: "Ryo Forge, remote",
    body: [
      "Backend developer on **Vega EduERP**, a multi-tenant school management SaaS now live for **3,000+ students** and 50+ staff, with 3 more schools onboarding.",
      "Database design, API logic, BullMQ job queues on Redis for heavy work, Razorpay billing and AWS infrastructure provisioned with Terraform.",
    ],
  },
  {
    from: "2025",
    to: "2026",
    title: "Deepcept AI, Bengaluru",
    body: [
      "Full-stack developer. Built an exam portal with JWT auth and role-based access, and the company websites in React, which lifted visitor engagement by **70%**.",
      "Built a MERN virtual try-on platform with ML preprocessing and inference, with the model hosted on the company's private server and exposed through a Cloudflare Tunnel.",
    ],
  },
  {
    from: "2021",
    to: "2025",
    title: "Sir MVIT, Bengaluru",
    body: ["Bachelor of Engineering in Electronics & Telecommunication, CGPA 8.05. Electronics by degree, backend engineering by trade."],
  },
];

const MARQUEE = "Node.js. PostgreSQL. Redis. BullMQ. Razorpay. Terraform. AWS. Multi-tenant SaaS. Job queues. WebSockets. ";

function rich(text) {
  return text.split(/(\*\*[^*]+\*\*)/).map((part, i) =>
    part.startsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong> : part
  );
}

function useActiveSection() {
  const [active, setActive] = useState(SECTIONS[0].id);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-50% 0px -50% 0px" }
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return active;
}

function CircleLogo() {
  return (
    <a href="#hello" className="logo" aria-label="Karthik Ramesh, back to top">
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <path id="circ" d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0" />
        </defs>
        <text>
          <textPath href="#circ">KARTHIK · RAMESH · BACKEND · CLOUD ·</textPath>
        </text>
      </svg>
    </a>
  );
}

function Header() {
  const time = useLocalTime(PROFILE.timeZone);
  return (
    <header className="hdr">
      <div className="hdr-left">
        <CircleLogo />
        <span className="mono">
          {PROFILE.cityCode} {time}
        </span>
      </div>
      <nav className="hdr-nav mono" aria-label="Main">
        <a href="#work">Work</a>
        <a href="#services">Services</a>
        <a href="#background">About</a>
        <a href="#contact" className="btn">
          Let's talk
        </a>
      </nav>
    </header>
  );
}

function SideRails({ active }) {
  return (
    <>
      <div className="rail-left" aria-hidden="true">
        <span>Karthik Ramesh</span>
        <span>Backend & Cloud Engineer</span>
      </div>
      <SideNav active={active} />
    </>
  );
}

// Right-hand section menu: dots, labels that appear on hover, active section as a dash,
// and dots near the pointer slide out like a dock.
function SideNav({ active }) {
  const [py, setPy] = useState(null);
  const refs = useRef([]);
  const offset = (i) => {
    const el = refs.current[i];
    if (py === null || !el) return 0;
    const r = el.getBoundingClientRect();
    const d = Math.abs(r.top + r.height / 2 - py);
    return -14 * Math.max(0, 1 - d / 110);
  };
  return (
    <nav
      className="rail-right"
      aria-label="Sections"
      onPointerMove={(e) => setPy(e.clientY)}
      onPointerLeave={() => setPy(null)}
    >
      {SECTIONS.map((s, i) => (
        <a
          key={s.id}
          ref={(el) => (refs.current[i] = el)}
          href={`#${s.id}`}
          className={active === s.id ? "on" : ""}
          aria-current={active === s.id ? "true" : undefined}
          style={{ transform: `translateX(${offset(i)}px)` }}
        >
          <span className="rail-label">{s.label}</span>
          <i className="rail-dot" />
        </a>
      ))}
    </nav>
  );
}

function Hello() {
  const words = "Hello! I'm Karthik. I build SaaS backends, payment flows and cloud infrastructure that hold up with real users.".split(" ");
  return (
    <section id="hello" className="sec hello">
      <h1 className="hello-text">
        {words.map((w, i) => (
          <span key={i} className="word" style={{ animationDelay: `${0.04 * i}s` }}>
            {w}{" "}
          </span>
        ))}
      </h1>
      <div className="hello-ctas">
        <a href="#contact" className="btn mono">Start a project</a>
        <a href="#work" className="btn btn-ghost mono">See my work</a>
      </div>
    </section>
  );
}

function Now() {
  return (
    <section id="now" className="sec split">
      <h2 className="q" data-reveal>What am I doing right now?</h2>
      <div className="split-body" data-reveal>
        <p>
          I'm <strong>freelancing</strong>: building backends, payment integrations and AWS infrastructure for
          startups and small teams, billed hourly.
        </p>
        <p>
          Alongside that I build backend services for <strong>Vega EduERP</strong> at Ryo Forge, a school ERP running
          for 3,000+ students.
        </p>
        <p>
          <span className="live" aria-hidden="true" /> <strong>{PROFILE.availability}.</strong>
        </p>
      </div>
    </section>
  );
}

function Background() {
  return (
    <section id="background" className="sec">
      <h2 className="q" data-reveal>What's my background?</h2>
      {ERAS.map((e) => (
        <div key={e.from} className="era">
          <div className="era-years outline" aria-label={`${e.from} to ${e.to}`}>
            <span>{e.from}</span>
            <span>{e.to}</span>
          </div>
          <div className="era-body" data-reveal>
            <p className="mono">{e.title}</p>
            {e.body.map((b, i) => (
              <p key={i}>{rich(b)}</p>
            ))}
          </div>
        </div>
      ))}
      <div className="numbers">
        {PROOF.map((p) => (
          <div key={p.label} className="num-row" data-reveal>
            <span className="num">{p.value}</span>
            <span className="num-x" aria-hidden="true">⟩⟨</span>
            <span>{p.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function Work({ onOpen }) {
  const [focus, setFocus] = useState(null);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setFocus(e.target.dataset.slug)),
      { rootMargin: "-45% 0px -45% 0px" }
    );
    document.querySelectorAll("[data-slug]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <section id="work" className="sec">
      <div className="split">
        <h2 className="q" data-reveal>What have I shipped?</h2>
        <p className="split-body" data-reveal>
          Systems running for real users. <strong>Click a project</strong> to open the case study.
        </p>
      </div>
      <ul className="projects">
        {PROJECTS.map((p) => (
          <li key={p.slug} data-slug={p.slug}>
            <button className={`project outline ${focus === p.slug ? "filled" : ""}`} onClick={() => onOpen(p.slug)}>
              {p.title}
            </button>
            <span className="mono project-meta">
              {p.index}_{p.kind} · {p.year}
            </span>
          </li>
        ))}
      </ul>
      <div className="earlier">
        <p className="mono">Earlier builds_</p>
        <p>
          {EARLIER.map((e, i) => (
            <span key={e.title}>
              <a href={e.href} target="_blank" rel="noreferrer">
                {e.title}
              </a>
              {i < EARLIER.length - 1 ? ", " : "."}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}

function Frontend() {
  return (
    <section id="frontend" className="sec">
      <div className="split">
        <h2 className="q" data-reveal>And on the front end?</h2>
        <p className="split-body" data-reveal>
          I also build the interfaces: <strong>responsive React front ends</strong> that match the design, pixel for
          pixel, with the motion that brings them to life.
        </p>
      </div>
      <div className="fe-grid">
        {FRONTEND.map((f, i) => (
          <article key={f.title} className="fe-card" data-reveal style={{ transitionDelay: `${i * 0.08}s` }}>
            <a className="fe-shot" href={f.href} target="_blank" rel="noreferrer" aria-label={`Open ${f.title} (live site)`}>
              <div className="fe-bar" aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
              <img src={f.shot} alt={`${f.title} home page`} loading="lazy" width="1440" height="900" />
            </a>
            <p className="mono">
              {String(i + 1).padStart(2, "0")}_{f.credit}
            </p>
            <h3>
              <a href={f.href} target="_blank" rel="noreferrer">
                {f.title} ↗
              </a>
            </h3>
            <p>{f.line}</p>
            <p className="mono">{f.stack}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="sec">
      <h2 className="q" data-reveal>What can I build for you?</h2>
      <div className="marquee outline" aria-hidden="true">
        <div className="marquee-track">
          <span>{MARQUEE}</span>
          <span>{MARQUEE}</span>
        </div>
      </div>
      {SERVICES.map((s) => (
        <div key={s.title} className="split service" data-reveal>
          <h3>{s.title}</h3>
          <div className="split-body">
            <p>{s.body}</p>
            <p className="mono">{s.stack.join(" · ")}</p>
          </div>
        </div>
      ))}
      <div className="split service" data-reveal>
        <h3>How I work</h3>
        <ul className="split-body how">
          {HOW_I_WORK.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Where() {
  const time = useLocalTime(PROFILE.timeZone);
  return (
    <section id="where" className="sec split">
      <h2 className="q" data-reveal>Where am I?</h2>
      <div className="split-body" data-reveal>
        <p>
          Based in <strong>Bengaluru, India</strong>, where it's <strong>{time}</strong> right now.
        </p>
        <p>I work remotely and can shift my hours to overlap with your team for calls and reviews.</p>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <footer id="contact" className="sec contact">
      <p className="contact-lead" data-reveal>
        If you have a product, a backend or an infrastructure problem you think I could help with, please drop me a
        line…
      </p>
      <a className="contact-mail outline" href={`mailto:${PROFILE.email}`}>
        {PROFILE.email}
      </a>
      <div className="contact-foot">
        <p className="mono">
          {PROFILE.links.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer">
              {l.label} ↗
            </a>
          ))}
        </p>
        <p className="mono">Designed & built by Karthik Ramesh ©2026</p>
      </div>
    </footer>
  );
}

export default function App() {
  const rootRef = useRef(null);
  const active = useActiveSection();
  const { slug, open, close } = useHashProject();
  useReveal(rootRef);
  useSmoothScroll(Boolean(slug));
  // Paint flood: once the visitor paints most of the screen, the section takes that colour
  // until they scroll into another section.
  const [flood, setFlood] = useState(null);
  const onFlood = useCallback((color) => setFlood({ section: active, color }), [active]);
  const bg = flood?.section === active ? flood.color : SECTIONS.find((s) => s.id === active)?.bg;

  return (
    <div ref={rootRef} className="pb" style={{ "--bg": bg }}>
      <PaintCursor resetKey={active} onFlood={onFlood} />
      <Header />
      <SideRails active={active} />
      <main>
        <Hello />
        <Now />
        <Background />
        <Work onOpen={open} />
        <Frontend />
        <Services />
        <Where />
      </main>
      <Contact />
      <CaseStudyPanel slug={slug} onClose={close} onNext={open} />
    </div>
  );
}
