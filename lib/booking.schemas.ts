export type BookingResult =
  | {
      status: "error";
      errors?: Record<string, string[]>;
      formError?: string;
    }
  | { status: "success" };
