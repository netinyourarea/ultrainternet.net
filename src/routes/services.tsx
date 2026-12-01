import { useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { PHONE_HREF } from "@/lib/site-config";
import { ArrowRight, Baby, Check, Film, Globe, Headphones, Lock, Newspaper, Music, Router, ShieldCheck, Trophy, Tv, Wifi, Wrench, Zap } from "lucide-react";

import { ContactCta, PageIntro, SectionKicker, pageHead } from "@/components/site-layout";
import technicianImage from "@/assets/dch-home-technician.jpg";
import internetImage from "@/assets/dch-home-internet.jpg";
import tvImage from "@/assets/dch-home-tv.jpg";

export const Route = createFileRoute("/services")({
  head: () =>
    pageHead(
      "Broadband, Cable TV & Bundles | Ultra Internet",
      "Compare Ultra Internet fibre broadband tiers, digital cable channel packages, bundle discounts and included hardware.",
    ),
  component: ServicesPage,
});

const tabs = [
  { id: "broadband", label: "Broadband" },
  { id: "tv", label: "Cable TV" },
  { id: "bundles", label: "Bundles" },
  { id: "hardware", label: "Hardware" },
] as const;
type TabId = (typeof tabs)[number]["id"];

const broadband = [
  { name: "Everyday", speed: "100", unit: "Mbps", features: ["Up to 8 devices", "HD streaming", "Wi-Fi router included"], featured: false },
  { name: "Family", speed: "300", unit: "Mbps", features: ["Up to 20 devices", "Multiple 4K streams", "Wi-Fi router included"], featured: true },
  { name: "Gigabit", speed: "1", unit: "Gbps", features: ["Unlimited devices", "Fastest fibre tier", "Priority support"], featured: false },
];

const tv = [
  { name: "Essential", channels: "80+", features: ["News and entertainment", "Kids channels", "Set-top box included"], featured: false },
  { name: "Plus", channels: "150+", features: ["Adds sport and movies", "HD channels", "Set-top box included"], featured: true },
  { name: "Premier", channels: "200+", features: ["Every Plus channel", "Premium movies and sport", "Extra set-top box"], featured: false },
];

const bundles = [
  { name: "Starter bundle", parts: "Everyday 100 Mbps + Essential TV", featured: false },
  { name: "Family bundle", parts: "Family 300 Mbps + Plus TV", featured: true },
  { name: "Ultimate bundle", parts: "Gigabit + Premier TV", featured: false },
];

const hardware = [
  { title: "Wi-Fi router", spec: "Dual-band Wi-Fi, gigabit Ethernet ports, WPA3 security.", icon: Router },
  { title: "Set-top box", spec: "HD digital cable receiver with programme guide and pause/record support.", icon: Tv },
  { title: "Fibre terminal", spec: "Professionally installed wall unit connecting your home to the network.", icon: Router },
];

const comparison = [
  ["Download speed", "100 Mbps", "300 Mbps", "1 Gbps"],
  ["Recommended devices", "Up to 8", "Up to 20", "Unlimited"],
  ["4K streaming", "1 stream", "Multiple", "Many"],
  ["Wi-Fi router", "Included", "Included", "Premium router"],
  ["Cable TV bundle", "Optional", "Optional", "Optional"],
  ["Support", "Standard", "Standard", "Priority"],
];

const genres = [
  { icon: Trophy, title: "Sport", text: "Football, cricket, tennis and more, live and in HD." },
  { icon: Film, title: "Movies", text: "New releases, classics and family favourites." },
  { icon: Newspaper, title: "News", text: "Local, national and international coverage." },
  { icon: Baby, title: "Kids", text: "Age-appropriate shows and learning channels." },
  { icon: Music, title: "Music", text: "Concerts, countdowns and live sessions." },
  { icon: Globe, title: "World & documentaries", text: "Nature, history and culture from around the globe." },
];

const addons = [
  { icon: Wifi, title: "Mesh Wi-Fi", text: "Extra units for large homes and hard-to-reach rooms." },
  { icon: Lock, title: "Network security", text: "Parental controls and threat protection for every device." },
  { icon: Tv, title: "Extra set-top box", text: "Add cable TV to more rooms around the house." },
  { icon: Zap, title: "Static IP", text: "A fixed address for home offices and remote access." },
  { icon: Headphones, title: "Priority support", text: "Faster response times when you need help most." },
  { icon: Wrench, title: "Wiring and relocation", text: "Move or extend your connection points." },
];

const installSteps = [
  { title: "Address confirmed", text: "We check coverage and agree your plan." },
  { title: "Visit booked", text: "Pick a time that suits you." },
  { title: "Hardware fitted", text: "Terminal, router and set-top boxes installed." },
  { title: "Tested and explained", text: "Speed checks in every room, plus a quick walkthrough." },
];

function ServicesPage() {
  const [active, setActive] = useState<TabId>("broadband");

  return (
    <>
      <section className="services-intro site-container">
        <PageIntro
          eyebrow="Services / Broadband + TV"
          title={<>Pick your speed.<br />Pick your channels.</>}
          description="Compare tiers, build a bundle and see what hardware is included. Prices and availability are confirmed for your address."
        />
      </section>

      <section className="site-container dch-catalog">
        <div className="dch-tabs" role="tablist" aria-label="Service catalogue">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={active === t.id}
              aria-controls="catalog-panel"
              className={active === t.id ? "is-active" : ""}
              onClick={() => setActive(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div role="tabpanel" id="catalog-panel" aria-labelledby={`tab-${active}`} className="dch-tabpanel">
          {active === "broadband" && (
            <div className="dch-tier-grid">
              {broadband.map((p) => (
                <article key={p.name} className={`dch-tier ${p.featured ? "is-featured" : ""}`}>
                  {p.featured && <span className="dch-pill">Most popular</span>}
                  <h3>{p.name}</h3>
                  <div className="dch-tier-speed"><strong>{p.speed}</strong><span>{p.unit}</span></div>
                  <ul>{p.features.map((f) => <li key={f}><Check aria-hidden="true" />{f}</li>)}</ul>
                  <a href={PHONE_HREF} className="text-arrow">Check availability <ArrowRight aria-hidden="true" /></a>
                </article>
              ))}
            </div>
          )}
          {active === "tv" && (
            <div className="dch-tier-grid">
              {tv.map((p) => (
                <article key={p.name} className={`dch-tier ${p.featured ? "is-featured" : ""}`}>
                  {p.featured && <span className="dch-pill">Most popular</span>}
                  <h3>{p.name}</h3>
                  <div className="dch-tier-speed"><strong>{p.channels}</strong><span>channels</span></div>
                  <ul>{p.features.map((f) => <li key={f}><Check aria-hidden="true" />{f}</li>)}</ul>
                  <a href={PHONE_HREF} className="text-arrow">Ask about this package <ArrowRight aria-hidden="true" /></a>
                </article>
              ))}
            </div>
          )}
          {active === "bundles" && (
            <div className="dch-tier-grid">
              {bundles.map((p) => (
                <article key={p.name} className={`dch-tier ${p.featured ? "is-featured" : ""}`}>
                  {p.featured && <span className="dch-pill">Best value</span>}
                  <h3>{p.name}</h3>
                  <p className="dch-bundle-parts">{p.parts}</p>
                  <p className="dch-save">Bundle discount applies</p>
                  <a href={PHONE_HREF} className="text-arrow">Get bundle pricing <ArrowRight aria-hidden="true" /></a>
                </article>
              ))}
            </div>
          )}
          {active === "hardware" && (
            <div className="dch-tier-grid">
              {hardware.map((h) => (
                <article key={h.title} className="dch-tier">
                  <h.icon aria-hidden="true" />
                  <h3>{h.title}</h3>
                  <p>{h.spec}</p>
                </article>
              ))}
            </div>
          )}
        </div>
        <p className="dch-disclaimer">Speeds, channel line-ups and bundle pricing vary by area and are confirmed before you order.</p>
      </section>

      <section className="site-container dch-compare">
        <div className="dch-section-head">
          <SectionKicker>Compare plans</SectionKicker>
          <h2>See what each tier includes.</h2>
        </div>
        <div className="dch-table-wrap">
          <table className="dch-table">
            <thead>
              <tr><th scope="col">Feature</th><th scope="col">Everyday</th><th scope="col" className="is-hot">Family</th><th scope="col">Gigabit</th></tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row[0]}>
                  <th scope="row">{row[0]}</th>
                  <td>{row[1]}</td><td className="is-hot">{row[2]}</td><td>{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="dch-channels-band">
        <div className="site-container">
          <div className="dch-section-head">
            <SectionKicker>Channel line-up</SectionKicker>
            <h2>Every kind of viewing, covered.</h2>
          </div>
          <div className="dch-genre-grid">
            {genres.map((g) => (
              <article key={g.title} className="dch-genre glass-dark">
                <g.icon aria-hidden="true" />
                <h3>{g.title}</h3>
                <p>{g.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="site-container dch-addons">
        <div className="dch-section-head">
          <SectionKicker>Add-ons</SectionKicker>
          <h2>Tailor your connection.</h2>
        </div>
        <div className="dch-addon-grid">
          {addons.map((a) => (
            <article key={a.title} className="dch-addon">
              <span><a.icon aria-hidden="true" /></span>
              <div><h3>{a.title}</h3><p>{a.text}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="site-container dch-install">
        <div className="dch-install-copy">
          <SectionKicker>Installation</SectionKicker>
          <h2>From order to online, hassle free.</h2>
          <p>Our technicians handle everything, from the wall socket to the last Wi-Fi test.</p>
          <ol className="dch-timeline">
            {installSteps.map((s) => (
              <li key={s.title}><b>{s.title}</b><span>{s.text}</span></li>
            ))}
          </ol>
        </div>
        <figure className="dch-install-img">
          <img src={technicianImage} alt="A technician helping a homeowner set up broadband" loading="lazy" />
          <figcaption className="dch-pill"><ShieldCheck aria-hidden="true" /> Professional install</figcaption>
        </figure>
      </section>

      <section className="site-container dch-visuals">
        <figure><img src={internetImage} alt="A Wi-Fi router ready to connect a home office" loading="lazy" /><figcaption>Fibre broadband</figcaption></figure>
        <figure><img src={tvImage} alt="Family and friends sharing a live football match on television" loading="lazy" /><figcaption>Digital cable TV</figcaption></figure>
      </section>

      <ContactCta title="Not sure which plan fits? Call us." description="Talk to a real agent for guidance on the right speed and channel package, or to fix a problem with your current service." />
    </>
  );
}
