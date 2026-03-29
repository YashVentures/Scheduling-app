"use client"

import { useEffect, useState } from "react"
import { format } from "date-fns"
import { toZonedTime } from "date-fns-tz"
import { Loader2 } from "lucide-react"

import { fetchAvailableSlots } from "@/actions/booking.actions"
import { BookingCalendar } from "@/components/BookingCalendar"
import { BookingForm } from "@/components/BookingForm"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { COMMON_TIMEZONES } from "@/lib/timezones"
import { cn } from "@/lib/utils"

interface BookingPageClientProps {
  eventTypeId: string
  username: string
  eventSlug: string
  duration: number
  hostTimezone: string
  activeDays: number[]
}

export function BookingPageClient({
  eventTypeId,
  username,
  eventSlug,
  duration,
  hostTimezone,
  activeDays,
}: BookingPageClientProps) {
  // Default to browser timezone
  const browserTz =
    typeof window !== "undefined"
      ? Intl.DateTimeFormat().resolvedOptions().timeZone
      : "UTC"

  const [timezone, setTimezone] = useState(browserTz)
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null)
  const [slots, setSlots] = useState<string[]>([])
  const [loadingSlots, setLoadingSlots] = useState(false)

  // Fetch available slots whenever date or timezone changes
  useEffect(() => {
    if (!selectedDate) return

    const dateStr = format(selectedDate, "yyyy-MM-dd")
    setLoadingSlots(true)
    setSlots([])
    setSelectedSlot(null)

    fetchAvailableSlots(username, eventSlug, dateStr, timezone)
      .then(setSlots)
      .finally(() => setLoadingSlots(false))
  }, [selectedDate, timezone, username, eventSlug])

  if (selectedSlot) {
    return (
      <div className="rounded-xl border p-6">
        <div className="mb-4 flex items-center gap-2">
          <button
            type="button"
            className="text-sm text-muted-foreground hover:text-foreground"
            onClick={() => setSelectedSlot(null)}
          >
            ← Back
          </button>
          <span className="text-sm text-muted-foreground">/</span>
          <span className="text-sm font-medium">Your details</span>
        </div>
        <BookingForm
          eventTypeId={eventTypeId}
          selectedSlot={selectedSlot}
          visitorTimezone={timezone}
          duration={duration}
        />
      </div>
    )
  }

  return (
    <div className="rounded-xl border p-6 space-y-6">
      {/* Timezone selector */}
      <div className="space-y-1.5">
        <Label htmlFor="timezone">Timezone</Label>
        <Select value={timezone} onValueChange={setTimezone}>
          <SelectTrigger id="timezone" className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="max-h-60">
            {COMMON_TIMEZONES.map((tz) => (
              <SelectItem key={tz.value} value={tz.value}>
                {tz.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {/* Calendar */}
        <BookingCalendar
          activeDays={activeDays}
          selectedDate={selectedDate}
          onSelectDate={(d) => {
            setSelectedDate(d)
            setSelectedSlot(null)
          }}
        />

        {/* Time slots */}
        <div>
          {!selectedDate && (
            <p className="text-sm text-muted-foreground mt-2">
              Select a date to see available times.
            </p>
          )}

          {selectedDate && loadingSlots && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground mt-2">
              <Loader2 className="size-4 animate-spin" />
              Loading slots…
            </div>
          )}

          {selectedDate && !loadingSlots && slots.length === 0 && (
            <p className="text-sm text-muted-foreground mt-2">
              No available times on this day.
            </p>
          )}

          {selectedDate && !loadingSlots && slots.length > 0 && (
            <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
              <p className="text-xs font-medium text-muted-foreground mb-2">
                {format(selectedDate, "EEEE, MMMM d")}
              </p>
              {slots.map((slot) => {
                const inTz = toZonedTime(new Date(slot), timezone)
                return (
                  <Button
                    key={slot}
                    variant="outline"
                    className={cn(
                      "w-full justify-center text-sm",
                      selectedSlot === slot && "border-primary bg-primary/10 text-primary"
                    )}
                    onClick={() => setSelectedSlot(slot)}
                  >
                    {format(inTz, "h:mm a")}
                  </Button>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
