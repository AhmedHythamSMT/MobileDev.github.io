import Image from "next/image"
import { education } from "@/lib/data"

export function Education() {
  return (
    <section id="education" className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
        <div className="order-2 md:order-1">
          <h2 className="display-heading text-5xl sm:text-6xl md:text-7xl">Education</h2>

          <div className="mt-10">
            <h3 className="font-display text-2xl font-bold md:text-3xl">{education.school}</h3>
            <p className="mt-1 text-lg text-muted-foreground">{education.period}</p>
          </div>

          <p className="mt-6 max-w-md text-balance font-display text-xl font-bold leading-snug md:text-2xl">
            {education.degree}
          </p>
        </div>

        <div className="order-1 md:order-2">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border">
            <Image
              src="/education.png"
              alt="Graduate walking down a tree-lined path at sunset"
              fill
              sizes="(max-width: 768px) 100vw, 32rem"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
