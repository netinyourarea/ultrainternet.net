import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Menu, Phone, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import { SupportPopup } from "@/components/support-popup";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site-config";

const navigation = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteLayout({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="site-container header-inner">
          <Link to="/" className="brand" aria-label="Ultra Internet home">
            <Logo />
          </Link>
          <nav aria-label="Main navigation" className="desktop-nav">
            {navigation.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                className="nav-link"
                activeProps={{ className: "nav-link is-active" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Button asChild className="nav-cta">
            <a href={PHONE_HREF}><Phone aria-hidden="true" /> Call now: {PHONE_DISPLAY}</a>
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="mobile-menu-button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
        {menuOpen && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {navigation.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                className="mobile-nav-link"
                activeProps={{ className: "mobile-nav-link is-active" }}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}<ArrowRight aria-hidden="true" />
              </Link>
            ))}
            <Button asChild className="mobile-contact">
              <a href={PHONE_HREF} onClick={() => setMenuOpen(false)}><Phone aria-hidden="true" /> Call now</a>
            </Button>
          </nav>
        )}
      </header>
      <main id="main-content">{children}</main>
      <SiteFooter />
      <a href={PHONE_HREF} className="ui-callbar"><Phone aria-hidden="true" /> Call support now</a>
      <SupportPopup />
    </div>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container footer-grid">
        <div className="footer-brand-block">
          <div className="footer-logo-window">
            <Link to="/" aria-label="Ultra Internet home">
              <Logo tone="light" />
            </Link>
          </div>
          <p>Internet or cable not working? Call us for fast help, guidance and support from a real agent.</p>
          <a href={PHONE_HREF} className="footer-message"><Phone aria-hidden="true" /> Call {PHONE_DISPLAY}</a>
        </div>
        <div className="footer-column">
          <h2>Explore</h2>
          <Link to="/">Home</Link>
          <Link to="/services">Services</Link>
          <Link to="/about">About Ultra Internet</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div className="footer-column">
          <h2>Services</h2>
          <Link to="/services">Home internet</Link>
          <Link to="/services">Cable television</Link>
          <Link to="/services">Availability questions</Link>
        </div>
        <div className="footer-column">
          <h2>Get in touch</h2>
          <p>Use the enquiry form to share your area and what you are looking for.</p>
          <Link to="/contact">Send an enquiry <ArrowRight aria-hidden="true" /></Link>
        </div>
      </div>
      <div className="site-container footer-bottom">
        <span>© {new Date().getFullYear()} Ultra Internet</span>
        <div className="footer-legal-links">
          <Link to="/privacy-policy">Privacy policy</Link>
          <Link to="/terms-and-conditions">Terms &amp; conditions</Link>
        </div>
        <span>Home internet &amp; cable television</span>
      </div>
    </footer>
  );
}

export function PageIntro({
  eyebrow,
  title,
  description,
  className = "",
}: {
  eyebrow: string;
  title: ReactNode;
  description: string;
  className?: string;
}) {
  return (
    <div className={`page-intro ${className}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p className="page-intro-copy">{description}</p>
    </div>
  );
}

export function SectionKicker({ children }: { children: ReactNode }) {
  return <p className="section-kicker">{children}</p>;
}

export function ContactCta({
  title = "Internet or cable not working? Call now.",
  description = "Call for guidance and support. Talk to a real agent who can fix the problem with you on the line.",
  className = "",
}: {
  title?: string;
  description?: string;
  className?: string;
}) {
  return (
    <section className={`contact-cta ${className}`}>
      <div className="site-container contact-cta-inner">
        <div>
          <SectionKicker>Call for support</SectionKicker>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <Button asChild variant="secondary" className="cta-button">
          <a href={PHONE_HREF}><Phone aria-hidden="true" /> Call {PHONE_DISPLAY}</a>
        </Button>
      </div>
    </section>
  );
}

export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:site_name", content: "Ultra Internet" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}