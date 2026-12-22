import { NextResponse } from "next/server";

export async function POST(request: Request) {
  let input: unknown;
  try {
    input = await request.json();
  } catch {
    return NextResponse.json({ error: "Please provide a valid enquiry." }, { status: 400 });
  }
  if (!input || typeof input !== "object")
    return NextResponse.json({ error: "Please provide a valid enquiry." }, { status: 400 });
  const data = input as Record<string, unknown>;
  if (data.website)
    return NextResponse.json({ error: "Unable to send this enquiry." }, { status: 400 });
  const name = typeof data.name === "string" ? data.name.trim() : "";
  const email = typeof data.email === "string" ? data.email.trim() : "";
  const phone = typeof data.phone === "string" ? data.phone.trim() : "";
  const projectType = typeof data.projectType === "string" ? data.projectType.trim() : "";
  const message = typeof data.message === "string" ? data.message.trim() : "";
  if (
    !name ||
    name.length > 120 ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    phone.length > 30 ||
    !["Residential", "Resorts & Hotels", "Commercial", "Design Consultation"].includes(
      projectType,
    ) ||
    message.length < 10 ||
    message.length > 5000
  ) {
    return NextResponse.json(
      { error: "Please check your details and include a message of at least 10 characters." },
      { status: 400 },
    );
  }
  const webhook = process.env.ENQUIRY_WEBHOOK_URL;
  if (!webhook)
    return NextResponse.json(
      { error: "Online enquiries are currently unavailable. Please try again later." },
      { status: 503 },
    );
  try {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, phone, projectType, message }),
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
    if (!response.ok) throw new Error("Enquiry delivery failed");
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "We couldn’t send your enquiry. Please try again later." },
      { status: 502 },
    );
  }
}
