# Scheduling Platform — Complete Build Guide

> Based on the assignment + YT video summary. Follow this top to bottom.

---

## 1. Tech Stack (Final Decision)

| Layer | Tool | Why |
|---|---|---|
| Framework | Next.js 14 (App Router) | SSR, API routes, server actions — all-in-one |
| Styling | Tailwind CSS + ShadCN UI | Fast UI, accessible components out of the box |
| Auth | NextAuth.js | Google + GitHub OAuth, session management |
| Database | PostgreSQL (Neon.tech) + Prisma ORM | Free hosted Postgres, type-safe DB queries |
| Calendar API | Google Calendar API | 100% free, fetch busy slots, create/delete events |
| File Uploads | UploadThing | Profile image uploads, serverless-friendly |
| Form Validation | Zod + Conform | Type-safe validation on both client and server |
| Date Utilities | date-fns + date-fns-tz | Date formatting and timezone conversion |
| Calendar UI | react-aria + react-stately | Accessible, custom-built calendar picker |
| Email | Resend | Confirmation emails on booking, free 100/day |
| LLM (Bonus) | Anthropic Claude API | Natural language slot booking |
| Deployment | Vercel | Free, integrates perfectly with Next.js |

---

## 2. Accounts & API Keys You Need to Set Up First

---

### Step-by-Step: Google Cloud Console (Most Important)

This gives you both **Google OAuth (login)** and **Google Calendar API (calendar sync)** — both from the same place.

