import { pageMetadata } from "@/src/lib/seo";
import ContactForm from "./contact-form";

export const metadata = pageMetadata("Contact", "Contact SkillDuck for account, course, payment review, and certificate verification support.", "/contact");

export default function ContactPage() {
  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://skillduckcourses.site" },
      { "@type": "ListItem", position: 2, name: "Contact SkillDuck", item: "https://skillduckcourses.site/contact" },
    ],
  };

  return (
    <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData).replace(/</g, "\\u003c") }} />
    <main className="legal-page luxury-page contact-page">
      <header className="legal-intro">
        <p className="home-eyebrow">We&apos;re here to help</p>
        <h1>Let&apos;s make it <span>clear.</span></h1>
        <p>Questions about a course, your account, a certificate, or a payment review? Send us a note and our support team will follow up. The form provides a ticket reference, but we do not publish a general support response-time guarantee.</p>
      </header>
      <div className="contact-layout">
        <section className="contact-panel" aria-labelledby="contact-form-heading">
          <div className="contact-panel-heading"><p className="home-eyebrow">Contact support</p><h2 id="contact-form-heading">Tell us what you need.</h2><p>Share a few details so we can direct your question to the right place.</p></div>
          <ContactForm />
        </section>
        <aside className="contact-aside">
          <div><p className="home-eyebrow">Email</p><a href="mailto:support@skillduckcourses.site">support@skillduckcourses.site</a><p>For account, course, certificate, or privacy questions. Payment verification is usually reviewed within 1–2 hours; that estimate is not a support response-time guarantee.</p></div>
          <div><p className="home-eyebrow">A helpful reminder</p><p>Never include your password, complete payment-card details, or digital wallet recovery phrase in a support request.</p></div>
          <div className="contact-legal-links"><a href="/privacy-policy">Read our Privacy Policy</a><a href="/terms">Review our Terms of Service</a></div>
        </aside>
      </div>
    </main>
    </>
  );
}
