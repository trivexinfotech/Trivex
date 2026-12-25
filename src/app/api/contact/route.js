import { NextResponse } from "next/server";
import { Resend } from "resend";
import { buildContactWhatsAppUrl, contactFormSchema } from "@/lib/contact-schema";
import { checkRateLimit } from "@/lib/rate-limit";

function escapeHtml(input) {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getClientIp(request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

export async function POST(request) {
  let rawBody;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, delivered: false, message: "Invalid request payload." },
      { status: 400 }
    );
  }

  const parsed = contactFormSchema.safeParse(rawBody);
  if (!parsed.success) {
    const fieldErrors = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return NextResponse.json(
      {
        ok: false,
        delivered: false,
        message: "Please review the highlighted fields.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const whatsappUrl = buildContactWhatsAppUrl(data);

  if (data.website?.trim()) {
    return NextResponse.json(
      {
        ok: false,
        delivered: false,
        message: "One more step: send your enquiry on WhatsApp.",
        whatsappUrl,
      },
      { status: 400 }
    );
  }

  const rate = checkRateLimit(getClientIp(request));
  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        delivered: false,
        message: `Too many requests right now. Please wait ${rate.retryAfterSec}s or send your enquiry directly on WhatsApp.`,
        whatsappUrl,
      },
      { status: 429 }
    );
  }

  const resendKey = process.env.RESEND_API_KEY?.trim();
  const emailTo = process.env.CONTACT_EMAIL_TO?.trim();
  const emailFrom = process.env.CONTACT_EMAIL_FROM?.trim();

  if (resendKey && emailTo && emailFrom) {
    try {
      const resend = new Resend(resendKey);
      const { error } = await resend.emails.send({
        from: emailFrom,
        to: [emailTo],
        subject: `New Trivex enquiry from ${data.name} (${data.businessType})`,
        html: `<div style="font-family: sans-serif; color: #0D152D; line-height: 1.6;"><h2 style="margin: 0 0 12px;">New Trivex Website Enquiry</h2><p><strong>Name:</strong> ${escapeHtml(data.name)}</p><p><strong>Business type:</strong> ${escapeHtml(data.businessType)}</p><p><strong>Phone / WhatsApp:</strong> ${escapeHtml(data.phoneOrWhatsapp)}</p><p><strong>Services:</strong> ${escapeHtml(data.services.join(", "))}</p><p><strong>Message:</strong><br />${escapeHtml(data.message).replaceAll("\n", "<br />")}</p></div>`,
      });

      if (!error) {
        return NextResponse.json({
          ok: true,
          delivered: true,
          message:
            "Your enquiry has been sent. We will get back to you shortly, or you can continue directly on WhatsApp.",
          whatsappUrl,
        });
      }
    } catch {
      // Fall through cleanly to honest undelivered WhatsApp handoff
    }
  }

  if (process.env.NODE_ENV === "development") {
    console.info("[DEV /api/contact undelivered payload]", {
      name: data.name,
      businessType: data.businessType,
      phoneOrWhatsapp: data.phoneOrWhatsapp,
      services: data.services,
      message: data.message,
    });
  }

  return NextResponse.json({
    ok: true,
    delivered: false,
    message: "One more step: send your enquiry on WhatsApp.",
    whatsappUrl,
  });
}
