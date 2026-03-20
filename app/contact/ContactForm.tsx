"use client";

import { useState, type FormEvent } from "react";

type FormStatus = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Portfolio inquiry");
  const [message, setMessage] = useState("");
  const [feedback, setFeedback] = useState("");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
        }),
      });

      const payload = (await response.json()) as { error?: string; message?: string };

      if (!response.ok) {
        setStatus("error");
        setFeedback(payload.error ?? "Unable to send your message.");
        return;
      }

      setStatus("success");
      setFeedback(payload.message ?? "Your message has been received.");
      setName("");
      setEmail("");
      setSubject("Portfolio inquiry");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Unable to send your message right now. Please try again.");
    }
  };

  return (
    <form data-contact="1" onSubmit={onSubmit} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm text-zinc-300">Name</span>
          <input
            name="name"
            required
            minLength={2}
            value={name}
            onChange={(e) => setName(e.currentTarget.value)}
            className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-sky-400/60"
            placeholder="Your name"
          />
        </label>
        <label className="block">
          <span className="text-sm text-zinc-300">Email</span>
          <input
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.currentTarget.value)}
            className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-sky-400/60"
            placeholder="you@example.com"
          />
        </label>
      </div>

      <label className="block">
        <span className="text-sm text-zinc-300">Subject</span>
        <input
          name="subject"
          required
          minLength={3}
          value={subject}
          onChange={(e) => setSubject(e.currentTarget.value)}
          className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-sky-400/60"
          placeholder="Project / internship / freelance"
        />
      </label>

      <label className="block">
        <span className="text-sm text-zinc-300">Message</span>
        <textarea
          name="message"
          required
          minLength={10}
          rows={7}
          value={message}
          onChange={(e) => setMessage(e.currentTarget.value)}
          className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-sky-400/60"
          placeholder="Tell me what you want to build or what role you are hiring for."
        />
      </label>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === "submitting" ? "Sending..." : "Send message"}
        </button>

        <span
          className={`text-sm ${
            status === "error" ? "text-rose-300" : "text-zinc-400"
          }`}
        >
          {feedback || "Messages are sent to the site backend and saved locally."}
        </span>
      </div>
    </form>
  );
}
