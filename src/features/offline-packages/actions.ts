"use server";

/** Mọi thao tác Admin đi qua server action với phiên và Bearer token. */
import { getAccessToken } from "@/features/auth/session";
import { getApiErrorMessage } from "@/service/api";

import {
  getOfflinePackageItems,
  getOfflinePackageManagement,
} from "./api/offline-packages.api";
import type {
  OfflinePackageItem,
  OfflinePackageManagementData,
} from "./types";

interface ActionResult<T> {
  data: T | null;
  error: string | null;
}

const EXPIRED_SESSION = "Your API session has expired. Please sign in again.";

export async function loadOfflinePackageManagementAction(): Promise<
  ActionResult<OfflinePackageManagementData>
> {
  try {
    const token = await getAccessToken();
    if (!token) {
      return { data: null, error: EXPIRED_SESSION };
    }
    return { data: await getOfflinePackageManagement(token), error: null };
  } catch (error) {
    return {
      data: null,
      error: getApiErrorMessage(error, "Unable to load offline packages."),
    };
  }
}

export async function loadOfflinePackageItemsAction(
  packageId: string,
): Promise<ActionResult<OfflinePackageItem[]>> {
  if (!packageId || packageId.length > 50) {
    return { data: null, error: "Invalid package ID." };
  }
  try {
    const token = await getAccessToken();
    if (!token) {
      return { data: null, error: EXPIRED_SESSION };
    }
    return { data: await getOfflinePackageItems(token, packageId), error: null };
  } catch (error) {
    return {
      data: null,
      error: getApiErrorMessage(error, "Unable to load package items."),
    };
  }
}
