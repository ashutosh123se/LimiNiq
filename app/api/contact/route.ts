import { NextRequest, NextResponse } from "next/server";
import { rateLimit, getClientIP } from "@/lib/rateLimit";
import { prisma } from "@/lib/prisma";
import { calculateLeadScore, getScorePriority } from "@/lib/leadScoring";
import { sendAdminNotification, sendClientAutoReply } from "@/lib/email";

export const dynamic = "force-dynamic";

/** Public contact form — directly processes leads and bookings with zero loopback fetch. */
export async function POST(req: NextRequest) {
  const ip = getClientIP(req);
  const rl = rateLimit(`contact:${ip}`, { maxRequests: 10, windowMs: 15 * 60 * 1000 });
  if (!rl.success) {
    return NextResponse.json(
      { error: "Too many messages sent. Please wait before trying again." },
      {
        status: 429,
        headers: {
          "Retry-After": Math.ceil((rl.resetAt - Date.now()) / 1000).toString(),
        },
      }
    );
  }

  const body = await req.json().catch(() => null);
  if (!body) {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  // Honeypot check directly
  if (body.honeypot) {
    return NextResponse.json({ success: true }); // Silent drop for bots
  }

  const name = typeof body.name === "string" && body.name.trim().length > 0
    ? body.name.trim().slice(0, 100)
    : "Prospective Client";
  const email = typeof body.email === "string" ? body.email.trim().slice(0, 150) : "";
  const phone = typeof body.phone === "string" && body.phone.trim().length > 0 ? body.phone.trim().slice(0, 30) : undefined;
  const company = typeof body.company === "string" && body.company.trim().length > 0 ? body.company.trim().slice(0, 100) : undefined;
  const website = typeof body.website === "string" && body.website.trim().length > 0 ? body.website.trim().slice(0, 200) : undefined;
  const message = typeof body.message === "string" ? body.message.trim().slice(0, 3000) : "";
  const services = body.service
    ? [String(body.service)]
    : Array.isArray(body.services) && body.services.length > 0
      ? body.services.map(String)
      : ["Technical Discovery Session"];
  const budget = typeof body.budget === "string" && body.budget.trim().length > 0 ? body.budget.trim() : undefined;
  const source = typeof body.source === "string" && body.source.trim().length > 0 ? body.source.trim() : "contact_page";
  const pageUrl = typeof body.page_url === "string" ? body.page_url.slice(0, 500) : undefined;

  if (!email || !email.includes("@")) {
    return NextResponse.json({ error: "Valid email address is required" }, { status: 422 });
  }

  const leadData = {
    name,
    email,
    phone,
    company,
    website,
    services,
    budget,
    source,
    message,
    page_url: pageUrl,
  };

  const score = calculateLeadScore(leadData);
  const priority = getScorePriority(score);

  let leadId = `lead_${Date.now()}`;

  // 1. Attempt to store in database
  try {
    const lead = await prisma.lead.create({
      data: {
        name,
        email,
        phone,
        company,
        website,
        services,
        budget,
        source,
        message,
        score,
        priority,
        ipAddress: ip,
        userAgent: req.headers.get("user-agent"),
        referrer: req.headers.get("referer"),
        pageUrl,
      },
    });
    leadId = lead.id;

    // Add activity record
    await prisma.activity.create({
      data: {
        leadId: lead.id,
        type: "lead_received",
        note: `Inquiry received from ${source} — Score: ${score}/100`,
      },
    }).catch(() => null);
  } catch (dbError) {
    console.warn("[Contact API] Database save warning (proceeding with email dispatch):", dbError);
  }

  // 2. Dispatch email notifications
  try {
    await Promise.all([
      sendAdminNotification({
        id: leadId,
        name,
        email,
        phone: phone || null,
        company: company || null,
        services,
        budget: budget || null,
        source,
        message,
        score,
      }),
      sendClientAutoReply({ name, email, services }),
    ]).catch((err) => console.error("[Contact API] Email notification error:", err));
  } catch (emailErr) {
    console.error("[Contact API] Notification dispatch error:", emailErr);
  }

  return NextResponse.json({ success: true, id: leadId }, { status: 201 });
}
