"use client";

import { useActionState } from "react";
import { format } from "date-fns";
import { toZonedTime } from "date-fns-tz";
import { Loader2 } from "lucide-react";

import { createBooking } from "@/actions/booking.actions";
import type { BookingResult } from "@/lib/booking.schemas";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface BookingFormProps {
  eventTypeId: string;
  selectedSlot: string; // ISO UTC string
  visitorTimezone: string;
  duration: number;
}

export function BookingForm({
  eventTypeId,
  selectedSlot,
  visitorTimezone,
  duration,
}: BookingFormProps) {
  const [state, action, isPending] = useActionState<
    BookingResult | null,
    FormData
  >(createBooking, null);

  const errors = state?.status === "error" ? state.errors : undefined;
  const formError = state?.status === "error" ? state.formError : undefined;

  // Display the selected slot in visitor's timezone
  const slotDate = toZonedTime(new Date(selectedSlot), visitorTimezone);
  const displayTime = format(slotDate, "h:mm a");
  const displayDate = format(slotDate, "EEEE, MMMM d, yyyy");

  return (
    <div className="space-y-5">
      <div className="rounded-lg border bg-muted/40 px-4 py-3 text-sm">
        <p className="font-medium">{displayDate}</p>
        <p className="text-muted-foreground">
          {displayTime} · {duration} min
        </p>
      </div>

      <form action={action} className="space-y-4">
        <input type="hidden" name="eventTypeId" value={eventTypeId} />
        <input type="hidden" name="startTime" value={selectedSlot} />
        <input type="hidden" name="visitorTimezone" value={visitorTimezone} />

        {formError && (
          <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {formError}
          </p>
        )}

        <div className="space-y-1.5">
          <Label htmlFor="name">Your name</Label>
          <Input
            id="name"
            name="name"
            type="text"
            placeholder="Jane Doe"
            aria-invalid={!!errors?.name}
          />
          {errors?.name && (
            <p className="text-xs text-destructive">{errors.name[0]}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="email">Email address</Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="jane@example.com"
            aria-invalid={!!errors?.email}
          />
          {errors?.email && (
            <p className="text-xs text-destructive">{errors.email[0]}</p>
          )}
        </div>

        <Button type="submit" className="w-full" disabled={isPending}>
          {isPending && <Loader2 className="mr-2 size-4 animate-spin" />}
          Confirm booking
        </Button>
      </form>
    </div>
  );
}
