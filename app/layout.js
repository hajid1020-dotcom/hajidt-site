import "./globals.css";
import { SITE } from "../lib/site";
export const metadata = {
  metadataBase: new URL(SITE.url),
  title: `Freelance Digital Marketer in ${SITE.city}, ${SITE.district} | ${SITE.name}`,
  description: `${SITE.name} is a freelance digital marketer in ${SITE.city}, ${SITE.district}. Local SEO, Google Business Profile, social media and ads for local businesses.`,
  alternates: { canonical: "/" },
  openGraph: { title: `Freelance Digital Marketing in ${SITE.city}`, description: "Local SEO, social media and ads for businesses in Malappuram.", url: SITE.url, type: "website" },
};
export default function Root({ children }) {
  return (<html lang="en"><body>{children}</body></html>);
}
