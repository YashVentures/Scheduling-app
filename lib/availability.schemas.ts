export type AvailabilityResult =
  { status: "error"; formError: string } | { status: "success" };

export const DEFAULT_AVAILABILITY: Array<{
  day:
    | "monday"
    | "tuesday"
    | "wednesday"
    | "thursday"
    | "friday"
    | "saturday"
    | "sunday";
  isActive: boolean;
  fromTime: string;
  toTime: string;
}> = [
  { day: "monday", isActive: true, fromTime: "09:00", toTime: "17:00" },
  { day: "tuesday", isActive: true, fromTime: "09:00", toTime: "17:00" },
  { day: "wednesday", isActive: true, fromTime: "09:00", toTime: "17:00" },
  { day: "thursday", isActive: true, fromTime: "09:00", toTime: "17:00" },
  { day: "friday", isActive: true, fromTime: "09:00", toTime: "17:00" },
  { day: "saturday", isActive: false, fromTime: "09:00", toTime: "17:00" },
  { day: "sunday", isActive: false, fromTime: "09:00", toTime: "17:00" },
];
