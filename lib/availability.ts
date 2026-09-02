import { toZonedTime, fromZonedTime, format } from "date-fns-tz";

import { db } from "@/lib/db";
import { getBusySlots } from "@/lib/google-calendar";

const DAY_NAMES = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
] as const;

/**
 * Returns available time slots for a given user / event type / date.
 *
 * @param userId        - Host's user ID
 * @param duration      - Event duration in minutes
 * @param dateStr       - ISO date string "YYYY-MM-DD" in the visitor's timezone
 * @param visitorTz     - IANA timezone of the visitor (e.g. "America/New_York")
 * @param hostTz        - IANA timezone of the host (e.g. "Asia/Kolkata")
 * @returns             - Array of slot start times as ISO strings (UTC)
 */
export async function getAvailableSlots(
  userId: string,
  duration: number,
  dateStr: string,
  visitorTz: string,
  hostTz: string,
): Promise<string[]> {
  // Parse the date in the visitor's timezone to get the correct calendar day
  const [year, month, day] = dateStr.split("-").map(Number);
  // Build a date in visitor's timezone midnight
  const visitorMidnight = fromZonedTime(
    new Date(year, month - 1, day, 0, 0, 0),
    visitorTz,
  );

  // Determine the day of week in the HOST's timezone for that point in time
  const inHostTz = toZonedTime(visitorMidnight, hostTz);
  const dayName = DAY_NAMES[inHostTz.getDay()];

  // Load host's availability for that day
  const avail = await db.availability.findUnique({
    where: { userId_day: { userId, day: dayName } },
  });

  if (!avail || !avail.isActive) return [];

  // Parse fromTime / toTime as times in the host's timezone on the given host-tz date
  const hostDate = toZonedTime(visitorMidnight, hostTz);
  const [fromHour, fromMin] = avail.fromTime.split(":").map(Number);
  const [toHour, toMin] = avail.toTime.split(":").map(Number);

  // Build UTC Date objects for the start/end of the availability window
  const windowStart = fromZonedTime(
    new Date(
      hostDate.getFullYear(),
      hostDate.getMonth(),
      hostDate.getDate(),
      fromHour,
      fromMin,
      0,
    ),
    hostTz,
  );
  const windowEnd = fromZonedTime(
    new Date(
      hostDate.getFullYear(),
      hostDate.getMonth(),
      hostDate.getDate(),
      toHour,
      toMin,
      0,
    ),
    hostTz,
  );

  // Fetch busy slots from Google Calendar (if connected)
  let busySlots: Array<{ start: Date; end: Date }> = [];
  try {
    const user = await db.user.findUnique({
      where: { id: userId },
      select: { calendarConnected: true },
    });
    if (user?.calendarConnected) {
      busySlots = await getBusySlots(userId, visitorMidnight);
    }
  } catch {
    // If calendar fetch fails, proceed without busy slots
  }

  // Also block slots that already have a booking in the DB
  const existingBookings = await db.booking.findMany({
    where: {
      userId,
      startTime: { gte: windowStart, lt: windowEnd },
    },
    select: { startTime: true, endTime: true },
  });
  busySlots = [
    ...busySlots,
    ...existingBookings.map((b) => ({ start: b.startTime, end: b.endTime })),
  ];

  // Generate slots in duration-minute increments
  const slots: string[] = [];
  const stepMs = duration * 60 * 1000;
  let cursor = windowStart.getTime();
  const endMs = windowEnd.getTime();

  while (cursor + stepMs <= endMs) {
    const slotStart = new Date(cursor);
    const slotEnd = new Date(cursor + stepMs);

    // Skip if this slot overlaps with any busy period
    const overlaps = busySlots.some(
      (busy) => slotStart < busy.end && slotEnd > busy.start,
    );

    // Skip slots in the past
    const isPast = slotStart < new Date();

    if (!overlaps && !isPast) {
      slots.push(slotStart.toISOString());
    }

    cursor += stepMs;
  }

  return slots;
}
