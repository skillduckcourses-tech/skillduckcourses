import { courseSeoDetails } from "@/src/lib/course-seo";

export type CourseOutlineModule = {
  id?: number;
  title: string;
  description: string | null;
};

export function createDefaultCourseOutline(courseTitle: string, category: string): CourseOutlineModule[] {
  const subject = courseTitle.trim();
  const details = courseSeoDetails(subject, category);
  const skills = details.skills.toLowerCase().replace(/[.!?;:,]+$/, "");

  return [
    {
      title: `${details.coreSkill} foundations`,
      description: `Build the key vocabulary and concepts behind ${details.coreSkill}, then explain how they relate to ${subject}.`,
    },
    {
      title: "Tools and workflows",
      description: `Explore how ${details.tools} are used in common workflows, including where human review and careful setup matter.`,
    },
    {
      title: "Practise core skills",
      description: `Work through examples involving ${skills}, then check the reasoning behind each result.`,
    },
    {
      title: "Apply the learning",
      description: `Use the concepts and tools to ${details.outcome}, documenting assumptions and reviewing the quality of your work.`,
    },
    {
      title: "Review and prepare for assessment",
      description: `Revisit the course concepts, identify topics that need more practice, and prepare for the ${subject} assessment.`,
    },
  ];
}
