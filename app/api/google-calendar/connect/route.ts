import { NextResponse } from "next/server";

import { auth } from "@/lib/auth";
import { getGoogleAuthUrl } from "@/lib/google-calendar";

const BASE_URL = process.env.NEXTAUTH_URL ?? "http://localhost:3000";

export async function GET() {
  // Must be logged in
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.redirect(new URL("/login", BASE_URL));
  }

  // Guard: Google credentials must be configured
  if (!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET) {
    console.error(
      "[google-calendar/connect] GOOGLE_CLIENT_ID or GOOGLE_CLIENT_SECRET is not set in .env.local",
    );
    return NextResponse.redirect(
      new URL("/settings?calendar=error&reason=missing_credentials", BASE_URL),
    );
  }

  const url = getGoogleAuthUrl();
  return NextResponse.redirect(url);
}
