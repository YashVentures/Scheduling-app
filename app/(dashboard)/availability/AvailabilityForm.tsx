"use client"

import { useActionState, useState } from "react"
import { Loader2 } from "lucide-react"

import { upsertAvailability } from "@/actions/availability.actions"
import type { AvailabilityResult } from "@/lib/availability.schemas"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"

const DAY_LABELS: Record<string, string> = {
  monday: "Monday",
  tuesday: "Tuesday",
  wednesday: "Wednesday",
  thursday: "Thursday",
  friday: "Friday",
  saturday: "Saturday",
  sunday: "Sunday",
}

interface DaySchedule {
  day: string
  isActive: boolean
  fromTime: string
  toTime: string
}

export function AvailabilityForm({ schedule }: { schedule: DaySchedule[] }) {
  const [state, action, isPending] = useActionState<
    AvailabilityResult | null,
    FormData
  >(upsertAvailability, null)

  return (
    <form action={action} className="space-y-4">
      {state?.status === "error" && (
        <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {state.formError}
        </p>
      )}
      {state?.status === "success" && (
        <p className="rounded-lg bg-green-50 border border-green-200 px-3 py-2 text-sm text-green-800 dark:bg-green-950 dark:border-green-900 dark:text-green-200">
          Availability saved!
        </p>
      )}

      <Card>
        <CardContent className="divide-y p-0">
          {schedule.map(({ day, isActive, fromTime, toTime }) => (
            <DayRow
              key={day}
              day={day}
              label={DAY_LABELS[day]}
              isActive={isActive}
              fromTime={fromTime}
              toTime={toTime}
            />
          ))}
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button type="submit" disabled={isPending}>
          {isPending && <Loader2 className="mr-2 size-4 animate-spin" />}
          Save availability
        </Button>
      </div>
    </form>
  )
}

function DayRow({
  day,
  label,
  isActive,
  fromTime,
  toTime,
}: {
  day: string
  label: string
  isActive: boolean
  fromTime: string
  toTime: string
}) {
  // Local toggle state so the row can be dimmed/enabled without page reload
  const [active, setActive] = useClientToggle(isActive)

  return (
    <div
      className={`flex items-center gap-4 px-4 py-3 transition-opacity ${
        active ? "" : "opacity-50"
      }`}
    >
      {/* Hidden checkbox drives the form submission value */}
      <input
        type="checkbox"
        name={`${day}_active`}
        value="on"
        checked={active}
        onChange={() => {}}
        className="sr-only"
      />
      <Switch
        checked={active}
        onCheckedChange={setActive}
        aria-label={`Enable ${label}`}
      />
      <span className="w-28 text-sm font-medium">{label}</span>

      <div className="flex flex-1 items-center gap-2">
        <Input
          type="time"
          name={`${day}_from`}
          defaultValue={fromTime}
          disabled={!active}
          className="w-32"
          aria-label={`${label} start time`}
        />
        <span className="text-muted-foreground text-sm">to</span>
        <Input
          type="time"
          name={`${day}_to`}
          defaultValue={toTime}
          disabled={!active}
          className="w-32"
          aria-label={`${label} end time`}
        />
      </div>
    </div>
  )
}

// Small hook to manage the toggle state locally (avoids server round-trip for toggling)
function useClientToggle(initial: boolean): [boolean, (v: boolean) => void] {
  return useState(initial)
}
