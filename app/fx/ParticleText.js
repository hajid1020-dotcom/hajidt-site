"use client";
import { useEffect, useRef, useState } from "react";

export default function ParticleText({ text, accent = "#e11d2e", color = "", loose = false, tag = "h1" }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const wrap = wrapRef.current, canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    let raf = 0, parts = [], W = 0, H = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const mouse = { x: -9999, y: -9999 };
    const fg = color || getComputedStyle(wrap).color || "#141414";

    function build() {
      const w = wrap.clientWidth;
      if (!w) return;
      const single = !text.includes(" ");
      const size = single ? Math.min(Math.round((w / Math.max(text.length, 3)) * 1.5), 240) : Math.max(34, Math.min(72, Math.round(w / 9)));
      const pad = 16;
      const font = `800 ${size}px "Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif`;
      const off = document.createElement("canvas");
      const octx = off.getContext("2d");
      octx.font = font;
      const words = text.split(" ");
      const lines = [];
      let line = "";
      for (const word of words) {
        const test = line ? line + " " + word : word;
        if (line && octx.measureText(test).width > w - pad * 2) { lines.push(line); line = word; } else { line = test; }
      }
      if (line) lines.push(line);
      const lh = Math.round(size * 1.18);
      W = w; H = lines.length * lh + pad * 2;
      off.width = W; off.height = H;
      octx.font = font;
      octx.textAlign = "center";
      octx.textBaseline = "middle";
      octx.fillStyle = "#fff";
      lines.forEach((l, i) => octx.fillText(l, W / 2, pad + lh * i + lh / 2));
      const data = octx.getImageData(0, 0, W, H).data;
      let gap = single ? (W > 700 ? 5 : 4) : (W > 700 ? 4 : 3);
      if (loose) gap *= 2;
      parts = [];
      for (let y = 0; y < H; y += gap) {
        for (let x = 0; x < W; x += gap) {
          if (data[(y * W + x) * 4 + 3] > 128) {
            parts.push({ x, y, hx: x, hy: y, vx: 0, vy: 0, r: Math.random() < 0.14 ? 1.7 : 1.15, red: Math.random() < 0.1, jx: (Math.random() - 0.5) * 110, fly: H * (0.45 + Math.random() * 0.95) });
          }
        }
      }
      canvas.width = W * dpr; canvas.height = H * dpr;
      canvas.style.width = W + "px"; canvas.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function tick() {
      ctx.clearRect(0, 0, W, H);
      const R = 90, R2 = R * R;
      const sp = Math.min(window.scrollY / (window.innerHeight * 0.5), 1);
      const fade = Math.max(0, 1 - sp * 1.05);
      const mScale = 1 - sp;
      for (const p of parts) {
        if (mScale > 0.05) {
          const dx = p.x - mouse.x, dy = p.y - mouse.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < R2 && d2 > 0.01) {
            const d = Math.sqrt(d2);
            const f = ((R - d) / R) * 3.4 * mScale;
            p.vx += (dx / d) * f;
            p.vy += (dy / d) * f;
          }
        }
        p.vx += (p.hx + p.jx * sp - p.x) * 0.045;
        p.vy += (p.hy - p.fly * sp - p.y) * 0.045;
        p.vx *= 0.86; p.vy *= 0.86;
        p.x += p.vx; p.y += p.vy;
        const disp = Math.abs(p.x - p.hx) + Math.abs(p.y - p.hy);
        const s = p.r + (disp > 24 ? 0.5 : 0);
        ctx.globalAlpha = (disp > 24 ? 0.55 : 1) * fade;
        ctx.fillStyle = p.red ? accent : fg;
        ctx.fillRect(p.x, p.y, s, s);
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    }

    function onMove(e) {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    }
    function onLeave() { mouse.x = -9999; mouse.y = -9999; }

    let started = false;
    function start() {
      if (started) return;
      started = true;
      build();
      tick();
      setReady(true);
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(start);
      setTimeout(start, 1200);
    } else {
      start();
    }

    const host = wrap.closest("section") || wrap;
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    const ro = new ResizeObserver(() => { if (started) build(); });
    ro.observe(wrap);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, [text, accent, color, loose, tag]);

  const Tag = tag;
  return (
    <Tag ref={wrapRef} className={`ptx${ready ? " on" : ""}`}>
      <span className="ptx-fb">{text}</span>
      <canvas ref={canvasRef} aria-hidden="true" />
    </Tag>
  );
}
