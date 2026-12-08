import { NextRequest, NextResponse } from "next/server";
import { PROJECT_TYPES } from "@/data/portfolio";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FORMSPREE_URL_PATTERN = /^https:\/\/formspree\.io\/f\/[a-zA-Z0-9_-]+$/;

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  projectType?: unknown;
  message?: unknown;
}

function isValidFormspreeEndpoint(url: string | undefined): url is string {
  if (!url) return false;
  const trimmed = url.trim();
  if (!FORMSPREE_URL_PATTERN.test(trimmed)) return false;
  return !trimmed.endsWith("/your_form_id");
}

export async function POST(req: NextRequest) {
  let body: ContactPayload;
  try {
    body = (await req.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const projectType =
    typeof body.projectType === "string" ? body.projectType.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (name.length < 2 || name.length > 120) {
    return NextResponse.json(
      { ok: false, error: "Name must be between 2 and 120 characters." },
      { status: 400 }
    );
  }

  if (!EMAIL_PATTERN.test(email) || email.length > 254) {
    return NextResponse.json(
      { ok: false, error: "Please provide a valid email address." },
      { status: 400 }
    );
  }

  const allowedProjectTypes: readonly string[] = PROJECT_TYPES;
  if (!projectType || !allowedProjectTypes.includes(projectType)) {
    return NextResponse.json(
      { ok: false, error: "Please select a valid project type." },
      { status: 400 }
    );
  }

  if (message.length < 15 || message.length > 5000) {
    return NextResponse.json(
      { ok: false, error: "Message must be between 15 and 5000 characters." },
      { status: 400 }
    );
  }

  const formspreeEndpoint = process.env.FORMSPREE_ENDPOINT;
  if (!isValidFormspreeEndpoint(formspreeEndpoint)) {
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        error:
          "Formspree endpoint is not configured on the server. Set FORMSPREE_ENDPOINT in your environment.",
      },
      { status: 503 }
    );
  }

  try {
    const upstreamRes = await fetch(formspreeEndpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        projectType,
        message,
        _replyto: email,
        _subject: `Portfolio Inquiry: ${projectType} — ${name}`,
      }),
      signal: AbortSignal.timeout(10000),
    });

    if (!upstreamRes.ok) {
      let upstreamError = "Form delivery service rejected the submission.";
      try {
        const data = (await upstreamRes.json()) as {
          error?: string;
          errors?: Array<{ message?: string }>;
        };
        if (data.errors?.[0]?.message) {
          upstreamError = data.errors[0].message;
        } else if (data.error) {
          upstreamError = data.error;
        }
      } catch {
        // Ignore JSON parse errors on upstream error response
      }

      return NextResponse.json(
        { ok: false, configured: true, error: upstreamError },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        configured: true,
        error: "Unable to reach the form delivery service right now.",
      },
      { status: 502 }
    );
  }
}
