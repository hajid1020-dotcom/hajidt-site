import "./globals.css";
import { Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import Loader from "./fx/Loader";
import ScrollFx from "./fx/ScrollFx";
import { SITE } from "../lib/site";
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap", variable: "--font-jakarta" });
export const metadata = {
  metadataBase: new URL(SITE.url),
  title: `Best Freelance Digital Marketer in ${SITE.city} | ${SITE.name}`,
  description: `${SITE.name} is a freelance digital marketer in ${SITE.city}, ${SITE.district}. SEO, social media marketing, video editing, website development and offline marketing for local businesses.`,
  alternates: { canonical: "/" }, applicationName: SITE.name, authors: [{ name: SITE.name, url: SITE.url }], creator: SITE.name, keywords: ["freelance digital marketer in Perinthalmanna", "freelance digital marketer in Malappuram", "SEO Perinthalmanna", "social media marketing Malappuram"], category: "Digital marketing", other: { "geo.region": "IN-KL", "geo.placename": SITE.city }, formatDetection: { telephone: true },
  openGraph: { title: `Freelance Digital Marketing in ${SITE.city}`, description: "SEO, social media, video editing and websites for businesses in Malappuram.", url: SITE.url, type: "website" },
};
export const viewport = { themeColor: [{ media: "(prefers-color-scheme: light)", color: "#eefbf6" }, { media: "(prefers-color-scheme: dark)", color: "#06120e" }] };
export default function Root({ children }) {
  return (<html lang="en-IN" className={jakarta.variable} suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: `try{var m=localStorage.getItem("mode");if(m!=="light"&&m!=="dark"){m=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.mode=m}catch(e){}` }} /></head><body className="font-sans antialiased"><Loader /><ScrollFx />{children}<Script id="va" strategy="afterInteractive">{`window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)}`}</Script><Script src="https://www.googletagmanager.com/gtag/js?id=G-3YKVZY3D4Q" strategy="afterInteractive" /><Script id="ga4" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","G-3YKVZY3D4Q")`}</Script><Script src="/_vercel/insights/script.js" strategy="afterInteractive" defer /></body></html>);
}
