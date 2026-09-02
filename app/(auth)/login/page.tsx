"use client";

import { useActionState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CalendarDays, Loader2 } from "lucide-react";

import { loginUser } from "@/actions/auth.actions";
import type { ActionResult } from "@/lib/auth.schemas";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function LoginPage() {
  const searchParams = useSearchParams();
  const justRegistered = searchParams.get("registered") === "true";

  const [state, action, isPending] = useActionState<
    ActionResult | null,
    FormData
  >(loginUser, null);

  const errors = state?.status === "error" ? state.errors : undefined;
  const formError = state?.status === "error" ? state.formError : undefined;
  const values = state?.status === "error" ? state.values : undefined;

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm space-y-6">
        {/* Logo */}
        <div className="flex flex-col items-center gap-2 text-center">
          <div className="flex items-center gap-2 font-semibold text-xl">
            <CalendarDays className="size-6 text-primary" />
            Schedulr
          </div>
          <p className="text-sm text-muted-foreground">
            Sign in to your account
          </p>
        </div>

        {/* Success banner after registration */}
        {justRegistered && (
          <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800 dark:border-green-900 dark:bg-green-950 dark:text-green-200">
            Account created! You can now log in.
          </div>
        )}

        {/* Test credentials */}
        <div className="rounded-lg border border-dashed px-4 py-3 text-xs text-muted-foreground space-y-0.5">
          <p className="font-medium text-foreground">Test account</p>
          <p>Email: ybhadauriya450@gmail.com</p>
          <p>Password: 12345678</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Welcome back</CardTitle>
            <CardDescription>Enter your email and password</CardDescription>
          </CardHeader>

          <CardContent>
            <form action={action} noValidate className="space-y-4">
              {/* Global form error (wrong credentials) */}
              {formError && (
                <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
                  {formError}
                </p>
              )}

              {/* Email */}
              <div className="space-y-1.5">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="jane@example.com"
                  defaultValue={values?.email ?? ""}
                  aria-invalid={!!errors?.email}
                />
                {errors?.email && (
                  <p className="text-xs text-destructive">{errors.email[0]}</p>
                )}
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="Your password"
                  aria-invalid={!!errors?.password}
                />
                {errors?.password && (
                  <p className="text-xs text-destructive">
                    {errors.password[0]}
                  </p>
                )}
              </div>

              <Button type="submit" className="w-full" disabled={isPending}>
                {isPending && <Loader2 className="mr-2 size-4 animate-spin" />}
                Log in
              </Button>
            </form>
          </CardContent>

          <CardFooter className="justify-center text-sm text-muted-foreground">
            Don&apos;t have an account?&nbsp;
            <Link href="/register" className="text-primary hover:underline">
              Sign up
            </Link>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
