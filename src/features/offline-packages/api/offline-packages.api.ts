/**
 * Adapter FastAPI cho Offline Package Admin.
 * Admin chỉ đọc các bản ghi hiện hữu.
 */
import { api, bearerAuthorization, getAllApiPages } from "@/service/api";
import type {
  OfflineCatalogCategory,
  OfflineCatalogLanguage,
  OfflineCatalogRegion,
  OfflinePackage,
  OfflinePackageItem,
  OfflinePackageManagementData,
} from "../types";

export async function getOfflinePackageManagement(
  accessToken: string,
): Promise<OfflinePackageManagementData> {
  const [page, regions, languages, categories] = await Promise.all([
    getAllApiPages<OfflinePackage>("/admin/offline/packages", accessToken),
    api.get<OfflineCatalogRegion[]>("/catalog/regions"),
    api.get<OfflineCatalogLanguage[]>("/catalog/languages"),
    api.get<OfflineCatalogCategory[]>("/catalog/categories"),
  ]);

  if (page.items.some(function missingCategories(item) {
    return !Array.isArray(item.included_category_ids);
  })) {
    throw new Error("The Backend must expose included_category_ids for offline packages.");
  }

  return {
    packages: page.items,
    regions: regions.data,
    languages: languages.data,
    categories: categories.data,
  };
}

export async function getOfflinePackageItems(
  accessToken: string,
  packageId: string,
): Promise<OfflinePackageItem[]> {
  const response = await api.get<OfflinePackageItem[]>(
    "/admin/offline/packages/" + encodeURIComponent(packageId) + "/items",
    { headers: bearerAuthorization(accessToken) },
  );
  return response.data;
}
