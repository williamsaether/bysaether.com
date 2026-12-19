import formData from 'form-data'
import Mailgun from 'mailgun.js'
import {projectEmail, supportEmail} from "@/constants/Constants";
import {NextRequest, NextResponse} from "next/server";

const API_KEY = process.env.MAILGUN_API_KEY || ''
const DOMAIN = process.env.MAILGUN_DOMAIN || ''

const RATE_LIMIT_WINDOW_MS = 10_000;
const RATE_LIMIT_MAX_REQUESTS = 1;

const HOURLY_LIMIT_WINDOW_MS = 60 * 60_000;
const HOURLY_MAX_REQUESTS = 5;
const MAX_REQUEST_BODY_BYTES = 65536;
const BLOCKED_EMAIL_DOMAINS = [
  "jmailservice.com", // known spam domain using my contact form
  "mailinator.com",
  "guerrillamail.com",
  "10minutemail.com",
  "temp-mail.org",
  "tempmail.com",
  "yopmail.com",
  "trashmail.com",
  "sharklasers.com",
  "getnada.com",
  "dispostable.com",
  "maildrop.cc",
  "fakeinbox.com",
  "throwawaymail.com",
  "mintemail.com",
  "emailondeck.com",
];

const ipStore = new Map<string, number[]>();
let nextCleanup = 0;

async function readRequestBody(req: NextRequest): Promise<{ body: unknown } | { error: "invalid" | "too-large" }> {
  const reader = req.body?.getReader();
  if (!reader) return { error: "invalid" };

  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_REQUEST_BODY_BYTES) {
        await reader.cancel();
        return { error: "too-large" };
      }
      chunks.push(value);
    }
  } catch {
    return { error: "invalid" };
  } finally {
    reader.releaseLock();
  }

  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }

  try {
    return { body: JSON.parse(new TextDecoder().decode(bytes)) };
  } catch {
    return { error: "invalid" };
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value && typeof value === "object" && !Array.isArray(value));
}

function getEmailDomain(email: string): string {
  const at = email.lastIndexOf("@");
  if (at < 0) return "";
  return email.slice(at + 1).toLowerCase();
}

function isBlockedEmailDomain(email: string): boolean {
  const domain = getEmailDomain(email);
  if (!domain) return false;

  return BLOCKED_EMAIL_DOMAINS.some(
    (blocked) => domain === blocked || domain.endsWith(`.${blocked}`)
  );
}

function rateLimit(ip: string): boolean {
  const now = Date.now();

  // Avoid retaining a growing list of visitors on long-lived instances.
  if (now >= nextCleanup) {
    nextCleanup = now + 60_000;
    for (const [key, times] of ipStore) {
      if (now - times[times.length - 1] >= HOURLY_LIMIT_WINDOW_MS) ipStore.delete(key);
    }
  }
  if (ipStore.size >= 10000 && !ipStore.has(ip)) return false;
  if (!ipStore.has(ip)) ipStore.set(ip, []);
  const timestamps = ipStore.get(ip)!;
  const recent = timestamps.filter((t) => now - t < HOURLY_LIMIT_WINDOW_MS);

  ipStore.set(ip, recent);
  const last10sec = recent.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);

  if (last10sec.length >= RATE_LIMIT_MAX_REQUESTS) return false;
  if (recent.length >= HOURLY_MAX_REQUESTS) return false;

  recent.push(now);
  return true;
}

export async function POST(req: NextRequest) {
  const forwardedFor = req.headers.get("x-forwarded-for") || "unknown";
  const ip = forwardedFor.split(",")[0]?.trim() || "unknown";

  if (!req.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return NextResponse.json({ success: false, message: "Expected JSON." }, { status: 415 });
  }
  if (Number(req.headers.get("content-length")) > MAX_REQUEST_BODY_BYTES) {
    return NextResponse.json({ success: false, message: "Request too large." }, { status: 413 });
  }
  if (!rateLimit(ip)) {
    return NextResponse.json(
      { success: false, message: "Too many requests. Please try again later." },
      { status: 429 }
    );
  }

  const parsed = await readRequestBody(req);
  if ("error" in parsed) {
    const tooLarge = parsed.error === "too-large";
    return NextResponse.json(
      { success: false, message: tooLarge ? "Request too large." : "Invalid form data." },
      { status: tooLarge ? 413 : 400 }
    );
  }
  const body = parsed.body;
  if (!isRecord(body)) {
    return NextResponse.json({ success: false, message: "Invalid form data." }, { status: 400 });
  }
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const website = typeof body.website === "string" ? body.website.trim() : "";

  // Silently discard the honeypot and blocked domains. Short inquiries can be genuine.
  if (website || isBlockedEmailDomain(email)) {
    return NextResponse.json({ success: true });
  }

  if (!name || !email || !message || name.length > 255 || email.length > 255 || message.length > 5000) {
    return NextResponse.json({ success: false, message: 'Check your name, email and message.' }, { status: 400 });
  }

  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!validEmail) {
    return NextResponse.json({ success: false, message: "Invalid email address" }, { status: 400});
  }

  // This is a plain-text body. Preserve non-English names, punctuation and links.
  if (!API_KEY || !DOMAIN) {
    return NextResponse.json({ success: false, message: "Email unavailable." }, { status: 503 });
  }
  try {
    const mailgun = new Mailgun(formData);
    const mg = mailgun.client({ username: 'api', key: API_KEY, url: 'https://api.eu.mailgun.net' });
    await mg.messages.create(DOMAIN, {
      from: `Contact Form <contact@${DOMAIN}>`,
      to: [body.kind === "project" ? projectEmail : supportEmail],
      subject: 'New Contact Form Submission on BySaether.com',
      text: `
        You have a new form entry: 
        
        Name: ${name}
        Email: ${email}
        
        Message:
        ${message}
      `,
      'h:Reply-To': email,
    });

    return NextResponse.json({ success: true, message: 'Thank you! We will reach out to you soon.' }, { status: 200 })
  } catch {
    console.error("Contact form delivery failed.");
    return NextResponse.json(
      { success: false, message: 'An error occurred while sending the email. Please try again later.' },
      { status: 500 }
    );
  }
}
