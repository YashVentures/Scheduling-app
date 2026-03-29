"use client"

import { useState } from "react"
import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  format,
  getDay,
  isBefore,
  isSameDay,
  isSameMonth,
  startOfMonth,
  startOfToday,
  subMonths,
} from "date-fns"
import { ChevronLeft, ChevronRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface BookingCalendarProps {
  /** Days of week the host has availability (0=Sun … 6=Sat) */
  activeDays: number[]
  selectedDate: Date | null
  onSelectDate: (date: Date) => void
}

export function BookingCalendar({
  activeDays,
  selectedDate,
  onSelectDate,
}: BookingCalendarProps) {
  const today = startOfToday()
  const [viewMonth, setViewMonth] = useState(today)

  const firstDay = startOfMonth(viewMonth)
  const lastDay = endOfMonth(viewMonth)
  const days = eachDayOfInterval({ start: firstDay, end: lastDay })

  // Leading empty cells (Mon-based grid: shift Sunday to end)
  const startWeekday = (getDay(firstDay) + 6) % 7 // Mon=0 … Sun=6

  const isSelectable = (day: Date) =>
    !isBefore(day, today) && activeDays.includes(getDay(day))

  return (
    <div className="select-none">
      {/* Month header */}
      <div className="flex items-center justify-between mb-4">
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={() => setViewMonth((m) => subMonths(m, 1))}
          disabled={isSameMonth(viewMonth, today)}
          aria-label="Previous month"
        >
          <ChevronLeft className="size-4" />
        </Button>
        <span className="font-semibold text-sm">
          {format(viewMonth, "MMMM yyyy")}
        </span>
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={() => setViewMonth((m) => addMonths(m, 1))}
          aria-label="Next month"
        >
          <ChevronRight className="size-4" />
        </Button>
      </div>

      {/* Day-of-week headers (Mon–Sun) */}
      <div className="grid grid-cols-7 mb-1">
        {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => (
          <div
            key={d}
            className="text-center text-xs font-medium text-muted-foreground py-1"
          >
            {d}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-y-1">
        {/* Leading empty cells */}
        {Array.from({ length: startWeekday }).map((_, i) => (
          <div key={`empty-${i}`} />
        ))}

        {days.map((day) => {
          const selectable = isSelectable(day)
          const selected = selectedDate ? isSameDay(day, selectedDate) : false
          const isToday = isSameDay(day, today)

          return (
            <button
              key={day.toISOString()}
              type="button"
              disabled={!selectable}
              onClick={() => selectable && onSelectDate(day)}
              className={cn(
                "flex items-center justify-center rounded-full text-sm h-9 w-full transition-colors",
                selected &&
                  "bg-primary text-primary-foreground font-semibold",
                !selected && selectable &&
                  "hover:bg-primary/10 text-foreground cursor-pointer",
                !selected && isToday && selectable &&
                  "font-semibold",
                !selectable &&
                  "text-muted-foreground/40 cursor-not-allowed",
                !selected && isToday &&
                  "ring-1 ring-primary/40 rounded-full"
              )}
              aria-label={format(day, "PPPP")}
              aria-pressed={selected}
            >
              {format(day, "d")}
            </button>
          )
        })}
      </div>
    </div>
  )
}
