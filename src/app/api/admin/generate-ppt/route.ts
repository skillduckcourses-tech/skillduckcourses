import { NextResponse } from "next/server";
import { createCourseDeck, courseFileSlug } from "@/src/lib/pptx/course-deck";
import { prisma } from "@/src/lib/prisma";
import { requireAdmin } from "@/src/lib/server-session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_REQUEST_BYTES = 32 * 1024;
const MAX_MODULES = 30;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parseCourseId(value: unknown): number | null | undefined {
  if (value === undefined || value === null || value === "") return null;
  const id = typeof value === "number" ? value : typeof value === "string" && /^\d+$/.test(value) ? Number(value) : NaN;
  return Number.isSafeInteger(id) && id > 0 ? id : undefined;
}

function parseModules(value: unknown): string[] | null {
  if (!Array.isArray(value) || value.length === 0 || value.length > MAX_MODULES) return null;
  const modules = value.map((item) => typeof item === "string" ? item.trim() : "");
  if (modules.some((item) => !item || item.length > 180)) return null;
  return modules;
}

export async function POST(request: Request) {
  try {
    if (!await requireAdmin()) return NextResponse.json({ error: "Admin access required." }, { status: 403 });

    const contentLength = Number(request.headers.get("content-length") || 0);
    if (contentLength > MAX_REQUEST_BYTES) {
      return NextResponse.json({ error: "The request exceeds the 32 KB size limit." }, { status: 413 });
    }
    const bodyText = await request.text();
    if (Buffer.byteLength(bodyText, "utf8") > MAX_REQUEST_BYTES) {
      return NextResponse.json({ error: "The request exceeds the 32 KB size limit." }, { status: 413 });
    }

    let body: unknown;
    try {
      body = JSON.parse(bodyText);
    } catch {
      return NextResponse.json({ error: "A valid JSON request body is required." }, { status: 400 });
    }
    if (!isRecord(body)) return NextResponse.json({ error: "A JSON object is required." }, { status: 400 });

    const courseId = parseCourseId(body.courseId);
    if (courseId === undefined) return NextResponse.json({ error: "Course ID must be a positive integer." }, { status: 400 });
    const submittedTitle = typeof body.courseTitle === "string" ? body.courseTitle.trim() : "";
    if (!courseId && (!submittedTitle || submittedTitle.length > 140)) {
      return NextResponse.json({ error: "Provide a course ID or a course title up to 140 characters." }, { status: 400 });
    }

    const course = courseId
      ? await prisma.course.findUnique({
          where: { id: courseId },
          select: {
            title: true,
            description: true,
            lessons: { select: { title: true }, orderBy: { id: "asc" } },
          },
        })
      : null;
    if (courseId && !course) return NextResponse.json({ error: "Course not found." }, { status: 404 });

    const courseTitle = (course?.title ?? submittedTitle).trim().slice(0, 140);
    const modules = body.modules === undefined
      ? course
        ? course.lessons.length > 0 && course.lessons.length <= MAX_MODULES
          ? parseModules(course.lessons.map((lesson) => lesson.title))
          : null
        : null
      : parseModules(body.modules);
    if (!modules) {
      const error = body.modules !== undefined
        ? `Provide 1 to ${MAX_MODULES} module titles, each no longer than 180 characters.`
        : !courseId
          ? "Provide a modules array when generating from a course title."
          : !course?.lessons.length
            ? "This course has no lessons. Provide a modules array to generate its presentation."
            : `This course must have no more than ${MAX_MODULES} lessons with titles under 180 characters, or provide a modules array.`;
      return NextResponse.json({
        error,
      }, { status: 400 });
    }

    const { buffer, source } = await createCourseDeck({
      courseTitle,
      courseDescription: course?.description?.slice(0, 800) ?? "",
      modules,
    });
    const filename = `skillduck-${courseFileSlug(courseTitle)}-masterclass.pptx`;
    const responseBody = new Uint8Array(buffer);
    return new NextResponse(responseBody, {
      status: 200,
      headers: {
        "Content-Type": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Content-Length": String(buffer.byteLength),
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
        "X-SkillDuck-PPT-Source": source,
      },
    });
  } catch (error) {
    const reason = error instanceof Error ? error.name : "Unknown error";
    console.error(`Admin course PPT generation failed (${reason}).`);
    return NextResponse.json({ error: "Unable to generate the course presentation. Please try again." }, { status: 500 });
  }
}
