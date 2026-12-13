"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getApiErrorMessage } from "@/service/api";
import {
  loginWithCredentials,
  revokeAuthentication,
  type AuthenticationResult,
} from "./api/auth.api";
import {
  ACCESS_TOKEN_COOKIE,
  createSession,
  REFRESH_TOKEN_COOKIE,
  SESSION_COOKIE,
} from "./session";
import type { LoginState } from "./types/auth.types";

export async function login(_state: LoginState, form: FormData): Promise<LoginState> {
  const email = form.get("email");
  const password = form.get("password");
  if (typeof email !== "string" || typeof password !== "string") {
    return { error: "Invalid email or password" };
  }

  let result: AuthenticationResult;
  try {
    result = await loginWithCredentials(email, password);
  } catch (error) {
    return { error: getApiErrorMessage(error, "Invalid email or password") };
  }

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, createSession(result.refreshTokenMaxAge), {
    httpOnly: true, secure: process.env.NODE_ENV === "production",
    sameSite: "lax", path: "/", maxAge: result.refreshTokenMaxAge,
  });
  cookieStore.set(ACCESS_TOKEN_COOKIE, result.access_token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: result.expires_in,
  });
  cookieStore.set(REFRESH_TOKEN_COOKIE, result.refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: result.refreshTokenMaxAge,
  });
  redirect("/dashboard");
}

export async function logout() {
  const cookieStore = await cookies();
  const refreshToken = cookieStore.get(REFRESH_TOKEN_COOKIE)?.value;
  if (refreshToken) {
    try {
      await revokeAuthentication(refreshToken);
    } catch {
      // Local cookies must still be cleared when the backend is unavailable.
    }
  }
  cookieStore.delete(SESSION_COOKIE);
  cookieStore.delete(ACCESS_TOKEN_COOKIE);
  cookieStore.delete(REFRESH_TOKEN_COOKIE);
  redirect("/login");
}
