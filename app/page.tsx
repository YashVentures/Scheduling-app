import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CalendarDays, Clock, Link2 } from "lucide-react"

export default function LandingPage() {
  return (
    <main className="flex min-h-screen flex-col">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-4 border-b">
        <div className="flex items-center gap-2 font-semibold text-lg">
          <CalendarDays className="size-5 text-primary" />
          Schedulr
        </div>
        <div className="flex items-center gap-3">
          <Button variant="ghost" asChild size="sm">
            <Link href="/login">Log in</Link>
          </Button>
          <Button asChild size="sm">
            <Link href="/register">Get Started</Link>
          </Button>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex flex-1 flex-col items-center justify-center gap-6 px-6 py-24 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border bg-muted px-3 py-1 text-xs text-muted-foreground">
          Simple scheduling for everyone
        </div>

        <h1 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          Share your availability.{" "}
          <span className="text-primary">Let others book you.</span>
        </h1>

        <p className="max-w-xl text-base text-muted-foreground sm:text-lg">
          Create your free scheduling page in minutes. Set your availability,
          share a link, and let anyone book time on your calendar — no
          back-and-forth emails.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button asChild size="lg">
            <Link href="/register">Create your free account</Link>
          </Button>
          <Button variant="outline" asChild size="lg">
            <Link href="/login">Log in</Link>
          </Button>
        </div>
      </section>

      {/* Features */}
      <section className="border-t bg-muted/30 px-6 py-20">
        <div className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-3">
          <div className="flex flex-col gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
              <CalendarDays className="size-5 text-primary" />
            </div>
            <h3 className="font-semibold">Set your availability</h3>
            <p className="text-sm text-muted-foreground">
              Define your weekly schedule once. Schedulr takes care of the rest.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
              <Link2 className="size-5 text-primary" />
            </div>
            <h3 className="font-semibold">Share a link</h3>
            <p className="text-sm text-muted-foreground">
              Get a personal booking page at schedulr.app/your-name. Share it
              anywhere.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
              <Clock className="size-5 text-primary" />
            </div>
            <h3 className="font-semibold">Instant Google Meet</h3>
            <p className="text-sm text-muted-foreground">
              Every booking automatically creates a Google Meet link and
              calendar event.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t px-6 py-6 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Schedulr. All rights reserved.
      </footer>
    </main>
  )
}
