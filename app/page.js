import { SITE, SERVICES } from "../lib/site";
const wa = SITE.whatsapp ? `https://wa.me/${SITE.whatsapp}` : "#contact";
export default function Home() {
  const ld = {
    "@context": "https://schema.org", "@type": "ProfessionalService",
    name: `${SITE.name} - Freelance Digital Marketing`, url: SITE.url,
    areaServed: [SITE.city, SITE.district],
    address: { "@type": "PostalAddress", addressLocality: SITE.city, addressRegion: "Kerala", addressCountry: "IN" },
    serviceType: SERVICES.map((s) => s.t),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <header className="nav"><b>{SITE.name}</b>
        <nav><a href="#about">About</a><a href="#services">Services</a><a href="#contact">Contact</a></nav>
      </header>
      <main>
        <section className="hero">
          <p className="tag">{SITE.city}, {SITE.district}</p>
          <h1>Freelance Digital Marketing in {SITE.city}</h1>
          <p className="lead">I help local businesses get found on Google, reach more customers on social media, and turn attention into enquiries.</p>
          <a className="btn" href={wa}>Get a free consultation</a>
        </section>
        <section id="about">
          <h2>About Me</h2>
          <div className="about"><img src="/hajid.jpg" alt="Muhammed Hajid, freelance digital marketer in Perinthalmanna" width="180" height="180" /><div><p>I am {SITE.name}, a freelance digital marketer based in {SITE.city}, with 6 months of hands-on experience in SEO, social media marketing, video editing and website development.</p><p>I work with local businesses around Malappuram district who want steady online growth.</p></div></div>
        </section>
        <section id="services">
          <h2>Services</h2>
          <div className="grid">
            {SERVICES.map((s) => (<article key={s.t}><h3>{s.t}</h3><p>{s.d}</p></article>))}
          </div>
        </section>
        <section id="contact">
          <h2>Let's talk</h2>
          <p>Tell me about your business and goals. I will reply with a simple plan.</p>
          {SITE.whatsapp && <a className="btn" href={wa}>Chat on WhatsApp</a>}
          {SITE.email && <p><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>}
        </section>
      </main>
      <footer>© {new Date().getFullYear()} {SITE.name} · Digital marketing in {SITE.city}, {SITE.district}</footer>
    </>
  );
}
