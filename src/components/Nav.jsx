import { useEffect, useState } from "react";

const LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState("#home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);

      const goingDown = y > lastY;
      if (y < 120) {
        setHidden(false);
      } else if (goingDown && y - lastY > 2) {
        setHidden(true);
      } else if (!goingDown && lastY - y > 2) {
        setHidden(false);
      }
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const sections = LINKS.map((l) => document.querySelector(l.href)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    sections.forEach((s) => observer.observe(s));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const handleClick = (href) => {
    setOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 flex items-center justify-between px-6 md:px-10 transition-all duration-500 ${
        scrolled ? "py-3 bg-ink/80 backdrop-blur-md border-b border-line" : "py-6 bg-transparent"
      } ${hidden && !open ? "-translate-y-full" : "translate-y-0"}`}
    >
      <a href="#home" data-hover className="font-display text-xl font-semibold tracking-tight">
        KR<span className="text-accent">.</span>
      </a>

      <nav className="hidden md:flex items-center gap-8">
        {LINKS.map((l) => (
          <a
            key={l.href}
            href={l.href}
            data-hover
            onClick={() => handleClick(l.href)}
            className={`relative text-sm font-medium transition-colors ${
              active === l.href ? "text-paper" : "text-muted hover:text-paper"
            }`}
          >
            {l.label}
            {active === l.href && (
              <span className="absolute -bottom-1.5 left-0 right-0 h-px bg-accent" />
            )}
          </a>
        ))}
      </nav>

      <a
        href="#contact"
        data-hover
        className="hidden md:inline-flex items-center gap-2 rounded-full border border-line px-5 py-2 text-sm font-medium hover:border-accent hover:text-accent transition-colors"
      >
        Let's Talk
      </a>

      <button
        className="md:hidden relative z-50 w-9 h-9 flex flex-col items-center justify-center gap-1.5"
        onClick={() => setOpen((o) => !o)}
        aria-label="Toggle menu"
      >
        <span
          className={`block h-px w-6 bg-paper transition-transform duration-300 ${
            open ? "translate-y-2 rotate-45" : ""
          }`}
        />
        <span
          className={`block h-px w-6 bg-paper transition-opacity duration-300 ${
            open ? "opacity-0" : ""
          }`}
        />
        <span
          className={`block h-px w-6 bg-paper transition-transform duration-300 ${
            open ? "-translate-y-2 -rotate-45" : ""
          }`}
        />
      </button>

      <div
        className={`md:hidden fixed inset-0 bg-ink flex flex-col items-center justify-center gap-8 transition-all duration-500 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {LINKS.map((l) => (
          <a
            key={l.href}
            href={l.href}
            onClick={() => handleClick(l.href)}
            className="font-display text-3xl"
          >
            {l.label}
          </a>
        ))}
      </div>
    </header>
  );
}
