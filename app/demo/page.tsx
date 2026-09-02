"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Calendar as CalendarIcon,
  Clock,
  Globe,
  Video,
  CheckCircle2,
  ArrowRight,
  Plus,
  Copy,
  ExternalLink,
  Trash2,
  MoreVertical,
  CalendarCheck,
  CalendarRange,
  Users,
  LayoutDashboard,
  Settings,
  Sparkles,
  RefreshCw,
  ChevronRight,
  Check,
  CalendarDays,
  ShieldCheck,
  AlertCircle,
  X,
  Share2,
  CalendarPlus,
  VideoOff,
  UserCheck,
  Sliders,
  BellRing,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

// Types
interface DemoEventType {
  id: string;
  title: string;
  slug: string;
  description: string;
  duration: number;
  videoCallProvider: string;
  isActive: boolean;
  color: string;
}

interface DemoMeeting {
  id: string;
  title: string;
  duration: number;
  attendeeName: string;
  attendeeEmail: string;
  time: string;
  dateStr: string;
  meetLink: string;
  isPast: boolean;
  provider: string;
}

interface DemoDaySchedule {
  day: string;
  label: string;
  isActive: boolean;
  fromTime: string;
  toTime: string;
}

// Initial Mock Data
const INITIAL_EVENT_TYPES: DemoEventType[] = [
  {
    id: "evt-1",
    title: "15 Min Quick Sync",
    slug: "15-min-sync",
    description:
      "Brief touchpoint for quick updates, intro chats, or rapid Q&A.",
    duration: 15,
    videoCallProvider: "Google Meet",
    isActive: true,
    color: "#3b82f6",
  },
  {
    id: "evt-2",
    title: "30 Min Product Discovery",
    slug: "product-discovery",
    description:
      "Deep dive into your product requirements, workflow challenges, and roadmap alignment.",
    duration: 30,
    videoCallProvider: "Google Meet",
    isActive: true,
    color: "#10b981",
  },
  {
    id: "evt-3",
    title: "45 Min Tech Architecture Review",
    slug: "tech-architecture",
    description:
      "System design critique, scalability analysis, and infrastructure evaluation.",
    duration: 45,
    videoCallProvider: "Google Meet",
    isActive: true,
    color: "#8b5cf6",
  },
  {
    id: "evt-4",
    title: "60 Min Strategy Advisory",
    slug: "strategy-advisory",
    description:
      "Executive strategy, organizational planning, and high-level roadmap advisory.",
    duration: 60,
    videoCallProvider: "Google Meet",
    isActive: false,
    color: "#f59e0b",
  },
];

const INITIAL_MEETINGS: DemoMeeting[] = [
  {
    id: "meet-1",
    title: "30 Min Product Discovery",
    duration: 30,
    attendeeName: "Sarah Jenkins",
    attendeeEmail: "sarah@techventures.io",
    time: "Tomorrow · 10:00 AM - 10:30 AM",
    dateStr: "Tomorrow",
    meetLink: "https://meet.google.com/abc-defg-hij",
    isPast: false,
    provider: "Google Meet",
  },
  {
    id: "meet-2",
    title: "15 Min Quick Sync",
    duration: 15,
    attendeeName: "Michael Chang",
    attendeeEmail: "m.chang@innovate.co",
    time: "Thursday · 2:30 PM - 2:45 PM",
    dateStr: "In 2 days",
    meetLink: "https://meet.google.com/klm-nopq-rst",
    isPast: false,
    provider: "Google Meet",
  },
  {
    id: "meet-3",
    title: "45 Min Tech Architecture Review",
    duration: 45,
    attendeeName: "Elena Rostova",
    attendeeEmail: "elena@devscale.ai",
    time: "Friday · 4:00 PM - 4:45 PM",
    dateStr: "This Friday",
    meetLink: "https://meet.google.com/uvw-xyz1-234",
    isPast: false,
    provider: "Google Meet",
  },
  {
    id: "meet-past-1",
    title: "30 Min Product Discovery",
    duration: 30,
    attendeeName: "David Kim",
    attendeeEmail: "dkim@fintech.net",
    time: "Aug 14, 2026 · 11:00 AM - 11:30 AM",
    dateStr: "Aug 14",
    meetLink: "https://meet.google.com/past-123-abc",
    isPast: true,
    provider: "Google Meet",
  },
  {
    id: "meet-past-2",
    title: "60 Min Strategy Advisory",
    duration: 60,
    attendeeName: "Rachel Adams",
    attendeeEmail: "rachel@adamsvc.com",
    time: "Aug 11, 2026 · 3:00 PM - 4:00 PM",
    dateStr: "Aug 11",
    meetLink: "https://meet.google.com/past-456-def",
    isPast: true,
    provider: "Google Meet",
  },
];

const INITIAL_SCHEDULE: DemoDaySchedule[] = [
  {
    day: "monday",
    label: "Monday",
    isActive: true,
    fromTime: "09:00",
    toTime: "17:00",
  },
  {
    day: "tuesday",
    label: "Tuesday",
    isActive: true,
    fromTime: "09:00",
    toTime: "17:00",
  },
  {
    day: "wednesday",
    label: "Wednesday",
    isActive: true,
    fromTime: "09:00",
    toTime: "17:00",
  },
  {
    day: "thursday",
    label: "Thursday",
    isActive: true,
    fromTime: "09:00",
    toTime: "17:00",
  },
  {
    day: "friday",
    label: "Friday",
    isActive: true,
    fromTime: "09:00",
    toTime: "16:00",
  },
  {
    day: "saturday",
    label: "Saturday",
    isActive: false,
    fromTime: "10:00",
    toTime: "14:00",
  },
  {
    day: "sunday",
    label: "Sunday",
    isActive: false,
    fromTime: "10:00",
    toTime: "14:00",
  },
];

