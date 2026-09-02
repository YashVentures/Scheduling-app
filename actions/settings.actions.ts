"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { disconnectGoogleCalendar } from "@/lib/google-calendar";
import type { ProfileResult } from "@/lib/settings.schemas";

const profileSchema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  timezone: z.string().min(1, "Timezone is required"),
});

export async function updateProfile(
  _: ProfileResult | null,
  formData: FormData,
): Promise<ProfileResult> {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const raw = {
    name: formData.get("name") as string,
    timezone: formData.get("timezone") as string,
  };

  const result = profileSchema.safeParse(raw);
  if (!result.success) {
    return {
      status: "error",
      errors: result.error.flatten().fieldErrors,
    };
  }

  await db.user.update({
    where: { id: session.user.id },
    data: { name: result.data.name, timezone: result.data.timezone },
  });

  revalidatePath("/settings");
  return { status: "success" };
}

export async function disconnectCalendar(): Promise<void> {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  await disconnectGoogleCalendar(session.user.id);
  revalidatePath("/settings");
}
