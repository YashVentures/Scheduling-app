# Schedulr — Project Overview

A full-stack scheduling platform (Calendly-like) where users register, set availability, create booking pages, and let anyone schedule time with them — synced to Google Calendar.

---

## Tech Stack

| Layer      | Technology                                  |
| ---------- | ------------------------------------------- |
| Framework  | Next.js 16.2.1 (App Router)                 |
| Language   | TypeScript (strict)                         |
| Styling    | Tailwind CSS v4 + ShadCN UI                 |
| Auth       | NextAuth.js v5 (email + password, bcryptjs) |
| Database   | PostgreSQL on Neon via Prisma v7            |
| Calendar   | Google Calendar API (googleapis)            |
| Dates      | date-fns + date-fns-tz                      |
| Deployment | Vercel                                      |

---

## Folder Structure

```
scheduling-app/
├── app/
│   ├── (auth)/
│   │   ├── login/page.tsx           # Login form
│   │   └── register/page.tsx        # Registration form
│   ├── (dashboard)/
│   │   ├── layout.tsx               # Sidebar + Navbar wrapper (auth-gated)
│   │   ├── dashboard/page.tsx       # Home: stats + quick actions
│   │   ├── events/
│   │   │   ├── page.tsx             # List all event types
│   │   │   └── new/page.tsx         # Create event type form
│   │   ├── availability/
│   │   │   ├── page.tsx             # Server: loads saved schedule
│   │   │   └── AvailabilityForm.tsx # Client: day toggles + time pickers
│   │   ├── meetings/
│   │   │   ├── page.tsx             # Upcoming + past bookings
│   │   │   └── CancelBookingButton.tsx
│   │   └── settings/
│   │       ├── page.tsx             # Profile + Google Calendar connect
│   │       └── ProfileForm.tsx      # Client form: name + timezone
│   ├── [username]/[eventSlug]/
│   │   ├── page.tsx                 # Public booking page (no auth needed)
│   │   └── BookingPageClient.tsx    # Calendar + timezone + slot picker
│   ├── api/
│   │   ├── auth/[...nextauth]/route.ts
│   │   └── google-calendar/
│   │       ├── connect/route.ts     # Initiates Google OAuth redirect
│   │       └── callback/route.ts    # Handles code exchange, saves tokens
│   ├── onboarding/page.tsx          # Username picker (after first login)
│   ├── success/page.tsx             # Booking confirmation page
│   └── page.tsx                     # Landing page
│
├── components/
│   ├── ui/                          # ShadCN components (never edit directly)
│   │   ├── avatar, badge, button, card, dialog
│   │   ├── dropdown-menu, input, label, select
│   │   ├── separator, sheet, switch, textarea
│   ├── Sidebar.tsx                  # Dashboard navigation (active-link aware)
│   ├── Navbar.tsx                   # Top bar with user avatar + sign out
│   ├── EventTypeCard.tsx            # Card: toggle active, copy link, delete
│   ├── BookingCalendar.tsx          # Custom month-grid calendar (date-fns)
│   ├── BookingForm.tsx              # Attendee name + email form
│   └── SessionProvider.tsx         # next-auth/react SessionProvider wrapper
│
├── actions/                         # Server actions ("use server")
│   ├── auth.actions.ts              # registerUser, loginUser, setUsername
│   ├── event.actions.ts             # createEventType, toggleEventType, deleteEventType
│   ├── availability.actions.ts      # upsertAvailability (all 7 days, transactional)
│   ├── booking.actions.ts           # createBooking, fetchAvailableSlots
│   ├── meeting.actions.ts           # cancelBooking
│   └── settings.actions.ts         # updateProfile, disconnectCalendar
│
├── lib/
│   ├── auth.ts                      # NextAuth config (CredentialsProvider)
│   ├── db.ts                        # Prisma singleton (adapter-pg)
│   ├── google-calendar.ts           # OAuth helpers + Calendar API (freebusy, events)
│   ├── availability.ts              # Slot generation logic (timezone-aware)
│   ├── timezones.ts                 # Curated list of IANA timezones
│   ├── utils.ts                     # cn() utility
│   ├── auth.schemas.ts              # ActionResult type + Zod schemas (auth)
│   ├── event.schemas.ts             # EventTypeResult type
│   ├── availability.schemas.ts      # AvailabilityResult type
│   ├── booking.schemas.ts           # BookingResult type
│   └── settings.schemas.ts         # ProfileResult type
│
├── prisma/
│   └── schema.prisma                # DB models: User, Availability, EventType, Booking
├── prisma.config.ts                 # Prisma v7 config (datasource URL)
├── proxy.ts                         # Route protection (Next.js 16 middleware)
└── types/next-auth.d.ts             # Session augmentation (id, username)
```

---

## Database Models

