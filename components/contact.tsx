"use client"

import { useState } from "react"
import { Github, Linkedin, Mail, Send, Check } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"

const socials = [
  { label: "GitHub", icon: Github, href: "https://github.com" },
  { label: "LinkedIn", icon: Linkedin, href: "https://linkedin.com" },
  { label: "Email", icon: Mail, href: "mailto:hello@example.com" },
]

export function Contact() {
  const [sent, setSent] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section id="contact" className="px-5 py-20 md:py-28">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's Build Something"
          description="Have a mobile app idea or a role in mind? Send a message and I'll get back to you."
        />

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="glass h-full rounded-xl border border-border p-6">
              <h3 className="text-lg font-semibold tracking-tight">Reach me directly</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Prefer a quick connection? Find me on any of these platforms.
              </p>
              <div className="mt-6 flex flex-col gap-3">
                {socials.map((social) => {
                  const Icon = social.icon
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      className="flex items-center gap-3 rounded-lg border border-border bg-card/50 px-4 py-3 text-sm transition-colors hover:border-accent/40 hover:bg-card"
                    >
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15 text-accent">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      {social.label}
                    </a>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="glass rounded-xl border border-border p-6"
            >
              {sent ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
                    <Check className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <p className="mt-4 text-lg font-semibold">Message sent!</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Thanks for reaching out. I&apos;ll reply shortly.
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field label="Name" htmlFor="name">
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        placeholder="Jane Doe"
                        className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-accent focus:ring-1 focus:ring-accent"
                      />
                    </Field>
                    <Field label="Email" htmlFor="email">
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="jane@company.com"
                        className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-accent focus:ring-1 focus:ring-accent"
                      />
                    </Field>
                  </div>
                  <Field label="Message" htmlFor="message">
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      placeholder="Tell me about your project..."
                      className="w-full resize-none rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-accent focus:ring-1 focus:ring-accent"
                    />
                  </Field>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Send Message
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string
  htmlFor: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-sm font-medium">
        {label}
      </label>
      {children}
    </div>
  )
}
