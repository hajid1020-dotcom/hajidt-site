import { SITE } from "../lib/site";
export default function sitemap() { return ["", "/services", "/about", "/blog", "/contact"].map((p) => ({ url: `${SITE.url}${p}`, lastModified: new Date() })); }
