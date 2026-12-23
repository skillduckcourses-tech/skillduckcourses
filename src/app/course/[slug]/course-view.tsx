"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { createDefaultCourseOutline, type CourseOutlineModule } from "@/src/lib/course-outline";
import { COURSE_PRICE_PKR } from "@/src/lib/pricing";
import { videoFileUrl, youtubeVideoId } from "@/src/lib/youtube";

type LessonData = {
  id: number;
  title: string;
  description: string | null;
  hasVideo: boolean;
  slideUrls: string[];
  documentUrl?: string | null;
  isPdfDocument?: boolean | null;
  estimatedReadTime: number;
};

type CourseData = {
  course: { title: string; description: string | null; category: string; price: number };
  lesson: LessonData | null;
  isPaid: boolean;
  readingOnly: boolean;
  video: { kind: "youtube" | "file"; sourceUrl: string; videoId: string; title: string; durationSeconds: number } | null;
  resources: { id: number; title: string; contentType: "YOUTUBE" | "PDF"; sourceUrl: string }[];
  exam: { id: number; title: string } | null;
  progress: { watchedSeconds: number; readingSeconds: number; points: number; isCompleted: boolean };
  certificate: { verificationHash: string; certificateNo: string; status?: "APPROVED" | "PENDING_APPROVAL" | "REJECTED" | "PASSED" | null } | null;
};

type ExamGate = { canStartExam: boolean; completedLessons: number; totalLessons: number; progressPercent: number };

