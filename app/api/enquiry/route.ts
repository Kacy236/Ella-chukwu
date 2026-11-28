import { NextResponse } from "next/server";

// Receives speaking and contact enquiries.
// TODO: send via an email provider (e.g. Resend) to process.env.ENQUIRY_TO_EMAIL, or save to a CRM/database.
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body.email !== "string" || !body.email.includes("@") || typeof body.name !== "string" || !body.name.trim()) {
    return NextResponse.json({ ok: false, error: "Name and a valid email are required." }, { status: 400 });
  }
  console.log("New enquiry:", body);
  return NextResponse.json({ ok: true });
}
