"use client";

import { useState, type FormEvent } from "react";
import { MapPin, MessageCircle, Send } from "lucide-react";
import { personalInfo } from "@/data/portfolio";

export function Contact() {
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); // page reload rokte hain — hum khud WhatsApp pe redirect karenge

    const text = `Hi Faria! I'm ${name}.\n\nSubject: ${subject}\n\n${message}`;
    const url = `https://wa.me/${personalInfo.whatsappNumber}?text=${encodeURIComponent(
      text
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <section id="contact" className="bg-background-elevated px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <p className="mb-2 font-mono text-sm text-teal">04 · contact</p>
        <h2 className="font-display text-4xl font-semibold text-foreground">
          Let&apos;s build something
        </h2>
        <p className="mt-4 max-w-lg text-foreground-muted">
          Open to freelance work and full-time opportunities. The fastest way
          to reach me is WhatsApp — say hi below.
        </p>

        <div className="mt-12 grid gap-10 md:grid-cols-2">
          {/* Left: direct contact info */}
          <div className="space-y-6">
            <a
              href={`https://wa.me/${personalInfo.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-brook"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brook/15">
                <MessageCircle className="h-6 w-6 text-brook" />
              </div>
              <div>
                <p className="text-sm text-foreground-muted">WhatsApp</p>
                <p className="font-mono text-foreground">
                  +{personalInfo.whatsappNumber}
                </p>
              </div>
            </a>

            <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-thulian/15">
                <MapPin className="h-6 w-6 text-thulian" />
              </div>
              <div>
                <p className="text-sm text-foreground-muted">Location</p>
                <p className="text-foreground">{personalInfo.location}</p>
              </div>
            </div>
          </div>

          {/* Right: form that hands off to WhatsApp */}
          <form
            onSubmit={handleSubmit}
            className="stitched-border space-y-4 rounded-2xl bg-card p-6"
          >
            <div>
              <label
                htmlFor="name"
                className="mb-1.5 block text-sm text-foreground-muted"
              >
                Your name
              </label>
              <input
                id="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Sarah Khan"
                suppressHydrationWarning
                className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-foreground outline-none focus:border-accent"
              />
            </div>

            <div>
              <label
                htmlFor="subject"
                className="mb-1.5 block text-sm text-foreground-muted"
              >
                Subject
              </label>
              <input
                id="subject"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Project collaboration"
                suppressHydrationWarning
                className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-foreground outline-none focus:border-accent"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="mb-1.5 block text-sm text-foreground-muted"
              >
                Message
              </label>
              <textarea
                id="message"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your project..."
                suppressHydrationWarning
                className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-foreground outline-none focus:border-accent"
              />
            </div>

            <button
              type="submit"
              suppressHydrationWarning
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-brook px-6 py-3 font-medium text-white transition-transform hover:scale-[1.02]"
            >
              <Send className="h-4 w-4" />
              Send via WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
