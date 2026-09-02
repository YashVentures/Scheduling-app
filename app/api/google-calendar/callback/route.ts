import { NextRequest, NextResponse } from "next/server";

import { auth } from "@/lib/auth";
import { saveGoogleTokens } from "@/lib/google-calendar";

const BASE_URL = process.env.NEXTAUTH_URL ?? "http://localhost:3000";

export async function GET(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.redirect(new URL("/login", BASE_URL));
  }

  const code = req.nextUrl.searchParams.get("code");
  const error = req.nextUrl.searchParams.get("error");

  // Google returned an error (e.g. user denied access)
  if (error) {
    console.error("[google-calendar/callback] Google returned error:", error);
    return NextResponse.redirect(
      new URL(`/settings?calendar=error&reason=${error}`, BASE_URL),
    );
  }

  if (!code) {
    console.error("[google-calendar/callback] No code in callback URL");
    return NextResponse.redirect(
      new URL("/settings?calendar=error&reason=no_code", BASE_URL),
    );
  }

  try {
    await saveGoogleTokens(session.user.id, code);
    return NextResponse.redirect(
      new URL("/settings?calendar=connected", BASE_URL),
    );
  } catch (err) {
    console.error("[google-calendar/callback] Token exchange failed:", err);
    return NextResponse.redirect(
      new URL(
        "/settings?calendar=error&reason=token_exchange_failed",
        BASE_URL,
      ),
    );
  }
}
