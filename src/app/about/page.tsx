import { pageMetadata } from "@/src/lib/seo";
import Link from "next/link";

export const metadata = pageMetadata("About SkillDuck", "Learn about SkillDuck’s practical, self-paced learning pathways, assessments, and verified certificate process.", "/about");

export default function AboutPage() {
  return (
    <main className="legal-page luxury-page">
      <header className="legal-intro">
        <p className="home-eyebrow">About SkillDuck</p>
        <h1>Learn with purpose.<br /><span>Grow with confidence.</span></h1>
        <p>Practical, self-paced education for people ready to build skills that move them forward.</p>
      </header>
      <article className="legal-card">
        <section>
          <h2>Our purpose</h2>
          <p>SkillDuck is an online learning platform built to make practical skill development easier to start and easier to sustain. We bring courses, study resources, progress tracking, and assessments into one place so learners can work toward meaningful goals on their own schedule.</p>
          <p>We serve curious learners, students, career changers, freelancers, and working professionals who want a clear way to keep learning as technology and the workplace evolve.</p>
        </section>
        <section>
          <h2>How learning works</h2>
          <p>Explore the courses currently published on our platform, review each course overview and available lessons, then learn at your own pace. Assessments help you check your understanding. Your account keeps your course progress together as you return to your studies.</p>
        </section>
        <section>
          <h2>Certificates and outcomes</h2>
          <p>Eligible learners may request a SkillDuck certificate after meeting the course assessment requirements. Certificate requests can require payment review, and issued certificates can be checked through our online verification experience.</p>
          <p>A SkillDuck certificate records learning completed through our platform. It is not a guarantee of employment, professional licensing, or accreditation by an outside institution.</p>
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
  );
}
