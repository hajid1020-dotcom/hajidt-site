import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE, SERVICES, FAQ } from "../../../../lib/site";
const PRIMARY = 3;
const META = {
  "": [`${SITE.name} | Freelance Digital Marketer`, `${SITE.name} is a freelance digital marketer helping businesses with SEO, social media marketing, video editing, website development and offline marketing.`],
  services: [`Services | ${SITE.name}`, `SEO, social media marketing, video editing, website development and offline marketing by ${SITE.name}.`],
  about: [`About | ${SITE.name}`, `${SITE.name} is a freelance digital marketer with hands-on experience in SEO, video editing, social marketing and websites.`],
  blog: [`Blog | ${SITE.name}`, `Notes on digital marketing for local businesses by ${SITE.name}.`],
  contact: [`Contact | ${SITE.name}`, `Message ${SITE.name} on WhatsApp +91 77364 60793 or email ${SITE.email}.`],
};
import "../../templates.css";
import { getPosts, fmtDate } from "../../../../lib/blog";
import PG from "../../../../content/pages.json";
import ParticleText from "../../../fx/ParticleText";
import { HERO, INTRO, SERV, WHY, WHO, PROCESS, LOCAL, CTA, FOOT, TOOLS, SKILLS } from "../../../../lib/home";

const THEMES = { 1: "Aurora Glass", 2: "Sunset Glass", 3: "Mint Light Glass", 4: "Neon Black", 5: "Ocean Gradient" };
const PAGES = ["", "services", "about", "blog", "contact"];
const LABEL = { "": "Home", services: "Services", about: "About Me", blog: "Blog", contact: "Contact" };
const wa = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent("Hi Hajid, I found your website and need help with digital marketing.")}`;

export function generateStaticParams() {
  return Object.keys(THEMES).flatMap((t) => PAGES.map((p) => ({ theme: t, slug: p ? [p] : [] })));
}
export async function generateMetadata({ params }) {
  const { theme, slug } = await params;
  const p = (slug && slug[0]) || "";
  const m = META[p] || META[""];
  const path = Number(theme) === PRIMARY ? (p ? `/${p}` : "/") : `/t/${theme}${p ? `/${p}` : ""}`;
  const url = `${SITE.url}${Number(theme) === PRIMARY ? (p ? `/${p}` : "") : path}`;
  return {
    title: m[0], description: m[1],
    alternates: { canonical: url, languages: { "en-IN": url } },
    openGraph: { title: m[0], description: m[1], url: `${SITE.url}${path === "/" ? "" : path}`, type: "website", images: [{ url: `${SITE.url}/opengraph-image`, width: 1200, height: 630, alt: SITE.name }], locale: "en_IN" },
    twitter: { card: "summary_large_image", title: m[0], description: m[1], images: [`${SITE.url}/opengraph-image`] },
    robots: Number(theme) === PRIMARY ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } } : { index: false },
  };
}

function Hero({ t }) {
  const photo = (
    <div className="rise d3 relative mx-auto w-56 md:w-72">
      <Image src="/hajid.jpg" alt={SITE.name} width={600} height={600} priority className="ph aspect-square w-full rounded-full object-cover" />
    </div>
  );
  const text = (
    <div>
      <p className="rise gl mb-4 inline-block rounded-full px-4 py-1 text-sm">{SITE.city}, {SITE.district}</p>
      {t === PRIMARY ? (<ParticleText text={HERO.h1} />) : (<h1 className={`rise d1 font-extrabold leading-tight ${t === 4 ? "break-words text-3xl uppercase tracking-tight sm:text-5xl md:text-6xl" : "text-4xl md:text-6xl"}`}>{HERO.h1}</h1>)}
      <h2 className="rise d1 gt mt-4 text-xl font-bold md:text-2xl">{HERO.sub}</h2>
      <p className="rise d2 mut mt-4 max-w-xl text-lg">{HERO.p1}</p>
      <p className="rise d2 mut mt-3 max-w-xl">{HERO.p2}</p>
      <div className="rise d3 mt-8 flex flex-wrap gap-3"><a className="btn" href={wa}>Chat on WhatsApp</a><Link className="gl rounded-full px-6 py-3 font-semibold" href={`${t === PRIMARY ? "" : `/t/${t}`}/services`}>Explore My Services</Link></div>
    </div>
  );
  if (t === PRIMARY) return (<section className="hero3"><div className="hero3-bg"><ParticleText text="PORTFOLIO" color="#ffffff" accent="#00e676" loose tag="div" /></div><div className="hero3-photo"><div className="hero3-cut" role="img" aria-label={SITE.name} /></div><h1 className="hero3-side">HAJID</h1><p className="hero3-badge"><span className="pulse" />Open to new projects</p><div className="hero3-scroll" aria-hidden="true"><span /></div><p className="hero3-meta hero3-meta-l">Freelance Digital Marketer</p><p className="hero3-meta hero3-meta-r">{SITE.city}, {SITE.district} &middot; Open to new projects</p></section>);
  if (t === 1 || t === 3) return (<section className="relative py-16 text-center md:py-24"><div className="orb -z-0 left-1/2 top-10 h-56 w-56"/><div className="relative flex flex-col items-center gap-8">{photo}<div className="flex flex-col items-center text-center [&_p]:mx-auto [&_div]:justify-center">{text}</div></div></section>);
  if (t === 2) return (<section className="grid items-center gap-10 py-16 md:grid-cols-[1fr_1.3fr] md:py-24">{photo}{text}</section>);
  if (t === 4) return (<section className="grid gap-4 py-14 md:grid-cols-3"><div className="gl rounded-3xl p-8 md:col-span-2">{text}</div><div className="gl flex items-center rounded-3xl p-6">{photo}</div><div className="gl rounded-3xl p-6"><b className="gt text-4xl">6</b><p className="mut mt-1">months of hands-on experience</p></div><div className="gl rounded-3xl p-6 md:col-span-2"><p className="mut">Services: SEO, video editing, social marketing, website development, freelancing and offline marketing.</p></div></section>);
  return (<section className="grid items-center gap-10 py-16 md:grid-cols-[1.3fr_1fr] md:py-24">{text}<div className="gl card relative rounded-3xl p-6 text-center">{photo}<a className="btn mt-6" href={wa}>WhatsApp me</a><p className="mut mt-3 text-sm">{SITE.city}, {SITE.district}</p></div></section>);
}

function Services({ t, limit }) {
  const list = limit ? SERVICES.slice(0, limit) : SERVICES;
  if (t === 5) return (<div className="flex flex-col gap-4">{list.map((s, i) => (<div key={s.t} className={`gl card rise d${(i % 4) + 1} flex flex-col gap-1 rounded-3xl p-6 md:flex-row md:items-center md:gap-8`}><h3 className="gt text-xl font-bold md:w-64">{s.t}</h3><p className="mut">{s.d}</p></div>))}</div>);
  const cols = t === 4 ? "md:grid-cols-3 auto-rows-fr" : "md:grid-cols-3";
  return (<div className={`grid gap-4 sm:grid-cols-2 ${cols}`}>{list.map((s, i) => (<div key={s.t} className={`gl card rise d${(i % 4) + 1} rounded-3xl p-6 ${t === 4 && i === 0 ? "md:col-span-2" : ""}`}><span className="gt text-sm font-bold">0{i + 1}</span><h3 className="mt-2 text-xl font-bold">{s.t}</h3><p className="mut mt-2 text-sm">{s.d}</p></div>))}</div>);
}

function ServiceDetail() {
  return (<div className="svcd grid gap-4 md:grid-cols-2">{SERV.items.map((s, i) => (<article key={s.t} className={`gl card rise d${(i % 4) + 1} rounded-3xl p-6`}><span className="gt text-sm font-bold">0{i + 1}</span><h3 className="mt-1 text-xl font-bold">{s.t}</h3><p className="mt-2 font-semibold">{s.lead}</p>{s.ps.map((x) => (<p key={x} className="mut mt-2 text-sm">{x}</p>))}{s.li.length > 0 && (<><p className="mt-3 text-sm font-semibold">{s.lh}</p><ul className="mut mt-1 list-disc pl-5 text-sm">{s.li.map((x) => (<li key={x}>{x}</li>))}</ul></>)}</article>))}</div>);
}
function Cta({ base }) {
  return (<section className="py-10"><div className="gl rise rounded-3xl p-8 text-center"><h2 className="text-3xl font-extrabold md:text-4xl">{CTA.h}</h2>{CTA.ps.map((x) => (<p key={x} className="mut mx-auto mt-3 max-w-2xl">{x}</p>))}<div className="mt-6 flex flex-wrap justify-center gap-3"><a className="btn" href={wa}>Chat on WhatsApp</a><Link className="gl rounded-full px-6 py-3 font-semibold" href={`${base}/services`}>View My Services</Link></div></div></section>);
}
const WORKS = [
  { t: "Kadhakoottam AI", kind: "YouTube channel", d: "An AI-cartoon channel I run: the branding, the thumbnails and the short and long videos.", href: "https://www.youtube.com/@aicartoonzz_edit" },
  { t: "hajiddg.kesug.com", kind: "Website + SEO", d: "My digital-marketing site on WordPress: custom theme, on-page SEO and schema markup.", href: "https://hajiddg.kesug.com/" },
  { t: "Clippsroom", kind: "YouTube channel", d: "A clips channel for gaming and football edits: hooks, colour grade and pacing.", href: "https://www.youtube.com/@clippsroomgamin" },
  { t: "This portfolio", kind: "Design + build", d: "The site you are on: Next.js, custom motion and a particle hero.", href: "https://hajidt.futurinx.com/" },
];

function Works() {
  return (<section className="py-10"><Head k="Latest work">Things I have made</Head><div className="grid gap-4 sm:grid-cols-2">{WORKS.map((w, i) => (<a key={w.t} href={w.href} target="_blank" rel="noreferrer" className={`gl card rise d${(i % 4) + 1} flex flex-col rounded-3xl p-6`}><span className="gt text-sm font-bold">{w.kind}</span><h3 className="mt-1 text-2xl font-extrabold">{w.t}</h3><p className="mut mt-2 text-sm">{w.d}</p><span className="gt mt-4 text-sm font-semibold">Visit &rarr;</span></a>))}</div></section>);
}

function HomeBody({ base, faq }) {
  return (<>
    <section className="py-10"><Head k="Introduction">{INTRO.h}</Head><div className="gl rise rounded-3xl p-6 md:p-8">{INTRO.ps.map((x) => (<p key={x} className="mut mb-3 last:mb-0">{x}</p>))}<a className="btn mt-5" href={wa}>{INTRO.btn}</a></div></section>
    <Works />
    <section className="py-10"><Head k={SERV.k}>{SERV.h}</Head><p className="mut rise mb-6 max-w-3xl">{SERV.p}</p><ServiceDetail /></section>
    <section className="py-10"><Head k={TOOLS.k}>{TOOLS.h}</Head><div className="toolgrid">{TOOLS.items.map((x, i) => (<div key={x} className={`tcell rise d${(i % 4) + 1}`}>{x}</div>))}</div></section>
    <section className="py-10"><Head k={SKILLS.k}>{SKILLS.h}</Head><div className="skillrows">{SKILLS.items.map((x, i) => (<div key={x} className="srow rise"><span className="srow-n">{String(i + 1).padStart(2, "0")}</span><span className="srow-t">{x}</span><span className="srow-a" aria-hidden="true">&rarr;</span></div>))}</div></section>
    <section className="py-10"><Head k={WHY.k}>{WHY.h}</Head>{WHY.ps.map((x) => (<p key={x} className="mut mb-2 max-w-3xl">{x}</p>))}<div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3">{WHY.items.map(([h, d], i) => (<div key={h} className={`gl card rise d${(i % 4) + 1} rounded-3xl p-6`}><h3 className="font-bold">{h}</h3><p className="mut mt-2 text-sm">{d}</p></div>))}</div></section>
    <section className="py-10"><Head k={WHO.k}>{WHO.h}</Head><p className="mut mb-3 max-w-3xl">{WHO.p}</p><p className="mb-2 font-semibold">{WHO.lh}</p><ul className="grid gap-2 sm:grid-cols-2">{WHO.li.map((x) => (<li key={x} className="gl rise rounded-2xl px-4 py-3 text-sm">{x}</li>))}</ul><p className="mut mt-4 max-w-3xl">{WHO.end}</p></section>
    <section className="py-10"><Head k={PROCESS.k}>{PROCESS.h}</Head><ol className="grid gap-4 md:grid-cols-5">{PROCESS.steps.map(([h, d], i) => (<li key={h} className={`gl card rise d${(i % 4) + 1} rounded-3xl p-5`}><span className="gt text-sm font-bold">Step {i + 1}</span><h3 className="mt-1 font-bold">{h}</h3><p className="mut mt-2 text-sm">{d}</p></li>))}</ol></section>
    <section className="py-10"><div className="gl rise rounded-3xl p-6 md:p-8"><h2 className="text-2xl font-extrabold md:text-3xl">{LOCAL.h}</h2>{LOCAL.ps.map((x) => (<p key={x} className="mut mt-3">{x}</p>))}</div></section>
    <section className="py-10"><Head k="FAQ">Frequently Asked Questions</Head><div className="flex flex-col gap-3">{faq.map((f) => (<details key={f.q} className="gl rounded-2xl p-4"><summary className="font-semibold">{f.q}</summary><p className="mut mt-2 text-sm">{f.a}</p></details>))}</div></section>
    <Cta base={base} />
  </>);
}

function Head({ k, children, h1 }) {
  const H = h1 ? "h1" : "h2";
  return (<div className="rise mb-8"><p className="gt text-sm font-bold uppercase tracking-widest">{k}</p><H className="mt-2 text-3xl font-extrabold md:text-4xl">{children}</H></div>);
}

export default async function Page({ params }) {
  const { theme, slug } = await params;
  const t = Number(theme);
  const p = (slug && slug[0]) || "";
  if (!THEMES[t] || !PAGES.includes(p) || (slug && slug.length > 1)) notFound();
  const base = t === PRIMARY ? "" : `/t/${t}`;
  const ID = { biz: `${SITE.url}/#business`, person: `${SITE.url}/#person`, site: `${SITE.url}/#website` };
  const crumbs = p ? [{ "@type": "ListItem", position: 1, name: "Home", item: SITE.url }, { "@type": "ListItem", position: 2, name: LABEL[p], item: `${SITE.url}/${p}` }] : null;
  const ld = [
    { "@context": "https://schema.org", "@type": "ProfessionalService", "@id": ID.biz, name: `${SITE.name} - Freelance Digital Marketer`, url: SITE.url, image: `${SITE.url}/hajid.jpg`, logo: `${SITE.url}/hajid.jpg`, telephone: `+${SITE.whatsapp}`, email: SITE.email, description: `Freelance digital marketer in ${SITE.city}, ${SITE.district}: SEO, social media marketing, video editing, website development and offline marketing.`, areaServed: [{ "@type": "City", name: SITE.city }, { "@type": "AdministrativeArea", name: SITE.district }], address: { "@type": "PostalAddress", addressLocality: SITE.city, addressRegion: "Kerala", addressCountry: "IN" }, serviceType: SERVICES.map((s) => s.t), knowsAbout: ["SEO", "Local SEO", "Social media marketing", "Google Ads", "Website development", "Video editing"], founder: { "@id": ID.person }, sameAs: ["https://www.instagram.com/hajideeeh"], contactPoint: { "@type": "ContactPoint", telephone: `+${SITE.whatsapp}`, email: SITE.email, contactType: "customer service", availableLanguage: ["English", "Malayalam"] } },
    { "@context": "https://schema.org", "@type": "Person", "@id": ID.person, name: SITE.name, jobTitle: "Freelance Digital Marketer", url: SITE.url, image: `${SITE.url}/hajid.jpg`, email: SITE.email, telephone: `+${SITE.whatsapp}`, sameAs: ["https://www.instagram.com/hajideeeh"], worksFor: { "@id": ID.biz }, homeLocation: { "@type": "Place", name: `${SITE.city}, ${SITE.district}, Kerala` } },
    { "@context": "https://schema.org", "@type": "WebSite", "@id": ID.site, url: SITE.url, name: `${SITE.name} | Freelance Digital Marketer in ${SITE.city}`, inLanguage: "en-IN", publisher: { "@id": ID.biz } },
    ...(crumbs ? [{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: crumbs }] : []),
    ...(p === "contact" || p === "" ? [{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: (p === "" ? FAQ.slice(0, 6) : FAQ).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }] : []),
  ];
  return (
    <div className="tp" data-t={t}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <header className={t === PRIMARY ? "hdr3" : "gl sticky top-3 z-20 mx-3 mt-3 flex max-w-5xl items-center justify-between rounded-full px-4 py-2.5 sm:mx-auto sm:px-5"}>
        <Link href={base || "/"} className="gt flex items-center gap-2 whitespace-nowrap text-base font-extrabold sm:text-lg">{t === PRIMARY && <span className="hd-logo" aria-hidden="true" />}{SITE.name}</Link>
        <div className="flex items-center gap-2"><nav className="hidden gap-1 sm:flex">{PAGES.map((x, i) => (<Link key={x} href={x ? `${base}/${x}` : base || "/"} className={`nl ${x === p ? "on" : ""}`}>{t === PRIMARY && <span className="nl-n">{String(i + 1).padStart(2, "0")}</span>}{LABEL[x]}</Link>))}</nav>
        <details className="relative sm:hidden"><summary className="gl rounded-full px-4 py-1.5 text-sm">Menu</summary><div className="gl absolute right-0 top-11 flex w-44 flex-col rounded-2xl p-2">{PAGES.map((x) => (<Link key={x} href={x ? `${base}/${x}` : base || "/"} className="nl py-2">{LABEL[x]}</Link>))}</div></details></div>
      </header>
      <main className="mx-auto max-w-5xl px-5 pb-16">
        {p === "" && (<><Hero t={t} /><HomeBody base={base} faq={FAQ.slice(0, 6)} /></>)}
        {p === "services" && (<section className="py-14"><Head h1 k="Services">What I do best</Head><p className="mut rise mb-6 max-w-3xl">{SERV.p}</p><ServiceDetail /><Cta base={base} /></section>)}
        {p === "about" && (<section className="grid items-center gap-10 py-14 md:grid-cols-[1fr_1.4fr]"><div className="rise relative mx-auto w-56 md:w-72"><Image src="/hajid.jpg" alt={SITE.name} width={600} height={600} className="ph aspect-square w-full rounded-full object-cover" /></div><div className="rise d2"><Head h1 k="About me">{PG.about.h}</Head>{PG.about.ps.map((x, i) => (<p key={i} className={`mut ${i === 0 ? "text-lg" : "mt-4"}`}>{x}</p>))}<a className="btn mt-6" href={wa}>{PG.about.btn}</a></div></section>)}
        {p === "blog" && (<section className="py-14"><Head h1 k="Blog">Notes, experiments and things I learn</Head>{getPosts().length === 0 ? (<p className="mut">New posts are coming soon.</p>) : (<div className="blogg grid gap-4 md:grid-cols-2">{getPosts().map((post, n) => (<article key={post.slug} className={`gl card rise d${(n % 3) + 1} rounded-3xl p-6`}>{post.date && <p className="mut text-sm">{fmtDate(post.date)}</p>}<h3 className="mt-1 text-xl font-bold">{post.title}</h3>{post.excerpt && <p className="mut mt-2 text-sm">{post.excerpt}</p>}{post.body && (<details className="mt-3"><summary className="gt cursor-pointer font-semibold">Read the post</summary><div className="mut mt-3 space-y-3">{post.body.split(/\n\s*\n/).map((para, i) => (<p key={i}>{para}</p>))}</div></details>)}</article>))}</div>)}</section>)}
        {p === "contact" && (<section className="py-14"><Head h1 k="Contact">{PG.contact.h}</Head><div className="grid gap-4 md:grid-cols-2"><div className="gl card rise d1 rounded-3xl p-6"><h3 className="font-bold">{PG.contact.wa_title}</h3><p className="mut mt-2">+91 77364 60793</p><a className="btn mt-5" href={wa}>{PG.contact.wa_btn}</a></div><div className="gl card rise d2 rounded-3xl p-6"><h3 className="font-bold">{PG.contact.mail_title}</h3><p className="mut mt-2">{SITE.email}</p><a className="btn mt-5" href={`mailto:${SITE.email}`}>{PG.contact.mail_btn}</a></div></div><div className="mt-10"><Head k="FAQ">{PG.contact.faq_h}</Head><div className="flex flex-col gap-3">{FAQ.map((f) => (<details key={f.q} className="gl rounded-2xl p-4"><summary className="font-semibold">{f.q}</summary><p className="mut mt-2 text-sm">{f.a}</p></details>))}</div></div></section>)}
      </main>
      <footer className="mx-auto max-w-5xl px-5 pb-10">{t === PRIMARY && (<div className="footbig rise"><a href={wa}>Have a project in mind?<br />Let&apos;s make it happen.</a></div>)}<div className="gl grid gap-6 rounded-3xl p-6 text-sm md:grid-cols-3"><div><b className="gt text-lg">{FOOT.brand}</b><p className="mut mt-2">{FOOT.line}</p><p className="mut mt-2">{FOOT.tag}</p></div><div><b>Quick Links</b><div className="mut mt-2 flex flex-col gap-1">{PAGES.map((x) => (<Link key={x} href={x ? `${base}/${x}` : base || "/"}>{LABEL[x]}</Link>))}</div></div><div><b>Service Areas</b><p className="mut mt-2">{FOOT.areas}</p><b className="mt-4 block">Contact</b><div className="mut mt-2 flex flex-col gap-1"><a href={wa}>WhatsApp</a><a href={`mailto:${SITE.email}`}>Email</a><a href="https://www.instagram.com/hajideeeh" target="_blank" rel="noopener noreferrer">Instagram</a></div></div></div><p className="mut mt-4 text-center text-xs">{FOOT.copy}{t !== PRIMARY && ` Template ${t}: ${THEMES[t]}`}</p></footer>
    </div>
  );
}

