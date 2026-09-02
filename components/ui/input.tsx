import * as React from "react";

import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-10 w-full min-w-0 rounded-md border border-[#e5e7eb] bg-white px-3.5 py-2.5 text-sm text-[#111111] transition-colors outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-[#898989] focus-visible:border-[#111111] focus-visible:ring-1 focus-visible:ring-[#111111] disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-[#f5f5f5] disabled:opacity-50 dark:bg-neutral-900 dark:border-neutral-800 dark:text-white dark:placeholder:text-neutral-500 dark:focus-visible:border-white dark:focus-visible:ring-white",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
