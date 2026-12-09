"use client";
import { useEffect, useState } from "react";

export default function Loader() {
  const [out, setOut] = useState(false);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    const t1 = setTimeout(() => setOut(true), 950);
    const t2 = setTimeout(() => setGone(true), 1600);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);
  if (gone) return null;
  return (
    <div className={`ld${out ? " ld-out" : ""}`} aria-hidden="true">
      <div className="ld-in">
        <span className="ld-mono">MH</span>
        <span className="ld-bar"><span className="ld-fill" /></span>
        <span className="ld-name">Muhammed Hajid</span>
      </div>
    </div>
  );
}
