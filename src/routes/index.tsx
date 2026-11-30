import { useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Check, Film, Gauge, MapPin, Music, Newspaper, Phone, Radio, Settings, ShieldCheck, Star, Tv, Wifi, WifiOff, Wrench } from "lucide-react";

import { ContactCta, SectionKicker, pageHead } from "@/components/site-layout";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site-config";
import { NetworkDiagram } from "@/components/network-diagram";
import homeImage from "@/assets/dch-home-living.jpg";
import internetImage from "@/assets/dch-home-internet.jpg";
import tvImage from "@/assets/dch-home-tv.jpg";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Ultra Internet | Fibre Broadband & Digital Cable TV",
      "High-speed fibre broadband and digital cable TV bundles from Ultra Internet. Preview speeds, build a bundle and check availability for your address.",
    ),
  component: HomePage,
});

const speeds = [
  { mbps: 100, label: "Everyday", devices: "Up to 8 devices", note: "HD streaming, video calls and browsing for a small household." },
  { mbps: 300, label: "Family", devices: "Up to 20 devices", note: "Several 4K streams plus gaming and remote work at once." },
  { mbps: 600, label: "Power", devices: "Up to 40 devices", note: "Smart homes, creators and heavy cloud uploads." },
  { mbps: 1000, label: "Gigabit", devices: "Unlimited devices", note: "Our fastest fibre tier for the most demanding homes." },
] as const;

const categories = ["Live sport", "News", "Movies", "Kids", "Music", "Documentaries", "Lifestyle", "Local channels"];

const problems = [
  { icon: Gauge, title: "Slow internet", text: "Speeds below what you pay for? We will diagnose it." },
  { icon: WifiOff, title: "Outages", text: "No connection at all. Get status and a fix fast." },
  { icon: Settings, title: "Setup issues", text: "Router, Wi-Fi or a new device not connecting." },
  { icon: Tv, title: "Cable problems", text: "No signal, pixelation or missing channels." },
];

const steps = [
  { icon: MapPin, title: "Check your address", text: "Tell us where you live and we confirm what reaches your home." },
  { icon: Gauge, title: "Choose your plan", text: "Pick a speed, a channel package or a bundle that fits." },
  { icon: Wrench, title: "We install", text: "A technician fits the hardware and tests every room." },
  { icon: Tv, title: "Enjoy", text: "Stream, work and watch with a local team behind you." },
];

const reviews = [
  { name: "Customer A", area: "Your town", text: "Setup was quick and the picture quality on our TV is superb." },
  { name: "Customer B", area: "Your town", text: "Working from home is finally smooth. No more dropped calls." },
  { name: "Customer C", area: "Your town", text: "One bill for internet and TV, and support picks up the phone." },
];

function SpeedPreview() {
  const [index, setIndex] = useState(1);
  const [withTv, setWithTv] = useState(true);
  const tier = speeds[index]!;
  const pct = Math.round((tier.mbps / 1000) * 100);
  const speedLabel = tier.mbps >= 1000 ? "1 Gbps" : `${tier.mbps} Mbps`;

  return (
    <div className="dch-preview glass">
      <div className="dch-preview-head">
        <span className="dch-pill"><span className="utility-pip" /> Live bundle preview</span>
        <button
          type="button"
          role="switch"
          aria-checked={withTv}
          className={`dch-switch ${withTv ? "is-on" : ""}`}
          onClick={() => setWithTv((v) => !v)}
        >
          <span /> Add cable TV
        </button>
      </div>
      <div className="dch-speed-readout" aria-live="polite">
        <strong>{tier.mbps}</strong>
        <span>Mbps<small>{tier.label}</small></span>
      </div>
      <div className="dch-meter" role="presentation"><i style={{ width: `${pct}%` }} /></div>
      <div className="dch-tier-buttons" role="group" aria-label="Choose a speed">
        {speeds.map((s, i) => (
          <button key={s.mbps} type="button" aria-pressed={i === index} className={i === index ? "is-active" : ""} onClick={() => setIndex(i)}>
            {s.mbps >= 1000 ? "1 Gbps" : `${s.mbps}`}
          </button>
        ))}
      </div>
      <p className="dch-preview-note">{tier.devices}. {tier.note}</p>
      <ul className="dch-preview-list">
        <li><Check aria-hidden="true" /> Fibre broadband · {speedLabel}</li>
        <li className={withTv ? "" : "is-off"}><Check aria-hidden="true" /> {withTv ? "Digital cable TV with HD channels" : "Cable TV not included"}</li>
        <li><Check aria-hidden="true" /> Wi-Fi router and professional install</li>
      </ul>
      <a href={PHONE_HREF} className="dch-btn dch-btn-accent"><Phone aria-hidden="true" /> Call to order this bundle</a>
    </div>
  );
}

