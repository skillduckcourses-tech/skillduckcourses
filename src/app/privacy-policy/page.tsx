import { pageMetadata } from "@/src/lib/seo";

export const metadata = pageMetadata("Privacy Policy", "Read how SkillDuck handles account information, course progress, cookies, advertising, and privacy requests.", "/privacy-policy");

export default function PrivacyPolicyPage() {
  return (
    <main className="legal-page luxury-page">
      <header className="legal-intro">
        <p className="home-eyebrow">Legal · Last updated December 4, 2026</p>
        <h1>Privacy, with <span>clarity.</span></h1>
        <p>SkillDuck operates skillduckcourses.site. This policy explains what information is handled, how it is used, and the choices available to you.</p>
      </header>
      <article className="legal-card">
        <section>
          <h2>1. Information we collect</h2>
          <p>Depending on how you use SkillDuck, we may collect information you provide, including your name, email address, account details, support messages, course activity, assessment results, and information needed to review a certificate request or payment reference. Please do not send passwords, full payment-card details, or wallet recovery phrases in a support message.</p>
          <p>Our services may also process technical information such as device and browser details, IP address, timestamps, cookie identifiers, and basic usage events for security, reliability, and service improvement.</p>
        </section>
        <section>
          <h2>2. How we use information</h2>
          <p>We use information to create and secure accounts, provide courses and track progress, operate assessments, review and verify certificate requests, respond to support inquiries, maintain the platform, prevent misuse, and meet legal obligations. Where possible, service analytics are used in aggregate to understand platform performance.</p>
          <p>Human support is available 24/7 through the Contact form and support@skillduckcourses.site. The on-site AI support bot is limited to instant navigation, course FAQs, and basic help; billing reviews, refund claims, and account escalations are handled by human support. For a refund request after five failed assessment or test attempts, human support verifies account and attempt logs, checks whether a certificate has been issued or claimed, and completes anti-abuse and chargeback checks. See the <a href="/terms#refund-cancellation">Refund &amp; Cancellation Policy</a>.</p>
        </section>
        <section>
          <h2>3. Cookies and similar technologies</h2>
          <p>SkillDuck uses essential cookies to support account sessions and platform security. Depending on the services enabled, cookies or similar technologies may also be used to remember preferences, understand site performance, or support advertising. You can manage cookies through your browser settings. Blocking essential cookies may prevent account features from working correctly.</p>
        </section>
        <section>
          <h2>4. Google AdSense, DART, and advertising partners</h2>
          <p>SkillDuck may display advertisements from Google AdSense or other advertising partners on public pages. Third-party vendors, including Google, may use cookies to serve ads based on a user&apos;s previous visits to this website or other websites. Google&apos;s use of advertising cookies enables Google and its partners to serve ads to visitors based on their visits to SkillDuck and/or other sites on the internet.</p>
          <p>Google&apos;s DoubleClick DART cookie has historically been used to provide interest-based advertising. Where the DART cookie or equivalent advertising technology is used, users can review or manage Google&apos;s use of advertising cookies and personalized ads in <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">Google Ads Settings</a>. Users can also learn about third-party advertising opt-outs at <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">aboutads.info/choices</a>. Browser settings can be used to restrict cookies, though this may affect some services.</p>
          <p>Advertising partners process information under their own privacy policies. For details about Google&apos;s practices, read <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer">Google&apos;s advertising policy</a>. Ad availability and personalization depend on configuration, user settings, and applicable law.</p>
        </section>
        <section>
          <h2>5. Sharing and service providers</h2>
          <p>We use service providers to host and operate SkillDuck, process platform communications, protect accounts, and support course or certificate workflows. We share only information reasonably needed for those services. We may also disclose information when required by law, to protect users and the platform, or to address misuse. SkillDuck does not sell personal information.</p>
        </section>
        <section>
          <h2>6. Security and retention</h2>
          <p>We apply administrative and technical safeguards intended to protect information from unauthorized access, alteration, or loss. No internet transmission or storage system can be guaranteed completely secure. Account records, assessment and attempt logs, certificate verification data, and support inquiries are retained while required to operate the service, verify certificates, or meet legal obligations.</p>
          <p>Deletion or anonymization requests are handled where permitted. You may submit a request using the support contact below.</p>
        </section>
        <section>
          <h2>7. Your choices and privacy rights</h2>
          <p>Depending on your location, you may have rights to request access to, correction of, deletion of, or restrictions on certain personal information. You may also have rights to object to some processing or withdraw consent where consent is the basis for processing. To make a request, contact us using the details below. We may need to verify your identity before responding.</p>
        </section>
        <section>
          <h2>8. Children&apos;s privacy</h2>
          <p>SkillDuck is not intended for children who are below the minimum age required to use online services in their location. We do not knowingly collect children&apos;s personal information in violation of applicable law. A parent or guardian may contact us if they believe a child has provided personal information.</p>
        </section>
        <section>
          <h2>9. Changes and contact</h2>
          <p>We may revise this policy when our services or legal obligations change. The updated date at the top of this page shows when the current version was published. For privacy, cookie, or advertising questions, email <a href="mailto:support@skillduckcourses.site">support@skillduckcourses.site</a>.</p>
        </section>
      </article>
    </main>
  );
}
