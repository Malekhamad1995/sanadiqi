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
      <div role="status" className="mt-6 flex animate-[pop_.5s_ease-out_both] items-start gap-3 rounded-2xl bg-blue-light/50 p-5 text-lg font-bold text-teal">
        <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-orange-dark" aria-hidden />
        {c.sent}
      </div>
    );
  }

  const field =
    "mt-1.5 w-full rounded-2xl border-2 border-blue-light bg-cream/50 px-4 text-lg text-ink transition-[border-color,box-shadow] placeholder:text-ink-soft/60 focus:border-teal focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-light/60";
  const label = "block text-[0.98rem] font-extrabold text-teal";

  return (
    <form onSubmit={onSubmit} noValidate className="mt-6 grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="cf-name" className={label}>
          {c.fields.name}
        </label>
        <input id="cf-name" name="name" autoComplete="name" className={`${field} h-13 py-3`} />
      </div>
      <div>
        <label htmlFor="cf-email" className={label}>
          {c.fields.email} <span className="font-bold text-orange-dark">*</span>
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
          className={`${field} h-13 py-3 ${errors.email ? "!border-orange-dark" : ""}`}
        />
        {errors.email && (
          <p id="cf-email-err" className="mt-1.5 text-sm font-bold text-orange-dark">
            {errors.email}
          </p>
        )}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="cf-phone" className={label}>
          {c.fields.phone}
        </label>
        <input id="cf-phone" name="phone" type="tel" dir="ltr" autoComplete="tel" className={`${field} h-13 py-3`} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="cf-message" className={label}>
          {c.fields.message} <span className="font-bold text-orange-dark">*</span>
        </label>
        <textarea
          id="cf-message"
          name="message"
          rows={5}
          required
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "cf-message-err" : undefined}
          className={`${field} py-3 ${errors.message ? "!border-orange-dark" : ""}`}
        />
        {errors.message && (
          <p id="cf-message-err" className="mt-1.5 text-sm font-bold text-orange-dark">
            {errors.message}
          </p>
        )}
      </div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button
          type="submit"
          disabled={state.status === "sending"}
          className="inline-flex h-14 items-center justify-center rounded-2xl bg-teal px-8 text-lg font-extrabold text-cream shadow-[0_12px_24px_-12px_rgb(15_76_92/0.8)] transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-teal-3 disabled:opacity-60"
        >
          {state.status === "sending" ? c.sending : c.send}
        </button>
        {state.status === "error" && (
          <p role="alert" className="font-bold text-orange-dark">
            {state.message}
          </p>
        )}
      </div>
    </form>
  );
}
