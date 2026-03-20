import { NextResponse } from "next/server";

type ContactBody = {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
};

function cleanValue(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function getRequiredEnv() {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim();
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() ??
    "Portfolio Contact <onboarding@resend.dev>";

  if (!apiKey || !toEmail) {
    return null;
  }

  return { apiKey, toEmail, fromEmail };
}

export async function POST(request: Request) {
  const config = getRequiredEnv();

  if (!config) {
    return NextResponse.json(
      {
        error:
          "Contact form is not configured. Set RESEND_API_KEY and CONTACT_TO_EMAIL.",
      },
      { status: 503 }
    );
  }

  const body = (await request.json()) as ContactBody;

  const name = cleanValue(body.name);
  const email = cleanValue(body.email);
  const subject = cleanValue(body.subject);
  const message = cleanValue(body.message);

  if (name.length < 2) {
    return NextResponse.json(
      { error: "Name must be at least 2 characters." },
      { status: 400 }
    );
  }

  if (!isValidEmail(email)) {
    return NextResponse.json(
      { error: "Enter a valid email address." },
      { status: 400 }
    );
  }

  if (subject.length < 3) {
    return NextResponse.json(
      { error: "Subject must be at least 3 characters." },
      { status: 400 }
    );
  }

  if (message.length < 10) {
    return NextResponse.json(
      { error: "Message must be at least 10 characters." },
      { status: 400 }
    );
  }

  const resendResponse = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: config.fromEmail,
      to: [config.toEmail],
      reply_to: email,
      subject: `[Portfolio] ${subject}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        "",
        "Message:",
        message,
      ].join("\n"),
    }),
  });

  if (!resendResponse.ok) {
    return NextResponse.json(
      { error: "Unable to send your message right now. Please try again later." },
      { status: 502 }
    );
  }

  return NextResponse.json({
    message: "Your message has been sent.",
  });
}
