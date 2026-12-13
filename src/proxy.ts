import { NextResponse, type NextRequest } from "next/server";
import { refreshAuthentication } from "@/features/auth/api/auth.api";
import {
  ACCESS_TOKEN_COOKIE,
  accessTokenNeedsRefresh,
  createSession,
  REFRESH_TOKEN_COOKIE,
  SESSION_COOKIE,
  validSession,
} from "@/features/auth/session";

function loginRedirect(request: NextRequest) {
  const response = NextResponse.redirect(new URL("/login", request.url));
  response.cookies.delete(SESSION_COOKIE);
  response.cookies.delete(ACCESS_TOKEN_COOKIE);
  response.cookies.delete(REFRESH_TOKEN_COOKIE);
  return response;
}

function requestHeadersWithAuthentication(
  request: NextRequest,
  result: Awaited<ReturnType<typeof refreshAuthentication>>,
) {
  const requestHeaders = new Headers(request.headers);
  const requestCookies = new Map(
    request.cookies.getAll().map(function mapCookie(cookie) {
      return [cookie.name, cookie.value];
    }),
  );
  requestCookies.set(SESSION_COOKIE, createSession(result.refreshTokenMaxAge));
  requestCookies.set(ACCESS_TOKEN_COOKIE, result.access_token);
  requestCookies.set(REFRESH_TOKEN_COOKIE, result.refreshToken);
  requestHeaders.set(
    "cookie",
    Array.from(requestCookies.entries())
      .map(function serializeCookie([name, value]) {
        return `${name}=${value}`;
      })
      .join("; "),
  );
  return requestHeaders;
}

export async function proxy(request: NextRequest) {
  if (!validSession(request.cookies.get(SESSION_COOKIE)?.value)) {
    return loginRedirect(request);
  }

  const accessToken = request.cookies.get(ACCESS_TOKEN_COOKIE)?.value;
  if (!accessTokenNeedsRefresh(accessToken)) {
    return NextResponse.next();
  }

  const refreshToken = request.cookies.get(REFRESH_TOKEN_COOKIE)?.value;
  if (!refreshToken) {
    return loginRedirect(request);
  }

  try {
    const result = await refreshAuthentication(refreshToken);
    const response = NextResponse.next({
      request: { headers: requestHeadersWithAuthentication(request, result) },
    });
    response.cookies.set(SESSION_COOKIE, createSession(result.refreshTokenMaxAge), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: result.refreshTokenMaxAge,
    });
    response.cookies.set(ACCESS_TOKEN_COOKIE, result.access_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: result.expires_in,
    });
    response.cookies.set(REFRESH_TOKEN_COOKIE, result.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: result.refreshTokenMaxAge,
    });
    return response;
  } catch {
    return loginRedirect(request);
  }
}

export const config = {
  matcher: [
    "/dashboard/:path*", 
    "/pois/:path*", 
    "/poi-content/:path*", 
    "/audio/:path*", 
    "/users/:path*", 
    "/roles/:path*", 
    "/languages/:path*", 
    "/settings/:path*", 
    "/profile/:path*"
  ],
};
