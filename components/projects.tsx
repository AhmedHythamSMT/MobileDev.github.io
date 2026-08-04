import { ExternalLink, Github, Download, Check } from "lucide-react"
import { projects } from "@/lib/data"
import { PhoneMockup } from "@/components/phone-mockup"
import { SectionHeading } from "@/components/section-heading"

export function Projects() {
  return (
    <section id="projects" className="px-5 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Featured Work"
          title="Mobile Projects"
          description="A selection of production apps built with Flutter, focused on performance, offline resilience, and delightful UX."
        />

        <div className="mt-14 flex flex-col gap-6">
          {projects.map((project, i) => (
            <article
              key={project.title}
              className="group glass overflow-hidden rounded-xl border border-border transition-colors hover:border-accent/40"
            >
              <div
                className={`flex flex-col items-center gap-8 p-6 md:p-10 lg:flex-row lg:gap-12 ${
                  i % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className="transition-transform duration-300 group-hover:scale-[1.03]">
                  <PhoneMockup src={project.image} alt={`${project.title} app screen`} />
                </div>

                <div className="flex-1 text-center lg:text-left">
                  <p className="font-mono text-xs uppercase tracking-wider text-accent">
                    {project.category}
                  </p>
                  <h3 className="mt-2 text-2xl font-bold tracking-tight">{project.title}</h3>
                  <p className="mt-2 text-pretty text-muted-foreground">{project.tagline}</p>

                  <ul className="mt-5 flex flex-col gap-2.5">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-muted-foreground lg:justify-start"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                        <span className="text-left">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap justify-center gap-2 lg:justify-start">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-border bg-muted/50 px-3 py-1 font-mono text-xs text-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap justify-center gap-2.5 lg:justify-start">
                    <a
                      href={project.links.demo}
                      className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      Live Demo
                    </a>
                    <a
                      href={project.links.github}
                      className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      GitHub
                    </a>
                    <a
                      href={project.links.store}
                      className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      Download APK
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
