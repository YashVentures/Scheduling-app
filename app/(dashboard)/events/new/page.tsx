import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

import { db } from "@/lib/db";
import { NewEventTypeForm } from "./NewEventTypeForm";

export default async function NewEventTypePage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const hasAvailability = await db.availability.findFirst({
    where: { userId: session.user.id, isActive: true },
    select: { id: true },
  });

  return <NewEventTypeForm hasAvailability={!!hasAvailability} />;
}
