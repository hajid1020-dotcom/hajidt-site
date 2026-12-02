import { SITE } from "../lib/site";
const PAGES = [["", 1, "weekly"], ["/services", 0.9, "monthly"], ["/about", 0.7, "monthly"], ["/blog", 0.7, "weekly"], ["/contact", 0.8, "monthly"]];
export default function sitemap() { const now = new Date(); return PAGES.map(([p, priority, changeFrequency]) => ({ url: `${SITE.url}${p}`, lastModified: now, changeFrequency, priority })); }
