"use client";

import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { services, site } from "@/lib/site";

const types = [
  { v: "proposal", label: "Request a proposal", hint: "Scope a project or service" },
  { v: "documents", label: "Prequalification documents", hint: "Registrations and certificates" },
  { v: "general", label: "General enquiry", hint: "Anything else" },
];
const submitLabel: Record<string, string> = { proposal: "Send proposal request", documents: "Request documents", general: "Send enquiry" };

const selectCls = "select-chevron";
const field = "mt-1.5 block min-h-12 w-full rounded-md border border-line bg-white px-3.5 text-base text-ink placeholder:text-muted/60 focus:border-amber focus:outline-none focus:ring-2 focus:ring-amber/30";

export function ContactForm() {
  const [type, setType] = useState("proposal");
  const [service, setService] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error" | "invalid">("idle");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const t = params.get("type"); if (t && types.some((x) => x.v === t)) setType(t);
    const s = params.get("service"); if (s && services.some((x) => x.slug === s)) setService(s);
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) { setStatus("invalid"); form.reportValidity(); return; }
    setStatus("sending");
    try {
      const data = new FormData(form);
      const label = types.find((t) => t.v === data.get("type"))?.label ?? "Enquiry";
      const svc = services.find((x) => x.slug === data.get("service"))?.name ?? String(data.get("service") ?? "");
      data.set("subject", `${label}: ${svc} (Danube Energy website)`);
      data.set("service", svc);
      data.set("type", label);
      const res = await fetch(site.form.endpoint, { method: "POST", headers: { Accept: "application/json" }, body: data });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.success) throw new Error();
      setStatus("sent"); form.reset(); setService("");
    } catch { setStatus("error"); }
  }

  if (status === "sent") {
    return (
      <div className="rounded-lg border border-line bg-white p-8" role="status">
        <CheckCircle2 className="size-10 text-moss" aria-hidden />
        <h2 className="mt-4 text-2xl font-semibold">Thank you. We have your request.</h2>
        <p className="mt-2 text-muted">Our team will review it and come back to you with a clear, practical response.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate action={site.form.endpoint} method="POST" className="rounded-lg border border-line bg-white p-6 sm:p-8">
      <input type="hidden" name="access_key" value={site.form.accessKey} />
      <input type="hidden" name="from_name" value="Danube Energy website" />
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden />
      <fieldset>
        <legend className="text-sm font-semibold">What do you need?</legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {types.map((t) => (
            <label key={t.v} className="group flex cursor-pointer flex-col rounded-md border border-line px-4 py-3 transition-colors hover:border-ink/40 has-[:checked]:border-forest has-[:checked]:bg-forest has-[:checked]:text-cream has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-amber">
              <input type="radio" name="type" value={t.v} checked={type === t.v} onChange={() => setType(t.v)} className="sr-only" />
              <span className="text-sm font-semibold">{t.label}</span>
              <span className="text-xs text-muted group-has-[:checked]:text-sand/75">{t.hint}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-medium">Full name <span className="text-amber">*</span><input name="name" required autoComplete="name" className={field} /></label>
        <label className="text-sm font-medium">Company<input name="company" autoComplete="organization" className={field} /></label>
        <label className="text-sm font-medium">Email <span className="text-amber">*</span><input name="email" type="email" required autoComplete="email" className={field} /></label>
        <label className="text-sm font-medium">Phone<input name="phone" type="tel" autoComplete="tel" className={field} /></label>
        <label className="text-sm font-medium">Service <span className="text-amber">*</span>
          <select name="service" required value={service} onChange={(e) => setService(e.target.value)} className={`${field} ${selectCls}`}>
            <option value="" disabled>Select a service</option>
            {services.map((s) => <option key={s.slug} value={s.slug}>{s.name}</option>)}
            <option value="full-epic">Full EPIC scope / multiple services</option>
            <option value="other">Other / not sure</option>
          </select>
        </label>
        <label className="text-sm font-medium">Environment
          <select name="environment" defaultValue="" className={`${field} ${selectCls}`}>
            <option value="">Select</option><option>Onshore</option><option>Swamp</option><option>Offshore</option><option>Not sure yet</option>
          </select>
        </label>
        <label className="text-sm font-medium">Work location<input name="location" placeholder="e.g. Warri, Delta State" className={field} /></label>
        <label className="text-sm font-medium">Timeline<input name="timeline" placeholder="e.g. Mobilise in Q1" className={field} /></label>
        <label className="text-sm font-medium sm:col-span-2">Scope and requirements <span className="text-amber">*</span>
          <textarea name="message" required rows={6} placeholder="Scope of work, quantities, specifications and anything else we should know" className={`${field} py-3`} />
        </label>
        <label className="flex items-start gap-3 text-sm sm:col-span-2">
          <input type="checkbox" name="consent" required className="mt-0.5 size-5 accent-amber" />
          I agree to Danube Energy contacting me about this enquiry. <span className="text-amber">*</span>
        </label>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <button type="submit" disabled={status === "sending"} className="inline-flex min-h-12 items-center gap-2 rounded-md bg-amber px-6 text-sm font-semibold text-forest-deep hover:bg-amber-dark hover:text-cream disabled:opacity-60">
          {status === "sending" ? "Sending…" : submitLabel[type]} <ArrowRight className="size-4" aria-hidden />
        </button>
        <p role="status" className="text-sm">
          {status === "invalid" && <span className="text-red-700">Please fill in the required fields marked *.</span>}
          {status === "error" && <span className="text-red-700">Something went wrong sending your request. Please try again, or email <a className="underline" href={`mailto:${site.email}`}>{site.email}</a>.</span>}
        </p>
      </div>
    </form>
  );
}
