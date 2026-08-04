import { Smartphone, Layers, Database, GitBranch } from "lucide-react"
import { skillGroups, stats } from "@/lib/data"
import { SectionHeading } from "@/components/section-heading"

const iconMap = {
  smartphone: Smartphone,
  layers: Layers,
  database: Database,
  "git-branch": GitBranch,
} as const

export function Skills() {
  return (
    <section id="skills" className="px-5 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Technical Arsenal"
          title="Skills & Architecture"
          description="The tools, patterns, and practices I use to ship reliable, maintainable mobile software."
        />

        {/* stats strip */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="glass rounded-xl border border-border p-6 text-center"
            >
              <p className="text-3xl font-bold tracking-tight text-accent md:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* skill category cards */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {skillGroups.map((group) => {
            const Icon = iconMap[group.icon]
            return (
              <div
                key={group.title}
                className="glass rounded-xl border border-border p-6 transition-colors hover:border-accent/40"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-primary/15 text-accent">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-semibold tracking-tight">{group.title}</h3>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-border bg-muted/40 px-3 py-1 font-mono text-xs text-muted-foreground"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
