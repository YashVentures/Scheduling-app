import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group/button inline-flex shrink-0 cursor-pointer items-center justify-center rounded-md border border-transparent text-sm font-semibold whitespace-nowrap transition-colors outline-none select-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.99] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-[#111111] text-white hover:bg-[#242424] active:bg-[#242424] dark:bg-white dark:text-[#111111] dark:hover:bg-neutral-200",
        outline:
          "border-[#e5e7eb] bg-white text-[#111111] hover:bg-neutral-50 dark:bg-neutral-900 dark:text-white dark:border-neutral-800 dark:hover:bg-neutral-800",
        secondary:
          "border-[#e5e7eb] bg-white text-[#111111] hover:bg-neutral-50 dark:bg-neutral-900 dark:text-white dark:border-neutral-800",
        ghost:
          "hover:bg-[#f8f9fa] hover:text-[#111111] dark:hover:bg-neutral-800 dark:hover:text-white",
        destructive:
          "bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-500",
        link: "text-[#111111] underline-offset-4 hover:underline dark:text-white",
      },
      size: {
        default: "h-10 px-5 py-2.5 gap-2",
        xs: "h-7 px-2.5 text-xs rounded-sm gap-1",
        sm: "h-8 px-3.5 text-xs gap-1.5",
        lg: "h-12 px-6 text-base gap-2.5 rounded-lg",
        icon: "size-9 rounded-full",
        "icon-sm": "size-8 rounded-full",
        "icon-lg": "size-10 rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot.Root : "button";

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