function HomePage() {
  return (
    <>
      <section className="dch-hero">
        <img className="dch-hero-image" src={homeImage} alt="A family enjoying a programme together at home" />
        <div className="dch-hero-overlay" />
        <div className="site-container dch-hero-grid">
          <div className="dch-hero-copy">
            <span className="dch-pill"><Radio aria-hidden="true" /> Support agents ready to take your call</span>
            <h1>Internet or cable down?<br /><span>Call now. We fix it.</span></h1>
            <p>Call for guidance and support with slow internet, outages, setup issues and cable problems. Talk to a real agent, no forms.</p>
            <div className="dch-hero-actions">
              <a href={PHONE_HREF} className="dch-btn dch-btn-accent"><Phone aria-hidden="true" /> Call support: {PHONE_DISPLAY}</a>
              <Link to="/services" className="dch-btn dch-btn-ghost">Explore plans</Link>
            </div>
            <dl className="dch-hero-stats">
              <div><dt>Support</dt><dd>Real agents</dd></div>
              <div><dt>Forms</dt><dd>None</dd></div>
              <div><dt>Speeds up to</dt><dd>1 Gbps</dd></div>
            </dl>
          </div>
          <SpeedPreview />
        </div>
      </section>

      <section className="site-container dch-fix">
        <div className="dch-fix-head">
          <SectionKicker>We fix it</SectionKicker>
          <h2>Contact us to fix the problem.</h2>
          <p>Call now for guidance and support. Our agents walk you through the fix or arrange a technician.</p>
          <a href={PHONE_HREF} className="dch-btn dch-btn-primary"><Phone aria-hidden="true" /> Call {PHONE_DISPLAY}</a>
        </div>
        <ul className="dch-fix-grid">
          {problems.map((p) => (
            <li key={p.title}><p.icon aria-hidden="true" /><div><h3>{p.title}</h3><span>{p.text}</span></div></li>
          ))}
        </ul>
      </section>

      <div className="dch-ticker" aria-label="Channel categories">
        <div className="dch-ticker-track">
          {[...categories, ...categories].map((c, i) => (
            <span key={`${c}-${i}`}><i />{c}</span>
          ))}
        </div>
      </div>

      <section className="site-container dch-perks">
        <div className="dch-perks-lead">
          <SectionKicker>Network perks</SectionKicker>
          <h2>Built on fibre. Backed by cable.</h2>
          <p>A hybrid network means fast, steady speeds for broadband and crisp digital pictures for TV, without juggling providers.</p>
          <img src={internetImage} alt="A home Wi-Fi router on a shelf in a bright home office" loading="lazy" />
        </div>
        <div className="dch-perk-stack">
          <article className="dch-perk dch-perk-wide">
            <Gauge aria-hidden="true" />
            <div><h3>Speeds for the whole household</h3><p>Fast downloads and uploads for calls, cloud backups and streaming at once.</p></div>
            <span className="dch-big-number">1<small>Gbps</small></span>
          </article>
          <article className="dch-perk">
            <Tv aria-hidden="true" />
            <h3>Digital cable TV</h3>
            <p>News, sport, movies and kids channels in HD, with a set-top box included.</p>
          </article>
          <article className="dch-perk">
            <Wifi aria-hidden="true" />
            <h3>Whole-home Wi-Fi</h3>
            <p>A modern router and guidance on placement to cover every room.</p>
          </article>
          <article className="dch-perk dch-perk-wide dch-perk-dark">
            <img src={tvImage} alt="A family watching a football match together at home" loading="lazy" />
            <div>
              <h3>Bundle and save</h3>
              <p>Combine broadband and cable TV on one bill with bundle pricing confirmed for your area.</p>
              <Link to="/services" className="text-arrow">See bundles <ArrowRight aria-hidden="true" /></Link>
            </div>
          </article>
        </div>
      </section>

      <section className="dch-network">
        <div className="site-container dch-network-grid">
          <div>
            <SectionKicker>The network</SectionKicker>
            <h2>From our core to your living room.</h2>
            <p>Fibre backbone links feed street cabinets, which deliver broadband and cable TV over one dependable connection to your home.</p>
            <ul className="dch-checks">
              <li><Check aria-hidden="true" />Redundant fibre routes</li>
              <li><Check aria-hidden="true" />24/7 network monitoring</li>
              <li><Check aria-hidden="true" />One line for internet and TV</li>
            </ul>
            <Link to="/about" className="dch-btn dch-btn-accent">How our network works <ArrowRight aria-hidden="true" /></Link>
          </div>
          <div className="dch-diagram-card glass"><NetworkDiagram /></div>
        </div>
      </section>

      <section className="site-container dch-steps">
        <div className="dch-steps-head">
          <SectionKicker>How it works</SectionKicker>
          <h2>Connected in four simple steps.</h2>
        </div>
        <ol className="dch-step-row">
          {steps.map((s, i) => (
            <li key={s.title}>
              <span className="dch-step-num">{String(i + 1).padStart(2, "0")}</span>
              <s.icon aria-hidden="true" />
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="site-container dch-mosaic">
        <div className="dch-mosaic-head">
          <SectionKicker>Cable TV</SectionKicker>
          <h2>Something for everyone on the sofa.</h2>
        </div>
        <div className="dch-mosaic-grid">
          <figure className="dch-tile dch-tile-a"><img src={tvImage} alt="Friends watching live sport together" loading="lazy" /><figcaption><b>Live sport</b>Every match, every weekend</figcaption></figure>
          <figure className="dch-tile dch-tile-b"><img src={homeImage} alt="A family watching a programme in the living room" loading="lazy" /><figcaption><b>Family &amp; kids</b>Safe, fun viewing</figcaption></figure>
          <div className="dch-tile dch-tile-c"><Film aria-hidden="true" /><b>Movies</b><span>Blockbusters and classics in HD</span></div>
          <div className="dch-tile dch-tile-d"><Newspaper aria-hidden="true" /><b>News</b><span>Local and world headlines, live</span></div>
          <div className="dch-tile dch-tile-e"><Music aria-hidden="true" /><b>Music &amp; lifestyle</b><span>Concerts, cooking and travel</span></div>
        </div>
      </section>

      <section className="dch-trust">
        <div className="site-container">
          <div className="dch-trust-head">
            <SectionKicker>Trusted at home</SectionKicker>
            <h2>Reliability you can feel in the everyday.</h2>
          </div>
          <div className="dch-trust-grid">
            <figure className="dch-quote glass-dark">
              <blockquote>“The technician was on time, tidy and had us streaming and on video calls the same afternoon.”</blockquote>
              <figcaption>Sample testimonial — replace with a real customer review</figcaption>
            </figure>
            <ul className="dch-proof">
              <li><ShieldCheck aria-hidden="true" /><div><strong>Professional installation</strong><span>Fitted and tested by trained technicians.</span></div></li>
              <li><ShieldCheck aria-hidden="true" /><div><strong>Local support team</strong><span>Real people when something needs attention.</span></div></li>
              <li><ShieldCheck aria-hidden="true" /><div><strong>Clear, upfront details</strong><span>Speeds, channels and terms confirmed for your area.</span></div></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="site-container dch-reviews">
        <SectionKicker>What neighbours say</SectionKicker>
        <h2>Sample reviews</h2>
        <div className="dch-review-grid">
          {reviews.map((r) => (
            <figure key={r.name} className="dch-review">
              <div className="dch-stars" aria-label="5 out of 5 stars">{[0, 1, 2, 3, 4].map((n) => <Star key={n} aria-hidden="true" />)}</div>
              <blockquote>“{r.text}”</blockquote>
              <figcaption>{r.name}<span>{r.area}</span></figcaption>
            </figure>
          ))}
        </div>
        <p className="dch-disclaimer">Placeholder reviews. Replace with real customer feedback.</p>
      </section>

      <section className="site-container dch-faq-teaser">
        <div>
          <SectionKicker>Questions</SectionKicker>
          <h2>Still deciding?</h2>
          <p>Find answers about installation, speeds and channel packages, or talk to our team directly.</p>
        </div>
        <div className="dch-faq-actions">
          <Link to="/contact" className="dch-btn dch-btn-primary">Read the FAQ <ArrowRight aria-hidden="true" /></Link>
          <Link to="/services" className="dch-btn dch-btn-outline">Compare plans</Link>
        </div>
      </section>

      <ContactCta
        title="Internet or cable not working? Call now."
        description="Contact us to fix the problem. Call for guidance and support and talk to a real agent."
      />
    </>
  );
}
