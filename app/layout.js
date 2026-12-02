import "./globals.css";
import { Plus_Jakarta_Sans } from "next/font/google";
import { SITE } from "../lib/site";
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap", variable: "--font-jakarta" });
export const metadata = {
  metadataBase: new URL(SITE.url),
  title: `Freelance Digital Marketer in ${SITE.city}, ${SITE.district} | ${SITE.name}`,
  description: `${SITE.name} is a freelance digital marketer in ${SITE.city}, ${SITE.district}. SEO, social media marketing, video editing, website development and offline marketing for local businesses.`,
  alternates: { canonical: "/" },
  openGraph: { title: `Freelance Digital Marketing in ${SITE.city}`, description: "SEO, social media, video editing and websites for businesses in Malappuram.", url: SITE.url, type: "website" },
};
export const viewport = { themeColor: "#070b1a" };
export default function Root({ children }) {
  return (<html lang="en" className={jakarta.variable}><body className="font-sans bg-orbs antialiased">{children}</body></html>);
}
