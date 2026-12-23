import { pageMetadata } from "@/src/lib/seo";
import Link from "next/link";

export const metadata = pageMetadata("About", "Learn about SkillDuck’s practical, self-paced learning pathways, assessments, and verified certificate process.", "/about");

export default function AboutPage() {
  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://skillduckcourses.site" },
      { "@type": "ListItem", position: 2, name: "About SkillDuck", item: "https://skillduckcourses.site/about" },
    ],
  };

  return (
    <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData).replace(/</g, "\\u003c") }} />
    <main className="legal-page luxury-page">
      <header className="legal-intro">
        <p className="home-eyebrow">About SkillDuck</p>
        <h1>Learn with purpose.<br /><span>Grow with confidence.</span></h1>
        <p>Practical, self-paced technology and AI education for learners in Pakistan and beyond.</p>
      </header>
      <article className="legal-card">
        <section>
          <h2>Our purpose</h2>
          <p>SkillDuck is an online learning platform built to make practical skill development easier to start and easier to sustain. We bring courses, study resources, progress tracking, and assessments into one place so learners can work toward meaningful goals on their own schedule.</p>
          <p>We support learners in Pakistan who want accessible, self-paced pathways into technology, artificial intelligence, digital work, and other evolving fields. Students, career changers, freelancers, and working professionals can use our learning resources to strengthen practical skills at their own pace.</p>
        </section>
        <section>
          <h2>How learning works</h2>
          <p>Explore the courses currently published on our platform, review each course overview and available lessons, then learn at your own pace. Assessments help you check your understanding. Your account keeps your course progress together as you return to your studies.</p>
        </section>
        <section>
          <h2>Certificates and outcomes</h2>
          <p>Eligible learners may request an optional SkillDuck certificate after passing the course assessment. Certificate requests require payment submission and review; approved certificates include a unique verification ID and an online route where their status can be checked.</p>
          <p>A SkillDuck certificate records learning completed through our platform. It is not a guarantee of employment, professional licensing, or accreditation by an outside institution.</p>
        </section>
        <section>
          <h2>Operator information</h2>
          <p>SkillDuck operates skillduckcourses.site.</p>
        </section>
        <section>
          <h2>Contact and learner support</h2>
          <p>Human support is available 24/7 through the Contact form and at <a href="mailto:support@skillduckcourses.site">support@skillduckcourses.site</a>. The on-site AI support bot provides instant navigation, course FAQs, and basic help. Billing reviews, refund claims, and account escalations are handled by the human support team.</p>
          <p>For refund eligibility, review the <a href="/terms#refund-cancellation">Refund &amp; Cancellation Policy</a>. SkillDuck support can clarify platform processes but does not provide employment guarantees or professional licensing.</p>
        </section>
        <section>
          <h2>What we value</h2>
          <ul>
            <li>Clear course information and honest expectations.</li>
            <li>Self-paced study designed to fit around real schedules.</li>
            <li>Useful learning resources and meaningful assessment.</li>
            <li>Transparent certificate, privacy, and support processes.</li>
          </ul>
        </section>
        <div className="legal-callout">
          <h2>Learning is a long game.</h2>
          <p>Choose one useful next step, make time to practice, and let steady progress compound.</p>
          <Link className="luxury-button luxury-button-primary" href="/#courses">Explore courses <span aria-hidden="true">→</span></Link>
        </div>
      </article>
    </main>
    </>
  );
}
