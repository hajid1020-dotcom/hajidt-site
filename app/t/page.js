import Link from "next/link";
export const metadata = { title: "Template previews (5 designs)", robots: { index: false } };
const N = ["Aurora Glass", "Sunset Glass", "Mint Light Glass", "Neon Black", "Ocean Gradient"];
export default function Index() {
  return (<main style={{ padding: 24, maxWidth: 560, margin: "0 auto", fontFamily: "sans-serif" }}><h1>Template previews (5 designs)</h1><ol>{N.map((n, i) => (<li key={n} style={{ margin: "12px 0" }}><Link href={`/t/${i + 1}`}>{n}</Link></li>))}</ol></main>);
}
