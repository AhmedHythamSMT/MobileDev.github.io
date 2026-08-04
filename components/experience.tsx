import Image from "next/image"
import { experience } from "@/lib/data"

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
        <div>
          <div className="relative aspect-[3/4] w-full max-w-sm overflow-hidden rounded-2xl border border-border md:max-w-md">
            <Image
              src="/code.png"
              alt="Colorful source code on a dark screen"
              fill
              sizes="(max-width: 768px) 100vw, 28rem"
              className="object-cover"
            />
          </div>
        </div>

        <div>
          <h2 className="display-heading text-5xl sm:text-6xl md:text-7xl">Work Experience</h2>

          <div className="mt-10 flex flex-col gap-8">
            {experience.map((item) => (
              <div key={item.title}>
                <h3 className="font-display text-2xl font-bold md:text-3xl">{item.title}</h3>
                <p className="mt-1 text-lg text-muted-foreground">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
