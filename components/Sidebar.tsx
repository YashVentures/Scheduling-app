"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarDays,
  CalendarRange,
  Clock,
  LayoutDashboard,
  Settings,
  Users,
} from "lucide-react";

import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/events", label: "Event Types", icon: CalendarRange },
  { href: "/meetings", label: "Meetings", icon: Users },
  { href: "/availability", label: "Availability", icon: Clock },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-full w-56 flex-col border-r border-[#e5e7eb] bg-white px-3 py-4 dark:border-neutral-800 dark:bg-neutral-900">
      {/* Logo */}
      <Link
        href="/dashboard"
        className="mb-6 flex items-center gap-2 px-2 font-bold text-lg tracking-tight"
      >
        <span className="flex size-7 items-center justify-center rounded-full bg-[#111111] text-white dark:bg-white dark:text-[#111111]">
          <CalendarDays className="size-4" />
        </span>
        <span>
          schedulr<span className="text-[#3b82f6]">.</span>
        </span>
      </Link>

      {/* Navigation */}
      <nav className="flex-1 space-y-1">
        {navItems.map(({ href, label, icon: Icon }) => {
          const isActive =
            href === "/dashboard"
              ? pathname === "/dashboard"
              : pathname === href || pathname.startsWith(href + "/");
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-semibold transition-all",
                isActive
                  ? "bg-[#f5f5f5] text-[#111111] shadow-2xs dark:bg-neutral-800 dark:text-white"
                  : "text-[#6b7280] hover:bg-[#f8f9fa] hover:text-[#111111] dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white",
              )}
            >
              <Icon className="size-4 shrink-0" />
              {label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
