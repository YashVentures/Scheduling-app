import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { CalendarCheck, CalendarX } from "lucide-react";

import { db } from "@/lib/db";
import { disconnectCalendar } from "@/actions/settings.actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ProfileForm } from "./ProfileForm";

// <Link> uses client-side navigation and won't follow an external 302 redirect.
// The connect route redirects to Google (external), so we need a full page load — plain <a> only.

interface SearchParamsProps {
  searchParams: Promise<{ calendar?: string; reason?: string }>;
}

export default async function SettingsPage({
  searchParams,
}: SearchParamsProps) {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const user = await db.user.findUnique({
    where: { id: session.user.id },
    select: {
      name: true,
      email: true,
      timezone: true,
      calendarConnected: true,
    },
  });
  if (!user) redirect("/login");

  const { calendar, reason } = await searchParams;

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">
          Manage your profile and integrations.
        </p>
      </div>

      {/* Calendar status banner */}
      {calendar === "connected" && (
        <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800 dark:border-green-900 dark:bg-green-950 dark:text-green-200">
          Google Calendar connected successfully!
        </div>
      )}
      {calendar === "error" && (
        <div className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive space-y-1">
          <p className="font-medium">Failed to connect Google Calendar.</p>
          {reason === "missing_credentials" && (
            <p>
              GOOGLE_CLIENT_ID or GOOGLE_CLIENT_SECRET is not set in .env.local.
            </p>
          )}
          {reason === "access_denied" && (
            <p>
              You denied access. Click Connect again and approve all
              permissions.
            </p>
          )}
          {reason === "token_exchange_failed" && (
            <p>
              Token exchange failed. Make sure{" "}
              <code className="font-mono text-xs">
                {process.env.NEXTAUTH_URL ?? "http://localhost:3000"}
                /api/google-calendar/callback
              </code>{" "}
              is listed as an Authorized Redirect URI in your Google Cloud OAuth
              client.
            </p>
          )}
          {!reason && <p>Please try again.</p>}
        </div>
      )}

      {/* Profile */}
      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
          <CardDescription>Update your name and timezone.</CardDescription>
        </CardHeader>
        <CardContent>
          <ProfileForm
            defaultName={user.name ?? ""}
            defaultTimezone={user.timezone}
          />
        </CardContent>
      </Card>

      {/* Google Calendar */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Google Calendar</CardTitle>
            <CardDescription>
              Connect your Google Calendar to sync availability and create
              meeting events automatically.
            </CardDescription>
          </div>
          <Badge variant={user.calendarConnected ? "success" : "outline"}>
            {user.calendarConnected ? "Connected" : "Not connected"}
          </Badge>
        </CardHeader>
        <CardContent>
          {user.calendarConnected ? (
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <CalendarCheck className="size-4 text-green-600" />
                Your Google Calendar is synced.
              </div>
              <DisconnectButton />
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">
                When connected, available slots will exclude your existing
                calendar events, and new bookings will appear automatically in
                your calendar.
              </p>
              <a href="/api/google-calendar/connect">
                <Button>
                  <CalendarCheck className="mr-2 size-4" />
                  Connect Google Calendar
                </Button>
              </a>
              <p className="text-xs text-muted-foreground">
                You can disconnect at any time. We only use calendar access for
                scheduling — we respect your privacy.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function DisconnectButton() {
  return (
    <form action={disconnectCalendar}>
      <Button variant="outline" size="sm" type="submit">
        <CalendarX className="mr-2 size-4" />
        Disconnect
      </Button>
    </form>
  );
}
