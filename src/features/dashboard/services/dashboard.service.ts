
import "server-only";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import {
    ACCESS_TOKEN_COOKIE,
    requireSession,
} from "@/features/auth/session";

import { getDashboardData } from "../api/dashboard.api";

import type { DashboardData, Period } from "../types";


export async function getDashboard(
    period: Period,
): Promise<DashboardData> {

    // Kiểm tra phiên đăng nhập
    await requireSession();

    // Lấy cookie
    const cookieStore = await cookies();

    // Lấy access token
    const accessTokenCookie = cookieStore.get(ACCESS_TOKEN_COOKIE);

    const accessToken = accessTokenCookie?.value;

    // Kiểm tra access token
    if (!accessToken) {
        redirect("/login");
    }

    // Gọi API lấy dữ liệu Dashboard
    const data = await getDashboardData(
        accessToken,
        period,
    );

    return data;
}
