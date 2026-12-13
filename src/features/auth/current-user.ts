import "server-only";

import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getAuthenticatedUser } from "./api/auth.api";
import { ACCESS_TOKEN_COOKIE } from "./session";
import { hasPermission } from "./utils/permission.utils";

/** Lấy user đã xác thực từ backend; JWT chỉ được đọc ở server. */
export const getCurrentUser = cache(async function getCurrentUserFromApi() {
  const accessToken = (await cookies()).get(ACCESS_TOKEN_COOKIE)?.value;
  if (!accessToken) {
    redirect("/login");
  }

  try {
    return await getAuthenticatedUser(accessToken);
  } catch {
    redirect("/login");
  }
});

/** Chặn render trực tiếp của route khi tài khoản thiếu quyền đọc tương ứng. */
export async function requirePermission(functionName: string, actionName: string) {
  const user = await getCurrentUser();
  if (!hasPermission(user.permissions, functionName, actionName)) {
    redirect("/forbidden");
  }
  return user;
}
