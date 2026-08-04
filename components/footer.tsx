import { profile } from "@/lib/data"

export function Footer() {
  return (
    <footer className="border-t border-border px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 sm:flex-row">
        <span className="font-display text-sm font-bold uppercase tracking-widest">
          {profile.name}
        </span>
        <p className="text-sm text-muted-foreground">
          Flutter Developer &copy; {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  )
}
