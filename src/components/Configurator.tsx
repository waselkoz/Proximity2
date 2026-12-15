"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Check, Mail } from "lucide-react";
import { submitInquiry } from "@/utils/submitInquiry";
import { SERVICES, FEATURES, PICK_EVENT, type Service } from "@/data/services";

// The inquiry form: pick what you need, add extras, send. The side panel sums up the request.
export default function Configurator() {
  const [type, setType] = useState<Service>(SERVICES[0]);
  const [features, setFeatures] = useState<string[]>([]);
  const [form, setForm] = useState({ name: "", email: "", details: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [sentTo, setSentTo] = useState("");

  // The services section (EstimateLink) announces which service was clicked.
  useEffect(() => {
    const pick = (e: Event) => {
      const match = SERVICES.find((t) => t.id === (e as CustomEvent<string>).detail);
      if (match) setType(match);
    };
    window.addEventListener(PICK_EVENT, pick);
    return () => window.removeEventListener(PICK_EVENT, pick);
  }, []);

  const featureNames = features.map((id) => FEATURES.find((f) => f.id === id)?.label).join(", ");

  const toggle = (id: string) =>
    setFeatures((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]));

  const submit = async (e: FormEvent) => {
    e.preventDefault(); // the browser has already validated the required email field
    setStatus("sending");
    try {
      await submitInquiry({
        name: form.name,
        email: form.email,
        service: `Software: ${type.label}`,
        details: `Features: ${featureNames || "None"}\n\n${form.details}`,
      });
      setSentTo(form.email);
      setStatus("sent");
      setForm({ name: "", email: "", details: "" });
      setFeatures([]);
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
      {/* Form */}
      <form onSubmit={submit} className="lg:col-span-7 rounded-3xl bg-white p-6 sm:p-10 text-ink">
        <fieldset>
          <legend className="text-lg font-bold">What are you building?</legend>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {SERVICES.map((t) => {
              const active = t.id === type.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setType(t)}
                  className={`relative rounded-2xl border-2 p-4 text-left transition-colors ${
                    active ? "border-crimson bg-crimson-soft" : "border-line hover:border-ink/25"
                  }`}
                >
                  <span className="block pr-5 font-semibold leading-snug">{t.label}</span>
                  <span className="mt-1 block text-sm text-body">{t.platforms.join(", ")}</span>
                  {active && (
                    <span className="absolute right-3 top-3 grid h-5 w-5 place-items-center rounded-full bg-crimson text-white">
                      <Check aria-hidden size={13} strokeWidth={3} />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="mt-9">
          <legend className="text-lg font-bold">
            Extra features <span className="font-medium text-body">(optional)</span>
          </legend>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {FEATURES.map((f) => {
              const active = features.includes(f.id);
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggle(f.id)}
                  className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-[15px] font-medium transition-colors ${
                    active ? "border-ink bg-ink text-white" : "border-line text-ink hover:border-ink/30"
                  }`}
                >
                  {active && <Check aria-hidden size={15} strokeWidth={2.5} />}
                  {f.label}
                </button>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="mt-9">
          <legend className="text-lg font-bold">Your details</legend>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Field label="Name">
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} autoComplete="name" className={inputClass} />
            </Field>
            <Field label="Email" required>
              <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} autoComplete="email" className={inputClass} />
            </Field>
            <div className="sm:col-span-2">
              <Field label="Tell us about the project">
                <textarea
                  rows={4}
                  value={form.details}
                  onChange={(e) => setForm({ ...form, details: e.target.value })}
                  placeholder="What should it do, who is it for, and when do you need it?"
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
          {status === "sending" ? "Sending…" : "Send request"}
        </button>
        <p role="status" className="mt-4 text-[15px]">
          {status === "sent" && (
            <span className="inline-flex items-start gap-2 text-ink">
              <Check aria-hidden size={18} className="mt-0.5 shrink-0 text-crimson" />
              <span>Request sent. We&apos;ll reply to <strong>{sentTo}</strong>.</span>
            </span>
          )}
          {status === "error" && (
            <span className="text-crimson">
              Your request didn&apos;t send. Check your connection and try again, or email{" "}
              <a href="mailto:hello@proximity.agency" className="underline">hello@proximity.agency</a>.
            </span>
          )}
        </p>
      </form>

      {/* Request summary */}
      <aside aria-label="Your request" className="lg:col-span-5">
        <div className="lg:sticky lg:top-28 rounded-3xl border border-white/10 bg-panel p-6 sm:p-8 text-white">
          <p className="text-sm font-semibold text-white/55">Your request</p>
          <p className="mt-3 font-display text-[clamp(2.2rem,4vw,3rem)] leading-[1] tracking-[-0.03em]">{type.label}</p>
          <p className="mt-3 text-white/60">{type.line}</p>

          <dl className="mt-8 divide-y divide-white/10 border-y border-white/10">
            <Row label="Platforms" value={type.platforms.join(", ")} />
            <Row label="Extras" value={featureNames || "None yet"} dim={!featureNames} />
          </dl>

          <p className="mt-6 text-sm leading-relaxed text-white/55">
            We reply with a few questions, then send a written plan, a timeline and a quote. No commitment needed.
          </p>
          <a href="mailto:hello@proximity.agency" className="mt-6 inline-flex items-center gap-2 font-semibold text-white hover:text-crimson-light transition-colors">
            <Mail aria-hidden size={18} /> hello@proximity.agency
          </a>
        </div>
      </aside>
    </div>
  );
}

const inputClass =
  "w-full h-12 rounded-xl border border-line bg-white px-4 text-base outline-none transition-colors focus:border-crimson focus:ring-4 focus:ring-crimson/10";

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold">
        {label} {required ? <span className="text-crimson" aria-hidden>*</span> : <span className="font-normal text-body">(optional)</span>}
      </span>
      {children}
    </label>
  );
}

function Row({ label, value, dim }: { label: string; value: string; dim?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-6 py-4">
      <dt className="text-sm text-white/55">{label}</dt>
      <dd className={`text-right font-semibold ${dim ? "font-normal text-white/45" : ""}`}>{value}</dd>
    </div>
  );
}
