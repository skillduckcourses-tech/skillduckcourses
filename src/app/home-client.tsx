"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  Clock3,
  Infinity,
  Layers3,
  LockKeyhole,
  Sparkles,
} from "lucide-react";

export type HomeCourse = {
  slug: string;
  title: string;
  description: string | null;
  category: string;
  duration: string;
  lessonCount: number;
};

const features = [
  {
    icon: Layers3,
    title: "Structured roadmaps",
    description: "Follow a clear sequence from core concepts to confident application, with progress that is easy to track.",
    className: "home-feature-wide",
  },
  {
    icon: BriefcaseBusiness,
    title: "Real-world projects",
    description: "Turn course concepts into practical project work that demonstrates how your skills apply beyond the lesson.",
    className: "",
  },
  {
    icon: BookOpen,
    title: "Industry-ready curriculum",
    description: "Build useful foundations with concise lessons, study resources, and assessments designed around real skills.",
    className: "",
  },
  {
    icon: Infinity,
    title: "Lifetime access",
    description: "Return to available course materials whenever you need a refresher, and keep building at your own pace.",
    className: "home-feature-wide",
  },
];

const faqs = [
  {
    question: "How do I get started with a course?",
    answer: "Browse the published courses below, open a course overview, and create a SkillDuck account to begin learning.",
  },
  {
    question: "Can I learn at my own pace?",
    answer: "Yes. SkillDuck courses are self-paced, so you can work through the available lessons around your schedule.",
  },
  {
    question: "Do I need to pay before taking a course or assessment?",
    answer: "Learning and assessments are available without an upfront certificate payment. A certificate is optional; after passing, you can submit the required payment for review.",
  },
  {
    question: "Are SkillDuck certificates verifiable?",
    answer: "Certificates issued through SkillDuck include a verification route so their status can be checked online.",
  },
  {
    question: "Does a SkillDuck certificate guarantee a job or professional license?",
    answer: "No. Courses support learning and skill development, but a certificate does not guarantee employment, licensing, or a specific career outcome.",
  },
];

