export type EventTypeResult =
  | {
      status: "error";
      errors?: Record<string, string[]>;
      formError?: string;
      values?: Record<string, string>;
    }
  | { status: "success" };
