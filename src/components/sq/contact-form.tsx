"use client";

import { CheckCircle2 } from "lucide-react";
import { type FormEvent, useState } from "react";

import type { Dict, Locale } from "@/content/site";

type State = { status: "idle" | "sending" | "sent" | "error"; message?: string };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactForm({ t, lang }: { t: Dict; lang: Locale }) {
  const c = t.contact;
  const [state, setState] = useState<State>({ status: "idle" });
  const [errors, setErrors] = useState<{ email?: string; message?: string }>({});

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const data = {
      name: String(f.get("name") ?? "").trim(),
      email: String(f.get("email") ?? "").trim(),
      phone: String(f.get("phone") ?? "").trim(),
      message: String(f.get("message") ?? "").trim(),
      website: String(f.get("website") ?? ""),
      lang,
    };
    const next: typeof errors = {};
    if (!EMAIL.test(data.email)) next.email = c.errors.email;
    if (!data.message) next.message = c.errors.message;
    setErrors(next);
    if (next.email || next.message) return;

    setState({ status: "sending" });
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(data) });
      setState(res.ok ? { status: "sent" } : { status: "error", message: c.errors.server });
    } catch {
      setState({ status: "error", message: c.errors.offline });
    }
  };

  if (state.status === "sent") {
    return (
      <div role="status" className="mt-6 flex animate-[pop_.5s_ease-out_both] items-start gap-3 rounded-xl bg-tint p-5 text-lg font-bold text-title">
        <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-orange" aria-hidden />
        {c.sent}
      </div>
    );
  }

  // The site-wide focus outline is replaced here by the border and the soft ring.
  const field =
    "mt-2 w-full rounded-xl border-2 bg-page/50 px-4 text-lg text-ink transition-[border-color,box-shadow,background-color] focus:!rounded-xl focus:!outline-none focus:ring-4";
  const ok = "border-line hover:border-title/30 focus:border-green focus:ring-green/15 dark:border-title/25 dark:focus:border-orange dark:focus:ring-orange/25";
  const bad = "border-danger focus:ring-danger/20";
  const label = "block text-base font-bold text-title";
  const error = "mt-2 text-sm font-bold text-danger";

  return (
    <form onSubmit={onSubmit} noValidate className="mt-6 grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="cf-name" className={label}>
          {c.fields.name}
        </label>
        <input id="cf-name" name="name" autoComplete="name" className={`${field} ${ok} h-13 py-3`} />
      </div>
      <div>
        <label htmlFor="cf-email" className={label}>
          {c.fields.email} <span className="text-danger">*</span>
        </label>
        <input
          id="cf-email"
          name="email"
          type="email"
          dir="ltr"
          autoComplete="email"
          required
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "cf-email-err" : undefined}
          className={`${field} h-13 py-3 ${errors.email ? bad : ok}`}
        />
        {errors.email && (
          <p id="cf-email-err" className={error}>
            {errors.email}
          </p>
        )}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="cf-phone" className={label}>
          {c.fields.phone}
        </label>
        <input id="cf-phone" name="phone" type="tel" dir="ltr" autoComplete="tel" className={`${field} ${ok} h-13 py-3`} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="cf-message" className={label}>
          {c.fields.message} <span className="text-danger">*</span>
        </label>
        <textarea
          id="cf-message"
          name="message"
          rows={5}
          required
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "cf-message-err" : undefined}
          className={`${field} py-3 ${errors.message ? bad : ok}`}
        />
        {errors.message && (
          <p id="cf-message-err" className={error}>
            {errors.message}
          </p>
        )}
      </div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button
          type="submit"
          disabled={state.status === "sending"}
          className="inline-flex h-14 items-center justify-center rounded-xl bg-green px-10 text-lg font-bold text-white transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-forest focus-visible:!rounded-xl active:translate-y-0 disabled:pointer-events-none disabled:opacity-60 dark:bg-orange dark:hover:bg-orange-deep"
        >
          {state.status === "sending" ? c.sending : c.send}
        </button>
        {state.status === "error" && (
          <p role="alert" className="font-bold text-danger">
            {state.message}
          </p>
        )}
      </div>
    </form>
  );
}
