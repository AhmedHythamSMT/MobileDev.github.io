import Image from "next/image"

export function PhoneMockup({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative mx-auto w-[200px] shrink-0 sm:w-[220px]">
      <div className="relative rounded-[2.2rem] border-[6px] border-border bg-background p-1.5 shadow-2xl">
        {/* notch */}
        <div className="absolute left-1/2 top-2 z-10 h-4 w-20 -translate-x-1/2 rounded-full bg-border" aria-hidden="true" />
        <div className="relative aspect-[9/19.5] overflow-hidden rounded-[1.7rem]">
          <Image
            src={src || "/placeholder.svg"}
            alt={alt}
            fill
            sizes="220px"
            className="object-cover object-top"
          />
        </div>
      </div>
    </div>
  )
}
