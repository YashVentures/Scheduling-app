import { google } from "googleapis";

import { db } from "@/lib/db";

const SCOPES = [
  "https://www.googleapis.com/auth/calendar",
  "https://www.googleapis.com/auth/calendar.events",
];

function createOAuth2Client() {
  return new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID!,
    process.env.GOOGLE_CLIENT_SECRET!,
    process.env.GOOGLE_REDIRECT_URI ??
      `${process.env.NEXTAUTH_URL ?? "http://localhost:3000"}/api/google-calendar/callback`,
  );
}

/** Build the URL users visit to grant calendar access. */
export function getGoogleAuthUrl(): string {
  const oauth2 = createOAuth2Client();
  return oauth2.generateAuthUrl({
    access_type: "offline",
    scope: SCOPES,
    prompt: "consent",
  });
}

/**
 * Exchange an authorization code for tokens and save them to the User record.
 */
export async function saveGoogleTokens(
  userId: string,
  code: string,
): Promise<void> {
  const oauth2 = createOAuth2Client();
  const { tokens } = await oauth2.getToken(code);

  await db.user.update({
    where: { id: userId },
    data: {
      googleAccessToken: tokens.access_token,
      googleRefreshToken: tokens.refresh_token ?? undefined,
      googleTokenExpiry: tokens.expiry_date
        ? new Date(tokens.expiry_date)
        : undefined,
      calendarConnected: true,
    },
  });
}

/**
 * Returns an authenticated OAuth2 client for a given user.
 * Automatically refreshes the access token if it has expired.
 */
export async function getAuthClient(userId: string) {
  const user = await db.user.findUnique({
    where: { id: userId },
    select: {
      googleAccessToken: true,
      googleRefreshToken: true,
      googleTokenExpiry: true,
    },
  });

  if (!user?.googleAccessToken) {
    throw new Error("Google Calendar not connected for this user");
  }

  const oauth2 = createOAuth2Client();
  oauth2.setCredentials({
    access_token: user.googleAccessToken,
    refresh_token: user.googleRefreshToken ?? undefined,
    expiry_date: user.googleTokenExpiry?.getTime(),
  });

  // If the token is expired, refresh it and persist the new token
  if (user.googleTokenExpiry && user.googleTokenExpiry < new Date()) {
    const { credentials } = await oauth2.refreshAccessToken();
    oauth2.setCredentials(credentials);
    await db.user.update({
      where: { id: userId },
      data: {
        googleAccessToken: credentials.access_token,
        googleTokenExpiry: credentials.expiry_date
          ? new Date(credentials.expiry_date)
          : undefined,
      },
    });
  }

  return oauth2;
}

export interface BusySlot {
  start: Date;
  end: Date;
}

/**
 * Returns busy time slots for a user on a given day (UTC Date).
 * Uses the freebusy API with a 24-hour window around `dayUtc`.
 */
export async function getBusySlots(
  userId: string,
  dayUtc: Date,
): Promise<BusySlot[]> {
  const auth = await getAuthClient(userId);
  const calendar = google.calendar({ version: "v3", auth });

  const timeMin = new Date(dayUtc);
  timeMin.setUTCHours(0, 0, 0, 0);
  const timeMax = new Date(dayUtc);
  timeMax.setUTCHours(23, 59, 59, 999);

  const res = await calendar.freebusy.query({
    requestBody: {
      timeMin: timeMin.toISOString(),
      timeMax: timeMax.toISOString(),
      items: [{ id: "primary" }],
    },
  });

  const busy = res.data.calendars?.["primary"]?.busy ?? [];
  return busy
    .filter((b): b is { start: string; end: string } => !!b.start && !!b.end)
    .map((b) => ({ start: new Date(b.start), end: new Date(b.end) }));
}

export interface CreateEventInput {
  title: string;
  description?: string;
  startTime: Date;
  endTime: Date;
  attendeeName: string;
  attendeeEmail: string;
  videoCallProvider: string;
}

export interface CreatedEvent {
  googleEventId: string;
  meetLink?: string;
}

/**
 * Creates a Google Calendar event on the user's primary calendar.
 * Uses conferenceDataVersion:1 to auto-generate a Google Meet link.
 */
export async function createCalendarEvent(
  userId: string,
  input: CreateEventInput,
): Promise<CreatedEvent> {
  const auth = await getAuthClient(userId);
  const calendar = google.calendar({ version: "v3", auth });

  const useGoogleMeet = input.videoCallProvider === "Google Meet";

  const res = await calendar.events.insert({
    calendarId: "primary",
    conferenceDataVersion: useGoogleMeet ? 1 : 0,
    sendUpdates: "all",
    requestBody: {
      summary: input.title,
      description: input.description,
      start: { dateTime: input.startTime.toISOString() },
      end: { dateTime: input.endTime.toISOString() },
      attendees: [
        { email: input.attendeeEmail, displayName: input.attendeeName },
      ],
      conferenceData: useGoogleMeet
        ? {
            createRequest: {
              requestId: `schedulr-${Date.now()}`,
              conferenceSolutionKey: { type: "hangoutsMeet" },
            },
          }
        : undefined,
    },
  });

  const event = res.data;
  const meetLink =
    event.conferenceData?.entryPoints?.find((e) => e.entryPointType === "video")
      ?.uri ?? undefined;

  return {
    googleEventId: event.id!,
    meetLink,
  };
}

/** Deletes a Google Calendar event by event ID. */
export async function deleteCalendarEvent(
  userId: string,
  googleEventId: string,
): Promise<void> {
  const auth = await getAuthClient(userId);
  const calendar = google.calendar({ version: "v3", auth });

  await calendar.events.delete({
    calendarId: "primary",
    eventId: googleEventId,
    sendUpdates: "all",
  });
}

/** Disconnects Google Calendar — clears stored tokens. */
export async function disconnectGoogleCalendar(userId: string): Promise<void> {
  await db.user.update({
    where: { id: userId },
    data: {
      googleAccessToken: null,
      googleRefreshToken: null,
      googleTokenExpiry: null,
      calendarConnected: false,
    },
  });
}
