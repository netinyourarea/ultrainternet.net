import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, MessageCircle, Phone } from "lucide-react";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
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
  { value: "availability", question: "How do I check availability in my area?", answer: "Fill in the availability form with your address or neighbourhood. Availability depends on location, so our team confirms which speeds and channels reach your home." },
  { value: "services", question: "Can I get broadband and cable TV together?", answer: "Yes. Choose 'Internet and cable TV' in the form and ask about bundle pricing for your area." },
  { value: "packages", question: "Where can I find speeds, channels and prices?", answer: "See the Services page for tiers and packages. Final speeds, channel line-ups and prices are confirmed for your address." },
  { value: "install", question: "How does installation work?", answer: "Once your address is confirmed, a technician books a visit to fit the hardware and test your connection." },
  { value: "support", question: "How do I reach support?", answer: "Call or message us on WhatsApp using the details on this page." },
];

function ContactPage() {
  const [submitting, setSubmitting] = useState(false);
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const name = String(new FormData(form).get("name") ?? "there");
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmittedName(name);
      form.reset();
    }, 700);
  }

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
          <h2>Availability check</h2>
          {submittedName ? (
            <div className="dch-success" role="status">
              <CheckCircle2 aria-hidden="true" />
              <h3>Thanks, {submittedName}!</h3>
              <p>Your request has been captured in this preview. Our team will confirm availability for your address. For a faster answer, call or message us on WhatsApp.</p>
              <Button type="button" className="button-primary" onClick={() => setSubmittedName(null)}>Send another request</Button>
            </div>
          ) : (
            <form className="enquiry-form" onSubmit={handleSubmit}>
              <div className="form-field">
                <label htmlFor="contact-name">Name</label>
                <Input id="contact-name" name="name" autoComplete="name" placeholder="Your name" required />
              </div>
              <div className="form-field">
                <label htmlFor="contact-phone">Phone number</label>
                <Input id="contact-phone" name="phone" type="tel" autoComplete="tel" placeholder="Your phone number" required />
              </div>
              <div className="form-field">
                <label htmlFor="contact-email">Email</label>
                <Input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
              </div>
              <div className="form-field">
                <label htmlFor="contact-service">Service required</label>
                <select id="contact-service" name="service" defaultValue="" required>
                  <option value="" disabled>Select a service</option>
                  <option value="internet">Broadband</option>
                  <option value="cable-tv">Cable TV</option>
                  <option value="both">Internet and cable TV</option>
                  <option value="other">General question</option>
                </select>
              </div>
              <div className="form-field form-field-wide">
                <label htmlFor="contact-area">Address or area</label>
                <Input id="contact-area" name="area" autoComplete="street-address" placeholder="Street, town or neighbourhood" required />
              </div>
              <div className="form-field form-field-wide">
                <label htmlFor="contact-message">Message (optional)</label>
                <Textarea id="contact-message" name="message" placeholder="Anything else we should know?" />
              </div>
              <div className="form-submit">
                <Button type="submit" className="button-primary" disabled={submitting}>{submitting ? "Sending…" : "Check availability"}</Button>
              </div>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
