"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { deleteCalendarEvent } from "@/lib/google-calendar";

export async function cancelBooking(
  bookingId: string,
  googleCalendarEventId?: string,
): Promise<void> {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const booking = await db.booking.findUnique({
    where: { id: bookingId },
    select: { userId: true },
  });

  if (!booking || booking.userId !== session.user.id) return;

  // Delete Google Calendar event if one was created
  if (googleCalendarEventId) {
    try {
      await deleteCalendarEvent(session.user.id, googleCalendarEventId);
    } catch {
      // Continue even if calendar deletion fails
    }
  }

  await db.booking.delete({ where: { id: bookingId } });
  revalidatePath("/meetings");
}
