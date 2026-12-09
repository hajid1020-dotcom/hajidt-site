"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ScrollFx() {
  const pathname = usePathname();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const main = document.querySelector(".tp main") || document.querySelector("main");
    if (!main) return;

    const els = [];
    main.querySelectorAll("section").forEach((sec) => {
      Array.from(sec.children).forEach((el, i) => {
        if (el.classList.contains("rv")) return;
        el.classList.add("rv");
        el.style.transitionDelay = `${Math.min(i * 70, 350)}ms`;
        els.push(el);
      });
    });
    const io = new IntersectionObserver((entries) => {
      for (const en of entries) {
        if (!en.isIntersecting) continue;
        const el = en.target;
        el.classList.add("in");
        setTimeout(() => { el.style.transitionDelay = "0ms"; }, 800);
        io.unobserve(el);
      }
    }, { threshold: 0.1, rootMargin: "0px 0px -30px 0px" });
    els.forEach((el) => io.observe(el));

    const px = Array.from(document.querySelectorAll(".tp .orb"));
    const photo = document.querySelector(".tp[data-t='3'] .hero3-cut");
    let raf = 0;
    function onScroll() {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = window.scrollY;
        px.forEach((el, i) => { el.style.transform = `translateY(${y * (i % 2 ? -0.05 : 0.07)}px)`; });
        if (photo) {
          const p = Math.min(1, y / (window.innerHeight * 0.9));
          photo.style.transform = `scale(${1 + p * 0.35})`;
          photo.style.opacity = String(1 - p * 0.45);
        }
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });

    const cleanups = [];
    let cleanupsCursor = null;

    if (window.matchMedia("(pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const dot = document.createElement("div");
      dot.className = "cur-dot";
      const ring = document.createElement("div");
      ring.className = "cur-ring";
      document.body.append(dot, ring);
      let mx = -100, my = -100, rx = -100, ry = -100, live = true;
      window.addEventListener("mousemove", (e) => {
        mx = e.clientX; my = e.clientY;
        dot.style.left = mx + "px"; dot.style.top = my + "px";
        const t = e.target.closest && e.target.closest("a, button, summary, .tcell, .srow");
        ring.classList.toggle("cur-on", !!t);
      }, { passive: true });
      (function loop() {
        if (!live) return;
        rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
        ring.style.left = rx + "px"; ring.style.top = ry + "px";
        requestAnimationFrame(loop);
      })();
      cleanupsCursor = () => { live = false; dot.remove(); ring.remove(); };
    }

    if (window.matchMedia("(pointer: fine)").matches) {
      document.querySelectorAll(".tp .card").forEach((card) => {
        function move(e) {
          const r = card.getBoundingClientRect();
          const x = e.clientX - r.left, y = e.clientY - r.top;
          card.style.setProperty("--mx", x + "px");
          card.style.setProperty("--my", y + "px");
          const rx = (y / r.height - 0.5) * -5;
          const ry = (x / r.width - 0.5) * 7;
          card.style.transform = `translateY(-6px) perspective(700px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
        }
        function leave() { card.style.transform = ""; }
        card.addEventListener("pointermove", move);
        card.addEventListener("pointerleave", leave);
        cleanups.push(() => { card.removeEventListener("pointermove", move); card.removeEventListener("pointerleave", leave); });
      });
      document.querySelectorAll(".tp .btn").forEach((btn) => {
        function move(e) {
          const r = btn.getBoundingClientRect();
          const mx = (e.clientX - r.left - r.width / 2) * 0.18;
          const my = (e.clientY - r.top - r.height / 2) * 0.3;
          btn.style.transform = `translate3d(${mx.toFixed(1)}px, ${my.toFixed(1)}px, 0)`;
        }
        function leave() { btn.style.transform = ""; }
        btn.addEventListener("pointermove", move);
        btn.addEventListener("pointerleave", leave);
        cleanups.push(() => { btn.removeEventListener("pointermove", move); btn.removeEventListener("pointerleave", leave); });
      });
    }

    const hdr = document.querySelector(".hdr3");
    let lastY = window.scrollY;
    let onHdr = null;
    if (hdr) {
      onHdr = () => {
        const y = window.scrollY;
        hdr.classList.toggle("hd-hide", y > 140 && y > lastY);
        lastY = y;
      };
      window.addEventListener("scroll", onHdr, { passive: true });
    }
    return () => {
      if (cleanupsCursor) cleanupsCursor();
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (onHdr) window.removeEventListener("scroll", onHdr);
      if (raf) cancelAnimationFrame(raf);
      cleanups.forEach((f) => f());
    };
  }, [pathname]);
  return null;
}
