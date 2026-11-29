import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100, "Name too long"),
  email: z.string().trim().email("Invalid email address").max(120, "Email too long"),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(2000, "Message too long"),
  // Honeypot field (hidden in UI; bots will fill it)
  hp: z.string().optional(),
});

// Basic in-memory rate limiting: max 5 requests per IP per 10 minutes
const ipHits = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const record = ipHits.get(ip);

  if (!record || now > record.resetTime) {
    ipHits.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (record.count >= MAX_REQUESTS) {
    return true;
  }

  record.count += 1;
  return false;
}

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown-ip";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many messages sent. Please wait a few minutes before trying again." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const result = contactSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: result.error.issues[0]?.message || "Validation failed" },
        { status: 400 }
      );
    }

    const { name, email, message, hp } = result.data;

    // Honeypot check: silently accept without sending email
    if (hp && hp.trim().length > 0) {
      return NextResponse.json({ success: true, message: "Message received." });
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || "tiwarikishan702@gmail.com";

    // Build prefilled mailto fallback URL
    const mailtoSubject = encodeURIComponent(`Portfolio Message from ${name}`);
    const mailtoBody = encodeURIComponent(`Hi Kishan,\n\n${message}\n\nFrom: ${name} (${email})`);
    const fallbackMailto = `mailto:${toEmail}?subject=${mailtoSubject}&body=${mailtoBody}`;

    if (!resendApiKey) {
      // Key is not configured on this environment: return polite instructions and prefilled mailto
      return NextResponse.json({
        success: false,
        fallback: "mailto",
        mailtoUrl: fallbackMailto,
        message: "Automated mail service is not configured. Please use the prefilled direct email button.",
      });
    }

    // Send through Resend REST API
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Kishan Portfolio <onboarding@resend.dev>",
        to: [toEmail],
        reply_to: email,
        subject: `[Portfolio Contact] Message from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      }),
    });

    if (!resendResponse.ok) {
      const errData = await resendResponse.json().catch(() => ({}));
      console.error("Resend API error:", errData);
      return NextResponse.json({
        success: false,
        fallback: "mailto",
        mailtoUrl: fallbackMailto,
        message: "Email delivery service encountered an issue. Please click below to send directly.",
      });
    }

    return NextResponse.json({
      success: true,
      message: "Thank you for reaching out! Your message was delivered successfully.",
    });
  } catch (err) {
    console.error("Contact route error:", err);
    return NextResponse.json(
      { error: "An unexpected error occurred. Please reach out directly at tiwarikishan702@gmail.com." },
      { status: 500 }
    );
  }
}
