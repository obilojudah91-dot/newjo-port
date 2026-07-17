import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/schema";
import { site } from "@/lib/data";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const { name, email, budget, message } = parsed.data;

  // Wire this up to Resend by setting RESEND_API_KEY in your environment.
  // Get a key at https://resend.com and verify a sending domain first.
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    // No key configured yet \u2014 log so submissions aren't silently lost
    // during local development, then tell the client it went through.
    console.log("New portfolio contact submission:", {
      name,
      email,
      budget,
      message,
    });
    return NextResponse.json({ ok: true, delivered: false });
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: `Portfolio <onboarding@resend.dev>`,
        to: site.email,
        reply_to: email,
        subject: `New project inquiry from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\nBudget: ${
          budget || "Not specified"
        }\n\n${message}`,
      }),
    });

    if (!res.ok) throw new Error(await res.text());

    return NextResponse.json({ ok: true, delivered: true });
  } catch (error) {
    console.error("Resend delivery failed:", error);
    return NextResponse.json(
      { error: "Delivery failed, please email directly." },
      { status: 502 }
    );
  }
}
