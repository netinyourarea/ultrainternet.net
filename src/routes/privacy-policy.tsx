import { createFileRoute } from "@tanstack/react-router";

import { PageIntro, pageHead } from "@/components/site-layout";

export const Route = createFileRoute("/privacy-policy")({
  head: () => pageHead(
    "Privacy Policy | Ultra Internet",
    "Review the editable privacy policy draft for Ultra Internet. Business-specific privacy practices need confirmation before publication.",
  ),
  component: PrivacyPolicyPage,
});

const sections = [
  ["Information we collect", "[Describe the personal information Ultra Internet collects and how it is collected.]"],
  ["How information is used", "[Explain the purposes for which information is used, including responding to enquiries or providing services, as applicable.]"],
  ["Sharing and service providers", "[Identify when information may be shared, with whom, and the safeguards that apply.]"],
  ["Retention and security", "[Describe retention periods and the measures used to protect personal information.]"],
  ["Your choices and requests", "[Explain the choices and privacy rights available to people in the regions where Northline Connect operates.]"],
  ["Cookies and website data", "[List the cookies or similar technologies in use and how visitors can manage them.]"],
  ["Contact about privacy", "[Add the approved Ultra Internet privacy contact details and the process for submitting a privacy request.]"],
];

function PrivacyPolicyPage() {
  return (
    <div className="site-container legal-page">
      <PageIntro
        eyebrow="Ultra Internet"
        title="Privacy policy"
        description="A draft structure for explaining how personal information is handled."
      />
      <p className="legal-notice">Editable draft: replace each bracketed prompt with Ultra Internet’s verified practices and have the completed policy reviewed before publication. This template is not legal advice.</p>
      {sections.map(([title, body]) => (
        <section className="legal-section" key={title}>
          <h2>{title}</h2>
          <p>{body}</p>
        </section>
      ))}
    </div>
  );
}