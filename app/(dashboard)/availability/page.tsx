import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

import { db } from "@/lib/db";
import { DEFAULT_AVAILABILITY } from "@/lib/availability.schemas";
import { AvailabilityForm } from "./AvailabilityForm";

export default async function AvailabilityPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const saved = await db.availability.findMany({
    where: { userId: session.user.id },
  });

  // Merge saved DB rows over the defaults (fill in missing days with defaults)
  const schedule = DEFAULT_AVAILABILITY.map((def) => {
    const found = saved.find((s: { day: string }) => s.day === def.day);
    return found
      ? {
          day: def.day,
          isActive: found.isActive,
          fromTime: found.fromTime,
          toTime: found.toTime,
        }
      : def;
  });

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Availability</h1>
        <p className="text-muted-foreground">
          Set the hours when you&apos;re available for bookings.
        </p>
      </div>
      <AvailabilityForm schedule={schedule} />
    </div>
  );
}
