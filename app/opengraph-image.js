import { ImageResponse } from "next/og";
import { SITE } from "../lib/site";
export const alt = `${SITE.name} | Freelance Digital Marketer in ${SITE.city}, ${SITE.district}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    (<div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "linear-gradient(135deg,#eefbf6,#bff0dc)", color: "#062a1f" }}>
      <div style={{ fontSize: 34, color: "#0f8a62", fontWeight: 700 }}>{`${SITE.city}, ${SITE.district}`}</div>
      <div style={{ fontSize: 76, fontWeight: 800, marginTop: 20, lineHeight: 1.1 }}>Freelance Digital Marketer</div>
      <div style={{ fontSize: 44, marginTop: 24 }}>{SITE.name}</div>
      <div style={{ fontSize: 30, marginTop: 30, color: "#245c4a" }}>SEO | Social Media | Google Ads | Websites</div>
    </div>), size);
}