function safeAssetUrl(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const input = value.trim();
  if (!input || /^(?:coming soon|placeholder|tbd|todo)$/i.test(input)) return null;
  if (input.startsWith("/") && !input.startsWith("//")) return input === "/" ? null : input;
  if (!/^https?:\/\//i.test(input)) return null;

  try {
    const url = new URL(input);
    return url.hostname && (url.protocol === "http:" || url.protocol === "https:") ? input : null;
  } catch {
    return null;
  }
}

async function readJsonResponse<T>(response: Response): Promise<T> {
  const text = await response.text();
  if (!text.trim()) return {} as T;
  try {
    return JSON.parse(text) as T;
  } catch {
    throw new Error("The server returned an invalid response. Please refresh and try again.");
  }
}

export default function CourseView({ slug, modules }: { slug: string; modules: CourseOutlineModule[] }) {
  const [data, setData] = useState<CourseData | null>(null);
  const [watched, setWatched] = useState(0);
  const [readingSeconds, setReadingSeconds] = useState(0);
  const [error, setError] = useState("");
  const [starting, setStarting] = useState(false);
  const [examGate, setExamGate] = useState<ExamGate>({ canStartExam: false, completedLessons: 0, totalLessons: 0, progressPercent: 0 });
  const watchedRef = useRef(0);
  const readingRef = useRef(0);
  const router = useRouter();
  const youtubeId = data?.video?.kind === "youtube"
    ? youtubeVideoId(data.video.videoId) || youtubeVideoId(data.video.sourceUrl)
    : null;
  const fileVideoUrl = data?.video?.kind === "file" ? videoFileUrl(data.video.sourceUrl) : null;
  const hasPlayableVideo = Boolean(youtubeId || fileVideoUrl);

  useEffect(() => {
    fetch(`/api/courses/${slug}`)
      .then(async (response) => {
        const body = await readJsonResponse<Partial<CourseData> & { error?: string }>(response);
        if (!response.ok || !body.course) throw new Error(body.error || "Course could not be loaded.");
        return body as CourseData;
      })
      .then((courseData) => {
        setData(courseData);
        if (typeof courseData.progress?.watchedSeconds === "number") {
          setWatched(Math.min(courseData.video?.durationSeconds || 600, courseData.progress.watchedSeconds));
        }
        if (typeof courseData.progress?.readingSeconds === "number") {
          setReadingSeconds(Math.min(courseData.lesson?.estimatedReadTime || 600, courseData.progress.readingSeconds));
        }
      })
      .catch((loadError: unknown) => setError(loadError instanceof Error ? loadError.message : "Course could not be loaded."));
  }, [slug]);

  useEffect(() => {
    watchedRef.current = watched;
    readingRef.current = readingSeconds;
  }, [watched, readingSeconds]);

  useEffect(() => {
    if (!data) return;
    let active = true;
    void fetch(`/api/courses/${slug}/progress`)
      .then(async (response) => {
        if (!response.ok) return;
        const progress = await readJsonResponse<{ watchedSeconds?: number; readingSeconds?: number; canStartExam?: boolean; completedLessons?: number; totalLessons?: number; progressPercent?: number }>(response);
        if (!active) return;
        if (typeof progress.watchedSeconds === "number") setWatched(Math.min(data.video?.durationSeconds || 600, progress.watchedSeconds));
        if (typeof progress.readingSeconds === "number") setReadingSeconds(Math.min(data.lesson?.estimatedReadTime || 600, progress.readingSeconds));
        setExamGate({ canStartExam: Boolean(progress.canStartExam), completedLessons: progress.completedLessons || 0, totalLessons: progress.totalLessons || 0, progressPercent: progress.progressPercent || 0 });
      })
      .catch(() => undefined);
    return () => { active = false; };
  }, [data, slug]);

  useEffect(() => {
    if (!hasPlayableVideo) return;
    const interval = window.setInterval(() => {
      setWatched((current) => Math.min(data?.video?.durationSeconds || 600, current + 1));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [data?.video, hasPlayableVideo]);

  useEffect(() => {
    if (!data?.readingOnly && !data?.lesson) return;
    const interval = window.setInterval(() => {
      if (document.hidden) return;
      setReadingSeconds((current) => Math.min(data.lesson?.estimatedReadTime || 600, current + 1));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [data?.readingOnly, data?.lesson]);

  useEffect(() => {
    if (!data?.video && !data?.readingOnly && !data?.lesson) return;
    const saveProgress = () => {
      void fetch(`/api/courses/${slug}/progress`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ watchedSeconds: watchedRef.current, readingSeconds: readingRef.current }),
        keepalive: true,
      }).then(async (response) => {
        if (!response.ok) return;
        const body = await readJsonResponse<{ isCompleted?: boolean; readingSeconds?: number; points?: number; certificate?: { verificationHash: string; certificateNo: string } | null }>(response);
        if (body.isCompleted || body.certificate) {
          setData((current) => current ? {
            ...current,
            progress: {
              ...current.progress,
              watchedSeconds: watchedRef.current,
              readingSeconds: body.readingSeconds ?? readingRef.current,
              points: body.points ?? current.progress.points,
              isCompleted: Boolean(body.isCompleted || current.progress.isCompleted),
            },
            certificate: body.certificate || current.certificate,
          } : current);
        }
      });
    };

    const interval = window.setInterval(saveProgress, 5000);
    window.addEventListener("pagehide", saveProgress);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener("pagehide", saveProgress);
    };
  }, [data, slug]);

  useEffect(() => {
    const block = (event: ClipboardEvent | MouseEvent) => event.preventDefault();
    document.addEventListener("contextmenu", block);
    document.addEventListener("copy", block);
    document.addEventListener("cut", block);
    document.addEventListener("paste", block);
    return () => {
      document.removeEventListener("contextmenu", block);
      document.removeEventListener("copy", block);
      document.removeEventListener("cut", block);
      document.removeEventListener("paste", block);
    };
  }, []);

  async function startExam() {
    if (!data) return;
    const certificateHash = data.certificate?.verificationHash;
    if (data.progress.isCompleted || data.certificate) {
      if (data.certificate?.status === "APPROVED" && certificateHash) {
        router.push(`/certificates/${certificateHash}`);
        return;
      }
      if (!data.certificate && data.progress.isCompleted) {
        router.push(`/checkout?course=${encodeURIComponent(slug)}`);
        return;
      }
      setError("This course is already completed and cannot be retested. Payment approval is still pending.");
      return;
    }
    setStarting(true);
    await fetch(`/api/courses/${slug}/progress`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ watchedSeconds: watched, readingSeconds }),
    });
    const response = await fetch(`/api/courses/${slug}/watch`, { method: "POST" });
    const body = await readJsonResponse<{ error?: string; completed?: boolean; certificateHash?: string; examId?: number }>(response);
    if (!response.ok) {
      setError(body.error || "The course route could not be loaded.");
      setStarting(false);
      return;
    }
    if (body.completed) {
      if (body.certificateHash) router.push(`/certificates/${body.certificateHash}`);
      else setError("This course is already completed.");
      setStarting(false);
      return;
    }
    router.push(`/exam?examId=${body.examId}`);
  }

  if (!data) return <section className="course-view" aria-live="polite" aria-busy={!error}>{error ? <p className="login-error" role="alert">{error}</p> : <p role="status">Loading course materials...</p>}</section>;
  if (!data.course) return <section className="course-view"><p className="login-error">Course details are unavailable.</p></section>;

  const duration = data.video?.durationSeconds || data.lesson?.estimatedReadTime || 600;
  const activeSeconds = Math.max(watched, readingSeconds);
  const eligible = examGate.canStartExam;
  const resources = Array.isArray(data.resources) ? data.resources : [];
  const pdfResources = resources.filter((resource) => resource.contentType === "PDF");
  const pdfResourceUrl = pdfResources
    .map((resource) => safeAssetUrl(resource.sourceUrl))
    .find((url): url is string => url !== null) ?? null;
  const lessonSlideUrls = Array.isArray(data.lesson?.slideUrls)
    ? data.lesson.slideUrls.map(safeAssetUrl).filter((url): url is string => url !== null)
    : [];
  const generatedDocumentUrl = data.lesson?.isPdfDocument
    ? safeAssetUrl(data.lesson.documentUrl) || pdfResourceUrl
    : null;
  const certificateStatus = data.certificate?.status || (data.progress.isCompleted ? "PASSED" : null);
  const certificateHash = data.certificate?.verificationHash ?? null;
  const isCourseCompleted = Boolean(data.progress.isCompleted || certificateStatus);
  const hasAssignedModules = modules.length > 0;
  const totalLessons = examGate.totalLessons || modules.length;
  const completedLessons = Math.min(examGate.completedLessons, totalLessons);
  const syllabusModules = hasAssignedModules ? modules : createDefaultCourseOutline(data.course.title, data.course.category);
  const primaryActionLabel = certificateStatus === "APPROVED" ? "View Certificate" : certificateStatus === "PENDING_APPROVAL" ? "Payment Pending Approval" : isCourseCompleted ? "Pay & Unlock Certificate" : eligible ? "Proceed to MCQ test" : "Review 80% of each lesson to unlock";
  const primaryActionDisabled = certificateStatus === "APPROVED" || certificateStatus === "PENDING_APPROVAL" || (!eligible && !isCourseCompleted);

  return (
    <section className="course-view" aria-label="Course learning and assessment">
      <p className="eyebrow">{data.course.category}</p>
      <p className="course-price">PKR {COURSE_PRICE_PKR} course fee</p>

      {isCourseCompleted && (
        <div className="completion-banner">
          <strong>Course completed</strong>
          <span>{certificateStatus === "APPROVED" ? "Your certificate is approved and live." : certificateStatus === "PENDING_APPROVAL" ? "Your payment is pending approval." : "This course has already been completed and is locked from retesting."}</span>
          {certificateStatus === "APPROVED" && certificateHash ? (
            <button className="course-action" onClick={() => router.push(`/certificates/${certificateHash}`)}>
              View certificate
            </button>
          ) : null}
        </div>
      )}

      <details className="syllabus-preview">
        <summary>
          Preview syllabus <span>{hasAssignedModules ? `${modules.length} published lessons` : "Suggested course-specific study path"}</span>
        </summary>
        {!hasAssignedModules ? (
          <p className="syllabus-outline-note">This proposed study path is generated from the course skills and tools, not from published lessons. No lesson progress is tracked for it.</p>
        ) : null}
        <ol>
          {syllabusModules.map((module, index) => (
            <li key={`${module.id ?? "outline"}-${index}`}>
              <div>
                <strong>{module.title}</strong>
                {module.description ? <small>{module.description}</small> : null}
              </div>
              {module.id ? <a href={`/course/${slug}/lesson/${module.id}`}>Open lesson</a> : null}
            </li>
          ))}
        </ol>
      </details>

      {data.lesson ? (
        <section className="lesson-summary">
          <h2>{data.lesson.title}</h2>
          {hasPlayableVideo && data.lesson.description ? <p>{data.lesson.description}</p> : null}
          <div className="lesson-meta">
            <span>{data.lesson.hasVideo ? "Video lesson" : "Slide lesson"}</span>
            <span>{lessonSlideUrls.length} slide(s)</span>
            <span>{data.lesson.estimatedReadTime}s target</span>
          </div>
          <button type="button" className="course-action" onClick={() => router.push(`/course/${slug}/lesson/${data.lesson?.id}`)}>
            Open lesson
          </button>
        </section>
      ) : null}

      {!hasPlayableVideo && data.lesson ? (
        <article className="lesson-summary" aria-labelledby="course-lesson-reading">
          <h2 id="course-lesson-reading">Lesson reading</h2>
          <p>{data.lesson.description || data.course.description || `This lesson focuses on ${data.lesson.title}. Review the topic and consider how it applies to the practical skills covered in this course.`}</p>
          <p><strong>Study topic:</strong> {data.lesson.title}</p>
          <p><strong>Suggested review time:</strong> {Math.ceil(data.lesson.estimatedReadTime / 60)} minutes</p>
        </article>
      ) : null}

      {hasPlayableVideo ? (
        <>
          <div className="video-frame">
            {youtubeId ? (
              <iframe
                title={data.video?.title || "Course video"}
                src={`https://www.youtube.com/embed/${youtubeId}`}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : data.video?.kind === "file" && fileVideoUrl ? (
              <video controls preload="metadata" src={fileVideoUrl} title={data.video.title} />
            ) : null}
          </div>
          <div className="watch-progress">
            <span style={{ width: `${Math.min(100, (activeSeconds / duration) * 100)}%` }} />
          </div>
          <p className="watch-status">{Math.floor((activeSeconds / duration) * 100)}% watched. You can take the assessment whenever you are ready.</p>
        </>
      ) : data.lesson && (lessonSlideUrls.length > 0 || generatedDocumentUrl) ? (
        <div className="slide-preview">
          {generatedDocumentUrl ? (
            <div className="pdf-reader">
              <iframe title="Generated course PDF" src={generatedDocumentUrl} loading="lazy" />
            </div>
          ) : lessonSlideUrls.slice(0, 3).map((url, index) => (
            <div className="slide-card" key={`${url}-${index}`} style={{ position: "relative" }}>
              {url.toLowerCase().endsWith(".pdf") ? (
                <embed src={url} title={`Slide ${index + 1}`} />
              ) : /\.(png|jpe?g|webp)$/i.test(url) ? (
                <Image src={url} alt={`Lesson slide ${index + 1}`} fill sizes="(max-width: 640px) 100vw, 33vw" unoptimized />
              ) : <a className="resource-link" href={url}>Download lesson file {index + 1}</a>}
            </div>
          ))}
        </div>
      ) : data.readingOnly && pdfResourceUrl ? (
        <>
          <div className="pdf-reader">
            <iframe title="Course reading material" src={pdfResourceUrl} loading="lazy" />
          </div>
          <div className="watch-progress">
            <span style={{ width: `${Math.min(100, (readingSeconds / duration) * 100)}%` }} />
          </div>
          <p className="watch-status">{Math.floor((readingSeconds / duration) * 100)}% reading progress  /  {Math.floor(readingSeconds / 60)} points earned</p>
        </>
      ) : (
        <p className="course-materials-note">
          {data.readingOnly
            ? "Course reading material is unavailable right now. Use the syllabus above to review the published lessons or suggested study path."
            : hasAssignedModules
            ? "Open a lesson above to review its published course material."
            : "No lessons are published for this course yet. Use the suggested study path above to review its topics; it is for independent study and does not count toward tracked lesson progress."}
        </p>
      )}

      {error ? <p className="login-error">{error}</p> : null}

      <button type="button" className="course-action" onClick={startExam} disabled={starting || !eligible || primaryActionDisabled}>
        {starting ? "Starting exam..." : primaryActionLabel}
      </button>
      <p className="watch-status">
        {hasAssignedModules
          ? `Review at least 80% of every lesson to unlock the final assessment. ${completedLessons} of ${totalLessons} lessons complete (${examGate.progressPercent}% overall). After passing, submit certificate payment for admin verification.`
          : "The suggested study path does not count toward lesson progress. Published lesson completion is required to unlock the final assessment."}
      </p>
    </section>
  );
}
