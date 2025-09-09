import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { name, email, company, message } = await req.json();
    if (!name || !email || !message) {
      return NextResponse.json({ ok: false, error: "Missing required fields." }, { status: 400 });
    }

    // If a RESEND_API_KEY is set, send an email. Otherwise, just log.
    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_TO_EMAIL || "you@baryonicai.com";
    const from = process.env.CONTACT_FROM_EMAIL || "bot@baryonicai.com";

    const text = `New inquiry from ${name} (${email}) ${company ? "at " + company : ""}\n\n${message}`;

    if (apiKey) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          from,
          to,
          subject: "New contact form submission",
          text
        })
      });
      if (!res.ok) {
        const err = await res.text();
        console.error("Resend error:", err);
        return NextResponse.json({ ok: false, error: "Email service error." }, { status: 500 });
      }
    } else {
      console.log("[CONTACT]", text);
    }

    return NextResponse.json({ ok: true });
  } catch (e: any) {
    console.error(e);
    return NextResponse.json({ ok: false, error: "Server error." }, { status: 500 });
  }
}
