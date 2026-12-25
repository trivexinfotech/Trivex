"use client";

import { useEffect, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, MapPin, Phone } from "lucide-react";
import { buildWhatsAppHref, siteConfig } from "@/data/site";
import { PILLARS } from "@/data/content";
import {
  BUSINESS_TYPE_OPTIONS,
  SERVICE_CHIP_OPTIONS,
  buildContactWhatsAppUrl,
  contactFormSchema,
} from "@/lib/contact-schema";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/SectionPrimitives";
import { trackEvent } from "@/lib/analytics";

const FIELD_INPUT_CLASS =
  "w-full border border-ink/15 bg-frost/80 px-3.5 py-2.5 text-sm text-ink placeholder:text-body/60";

export function ContactSection() {
  const [result, setResult] = useState(null);
  const resultRef = useRef(null);
  const directWhatsappHref = buildWhatsAppHref(siteConfig.defaultWhatsappMessage);

  const {
    register,
    handleSubmit,
    control,
    setValue,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(contactFormSchema),
    shouldFocusError: false,
    defaultValues: {
      name: "",
      businessType: BUSINESS_TYPE_OPTIONS[0],
      phoneOrWhatsapp: "",
      services: ["Websites & stores"],
      message: "",
      website: "",
    },
  });

  const selectedServices = useWatch({ control, name: "services" }) ?? [];

  useEffect(() => {
    if (result) resultRef.current?.focus();
  }, [result]);

  function toggleService(label) {
    const next = selectedServices.includes(label)
      ? selectedServices.filter((item) => item !== label)
      : [...selectedServices, label];
    setValue("services", next, { shouldValidate: true });
  }

  function onInvalid() {
    setResult({
      delivered: false,
      error: true,
      message: "Please fix the highlighted fields before sending.",
      whatsappUrl: directWhatsappHref,
    });
  }

  async function onSubmit(data) {
    setResult(null);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const payload = await response.json();

      if (payload.fieldErrors) {
        for (const [key, msg] of Object.entries(payload.fieldErrors)) {
          setError(key, { message: msg });
        }
      }

      const fallbackWa = payload.whatsappUrl || buildContactWhatsAppUrl(data);
      if (!response.ok) {
        setResult({
          delivered: false,
          error: true,
          message:
            payload.message || "Could not send right now. Please continue on WhatsApp.",
          whatsappUrl: fallbackWa,
        });
        return;
      }

      const delivered = Boolean(payload.delivered);
      if (delivered) {
        trackEvent("contact_submit", { businessType: data.businessType, delivered: true });
      }

      setResult({
        delivered,
        message:
          payload.message ||
          (delivered
            ? "Your enquiry has been delivered."
            : "One more step: send your enquiry on WhatsApp."),
        whatsappUrl: fallbackWa,
      });
    } catch {
      setResult({
        delivered: false,
        error: true,
        message: "Network issue. One more step: send your enquiry on WhatsApp.",
        whatsappUrl: buildContactWhatsAppUrl(data),
      });
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-10 mx-auto max-w-7xl px-6 pb-20 pt-8 sm:px-8 lg:pb-28"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5 space-y-6">
          <SectionHeading
            index="09 · Contact"
            headingId="contact-heading"
            barColorClass="bg-orange"
            title="Tell us what your business needs next"
            description="Share your business type and what you want to improve. Reply by WhatsApp, phone, or the form here for a clear scope and quote."
            descriptionClassName="mt-4 text-[16px] leading-relaxed text-body"
          />

          <div className="folded-plane chamfer-tr bg-mist/70 p-6 space-y-4">
            <Button asChild className="w-full py-3">
              <a
                href={directWhatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("whatsapp_click", { location: "contact_panel" })}
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </Button>

            <div className="space-y-3 border-t border-ink/10 pt-4 text-sm">
              <a
                href={siteConfig.phoneHref}
                onClick={() => trackEvent("call_click", { location: "contact_panel" })}
                className="flex items-center gap-3 font-medium text-ink hover:text-blue-ink transition-colors"
              >
                <Phone className="h-4 w-4 text-blue shrink-0" aria-hidden="true" />
                <span>{siteConfig.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-3 font-medium text-ink hover:text-blue-ink transition-colors"
              >
                <Mail className="h-4 w-4 text-coral shrink-0" aria-hidden="true" />
                <span>{siteConfig.email}</span>
              </a>
              <div className="flex items-center gap-3 text-body">
                <MapPin className="h-4 w-4 text-violet shrink-0" aria-hidden="true" />
                <span>{siteConfig.serviceArea}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 relative">
          <div aria-hidden="true" className="h-1.5 w-full bg-spectrum" />
          <form
            onSubmit={handleSubmit(onSubmit, onInvalid)}
            noValidate
            className="folded-plane chamfer-tr-lg bg-paper p-6 sm:p-8 space-y-5"
          >
            <div className="hidden" aria-hidden="true">
              <label htmlFor="contact-website">Leave this blank</label>
              <input id="contact-website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-semibold text-ink mb-1.5">
                  Your name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "contact-name-err" : undefined}
                  placeholder="e.g. Aarav Patel"
                  className={FIELD_INPUT_CLASS}
                  {...register("name")}
                />
                {errors.name && (
                  <p id="contact-name-err" className="mt-1.5 text-xs font-medium text-coral">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-business-type" className="block text-sm font-semibold text-ink mb-1.5">
                  Business type
                </label>
                <select
                  id="contact-business-type"
                  aria-invalid={Boolean(errors.businessType)}
                  className={FIELD_INPUT_CLASS}
                  {...register("businessType")}
                >
                  {BUSINESS_TYPE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {errors.businessType && (
                  <p className="mt-1.5 text-xs font-medium text-coral">
                    {errors.businessType.message}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="contact-phone" className="block text-sm font-semibold text-ink mb-1.5">
                Phone or WhatsApp number
              </label>
              <input
                id="contact-phone"
                type="tel"
                aria-invalid={Boolean(errors.phoneOrWhatsapp)}
                aria-describedby={errors.phoneOrWhatsapp ? "contact-phone-err" : undefined}
                placeholder="Include country or city code"
                className={FIELD_INPUT_CLASS}
                {...register("phoneOrWhatsapp")}
              />
              {errors.phoneOrWhatsapp && (
                <p id="contact-phone-err" className="mt-1.5 text-xs font-medium text-coral">
                  {errors.phoneOrWhatsapp.message}
                </p>
              )}
            </div>

            <fieldset>
              <legend className="block text-sm font-semibold text-ink mb-2">
                What do you need help with?
              </legend>
              <div className="flex flex-wrap gap-2">
                {SERVICE_CHIP_OPTIONS.map((option) => {
                  const selected = selectedServices.includes(option.label);
                  const pillar = PILLARS[option.pillar];
                  return (
                    <button
                      key={option.label}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => toggleService(option.label)}
                      className="inline-flex items-center gap-2 border px-3 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer"
                      style={{
                        borderColor: selected ? pillar.accentHex : "rgba(13, 21, 45, 0.14)",
                        backgroundColor: selected ? pillar.softBg : "#FFFFFF",
                        color: selected ? pillar.textHex : "#0D152D",
                      }}
                    >
                      <span className="h-2 w-2 shrink-0" style={{ backgroundColor: pillar.accentHex }} aria-hidden="true" />
                      <span>{option.label}</span>
                    </button>
                  );
                })}
              </div>
              {errors.services && (
                <p className="mt-1.5 text-xs font-medium text-coral">{errors.services.message}</p>
              )}
            </fieldset>

            <div>
              <label htmlFor="contact-message" className="block text-sm font-semibold text-ink mb-1.5">
                Short message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "contact-msg-err" : undefined}
                placeholder="Tell us about your business, current site (if any), and what you want to achieve."
                className={FIELD_INPUT_CLASS}
                {...register("message")}
              />
              {errors.message && (
                <p id="contact-msg-err" className="mt-1.5 text-xs font-medium text-coral">
                  {errors.message.message}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <Button type="submit" disabled={isSubmitting} className="px-6 py-3">
                {isSubmitting ? "Sending enquiry..." : "Send enquiry"}
              </Button>
              <span className="text-xs text-body">No spam. Direct reply from {siteConfig.brandName}.</span>
            </div>

            {result && (
              <div
                ref={resultRef}
                tabIndex={-1}
                role="status"
                aria-live="polite"
                className={`border-l-4 p-4 space-y-3 ${
                  result.delivered
                    ? "border-blue bg-mist text-ink"
                    : result.error
                    ? "border-coral bg-[#FFF5F7] text-ink"
                    : "border-orange bg-[#FFF9F2] text-ink"
                }`}
              >
                <p className="text-sm font-semibold">{result.message}</p>
                <Button asChild size="sm">
                  <a
                    href={result.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent("whatsapp_click", { location: "contact_form_result" })}
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>Open pre-filled WhatsApp message</span>
                  </a>
                </Button>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
