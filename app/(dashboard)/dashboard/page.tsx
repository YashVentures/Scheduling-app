import Link from "next/link";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { CalendarCheck, CalendarRange, Clock, Plus, Users } from "lucide-react";

import { db } from "@/lib/db";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const [eventTypeCount, bookingCount, user] = await Promise.all([
    db.eventType.count({ where: { userId: session.user.id } }),
    db.booking.count({
      where: {
        userId: session.user.id,
        startTime: { gte: new Date() },
      },
    }),
    db.user.findUnique({
      where: { id: session.user.id },
      select: { calendarConnected: true },
    }),
  ]);

  const firstName = session.user.name?.split(" ")[0] ?? session.user.email;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Welcome back, {firstName}!
        </h1>
        <p className="text-muted-foreground">
          Here&apos;s an overview of your scheduling activity.
        </p>
      </div>

      {!user?.calendarConnected && (
        <div className="flex items-center justify-between gap-4 rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-800 dark:border-blue-800 dark:bg-blue-950 dark:text-blue-200">
          <div className="flex items-center gap-2">
            <CalendarCheck className="size-4 shrink-0" />
            <span>
              Connect your Google Calendar to sync availability and
              automatically create meeting events.
            </span>
          </div>
          <Button asChild size="sm" variant="outline" className="shrink-0">
            <Link href="/settings">Connect</Link>
          </Button>
        </div>
      )}

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Event Types</CardTitle>
            <CalendarRange className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{eventTypeCount}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Booking pages you&apos;ve created
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              Upcoming Meetings
            </CardTitle>
            <Users className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{bookingCount}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Meetings scheduled ahead
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Your Link</CardTitle>
            <Clock className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p className="text-sm font-mono text-muted-foreground truncate">
              schedulr.app/{session.user.username}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Share to accept bookings
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Quick actions */}
      <div className="flex gap-3 flex-wrap">
        <Button asChild>
          <Link href="/events/new">
            <Plus className="mr-1 size-4" />
            New Event Type
          </Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/availability">Set Availability</Link>
        </Button>
      </div>
    </div>
  );
}
