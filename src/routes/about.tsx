import { Link, createFileRoute } from "@tanstack/react-router";
import { PHONE_HREF } from "@/lib/site-config";
import { ArrowRight, Eye, HeartHandshake, MapPin, ShieldCheck, Users, Wrench } from "lucide-react";

import { ContactCta, SectionKicker, pageHead } from "@/components/site-layout";
import { NetworkDiagram } from "@/components/network-diagram";
import technicianImage from "@/assets/dch-home-technician.jpg";
import livingImage from "@/assets/dch-home-living.jpg";
import internetImage from "@/assets/dch-home-internet.jpg";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About Ultra Internet | Local Fibre & Cable Network",
      "Learn about Ultra Internet: our story, network reliability, infrastructure and commitment to local service.",
    ),
  component: AboutPage,
});

const metrics = [
  { value: "99.9%", label: "Target network uptime" },
  { value: "24/7", label: "Network monitoring" },
  { value: "48h", label: "Typical install window" },
  { value: "1 Gbps", label: "Top fibre speed" },
];

const timeline = [
  { year: "Step 1", title: "One simple idea", text: "Homes should not need separate providers for internet and television." },
  { year: "Step 2", title: "Building the network", text: "Fibre backbone links joined with cable distribution to neighbourhoods." },
  { year: "Step 3", title: "Growing with the community", text: "More streets, more channels and faster tiers, always with local support." },
  { year: "Today", title: "One hub for home connection", text: "Broadband, cable TV and a team that answers the phone." },
];

const values = [
  { icon: HeartHandshake, title: "Customers first", text: "Plain answers, honest availability and no surprises." },
  { icon: ShieldCheck, title: "Dependable by design", text: "Redundant routes and proactive monitoring keep you online." },
  { icon: Eye, title: "Transparent", text: "Speeds, channels and terms confirmed before you decide." },
  { icon: Users, title: "Local people", text: "Technicians and support staff who serve your community." },
];

const team = [
  { icon: Wrench, title: "Field engineers", text: "Fit, test and maintain connections across the network." },
  { icon: ShieldCheck, title: "Network operations", text: "Monitor performance around the clock." },
  { icon: Users, title: "Customer care", text: "Real people to help with plans, billing and faults." },
];

function AboutPage() {
  return (
    <>
      <section className="dch-about-hero">
        <img src={livingImage} alt="A family relaxing together in front of the television" />
        <div className="dch-about-hero-shade" />
        <div className="site-container dch-about-hero-inner">
          <span className="dch-pill">About us</span>
          <h1>A local network with a human touch.</h1>
          <p>Ultra Internet brings fibre broadband and digital cable TV together, installed and supported by people who know your neighbourhood.</p>
        </div>
      </section>

      <section className="site-container dch-metrics dch-metrics-overlap" aria-label="Network reliability">
        {metrics.map((m) => (
          <div key={m.label} className="dch-metric glass-dark"><strong>{m.value}</strong><span>{m.label}</span></div>
        ))}
        <p className="dch-disclaimer">Figures are targets and examples; replace with your verified network statistics.</p>
      </section>

      <section className="site-container dch-story">
        <div className="dch-story-copy">
          <SectionKicker>Our story</SectionKicker>
          <h2>Built to make connection simple.</h2>
          <p>We started with a straightforward idea and built a network, and a team, around it. Today Ultra Internet combines broadband and television into one clear service.</p>
        </div>
        <ol className="dch-story-line">
          {timeline.map((t) => (
            <li key={t.title}><span>{t.year}</span><h3>{t.title}</h3><p>{t.text}</p></li>
          ))}
        </ol>
      </section>

      <section className="dch-values-band">
        <div className="site-container">
          <div className="dch-section-head">
            <SectionKicker>What we stand for</SectionKicker>
            <h2>Four promises we keep.</h2>
          </div>
          <div className="dch-values-grid">
            {values.map((v) => (
              <article key={v.title}><v.icon aria-hidden="true" /><h3>{v.title}</h3><p>{v.text}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="site-container dch-infra">
        <div className="dch-infra-diagram glass-dark"><NetworkDiagram /></div>
        <div>
          <SectionKicker>Infrastructure</SectionKicker>
          <h2>A hybrid network engineered for reliability.</h2>
          <p>Fibre backbone links carry traffic from our core to street cabinets. From there, broadband and cable TV reach your home over one connection, monitored around the clock.</p>
          <img src={internetImage} alt="A home router providing Wi-Fi" loading="lazy" />
        </div>
      </section>

      <section className="site-container dch-team">
        <div className="dch-team-photo">
          <img src={technicianImage} alt="A broadband technician helping a homeowner with their connection" loading="lazy" />
        </div>
        <div className="dch-team-copy">
          <SectionKicker>Our local commitment</SectionKicker>
          <h2>Support that lives where you do.</h2>
          <div className="dch-team-list">
            {team.map((t) => (
              <article key={t.title}><t.icon aria-hidden="true" /><div><h3>{t.title}</h3><p>{t.text}</p></div></article>
            ))}
          </div>
          <p className="dch-coverage"><MapPin aria-hidden="true" /> Not sure we cover you? <a href={PHONE_HREF}>Check your address <ArrowRight aria-hidden="true" /></a></p>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
