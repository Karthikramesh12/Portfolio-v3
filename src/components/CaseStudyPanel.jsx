import { useEffect, useRef } from "react";
import SystemDiagram from "./SystemDiagram";
import Terminal from "./Terminal";
import { PROJECTS } from "../content";

// Full-screen case-study panel, modelled on rxkstudio.com's project view:
// content scrolls on the left, a sticky info column sits on the right, with Close and Next.
export default function CaseStudyPanel({ slug, onClose, onNext, labelStyle = "plain" }) {
  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const project = PROJECTS.find((p) => p.slug === slug);
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  const next = PROJECTS[(idx + 1) % PROJECTS.length];

  useEffect(() => {
    if (!project) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    panelRef.current?.scrollTo(0, 0);
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  if (!project) return null;
  const label = (s) => (labelStyle === "mono" ? `${s.toUpperCase()}_` : s);

  return (
    <div
      ref={panelRef}
      className="csp"
      data-lenis-prevent
      role="dialog"
      aria-modal="true"
      aria-labelledby="csp-title"
      key={project.slug}
    >
      <header className="csp-head">
        <button className="csp-link" onClick={onClose}>
          Karthik Ramesh
        </button>
        <button ref={closeRef} className="csp-link" onClick={onClose}>
          Close
        </button>
      </header>

      <div className="csp-grid">
        <div className="csp-main">
          <div className="csp-card">
            <SystemDiagram name={project.diagram} />
          </div>
          {project.flows && (
            <div className="csp-flows">
              {project.flows.map((f) => (
                <section key={f.title} className="csp-flow">
                  <h3>{f.title}</h3>
                  <ol>
                    {f.steps.map(([n, text]) => (
                      <li key={n}>
                        <span>{n}</span>
                        <span>{text}</span>
                      </li>
                    ))}
                  </ol>
                </section>
              ))}
            </div>
          )}
          <Terminal lines={project.terminal} title={`${project.slug} — illustrative`} className="csp-term" />
          {project.sections.map((s, i) => (
            <section key={s.title} className="csp-section">
              <span className="csp-num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </section>
          ))}
        </div>

        <aside className="csp-info">
          <div className="csp-info-top">
            <span className="csp-num">
              {project.index} · {project.year} · {project.status}
            </span>
            <h2 id="csp-title" className="csp-title">
              {project.title}
            </h2>
            <p className="csp-kind">{project.kind}</p>
            <dl className="csp-meta">
              {project.meta.map(([k, v]) => (
                <div key={k}>
                  <dt>{label(k)}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="csp-foot">
            {project.link && (
              <a className="csp-link" href={project.link.href} target="_blank" rel="noreferrer">
                {project.link.label} ↗
              </a>
            )}
            <a className="csp-link" href="#contact" onClick={onClose}>
              Need something like this? ↗
            </a>
            <button className="csp-link" onClick={() => onNext(next.slug)}>
              Next: {next.title} →
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