export default function DemoPage() {
  // Navigation tabs: "dashboard" | "events" | "booking" | "availability" | "meetings" | "integrations"
  const [activeTab, setActiveTab] = useState<string>("dashboard");

  // Interactive App State
  const [eventTypes, setEventTypes] =
    useState<DemoEventType[]>(INITIAL_EVENT_TYPES);
  const [meetings, setMeetings] = useState<DemoMeeting[]>(INITIAL_MEETINGS);
  const [schedule, setSchedule] = useState<DemoDaySchedule[]>(INITIAL_SCHEDULE);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Booking Flow Interactive State
  const [selectedEventForBooking, setSelectedEventForBooking] =
    useState<DemoEventType>(INITIAL_EVENT_TYPES[1]);
  const [bookingDate, setBookingDate] = useState<number>(24); // day of month
  const [bookingTimeSlot, setBookingTimeSlot] = useState<string>("10:00 AM");
  const [bookingName, setBookingName] = useState<string>("Jordan Lee");
  const [bookingEmail, setBookingEmail] = useState<string>(
    "jordan.lee@example.com",
  );
  const [bookingNotes, setBookingNotes] = useState<string>(
    "Excited to discuss our Q4 roadmap and integration opportunities.",
  );
  const [bookingCompleted, setBookingCompleted] = useState<boolean>(false);
  const [latestBookingMeetLink, setLatestBookingMeetLink] =
    useState<string>("");

  // New Event Modal State
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newSlug, setNewSlug] = useState("");
  const [newDuration, setNewDuration] = useState("30");
  const [newDescription, setNewDescription] = useState("");
  const [newProvider, setNewProvider] = useState("Google Meet");

  // Delete Event Modal State
  const [eventToDelete, setEventToDelete] = useState<DemoEventType | null>(
    null,
  );

  // Cancel Meeting Modal State
  const [meetingToCancel, setMeetingToCancel] = useState<DemoMeeting | null>(
    null,
  );

  // Trigger Toast Notification
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  // Reset Demo State
  const resetDemo = () => {
    setEventTypes(INITIAL_EVENT_TYPES);
    setMeetings(INITIAL_MEETINGS);
    setSchedule(INITIAL_SCHEDULE);
    setSelectedEventForBooking(INITIAL_EVENT_TYPES[1]);
    setBookingCompleted(false);
    showToast("Demo sample data has been reset to defaults.");
  };

  // Toggle Event Active
  const handleToggleEvent = (id: string, active: boolean) => {
    setEventTypes((prev) =>
      prev.map((e) => (e.id === id ? { ...e, isActive: active } : e)),
    );
    showToast(`Event type ${active ? "activated" : "deactivated"}.`);
  };

  // Copy Link
  const handleCopyLink = (slug: string) => {
    navigator.clipboard?.writeText(`https://schedulr.app/alex-rivera/${slug}`);
    showToast(`Copied booking link: schedulr.app/alex-rivera/${slug}`);
  };

  // Create New Event
  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle) return;
    const slug =
      newSlug ||
      newTitle
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
    const newEvent: DemoEventType = {
      id: `evt-${Date.now()}`,
      title: newTitle,
      slug: slug,
      description: newDescription || "Created via live demo.",
      duration: parseInt(newDuration, 10) || 30,
      videoCallProvider: newProvider,
      isActive: true,
      color: "#3b82f6",
    };
    setEventTypes((prev) => [newEvent, ...prev]);
    setCreateModalOpen(false);
    setNewTitle("");
    setNewSlug("");
    setNewDescription("");
    showToast(`Created new event type: "${newEvent.title}"`);
  };

  // Delete Event
  const confirmDeleteEvent = () => {
    if (!eventToDelete) return;
    setEventTypes((prev) => prev.filter((e) => e.id !== eventToDelete.id));
    showToast(`Deleted event type "${eventToDelete.title}".`);
    setEventToDelete(null);
  };

  // Cancel Meeting
  const confirmCancelMeeting = () => {
    if (!meetingToCancel) return;
    setMeetings((prev) => prev.filter((m) => m.id !== meetingToCancel.id));
    showToast(
      `Cancelled meeting with ${meetingToCancel.attendeeName}. Google Calendar invite removed.`,
    );
    setMeetingToCancel(null);
  };

  // Schedule Simulated Booking
  const handleCompleteBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const generatedMeetCode = `${Math.random().toString(36).substring(2, 5)}-${Math.random().toString(36).substring(2, 6)}-${Math.random().toString(36).substring(2, 5)}`;
    const meetUrl = `https://meet.google.com/${generatedMeetCode}`;

    const newMeeting: DemoMeeting = {
      id: `meet-new-${Date.now()}`,
      title: selectedEventForBooking.title,
      duration: selectedEventForBooking.duration,
      attendeeName: bookingName || "Visitor",
      attendeeEmail: bookingEmail || "visitor@example.com",
      time: `August ${bookingDate}, 2026 · ${bookingTimeSlot}`,
      dateStr: `Aug ${bookingDate}`,
      meetLink: meetUrl,
      isPast: false,
      provider: selectedEventForBooking.videoCallProvider,
    };

    setMeetings((prev) => [newMeeting, ...prev]);
    setLatestBookingMeetLink(meetUrl);
    setBookingCompleted(true);
    showToast("Meeting booked! Added to upcoming meetings in this demo.");
  };

  // Quick jump to booking test
  const openBookingForEvent = (event: DemoEventType) => {
    setSelectedEventForBooking(event);
    setBookingCompleted(false);
    setActiveTab("booking");
    window.scrollTo({ top: 120, behavior: "smooth" });
  };

  const upcomingCount = meetings.filter((m) => !m.isPast).length;
  const activeEventCount = eventTypes.filter((e) => e.isActive).length;

  return (
    <div className="min-h-screen bg-[#fafafa] dark:bg-[#0d0d0d] text-[#111111] dark:text-[#f9fafb] antialiased">
      {/* 1. TOP DEMO BANNER */}
      <div className="sticky top-0 z-50 border-b border-[#e5e7eb] bg-white/95 backdrop-blur-md px-4 py-2.5 dark:border-neutral-800 dark:bg-[#111111]/95">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex items-center gap-2 font-bold text-base tracking-tight hover:opacity-80"
            >
              <span className="flex size-7 items-center justify-center rounded-full bg-[#111111] text-white dark:bg-white dark:text-[#111111]">
                <CalendarDays className="size-4" />
              </span>
              <span>
                schedulr<span className="text-[#3b82f6]">.</span>
              </span>
            </Link>
            <span className="hidden sm:inline-block h-4 w-px bg-neutral-200 dark:bg-neutral-800" />
            <Badge
              variant="outline"
              className="hidden sm:inline-flex items-center gap-1.5 border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900/50 dark:bg-blue-950/50 dark:text-blue-300"
            >
              <Sparkles className="size-3 text-blue-600 animate-pulse" />
              Interactive Live Demo
            </Badge>
            <span className="text-xs text-muted-foreground hidden lg:inline">
              Simulated sandbox with sample data
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={resetDemo}
              className="h-8 text-xs gap-1.5 text-muted-foreground hover:text-foreground"
            >
              <RefreshCw className="size-3" />
              <span className="hidden md:inline">Reset Sample Data</span>
            </Button>
            <Button
              asChild
              size="sm"
              className="h-8 text-xs font-semibold bg-[#111111] text-white hover:bg-[#242424] dark:bg-white dark:text-[#111111] dark:hover:bg-neutral-200"
            >
              <Link href="/register">
                Sign up free <ArrowRight className="ml-1 size-3" />
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* TOAST ALERT */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-lg border border-neutral-900 bg-[#111111] px-4 py-3 text-sm text-white shadow-2xl animate-in fade-in slide-in-from-bottom-3 duration-200">
          <CheckCircle2 className="size-4 text-[#10b981] shrink-0" />
          <span>{toastMessage}</span>
          <button
            onClick={() => setToastMessage(null)}
            className="ml-2 text-neutral-400 hover:text-white"
          >
            <X className="size-3.5" />
          </button>
        </div>
      )}

      {/* 2. DEMO HEADER & USER PROFILE */}
      <div className="border-b border-[#e5e7eb] bg-white px-6 py-6 dark:border-neutral-800 dark:bg-[#121212]">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex size-14 items-center justify-center rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-bold text-lg shadow-md shadow-blue-500/20">
              AR
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold tracking-tight">
                  Alex Rivera
                </h1>
                <Badge
                  variant="secondary"
                  className="text-xs bg-[#f3f4f6] dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300"
                >
                  Demo Host
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-2">
                <span className="font-mono text-blue-600 dark:text-blue-400">
                  schedulr.app/alex-rivera
                </span>
                <span>·</span>
                <span>America/New_York (UTC-04:00)</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50/80 px-3 py-1.5 text-xs text-emerald-800 dark:border-emerald-950 dark:bg-emerald-950/40 dark:text-emerald-300">
              <CalendarCheck className="size-4 text-emerald-600 shrink-0" />
              <span>Google Calendar Connected (2-way sync)</span>
            </div>
            <Button
              size="sm"
              variant="outline"
              onClick={() => handleCopyLink("")}
              className="h-8 gap-1.5 text-xs"
            >
              <Share2 className="size-3.5" />
              Copy Booking URL
            </Button>
          </div>
        </div>

        {/* TAB NAVIGATION PILLS */}
        <div className="mx-auto max-w-7xl mt-6">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 border-b border-transparent">
            {[
              {
                id: "dashboard",
                label: "Dashboard Overview",
                icon: LayoutDashboard,
              },
              {
                id: "events",
                label: `Event Types (${eventTypes.length})`,
                icon: CalendarRange,
              },
              {
                id: "booking",
                label: "Live Booking Page Simulation",
                icon: Sparkles,
                highlight: true,
              },
              {
                id: "meetings",
                label: `Meetings (${upcomingCount} upcoming)`,
                icon: Users,
              },
              {
                id: "availability",
                label: "Availability Schedule",
                icon: Clock,
              },
              {
                id: "integrations",
                label: "Integrations & Sync",
                icon: Settings,
              },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    if (tab.id === "booking" && bookingCompleted) {
                      setBookingCompleted(false);
                    }
                  }}
                  className={cn(
                    "inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all",
                    isActive
                      ? "bg-[#111111] text-white shadow-xs dark:bg-white dark:text-[#111111]"
                      : "text-muted-foreground hover:bg-[#f3f4f6] hover:text-[#111111] dark:hover:bg-neutral-800 dark:hover:text-white",
                    tab.highlight &&
                      !isActive &&
                      "text-blue-600 dark:text-blue-400 bg-blue-50/70 dark:bg-blue-950/30",
                  )}
                >
                  <Icon className="size-3.5" />
                  {tab.label}
                  {tab.highlight && (
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3. MAIN TAB CONTENT AREA */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {/* ================= TAB 1: DASHBOARD OVERVIEW ================= */}
        {activeTab === "dashboard" && (
          <div className="space-y-8 animate-in fade-in-50 duration-200">
            {/* Quick Metrics */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Active Event Types
                  </CardTitle>
                  <CalendarRange className="size-4 text-blue-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{activeEventCount}</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {eventTypes.length} total booking pages
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Upcoming Meetings
                  </CardTitle>
                  <Users className="size-4 text-emerald-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{upcomingCount}</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Synchronized with Google Calendar
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Weekly Availability
                  </CardTitle>
                  <Clock className="size-4 text-purple-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">Mon - Fri</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    9:00 AM - 5:00 PM EST
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Booking Conversion
                  </CardTitle>
                  <Sparkles className="size-4 text-amber-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">100% Zero-Friction</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Instant Meet links generated
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions & Try Simulator Callout */}
            <div className="rounded-xl border border-blue-200 bg-gradient-to-r from-blue-50/80 to-indigo-50/50 p-6 dark:border-blue-900/50 dark:from-blue-950/40 dark:to-indigo-950/20">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Sparkles className="size-4 text-blue-600" />
                    <h3 className="font-semibold text-base text-blue-950 dark:text-blue-100">
                      Experience the attendee booking workflow
                    </h3>
                  </div>
                  <p className="text-sm text-blue-800/80 dark:text-blue-300 max-w-2xl">
                    Test out how your visitors see your calendar, pick available
                    slots, and schedule a meeting with auto-generated Google
                    Meet links.
                  </p>
                </div>
                <Button
                  onClick={() => {
                    setActiveTab("booking");
                    setBookingCompleted(false);
                  }}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold shrink-0 gap-1.5"
                >
                  Test Booking Simulator <ArrowRight className="size-4" />
                </Button>
              </div>
            </div>

            {/* Two Column Layout: Event Types Preview & Upcoming Meetings */}
            <div className="grid gap-6 lg:grid-cols-12">
              {/* Left 7 cols: Event Types List */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-bold tracking-tight">
                      Your Event Types
                    </h2>
                    <p className="text-xs text-muted-foreground">
                      Share these links with anyone to let them book time
                    </p>
                  </div>
                  <Button
                    size="sm"
                    onClick={() => setCreateModalOpen(true)}
                    className="h-8 gap-1 text-xs"
                  >
                    <Plus className="size-3.5" />
                    New Event
                  </Button>
                </div>

                <div className="grid gap-3">
                  {eventTypes.map((et) => (
                    <div
                      key={et.id}
                      className={cn(
                        "flex items-start justify-between gap-3 rounded-xl border border-[#e5e7eb] bg-white p-4 transition-all hover:border-neutral-300 dark:border-neutral-800 dark:bg-[#121212] dark:hover:border-neutral-700",
                        !et.isActive && "opacity-60",
                      )}
                    >
                      <div className="space-y-1 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-semibold text-sm">
                            {et.title}
                          </span>
                          <Badge
                            variant={et.isActive ? "default" : "outline"}
                            className="text-[10px] py-0 px-1.5"
                          >
                            {et.isActive ? "Active" : "Disabled"}
                          </Badge>
                          <Badge
                            variant="secondary"
                            className="text-[10px] py-0 px-1.5 gap-1"
                          >
                            <Video className="size-2.5 text-blue-500" />
                            {et.videoCallProvider}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground line-clamp-1">
                          {et.description}
                        </p>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground pt-1">
                          <span className="flex items-center gap-1 font-mono text-[11px]">
                            <Clock className="size-3" /> {et.duration}m
                          </span>
                          <span>·</span>
                          <span className="font-mono text-[11px] text-blue-600 dark:text-blue-400 truncate">
                            /alex-rivera/{et.slug}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => openBookingForEvent(et)}
                          className="h-8 text-xs text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-950/50"
                        >
                          Test Book
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          onClick={() => handleCopyLink(et.slug)}
                          title="Copy Link"
                        >
                          <Copy className="size-3.5" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right 5 cols: Upcoming Meetings */}
              <div className="lg:col-span-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-bold tracking-tight">
                      Upcoming Appointments
                    </h2>
                    <p className="text-xs text-muted-foreground">
                      Synced in real-time
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setActiveTab("meetings")}
                    className="h-8 text-xs text-muted-foreground hover:text-foreground"
                  >
                    View all ({meetings.length})
                  </Button>
                </div>

                <div className="space-y-3">
                  {meetings
                    .filter((m) => !m.isPast)
                    .slice(0, 3)
                    .map((m) => (
                      <div
                        key={m.id}
                        className="rounded-xl border border-[#e5e7eb] bg-white p-4 space-y-2 dark:border-neutral-800 dark:bg-[#121212]"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h4 className="text-sm font-semibold">{m.title}</h4>
                            <p className="text-xs text-muted-foreground">
                              {m.time}
                            </p>
                          </div>
                          <Badge
                            variant="outline"
                            className="text-[10px] border-emerald-300 text-emerald-700 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                          >
                            Confirmed
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between text-xs pt-1 border-t border-neutral-100 dark:border-neutral-800">
                          <span className="font-medium text-neutral-700 dark:text-neutral-300">
                            {m.attendeeName}
                          </span>
                          <a
                            href={m.meetLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-semibold text-blue-600 hover:underline dark:text-blue-400"
                          >
                            <Video className="size-3" />
                            Join Meet
                          </a>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 2: EVENT TYPES SHOWCASE ================= */}
        {activeTab === "events" && (
          <div className="space-y-6 animate-in fade-in-50 duration-200">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold tracking-tight">
                  Event Types
                </h2>
                <p className="text-sm text-muted-foreground">
                  Create and manage meeting configurations, duration options,
                  and video providers.
                </p>
              </div>
              <Button
                onClick={() => setCreateModalOpen(true)}
                className="gap-1.5"
              >
                <Plus className="size-4" />
                New Event Type
              </Button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {eventTypes.map((et) => (
                <Card
                  key={et.id}
                  className={cn(
                    "relative transition-all",
                    !et.isActive && "opacity-60",
                  )}
                >
                  <CardHeader className="flex flex-row items-start justify-between gap-2 pb-3">
                    <div className="space-y-1">
                      <CardTitle className="text-base font-semibold">
                        {et.title}
                      </CardTitle>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Clock className="size-3.5" />
                        <span>{et.duration} min</span>
                        <span>·</span>
                        <span>{et.videoCallProvider}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <Badge
                        variant={et.isActive ? "default" : "outline"}
                        className="text-xs"
                      >
                        {et.isActive ? "Active" : "Inactive"}
                      </Badge>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon-sm">
                            <MoreVertical className="size-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onClick={() => openBookingForEvent(et)}
                          >
                            <ExternalLink className="mr-2 size-4" />
                            Test Booking Flow
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => handleCopyLink(et.slug)}
                          >
                            <Copy className="mr-2 size-4" />
                            Copy Link
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            className="text-destructive focus:text-destructive"
                            onClick={() => setEventToDelete(et)}
                          >
                            <Trash2 className="mr-2 size-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <p className="text-xs text-muted-foreground line-clamp-2 min-h-[32px]">
                      {et.description}
                    </p>

                    <div className="flex items-center justify-between border-t border-neutral-100 dark:border-neutral-800 pt-3">
                      <span className="text-xs font-mono text-muted-foreground truncate max-w-[140px]">
                        /alex-rivera/{et.slug}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">
                          Active
                        </span>
                        <Switch
                          checked={et.isActive}
                          onCheckedChange={(checked) =>
                            handleToggleEvent(et.id, checked)
                          }
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => openBookingForEvent(et)}
                        className="w-full text-xs font-semibold gap-1"
                      >
                        <Sparkles className="size-3 text-blue-500" />
                        Preview & Book
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* ================= TAB 3: LIVE BOOKING PAGE SIMULATION ================= */}
        {activeTab === "booking" && (
          <div className="space-y-6 animate-in fade-in-50 duration-200">
            {/* Event Selector bar */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-xl border border-[#e5e7eb] bg-white p-4 dark:border-neutral-800 dark:bg-[#121212]">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Viewing Booking Page for:
                </span>
                <Select
                  value={selectedEventForBooking.id}
                  onValueChange={(val) => {
                    const found = eventTypes.find((e) => e.id === val);
                    if (found) {
                      setSelectedEventForBooking(found);
                      setBookingCompleted(false);
                    }
                  }}
                >
                  <SelectTrigger className="h-8 w-64 text-xs font-semibold">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {eventTypes.map((e) => (
                      <SelectItem key={e.id} value={e.id}>
                        {e.title} ({e.duration}m)
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="text-xs text-muted-foreground flex items-center gap-1.5 font-mono">
                <Globe className="size-3.5" />
                https://schedulr.app/alex-rivera/{selectedEventForBooking.slug}
              </div>
            </div>

            {/* Interactive Booking Page Canvas */}
            <div className="mx-auto max-w-4xl rounded-2xl border border-[#e5e7eb] bg-white shadow-xl overflow-hidden dark:border-neutral-800 dark:bg-[#111111]">
              {bookingCompleted ? (
                /* SUCCESS CONFIRMATION SCREEN */
                <div className="p-8 sm:p-12 text-center space-y-6">
                  <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400 animate-in zoom-in-75 duration-300">
                    <Check className="size-8 stroke-[3]" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold tracking-tight">
                      You are scheduled!
                    </h3>
                    <p className="text-sm text-muted-foreground max-w-md mx-auto">
                      A calendar invitation has been sent to{" "}
                      <span className="font-semibold text-foreground">
                        {bookingEmail}
                      </span>
                      .
                    </p>
                  </div>

                  <div className="mx-auto max-w-md rounded-xl border border-neutral-200 bg-[#f9fafb] p-5 text-left space-y-3 dark:border-neutral-800 dark:bg-neutral-900">
                    <div className="flex items-center gap-3">
                      <div className="flex size-10 items-center justify-center rounded-full bg-blue-600 text-white font-bold text-xs">
                        AR
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold">
                          {selectedEventForBooking.title}
                        </h4>
                        <p className="text-xs text-muted-foreground">
                          Alex Rivera & {bookingName}
                        </p>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-neutral-200 dark:border-neutral-800 space-y-2 text-xs">
                      <div className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300 font-medium">
                        <CalendarIcon className="size-4 text-muted-foreground" />
                        <span>
                          August {bookingDate}, 2026 · {bookingTimeSlot} (30
                          min)
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300 font-medium">
                        <Globe className="size-4 text-muted-foreground" />
                        <span>Eastern Time (UTC-04:00)</span>
                      </div>
                      <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-medium">
                        <Video className="size-4 shrink-0" />
                        <a
                          href={latestBookingMeetLink}
                          target="_blank"
                          rel="noreferrer"
                          className="hover:underline font-mono truncate"
                        >
                          {latestBookingMeetLink}
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-lg border border-blue-200 bg-blue-50/70 p-3 text-xs text-blue-800 dark:border-blue-900/50 dark:bg-blue-950/40 dark:text-blue-200 max-w-md mx-auto">
                    ✨ <strong>Demo Simulation Note:</strong> This appointment
                    has been automatically added to the{" "}
                    <strong>Meetings</strong> tab in this demo!
                  </div>

                  <div className="flex justify-center gap-3 pt-2">
                    <Button
                      variant="outline"
                      onClick={() => setBookingCompleted(false)}
                      className="text-xs font-semibold"
                    >
                      Book Another Slot
                    </Button>
                    <Button
                      onClick={() => setActiveTab("meetings")}
                      className="text-xs font-semibold gap-1.5"
                    >
                      View in Meetings Hub <ArrowRight className="size-3.5" />
                    </Button>
                  </div>
                </div>
              ) : (
                /* INTERACTIVE PUBLIC BOOKING VIEW (Cal.com Split Layout) */
                <div className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-neutral-200 dark:divide-neutral-800">
                  {/* Left Column: Organizer & Event Info (4 cols) */}
                  <div className="p-6 md:col-span-5 space-y-6 bg-[#fafafa] dark:bg-[#141414]">
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="flex size-11 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-bold text-sm shadow-xs">
                          AR
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">
                            Alex Rivera
                          </p>
                          <h3 className="text-lg font-bold tracking-tight">
                            {selectedEventForBooking.title}
                          </h3>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="size-3.5" />{" "}
                          {selectedEventForBooking.duration} min
                        </span>
                        <span>·</span>
                        <span className="flex items-center gap-1">
                          <Video className="size-3.5 text-blue-500" />{" "}
                          {selectedEventForBooking.videoCallProvider}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {selectedEventForBooking.description}
                    </p>

                    <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800 space-y-2 text-xs text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Globe className="size-3.5 text-neutral-400" />
                        <span>Timezone: America/New_York (EST)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <ShieldCheck className="size-3.5 text-emerald-500" />
                        <span>Google Calendar Busy Slots Checked</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Calendar Date + Time Slot Picker (7 cols) */}
                  <div className="p-6 md:col-span-7 space-y-6">
                    <div>
                      <h4 className="text-sm font-semibold mb-3">
                        Select Date & Time
                      </h4>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Mini Calendar */}
                        <div className="rounded-xl border border-neutral-200 p-3 bg-white dark:border-neutral-800 dark:bg-neutral-900">
                          <div className="flex items-center justify-between mb-2 pb-2 border-b border-neutral-100 dark:border-neutral-800 text-xs font-semibold">
                            <span>August 2026</span>
                            <span className="text-[10px] text-muted-foreground">
                              EST
                            </span>
                          </div>

                          <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-semibold text-muted-foreground mb-1">
                            <span>M</span>
                            <span>T</span>
                            <span>W</span>
                            <span>T</span>
                            <span>F</span>
                            <span>S</span>
                            <span>S</span>
                          </div>

                          <div className="grid grid-cols-7 gap-1">
                            {Array.from({ length: 31 }, (_, i) => i + 1).map(
                              (day) => {
                                const isSelected = bookingDate === day;
                                const isPast = day < 20;
                                const isWeekend =
                                  day % 7 === 1 || day % 7 === 2; // sample weekend
                                const isUnavailable = isPast || isWeekend;

                                return (
                                  <button
                                    key={day}
                                    type="button"
                                    disabled={isUnavailable}
                                    onClick={() => setBookingDate(day)}
                                    className={cn(
                                      "flex aspect-square items-center justify-center rounded-md text-xs font-medium transition-colors",
                                      isSelected &&
                                        "bg-[#111111] text-white font-bold dark:bg-white dark:text-[#111111]",
                                      !isSelected &&
                                        !isUnavailable &&
                                        "hover:bg-[#f3f4f6] text-[#111111] dark:hover:bg-neutral-800 dark:text-neutral-200",
                                      isUnavailable &&
                                        "text-neutral-300 dark:text-neutral-700 cursor-not-allowed",
                                    )}
                                  >
                                    {day}
                                  </button>
                                );
                              },
                            )}
                          </div>
                        </div>

                        {/* Slot Picker */}
                        <div className="space-y-1.5">
                          <p className="text-xs font-medium text-muted-foreground">
                            Available times for Aug {bookingDate}
                          </p>
                          <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
                            {[
                              "09:00 AM",
                              "10:00 AM",
                              "11:30 AM",
                              "01:30 PM",
                              "02:45 PM",
                              "04:00 PM",
                            ].map((slot) => {
                              const isSlotSelected = bookingTimeSlot === slot;
                              return (
                                <button
                                  key={slot}
                                  type="button"
                                  onClick={() => setBookingTimeSlot(slot)}
                                  className={cn(
                                    "w-full rounded-lg border py-2 px-3 text-xs font-medium transition-all text-center",
                                    isSlotSelected
                                      ? "border-[#111111] bg-[#111111] text-white dark:border-white dark:bg-white dark:text-[#111111]"
                                      : "border-neutral-200 hover:border-neutral-400 bg-white dark:border-neutral-800 dark:bg-neutral-900",
                                  )}
                                >
                                  {slot}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Booking Form Details */}
                    <form
                      onSubmit={handleCompleteBooking}
                      className="pt-4 border-t border-neutral-200 dark:border-neutral-800 space-y-3"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <Label className="text-xs">Your Name</Label>
                          <Input
                            required
                            value={bookingName}
                            onChange={(e) => setBookingName(e.target.value)}
                            className="h-8 text-xs"
                            placeholder="John Doe"
                          />
                        </div>
                        <div className="space-y-1">
                          <Label className="text-xs">Your Email</Label>
                          <Input
                            type="email"
                            required
                            value={bookingEmail}
                            onChange={(e) => setBookingEmail(e.target.value)}
                            className="h-8 text-xs"
                            placeholder="john@example.com"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <Label className="text-xs">
                          Meeting Notes (optional)
                        </Label>
                        <Input
                          value={bookingNotes}
                          onChange={(e) => setBookingNotes(e.target.value)}
                          className="h-8 text-xs"
                          placeholder="Brief topic or questions you want to discuss"
                        />
                      </div>

                      <Button
                        type="submit"
                        className="w-full bg-[#111111] text-white hover:bg-[#242424] font-semibold text-xs h-9 dark:bg-white dark:text-[#111111] dark:hover:bg-neutral-200"
                      >
                        Confirm & Schedule ({selectedEventForBooking.title} ·
                        Aug {bookingDate}, {bookingTimeSlot})
                      </Button>
                    </form>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ================= TAB 4: MEETINGS HUB ================= */}
        {activeTab === "meetings" && (
          <div className="space-y-8 animate-in fade-in-50 duration-200">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold tracking-tight">Meetings</h2>
                <p className="text-sm text-muted-foreground">
                  View scheduled upcoming appointments and past booking history.
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setActiveTab("booking");
                  setBookingCompleted(false);
                }}
                className="gap-1.5 text-xs font-semibold"
              >
                <CalendarPlus className="size-3.5" />
                Schedule New Test Meeting
              </Button>
            </div>

            {/* Upcoming Section */}
            <section className="space-y-3">
              <div className="flex items-center gap-2">
                <h3 className="text-base font-semibold">
                  Upcoming ({upcomingCount})
                </h3>
                <Badge variant="secondary" className="text-xs">
                  Live Sync
                </Badge>
              </div>

              {meetings.filter((m) => !m.isPast).length === 0 ? (
                <div className="rounded-xl border border-dashed p-8 text-center text-sm text-muted-foreground">
                  No upcoming meetings. Use the Booking Simulator to schedule
                  one!
                </div>
              ) : (
                <div className="grid gap-3">
                  {meetings
                    .filter((m) => !m.isPast)
                    .map((m) => (
                      <Card key={m.id}>
                        <CardHeader className="pb-2 flex flex-row items-start justify-between gap-2">
                          <div>
                            <CardTitle className="text-base">
                              {m.title}
                            </CardTitle>
                            <CardDescription className="text-xs mt-0.5">
                              {m.time} · {m.duration} min
                            </CardDescription>
                          </div>
                          <Badge
                            variant="outline"
                            className="border-emerald-300 text-emerald-700 bg-emerald-50 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-300"
                          >
                            Upcoming
                          </Badge>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div className="text-xs">
                            <span className="font-semibold text-foreground">
                              {m.attendeeName}
                            </span>
                            <span className="text-muted-foreground">
                              {" "}
                              · {m.attendeeEmail}
                            </span>
                          </div>

                          <div className="flex items-center justify-between pt-2 border-t border-neutral-100 dark:border-neutral-800 flex-wrap gap-2">
                            <a
                              href={m.meetLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
                            >
                              <Video className="size-3.5" />
                              Join Google Meet ({m.meetLink})
                            </a>

                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => setMeetingToCancel(m)}
                              className="h-7 text-xs text-destructive hover:bg-destructive/10 hover:text-destructive"
                            >
                              Cancel Meeting
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                </div>
              )}
            </section>

            {/* Past Section */}
            <section className="space-y-3">
              <h3 className="text-base font-semibold text-muted-foreground">
                Past Meetings
              </h3>
              <div className="grid gap-3 opacity-70">
                {meetings
                  .filter((m) => m.isPast)
                  .map((m) => (
                    <Card key={m.id}>
                      <CardHeader className="pb-2 flex flex-row items-start justify-between gap-2">
                        <div>
                          <CardTitle className="text-sm">{m.title}</CardTitle>
                          <CardDescription className="text-xs">
                            {m.time}
                          </CardDescription>
                        </div>
                        <Badge variant="secondary" className="text-[10px]">
                          Completed
                        </Badge>
                      </CardHeader>
                      <CardContent className="text-xs">
                        <span>{m.attendeeName}</span>
                        <span className="text-muted-foreground">
                          {" "}
                          · {m.attendeeEmail}
                        </span>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </section>
          </div>
        )}

        {/* ================= TAB 5: AVAILABILITY SCHEDULE ================= */}
        {activeTab === "availability" && (
          <div className="space-y-6 animate-in fade-in-50 duration-200">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold tracking-tight">
                  Availability
                </h2>
                <p className="text-sm text-muted-foreground">
                  Set your weekly recurring hours and active days.
                </p>
              </div>
              <Button
                onClick={() =>
                  showToast("Availability schedule saved successfully!")
                }
                className="gap-1.5 font-semibold"
              >
                Save Availability
              </Button>
            </div>

            <Card>
              <CardContent className="divide-y divide-neutral-200 dark:divide-neutral-800 p-0">
                {schedule.map((day) => (
                  <div
                    key={day.day}
                    className={cn(
                      "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-5 py-3.5 transition-opacity",
                      !day.isActive && "opacity-50",
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <Switch
                        checked={day.isActive}
                        onCheckedChange={(checked) => {
                          setSchedule((prev) =>
                            prev.map((d) =>
                              d.day === day.day
                                ? { ...d, isActive: checked }
                                : d,
                            ),
                          );
                        }}
                      />
                      <span className="w-24 text-sm font-semibold">
                        {day.label}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-xs">
                      <Select
                        value={day.fromTime}
                        disabled={!day.isActive}
                        onValueChange={(val) => {
                          setSchedule((prev) =>
                            prev.map((d) =>
                              d.day === day.day ? { ...d, fromTime: val } : d,
                            ),
                          );
                        }}
                      >
                        <SelectTrigger className="h-8 w-28 text-xs font-mono">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {["08:00", "09:00", "10:00", "11:00"].map((t) => (
                            <SelectItem key={t} value={t}>
                              {t} AM
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <span className="text-muted-foreground">to</span>
                      <Select
                        value={day.toTime}
                        disabled={!day.isActive}
                        onValueChange={(val) => {
                          setSchedule((prev) =>
                            prev.map((d) =>
                              d.day === day.day ? { ...d, toTime: val } : d,
                            ),
                          );
                        }}
                      >
                        <SelectTrigger className="h-8 w-28 text-xs font-mono">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {["16:00", "17:00", "18:00", "19:00", "20:00"].map(
                            (t) => (
                              <SelectItem key={t} value={t}>
                                {parseInt(t, 10) - 12}:00 PM
                              </SelectItem>
                            ),
                          )}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <div className="flex items-center justify-between rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-[#121212]">
              <div className="flex items-center gap-3">
                <Globe className="size-4 text-muted-foreground" />
                <div>
                  <h4 className="text-sm font-semibold">Host Timezone</h4>
                  <p className="text-xs text-muted-foreground">
                    Availability hours are calculated in this timezone
                  </p>
                </div>
              </div>
              <Badge variant="outline" className="font-mono text-xs">
                America/New_York (UTC-04:00)
              </Badge>
            </div>
          </div>
        )}

        {/* ================= TAB 6: INTEGRATIONS & SYNC ================= */}
        {activeTab === "integrations" && (
          <div className="space-y-6 animate-in fade-in-50 duration-200">
            <div>
              <h2 className="text-2xl font-bold tracking-tight">
                Integrations & Settings
              </h2>
              <p className="text-sm text-muted-foreground">
                Connected calendar providers and automated video conferencing.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {/* Google Calendar */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <div className="flex items-center gap-3">
                    <div className="flex size-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
                      <CalendarCheck className="size-5" />
                    </div>
                    <div>
                      <CardTitle className="text-base">
                        Google Calendar
                      </CardTitle>
                      <CardDescription className="text-xs">
                        2-way calendar sync
                      </CardDescription>
                    </div>
                  </div>
                  <Badge
                    variant="default"
                    className="bg-emerald-600 text-white text-[10px]"
                  >
                    Connected
                  </Badge>
                </CardHeader>
                <CardContent className="space-y-3 text-xs">
                  <p className="text-muted-foreground">
                    Connected as{" "}
                    <span className="font-medium text-foreground">
                      alex.rivera@craftwork.design
                    </span>
                    . Busy calendar slots are automatically blocked from
                    attendee booking pages.
                  </p>
                  <div className="flex items-center justify-between border-t border-neutral-100 dark:border-neutral-800 pt-3">
                    <span className="text-neutral-500">
                      Auto-check conflicts: On
                    </span>
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-7 text-xs"
                      onClick={() =>
                        showToast("Google Calendar tokens re-verified.")
                      }
                    >
                      Re-sync
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Google Meet */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <div className="flex items-center gap-3">
                    <div className="flex size-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400">
                      <Video className="size-5" />
                    </div>
                    <div>
                      <CardTitle className="text-base">Google Meet</CardTitle>
                      <CardDescription className="text-xs">
                        Automatic video conference links
                      </CardDescription>
                    </div>
                  </div>
                  <Badge
                    variant="default"
                    className="bg-emerald-600 text-white text-[10px]"
                  >
                    Active
                  </Badge>
                </CardHeader>
                <CardContent className="space-y-3 text-xs">
                  <p className="text-muted-foreground">
                    Every scheduled booking automatically gets a unique, secure
                    Google Meet room link attached to the calendar invite and
                    confirmation page.
                  </p>
                  <div className="flex items-center justify-between border-t border-neutral-100 dark:border-neutral-800 pt-3">
                    <span className="text-neutral-500">Provider: Default</span>
                    <Badge variant="secondary" className="text-[10px]">
                      conferenceData v1
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Profile Settings Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Profile & Username</CardTitle>
                <CardDescription className="text-xs">
                  Your public booking identity
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <Label className="text-xs">Display Name</Label>
                    <Input
                      readOnly
                      value="Alex Rivera"
                      className="h-8 text-xs font-medium"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">Custom Username Slug</Label>
                    <Input
                      readOnly
                      value="alex-rivera"
                      className="h-8 text-xs font-mono font-medium"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </main>

      {/* 4. PRE-FOOTER CONVERSION BANNER */}
      <section className="border-t border-[#e5e7eb] bg-white py-12 px-6 dark:border-neutral-800 dark:bg-[#111111] mt-16">
        <div className="mx-auto max-w-4xl text-center space-y-4">
          <Badge
            variant="secondary"
            className="text-xs px-3 py-1 font-semibold"
          >
            Ready to get started?
          </Badge>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 dark:text-white">
            Create your own personal scheduling page in 60 seconds
          </h2>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            Free forever. No credit card required. Connect your Google Calendar
            and start sharing your link today.
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <Button
              asChild
              size="lg"
              className="bg-[#111111] text-white hover:bg-[#242424] font-semibold px-6 dark:bg-white dark:text-[#111111] dark:hover:bg-neutral-200"
            >
              <Link href="/register">
                Sign up free <ArrowRight className="ml-1.5 size-4" />
              </Link>
            </Button>
            <Button variant="outline" asChild size="lg">
              <Link href="/">Back to Home</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* 5. CREATE EVENT MODAL */}
      <Dialog open={createModalOpen} onOpenChange={setCreateModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Create new event type</DialogTitle>
            <DialogDescription className="text-xs">
              Add a new booking configuration for attendees.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreateEvent} className="space-y-3 pt-2">
            <div className="space-y-1">
              <Label className="text-xs">Title</Label>
              <Input
                required
                placeholder="e.g. 30 Min Coffee Chat"
                value={newTitle}
                onChange={(e) => {
                  setNewTitle(e.target.value);
                  setNewSlug(
                    e.target.value
                      .toLowerCase()
                      .replace(/[^a-z0-9]+/g, "-")
                      .replace(/^-|-$/g, ""),
                  );
                }}
                className="h-8 text-xs"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <Label className="text-xs">Duration (min)</Label>
                <Select value={newDuration} onValueChange={setNewDuration}>
                  <SelectTrigger className="h-8 text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="15">15 mins</SelectItem>
                    <SelectItem value="30">30 mins</SelectItem>
                    <SelectItem value="45">45 mins</SelectItem>
                    <SelectItem value="60">60 mins</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1">
                <Label className="text-xs">Video Provider</Label>
                <Select value={newProvider} onValueChange={setNewProvider}>
                  <SelectTrigger className="h-8 text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Google Meet">Google Meet</SelectItem>
                    <SelectItem value="Zoom">Zoom</SelectItem>
                    <SelectItem value="In Person">In Person</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-1">
              <Label className="text-xs">URL Slug</Label>
              <Input
                placeholder="30-min-coffee-chat"
                value={newSlug}
                onChange={(e) => setNewSlug(e.target.value)}
                className="h-8 text-xs font-mono"
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">Description</Label>
              <Textarea
                placeholder="Brief summary of the meeting purpose..."
                value={newDescription}
                onChange={(e) => setNewDescription(e.target.value)}
                className="text-xs min-h-[60px]"
              />
            </div>
            <DialogFooter className="gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setCreateModalOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" size="sm" className="font-semibold">
                Create Event
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* 6. DELETE EVENT MODAL */}
      <Dialog
        open={!!eventToDelete}
        onOpenChange={() => setEventToDelete(null)}
      >
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Delete event type?</DialogTitle>
            <DialogDescription className="text-xs">
              &ldquo;{eventToDelete?.title}&rdquo; will be removed from your
              active booking pages.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setEventToDelete(null)}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              size="sm"
              onClick={confirmDeleteEvent}
            >
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* 7. CANCEL MEETING MODAL */}
      <Dialog
        open={!!meetingToCancel}
        onOpenChange={() => setMeetingToCancel(null)}
      >
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Cancel appointment?</DialogTitle>
            <DialogDescription className="text-xs">
              This will cancel the meeting with {meetingToCancel?.attendeeName}{" "}
              and remove the Google Calendar event.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setMeetingToCancel(null)}
            >
              Keep Meeting
            </Button>
            <Button
              variant="destructive"
              size="sm"
              onClick={confirmCancelMeeting}
            >
              Confirm Cancellation
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
