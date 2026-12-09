"use client";

import { useState, type FormEvent } from "react";

// Paste your Formspree form link here (from formspree.io → your form → Integration).
const FORMSPREE_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactPage() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(`Formspree responded ${res.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <main className="bg-cream">

      {/* Hero: "Contact Us" title + contact info */}
      <section>
        <div className="px-6 pt-16 pb-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-navy leading-tight font-[family-name:var(--font-heading)]">
            Contact Us
          </h1>
          <div className="mx-auto mt-4 mb-8 w-16 h-1 rounded-full bg-accent" />
          <p className="mx-auto max-w-3xl text-xl md:text-2xl font-medium leading-snug text-navy/80">
            Have questions about EquityCare? Our events? Volunteer opportunities?
          </p>
          <p className="mt-4 text-xl md:text-2xl font-medium text-navy/80">
            Send us an email:{" "}
            <a href="mailto:equitycare.oc@gmail.com" className="text-accent font-semibold hover:underline">
              equitycare.oc@gmail.com
            </a>
          </p>
          <p className="mt-6 text-navy/60">Or fill out the form below.</p>
        </div>

        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="mx-auto max-w-3xl px-6 pb-20 pt-6">

          <div className="mb-6">
            <label htmlFor="name" className="block text-lg font-medium text-navy mb-2">
              Full Name <span className="text-sm font-normal text-navy/60">(required)</span>
            </label>
            <input id="name" type="text" name="name" required className="w-full rounded-md bg-white px-4 text-navy text-lg ring-1 ring-navy/20 outline-none transition focus:ring-2 focus:ring-accent h-12" />
          </div>

          <div className="mb-4">
            <label htmlFor="email" className="block text-lg font-medium text-navy mb-2">
              Email <span className="text-sm font-normal text-navy/60">(required)</span>
            </label>
            <input id="email" type="email" name="email" required className="w-full rounded-md bg-white px-4 text-navy text-lg ring-1 ring-navy/20 outline-none transition focus:ring-2 focus:ring-accent h-12" />
          </div>

          <div className="mb-6 flex items-center gap-3">
            <input type="checkbox" id="newsletter" name="newsletter" value="yes" className="w-5 h-5 accent-accent" />
            <label htmlFor="newsletter" className="text-base text-navy">
              Sign up for news and updates
            </label>
          </div>

          <div className="mb-6">
            <label htmlFor="subject" className="block text-lg font-medium text-navy mb-2">
              Subject <span className="text-sm font-normal text-navy/60">(required)</span>
            </label>
            <input id="subject" type="text" name="subject" required className="w-full rounded-md bg-white px-4 text-navy text-lg ring-1 ring-navy/20 outline-none transition focus:ring-2 focus:ring-accent h-12" />
          </div>

          <div className="mb-10">
            <label htmlFor="message" className="block text-lg font-medium text-navy mb-2">
              Message <span className="text-sm font-normal text-navy/60">(required)</span>
            </label>
            <textarea id="message" name="message" required rows={8} className="w-full rounded-md bg-white px-4 text-navy text-lg ring-1 ring-navy/20 outline-none transition focus:ring-2 focus:ring-accent py-3 resize-none" />
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="btn-primary !text-lg !px-10 !py-4"
          >
            {status === "sending" ? "Sending..." : "Submit"}
          </button>

          {status === "sent" && (
            <p role="status" className="mt-6 text-lg text-navy">
              Thanks for reaching out! We got your message and will get back to you soon.
            </p>
          )}
          {status === "error" && (
            <p role="alert" className="mt-6 text-lg text-accent-dark">
              Sorry, something went wrong. Please try again, or email us at equitycare.oc@gmail.com.
            </p>
          )}
        </form>
      </section>

      {/* Stay in Touch! */}
      <section className="bg-cream py-20 px-6 text-center border-t border-navy/10">
        <h2 className="text-navy font-bold text-5xl md:text-6xl leading-tight font-[family-name:var(--font-heading)]">
          Stay in Touch!
        </h2>
        <div className="mx-auto mt-4 w-16 h-1 rounded-full bg-accent" />
        <p className="mx-auto mt-6 max-w-xl text-navy/80 text-lg">
          Follow along for upcoming pop-up clinics, health tips, and photos from our events.
        </p>
        <a
          href="https://www.instagram.com/equitycare.oc/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary mt-8"
        >
          @equitycare.oc on Instagram
        </a>
      </section>

    </main>
  );
}
