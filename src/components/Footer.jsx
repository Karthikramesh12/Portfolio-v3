export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-line px-6 md:px-10 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
      <a href="#home" data-hover className="font-display text-lg font-semibold">
        KR<span className="text-accent">.</span>
      </a>
      <p className="text-xs text-muted text-center">
        © {new Date().getFullYear()} Karthik Ramesh. Built from scratch, shipped with intent.
      </p>
      <a
        href="#home"
        data-hover
        aria-label="Back to top"
        className="w-10 h-10 rounded-full border border-line flex items-center justify-center hover:border-accent hover:text-accent transition-colors"
      >
        ↑
      </a>
    </footer>
  );
}
