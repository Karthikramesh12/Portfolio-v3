import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";

// Smooth, eased page scrolling (Lenis, same feel as vegaedu.in: 1.2 s exponential ease-out).
// Anchor links (#work, #contact) glide too. Touch swipes get the same eased glide (syncTouch), reduced
// motion keeps normal scrolling, and `paused` stops it while the case-study panel is open.
export function useSmoothScroll(paused) {
  const lenisRef = useRef(null);
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: true,
      syncTouchLerp: 0.075,
      touchInertiaExponent: 1.7,
      anchors: true,
      autoRaf: true,
    });
    lenisRef.current = lenis;
    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reduced]);
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (paused) lenis.stop();
    else lenis.start();
  }, [paused, reduced]);
}

// Live clock in the given IANA time zone, e.g. "10:42 PM".
export function useLocalTime(timeZone) {
  const fmt = () =>
    new Intl.DateTimeFormat("en-US", { hour: "2-digit", minute: "2-digit", hour12: true, timeZone }).format(new Date());
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 15000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeZone]);
  return time;
}

// Open project lives in the URL hash (#work/vega), so a case study can be linked directly.
export function useHashProject() {
  const read = () => {
    const m = window.location.hash.match(/^#work\/([\w-]+)/);
    return m ? m[1] : null;
  };
  const [slug, setSlug] = useState(read);
  useEffect(() => {
    const onHash = () => setSlug(read());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  const open = (s) => {
    window.location.hash = `work/${s}`;
  };
  const close = () => {
    history.pushState("", document.title, window.location.pathname + window.location.search);
    setSlug(null);
  };
  return { slug, open, close };
}

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
}

// Adds `is-in` to [data-reveal] children once they enter the viewport.
export function useReveal(rootRef, deps = []) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const els = root.querySelectorAll("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
