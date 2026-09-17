import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/validations/contact";
import { siteConfig } from "@/lib/data/site";

function escapeHtml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

const resendApiKey = process.env.RESEND_API_KEY;
const resend = resendApiKey ? new Resend(resendApiKey) : null;

function getRecipients(): string[] {
  const configured = process.env.CONTACT_RECIPIENTS
    ?.split(",")
    .map((address) => address.trim())
    .filter(Boolean);
  return configured && configured.length > 0 ? configured : [siteConfig.email];
}

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!resend) {
    console.error("RESEND_API_KEY is not configured.");
    return NextResponse.json(
      { error: "The contact form is not configured yet. Please try again later." },
      { status: 500 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please review your details and try again.", issues: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const { fullName, company, email, phone, projectType, projectDescription } = parsed.data;
  const fromEmail = process.env.CONTACT_FROM_EMAIL ?? "onboarding@resend.dev";
  const fromName = process.env.CONTACT_FROM_NAME ?? "VethanCon Website";

  const { data, error } = await resend.emails.send({
    from: `${escapeHtml(fromName)} <${fromEmail}>`,
    to: getRecipients(),
    replyTo: email,
    subject: `New project inquiry from ${fullName}`,
    html: `
      <div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:#0f172a;">
        <h2 style="margin:0 0 16px;color:#0f172a;">New Project Inquiry</h2>
        <table cellpadding="8" cellspacing="0" style="width:100%;border-collapse:collapse;">
          <tr>
            <td style="font-weight:600;white-space:nowrap;vertical-align:top;">Name</td>
            <td>${escapeHtml(fullName)}</td>
          </tr>
          ${
            company
              ? `<tr><td style="font-weight:600;white-space:nowrap;vertical-align:top;">Company</td><td>${escapeHtml(company)}</td></tr>`
              : ""
          }
          <tr>
            <td style="font-weight:600;white-space:nowrap;vertical-align:top;">Email</td>
            <td>${escapeHtml(email)}</td>
          </tr>
          ${
            phone
              ? `<tr><td style="font-weight:600;white-space:nowrap;vertical-align:top;">Phone</td><td>${escapeHtml(phone)}</td></tr>`
              : ""
          }
          <tr>
            <td style="font-weight:600;white-space:nowrap;vertical-align:top;">Project Type</td>
            <td>${escapeHtml(projectType)}</td>
          </tr>
          <tr>
            <td style="font-weight:600;white-space:nowrap;vertical-align:top;">Description</td>
            <td style="white-space:pre-line;">${escapeHtml(projectDescription)}</td>
          </tr>
        </table>
        <p style="margin:24px 0 0;color:#64748b;">Sent via the VethanCon contact form.</p>
      </div>
    `,
  });

  if (error) {
    console.error("Failed to send contact email:", error);
    return NextResponse.json(
      { error: "We couldn't send your message. Please try again or email us directly." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true, id: data?.id });
}