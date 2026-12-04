export type CourseOutlineModule = {
  id?: number;
  title: string;
  description: string | null;
};

export function createDefaultCourseOutline(courseTitle: string): CourseOutlineModule[] {
  const subject = courseTitle.trim();
  return [
    { title: "Orientation & Learning Outcomes", description: `Set goals, identify prior knowledge, and map the skills this ${subject} course will build.` },
    { title: "Foundations & Vocabulary", description: "Establish the essential concepts, terminology, and principles used throughout the course." },
    { title: "Tools, Setup & Workflow", description: "Get familiar with the learning resources and build a repeatable practice routine." },
    { title: "Core Skills & Methods", description: "Apply foundational knowledge through focused, progressively challenging exercises." },
    { title: "Guided Projects & Case Studies", description: "Connect multiple skills in practical examples and realistic scenarios." },
    { title: "Advanced Techniques & Design", description: "Evaluate more complex approaches, dependencies, and professional trade-offs." },
    { title: "Quality & Professional Standards", description: "Review accuracy, safety, quality checks, and responsible professional practice." },
    { title: "Capstone & Next Steps", description: "Integrate the learning in a final project and identify a path for continued growth." },
  ];
}
