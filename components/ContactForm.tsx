"use client";

import { useRef, useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";

export function ContactForm() {
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");
  const [isError, setIsError] = useState(false);

  function clearContactValidity() {
    emailRef.current?.setCustomValidity("");
    phoneRef.current?.setCustomValidity("");
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    if (!email && !phone) {
      const msg = "Please provide an email address or mobile number.";
      emailRef.current?.setCustomValidity(msg);
      emailRef.current?.reportValidity();
      setIsError(true);
      setStatus(msg);
      return;
    }
    setSending(true);
    setStatus("");
    setIsError(false);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(data)),
      });
      const result = await response.json();
      setIsError(!response.ok);
      setStatus(result.message || "Something went wrong. Please try again.");
      if (response.ok) form.reset();
    } catch {
      setIsError(true);
      setStatus("Could not send your message. Please try again later.");
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="portfolio-contact-form" onSubmit={submit}>
      <div className="portfolio-contact-row">
        <label>
          Name
          <input
            name="name"
            autoComplete="name"
            minLength={2}
            maxLength={80}
            required
            placeholder="Your name"
          />
        </label>
        <label>
          Email
          <input
            ref={emailRef}
            name="email"
            type="email"
            autoComplete="email"
            maxLength={160}
            onInput={clearContactValidity}
            placeholder="you@example.com"
          />
        </label>
      </div>
      <div className="portfolio-contact-row">
        <label>
          Mobile number
          <input
            ref={phoneRef}
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={25}
            onInput={clearContactValidity}
            placeholder="Your mobile number"
          />
        </label>
        <label>
          LinkedIn or business profile (optional)
          <input
            name="profileUrl"
            type="url"
            maxLength={500}
            placeholder="https://"
          />
        </label>
      </div>
      <label>
        Message
        <textarea
          name="message"
          minLength={10}
          maxLength={5000}
          rows={5}
          required
          placeholder="Tell me a little about your project or opportunity."
        />
      </label>
      <div className="portfolio-contact-honeypot" aria-hidden="true">
        <label>
          Website
          <input name="company_url" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="portfolio-contact-footer">
        <button type="submit" disabled={sending}>
          {sending ? "Sending…" : "Send message"} <ArrowUpRight size={17} aria-hidden="true" />
        </button>
        <p
          className={`portfolio-contact-status ${isError ? "portfolio-contact-status-error" : ""}`}
          role="status"
          aria-live="polite"
        >
          {status}
        </p>
      </div>
    </form>
  );
}
