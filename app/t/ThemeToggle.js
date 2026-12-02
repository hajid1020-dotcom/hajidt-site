"use client";
export default function ThemeToggle() {
  function flip() {
    const d = document.documentElement;
    const next = d.dataset.mode === "dark" ? "light" : "dark";
    d.dataset.mode = next;
    try { localStorage.setItem("mode", next); } catch (e) {}
  }
  return (
    <button type="button" onClick={flip} aria-label="Toggle light and dark mode" className="gl tg flex h-9 w-9 items-center justify-center rounded-full">
      <svg className="tg-moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>
      <svg className="tg-sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
    </button>
  );
}
