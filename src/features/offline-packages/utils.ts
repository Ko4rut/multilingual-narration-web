/** Hàm thuần định dạng thông tin package cho UI và bảng lọc. */
import type {
  OfflineCatalogCategory,
  OfflineCatalogLanguage,
  OfflineCatalogRegion,
  OfflinePackage,
  OfflinePackageStatus,
} from "./types";

export function getRegionName(
  regionId: string,
  regions: OfflineCatalogRegion[],
): string {
  return regions.find(function findRegion(item) {
    return item.id === regionId;
  })?.region_name ?? regionId;
}

export function getLanguageName(
  languageId: string,
  languages: OfflineCatalogLanguage[],
): string {
  return languages.find(function findLanguage(item) {
    return item.id === languageId;
  })?.language_name ?? languageId;
}

export function getIncludedCategoryNames(
  categoryIds: string[],
  categories: OfflineCatalogCategory[],
): string {
  return categoryIds.map(function categoryName(categoryId) {
    return categories.find(function findCategory(item) {
      return item.id === categoryId;
    })?.category_name ?? categoryId;
  }).join(", ") || "No included categories";
}

export function formatPackageBytes(
  bytes: number | null,
  locale: string,
): string {
  if (bytes === null) {
    return "Unknown size";
  }
  return new Intl.NumberFormat(locale, {
    maximumFractionDigits: 1,
  }).format(bytes / (1024 * 1024)) + " MiB";
}

export function formatPackageDate(
  value: string | null,
  locale: string,
): string {
  if (!value) {
    return "—";
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "—";
  }
  return date.toLocaleString(locale);
}

export function getPackageStatusLabel(status: OfflinePackageStatus): string {
  if (status === "PUBLISHED") {
    return "Published";
  }
  if (status === "BUILDING") {
    return "Building";
  }
  return "Failed";
}

export function getPackageStatusTone(status: OfflinePackageStatus):
  "success" | "warning" | "destructive" {
  if (status === "PUBLISHED") {
    return "success";
  }
  if (status === "BUILDING") {
    return "warning";
  }
  return "destructive";
}

export function summarizeOfflinePackages(packages: OfflinePackage[]) {
  return {
    total: packages.length,
    published: packages.filter(function isPublished(item) {
      return item.package_status === "PUBLISHED";
    }).length,
    building: packages.filter(function isBuilding(item) {
      return item.package_status === "BUILDING";
    }).length,
    categories: new Set(packages.flatMap(function includedCategories(item) {
      return item.included_category_ids;
    })).size,
  };
}
