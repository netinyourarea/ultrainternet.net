import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle, Phone } from "lucide-react";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SectionKicker, pageHead } from "@/components/site-layout";
import { PHONE_DISPLAY, PHONE_HREF, WHATSAPP_HREF } from "@/lib/site-config";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Contact Ultra Internet | Check Availability",
      "Check broadband and cable TV availability at your address, or reach Ultra Internet by phone or WhatsApp.",
    ),
  component: ContactPage,
});

const questions = [
  { value: "availability", question: "How do I check availability in my area?", answer: "Call us with your address or neighbourhood. Availability depends on location, so our team confirms which speeds and channels reach your home." },
  { value: "services", question: "Can I get broadband and cable TV together?", answer: "Yes. Call us and ask about internet and cable TV bundle pricing for your area." },
  { value: "packages", question: "Where can I find speeds, channels and prices?", answer: "See the Services page for tiers and packages. Final speeds, channel line-ups and prices are confirmed for your address." },
  { value: "install", question: "How does installation work?", answer: "Once your address is confirmed, a technician books a visit to fit the hardware and test your connection." },
  { value: "support", question: "How do I reach support?", answer: "Call us on the number on this page." },
];

function ContactPage() {
  return (
    <>
      <section className="site-container contact-opening">
        <div className="contact-heading">
          <div>
            <SectionKicker>Contact Ultra Internet</SectionKicker>
            <h1>Call now. We'll fix the problem.</h1>
            <p className="page-intro-copy">Contact us for guidance and support. Calling is the fastest way to reach a real agent for outages, slow internet, setup and cable issues.</p>
          </div>
          <div className="dch-channels">
            <a href={PHONE_HREF} className="dch-channel"><Phone aria-hidden="true" /><span>Call now<strong>{PHONE_DISPLAY}</strong></span></a>
            <a href={WHATSAPP_HREF} target="_blank" rel="noreferrer" className="dch-channel dch-channel-wa"><MessageCircle aria-hidden="true" /><span>WhatsApp<strong>Message our team</strong></span></a>
          </div>
        </div>
      </section>

      <section className="site-container contact-layout">
        <aside className="contact-support">
          <SectionKicker>FAQ</SectionKicker>
          <h2>Quick answers.</h2>
          <Accordion type="single" collapsible className="faq-list">
            {questions.map((item) => (
              <AccordionItem key={item.value} value={item.value}>
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent>{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </aside>

        <div className="contact-form-area">
          <h2>Check availability by phone</h2>
          <p>Call us with your address and a real agent will confirm the speeds and channels available at your home.</p>
          <a href={PHONE_HREF} className="dch-btn dch-btn-accent"><Phone aria-hidden="true" /> Call {PHONE_DISPLAY}</a>
        </div>
      </section>
    </>
  );
}
