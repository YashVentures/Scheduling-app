"use server";

import bcrypt from "bcryptjs";
import { AuthError } from "next-auth";
import { redirect } from "next/navigation";

import { auth, signIn } from "@/lib/auth";
import { db } from "@/lib/db";
import {
  registerSchema,
  loginSchema,
  usernameSchema,
  type ActionResult,
} from "@/lib/auth.schemas";

// ─── Actions ────────────────────────────────────────────────────────────────

export async function registerUser(
  _: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const raw = {
    name: formData.get("name") as string,
    email: formData.get("email") as string,
    password: formData.get("password") as string,
  };

  const result = registerSchema.safeParse(raw);

  if (!result.success) {
    return {
      status: "error",
      errors: result.error.flatten().fieldErrors,
      values: { name: raw.name, email: raw.email },
    };
  }

  const { name, email, password } = result.data;

  const existing = await db.user.findUnique({ where: { email } });
  if (existing) {
    return {
      status: "error",
      errors: { email: ["This email is already registered"] },
      values: { name, email },
    };
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  await db.user.create({
    data: { name, email, password: hashedPassword },
  });

  redirect("/login?registered=true");
}

export async function loginUser(
  _: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const raw = {
    email: formData.get("email") as string,
    password: formData.get("password") as string,
  };

  const result = loginSchema.safeParse(raw);

  if (!result.success) {
    return {
      status: "error",
      errors: result.error.flatten().fieldErrors,
      values: { email: raw.email },
    };
  }

  try {
    await signIn("credentials", {
      email: result.data.email,
      password: result.data.password,
      redirectTo: "/dashboard",
    });
  } catch (error) {
    // NEXT_REDIRECT thrown on success — rethrow so Next.js handles it
    if ((error as { digest?: string }).digest?.startsWith("NEXT_REDIRECT")) {
      throw error;
    }
    if (error instanceof AuthError) {
      return {
        status: "error",
        formError: "Invalid email or password",
        values: { email: raw.email },
      };
    }
    throw error;
  }

  // Unreachable — signIn always redirects or throws
  return { status: "success" };
}

export async function setUsername(
  _: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const raw = { username: formData.get("username") as string };
  const result = usernameSchema.safeParse(raw);

  if (!result.success) {
    return {
      status: "error",
      errors: result.error.flatten().fieldErrors,
      values: raw,
    };
  }

  const { username } = result.data;

  const existing = await db.user.findUnique({ where: { username } });
  if (existing) {
    return {
      status: "error",
      errors: { username: ["This username is already taken"] },
      values: raw,
    };
  }

  await db.user.update({
    where: { id: session.user.id },
    data: { username },
  });

  // Return the username so the client can call session.update() before navigating
  return { status: "success", username };
}