export default function HomeClient({
  courses,
  catalogUnavailable,
}: {
  courses: HomeCourse[];
  catalogUnavailable: boolean;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [signup, setSignup] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await fetch(signup ? "/api/auth/signup" : "/api/auth/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, password, name }),
      });
      const body = (await response.json().catch(() => null)) as {
        error?: string;
        user?: { isAdmin?: boolean };
      } | null;
      if (!response.ok) throw new Error(body?.error || "Unable to sign in.");

      if (signup) {
        window.location.replace("/dashboard");
        return;
      }

      const requestedPath = new URLSearchParams(window.location.search).get("next");
      let destination: string | null = null;
      if (requestedPath) {
        try {
          const url = new URL(requestedPath, window.location.origin);
          if (url.origin === window.location.origin) destination = `${url.pathname}${url.search}${url.hash}`;
        } catch {
          destination = null;
        }
      }

      const isAdmin = body?.user?.isAdmin === true;
      const requestingAdmin = destination === "/admin" || destination?.startsWith("/admin/") === true;
      if (requestingAdmin && !isAdmin) {
        setError("This account does not have administrator access.");
        return;
      }
      window.location.replace(destination || (isAdmin ? "/admin" : "/dashboard"));
    } catch (loginError) {
      setError(loginError instanceof Error ? loginError.message : "Unable to sign in.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="luxury-home">
      <section className="home-hero" aria-labelledby="home-heading">
        <div className="home-hero-glow home-hero-glow-indigo" aria-hidden="true" />
        <div className="home-hero-glow home-hero-glow-amber" aria-hidden="true" />
        <div className="home-shell home-hero-grid">
          <div className="home-hero-copy">
            <p className="home-pill"><Sparkles size={14} aria-hidden="true" /> Next-Gen Tech &amp; Skill Mastery</p>
            <p className="home-eyebrow">A better way to build what&apos;s next</p>
            <h1 id="home-heading">Online Courses &amp; Verifiable<br /><span>Certificates in Pakistan</span></h1>
            <p className="home-hero-lead">Build practical technology and AI skills through structured study modules, assessments, and verifiable online certificates.</p>
            <div className="home-hero-actions">
              <a className="luxury-button luxury-button-primary" href="#access">Start learning <ArrowRight size={17} aria-hidden="true" /></a>
              <a className="luxury-button luxury-button-secondary" href="#courses">Explore courses <ArrowUpRight size={16} aria-hidden="true" /></a>
            </div>
            <div className="home-trust-bar">
              <div className="home-avatars" aria-hidden="true"><span>S</span><span>K</span><span>D</span></div>
              <p><strong>Trusted by 2,500+ learners</strong><span>Worldwide and learning at their own pace</span></p>
              <span className="home-trust-check" aria-label="Learner community"><Sparkles size={17} /></span>
            </div>
          </div>

          <aside className="home-access-card" id="access" aria-labelledby="access-heading">
            <div className="home-access-icon"><LockKeyhole size={19} aria-hidden="true" /></div>
            <p className="home-eyebrow">{signup ? "Create your account" : "Your next chapter"}</p>
            <h2 id="access-heading">{signup ? "Start building." : "Make your next move."}</h2>
            <p className="home-access-copy">Sign in to continue learning, or create an account to start your first course.</p>
            <form className="home-auth-form" onSubmit={login}>
              {signup && (
                <label>
                  Full name
                  <input type="text" value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" required />
                </label>
              )}
              <label>
                Email address
                <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="username" required />
              </label>
              <label>
                Password
                <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete={signup ? "new-password" : "current-password"} required />
              </label>
              <button className="luxury-button luxury-button-primary home-auth-submit" type="submit" disabled={loading}>
                {loading ? "Please wait..." : signup ? "Create account" : "Sign in"}
                <ArrowRight size={17} aria-hidden="true" />
              </button>
              {error && <p className="home-auth-error" role="alert">{error}</p>}
            </form>
            <button className="home-mode-link" type="button" onClick={() => { setSignup(!signup); setError(""); }}>
              {signup ? "Already have an account? Sign in" : "New to SkillDuck? Create an account"}
            </button>
            <p className="home-access-note">Your account keeps your course progress in one place.</p>
          </aside>
        </div>
        <div className="home-scroll-cue" aria-hidden="true"><span /> Designed for steady progress</div>
      </section>

      <section className="home-section home-features" id="roadmaps" aria-labelledby="features-heading">
        <div className="home-shell">
          <div className="home-section-heading">
            <p className="home-eyebrow">The SkillDuck difference</p>
            <h2 id="features-heading">A smarter path to <span>real momentum.</span></h2>
            <p>Everything you need to move from curious to capable—without the noise.</p>
          </div>
          <div className="home-feature-grid">
            {features.map(({ icon: Icon, title, description, className }, index) => (
              <article className={`home-feature-card ${className}`} key={title}>
                <div className="home-feature-top"><span className="home-feature-icon"><Icon size={20} aria-hidden="true" /></span><span className="home-feature-number">0{index + 1}</span></div>
                <h3>{title}</h3>
                <p>{description}</p>
                <span className="home-feature-orb" aria-hidden="true" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section home-courses" id="courses" aria-labelledby="courses-heading">
        <div className="home-shell">
          <div className="home-section-heading home-courses-heading">
            <div><p className="home-eyebrow">The course collection</p><h2 id="courses-heading">Choose your <span>next skill.</span></h2><p>Explore published courses and find a subject worth going deep on.</p></div>
            <span className="home-course-count">{courses.length} {courses.length === 1 ? "course" : "courses"}</span>
          </div>
          {catalogUnavailable ? (
            <p className="home-catalog-message" role="status">The course collection is temporarily unavailable. Please try again shortly.</p>
          ) : courses.length ? (
            <div className="home-course-grid">
              {courses.map((course) => (
                <article className="home-course-card" key={course.slug}>
                  <div className="home-course-card-top"><span className="home-category">{course.category}</span><ArrowUpRight size={18} aria-hidden="true" /></div>
                  <h3>{course.title}</h3>
                  <p className="home-course-description">{course.description?.trim() || `Explore the lessons and study resources in this ${course.category.toLowerCase()} course.`}</p>
                  <div className="home-course-meta">
                    <span><Clock3 size={15} aria-hidden="true" />{course.duration}</span>
                    <span><BookOpen size={15} aria-hidden="true" />{course.lessonCount ? `${course.lessonCount} ${course.lessonCount === 1 ? "lesson" : "lessons"}` : "Course preview"}</span>
                    <span><Sparkles size={15} aria-hidden="true" />Level: open enrollment</span>
                  </div>
                  <Link className="home-course-link" href={`/course/${encodeURIComponent(course.slug)}`}>
                    Explore {course.title} Course &amp; Certificate <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <p className="home-catalog-message">There are no published courses available right now. Please check back soon.</p>
          )}
        </div>
      </section>

      <section className="home-section home-faq" aria-labelledby="faq-heading">
        <div className="home-shell home-faq-layout">
          <div className="home-section-heading">
            <p className="home-eyebrow">Good to know</p>
            <h2 id="faq-heading">A few things, <span>made clear.</span></h2>
            <p>Questions before you begin? Here are the essentials.</p>
            <Link href="/contact" className="home-text-link">Talk to our team <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
          <div className="home-faq-list">
            {faqs.map((faq) => (
              <details className="home-faq-item" key={faq.question}>
                <summary>{faq.question}<span aria-hidden="true">+</span></summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
