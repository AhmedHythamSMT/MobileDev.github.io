import { skills, tools } from "@/lib/data"

function Column({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h2 className="display-heading text-5xl sm:text-6xl md:text-7xl">{title}</h2>
      <ul className="mt-8 flex flex-col gap-3">
        {items.map((item) => (
          <li key={item} className="text-lg leading-relaxed text-muted-foreground">
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <div className="grid gap-12 md:grid-cols-2 md:gap-16">
        <Column title="Skills" items={skills} />
        <Column title="Tools" items={tools} />
      </div>
    </section>
  )
}
