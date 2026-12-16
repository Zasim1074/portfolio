import { NextResponse } from "next/server";
import { profile } from "@/lib/data";

const attempts = new Map<string, { count: number; reset: number }>();

export async function POST(request: Request) {
  const length = Number(request.headers.get("content-length") || 0);
  if (length > 12000) return NextResponse.json({ message: "Message is too large." }, { status: 413 });
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const attempt = attempts.get(ip);
  if (attempt && attempt.reset > now && attempt.count >= 5) return NextResponse.json({ message: "Too many attempts. Please try again later." }, { status: 429 });
  if (attempts.size > 1000) for (const [key, value] of attempts) if (value.reset <= now) attempts.delete(key);
  attempts.set(ip, !attempt || attempt.reset <= now ? { count: 1, reset: now + 60_000 } : { ...attempt, count: attempt.count + 1 });

  let data: unknown;
  try { data = await request.json(); } catch { return NextResponse.json({ message: "Invalid request." }, { status: 400 }); }
  if (!data || typeof data !== "object") return NextResponse.json({ message: "Please check the form." }, { status: 400 });
  const body = data as Record<string, unknown>;
  if (typeof body.company_url === "string" && body.company_url) return NextResponse.json({ message: "Could not submit your message. Please try again." }, { status: 400 });
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const profileUrl = typeof body.profileUrl === "string" ? body.profileUrl.trim() : "";
  let validProfileUrl = true;
  if (profileUrl) {
    try { validProfileUrl = ["https:", "http:"].includes(new URL(profileUrl).protocol); } catch { validProfileUrl = false; }
  }
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const validEmail = !email || (email.length <= 160 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email));
  const validPhone = !phone || (phone.length <= 25 && /^[+0-9 ()\-.]+$/.test(phone) && phone.replace(/\D/g, "").length >= 6);
  const hasContactMethod = Boolean(email || phone);
  if (name.length < 2 || name.length > 80 || !hasContactMethod || !validEmail || !validPhone || message.length < 10 || message.length > 5000 || profileUrl.length > 500 || !validProfileUrl) {
    return NextResponse.json({ message: "Please check your name, message, and provide an email or mobile number." }, { status: 400 });
  }
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.INQUIRY_FROM_EMAIL;
  if (!apiKey || !from) return NextResponse.json({ message: "Email is not configured. Please try again later." }, { status: 503 });
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        from,
        to: [profile.email],
        ...(email ? { reply_to: email } : {}),
        subject: "New portfolio enquiry",
        text: [`Name: ${name}`, ...(email ? [`Email: ${email}`] : []), ...(phone ? [`Mobile: ${phone}`] : []), ...(profileUrl ? [`Profile: ${profileUrl}`] : []), "", message].join("\n"),
      }),
    });
    if (!response.ok) throw new Error("Email provider rejected the request");
    return NextResponse.json({ message: "Thanks! Your message has been submitted." });
  } catch {
    return NextResponse.json({ message: "Could not send your message. Please try again later." }, { status: 502 });
  }
}
