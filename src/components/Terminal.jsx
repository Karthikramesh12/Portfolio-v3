import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "../hooks";

// Lines appear one by one when the block scrolls into view.
export default function Terminal({ lines, className = "", title = "terminal" }) {
  const ref = useRef(null);
  const reduced = usePrefersReducedMotion();
  const [shown, setShown] = useState(reduced ? lines.length : 0);

  useEffect(() => {
    if (reduced) return;
    setShown(0);
    let id;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      id = setInterval(() => {
        setShown((n) => {
          if (n >= lines.length) {
            clearInterval(id);
            return n;
          }
          return n + 1;
        });
      }, 220);
    });
    io.observe(ref.current);
    return () => {
      io.disconnect();
      clearInterval(id);
    };
  }, [lines, reduced]);

  return (
    <div ref={ref} className={`term ${className}`}>
      <div className="term-bar">
        <span>{title}</span>
        <span aria-hidden="true">● ● ●</span>
      </div>
      <pre className="term-body">
        {lines.map((l, i) => (
          <div key={i} style={{ visibility: i < shown ? "visible" : "hidden" }}>
            {l || " "}
          </div>
        ))}
      </pre>
    </div>
  );
}
