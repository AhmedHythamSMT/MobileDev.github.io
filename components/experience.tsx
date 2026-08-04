import { timeline } from "@/lib/data"
import { SectionHeading } from "@/components/section-heading"

export function Experience() {
  return (
    <section id="experience" className="px-5 py-20 md:py-28">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="Journey"
          title="Experience & Milestones"
          description="Production deployments, client projects, and the architectural work behind them."
        />

        <ol className="mt-14 relative border-l border-border pl-8">
          {timeline.map((item) => (
            <li key={item.year} className="relative pb-10 last:pb-0">
              <span
                className="absolute -left-[calc(2rem+1px)] flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border-2 border-accent bg-background"
                aria-hidden="true"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              <p className="font-mono text-xs text-accent">{item.year}</p>
              <h3 className="mt-1 text-lg font-semibold tracking-tight">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.org}</p>
              <p className="mt-2 text-pretty leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
