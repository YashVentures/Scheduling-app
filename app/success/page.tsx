import { notFound } from "next/navigation"
import { CheckCircle2 } from "lucide-react"
import { format } from "date-fns"
import { toZonedTime } from "date-fns-tz"
import Link from "next/link"

import { db } from "@/lib/db"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

interface Props {
  searchParams: Promise<{ bookingId?: string }>
}

export default async function SuccessPage({ searchParams }: Props) {
  const { bookingId } = await searchParams
  if (!bookingId) notFound()

  const booking = await db.booking.findUnique({
    where: { id: bookingId },
    include: {
      eventType: { select: { title: true, duration: true } },
      user: { select: { name: true, timezone: true } },
    },
  })
  if (!booking) notFound()

  const inTz = toZonedTime(booking.startTime, booking.attendeeTimezone)
  const displayDate = format(inTz, "EEEE, MMMM d, yyyy")
  const displayTime = format(inTz, "h:mm a")

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <Card>
          <CardHeader className="text-center pb-2">
            <div className="mx-auto mb-3 flex size-14 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
              <CheckCircle2 className="size-7 text-green-600 dark:text-green-400" />
            </div>
            <CardTitle className="text-xl">Booking confirmed!</CardTitle>
            <CardDescription>
              A calendar invite has been sent to {booking.attendeeEmail}.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="rounded-lg border bg-muted/40 px-4 py-3 space-y-1 text-sm">
              <p className="font-medium">{booking.eventType.title}</p>
              <p className="text-muted-foreground">
                with {booking.user.name}
              </p>
              <p className="text-muted-foreground">
                {displayDate} at {displayTime}
              </p>
              <p className="text-muted-foreground">
                Duration: {booking.eventType.duration} min
              </p>
            </div>

            {booking.meetLink && (
              <div className="rounded-lg border px-4 py-3 text-sm">
                <p className="text-xs font-medium text-muted-foreground mb-1">
                  Video call link
                </p>
                <a
                  href={booking.meetLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline break-all"
                >
                  {booking.meetLink}
                </a>
              </div>
            )}

            <p className="text-xs text-center text-muted-foreground">
              All times shown in {booking.attendeeTimezone}
            </p>

            <Button asChild className="w-full" variant="outline">
              <Link href="/">Back to home</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
