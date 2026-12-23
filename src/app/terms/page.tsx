import { pageMetadata } from "@/src/lib/seo";

export const metadata = pageMetadata("Terms of Service", "Review SkillDuck’s terms for course access, assessments, certificate issuance, payments, and acceptable platform use.", "/terms");

export default function TermsPage() {
  return (
    <main className="legal-page luxury-page">
      <header className="legal-intro">
        <p className="home-eyebrow">Legal · Last updated December 4, 2026</p>
        <h1>Clear terms for <span>better learning.</span></h1>
        <p>These terms explain the ground rules for using SkillDuck courses, assessments, accounts, and services.</p>
      </header>
      <article className="legal-card">
        <section>
          <h2>1. Agreement and eligibility</h2>
          <p>By accessing or using SkillDuck, you agree to these Terms of Service and applicable laws. If you use the platform on behalf of another person or organization, you confirm that you are authorized to accept these terms for them. You must meet the minimum age required to use online services in your location.</p>
        </section>
        <section>
          <h2>2. Accounts and security</h2>
          <p>Some features require an account. Provide accurate account information, keep your sign-in credentials confidential, and notify us promptly if you suspect unauthorized access. You are responsible for activity carried out through your account, except where applicable law provides otherwise.</p>
        </section>
        <section>
          <h2>3. Courses and educational use</h2>
          <p>SkillDuck provides self-paced courses, learning resources, assessments, and related educational tools. Content may change as courses are updated. You may use the platform for lawful personal learning and must not interfere with its operation or access content in an unauthorized way.</p>
        </section>
        <section>
          <h2>4. Assessments and certificates</h2>
          <p>Assessments must be completed honestly and in accordance with the instructions shown. You may not impersonate another learner, share assessment answers, bypass platform controls, or manipulate results. A certificate may be requested only after the applicable course and assessment requirements are met. Certificate requests may require payment review before approval and issuance.</p>
          <p>Certificates document completion under SkillDuck&apos;s platform rules. They do not represent a promise of employment, professional license, or recognition by an external institution.</p>
        </section>
        <section>
          <h2>5. Fees and payment review</h2>
          <p>Any applicable fees and payment instructions are shown in the relevant platform flow. Do not send payment details through public support messages. Where payment proof is requested, submit only the transaction reference and supporting information requested by SkillDuck. A submitted payment is not considered approved until it has been reviewed and the platform confirms its status.</p>
          <h3 id="refund-cancellation">Refund &amp; Cancellation Policy</h3>
          <p>Learners who fail an assessment or test five times may request a fee refund. Human support verifies the account and attempt logs, confirms that no certificate has been issued or claimed, and completes anti-abuse and chargeback checks before determining eligibility. Five failed attempts alone do not guarantee approval. The AI support bot does not handle refund claims; contact human support through the Contact form or at support@skillduckcourses.site to request a review.</p>
          <p>You may stop using SkillDuck at any time, as described in Section 11. Stopping use does not itself satisfy the refund eligibility checks above.</p>
        </section>
        <section>
          <h2>6. Acceptable use</h2>
          <p>You agree not to use SkillDuck to violate laws or others&apos; rights, upload harmful or unauthorized material, probe or disrupt the service, misuse another user&apos;s account, or attempt to circumvent security or assessment safeguards. We may restrict or suspend access when reasonably necessary to protect learners, the service, or the integrity of assessments.</p>
        </section>
        <section>
          <h2>7. Intellectual property</h2>
          <p>SkillDuck and its licensors retain rights to platform software, branding, course materials, assessments, and other content, except where otherwise stated. You may access materials for your personal learning through the service. You may not reproduce, redistribute, sell, or publicly republish them without permission from the rights holder.</p>
        </section>
        <section>
          <h2>8. Third-party services and links</h2>
          <p>The platform may link to or rely on third-party websites and services. Those services have their own terms and privacy practices. SkillDuck is not responsible for third-party content or services that it does not operate.</p>
        </section>
        <section>
          <h2>9. Availability and changes</h2>
          <p>We work to keep SkillDuck available, but we cannot guarantee uninterrupted or error-free operation. We may update, suspend, or discontinue features or content where reasonably necessary for maintenance, security, legal compliance, or service improvement.</p>
        </section>
        <section>
          <h2>10. Disclaimers and liability</h2>
          <p>SkillDuck is provided for educational purposes. To the extent permitted by law, we do not guarantee specific learning, employment, income, licensing, or business outcomes. Nothing in these terms excludes liability that cannot lawfully be excluded or limits rights you have under applicable consumer-protection laws.</p>
        </section>
        <section>
          <h2>11. Suspension, termination, and revisions</h2>
          <p>You may stop using SkillDuck at any time. We may suspend or restrict an account for a material breach of these terms, suspected fraud, security risks, or legal requirements. We may revise these terms as our services or obligations change; the revised version will be posted here with an updated date. Continued use after an update takes effect means you accept the revised terms, to the extent permitted by law.</p>
        </section>
        <section>
          <h2>12. Contact</h2>
          <p>SkillDuck operates skillduckcourses.site. Human support is available 24/7 through the Contact form and at <a href="mailto:support@skillduckcourses.site">support@skillduckcourses.site</a>. The on-site AI support bot is limited to instant navigation, course FAQs, and basic help. Billing reviews, refund claims, and account escalations are handled by human support.</p>
        </section>
      </article>
    </main>
  );
}
