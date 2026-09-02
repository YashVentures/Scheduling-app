"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import type { AvailabilityResult } from "@/lib/availability.schemas";

// ─── Days constant (also used internally by the schema below) ───────────────

const DAYS = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
] as const;

const timeRegex = /^([01]\d|2[0-3]):([0-5]\d)$/;

const availabilitySchema = z.array(
  z.object({
    day: z.enum(DAYS),
    isActive: z.boolean(),
    fromTime: z.string().regex(timeRegex, "Invalid time"),
    toTime: z.string().regex(timeRegex, "Invalid time"),
  }),
);

export async function upsertAvailability(
  _: AvailabilityResult | null,
  formData: FormData,
): Promise<AvailabilityResult> {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const rows = DAYS.map((day) => ({
    day,
    isActive: formData.get(`${day}_active`) === "on",
    fromTime: (formData.get(`${day}_from`) as string) ?? "09:00",
    toTime: (formData.get(`${day}_to`) as string) ?? "17:00",
  }));

  const result = availabilitySchema.safeParse(rows);
  if (!result.success) {
    return { status: "error", formError: "Invalid time format. Use HH:MM." };
  }

  // Validate fromTime < toTime for active days
  for (const row of result.data) {
    if (row.isActive && row.fromTime >= row.toTime) {
      return {
        status: "error",
        formError: `${row.day}: end time must be after start time.`,
      };
    }
  }

  // Upsert all 7 days in one transaction
  await db.$transaction(
    result.data.map(({ day, isActive, fromTime, toTime }) =>
      db.availability.upsert({
        where: { userId_day: { userId: session.user.id, day } },
        update: { isActive, fromTime, toTime },
        create: {
          userId: session.user.id,
          day,
          isActive,
          fromTime,
          toTime,
        },
      }),
    ),
  );

  revalidatePath("/availability");
  return { status: "success" };
}
