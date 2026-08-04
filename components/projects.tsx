import { projects } from "@/lib/data"
import { PhoneMockup } from "@/components/phone-mockup"

export function Projects() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-8">
      <div className="flex flex-col gap-24">
        {projects.map((project) => (
          <article key={project.name}>
            <header className="mb-10 text-center">
              <h3 className="font-display text-2xl font-bold uppercase tracking-tight sm:text-3xl md:text-4xl">
                {project.name} <span className="text-muted-foreground">({project.platforms})</span>
              </h3>
            </header>

            <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-6">
              {project.shots.map((shot) => (
                <figure key={shot.caption} className="flex flex-col items-center gap-5">
                  <PhoneMockup src={shot.image} alt={`${project.name} — ${shot.caption} screen`} />
                  <figcaption className="font-display text-lg font-bold md:text-xl">
                    {shot.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
