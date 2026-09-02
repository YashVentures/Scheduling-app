"use client";

import { useActionState } from "react";
import Link from "next/link";
import { CalendarDays, Loader2 } from "lucide-react";

import { registerUser } from "@/actions/auth.actions";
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

export default function RegisterPage() {
  const [state, action, isPending] = useActionState<
    ActionResult | null,
    FormData
  >(registerUser, null);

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
            Create your scheduling account
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Create account</CardTitle>
            <CardDescription>
              Enter your details below to get started
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form action={action} noValidate className="space-y-4">
              {/* Global form error */}
              {formError && (
                <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
                  {formError}
                </p>
              )}

              {/* Name */}
              <div className="space-y-1.5">
                <Label htmlFor="name">Full name</Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Jane Doe"
                  defaultValue={values?.name ?? ""}
                  aria-invalid={!!errors?.name}
                />
                {errors?.name && (
                  <p className="text-xs text-destructive">{errors.name[0]}</p>
                )}
              </div>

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
                  placeholder="Min. 6 characters"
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
                Create account
              </Button>
            </form>
          </CardContent>

          <CardFooter className="justify-center text-sm text-muted-foreground">
            Already have an account?&nbsp;
            <Link href="/login" className="text-primary hover:underline">
              Log in
            </Link>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
