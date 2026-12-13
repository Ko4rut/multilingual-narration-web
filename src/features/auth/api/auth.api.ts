import "server-only";

import { api, bearerAuthorization } from "@/service/api";
import type { AuthenticatedUser, PermissionGrant } from "../types/auth.types";

export type LoginApiResponse = {
  access_token: string;
  expires_in: number;
};

export type AuthenticationResult = LoginApiResponse & {
  refreshToken: string;
  refreshTokenMaxAge: number;
};

const BACKEND_REFRESH_COOKIE =
  process.env.BACKEND_REFRESH_COOKIE_NAME ?? "refresh_token";

function getSetCookieHeaders(value: string | string[] | undefined) {
  if (Array.isArray(value)) {
    return value;
  }
  if (typeof value === "string") {
    return [value];
  }
  return [];
}

function readRefreshTokenCookie(setCookieHeaders: string | string[] | undefined) {
  const cookiePrefix = `${BACKEND_REFRESH_COOKIE}=`;
  const cookie = getSetCookieHeaders(setCookieHeaders).find(function findCookie(
    value,
  ) {
    return value.trimStart().startsWith(cookiePrefix);
  });
  if (!cookie) {
    throw new Error("Identity API did not return a refresh token cookie");
  }

  const normalizedCookie = cookie.trimStart();
  const [cookiePair] = normalizedCookie.split(";", 1);
  const refreshToken = cookiePair.slice(cookiePrefix.length);
  const maxAgeMatch = normalizedCookie.match(/(?:^|;)\s*max-age=(\d+)/i);
  if (!maxAgeMatch) {
    throw new Error("Identity API refresh token cookie is missing Max-Age");
  }

  return {
    refreshToken,
    refreshTokenMaxAge: Number(maxAgeMatch[1]),
  };
}

function backendRefreshCookie(refreshToken: string) {
  return `${BACKEND_REFRESH_COOKIE}=${refreshToken}`;
}

/** Xác thực credential và nhận access token từ Identity API. */
export async function loginWithCredentials(email: string, password: string) {
  const response = await api.post<LoginApiResponse>("/auth/login", {
    email,
    password,
  });
  const refreshCookie = readRefreshTokenCookie(response.headers["set-cookie"]);
  return { ...response.data, ...refreshCookie };
}

/** Xoay Refresh Token và nhận Access Token mới từ Identity API. */
export async function refreshAuthentication(refreshToken: string) {
  const response = await api.post<LoginApiResponse>("/auth/refresh", undefined, {
    headers: { Cookie: backendRefreshCookie(refreshToken) },
  });
  const refreshCookie = readRefreshTokenCookie(response.headers["set-cookie"]);
  return { ...response.data, ...refreshCookie };
}

/** Thu hồi UserSession gắn với Refresh Token hiện tại. */
export async function revokeAuthentication(refreshToken: string) {
  await api.post("/auth/logout", undefined, {
    headers: { Cookie: backendRefreshCookie(refreshToken) },
  });
}

/** Lấy thông tin công khai của user gắn với access token hiện tại. */
export async function getAuthenticatedUser(accessToken: string) {
  const headers = bearerAuthorization(accessToken);
  const [userResponse, permissionsResponse] = await Promise.all([
    api.get<Omit<AuthenticatedUser, "permissions">>("/auth/me", { headers }),
    api.get<PermissionGrant[]>("/auth/me/permissions", { headers }),
  ]);
  return { ...userResponse.data, permissions: permissionsResponse.data };
}
