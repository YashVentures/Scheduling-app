"use client";

import { useActionState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { CalendarDays, Loader2 } from "lucide-react";

import { setUsername } from "@/actions/auth.actions";
import type { ActionResult } from "@/lib/auth.schemas";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function OnboardingPage() {
  const router = useRouter();
  const { data: session, update: updateSession } = useSession();

  const [state, action, isPending] = useActionState<
    ActionResult | null,
    FormData
  >(setUsername, null);

  const hasUpdated = useRef(false);

  // After a successful submission, sync the session then navigate.
  // Guard with a ref so this only fires once even if dependencies change.
  useEffect(() => {
    if (state?.status === "success" && !hasUpdated.current) {
      hasUpdated.current = true;
      updateSession({ username: state.username }).then(() => {
        router.push("/dashboard");
      });
    }
  }, [state, updateSession, router]);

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
        </div>

        <Card>
          <CardHeader>
            <CardTitle>
              Welcome
              {session?.user?.name
                ? `, ${session.user.name.split(" ")[0]}`
                : ""}
              !
            </CardTitle>
            <CardDescription>
              Choose a username for your public booking page. You can&apos;t
              change this later.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form action={action} noValidate className="space-y-4">
              {(formError || errors?.username) && (
                <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
                  {formError ?? errors?.username?.[0]}
                </p>
              )}

              <div className="space-y-1.5">
                <Label htmlFor="username">Username</Label>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">
                    schedulr.app/
                  </span>
                  <Input
                    id="username"
                    name="username"
                    type="text"
                    placeholder="jane-doe"
                    defaultValue={values?.username ?? ""}
                    aria-invalid={!!errors?.username}
                    className="flex-1"
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  Lowercase letters, numbers, and hyphens only.
                </p>
              </div>

              <Button type="submit" className="w-full" disabled={isPending}>
                {isPending && <Loader2 className="mr-2 size-4 animate-spin" />}
                Claim username
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
