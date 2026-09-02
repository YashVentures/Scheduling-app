"use client";

import { useActionState, useState } from "react";
import { Loader2 } from "lucide-react";

import { upsertAvailability } from "@/actions/availability.actions";
import type { AvailabilityResult } from "@/lib/availability.schemas";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";

const DAY_LABELS: Record<string, string> = {
  monday: "Monday",
  tuesday: "Tuesday",
  wednesday: "Wednesday",
  thursday: "Thursday",
  friday: "Friday",
  saturday: "Saturday",
  sunday: "Sunday",
};

/** All 48 half-hour slots in a day, e.g. { label: "9:00 AM", value: "09:00" } */
const TIME_SLOTS = Array.from({ length: 48 }, (_, i) => {
  const totalMinutes = i * 30;
  const h24 = Math.floor(totalMinutes / 60);
  const min = totalMinutes % 60;
  const ampm = h24 < 12 ? "AM" : "PM";
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  const label = `${h12}:${String(min).padStart(2, "0")} ${ampm}`;
  const value = `${String(h24).padStart(2, "0")}:${String(min).padStart(2, "0")}`;
  return { label, value };
});

interface DaySchedule {
  day: string;
  isActive: boolean;
  fromTime: string;
  toTime: string;
}

export function AvailabilityForm({ schedule }: { schedule: DaySchedule[] }) {
  const [state, action, isPending] = useActionState<
    AvailabilityResult | null,
    FormData
  >(upsertAvailability, null);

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
  );
}

function DayRow({
  day,
  label,
  isActive,
  fromTime,
  toTime,
}: {
  day: string;
  label: string;
  isActive: boolean;
  fromTime: string;
  toTime: string;
}) {
  const [active, setActive] = useState(isActive);

  return (
    <div
      className={`flex flex-col gap-2 px-4 py-3 transition-opacity sm:flex-row sm:items-center sm:gap-4 ${
        active ? "" : "opacity-50"
      }`}
    >
      <input
        type="checkbox"
        name={`${day}_active`}
        value="on"
        checked={active}
        onChange={() => {}}
        className="sr-only"
      />

      <div className="flex items-center gap-3">
        <Switch
          checked={active}
          onCheckedChange={setActive}
          aria-label={`Enable ${label}`}
        />
        <span className="w-24 text-sm font-medium">{label}</span>
      </div>

      <div className="flex items-center gap-2 sm:flex-1">
        <TimeSelect
          name={`${day}_from`}
          defaultValue={fromTime}
          disabled={!active}
        />
        <span className="text-muted-foreground text-sm shrink-0">to</span>
        <TimeSelect
          name={`${day}_to`}
          defaultValue={toTime}
          disabled={!active}
        />
      </div>
    </div>
  );
}

/** Normalize an "HH:MM" string to the nearest slot value present in TIME_SLOTS. */
function normalizeToSlot(value: string): string {
  const [hStr, mStr] = value.split(":");
  const h24 = parseInt(hStr, 10);
  const min = parseInt(mStr, 10);
  const roundedMin = min >= 30 ? 30 : 0;
  return `${String(h24).padStart(2, "0")}:${String(roundedMin).padStart(2, "0")}`;
}

/** Single-select time picker showing all 48 half-hour slots (e.g. "9:00 AM"). */
function TimeSelect({
  name,
  defaultValue,
  disabled,
}: {
  name: string;
  defaultValue: string;
  disabled: boolean;
}) {
  const [value, setValue] = useState(() => normalizeToSlot(defaultValue));

  return (
    <div className="min-w-0">
      <input type="hidden" name={name} value={value} />
      <Select value={value} onValueChange={setValue} disabled={disabled}>
        <SelectTrigger className="w-32">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {TIME_SLOTS.map((slot) => (
            <SelectItem key={slot.value} value={slot.value}>
              {slot.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
