"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { ArrowRight, LockKeyhole } from "lucide-react";

export default function HomeAuthCard() {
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
          if (url.origin === window.location.origin) {
            destination = `${url.pathname}${url.search}${url.hash}`;
          }
        } catch {
          destination = null;
        }
      }

      const isAdmin = body?.user?.isAdmin === true;
      const requestingAdmin =
        destination === "/admin" || destination?.startsWith("/admin/") === true;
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
  );
}
