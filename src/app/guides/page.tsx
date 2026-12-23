import type { Metadata } from "next";
import Link from "next/link";
import { guides } from "@/src/lib/guides";

const siteUrl = "https://skillduckcourses.site";

export const metadata: Metadata = {
  title: "Practical Learning Guides for Tech Skills",
  description: "Explore practical guides on AI and Azure fundamentals, reporting dashboards, and verifiable online certificates for learners in Pakistan.",
  alternates: { canonical: "/guides" },
  openGraph: {
    title: "Practical Learning Guides | SkillDuck",
    description: "Step-by-step guides to AI and cloud learning, reporting dashboards, and online certificates.",
    url: "/guides",
    siteName: "SkillDuck Courses",
    type: "website",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Practical Learning Guides",
  url: `${siteUrl}/guides`,
  mainEntity: {
    "@type": "ItemList",
    itemListElement: guides.map((guide, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${siteUrl}/guides/${guide.slug}`,
      name: guide.title,
    })),
  },
};

export default function GuidesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <main className="legal-page guide-page">
        <header className="legal-intro">
          <p className="eyebrow">SKILLDUCK LEARNING LIBRARY</p>
          <h1>Practical guides for your next skill</h1>
          <p>Clear, useful starting points for AI and cloud fundamentals, reporting projects, and making your learning credentials easy to verify.</p>
        </header>
        <section className="guide-grid" aria-label="Learning guides">
          {guides.map((guide) => (
            <article className="guide-card" key={guide.slug}>
              <p className="guide-reading-time">{guide.readingTime}</p>
              <h2><Link href={`/guides/${guide.slug}`}>{guide.title}</Link></h2>
              <p>{guide.description}</p>
              <Link className="guide-card-link" href={`/guides/${guide.slug}`}>
                Read the guide <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </section>
      </main>
    </>
  );
}
