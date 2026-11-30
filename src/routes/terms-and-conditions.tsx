import { createFileRoute } from "@tanstack/react-router";

import { PageIntro, pageHead } from "@/components/site-layout";

export const Route = createFileRoute("/terms-and-conditions")({
  head: () => pageHead(
    "Terms & Conditions | Ultra Internet",
    "Review the editable terms and conditions draft for Ultra Internet. Business-specific terms need confirmation before publication.",
  ),
  component: TermsPage,
});

const sections = [
  ["Using this website", "[Add the approved terms for accessing and using the Ultra Internet website.]"],
  ["Service information and availability", "[Explain how service descriptions, availability, and location checks are handled.]"],
  ["Enquiries and communications", "[Describe what happens after an enquiry is submitted and how follow-up is handled.]"],
  ["Service-specific terms", "[Link to or summarize the approved terms that apply to internet and cable TV services.]"],
  ["Website content and intellectual property", "[State the ownership and permitted use of website materials.]"],
  ["Liability and limitations", "[Insert the legally reviewed provisions that apply in the relevant jurisdiction.]"],
  ["Changes and contact", "[Explain how terms may be updated and provide confirmed business contact details.]"],
];

function TermsPage() {
  return (
    <div className="site-container legal-page">
      <PageIntro
        eyebrow="Ultra Internet"
        title="Terms & conditions"
        description="A draft structure for the terms that apply to this website and its services."
      />
      <p className="legal-notice">Editable draft: replace each bracketed prompt with Ultra Internet’s confirmed terms and have the completed document reviewed before publication. This template is not legal advice.</p>
      {sections.map(([title, body]) => (
        <section className="legal-section" key={title}>
          <h2>{title}</h2>
          <p>{body}</p>
        </section>
      ))}
    </div>
  );
}