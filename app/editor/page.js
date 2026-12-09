"use client";
import { useEffect, useState } from "react";

const LABELS = {
  hero: "Hero", intro: "Introduction", serv: "Services", why: "Why work with me", who: "Who I work with",
  process: "How I work", local: "Local area", cta: "Call to action", foot: "Footer", tools: "Tools", skills: "Skills",
  works: "Latest work", h: "Heading", k: "Small label above heading", h1: "Big heading", sub: "Sub heading",
  p: "Intro paragraph", p1: "Paragraph 1", p2: "Paragraph 2", ps: "Paragraphs (one per line)",
  t: "Title", d: "Description", lead: "Lead line", li: "List items (one per line)", lh: "List heading",
  end: "Closing line", btn: "Button label", brand: "Brand name", line: "Line", tag: "Tagline",
  items: "Items", steps: "Steps", kind: "Type", href: "Link",
};
const ORDER = ["hero", "intro", "serv", "works", "why", "who", "process", "local", "tools", "skills", "cta", "foot"];

const CSS = `
*{box-sizing:border-box}
body{margin:0}
.aw{min-height:100vh;background:#0a0d0a;color:#e9f5ec;font:15px/1.5 ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;padding:28px 16px 80px}
.in{max-width:880px;margin:0 auto}
h1{font-size:26px;margin:0 0 4px}
.mut{color:#8fa795;font-size:13px;margin:0 0 22px}
.card{background:#111713;border:1px solid #1e2a22;border-radius:16px;padding:18px;margin:0 0 16px}
.card>h2{font-size:15px;text-transform:uppercase;letter-spacing:.12em;color:#00e676;margin:0 0 14px}
.fld{margin:0 0 12px}
.fld label{display:block;font-size:12px;letter-spacing:.04em;color:#9fb3a6;margin:0 0 5px}
.fld small{color:#5f7368}
input,textarea{width:100%;background:#0c110e;border:1px solid #24322a;border-radius:10px;color:#e9f5ec;padding:9px 11px;font:inherit}
input:focus,textarea:focus{outline:none;border-color:#00e676}
textarea{resize:vertical}
fieldset{border:1px solid #1e2a22;border-radius:12px;padding:12px;margin:0 0 12px}
legend{font-size:12px;color:#00e676;padding:0 6px}
.bar{position:sticky;top:0;background:#0a0d0af2;backdrop-filter:blur(8px);padding:12px 0;display:flex;gap:10px;align-items:center;flex-wrap:wrap;border-bottom:1px solid #1e2a22;margin:0 0 18px;z-index:5}
button{background:#00e676;color:#04150a;border:0;border-radius:10px;padding:10px 16px;font:inherit;font-weight:700;cursor:pointer}
button.ghost{background:transparent;color:#9fb3a6;border:1px solid #24322a;font-weight:500}
button:disabled{opacity:.5;cursor:default}
.msg{font-size:13px;color:#9fb3a6}
.err{color:#ff8a80}
.ok{color:#00e676}
.login{max-width:380px;margin:60px auto}
`;

function setAt(obj, path, val) {
  if (!path.length) return val;
  const [k, ...rest] = path;
  if (Array.isArray(obj)) {
    const copy = obj.slice();
    copy[k] = setAt(obj[k], rest, val);
    return copy;
  }
  return { ...obj, [k]: setAt(obj[k], rest, val) };
}

function label(k) {
  return LABELS[k] || k;
}

