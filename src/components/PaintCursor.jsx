import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "../hooks";

// Dot cursor that paints the background, after dominic-berzins.bizarro.dev.
// Moving the pointer draws a thick round-brush stroke on a fixed canvas behind the text.
// Each stroke ramps from a darker tail colour to a lighter head colour; a pause starts a new stroke
// in the next colour. Once paint covers FLOOD_AT of the screen, the whole section takes the colour
// of that stroke (onFlood), the canvas clears, and the next stroke starts in a new colour.
// Paint also clears on a new section, and nothing paints while the page scrolls. Off on touch devices and for reduced motion.

const PALETTE = [
  ["#5fa3b3", "#8fd6e3"], // teal
  ["#e8a93a", "#f7e14f"], // yellow
  ["#eadfd6", "#fffdfb"], // cream
  ["#e48c8c", "#f6c0bd"], // pink
  ["#3fbf9b", "#82e2c6"], // mint
  ["#ab9edb", "#dcd3f7"], // lavender
];

const FLOOD_AT = 0.7; // share of the screen painted before the section takes the colour
const CELL = 32; // coverage grid cell, px
const IDLE_MS = 450; // pause that ends a stroke
const SCROLL_QUIET_MS = 300; // no painting until scrolling has stopped this long

const hexToRgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const RGB = PALETTE.map(([a, b]) => [hexToRgb(a), hexToRgb(b)]);
const mix = (a, b, t) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(",")})`;

export default function PaintCursor({ resetKey, onFlood }) {
  const canvasRef = useRef(null);
  const dotRef = useRef(null);
  const api = useRef({});
  const floodRef = useRef(onFlood);
  const reduced = usePrefersReducedMotion();
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    floodRef.current = onFlood;
  }, [onFlood]);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    setEnabled(fine && !reduced);
  }, [reduced]);

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    const dot = dotRef.current;
    const handle = api.current;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0, radius = 150;
    let cols = 0, rows = 0, grid = new Uint8Array(0), covered = 0;

    const resetGrid = () => {
      cols = Math.ceil(w / CELL);
      rows = Math.ceil(h / CELL);
      grid = new Uint8Array(cols * rows);
      covered = 0;
    };

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      radius = Math.max(90, Math.min(200, Math.min(w, h) * 0.2));
      resetGrid();
    };
    resize();

    // bg: the colour the section was flooded with, so the next stroke never repeats it.
    const s = { px: -999, py: -999, hx: 0, hy: 0, stroking: false, last: 0, len: 0, color: -1, busy: false, bg: null, painted: false, scrollEnd: 0 };

    const nextColor = () => {
      let c = (s.color + 1) % PALETTE.length;
      if (PALETTE[c][0] === s.bg) c = (c + 1) % PALETTE.length;
      return c;
    };

    // Mark the grid cells whose centre lies inside the brush at (x, y).
    const cover = (x, y) => {
      const c0 = Math.max(0, Math.floor((x - radius) / CELL));
      const c1 = Math.min(cols - 1, Math.floor((x + radius) / CELL));
      const r0 = Math.max(0, Math.floor((y - radius) / CELL));
      const r1 = Math.min(rows - 1, Math.floor((y + radius) / CELL));
      const r2 = radius * radius;
      for (let r = r0; r <= r1; r++) {
        for (let c = c0; c <= c1; c++) {
          const dx = c * CELL + CELL / 2 - x;
          const dy = r * CELL + CELL / 2 - y;
          const i = r * cols + c;
          if (!grid[i] && dx * dx + dy * dy <= r2) {
            grid[i] = 1;
            covered++;
          }
        }
      }
    };

    // Fade the canvas out, clear it, and allow painting again.
    const wipe = (delay) => {
      clearTimeout(handle.t);
      handle.t = setTimeout(() => {
        canvas.style.opacity = "0";
        handle.t = setTimeout(() => {
          ctx.clearRect(0, 0, w, h);
          resetGrid();
          s.painted = false;
          canvas.style.opacity = "1";
          s.busy = false;
        }, 450);
      }, delay);
    };

    const flood = () => {
      s.busy = true;
      s.stroking = false;
      s.bg = PALETTE[s.color][0];
      floodRef.current?.(s.bg);
      wipe(700); // let the section colour settle under the paint first
    };

    // One brush segment: a round-capped line as wide as the brush, so no circles show.
    const segment = (x0, y0, x1, y1) => {
      const d = Math.hypot(x1 - x0, y1 - y0);
      const [tail, head] = RGB[s.color];
      s.len += d;
      ctx.strokeStyle = mix(tail, head, Math.min(1, s.len / 1600));
      ctx.lineWidth = radius * 2;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1 + (d === 0 ? 0.01 : 0), y1);
      ctx.stroke();
      s.painted = true;
      const n = Math.max(1, Math.ceil(d / CELL));
      for (let i = 1; i <= n; i++) cover(x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n);
      if (covered >= grid.length * FLOOD_AT) flood();
    };

    const onMove = (e) => {
      s.px = e.clientX;
      s.py = e.clientY;
      s.last = performance.now();
      if (performance.now() < s.scrollEnd) return; // still scrolling: paint nothing
      dot.classList.remove("hide");
      if (!s.stroking && !s.busy) {
        s.color = nextColor();
        s.len = 0;
        s.hx = s.px;
        s.hy = s.py;
        s.stroking = true;
      }
      const t = e.target;
      dot.classList.toggle("big", !!(t.closest && t.closest("a, button")));
    };

    let raf;
    const loop = (now) => {
      dot.style.transform = `translate(${s.px}px, ${s.py}px) translate(-50%, -50%)`;
      if (s.stroking) {
        const nx = s.hx + (s.px - s.hx) * 0.2;
        const ny = s.hy + (s.py - s.hy) * 0.2;
        if (Math.hypot(nx - s.hx, ny - s.hy) > 0.5) segment(s.hx, s.hy, nx, ny);
        s.hx = nx;
        s.hy = ny;
        if (now - s.last > IDLE_MS && Math.hypot(s.px - s.hx, s.py - s.hy) < 1) s.stroking = false;
      }
      raf = requestAnimationFrame(loop);
    };

    handle.clear = () => {
      s.bg = null;
      if (!s.painted) return; // nothing to wipe (first load)
      s.stroking = false;
      s.busy = true;
      wipe(0);
    };

    // Scrolling ends the stroke and hides the dot until the pointer moves again.
    const onScroll = () => {
      s.scrollEnd = performance.now() + SCROLL_QUIET_MS;
      s.stroking = false;
      dot.classList.add("hide");
    };

    const onLeave = () => {
      s.px = s.py = -999;
    };

    window.addEventListener("pointermove", onMove);
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onScroll, { passive: true }); // fires before the page moves
    raf = requestAnimationFrame(loop);
    document.documentElement.classList.add("paint-on");
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onScroll);
      cancelAnimationFrame(raf);
      clearTimeout(handle.t);
      document.documentElement.classList.remove("paint-on");
    };
  }, [enabled]);

  useEffect(() => {
    api.current.clear?.();
  }, [resetKey]);

  if (!enabled) return null;
  return (
    <>
      <canvas ref={canvasRef} className="paint" aria-hidden="true" />
      <div ref={dotRef} className="dot-cursor" aria-hidden="true" />
    </>
  );
}
