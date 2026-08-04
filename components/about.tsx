import Image from "next/image"
import { profile } from "@/lib/data"

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
        <div className="flex justify-center md:justify-start">
          <div className="relative aspect-square w-64 overflow-hidden rounded-full border border-border sm:w-80 md:w-full md:max-w-md">
            <Image
              src="/portrait.png"
              alt={`Portrait of ${profile.name}`}
              fill
              priority
              sizes="(max-width: 768px) 20rem, 28rem"
              className="object-cover"
            />
          </div>
        </div>

        <div>
          <h1 className="display-heading text-5xl sm:text-6xl md:text-7xl">About Me</h1>
          <p className="mt-6 max-w-prose text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
            {profile.bio}
          </p>
        </div>
      </div>
    </section>
  )
}
