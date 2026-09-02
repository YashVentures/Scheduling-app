export type ProfileResult =
  | {
      status: "error";
      errors?: Record<string, string[]>;
      formError?: string;
    }
  | { status: "success" };
