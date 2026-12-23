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
        <p>Questions about a course, your account, a certificate, or a payment review? Human support is available 24/7 through the Contact form and email.</p>
      </header>
      <div className="contact-layout">
        <section className="contact-panel" aria-labelledby="contact-form-heading">
          <div className="contact-panel-heading"><p className="home-eyebrow">Contact support</p><h2 id="contact-form-heading">Tell us what you need.</h2><p>Share a few details so we can direct your question to the right place.</p></div>
          <ContactForm />
        </section>
        <aside className="contact-aside">
          <div>
            <p className="home-eyebrow">Email</p>
            <a href="mailto:support@skillduckcourses.site">support@skillduckcourses.site</a>
            <p>Human support is available 24/7 by email and through the Contact form. The on-site AI support bot is limited to instant navigation, course FAQs, and basic help. Billing reviews, refund claims, and account escalations are handled by human support.</p>
            <p>After five failed assessment or test attempts, learners may request a fee refund. Human review verifies the account and attempt logs, checks that no certificate has been issued or claimed, and runs anti-abuse and chargeback checks; five failures alone do not guarantee approval. See the <a href="/terms#refund-cancellation">Refund &amp; Cancellation Policy</a>. Payment verification is usually reviewed within 1–2 hours.</p>
          </div>
          <div><p className="home-eyebrow">A helpful reminder</p><p>Never include your password, complete payment-card details, or digital wallet recovery phrase in a support request.</p></div>
          <div className="contact-legal-links"><a href="/privacy-policy">Read our Privacy Policy</a><a href="/terms">Review our Terms of Service</a></div>
        </aside>
      </div>
    </main>
    </>
  );
}
