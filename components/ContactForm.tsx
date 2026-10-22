"use client";

import { contactPage } from "@/lib/content";

const inputCls =
  "w-full rounded-xl border border-border bg-white px-4 py-3.5 text-[15px] text-foreground placeholder:text-muted/50 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20";
const labelCls = "mb-2 block text-sm font-medium text-foreground";

/**
 * Simple contact form. There is no backend on the static site, so submitting
 * opens the visitor's email app with the message pre-filled and addressed to
 * support - no data leaves the browser until the visitor sends it themselves.
 */
export default function ContactForm({ email }: { email: string }) {
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const fromEmail = String(data.get("email") ?? "").trim();
    const subject = String(data.get("subject") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const subjectLine = subject || "Support request";
    const body = `Name: ${name}\nEmail: ${fromEmail}\n\n${message}`;

    window.location.href = `mailto:${email}?subject=${encodeURIComponent(
      subjectLine,
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <div className="rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-10">
      <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
        {contactPage.form.heading}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        {contactPage.form.intro}
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className={labelCls}>
              {contactPage.form.labels.name}
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder={contactPage.form.placeholders.name}
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="email" className={labelCls}>
              {contactPage.form.labels.email}
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder={contactPage.form.placeholders.email}
              className={inputCls}
            />
          </div>
        </div>

        <div>
          <label htmlFor="subject" className={labelCls}>
            {contactPage.form.labels.subject}
          </label>
          <input
            id="subject"
            name="subject"
            type="text"
            placeholder={contactPage.form.placeholders.subject}
            className={inputCls}
          />
        </div>

        <div>
          <label htmlFor="message" className={labelCls}>
            {contactPage.form.labels.message}
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            placeholder={contactPage.form.placeholders.message}
            className={`${inputCls} resize-y`}
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-accent px-7 py-3.5 text-base font-semibold text-white shadow-sm transition-colors hover:bg-accent-2"
        >
          {contactPage.form.submit}
        </button>
      </form>
    </div>
  );
}
