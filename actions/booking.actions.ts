"use server";

import { redirect } from "next/navigation";
import { z } from "zod";

import { db } from "@/lib/db";
import { getAvailableSlots } from "@/lib/availability";
import { createCalendarEvent } from "@/lib/google-calendar";
import type { BookingResult } from "@/lib/booking.schemas";

const bookingSchema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  email: z.string().email("Enter a valid email address"),
  startTime: z.string().datetime("Invalid start time"),
  visitorTimezone: z.string().min(1),
});

export async function createBooking(
  _: BookingResult | null,
  formData: FormData,
): Promise<BookingResult> {
  const raw = {
    name: formData.get("name") as string,
    email: formData.get("email") as string,
    startTime: formData.get("startTime") as string,
    visitorTimezone: formData.get("visitorTimezone") as string,
  };

  const result = bookingSchema.safeParse(raw);
  if (!result.success) {
    return {
      status: "error",
      errors: result.error.flatten().fieldErrors,
    };
  }

  const { name, email, startTime, visitorTimezone } = result.data;
  const eventTypeId = formData.get("eventTypeId") as string;

  if (!eventTypeId) {
    return { status: "error", formError: "Event type missing." };
  }

  // Load the event type and host
  const eventType = await db.eventType.findUnique({
    where: { id: eventTypeId },
    include: {
      user: {
        select: {
          id: true,
          name: true,
          timezone: true,
          calendarConnected: true,
        },
      },
    },
  });

  if (!eventType || !eventType.isActive) {
    return { status: "error", formError: "This event type is not available." };
  }

  const host = eventType.user;
  const slotStart = new Date(startTime);
  const slotEnd = new Date(
    slotStart.getTime() + eventType.duration * 60 * 1000,
  );

  // Re-validate: confirm slot is still available
  const dateStr = slotStart.toISOString().slice(0, 10);
  const available = await getAvailableSlots(
    host.id,
    eventType.duration,
    dateStr,
    visitorTimezone,
    host.timezone,
  );

  if (!available.includes(startTime)) {
    return {
      status: "error",
      formError: "That time slot is no longer available. Please pick another.",
    };
  }

  // Create Google Calendar event (if host has calendar connected)
  let googleEventId: string | undefined;
  let meetLink: string | undefined;

  if (host.calendarConnected) {
    try {
      const created = await createCalendarEvent(host.id, {
        title: `${eventType.title} with ${name}`,
        description: eventType.description ?? undefined,
        startTime: slotStart,
        endTime: slotEnd,
        attendeeName: name,
        attendeeEmail: email,
        videoCallProvider: eventType.videoCallProvider,
      });
      googleEventId = created.googleEventId;
      meetLink = created.meetLink;
    } catch {
      // Continue even if calendar event creation fails
    }
  }

  // Save booking to DB
  const booking = await db.booking.create({
    data: {
      userId: host.id,
      eventTypeId,
      attendeeName: name,
      attendeeEmail: email,
      startTime: slotStart,
      endTime: slotEnd,
      attendeeTimezone: visitorTimezone,
      googleCalendarEventId: googleEventId,
      meetLink,
    },
  });

  redirect(`/success?bookingId=${booking.id}`);
}

/** Fetches available time slots — called by the time slot picker. */
export async function fetchAvailableSlots(
  username: string,
  eventSlug: string,
  dateStr: string,
  visitorTimezone: string,
): Promise<string[]> {
  const user = await db.user.findUnique({
    where: { username },
    select: { id: true, timezone: true },
  });
  if (!user) return [];

  const eventType = await db.eventType.findUnique({
    where: { userId_slug: { userId: user.id, slug: eventSlug } },
    select: { duration: true, isActive: true },
  });
  if (!eventType || !eventType.isActive) return [];

  return getAvailableSlots(
    user.id,
    eventType.duration,
    dateStr,
    visitorTimezone,
    user.timezone,
  );
}
