import { NextResponse } from "next/server";
import { saveContactSubmission } from "../../../lib/contact";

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

export async function POST(request: Request) {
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

  const submission = await saveContactSubmission({
    name,
    email,
    subject,
    message,
  });

  return NextResponse.json({
    message: "Your message has been received.",
    submission,
  });
}
