import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer" style={{ paddingBottom: "max(32px, calc(24px + env(safe-area-inset-bottom)))" }}>
      <div className="footer-main">
        <div className="footer-brand">
          <Link className="footer-logo" href="/" aria-label="SkillDuck home"><span className="brand-dot" aria-hidden="true" />SkillDuck</Link>
          <p>Learn with purpose. Build practical skills and create your next opportunity with thoughtful, self-paced education.</p>
        </div>
        <nav className="footer-links" aria-label="Explore SkillDuck">
          <p className="footer-heading">Explore</p>
          <Link href="/#courses">Courses</Link>
          <Link href="/#roadmaps">Roadmaps</Link>
          <Link href="/guides">Guides</Link>
          <Link href="/about">About SkillDuck</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <nav className="footer-links" aria-label="Policies and support">
          <p className="footer-heading">Policies &amp; support</p>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms">Terms of Service</Link>
          <Link href="/terms#refund-cancellation">Refund &amp; Cancellation Policy</Link>
          <a className="support-email" href="mailto:support@skillduckcourses.site">support@skillduckcourses.site</a>
        </nav>
      </div>
      <div className="footer-meta">
        <span style={{ minWidth: 0, maxWidth: "100%", overflowWrap: "anywhere" }}>Independent online learning for a changing world.</span>
        <span style={{ minWidth: 0, maxWidth: "100%", overflowWrap: "anywhere" }}>© {new Date().getFullYear()} SkillDuck. All rights reserved.</span>
      </div>
    </footer>
  );
}
