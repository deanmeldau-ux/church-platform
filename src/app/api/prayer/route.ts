import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, request, anonymous } = body;

    if (!request?.trim()) {
      return NextResponse.json({ error: "Prayer request is required" }, { status: 400 });
    }

    const displayName = anonymous ? "Anonymous" : (name?.trim() || "Anonymous");
    const pastorEmail = process.env.NEXT_PUBLIC_PASTOR_EMAIL || "pastor@thechurch.org";

    // Send email notification to pastor via Nodemailer / Resend / Brevo
    // TODO: wire email provider — see README
    console.log(`[Prayer] From: ${displayName} | Request: ${request}`);

    // If using Brevo:
    // await fetch("https://api.brevo.com/v3/smtp/email", {
    //   method: "POST",
    //   headers: { "api-key": process.env.BREVO_API_KEY!, "Content-Type": "application/json" },
    //   body: JSON.stringify({
    //     to: [{ email: pastorEmail }],
    //     sender: { email: "noreply@thechurch.org", name: "The Church" },
    //     subject: `Prayer Request — ${displayName}`,
    //     textContent: request,
    //   }),
    // });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[Prayer API]", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
