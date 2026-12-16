import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

async function loadPost() {
  vi.resetModules();
  return (await import("@/app/api/contact/route")).POST;
}

function request(body: unknown, headers: Record<string, string> = {}) {
  return new Request("http://localhost/api/contact", {
    method: "POST",
    headers: { "content-type": "application/json", ...headers },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

const validBody = {
  name: "Ava Lee",
  email: "ava@example.com",
  phone: "+91 9876543210",
  profileUrl: "https://example.com/ava",
  message: "I would like to discuss a full-stack project.",
};

describe("contact API", () => {
  beforeEach(() => {
    vi.stubEnv("RESEND_API_KEY", "test-api-key");
    vi.stubEnv("INQUIRY_FROM_EMAIL", "portfolio@example.com");
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it("rejects oversized payloads", async () => {
    const POST = await loadPost();
    const response = await POST(request(validBody, { "content-length": "12001" }));
    expect(response.status).toBe(413);
    expect(await response.json()).toEqual({ message: "Message is too large." });
  });

  it("rejects malformed JSON", async () => {
    const POST = await loadPost();
    const response = await POST(request("{bad-json"));
    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({ message: "Invalid request." });
  });

  it("rejects a honeypot submission", async () => {
    const POST = await loadPost();
    const response = await POST(request({ ...validBody, company_url: "https://spam.example" }));
    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({ message: "Could not submit your message. Please try again." });
  });

  it("rejects invalid contact details", async () => {
    const POST = await loadPost();
    const response = await POST(request({ ...validBody, email: "not-an-email" }));
    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({ message: "Please check your name, message, and provide an email or mobile number." });
  });

  it("rejects submissions missing both email and phone", async () => {
    const POST = await loadPost();
    const response = await POST(request({ ...validBody, email: "", phone: "" }));
    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({ message: "Please check your name, message, and provide an email or mobile number." });
  });

  it("accepts submissions with phone only when email is omitted", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", fetchMock);
    const POST = await loadPost();
    const response = await POST(request({ ...validBody, email: "" }, { "x-forwarded-for": "203.0.113.15" }));
    expect(response.status).toBe(200);
    const payload = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(payload.reply_to).toBeUndefined();
  });

  it("returns 503 when email delivery is not configured", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    const POST = await loadPost();
    const response = await POST(request(validBody));
    expect(response.status).toBe(503);
    expect(await response.json()).toEqual({ message: "Email is not configured. Please try again later." });
  });

  it("submits valid enquiries to the email provider", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", fetchMock);
    const POST = await loadPost();
    const response = await POST(request(validBody, { "x-forwarded-for": "203.0.113.10" }));
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ message: "Thanks! Your message has been submitted." });
    expect(fetchMock).toHaveBeenCalledWith("https://api.resend.com/emails", expect.objectContaining({
      method: "POST",
      headers: expect.objectContaining({ Authorization: "Bearer test-api-key" }),
    }));
  });

  it("returns 502 when the email provider rejects the request", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));
    const POST = await loadPost();
    const response = await POST(request(validBody, { "x-forwarded-for": "203.0.113.11" }));
    expect(response.status).toBe(502);
    expect(await response.json()).toEqual({ message: "Could not send your message. Please try again later." });
  });

  it("rate limits repeated requests from the same IP", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true }));
    const POST = await loadPost();
    for (let index = 0; index < 5; index += 1) {
      const response = await POST(request(validBody, { "x-forwarded-for": "203.0.113.12" }));
      expect(response.status).toBe(200);
    }
    const blocked = await POST(request(validBody, { "x-forwarded-for": "203.0.113.12" }));
    expect(blocked.status).toBe(429);
    expect(await blocked.json()).toEqual({ message: "Too many attempts. Please try again later." });
  });
});
