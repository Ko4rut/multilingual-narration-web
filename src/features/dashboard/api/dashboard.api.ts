
import { api, bearerAuthorization } from "@/service/api";

import type { DashboardData, Period } from "../types";

export async function getDashboardData(
    accessToken: string,
    period: Period,
): Promise<DashboardData> {

    // Xác định endpoint
    const endpoint = "/admin/dashboard";

    // Tạo header xác thực
    const headers = bearerAuthorization(accessToken);

    // Tạo query parameters
    const params = {
        period: period,
    };

    // Thực thi HTTP Request
    const response = await api.get<DashboardData>(
        endpoint,
        {
            headers: headers,
            params: params,
        }
    );

    // Lấy dữ liệu từ response
    const data = response.data;

    return data;
}
