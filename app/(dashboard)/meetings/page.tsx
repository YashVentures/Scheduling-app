import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { format } from "date-fns";
import { toZonedTime } from "date-fns-tz";
import { CalendarOff, Video } from "lucide-react";

import { db } from "@/lib/db";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CancelBookingButton } from "./CancelBookingButton";

export default async function MeetingsPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const user = await db.user.findUnique({
    where: { id: session.user.id },
    select: { timezone: true },
  });

  const now = new Date();

  const [upcoming, past] = await Promise.all([
    db.booking.findMany({
      where: { userId: session.user.id, startTime: { gte: now } },
      include: { eventType: { select: { title: true, duration: true } } },
      orderBy: { startTime: "asc" },
    }),
    db.booking.findMany({
      where: { userId: session.user.id, startTime: { lt: now } },
      include: { eventType: { select: { title: true, duration: true } } },
      orderBy: { startTime: "desc" },
      take: 20,
    }),
  ]);

  const hostTz = user?.timezone ?? "UTC";

  function formatBookingTime(startTime: Date, tz: string) {
    const local = toZonedTime(startTime, tz);
    return format(local, "EEE, MMM d · h:mm a");
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Meetings</h1>
        <p className="text-muted-foreground">
          All your scheduled appointments.
        </p>
      </div>

      {/* Upcoming */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Upcoming</h2>
        {upcoming.length === 0 ? (
          <EmptyState text="No upcoming meetings." />
        ) : (
          <div className="space-y-3">
            {upcoming.map((b) => (
              <BookingRow
                key={b.id}
                id={b.id}
                title={b.eventType.title}
                duration={b.eventType.duration}
                attendeeName={b.attendeeName}
                attendeeEmail={b.attendeeEmail}
                time={formatBookingTime(b.startTime, hostTz)}
                meetLink={b.meetLink}
                isPast={false}
                googleCalendarEventId={b.googleCalendarEventId}
              />
            ))}
          </div>
        )}
      </section>

      {/* Past */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Past</h2>
        {past.length === 0 ? (
          <EmptyState text="No past meetings." />
        ) : (
          <div className="space-y-3">
            {past.map((b) => (
              <BookingRow
                key={b.id}
                id={b.id}
                title={b.eventType.title}
                duration={b.eventType.duration}
                attendeeName={b.attendeeName}
                attendeeEmail={b.attendeeEmail}
                time={formatBookingTime(b.startTime, hostTz)}
                meetLink={b.meetLink}
                isPast
                googleCalendarEventId={b.googleCalendarEventId}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function BookingRow({
  id,
  title,
  duration,
  attendeeName,
  attendeeEmail,
  time,
  meetLink,
  isPast,
  googleCalendarEventId,
}: {
  id: string;
  title: string;
  duration: number;
  attendeeName: string;
  attendeeEmail: string;
  time: string;
  meetLink?: string | null;
  isPast: boolean;
  googleCalendarEventId?: string | null;
}) {
  return (
    <Card className={isPast ? "opacity-70" : undefined}>
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          <div>
            <CardTitle className="text-base">{title}</CardTitle>
            <CardDescription>
              {time} · {duration} min
            </CardDescription>
          </div>
          {!isPast && (
            <Badge variant="success" className="shrink-0">
              Upcoming
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="text-sm">
          <span className="font-medium">{attendeeName}</span>
          <span className="text-muted-foreground"> · {attendeeEmail}</span>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          {meetLink && (
            <a
              href={meetLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
            >
              <Video className="size-3.5" />
              Join meeting
            </a>
          )}

          {!isPast && (
            <CancelBookingButton
              bookingId={id}
              googleCalendarEventId={googleCalendarEventId ?? undefined}
            />
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function EmptyState({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-2 rounded-xl border border-dashed py-8 px-4 text-sm text-muted-foreground justify-center">
      <CalendarOff className="size-4" />
      {text}
    </div>
  );
}
