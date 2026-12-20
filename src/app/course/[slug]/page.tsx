import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { findCourse } from "@/src/lib/course-lookup";
import { createDefaultCourseOutline } from "@/src/lib/course-outline";
import { courseDescription, courseFaqs as buildCourseFaqs, courseMetaDescription, courseSeoDetails, isAiFundamentalsCourse } from "@/src/lib/course-seo";
import { prisma } from "@/src/lib/prisma";
import CourseView from "./course-view";

const siteUrl = "https://skillduckcourses.site";

function descriptionFor(course: { title: string; category: string; description: string | null }) {
  return courseDescription(course);
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const course = await findCourse(slug);
  if (!course || !course.isPublished) {
    return {
      title: "Course not found",
      description: "This SkillDuck course is unavailable.",
      robots: { index: false, follow: false },
    };
  }

  const description = courseMetaDescription(course);
  const seoDetails = courseSeoDetails(course.title, course.category);
  const isAiFundamentals = isAiFundamentalsCourse(course);
  const pageTitle = isAiFundamentals
    ? "AI Fundamentals Course Online with Verifiable Certificate | SkillDuck"
    : `${course.title} – Learn ${seoDetails.coreSkill} Online with Certificate | SkillDuck`;
  const canonical = `/course/${encodeURIComponent(course.slug)}`;
  return {
    title: isAiFundamentals ? { absolute: pageTitle } : `${course.title} – Learn ${seoDetails.coreSkill} Online with Certificate`,
    description,
    alternates: { canonical },
    openGraph: {
      title: pageTitle,
      description,
      url: canonical,
      siteName: "SkillDuck",
      type: "article",
    },
    twitter: { card: "summary", title: pageTitle, description },
  };
}

export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const foundCourse = await findCourse(slug);
  if (!foundCourse || !foundCourse.isPublished) notFound();

  const [course, lessons] = await Promise.all([
    prisma.course.findUnique({ where: { id: foundCourse.id }, select: { id: true, slug: true, title: true, category: true, description: true } }),
    prisma.lesson.findMany({
      where: { courseId: foundCourse.id },
      orderBy: { createdAt: "asc" },
      select: { id: true, title: true, description: true, documentUrl: true, slideUrls: true, estimatedReadTime: true },
    }),
  ]);
  if (!course) notFound();

  const description = descriptionFor(course);
  const seoDetails = courseSeoDetails(course.title, course.category);
  const courseLead = `${seoDetails.audience} Build the practical ability to ${seoDetails.outcome} with ${seoDetails.tools}. The course is self-paced and includes an assessment; learners who pass may request an optional verifiable SkillDuck certificate.`;
  const faqs = buildCourseFaqs({
    title: course.title,
    category: course.category,
    lessonCount: lessons.length,
    estimatedSeconds: lessons.reduce((total, lesson) => total + Math.max(0, lesson.estimatedReadTime), 0),
  });
  const relatedCourses = await prisma.course.findMany({
    where: { isPublished: true, category: course.category, id: { not: course.id } },
    orderBy: [{ isTrending: "desc" }, { ranking: "desc" }, { title: "asc" }],
    take: 3,
    select: { slug: true, title: true },
  });
  const defaultOutline = createDefaultCourseOutline(course.title);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description,
    provider: { "@type": "EducationalOrganization", name: "SkillDuck Courses", url: siteUrl },
    courseCode: course.slug,
    educationalLevel: "Open enrollment",
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "online",
      inLanguage: "en",
      isAccessibleForFree: true,
    },
    url: `${siteUrl}/course/${course.slug}`,
  };
  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: course.title, item: `${siteUrl}/course/${encodeURIComponent(course.slug)}` },
    ],
  };
  const faqData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData).replace(/</g, "\\u003c") }} />
      <main className="course-view seo-course-layout">
        <article className="seo-course-copy">
          <p className="eyebrow">PUBLIC COURSE OVERVIEW</p>
          <h1>{course.title}</h1>
          <p className="course-lead">{courseLead}</p>
          <section aria-labelledby="course-overview-heading">
            <h2 id="course-overview-heading">Course overview</h2>
            <p>{description}</p>
            <p>Subject area: {String(course.category).toLowerCase().replace(/_/g, " ")}.</p>
            <p>Students may study the published resources at their own pace and take the assessment directly. A certificate is optional and requires passing the assessment, payment submission, and approval.</p>
            <p><strong>Learning outcomes:</strong> Understand the core concepts covered by this course, apply the practical lessons to relevant tasks, complete the course assessment, and prepare for a verifiable SkillDuck certificate after approval.</p>
          </section>
        </article>

        <section className="seo-course-highlights" aria-label="Course audience and skills">
          <div>
            <h2>Who This Course Is For</h2>
            <p>{seoDetails.audience}</p>
          </div>
          <div>
            <h2>Key Skills &amp; Tools Covered</h2>
            <p>{seoDetails.skills}</p>
            <p><strong>Tools and methods:</strong> {seoDetails.tools}</p>
          </div>
        </section>

        <section className="seo-syllabus" aria-labelledby="study-guide-heading">
          <p className="eyebrow">COURSE MATERIALS</p>
          <h2 id="study-guide-heading">Syllabus and modules</h2>
          {lessons.length ? lessons.map((lesson, index) => (
            <article className="seo-module" key={lesson.id}>
              <h3>{`${index + 1}. ${lesson.title}`}</h3>
              {lesson.description ? <p>{lesson.description}</p> : <p>Open this lesson to review its published course material.</p>}
              <a href={`/course/${course.slug}/lesson/${lesson.id}`}>Open lesson</a>
              {lesson.documentUrl && <a className="resource-link" href={lesson.documentUrl}>Open PDF study material</a>}
              {lesson.slideUrls.filter((url) => url.toLowerCase().endsWith(".pdf")).map((url) => <a className="resource-link" href={url} key={url}>Open lesson PDF</a>)}
            </article>
          )) : (
            <div className="seo-default-outline">
              <p>This suggested Zero-to-Advanced outline is a planning guide. Official lesson materials and progress tracking will appear here when published.</p>
              <ol>
                {defaultOutline.map((module) => (
                  <li key={module.title}>
                    <h3>{module.title}</h3>
                    <p>{module.description}</p>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </section>

        {relatedCourses.length > 0 && (
          <nav className="seo-related-courses" aria-labelledby="related-courses-heading">
            <h2 id="related-courses-heading">Related courses</h2>
            <ul>
              {relatedCourses.map((relatedCourse) => (
                <li key={relatedCourse.slug}>
                  <a href={`/course/${encodeURIComponent(relatedCourse.slug)}`}>{relatedCourse.title} course overview</a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <section className="seo-faq" aria-labelledby="course-faq-heading">
          <p className="eyebrow">COURSE DETAILS</p>
          <h2 id="course-faq-heading">Course FAQs</h2>
          {faqs.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </section>

        <CourseView
          slug={course.slug}
          modules={lessons.map((lesson) => ({ id: lesson.id, title: lesson.title, description: lesson.description }))}
        />
      </main>
    </>
  );
}