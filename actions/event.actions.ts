"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import type { EventTypeResult } from "@/lib/event.schemas";

// ─── Schemas (not exported — lives in lib/event.schemas.ts for client use) ──

const eventTypeSchema = z.object({
  title: z.string().min(1, "Title is required").max(100),
  slug: z
    .string()
    .min(1, "Slug is required")
    .max(50)
    .regex(/^[a-z0-9-]+$/, "Only lowercase letters, numbers, and hyphens"),
  description: z.string().max(500).optional(),
  duration: z.coerce
    .number()
    .int()
    .min(5, "Minimum 5 minutes")
    .max(480, "Maximum 8 hours"),
  videoCallProvider: z.enum([
    "Google Meet",
    "Zoom",
    "Microsoft Teams",
    "Other",
  ]),
});

// ─── Actions ────────────────────────────────────────────────────────────────

export async function createEventType(
  _: EventTypeResult | null,
  formData: FormData,
): Promise<EventTypeResult> {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const raw = {
    title: formData.get("title") as string,
    slug: formData.get("slug") as string,
    description: formData.get("description") as string | undefined,
    duration: formData.get("duration") as string,
    videoCallProvider: formData.get("videoCallProvider") as string,
  };

  const result = eventTypeSchema.safeParse(raw);

  if (!result.success) {
    return {
      status: "error",
      errors: result.error.flatten().fieldErrors,
      values: { title: raw.title, slug: raw.slug, duration: raw.duration },
    };
  }

  const { title, slug, description, duration, videoCallProvider } = result.data;

  // Check slug uniqueness for this user
  const existing = await db.eventType.findUnique({
    where: { userId_slug: { userId: session.user.id, slug } },
  });
  if (existing) {
    return {
      status: "error",
      errors: { slug: ["You already have an event type with this slug"] },
      values: { title, slug, duration: String(duration) },
    };
  }

  await db.eventType.create({
    data: {
      userId: session.user.id,
      title,
      slug,
      description: description || null,
      duration,
      videoCallProvider,
    },
  });

  revalidatePath("/events");
  redirect("/events");
}

export async function toggleEventType(id: string, isActive: boolean) {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  await db.eventType.update({
    where: { id, userId: session.user.id },
    data: { isActive },
  });

  revalidatePath("/events");
}

export async function deleteEventType(id: string) {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  await db.eventType.delete({
    where: { id, userId: session.user.id },
  });

  revalidatePath("/events");
}
