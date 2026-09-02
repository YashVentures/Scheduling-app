"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Calendar,
  Clock,
  Globe,
  Video,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Zap,
  Users,
  Star,
  Sparkles,
  ChevronRight,
  Check,
  CalendarDays,
  Link2,
  Layers,
  Building2,
  UserCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function LandingPage() {
  // Interactive Hero Calendar State
  const [selectedDate, setSelectedDate] = useState<number>(18);
  const [selectedTime, setSelectedTime] = useState<string>("10:00 AM");
  const [booked, setBooked] = useState<boolean>(false);

  // Interactive Nav-Pill-Group Segment Switcher
  const [activeSegment, setActiveSegment] = useState<
    "personal" | "teams" | "enterprise"
  >("personal");

  // Interactive Pricing Toggle
  const [annualBilling, setAnnualBilling] = useState<boolean>(true);

  const calendarDays = Array.from({ length: 31 }, (_, i) => i + 1);
  const timeSlots = [
    "09:00 AM",
    "10:00 AM",
    "11:30 AM",
    "02:00 PM",
    "03:30 PM",
    "04:45 PM",
  ];

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#111111] dark:bg-[#0d0d0d] dark:text-white antialiased">
      {/* 1. TOP NAVIGATION (64px, White Canvas, Hairline Border) */}
      <header className="sticky top-0 z-50 flex h-16 w-full items-center justify-between border-b border-[#e5e7eb] bg-white/95 px-6 backdrop-blur-md dark:border-neutral-800 dark:bg-[#0d0d0d]/95">
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className="flex items-center gap-2 font-semibold text-lg tracking-tight"
          >
            <span className="flex size-7 items-center justify-center rounded-full bg-[#111111] text-white dark:bg-white dark:text-[#111111]">
              <CalendarDays className="size-4" />
            </span>
            <span className="text-xl font-bold tracking-tight">
              schedulr<span className="text-[#3b82f6]">.</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#374151] dark:text-neutral-300">
            <a
              href="#features"
              className="transition-colors hover:text-[#111111] dark:hover:text-white"
            >
              Product
            </a>
            <a
              href="#solutions"
              className="transition-colors hover:text-[#111111] dark:hover:text-white"
            >
              Solutions
            </a>
            <a
              href="#pricing"
              className="transition-colors hover:text-[#111111] dark:hover:text-white"
            >
              Pricing
            </a>
            <Link
              href="/demo"
              className="inline-flex items-center gap-1 font-semibold text-[#3b82f6] hover:text-[#2563eb] transition-colors"
            >
              <Sparkles className="size-3.5" />
              Live Demo
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            asChild
            size="sm"
            className="hidden sm:inline-flex text-[#374151] hover:text-[#111111]"
          >
            <Link href="/login">Sign in</Link>
          </Button>
          <Button
            asChild
            size="sm"
            className="bg-[#111111] hover:bg-[#242424] text-white rounded-md px-4 font-semibold"
          >
            <Link href="/register">Sign up free</Link>
          </Button>
        </div>
      </header>

      <main className="flex-1">
        {/* 2. HERO BAND (7-5 Split Grid, Cal Sans Display Typography, Embedded Hero Product UI) */}
        <section className="relative mx-auto max-w-[1200px] px-6 py-16 md:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left 7 Columns: Headline + CTAs */}
            <div className="flex flex-col items-start gap-6 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#e5e7eb] bg-[#f8f9fa] px-3.5 py-1 text-xs font-semibold text-[#111111] dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200">
                <Sparkles className="size-3.5 text-[#3b82f6]" />
                <span>Introducing Schedulr 2.0</span>
                <ChevronRight className="size-3 text-[#6b7280]" />
              </div>

              <h1 className="display-xl font-bold tracking-[-2px] text-[#111111] dark:text-white leading-[1.05]">
                The better way to schedule your meetings
                <span className="text-[#3b82f6]">.</span>
              </h1>

              <p className="max-w-xl text-lg text-[#374151] dark:text-neutral-300 leading-relaxed font-normal">
                Scheduling software should be fast, flexible, and completely
                yours. Set your availability, share a link, and let attendees
                pick the perfect time.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button
                  asChild
                  size="lg"
                  className="bg-[#111111] hover:bg-[#242424] text-white rounded-md px-6 h-11 text-base font-semibold shadow-sm"
                >
                  <Link href="/register">
                    Create your page free{" "}
                    <ArrowRight className="ml-1.5 size-4" />
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  asChild
                  size="lg"
                  className="border-[#e5e7eb] bg-white text-[#111111] hover:bg-[#f8f9fa] rounded-md px-5 h-11 text-base font-semibold"
                >
                  <Link href="/demo">View live demo</Link>
                </Button>
              </div>

              <div className="flex items-center gap-6 pt-4 text-xs font-medium text-[#6b7280] dark:text-neutral-400">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="size-4 text-[#10b981]" /> Free plan
                  forever
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="size-4 text-[#10b981]" /> No credit
                  card required
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="size-4 text-[#10b981]" /> 1-min setup
                </div>
              </div>
            </div>

            {/* Right 5 Columns: Hero App Mockup Card (rounded-xl, 16px, Live Product Fragment) */}
            <div className="lg:col-span-5">
              <div className="relative rounded-xl border border-[#e5e7eb] bg-white p-5 shadow-xl dark:border-neutral-800 dark:bg-neutral-900">
                {/* Embedded Product Chrome Header */}
                <div className="flex items-center justify-between border-b border-[#f3f4f6] pb-4 dark:border-neutral-800">
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-full bg-[#f5f5f5] text-sm font-semibold text-[#111111] dark:bg-neutral-800 dark:text-white">
                      YS
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-[#111111] dark:text-white">
                        Yash Sharma
                      </h3>
                      <p className="text-xs text-[#6b7280] dark:text-neutral-400">
                        30 Min Strategy Call
                      </p>
                    </div>
                  </div>
                  <Badge
                    variant="secondary"
                    className="bg-[#f8f9fa] text-xs text-[#374151] border border-[#e5e7eb] dark:bg-neutral-800 dark:text-neutral-300 dark:border-neutral-700"
                  >
                    <Video className="mr-1 size-3 text-[#3b82f6]" /> Google Meet
                  </Badge>
                </div>

                {!booked ? (
                  <div className="mt-4 flex flex-col gap-4">
                    {/* Mini Month Picker */}
                    <div>
                      <div className="mb-2 flex items-center justify-between">
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#6b7280]">
                          August 2026
                        </span>
                        <div className="flex gap-1">
                          <span className="text-xs text-[#898989]">
                            UTC +05:30 (IST)
                          </span>
                        </div>
                      </div>
                      <div className="grid grid-cols-7 gap-1 text-center text-xs font-medium text-[#898989] mb-1">
                        <span>M</span>
                        <span>T</span>
                        <span>W</span>
                        <span>T</span>
                        <span>F</span>
                        <span>S</span>
                        <span>S</span>
                      </div>
                      <div className="grid grid-cols-7 gap-1">
                        {calendarDays.slice(0, 28).map((day) => {
                          const isSelected = selectedDate === day;
                          const isAvailable =
                            day % 2 === 0 || day === 18 || day === 25;
                          return (
                            <button
                              key={day}
                              onClick={() =>
                                isAvailable && setSelectedDate(day)
                              }
                              disabled={!isAvailable}
                              className={`flex size-7 items-center justify-center rounded-md text-xs font-medium transition-all ${
                                isSelected
                                  ? "bg-[#111111] text-white shadow-sm font-semibold dark:bg-white dark:text-[#111111]"
                                  : isAvailable
                                    ? "bg-[#f8f9fa] text-[#111111] hover:bg-[#e5e7eb] dark:bg-neutral-800 dark:text-neutral-200"
                                    : "text-[#d1d5db] cursor-not-allowed dark:text-neutral-700"
                              }`}
                            >
                              {day}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Time Slot Selector */}
                    <div>
                      <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#6b7280]">
                        Available Slots — Aug {selectedDate}
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        {timeSlots.map((slot) => {
                          const active = selectedTime === slot;
                          return (
                            <button
                              key={slot}
                              onClick={() => setSelectedTime(slot)}
                              className={`flex items-center justify-center rounded-md border px-3 py-2 text-xs font-semibold transition-all ${
                                active
                                  ? "border-[#111111] bg-[#111111] text-white dark:border-white dark:bg-white dark:text-[#111111]"
                                  : "border-[#e5e7eb] bg-white text-[#374151] hover:border-[#111111] hover:bg-[#f8f9fa] dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300"
                              }`}
                            >
                              {slot}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <Button
                      onClick={() => setBooked(true)}
                      className="w-full bg-[#111111] hover:bg-[#242424] text-white font-semibold rounded-md h-10 mt-1"
                    >
                      Confirm Booking for {selectedTime}
                    </Button>
                  </div>
                ) : (
                  <div className="mt-6 flex flex-col items-center justify-center gap-3 py-8 text-center">
                    <div className="flex size-12 items-center justify-center rounded-full bg-[#10b981]/10 text-[#10b981]">
                      <CheckCircle2 className="size-6" />
                    </div>
                    <h4 className="text-base font-semibold text-[#111111] dark:text-white">
                      You're booked!
                    </h4>
                    <p className="text-xs text-[#6b7280] dark:text-neutral-400">
                      Calendar invitation & Google Meet link sent to your email.
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setBooked(false)}
                      className="mt-2 text-xs"
                    >
                      Book another slot
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 3. SIGNATURE INTERACTIVE NAV PILL GROUP & CATEGORY SWITCHER */}
        <section
          id="solutions"
          className="border-t border-[#f3f4f6] bg-[#f8f9fa] py-16 dark:border-neutral-800 dark:bg-[#121212]"
        >
          <div className="mx-auto max-w-[1200px] px-6 text-center">
            <h2 className="display-sm font-semibold tracking-[-0.5px] text-[#111111] dark:text-white mb-3">
              Built for how you work
            </h2>
            <p className="text-base text-[#6b7280] dark:text-neutral-400 max-w-xl mx-auto mb-8">
              Whether you schedule 1-on-1 calls, run a hiring team, or sell
              enterprise solutions.
            </p>

            {/* Signature Nav-Pill-Group Pill Switcher Component */}
            <div className="inline-flex items-center gap-1 rounded-full bg-[#e5e7eb]/70 p-1.5 dark:bg-neutral-800 mb-12">
              <button
                onClick={() => setActiveSegment("personal")}
                className={`flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-all ${
                  activeSegment === "personal"
                    ? "bg-white text-[#111111] shadow-sm dark:bg-neutral-900 dark:text-white"
                    : "text-[#6b7280] hover:text-[#111111] dark:text-neutral-400"
                }`}
              >
                <UserCheck className="size-4" /> Personal
              </button>
              <button
                onClick={() => setActiveSegment("teams")}
                className={`flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-all ${
                  activeSegment === "teams"
                    ? "bg-white text-[#111111] shadow-sm dark:bg-neutral-900 dark:text-white"
                    : "text-[#6b7280] hover:text-[#111111] dark:text-neutral-400"
                }`}
              >
                <Users className="size-4" /> Teams
              </button>
              <button
                onClick={() => setActiveSegment("enterprise")}
                className={`flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-all ${
                  activeSegment === "enterprise"
                    ? "bg-white text-[#111111] shadow-sm dark:bg-neutral-900 dark:text-white"
                    : "text-[#6b7280] hover:text-[#111111] dark:text-neutral-400"
                }`}
              >
                <Building2 className="size-4" /> Enterprise
              </button>
            </div>

            {/* Segment Content Panel */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              {activeSegment === "personal" && (
                <>
                  <div className="rounded-xl border border-[#e5e7eb] bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-[#f5f5f5] text-[#111111] dark:bg-neutral-800 dark:text-white mb-4">
                      <Link2 className="size-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-[#111111] dark:text-white mb-2">
                      Personal Booking Links
                    </h3>
                    <p className="text-sm text-[#6b7280] dark:text-neutral-400">
                      Claim your custom username slug (schedulr.app/yash) and
                      share it anywhere.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#e5e7eb] bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-[#f5f5f5] text-[#111111] dark:bg-neutral-800 dark:text-white mb-4">
                      <Clock className="size-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-[#111111] dark:text-white mb-2">
                      Custom Availability Hours
                    </h3>
                    <p className="text-sm text-[#6b7280] dark:text-neutral-400">
                      Set custom weekly schedules, buffer times, and minimum
                      notice periods.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#e5e7eb] bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-[#f5f5f5] text-[#111111] dark:bg-neutral-800 dark:text-white mb-4">
                      <Video className="size-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-[#111111] dark:text-white mb-2">
                      Auto Google Meet
                    </h3>
                    <p className="text-sm text-[#6b7280] dark:text-neutral-400">
                      Instant video conference link generation for every
                      scheduled meeting.
                    </p>
                  </div>
                </>
              )}

              {activeSegment === "teams" && (
                <>
                  <div className="rounded-xl border border-[#e5e7eb] bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-[#f5f5f5] text-[#111111] dark:bg-neutral-800 dark:text-white mb-4">
                      <Users className="size-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-[#111111] dark:text-white mb-2">
                      Round-Robin Scheduling
                    </h3>
                    <p className="text-sm text-[#6b7280] dark:text-neutral-400">
                      Automatically route incoming bookings to available team
                      members evenly.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#e5e7eb] bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-[#f5f5f5] text-[#111111] dark:bg-neutral-800 dark:text-white mb-4">
                      <Layers className="size-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-[#111111] dark:text-white mb-2">
                      Collective Meetings
                    </h3>
                    <p className="text-sm text-[#6b7280] dark:text-neutral-400">
                      Find mutual free slots across multiple team members'
                      calendars at once.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#e5e7eb] bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-[#f5f5f5] text-[#111111] dark:bg-neutral-800 dark:text-white mb-4">
                      <ShieldCheck className="size-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-[#111111] dark:text-white mb-2">
                      Centralized Admin Control
                    </h3>
                    <p className="text-sm text-[#6b7280] dark:text-neutral-400">
                      Manage team permissions, shared event templates, and brand
                      styling.
                    </p>
                  </div>
                </>
              )}

              {activeSegment === "enterprise" && (
                <>
                  <div className="rounded-xl border border-[#e5e7eb] bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-[#f5f5f5] text-[#111111] dark:bg-neutral-800 dark:text-white mb-4">
                      <ShieldCheck className="size-5 text-[#3b82f6]" />
                    </div>
                    <h3 className="text-lg font-semibold text-[#111111] dark:text-white mb-2">
                      SAML SSO & SCIM
                    </h3>
                    <p className="text-sm text-[#6b7280] dark:text-neutral-400">
                      Enforce Okta, Azure AD, or Google Workspace Single Sign-On
                      across your organization.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#e5e7eb] bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-[#f5f5f5] text-[#111111] dark:bg-neutral-800 dark:text-white mb-4">
                      <Globe className="size-5 text-[#3b82f6]" />
                    </div>
                    <h3 className="text-lg font-semibold text-[#111111] dark:text-white mb-2">
                      Custom Domain & Branding
                    </h3>
                    <p className="text-sm text-[#6b7280] dark:text-neutral-400">
                      Host booking pages on schedule.yourcompany.com with
                      white-label removal.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#e5e7eb] bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-[#f5f5f5] text-[#111111] dark:bg-neutral-800 dark:text-white mb-4">
                      <Zap className="size-5 text-[#3b82f6]" />
                    </div>
                    <h3 className="text-lg font-semibold text-[#111111] dark:text-white mb-2">
                      SOC2 Type II Compliance
                    </h3>
                    <p className="text-sm text-[#6b7280] dark:text-neutral-400">
                      Enterprise-grade security, audit logs, data retention, and
                      99.99% uptime SLA.
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>
        </section>

        {/* 4. FEATURE CARDS GRID (Light Gray Cards #f5f5f5, 12px Radius, 32px Padding) */}
        <section id="features" className="mx-auto max-w-[1200px] px-6 py-24">
          <div className="text-center mb-16">
            <h2 className="display-lg font-semibold tracking-[-1.5px] text-[#111111] dark:text-white mb-4">
              Everything you need for effortless scheduling
            </h2>
            <p className="max-w-2xl text-lg text-[#6b7280] dark:text-neutral-400 mx-auto">
              Engineered with speed and simplicity at the core — so you spend
              less time coordinating and more time doing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature Card 1 */}
            <div className="rounded-xl bg-[#f5f5f5] p-8 border border-transparent dark:bg-neutral-900 dark:border-neutral-800">
              <div className="flex size-12 items-center justify-center rounded-lg bg-white shadow-sm text-[#111111] dark:bg-neutral-800 dark:text-white mb-6">
                <Calendar className="size-6 text-[#111111] dark:text-white" />
              </div>
              <h3 className="text-xl font-semibold text-[#111111] dark:text-white mb-3">
                Real-time Calendar Sync
              </h3>
              <p className="text-base text-[#374151] dark:text-neutral-300 leading-relaxed">
                Connect your Google Calendar in seconds. Schedulr checks your
                live free/busy availability so you never double-book.
              </p>
            </div>

            {/* Feature Card 2 */}
            <div className="rounded-xl bg-[#f5f5f5] p-8 border border-transparent dark:bg-neutral-900 dark:border-neutral-800">
              <div className="flex size-12 items-center justify-center rounded-lg bg-white shadow-sm text-[#111111] dark:bg-neutral-800 dark:text-white mb-6">
                <Globe className="size-6 text-[#111111] dark:text-white" />
              </div>
              <h3 className="text-xl font-semibold text-[#111111] dark:text-white mb-3">
                Smart Timezone Detection
              </h3>
              <p className="text-base text-[#374151] dark:text-neutral-300 leading-relaxed">
                Seamless global scheduling. Schedulr auto-detects attendee
                timezones and translates availability instantly.
              </p>
            </div>

            {/* Feature Card 3 */}
            <div className="rounded-xl bg-[#f5f5f5] p-8 border border-transparent dark:bg-neutral-900 dark:border-neutral-800">
              <div className="flex size-12 items-center justify-center rounded-lg bg-white shadow-sm text-[#111111] dark:bg-neutral-800 dark:text-white mb-6">
                <Zap className="size-6 text-[#111111] dark:text-white" />
              </div>
              <h3 className="text-xl font-semibold text-[#111111] dark:text-white mb-3">
                Instant Video Conferencing
              </h3>
              <p className="text-base text-[#374151] dark:text-neutral-300 leading-relaxed">
                Google Meet link automatically generated and attached to
                calendar invites for every completed booking.
              </p>
            </div>
          </div>
        </section>

        {/* 5. TESTIMONIALS GRID (Light-Gray Cards, 36px Avatars, Rating Stars) */}
        <section className="bg-[#f8f9fa] py-24 border-t border-[#f3f4f6] dark:bg-neutral-900/50 dark:border-neutral-800">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="text-center mb-16">
              <h2 className="display-lg font-semibold tracking-[-1.5px] text-[#111111] dark:text-white mb-3">
                Loved by teams around the world
              </h2>
              <p className="text-lg text-[#6b7280] dark:text-neutral-400">
                Here's what professionals say about switching to Schedulr.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Testimonial 1 */}
              <div className="rounded-xl bg-white p-6 border border-[#e5e7eb] shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
                <div className="flex items-center gap-1 text-[#fb923c] mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="size-4 fill-current" />
                  ))}
                </div>
                <p className="text-base text-[#374151] dark:text-neutral-300 mb-6 leading-relaxed">
                  "Schedulr replaced Calendly for our entire engineering team.
                  The interface is clean, fast, and completely
                  distraction-free."
                </p>
                <div className="flex items-center gap-3">
                  <div className="flex size-9 items-center justify-center rounded-full bg-[#fb923c] text-white font-semibold text-xs">
                    AR
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-[#111111] dark:text-white">
                      Alex Rivera
                    </h4>
                    <p className="text-xs text-[#6b7280] dark:text-neutral-400">
                      Head of Product, Vercel
                    </p>
                  </div>
                </div>
              </div>

              {/* Testimonial 2 */}
              <div className="rounded-xl bg-white p-6 border border-[#e5e7eb] shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
                <div className="flex items-center gap-1 text-[#fb923c] mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="size-4 fill-current" />
                  ))}
                </div>
                <p className="text-base text-[#374151] dark:text-neutral-300 mb-6 leading-relaxed">
                  "The Google Calendar sync and automatic Meet links saved me at
                  least 4 hours of back-and-forth email every single week."
                </p>
                <div className="flex items-center gap-3">
                  <div className="flex size-9 items-center justify-center rounded-full bg-[#8b5cf6] text-white font-semibold text-xs">
                    SK
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-[#111111] dark:text-white">
                      Sarah Chen
                    </h4>
                    <p className="text-xs text-[#6b7280] dark:text-neutral-400">
                      Founder, DesignStudio
                    </p>
                  </div>
                </div>
              </div>

              {/* Testimonial 3 */}
              <div className="rounded-xl bg-white p-6 border border-[#e5e7eb] shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
                <div className="flex items-center gap-1 text-[#fb923c] mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="size-4 fill-current" />
                  ))}
                </div>
                <p className="text-base text-[#374151] dark:text-neutral-300 mb-6 leading-relaxed">
                  "Setting up availability and custom event durations took
                  literally under 60 seconds. Best scheduling tool on the web."
                </p>
                <div className="flex items-center gap-3">
                  <div className="flex size-9 items-center justify-center rounded-full bg-[#ec4899] text-white font-semibold text-xs">
                    MD
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-[#111111] dark:text-white">
                      Marcus Davis
                    </h4>
                    <p className="text-xs text-[#6b7280] dark:text-neutral-400">
                      VP Sales, GrowthCo
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. PRICING TIERS GRID (Featured Tier Flips to Dark Surface #101010) */}
        <section id="pricing" className="mx-auto max-w-[1200px] px-6 py-24">
          <div className="text-center mb-12">
            <h2 className="display-lg font-semibold tracking-[-1.5px] text-[#111111] dark:text-white mb-3">
              Simple, transparent pricing
            </h2>
            <p className="text-lg text-[#6b7280] dark:text-neutral-400 mb-8">
              Start free forever. Upgrade when your team grows.
            </p>

            {/* Billing Toggle Switch */}
            <div className="inline-flex items-center gap-3 rounded-full border border-[#e5e7eb] bg-[#f8f9fa] p-1 px-3 text-xs font-semibold text-[#111111] dark:border-neutral-800 dark:bg-neutral-900 dark:text-white">
              <span
                className={
                  !annualBilling ? "font-bold text-[#111111]" : "text-[#6b7280]"
                }
              >
                Monthly
              </span>
              <button
                onClick={() => setAnnualBilling(!annualBilling)}
                className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  annualBilling
                    ? "bg-[#111111] dark:bg-white"
                    : "bg-neutral-300"
                }`}
              >
                <span
                  className={`pointer-events-none inline-block size-4 transform rounded-full bg-white transition duration-200 ease-in-out dark:bg-[#111111] ${
                    annualBilling ? "translate-x-4" : "translate-x-0"
                  }`}
                />
              </button>
              <span
                className={
                  annualBilling
                    ? "font-bold text-[#111111] dark:text-white"
                    : "text-[#6b7280]"
                }
              >
                Yearly{" "}
                <span className="text-[#10b981] font-bold">(Save 20%)</span>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {/* Free Tier */}
            <div className="flex flex-col justify-between rounded-xl border border-[#e5e7eb] bg-white p-8 dark:border-neutral-800 dark:bg-neutral-900">
              <div>
                <h3 className="text-xl font-semibold text-[#111111] dark:text-white mb-2">
                  Free
                </h3>
                <p className="text-sm text-[#6b7280] dark:text-neutral-400 mb-6">
                  For individuals starting out.
                </p>
                <div className="mb-6 flex items-baseline gap-1">
                  <span className="display-sm font-semibold">$0</span>
                  <span className="text-xs text-[#898989]">/ forever</span>
                </div>
                <ul className="flex flex-col gap-3 text-sm text-[#374151] dark:text-neutral-300 mb-8">
                  <li className="flex items-center gap-2.5">
                    <Check className="size-4 text-[#10b981]" /> 1 Calendar
                    Connection
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="size-4 text-[#10b981]" /> Unlimited Event
                    Types
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="size-4 text-[#10b981]" /> Custom URL Slug
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="size-4 text-[#10b981]" /> Auto Google Meet
                    links
                  </li>
                </ul>
              </div>
              <Button
                asChild
                variant="outline"
                className="w-full border-[#e5e7eb] bg-white text-[#111111] hover:bg-[#f8f9fa]"
              >
                <Link href="/register">Get Started Free</Link>
              </Button>
            </div>

            {/* Featured Teams Tier (FLIPS TO DARK SURFACE #101010 PER DESIGN.MD) */}
            <div className="flex flex-col justify-between rounded-xl bg-[#101010] p-8 text-white shadow-xl relative overflow-hidden">
              <div className="absolute top-4 right-4">
                <Badge className="bg-white text-[#111111] font-semibold text-xs">
                  Most Popular
                </Badge>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">Teams</h3>
                <p className="text-sm text-[#a1a1aa] mb-6">
                  For growing teams and businesses.
                </p>
                <div className="mb-6 flex items-baseline gap-1">
                  <span className="display-sm font-semibold text-white">
                    ${annualBilling ? "12" : "15"}
                  </span>
                  <span className="text-xs text-[#a1a1aa]">/ user / month</span>
                </div>
                <ul className="flex flex-col gap-3 text-sm text-[#a1a1aa] mb-8">
                  <li className="flex items-center gap-2.5 text-white">
                    <Check className="size-4 text-[#10b981]" /> Everything in
                    Free
                  </li>
                  <li className="flex items-center gap-2.5 text-white">
                    <Check className="size-4 text-[#10b981]" /> Multiple
                    Calendar Connections
                  </li>
                  <li className="flex items-center gap-2.5 text-white">
                    <Check className="size-4 text-[#10b981]" /> Round-Robin Team
                    Routing
                  </li>
                  <li className="flex items-center gap-2.5 text-white">
                    <Check className="size-4 text-[#10b981]" /> Automated Email
                    Reminders
                  </li>
                  <li className="flex items-center gap-2.5 text-white">
                    <Check className="size-4 text-[#10b981]" /> Custom Branding
                    Removal
                  </li>
                </ul>
              </div>
              <Button
                asChild
                className="w-full bg-white text-[#111111] hover:bg-neutral-200 font-semibold"
              >
                <Link href="/register">Start 14-Day Free Trial</Link>
              </Button>
            </div>

            {/* Enterprise Tier */}
            <div className="flex flex-col justify-between rounded-xl border border-[#e5e7eb] bg-white p-8 dark:border-neutral-800 dark:bg-neutral-900">
              <div>
                <h3 className="text-xl font-semibold text-[#111111] dark:text-white mb-2">
                  Enterprise
                </h3>
                <p className="text-sm text-[#6b7280] dark:text-neutral-400 mb-6">
                  For large organizations with SSO.
                </p>
                <div className="mb-6 flex items-baseline gap-1">
                  <span className="display-sm font-semibold">Custom</span>
                </div>
                <ul className="flex flex-col gap-3 text-sm text-[#374151] dark:text-neutral-300 mb-8">
                  <li className="flex items-center gap-2.5">
                    <Check className="size-4 text-[#10b981]" /> SAML Single
                    Sign-On (SSO)
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="size-4 text-[#10b981]" /> Custom Domain
                    Hosting
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="size-4 text-[#10b981]" /> Dedicated
                    Account Manager
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="size-4 text-[#10b981]" /> 99.99% Uptime
                    SLA
                  </li>
                </ul>
              </div>
              <Button
                asChild
                variant="outline"
                className="w-full border-[#e5e7eb] bg-white text-[#111111] hover:bg-[#f8f9fa]"
              >
                <Link href="mailto:enterprise@schedulr.app">Contact Sales</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* 7. PRE-FOOTER LIGHT CTA BAND (cta-band-light: #f5f5f5, rounded-lg, 48px padding) */}
        <section className="mx-auto max-w-[1200px] px-6 pb-24">
          <div className="rounded-xl bg-[#f5f5f5] p-12 text-center border border-[#e5e7eb] dark:bg-neutral-900 dark:border-neutral-800">
            <h2 className="display-sm font-semibold tracking-[-0.5px] text-[#111111] dark:text-white mb-3">
              Smarter, simpler scheduling starts here
            </h2>
            <p className="max-w-md text-base text-[#6b7280] dark:text-neutral-400 mx-auto mb-8">
              Join thousands of creators, founders, and teams using Schedulr
              every day.
            </p>
            <div className="flex justify-center gap-3">
              <Button
                asChild
                size="lg"
                className="bg-[#111111] hover:bg-[#242424] text-white font-semibold px-8"
              >
                <Link href="/register">Create your free account</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* 8. FOOTER (Dark Navy #101010 Surface, Light Text #a1a1aa, Closes Page) */}
      <footer className="w-full bg-[#101010] text-[#a1a1aa] py-16 px-6 border-t border-neutral-900">
        <div className="mx-auto max-w-[1200px]">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-10 mb-16">
            {/* Col 1: Wordmark & Bio */}
            <div className="md:col-span-2 flex flex-col gap-4">
              <Link
                href="/"
                className="flex items-center gap-2 text-white font-semibold text-lg"
              >
                <span className="flex size-7 items-center justify-center rounded-full bg-white text-[#111111]">
                  <CalendarDays className="size-4" />
                </span>
                <span className="text-xl font-bold tracking-tight">
                  schedulr<span className="text-[#3b82f6]">.</span>
                </span>
              </Link>
              <p className="text-sm max-w-sm text-[#a1a1aa]">
                The modern calendar & appointment scheduling platform. Built for
                simplicity, speed, and privacy.
              </p>
            </div>

            {/* Col 2: Product */}
            <div className="flex flex-col gap-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
                Product
              </h4>
              <a
                href="#features"
                className="text-sm hover:text-white transition-colors"
              >
                Features
              </a>
              <a
                href="#solutions"
                className="text-sm hover:text-white transition-colors"
              >
                Solutions
              </a>
              <a
                href="#pricing"
                className="text-sm hover:text-white transition-colors"
              >
                Pricing
              </a>
              <Link
                href="/login"
                className="text-sm hover:text-white transition-colors"
              >
                Integrations
              </Link>
            </div>

            {/* Col 3: Solutions */}
            <div className="flex flex-col gap-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
                Solutions
              </h4>
              <a
                href="#solutions"
                className="text-sm hover:text-white transition-colors"
              >
                Sales & Recruiting
              </a>
              <a
                href="#solutions"
                className="text-sm hover:text-white transition-colors"
              >
                Consultants
              </a>
              <a
                href="#solutions"
                className="text-sm hover:text-white transition-colors"
              >
                Executive Assistants
              </a>
              <a
                href="#solutions"
                className="text-sm hover:text-white transition-colors"
              >
                Enterprise SSO
              </a>
            </div>

            {/* Col 4: Resources */}
            <div className="flex flex-col gap-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
                Resources
              </h4>
              <a
                href="#resources"
                className="text-sm hover:text-white transition-colors"
              >
                Documentation
              </a>
              <a
                href="#resources"
                className="text-sm hover:text-white transition-colors"
              >
                API Reference
              </a>
              <a
                href="#resources"
                className="text-sm hover:text-white transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#resources"
                className="text-sm hover:text-white transition-colors"
              >
                Terms of Service
              </a>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between border-t border-neutral-800 pt-8 text-xs text-[#898989]">
            <p>
              © {new Date().getFullYear()} Schedulr Inc. Inspired by Cal.com
              design system. All rights reserved.
            </p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <span className="hover:text-white cursor-pointer">
                Status: All systems operational
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
