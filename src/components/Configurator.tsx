"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Check, Mail } from "lucide-react";
import { submitInquiry } from "@/utils/submitInquiry";
import { PICK_EVENT, type Service } from "@/data/services";
import type { Locale } from "@/i18n/config";
import type { Dict } from "@/i18n/en";

// The inquiry form: pick what you need, add your details, send. The side panel sums up the request.
export default function Configurator({ lang, services, t }: { lang: Locale; services: Service[]; t: Dict["form"] }) {
  const [type, setType] = useState<Service>(services[0]);
  const [form, setForm] = useState({ name: "", email: "", details: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [sentTo, setSentTo] = useState("");

  // The services section (EstimateLink) announces which service was clicked.
  useEffect(() => {
    const pick = (e: Event) => {
      const match = services.find((s) => s.id === (e as CustomEvent<string>).detail);
      if (match) setType(match);
    };
    window.addEventListener(PICK_EVENT, pick);
    return () => window.removeEventListener(PICK_EVENT, pick);
  }, [services]);

  const submit = async (e: FormEvent) => {
    e.preventDefault(); // the browser has already validated the required email field
    setStatus("sending");
    try {
      await submitInquiry({
        name: form.name,
        email: form.email,
        service: `Software: ${type.label} (${lang.toUpperCase()})`, // the language tells us which one to reply in
        details: form.details,
      });
      setSentTo(form.email);
      setStatus("sent");
      setForm({ name: "", email: "", details: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
      {/* Form */}
      <form onSubmit={submit} className="lg:col-span-7 rounded-3xl bg-white p-6 sm:p-10 text-ink">
        <fieldset>
          <legend className="text-lg font-bold">{t.building}</legend>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {services.map((s) => {
              const active = s.id === type.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setType(s)}
                  className={`relative rounded-2xl border-2 p-4 text-start transition-colors ${
                    active ? "border-crimson bg-crimson-soft" : "border-line hover:border-ink/25"
                  }`}
                >
                  <span className="block pe-5 font-semibold leading-snug">{s.label}</span>
                  <span className="mt-1 block text-sm text-body">{s.platforms}</span>
                  {active && (
                    <span className="absolute end-3 top-3 grid h-5 w-5 place-items-center rounded-full bg-crimson text-white">
                      <Check aria-hidden size={13} strokeWidth={3} />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="mt-9">
          <legend className="text-lg font-bold">{t.details}</legend>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Field label={t.name} optional={t.optional}>
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} autoComplete="name" className={inputClass} />
            </Field>
            <Field label={t.email} optional={t.optional} required>
              <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} autoComplete="email" className={inputClass} />
            </Field>
            <div className="sm:col-span-2">
              <Field label={t.about} optional={t.optional}>
                <textarea
                  rows={4}
                  value={form.details}
                  onChange={(e) => setForm({ ...form, details: e.target.value })}
                  placeholder={t.placeholder}
                  className={`${inputClass} h-auto py-3 resize-y placeholder:text-body/60`}
                />
              </Field>
            </div>
          </div>
        </fieldset>

        <button
          type="submit"
          disabled={status === "sending"}
          className="mt-8 inline-flex h-13 w-full sm:w-auto items-center justify-center rounded-full bg-crimson px-9 text-base font-semibold text-white transition-colors hover:bg-crimson-dark disabled:opacity-60"
        >
          {status === "sending" ? t.sending : t.send}
        </button>
        <p role="status" className="mt-4 text-[15px]">
          {status === "sent" && (
            <span className="inline-flex items-start gap-2 text-ink">
              <Check aria-hidden size={18} className="mt-0.5 shrink-0 text-crimson" />
              <span>{withEmail(t.sent, <strong dir="ltr">{sentTo}</strong>)}</span>
            </span>
          )}
          {status === "error" && (
            <span className="text-crimson">
              {withEmail(t.error, <a href="mailto:proximitywa@gmail.com" dir="ltr" className="underline">proximitywa@gmail.com</a>)}
            </span>
          )}
        </p>
      </form>

      {/* Request summary */}
      <aside aria-label={t.summary} className="lg:col-span-5">
        <div className="lg:sticky lg:top-28 rounded-3xl border border-white/10 bg-panel p-6 sm:p-8 text-white">
          <p className="text-sm font-semibold text-white/55">{t.summary}</p>
          <p className="mt-3 font-display text-[clamp(2.2rem,4vw,3rem)] leading-[1] tracking-[-0.03em]">{type.label}</p>
          <p className="mt-3 text-white/60">{type.line}</p>

          <dl className="mt-8 divide-y divide-white/10 border-y border-white/10">
            <Row label={t.platforms} value={type.platforms} />
          </dl>

          <p className="mt-6 text-sm leading-relaxed text-white/55">
            {t.note}
          </p>
          <a href="mailto:proximitywa@gmail.com" className="mt-6 inline-flex items-center gap-2 font-semibold text-white hover:text-crimson-light transition-colors">
            <Mail aria-hidden size={18} /> proximitywa@gmail.com
          </a>
        </div>
      </aside>
    </div>
  );
}

const inputClass =
  "w-full h-12 rounded-xl border border-line bg-white px-4 text-base outline-none transition-colors focus:border-crimson focus:ring-4 focus:ring-crimson/10";

/** Puts a piece of markup where {email} sits in a translated sentence. */
function withEmail(sentence: string, email: React.ReactNode) {
  const [before, after] = sentence.split("{email}");
  return <>{before}{email}{after}</>;
}

function Field({ label, optional, required, children }: { label: string; optional: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold">
        {label} {required ? <span className="text-crimson" aria-hidden>*</span> : <span className="font-normal text-body">{optional}</span>}
      </span>
      {children}
    </label>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-6 py-4">
      <dt className="text-sm text-white/55">{label}</dt>
      <dd className="text-end font-semibold">{value}</dd>
    </div>
  );
}
