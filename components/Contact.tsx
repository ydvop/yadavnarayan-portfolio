"use client";

import { type FormEvent, useState } from "react";
import { site } from "@/lib/site";

export function Contact() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setState("sending");
    try {
      const res = await fetch(site.formEndpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error();
      form.reset();
      setState("sent");
    } catch {
      setState("error");
    }
  };

  return (
    <section id="contact" className="shell" aria-labelledby="contact-title">
      <div className="contact">
        <div className="contact-copy">
          <h2 id="contact-title">
            <span>Have an event, a film</span> <span>or a product in mind?</span>
          </h2>
          <a className="quiet" href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </div>
        <form className="contact-form" onSubmit={submit}>
          <input className="trap" type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <label className="field">
            <span className="mute">Name</span>
            <input name="name" autoComplete="name" required />
          </label>
          <label className="field">
            <span className="mute">Email</span>
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label className="field field-wide">
            <span className="mute">Message</span>
            <textarea name="message" rows={1} required />
          </label>
          <button className="button" type="submit" disabled={state === "sending"}>
            {state === "sending" ? "Sending" : "Send"}
          </button>
          <p aria-live="polite" className="mute">
            {state === "sent" && "Sent. I'll reply by email."}
            {state === "error" && "That didn't send. Please try again, or email me directly."}
          </p>
        </form>
      </div>
    </section>
  );
}
