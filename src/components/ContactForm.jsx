"use client";

import { useEffect, useRef, useState } from "react";
import { buildWhatsAppHref } from "@/data/site";
import { CONTACT_FORM_DATA } from "@/data/contact";
import { buildContactWhatsAppUrl, contactFormSchema } from "@/lib/contact-schema";
import { WhatsAppIcon } from "@/components/Icons";
import { trackEvent } from "@/lib/analytics";

const INPUT_CLASS = "w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-sm text-navy placeholder:text-body/60";

export function ContactForm() {
  const [name, setName] = useState("");
  const [businessType, setBusinessType] = useState(CONTACT_FORM_DATA.businessTypes[0]);
  const [phoneOrWhatsapp, setPhoneOrWhatsapp] = useState("");
  const [services, setServices] = useState([CONTACT_FORM_DATA.serviceOptions[0]]);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState(null);
  const resultRef = useRef(null);

  useEffect(() => {
    if (result) resultRef.current?.focus();
  }, [result]);

  function toggleService(label) {
    setServices((prev) => (prev.includes(label) ? prev.filter((x) => x !== label) : [...prev, label]));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const parsed = contactFormSchema.safeParse({ name, businessType, phoneOrWhatsapp, services, message, website });
    if (!parsed.success) {
      const nextErrors = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || "form");
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
      setErrors(nextErrors);
      setResult({ delivered: false, message: "Please fix the highlighted fields above.", whatsappUrl: buildWhatsAppHref() });
      return;
    }

    setErrors({});
    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const payload = await res.json();
      if (payload.fieldErrors) setErrors(payload.fieldErrors);
      const delivered = Boolean(res.ok && payload.delivered);
      if (delivered) trackEvent("contact_submit", { delivered: true });
      setResult({
        delivered,
        message: payload.message || (delivered ? "Your enquiry has been delivered." : "One more step: send your enquiry on WhatsApp."),
        whatsappUrl: payload.whatsappUrl || buildContactWhatsAppUrl(parsed.data),
      });
    } catch {
      setResult({
        delivered: false,
        message: "One more step: send your enquiry on WhatsApp.",
        whatsappUrl: buildContactWhatsAppUrl(parsed.data),
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="lg:col-span-7 space-y-5 rounded-xl border border-line bg-paper p-6 sm:p-8">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} className="hidden" aria-hidden="true" />
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="block text-sm font-semibold text-navy mb-1.5">Your name</label>
          <input id="c-name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Aarav Patel" className={INPUT_CLASS} />
          {errors.name ? <p className="mt-1 text-xs font-semibold text-navy">{errors.name}</p> : null}
        </div>
        <div>
          <label htmlFor="c-type" className="block text-sm font-semibold text-navy mb-1.5">Business type</label>
          <select id="c-type" value={businessType} onChange={(e) => setBusinessType(e.target.value)} className={INPUT_CLASS}>
            {CONTACT_FORM_DATA.businessTypes.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="c-phone" className="block text-sm font-semibold text-navy mb-1.5">Phone or WhatsApp number</label>
        <input id="c-phone" type="tel" value={phoneOrWhatsapp} onChange={(e) => setPhoneOrWhatsapp(e.target.value)} placeholder="Include country or city code" className={INPUT_CLASS} />
        {errors.phoneOrWhatsapp ? <p className="mt-1 text-xs font-semibold text-navy">{errors.phoneOrWhatsapp}</p> : null}
      </div>

      <fieldset>
        <legend className="block text-sm font-semibold text-navy mb-2">Services needed</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {CONTACT_FORM_DATA.serviceOptions.map((option) => (
            <label key={option} className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-line bg-tint px-3 py-2 text-sm text-navy">
              <input type="checkbox" checked={services.includes(option)} onChange={() => toggleService(option)} className="h-4 w-4 accent-blue" />
              <span>{option}</span>
            </label>
          ))}
        </div>
        {errors.services ? <p className="mt-1 text-xs font-semibold text-navy">{errors.services}</p> : null}
      </fieldset>

      <div>
        <label htmlFor="c-msg" className="block text-sm font-semibold text-navy mb-1.5">Short message</label>
        <textarea id="c-msg" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Tell us about your business and what you need." className={INPUT_CLASS} />
        {errors.message ? <p className="mt-1 text-xs font-semibold text-navy">{errors.message}</p> : null}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <button type="submit" disabled={sending} className="rounded-xl bg-blue px-6 py-3 text-sm font-semibold text-paper hover:opacity-90 disabled:opacity-60 cursor-pointer">
          {sending ? "Sending..." : "Send enquiry"}
        </button>
        <span className="text-xs text-body">{CONTACT_FORM_DATA.directNote}</span>
      </div>

      {result ? (
        <div ref={resultRef} tabIndex={-1} role="status" aria-live="polite" className="rounded-xl border border-line bg-tint p-4 space-y-3">
          <p className="text-sm font-semibold text-navy">{result.message}</p>
          <a href={result.whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-orange px-4 py-2 text-xs font-semibold text-navy">
            <WhatsAppIcon />
            <span>Open pre-filled WhatsApp message</span>
          </a>
        </div>
      ) : null}
    </form>
  );
}
