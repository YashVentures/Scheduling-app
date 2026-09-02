"use client";

import { useActionState } from "react";
import { Loader2 } from "lucide-react";

import { updateProfile } from "@/actions/settings.actions";
import type { ProfileResult } from "@/lib/settings.schemas";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { COMMON_TIMEZONES } from "@/lib/timezones";

interface ProfileFormProps {
  defaultName: string;
  defaultTimezone: string;
}

export function ProfileForm({
  defaultName,
  defaultTimezone,
}: ProfileFormProps) {
  const [state, action, isPending] = useActionState<
    ProfileResult | null,
    FormData
  >(updateProfile, null);

  const errors = state?.status === "error" ? state.errors : undefined;

  return (
    <form action={action} className="space-y-4">
      {state?.status === "error" && state.formError && (
        <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {state.formError}
        </p>
      )}
      {state?.status === "success" && (
        <p className="rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-800 dark:border-green-900 dark:bg-green-950 dark:text-green-200">
          Profile updated!
        </p>
      )}

      {/* Name */}
      <div className="space-y-1.5">
        <Label htmlFor="name">Full name</Label>
        <Input
          id="name"
          name="name"
          type="text"
          defaultValue={defaultName}
          aria-invalid={!!errors?.name}
        />
        {errors?.name && (
          <p className="text-xs text-destructive">{errors.name[0]}</p>
        )}
      </div>

      {/* Timezone */}
      <div className="space-y-1.5">
        <Label htmlFor="timezone">Timezone</Label>
        <Select name="timezone" defaultValue={defaultTimezone}>
          <SelectTrigger id="timezone">
            <SelectValue placeholder="Select timezone" />
          </SelectTrigger>
          <SelectContent className="max-h-64">
            {COMMON_TIMEZONES.map((tz) => (
              <SelectItem key={tz.value} value={tz.value}>
                {tz.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors?.timezone && (
          <p className="text-xs text-destructive">{errors.timezone[0]}</p>
        )}
      </div>

      <div className="flex justify-end">
        <Button type="submit" disabled={isPending}>
          {isPending && <Loader2 className="mr-2 size-4 animate-spin" />}
          Save changes
        </Button>
      </div>
    </form>
  );
}
