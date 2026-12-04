import { NextResponse } from "next/server";
import { requireAdmin } from "@/src/lib/server-session";
import { prisma } from "@/src/lib/prisma";
import { youtubeVideoId } from "@/src/lib/youtube";

export async function POST(request: Request) {
  if (!await requireAdmin()) return NextResponse.json({ error: "Admin access required." }, { status: 403 });
  const body = (await request.json().catch(() => ({}))) as { courseId?: number; lines?: string };
  if (!body.courseId || !body.lines?.trim()) return NextResponse.json({ error: "Select a published course and provide batch lines." }, { status: 400 });
  const course = await prisma.course.findFirst({ where: { id: body.courseId, isPublished: true }, select: { id: true, slug: true, title: true } });
  if (!course) return NextResponse.json({ error: "Select an existing published course." }, { status: 404 });
  const rowsByVideoId = new Map<string, {
    courseId: number;
    videoId: string;
    title: string;
    hook: string | undefined;
    attribution: string | undefined;
    position: number;
    isPublished: boolean;
  }>();
  for (const [position, line] of body.lines.split(/\r?\n/).entries()) {
    const parts = line.split("|").map((part) => part.trim());
    const videoIdIndex = parts.findIndex((part) => youtubeVideoId(part) !== null);
    if (videoIdIndex < 0) continue;

    const videoId = youtubeVideoId(parts[videoIdIndex]);
    if (!videoId) continue;
    const details = videoIdIndex === 0 ? parts.slice(1) : parts.slice(videoIdIndex + 1);
    const title = (videoIdIndex === 0 ? details[0] : parts.slice(0, videoIdIndex).join(" | ")) || videoId;
    rowsByVideoId.set(videoId, {
      courseId: course.id,
      videoId,
      title,
      hook: videoIdIndex === 0 ? details[1] : details[0],
      attribution: videoIdIndex === 0 ? details[2] : details[1],
      position,
      isPublished: true,
    });
  }

  const rows = [...rowsByVideoId.values()];
  if (rows.length === 0) {
    return NextResponse.json({ error: "No valid YouTube video IDs or URLs were found in the batch lines." }, { status: 400 });
  }

  const existingVideos = await prisma.youTubeVideo.findMany({
    where: { courseId: course.id },
    select: { id: true, videoId: true },
  });
  for (const row of rows) {
    const legacyVideo = existingVideos.find((candidate) =>
      candidate.videoId !== row.videoId && youtubeVideoId(candidate.videoId) === row.videoId
    );
    const existingVideo = await prisma.youTubeVideo.findUnique({
      where: { videoId: row.videoId },
      select: { id: true },
    });

    if (!existingVideo && legacyVideo) {
      await prisma.youTubeVideo.update({ where: { id: legacyVideo.id }, data: row });
      legacyVideo.videoId = row.videoId;
    } else {
      await prisma.youTubeVideo.upsert({
        where: { videoId: row.videoId },
        create: row,
        update: {
          courseId: row.courseId,
          title: row.title,
          hook: row.hook,
          attribution: row.attribution,
          position: row.position,
          isPublished: row.isPublished,
        },
      });
    }
  }

  return NextResponse.json({ ok: true, imported: rows.length, course });
}