function Node({ name, value, path, set }) {
  if (typeof value === "string") {
    const long = value.length > 70;
    return (
      <div className="fld">
        <label>{label(name)}</label>
        {long ? (
          <textarea rows={4} value={value} onChange={(e) => set(path, e.target.value)} />
        ) : (
          <input value={value} onChange={(e) => set(path, e.target.value)} />
        )}
      </div>
    );
  }
  if (Array.isArray(value)) {
    if (value.every((v) => typeof v === "string")) {
      return (
        <div className="fld">
          <label>{label(name)} <small>one per line</small></label>
          <textarea rows={Math.max(3, value.length + 1)} value={value.join("\n")} onChange={(e) => set(path, e.target.value.split("\n"))} />
        </div>
      );
    }
    return (
      <div>
        {value.map((item, i) => (
          <fieldset key={i}>
            <legend>{label(name)} {i + 1}{item && item.t ? ": " + item.t : ""}</legend>
            {item && typeof item === "object"
              ? Object.keys(item).map((k) => <Node key={k} name={k} value={item[k]} path={[...path, i, k]} set={set} />)
              : <input value={String(item)} onChange={(e) => set([...path, i], e.target.value)} />}
          </fieldset>
        ))}
      </div>
    );
  }
  if (value && typeof value === "object") {
    return (
      <div>
        {Object.keys(value).map((k) => <Node key={k} name={k} value={value[k]} path={[...path, k]} set={set} />)}
      </div>
    );
  }
  return (
    <div className="fld">
      <label>{label(name)}</label>
      <input value={String(value)} onChange={(e) => set(path, e.target.value)} />
    </div>
  );
}

export default function Admin() {
  const [pass, setPass] = useState("");
  const [data, setData] = useState(null);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  useEffect(() => {
    const saved = sessionStorage.getItem("admin-pass");
    if (saved) {
      setPass(saved);
      load(saved);
    }
  }, []);

  async function load(p) {
    setBusy(true); setErr(""); setMsg("");
    try {
      const r = await fetch("/api/admin", { headers: { "x-admin-pass": p }, cache: "no-store" });
      const j = await r.json();
      if (!r.ok || !j.ok) throw new Error(j.error || "could not load");
      setData(j.content);
      sessionStorage.setItem("admin-pass", p);
      setMsg("Loaded. Edit the fields, then press Save.");
    } catch (e) {
      setErr(e.message === "not configured" ? "The dashboard is not switched on yet." : e.message);
      setData(null);
    } finally { setBusy(false); }
  }

  async function save() {
    setBusy(true); setErr(""); setMsg("");
    try {
      const r = await fetch("/api/admin", {
        method: "POST",
        headers: { "x-admin-pass": pass, "content-type": "application/json" },
        body: JSON.stringify({ content: data }),
      });
      const j = await r.json();
      if (!r.ok || !j.ok) throw new Error(j.error || "could not save");
      setMsg("Saved. The site rebuilds in about 40 seconds, then the change is live.");
    } catch (e) {
      setErr(e.message === "not configured" ? "The dashboard is not switched on yet." : e.message);
    } finally { setBusy(false); }
  }

  if (!data) {
    return (
      <div className="aw">
        <style dangerouslySetInnerHTML={{ __html: CSS }} />
        <div className="login card">
          <h1>Site editor</h1>
          <p className="mut">Enter the password to edit the site text.</p>
          <div className="fld">
            <label>Password</label>
            <input type="password" value={pass} onChange={(e) => setPass(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") load(pass); }} />
          </div>
          <button onClick={() => load(pass)} disabled={busy || !pass}>{busy ? "Checking..." : "Open editor"}</button>
          {err ? <p className="msg err">{err}</p> : null}
        </div>
      </div>
    );
  }

  return (
    <div className="aw">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="in">
        <h1>Site editor</h1>
        <p className="mut">Edit any text below, then press Save. Changes go live after the site rebuilds.</p>
        <div className="bar">
          <button onClick={save} disabled={busy}>{busy ? "Saving..." : "Save changes"}</button>
          <button className="ghost" onClick={() => { sessionStorage.removeItem("admin-pass"); setPass(""); setData(null); }}>Log out</button>
          <a className="msg" href="/" target="_blank" rel="noreferrer" style={{ color: "#9fb3a6" }}>Open site</a>
          {msg ? <span className="msg ok">{msg}</span> : null}
          {err ? <span className="msg err">{err}</span> : null}
        </div>
        {ORDER.filter((k) => k in data).map((k) => (
          <div className="card" key={k}>
            <h2>{label(k)}</h2>
            <Node name={k} value={data[k]} path={[k]} set={(path, val) => setData((d) => setAt(d, path, val))} />
          </div>
        ))}
      </div>
    </div>
  );
}