```
User
  id, name, email, password (bcrypt), username (unique)
  image, timezone, createdAt, updatedAt
  googleAccessToken, googleRefreshToken, googleTokenExpiry, calendarConnected

Availability
  id, userId, day ("monday"…"sunday"), fromTime ("09:00"), toTime ("17:00"), isActive
  @@unique([userId, day])

EventType
  id, userId, title, slug, description, duration (minutes)
  videoCallProvider, isActive, createdAt, updatedAt
  @@unique([userId, slug])

Booking
  id, userId (host), eventTypeId
  attendeeName, attendeeEmail
  startTime (UTC), endTime (UTC), attendeeTimezone
  googleCalendarEventId, meetLink, createdAt
```

---

## User Flow

```
/register → /login → /onboarding (pick username) → /dashboard

Dashboard:
  /events        → create/manage event types
  /availability  → set weekly schedule (Mon–Sun, time ranges)
  /settings      → update name + timezone, connect Google Calendar
  /meetings      → view + cancel upcoming/past bookings

Public (no login needed):
  /{username}/{slug} → visitor picks date, time, enters details → /success
```

---

## Key Features

### Authentication

- Email + password registration and login
- Passwords hashed with bcryptjs (12 rounds)
- JWT sessions via NextAuth v5
- Username chosen during onboarding, used as public URL slug
- Route protection via `proxy.ts` (Next.js 16 replaces `middleware.ts`)

### Event Types

- Create booking pages with: title, URL slug, description, duration, video provider
- Toggle active/inactive without deleting
- Copy booking link to clipboard
- Delete with confirmation dialog

### Availability

- Set hours for each day of the week independently
- Toggle days on/off
- Defaults to Mon–Fri 9:00–17:00
- All 7 days saved in a single DB transaction on submit

### Timezone Support

- Host sets their timezone in Settings (stored on User model)
- Availability times are interpreted in the **host's timezone**
- Booking page auto-detects **visitor's browser timezone** via `Intl.DateTimeFormat`
- Visitor can change timezone — slots update instantly
- All `DateTime` values stored as **UTC** in the DB
- `date-fns-tz` handles all conversions (`toZonedTime`, `fromZonedTime`)

### Google Calendar Integration

- Google Calendar is **not** used for login — it's a separate connect step
- Host clicks "Connect Google Calendar" in Settings → Google OAuth consent
- Tokens (access, refresh, expiry) stored on User record
- Access token auto-refreshed when expired
- **When booking is made:**
  - Calls `freebusy.query` to check host's existing events
  - Creates a `calendar.events.insert` with the attendee CC'd
  - If "Google Meet" provider: auto-generates Meet link via `conferenceDataVersion:1`
  - Meet link stored on Booking and shown on success page
- **When meeting is cancelled:** calls `calendar.events.delete` with `sendUpdates:"all"`
- Slot generation also subtracts **existing DB bookings** so double-bookings are impossible even without calendar connected

### Slot Generation Logic (`lib/availability.ts`)

1. Convert selected date from visitor timezone to host timezone to get correct day-of-week
2. Load host's `Availability` record for that day from DB
3. Build UTC window: `fromTime` → `toTime` in host timezone
4. Fetch Google Calendar busy slots (if connected) via `freebusy`
5. Fetch existing DB bookings in that window
6. Generate slots in `duration`-minute steps, skipping overlapping or past slots
7. Return array of ISO UTC strings

### Public Booking Page

- Fully public — no login required
- Server component loads host profile + event type (returns 404 if not found or inactive)
- `BookingPageClient` handles all interactivity:
  - Timezone selector (defaults to browser tz)
  - Custom calendar grid (`BookingCalendar`) — disables past dates and days with no availability
  - Time slot list fetched via server action on date change
  - `BookingForm` collects attendee name + email
- On submit: slot re-validated server-side before booking is created

---

## Important Technical Decisions

**`"use server"` rule:** These files can only export `async functions`. Zod schemas (objects) and TypeScript types must live in separate `lib/*.schemas.ts` files.

**Next.js 16 specifics:**

- `middleware.ts` is deprecated — use `proxy.ts` with `export default auth(function proxy(...))`
- `params` and `searchParams` in pages are now `Promise<...>` — must be awaited
- `proxy.ts` runs on Node.js runtime by default (avoids Edge crypto errors)

**Prisma v7 specifics:**

- `url` removed from `datasource db {}` — lives in `prisma.config.ts` via `defineConfig`
- `PrismaClient` requires a driver adapter (`@prisma/adapter-pg`)
- `prisma.config.ts` manually parses `.env` before `defineConfig` runs

---

## Environment Variables

```bash
DATABASE_URL=          # Neon PostgreSQL connection string
NEXTAUTH_SECRET=       # Random secret for JWT signing
NEXTAUTH_URL=          # e.g. http://localhost:3000
GOOGLE_CLIENT_ID=      # Google Cloud OAuth client (for Calendar API only)
GOOGLE_CLIENT_SECRET=  # Same as above
```

**Google Cloud Console setup:**

- Enable: Google Calendar API
- Authorized redirect URI: `http://localhost:3000/api/google-calendar/callback`

---

## Minor Gaps / Polish Not Yet Done

- **Mobile sidebar** — Sheet component is available in `components/ui/sheet.tsx`, just needs wiring into the layout for small screens
