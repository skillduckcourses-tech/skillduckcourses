import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getGuide, guides, type GuideBlock } from "@/src/lib/guides";

const siteUrl = "https://skillduckcourses.site";

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const canonical = `/guides/${guide.slug}`;
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical },
    openGraph: {
      title: `${guide.title} | SkillDuck`,
      description: guide.description,
      url: canonical,
      siteName: "SkillDuck Courses",
      type: "article",
    },
    twitter: { card: "summary", title: guide.title, description: guide.description },
  };
}

function renderBlock(block: GuideBlock, key: number) {
  if (block.type === "paragraph") {
    return (
      <p key={key}>
        {block.parts.map((part, index) => typeof part === "string"
          ? part
          : <Link href={part.href} key={`${part.href}-${index}`}>{part.text}</Link>)}
      </p>
    );
  }
  if (block.type === "list") {
    return <ul key={key}>{block.items.map((item) => <li key={item}>{item}</li>)}</ul>;
  }
  return (
    <ol className="guide-steps" key={key}>
      {block.items.map((item) => (
        <li key={item.title}>
          <strong>{item.title}</strong>
          <p>{item.description}</p>
        </li>
      ))}
    </ol>
  );
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const articleData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    mainEntityOfPage: `${siteUrl}/guides/${guide.slug}`,
    author: { "@type": "Organization", name: "SkillDuck Courses", url: siteUrl },
    publisher: {
      "@type": "Organization",
      name: "SkillDuck Courses",
      url: siteUrl,
      logo: { "@type": "ImageObject", url: `${siteUrl}/icon.png` },
    },
    inLanguage: "en",
  };
  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Guides", item: `${siteUrl}/guides` },
      { "@type": "ListItem", position: 3, name: guide.title, item: `${siteUrl}/guides/${guide.slug}` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleData).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData).replace(/</g, "\\u003c") }} />
      <main className="legal-page guide-page">
        <header className="legal-intro">
          <p className="eyebrow"><Link href="/guides">SKILLDUCK GUIDES</Link> · {guide.readingTime}</p>
          <h1>{guide.title}</h1>
          <p>{guide.description}</p>
        </header>
        <article className="legal-card guide-content">
          <section aria-labelledby="guide-takeaways-heading">
            <h2 id="guide-takeaways-heading">Key takeaways</h2>
            <ul>{guide.takeaways.map((takeaway) => <li key={takeaway}>{takeaway}</li>)}</ul>
          </section>
          {guide.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.blocks.map(renderBlock)}
            </section>
          ))}
          <section aria-labelledby="guide-courses-heading">
            <h2 id="guide-courses-heading">Explore related courses</h2>
            <ul>
              {guide.relatedCourses.map((course) => (
                <li key={course.slug}>
                  <Link href={`/course/${course.slug}`}>{course.title} course overview</Link>
                </li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="guide-related-heading">
            <h2 id="guide-related-heading">Related guides</h2>
            <ul>
              {guide.relatedGuides.map((relatedGuide) => (
                <li key={relatedGuide.slug}>
                  <Link href={`/guides/${relatedGuide.slug}`}>{relatedGuide.title}</Link>
                </li>
              ))}
            </ul>
          </section>
        </article>
      </main>
    </>
  );
}
