import Image from "next/image";
import { SITE, SERVICES, FAQ } from "../lib/site";
const wa = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent("Hi Hajid, I found your website and need help with digital marketing.")}`;
const icons = ["🔎", "📱", "🎬", "💻", "📢", "🤝"];
export default function Home() {
  const ld = [
    { "@context": "https://schema.org", "@type": "ProfessionalService", name: `${SITE.name} - Freelance Digital Marketing`, url: SITE.url, image: `${SITE.url}/hajid.jpg`, telephone: `+${SITE.whatsapp}`, email: SITE.email,
      areaServed: [SITE.city, SITE.district], address: { "@type": "PostalAddress", addressLocality: SITE.city, addressRegion: "Kerala", addressCountry: "IN" }, serviceType: SERVICES.map((s) => s.t) },
    { "@context": "https://schema.org", "@type": "Person", name: SITE.name, jobTitle: "Freelance Digital Marketer", url: SITE.url, image: `${SITE.url}/hajid.jpg`, homeLocation: { "@type": "Place", name: `${SITE.city}, ${SITE.district}, Kerala` } },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <header className="sticky top-3 z-20 mx-auto mt-3 flex max-w-5xl items-center justify-between rounded-full glass px-5 py-3">
        <b className="grad-text text-lg">{SITE.name}</b>
        <nav className="flex gap-5 text-sm text-white/80"><a href="#about">About</a><a href="#services">Services</a><a href="#faq">FAQ</a><a href="#contact">Contact</a></nav>
      </header>
      <main className="mx-auto max-w-5xl px-5">
        <section className="grid items-center gap-10 py-16 md:grid-cols-[1.3fr_1fr] md:py-24">
          <div>
            <p className="mb-3 inline-block rounded-full glass px-4 py-1 text-sm text-indigo-200">📍 {SITE.city}, {SITE.district}</p>
            <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">Freelance <span className="grad-text">Digital Marketing</span> in {SITE.city}</h1>
            <p className="mt-5 max-w-xl text-lg text-white/75">I help local businesses get found on Google, grow on social media and turn visitors into customers.</p>
            <a className="glow-btn mt-8 inline-block rounded-full px-7 py-3 font-semibold text-white" href={wa}>Chat on WhatsApp</a>
          </div>
          <div className="mx-auto"><Image src="/hajid.jpg" alt={`${SITE.name}, freelance digital marketer in ${SITE.city}`} width={320} height={320} priority className="ring-glow h-64 w-64 rounded-full object-cover md:h-80 md:w-80" /></div>
        </section>
        <section id="about" className="glass rounded-3xl p-8 md:p-10">
          <h2 className="text-3xl font-bold">About Me</h2>
          <p className="mt-4 text-white/80">I am {SITE.name}, a freelance digital marketer based in {SITE.city}, with <b>6 months</b> of hands-on experience in SEO, social media marketing, video editing and website development. I work with local businesses around Malappuram district who want steady online growth.</p>
        </section>
        <section id="services" className="py-16">
          <h2 className="text-3xl font-bold">Services</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <article key={s.t} className="glass card rounded-2xl p-6"><div className="text-3xl">{icons[i]}</div><h3 className="mt-3 text-xl font-semibold">{s.t}</h3><p className="mt-2 text-sm text-white/70">{s.d}</p></article>
            ))}
          </div>
        </section>
        <section id="faq" className="pb-16">
          <h2 className="text-3xl font-bold">Questions</h2>
          <div className="mt-6 space-y-3">
            {FAQ.map((f) => (<details key={f.q} className="glass rounded-2xl p-5"><summary className="cursor-pointer font-semibold">{f.q}</summary><p className="mt-3 text-white/75">{f.a}</p></details>))}
          </div>
        </section>
        <section id="contact" className="glass mb-16 rounded-3xl p-8 text-center md:p-12">
          <h2 className="text-3xl font-bold">Let's grow your business</h2>
          <p className="mt-3 text-white/75">Tell me about your business. I will reply with a simple plan.</p>
          <a className="glow-btn mt-6 inline-block rounded-full px-7 py-3 font-semibold text-white" href={wa}>Message on WhatsApp</a>
          <p className="mt-4"><a className="text-indigo-200 underline" href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
        </section>
      </main>
      <footer className="mx-auto max-w-5xl px-5 pb-10 text-center text-sm text-white/50">© {new Date().getFullYear()} {SITE.name} · Digital marketing in {SITE.city}, {SITE.district}, Kerala</footer>
    </>
  );
}
