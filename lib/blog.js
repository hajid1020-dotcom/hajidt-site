import fs from "fs";
import path from "path";
const DIR = path.join(process.cwd(), "content", "blog");
export function getPosts() {
  if (!fs.existsSync(DIR)) return [];
  return fs.readdirSync(DIR).filter((f) => f.endsWith(".json")).map((f) => {
    const d = JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8"));
    return { slug: f.replace(/\.json$/, ""), title: d.title || "Untitled", date: d.date || "", excerpt: d.excerpt || "", body: d.body || "" };
  }).sort((a, b) => String(b.date).localeCompare(String(a.date)));
}
export function fmtDate(d) { try { return new Date(d).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" }); } catch { return ""; } }
