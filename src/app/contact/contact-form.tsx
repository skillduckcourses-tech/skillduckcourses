"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [ticketId, setTicketId] = useState("");
  const [sending, setSending] = useState(false);

  async function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setTicketId("");
    setSending(true);

    try {
      const response = await fetch("/api/support/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          message: `Website contact: ${subject.trim()}\n\n${message.trim()}`,
        }),
      });
      const body = (await response.json().catch(() => null)) as { error?: string; ticketId?: string } | null;
      if (!response.ok) throw new Error(body?.error || "Your message could not be sent. Please try again.");
      if (!body || typeof body.ticketId !== "string" || !body.ticketId) {
        throw new Error("The support service returned an unexpected response. Please email support@skillduckcourses.site.");
      }

      setTicketId(body.ticketId);
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Your message could not be sent. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="contact-form-wrap">
      {ticketId ? (
        <div className="contact-success" role="status">
          <CheckCircle2 size={22} aria-hidden="true" />
          <div><strong>Your message is with our support team.</strong><p>Keep this reference for your records: <code>{ticketId}</code></p></div>
        </div>
      ) : (
        <form className="contact-form" onSubmit={submitContact}>
          <div className="contact-form-row">
            <label>Your name<input autoComplete="name" maxLength={100} name="name" onChange={(event) => setName(event.target.value)} required value={name} /></label>
            <label>Email address<input autoComplete="email" maxLength={254} name="email" onChange={(event) => setEmail(event.target.value)} required type="email" value={email} /></label>
          </div>
          <label>What can we help with?<input maxLength={150} name="subject" onChange={(event) => setSubject(event.target.value)} required value={subject} /></label>
          <label>Your message<textarea maxLength={4500} name="message" onChange={(event) => setMessage(event.target.value)} required rows={6} value={message} /></label>
          <p className="contact-form-note">Please don&apos;t include passwords, full card numbers, or wallet recovery phrases.</p>
          {error && <p className="contact-form-error" role="alert">{error}</p>}
          <button className="luxury-button luxury-button-primary" disabled={sending} type="submit">
            {sending ? "Sending message..." : "Send message"} <ArrowRight size={17} aria-hidden="true" />
          </button>
        </form>
      )}
      {!ticketId && <p className="contact-direct">Prefer email? <a href="mailto:support@skillduckcourses.site">support@skillduckcourses.site</a></p>}
    </div>
  );
}
