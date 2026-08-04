import { Mail, Phone } from "lucide-react"
import { profile } from "@/lib/data"

export function ThankYou() {
  return (
    <section id="contact" className="mx-auto max-w-4xl px-6 py-24 text-center md:py-32">
      <h2 className="display-heading text-6xl sm:text-7xl md:text-8xl">Thank You</h2>
      <p className="mx-auto mt-6 max-w-md text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
        That&apos;s my portfolio so far.
      </p>

      <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
        <a
          href={`mailto:${profile.email}`}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          <Mail className="size-4" aria-hidden="true" />
          {profile.email}
        </a>
        <a
          href={`tel:${profile.phone}`}
          className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold transition-colors hover:bg-muted"
        >
          <Phone className="size-4" aria-hidden="true" />
          {profile.phone}
        </a>
      </div>
    </section>
  )
}
