import type { Metadata } from "next";
import { prisma } from "@/src/lib/prisma";
import { courseDescription } from "@/src/lib/course-seo";
import HomeClient from "./home-client";

export const metadata: Metadata = {
  title: "SkillDuck Courses: Online Tech Courses & Verifiable Certificates in Pakistan",
  description: "Learn practical technology and AI skills through structured modules and assessments, with optional verifiable online certificates.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "SkillDuck | Learn with Purpose. Lead with Skill.",
    description: "Explore practical, self-paced learning paths and build skills for what comes next.",
    url: "/",
    siteName: "SkillDuck",
    type: "website",
  },
  twitter: { card: "summary", title: "SkillDuck | Learn with Purpose. Lead with Skill.", description: "Build practical skills with self-paced learning and optional verifiable certificates." },
};

export const revalidate = 3600;

type PublicCourse = {
  slug: string;
  title: string;
  description: string | null;
  category: string;
  lessons: { estimatedReadTime: number }[];
};

const categoryLabels: Record<string, string> = {
  MICROSOFT: "Cloud & productivity",
  AMAZON_ECOMMERCE: "E-commerce",
  AI_ML: "AI & automation",
  DIGITAL_MARKETING_SHOPIFY: "Digital marketing",
  MEDICAL_HEALTH: "Health & wellness",
  GYM_FITNESS: "Fitness",
};

function formatDuration(seconds: number) {
  const minutes = Math.ceil(seconds / 60);
  if (!minutes) return "Self-paced";
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.ceil(minutes / 60);
  return `${hours} ${hours === 1 ? "hour" : "hours"}`;
}

export default async function HomePage() {
  let courses: PublicCourse[] = [];
  let catalogUnavailable = false;

  try {
    courses = await prisma.course.findMany({
      where: { isPublished: true },
      orderBy: [{ isTrending: "desc" }, { ranking: "desc" }, { title: "asc" }],
      select: {
        slug: true,
        title: true,
        description: true,
        category: true,
        lessons: { select: { estimatedReadTime: true } },
      },
    });
  } catch (error) {
    console.error("Home page could not load published courses.", error);
    catalogUnavailable = true;
  }

  const homeCourses = courses.map((course) => ({
    slug: course.slug,
    title: course.title,
    description: courseDescription(course),
    category: categoryLabels[course.category] ?? "Technology & skills",
    lessonCount: course.lessons.length,
    duration: formatDuration(course.lessons.reduce((total, lesson) => total + Math.max(0, lesson.estimatedReadTime), 0)),
  }));
  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How do I get started with a course?",
        acceptedAnswer: { "@type": "Answer", text: "Browse SkillDuck's published courses, open a course overview, and create an account to begin learning." },
      },
      {
        "@type": "Question",
        name: "Can I learn at my own pace?",
        acceptedAnswer: { "@type": "Answer", text: "Yes. SkillDuck courses are self-paced, so you can work through available lessons around your schedule." },
      },
      {
        "@type": "Question",
        name: "Do I need to pay before taking a course or assessment?",
        acceptedAnswer: { "@type": "Answer", text: "Learning and assessments are available without an upfront certificate payment. A certificate is optional; after passing, you can submit the required payment for review." },
      },
      {
        "@type": "Question",
        name: "Are SkillDuck certificates verifiable?",
        acceptedAnswer: { "@type": "Answer", text: "Certificates issued through SkillDuck include a verification route so their status can be checked online." },
      },
      {
        "@type": "Question",
        name: "Does a SkillDuck certificate guarantee a job or professional license?",
        acceptedAnswer: { "@type": "Answer", text: "No. Courses support learning and skill development, but a certificate does not guarantee employment, licensing, or a specific career outcome." },
      },
    ],
  };
  const courseItemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    numberOfItems: homeCourses.length,
    itemListElement: homeCourses.map((course, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Course",
        name: course.title,
        description: course.description,
        url: `https://skillduckcourses.site/course/${encodeURIComponent(course.slug)}`,
        provider: {
          "@type": "EducationalOrganization",
          name: "SkillDuck Courses",
          url: "https://skillduckcourses.site",
        },
        hasCourseInstance: {
          "@type": "CourseInstance",
          courseMode: "online",
          inLanguage: "en-PK",
          isAccessibleForFree: true,
        },
      },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData).replace(/</g, "\\u003c") }} />
      {homeCourses.length > 0 && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(courseItemList).replace(/</g, "\\u003c") }} />
      )}
      <HomeClient courses={homeCourses} catalogUnavailable={catalogUnavailable} />
    </>
  );
}