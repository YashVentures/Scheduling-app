import { notFound } from "next/navigation";
import { CalendarDays, Clock, Video } from "lucide-react";

import { db } from "@/lib/db";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { BookingPageClient } from "./BookingPageClient";

interface Props {
  params: Promise<{ username: string; eventSlug: string }>;
}

export default async function PublicBookingPage({ params }: Props) {
  const { username, eventSlug } = await params;

  const user = await db.user.findUnique({
    where: { username },
    select: {
      id: true,
      name: true,
      image: true,
      timezone: true,
      availability: true,
    },
  });
  if (!user) notFound();

  const eventType = await db.eventType.findUnique({
    where: { userId_slug: { userId: user.id, slug: eventSlug } },
  });
  if (!eventType || !eventType.isActive) notFound();

  // Build the set of active days of week (0=Sun … 6=Sat)
  const activeDays = user.availability
    .filter((a) => a.isActive)
    .map((a) => {
      const dayNames = [
        "sunday",
        "monday",
        "tuesday",
        "wednesday",
        "thursday",
        "friday",
        "saturday",
      ];
      return dayNames.indexOf(a.day);
    })
    .filter((d) => d !== -1);

  const initials = user.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : username[0].toUpperCase();

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-4xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-[280px_1fr]">
          {/* Left: event info */}
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <Avatar className="size-12">
                <AvatarImage src={user.image ?? undefined} />
                <AvatarFallback>{initials}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold">{user.name ?? username}</p>
                <p className="text-sm text-muted-foreground">@{username}</p>
              </div>
            </div>

            <div>
              <h1 className="text-xl font-bold">{eventType.title}</h1>
              {eventType.description && (
                <p className="mt-1 text-sm text-muted-foreground">
                  {eventType.description}
                </p>
              )}
            </div>

            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Clock className="size-4 shrink-0" />
                <span>{eventType.duration} minutes</span>
              </div>
              <div className="flex items-center gap-2">
                <Video className="size-4 shrink-0" />
                <span>{eventType.videoCallProvider}</span>
              </div>
              <div className="flex items-center gap-2">
                <CalendarDays className="size-4 shrink-0" />
                <span>Host timezone: {user.timezone}</span>
              </div>
            </div>
          </div>

          {/* Right: interactive booking */}
          <BookingPageClient
            eventTypeId={eventType.id}
            username={username}
            eventSlug={eventSlug}
            duration={eventType.duration}
            hostTimezone={user.timezone}
            activeDays={activeDays}
          />
        </div>
      </div>
    </div>
  );
}
