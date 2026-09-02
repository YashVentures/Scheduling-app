"use client";

import { useActionState } from "react";
import Link from "next/link";
import { AlertTriangle, ArrowLeft, Loader2 } from "lucide-react";

import { createEventType } from "@/actions/event.actions";
import type { EventTypeResult } from "@/lib/event.schemas";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const DURATIONS = [15, 30, 45, 60, 90, 120];
const PROVIDERS = ["Google Meet", "Zoom", "Microsoft Teams", "Other"];

export function NewEventTypeForm({
  hasAvailability,
}: {
  hasAvailability: boolean;
}) {
  const [state, action, isPending] = useActionState<
    EventTypeResult | null,
    FormData
  >(createEventType, null);

  const errors = state?.status === "error" ? state.errors : undefined;
  const formError = state?.status === "error" ? state.formError : undefined;
  const values = state?.status === "error" ? state.values : undefined;

  function toSlug(title: string) {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .slice(0, 50);
  }

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon-sm" asChild>
          <Link href="/events">
            <ArrowLeft className="size-4" />
          </Link>
        </Button>
        <h1 className="text-2xl font-bold tracking-tight">New Event Type</h1>
      </div>

      {!hasAvailability && (
        <div className="flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-200">
          <AlertTriangle className="size-4 shrink-0 mt-0.5" />
          <span>
            You haven&apos;t set your availability yet. Visitors won&apos;t be
            able to book this event.{" "}
            <Link
              href="/availability"
              className="font-medium underline underline-offset-2"
            >
              Set availability →
            </Link>
          </span>
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Event details</CardTitle>
          <CardDescription>
            This creates a public booking page others can use to schedule time
            with you.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={action} className="space-y-5">
            {formError && (
              <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
                {formError}
              </p>
            )}

            {/* Title */}
            <div className="space-y-1.5">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                name="title"
                placeholder="30 Minute Meeting"
                defaultValue={values?.title ?? ""}
                aria-invalid={!!errors?.title}
                onChange={(e) => {
                  const slugInput = document.getElementById(
                    "slug",
                  ) as HTMLInputElement;
                  if (slugInput && !slugInput.dataset.edited) {
                    slugInput.value = toSlug(e.target.value);
                  }
                }}
              />
              {errors?.title && (
                <p className="text-xs text-destructive">{errors.title[0]}</p>
              )}
            </div>

            {/* Slug */}
            <div className="space-y-1.5">
              <Label htmlFor="slug">URL slug</Label>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground shrink-0">
                  schedulr.app/you/
                </span>
                <Input
                  id="slug"
                  name="slug"
                  placeholder="30-min-meeting"
                  defaultValue={values?.slug ?? ""}
                  aria-invalid={!!errors?.slug}
                  className="flex-1"
                  onInput={(e) => {
                    (e.target as HTMLInputElement).dataset.edited = "1";
                  }}
                />
              </div>
              {errors?.slug && (
                <p className="text-xs text-destructive">{errors.slug[0]}</p>
              )}
            </div>

            {/* Description */}
            <div className="space-y-1.5">
              <Label htmlFor="description">
                Description{" "}
                <span className="text-muted-foreground">(optional)</span>
              </Label>
              <Textarea
                id="description"
                name="description"
                placeholder="A brief description of this meeting type…"
                rows={3}
              />
              {errors?.description && (
                <p className="text-xs text-destructive">
                  {errors.description[0]}
                </p>
              )}
            </div>

            {/* Duration */}
            <div className="space-y-1.5">
              <Label htmlFor="duration">Duration</Label>
              <Select name="duration" defaultValue={values?.duration ?? "30"}>
                <SelectTrigger id="duration" aria-invalid={!!errors?.duration}>
                  <SelectValue placeholder="Select duration" />
                </SelectTrigger>
                <SelectContent>
                  {DURATIONS.map((d) => (
                    <SelectItem key={d} value={String(d)}>
                      {d} minutes
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors?.duration && (
                <p className="text-xs text-destructive">{errors.duration[0]}</p>
              )}
            </div>

            {/* Video Call Provider */}
            <div className="space-y-1.5">
              <Label htmlFor="videoCallProvider">Video conferencing</Label>
              <Select name="videoCallProvider" defaultValue="Google Meet">
                <SelectTrigger id="videoCallProvider">
                  <SelectValue placeholder="Select provider" />
                </SelectTrigger>
                <SelectContent>
                  {PROVIDERS.map((p) => (
                    <SelectItem key={p} value={p}>
                      {p}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <Button variant="outline" asChild>
                <Link href="/events">Cancel</Link>
              </Button>
              <Button type="submit" disabled={isPending}>
                {isPending && <Loader2 className="mr-2 size-4 animate-spin" />}
                Create event type
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
