import { Zap } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border px-5 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-2 text-sm">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Zap className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span className="font-semibold">
            dev<span className="text-accent">.mobile</span>
          </span>
        </div>
        <p className="text-sm text-muted-foreground">
          Built with Flutter passion &amp; Next.js. &copy; {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  )
}
