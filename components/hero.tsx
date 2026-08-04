import { ArrowRight, Sparkles } from "lucide-react"
import { techBadges } from "@/lib/data"

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-5 pt-32 pb-20 md:pt-40 md:pb-28">
      {/* subtle grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage: "radial-gradient(ellipse 70% 60% at 50% 0%, black, transparent)",
        }}
      />

      <div className="relative mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3.5 py-1.5 text-xs font-medium text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            Flutter &amp; Mobile Software Engineer
          </span>

          <h1 className="mt-6 text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
            Crafting High-Performance{" "}
            <span className="text-accent">Cross-Platform</span> Mobile Experiences.
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            I design and build fast, elegant apps for iOS and Android with Flutter, clean
            architecture, and a relentless focus on the details users feel.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#projects"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90 sm:w-auto"
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex w-full items-center justify-center rounded-lg border border-border bg-card/40 px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-card sm:w-auto"
            >
              Contact Me
            </a>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-2.5">
            {techBadges.map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-border bg-card/50 px-4 py-1.5 font-mono text-xs text-muted-foreground"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