**Step 1 — Create a project**
1. Go to [console.cloud.google.com](https://console.cloud.google.com)
2. Click the project dropdown at the top → **New Project**
3. Name it anything (e.g., `scheduling-app`) → Click **Create**

**Step 2 — Enable APIs**
1. In the left sidebar → **APIs & Services** → **Library**
2. Search **"Google Calendar API"** → Click it → Click **Enable**
3. Search **"Google People API"** → Click it → Click **Enable** (needed for profile info)

**Step 3 — Configure OAuth Consent Screen**
1. Left sidebar → **APIs & Services** → **OAuth consent screen**
2. Select **External** → Click **Create**
3. Fill in:
   - App name: `Scheduling App`
   - User support email: your email
   - Developer contact: your email
4. Click **Save and Continue** through the rest (defaults are fine)
5. On **Scopes** page → Click **Add or Remove Scopes** → add these 3:
   - `https://www.googleapis.com/auth/calendar`
   - `https://www.googleapis.com/auth/calendar.events`
   - `https://www.googleapis.com/auth/userinfo.email`
6. Click **Save and Continue**
7. On **Test Users** page → Add your own Gmail as a test user (required while app is in "Testing" mode)

**Step 4 — Create OAuth Credentials**
1. Left sidebar → **APIs & Services** → **Credentials**
2. Click **+ Create Credentials** → **OAuth Client ID**
3. Application type: **Web application**
4. Name: `scheduling-app-web`
5. Under **Authorized redirect URIs** → Add:
   - `http://localhost:3000/api/auth/callback/google`
   - `http://localhost:3000/api/auth/callback/google-calendar` ← for calendar connect
6. Click **Create**
7. Copy **Client ID** and **Client Secret** → save these

> ⚠️ When you deploy to Vercel later, come back here and add your Vercel URL to the redirect URIs too.

---

### All Other Accounts

| Service | URL | What to Get |
|---|---|---|
| Neon.tech | neon.tech | Free PostgreSQL → copy `DATABASE_URL` |
| GitHub OAuth | github.com/settings/developers → OAuth Apps → New | `GITHUB_ID` + `GITHUB_SECRET` (callback: `http://localhost:3000/api/auth/callback/github`) |
| UploadThing | uploadthing.com | `UPLOADTHING_SECRET` + `UPLOADTHING_APP_ID` |
| Resend | resend.com | `RESEND_API_KEY` (free, 100 emails/day) |
| Anthropic | console.anthropic.com | `ANTHROPIC_API_KEY` (optional, LLM bonus only) |

---

## 3. Project Setup Commands

```bash
# 1. Create Next.js project
npx create-next-app@latest scheduling-app --typescript --tailwind --eslint --app

cd scheduling-app

# 2. Install all dependencies
npm install next-auth@beta prisma @prisma/client
npm install googleapis                     # Google Calendar API official SDK
npm install zod @conform-to/react @conform-to/zod
npm install date-fns date-fns-tz
npm install @react-aria/calendar @react-stately/calendar @react-aria/utils
npm install uploadthing @uploadthing/react
npm install resend
npm install @anthropic-ai/sdk              # optional, for LLM bonus

# 3. Install ShadCN UI
npx shadcn@latest init
npx shadcn@latest add button input label card avatar dropdown-menu sheet
npx shadcn@latest add separator toast switch select

# 4. Init Prisma
npx prisma init
```

---

## 4. Folder Structure

```
scheduling-app/
├── app/
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   └── register/page.tsx
│   ├── (dashboard)/
│   │   ├── layout.tsx              ← Sidebar + navbar
│   │   ├── dashboard/page.tsx
│   │   ├── events/
│   │   │   ├── page.tsx            ← List event types
│   │   │   └── new/page.tsx        ← Create event type
│   │   ├── meetings/page.tsx       ← Upcoming bookings
│   │   ├── availability/page.tsx   ← Set weekly schedule
│   │   └── settings/page.tsx       ← Profile settings
│   ├── [username]/
│   │   └── [eventSlug]/
│   │       └── page.tsx            ← Public booking page
│   ├── api/
│   │   ├── auth/[...nextauth]/route.ts
│   │   ├── uploadthing/route.ts
│   │   └── google-calendar/
│   │       └── callback/route.ts   ← Handle Google Calendar OAuth callback
│   ├── success/page.tsx            ← Booking confirmed page
│   ├── onboarding/page.tsx         ← Username setup after first login
│   ├── layout.tsx
│   └── page.tsx                    ← Landing page
├── components/
│   ├── ui/                         ← ShadCN auto-generated
│   ├── Navbar.tsx
│   ├── Sidebar.tsx
│   ├── EventTypeCard.tsx
│   ├── BookingCalendar.tsx         ← Custom calendar with react-aria
│   ├── TimeSlotPicker.tsx
│   ├── BookingForm.tsx
│   └── ThemeToggle.tsx
├── lib/
│   ├── auth.ts                     ← NextAuth config
│   ├── db.ts                       ← Prisma client instance
│   ├── google-calendar.ts          ← Google Calendar API helpers
│   ├── availability.ts             ← Slot generation logic
│   └── utils.ts                    ← cn() helper, formatDate, etc.
├── actions/
│   ├── auth.actions.ts             ← Login, register, onboarding
│   ├── event.actions.ts            ← CRUD for event types
│   ├── booking.actions.ts          ← Create booking, cancel
│   └── availability.actions.ts     ← Save availability
├── prisma/
│   └── schema.prisma
├── .env.local
└── middleware.ts                   ← Protect dashboard routes
```

---

## 5. Database Schema (Prisma)

```prisma
// prisma/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id            String    @id @default(cuid())
  name          String?
  email         String    @unique
  emailVerified DateTime?
  image         String?
  username      String?   @unique

  // Google Calendar tokens (stored after user connects calendar)
  googleAccessToken  String?
  googleRefreshToken String?
  googleTokenExpiry  DateTime?
  calendarConnected  Boolean @default(false)

  accounts      Account[]
  sessions      Session[]
  eventTypes    EventType[]
  availability  Availability[]

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model Account {
  id                String  @id @default(cuid())
  userId            String
  type              String
  provider          String
  providerAccountId String
  refresh_token     String?
  access_token      String?
  expires_at        Int?
  token_type        String?
  scope             String?
  id_token          String?

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@unique([provider, providerAccountId])
}

model Session {
  id           String   @id @default(cuid())
  sessionToken String   @unique
  userId       String
  expires      DateTime

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)
}

model Availability {
  id        String  @id @default(cuid())
  userId    String
  day       String  // "monday", "tuesday", etc.
  fromTime  String  // "08:00"
  toTime    String  // "18:00"
  isActive  Boolean @default(true)

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)
}

model EventType {
  id               String  @id @default(cuid())
  userId           String
  title            String
  slug             String
  description      String?
  duration         Int     // in minutes (30, 60, etc.)
  videoCallProvider String? // "zoom", "google-meet", "teams"
  isActive         Boolean @default(true)

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@unique([userId, slug])
}
```

After writing this, run:
```bash
npx prisma db push       # push schema to Neon
npx prisma generate      # generate Prisma client
```

---

## 6. Environment Variables (.env.local)

```env
# Database
DATABASE_URL="postgresql://..."

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-random-secret-string"

# Google OAuth + Calendar API (same credentials from Google Cloud Console)
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""

# GitHub OAuth
GITHUB_ID=""
GITHUB_SECRET=""

# UploadThing
UPLOADTHING_SECRET=""
UPLOADTHING_APP_ID=""

# Resend (email)
RESEND_API_KEY=""

# Anthropic (optional LLM bonus)
ANTHROPIC_API_KEY=""
```

> ✅ Notice: No Nylas keys needed at all. `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` are used for BOTH login AND calendar access.

---

## 7. Day-by-Day Build Order

### Day 1 — Project Setup + Auth

**Tasks:**
- Run all setup commands from Section 3
- Set up Prisma schema and push to DB
- Configure NextAuth (`lib/auth.ts`) with Google + GitHub providers
- Create login page (`/login`) with Google/GitHub buttons
- Create onboarding page (`/onboarding`) — user picks a unique username after first login
- Add middleware to protect `/dashboard/*` routes

**Key file — `lib/auth.ts`:**
```ts
import NextAuth from "next-auth"
import Google from "next-auth/providers/google"
import GitHub from "next-auth/providers/github"
import { PrismaAdapter } from "@auth/prisma-adapter"
import { db } from "./db"

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(db),
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      // Request calendar scopes at login so user only authorizes once
      authorization: {
        params: {
          scope: "openid email profile https://www.googleapis.com/auth/calendar https://www.googleapis.com/auth/calendar.events",
          access_type: "offline",  // needed to get refresh_token
          prompt: "consent",       // force consent screen to always return refresh_token
        }
      }
    }),
    GitHub
  ],
  callbacks: {
    async session({ session, user }) {
      session.user.id = user.id
      session.user.username = user.username
      session.user.calendarConnected = user.calendarConnected
      return session
    }
  }
})
```

> 💡 By adding calendar scopes to the Google login, users connect their calendar just by logging in with Google — no separate "Connect Calendar" step needed.

**Middleware (`middleware.ts`):**
```ts
export { auth as middleware } from "@/lib/auth"
export const config = {
  matcher: ["/dashboard/:path*", "/onboarding"]
}
```

---

### Day 2 — Dashboard Layout + Availability

**Tasks:**
- Build sidebar with links: Events, Meetings, Availability, Settings
- Mobile: use ShadCN `Sheet` component for burger menu
- Add theme toggle (dark/light)
- Build availability page:
  - 7 toggles (Mon–Sun), each with from/to time dropdowns
  - Save to DB on submit using server action

**Availability logic:**
```ts
// actions/availability.actions.ts
"use server"
export async function saveAvailability(data: AvailabilityData) {
  const session = await auth()
  // delete old, insert new availability rows for user
  await db.availability.deleteMany({ where: { userId: session.user.id } })
  await db.availability.createMany({ data: data.map(d => ({ ...d, userId: session.user.id })) })
}
```

---

### Day 3 — Event Types (CRUD)

**Tasks:**
- Create event type form: title, description, duration, slug, video call provider
- List all event types on events page with cards
- Each card has: Preview link, Copy link, Edit, Delete, Toggle active
- Validate with Zod schema

**Zod Schema example:**
```ts
import { z } from "zod"
export const eventTypeSchema = z.object({
  title: z.string().min(1),
  slug: z.string().min(1).regex(/^[a-z0-9-]+$/),
  duration: z.number().min(15).max(480),
  description: z.string().optional(),
  videoCallProvider: z.enum(["zoom", "google-meet", "teams"]).optional(),
})
```

---

### Day 4 — Google Calendar Integration + Public Booking Page

**Tasks:**
- Save Google access/refresh tokens to DB when user first logs in
- Build public booking page (`/[username]/[eventSlug]`):
  - Fetch user's availability from DB
  - Fetch busy slots from Google Calendar API
  - Generate free time slots
  - Custom calendar built with react-aria

**Google Calendar helper (`lib/google-calendar.ts`):**
```ts
import { google } from "googleapis"

// Create an authenticated Google OAuth2 client for a user
export function getGoogleAuthClient(accessToken: string, refreshToken: string) {
  const oauth2Client = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    `${process.env.NEXTAUTH_URL}/api/auth/callback/google`
  )
  oauth2Client.setCredentials({
    access_token: accessToken,
    refresh_token: refreshToken,
  })
  return oauth2Client
}

// Fetch busy time slots for a user on a specific date
export async function getBusySlots(accessToken: string, refreshToken: string, date: Date) {
  const auth = getGoogleAuthClient(accessToken, refreshToken)
  const calendar = google.calendar({ version: "v3", auth })

  const startOfDay = new Date(date)
  startOfDay.setHours(0, 0, 0, 0)
  const endOfDay = new Date(date)
  endOfDay.setHours(23, 59, 59, 999)

  const response = await calendar.freebusy.query({
    requestBody: {
      timeMin: startOfDay.toISOString(),
      timeMax: endOfDay.toISOString(),
      items: [{ id: "primary" }],
    }
  })

  // Returns array of { start, end } busy periods
  return response.data.calendars?.primary?.busy || []
}
```

**Save tokens to DB after Google login (in NextAuth callbacks):**
```ts
// Add this to auth.ts callbacks
async signIn({ user, account }) {
  if (account?.provider === "google" && account.access_token) {
    await db.user.update({
      where: { email: user.email! },
      data: {
        googleAccessToken: account.access_token,
        googleRefreshToken: account.refresh_token,
        googleTokenExpiry: account.expires_at
          ? new Date(account.expires_at * 1000)
          : null,
        calendarConnected: true,
      }
    })
  }
  return true
}
```

**Fetch busy slots on booking page:**
```ts
// In your booking page server component
const user = await db.user.findUnique({ where: { username } })
const busySlots = await getBusySlots(
  user.googleAccessToken,
  user.googleRefreshToken,
  selectedDate
)
// Pass busySlots to generateTimeSlots() from lib/availability.ts
```

**Time slot generation logic (`lib/availability.ts`):**
```ts
export function generateTimeSlots(
  availability: { fromTime: string; toTime: string },
  busySlots: { start: string; end: string }[], // ISO strings from Google
  duration: number, // minutes
  date: Date
): string[] {
  const slots: string[] = []
  const [fromHour, fromMin] = availability.fromTime.split(":").map(Number)
  const [toHour, toMin] = availability.toTime.split(":").map(Number)

  let current = new Date(date)
  current.setHours(fromHour, fromMin, 0, 0)
  const end = new Date(date)
  end.setHours(toHour, toMin, 0, 0)

  while (current < end) {
    const slotEnd = new Date(current.getTime() + duration * 60000)

    // Check if this slot overlaps with any busy slot
    const isBusy = busySlots.some(busy => {
      const busyStart = new Date(busy.start)
      const busyEnd = new Date(busy.end)
      return current < busyEnd && slotEnd > busyStart
    })

    if (!isBusy) {
      slots.push(current.toTimeString().slice(0, 5)) // "HH:mm"
    }
    current = slotEnd
  }
  return slots
}
```

---

### Day 5 — Booking Submission + Meetings View

**Tasks:**
- Booking form: name, email fields + selected date/time
- On submit → server action:
  - Create event in Google Calendar (adds to host's calendar + sends invite to booker)
  - Send confirmation email via Resend
  - Redirect to `/success`
- Meetings page: fetch upcoming events from Google Calendar, show list
- Cancel meeting: delete event via Google Calendar API

**Create event via Google Calendar API:**
```ts
// actions/booking.actions.ts
"use server"
import { getGoogleAuthClient } from "@/lib/google-calendar"
import { google } from "googleapis"

export async function createBooking(data: BookingData) {
  const host = await db.user.findUnique({ where: { username: data.hostUsername } })
  const auth = getGoogleAuthClient(host.googleAccessToken!, host.googleRefreshToken!)
  const calendar = google.calendar({ version: "v3", auth })

  const startTime = new Date(`${data.date}T${data.time}`)
  const endTime = new Date(startTime.getTime() + data.duration * 60000)

  await calendar.events.insert({
    calendarId: "primary",
    sendUpdates: "all", // sends email invite to all attendees automatically
    requestBody: {
      summary: `${data.eventTitle} with ${data.bookerName}`,
      start: { dateTime: startTime.toISOString(), timeZone: data.timezone },
      end: { dateTime: endTime.toISOString(), timeZone: data.timezone },
      attendees: [{ email: data.bookerEmail, displayName: data.bookerName }],
      conferenceData: {
        createRequest: { requestId: crypto.randomUUID() }
      },
    },
    conferenceDataVersion: 1, // enables Google Meet link auto-creation
  })
}
```

**Fetch meetings from Google Calendar:**
```ts
export async function getMeetings(userId: string) {
  const user = await db.user.findUnique({ where: { id: userId } })
  const auth = getGoogleAuthClient(user.googleAccessToken!, user.googleRefreshToken!)
  const calendar = google.calendar({ version: "v3", auth })

  const response = await calendar.events.list({
    calendarId: "primary",
    timeMin: new Date().toISOString(),
    singleEvents: true,
    orderBy: "startTime",
    maxResults: 50,
  })
  return response.data.items || []
}
```

**Cancel a meeting:**
```ts
export async function cancelMeeting(userId: string, eventId: string) {
  const user = await db.user.findUnique({ where: { id: userId } })
  const auth = getGoogleAuthClient(user.googleAccessToken!, user.googleRefreshToken!)
  const calendar = google.calendar({ version: "v3", auth })

  await calendar.events.delete({
    calendarId: "primary",
    eventId,
    sendUpdates: "all", // notifies attendees of cancellation
  })
}

---

### Day 6 — Settings + LLM Bonus + Polish

**Tasks:**
- Settings page: update name + profile picture (UploadThing)
- UploadThing setup for image uploads
- **LLM Bonus**: Add a text input on dashboard
  - User types: "Schedule a 30-min call next Tuesday afternoon"
  - Send to Claude API → parse intent → find available slot → return booking link
- Toast notifications for all actions
- Error handling everywhere

**Claude API call (LLM feature):**
```ts
// api/ai-schedule/route.ts
import Anthropic from "@anthropic-ai/sdk"
const client = new Anthropic()

const message = await client.messages.create({
  model: "claude-sonnet-4-20250514",
  max_tokens: 1024,
  messages: [{
    role: "user",
    content: `User said: "${userInput}". Available slots: ${JSON.stringify(slots)}. 
    Return JSON: { duration: number, preferredDate: string, preferredTime: string }`
  }]
})
```

---

### Day 7 — Deploy

**Tasks:**
1. Push code to GitHub
2. Go to vercel.com → Import project
3. Add all env variables from `.env.local` to Vercel dashboard
4. Update `NEXTAUTH_URL` to your Vercel URL
5. Update Google OAuth allowed redirect URIs to Vercel URL
6. Update Nylas OAuth callback URL to Vercel URL
7. Run `npx prisma db push` one more time against production DB
8. Deploy and test end-to-end

---

## 8. Key Concepts to Understand

### Server Actions vs API Routes
- **Server Actions** (`"use server"`) — use for form submissions, DB writes. Simpler, no need to create a separate endpoint.
- **API Routes** — use for external webhooks, OAuth callbacks, or when you need a real URL endpoint.

### Google Calendar Flow (How It Works)
```
User clicks "Login with Google"
  → NextAuth redirects to Google with calendar scopes
  → User approves access on Google's consent screen
  → Google sends back access_token + refresh_token
  → NextAuth signIn callback saves tokens to your DB
  → Now use those tokens to call Google Calendar API anytime
  → access_token expires in 1hr → googleapis SDK auto-refreshes using refresh_token
```

> ⚠️ Important: `prompt: "consent"` and `access_type: "offline"` in your Google provider config are required to get the refresh_token. Without them, you only get a short-lived access_token and calendar stops working after 1 hour.

### Slot Generation Logic
```
1. Get user availability from DB → e.g., Monday 09:00–17:00
2. Get busy slots from Nylas for that day → e.g., 10:00–11:00, 14:00–15:00
3. Generate all possible slots in duration increments → 09:00, 09:30, 10:00...
4. Filter out slots that overlap with busy slots
5. Return remaining slots as available
```

### URL Structure
```
/dashboard          → only logged-in user sees this
/[username]         → public, anyone can visit
/[username]/[slug]  → public booking page for a specific event type
```
