"use client";

/** Màn hình theo dõi các gói offline do Backend worker tự động phát hành. */
import { Boxes, FolderCheck, Layers3, RefreshCw, Tags } from "lucide-react";

import {
  PageLayout,
  PageLayoutContent,
  PageLayoutHeader,
  PageLayoutOverview,
  PageLayoutStat,
} from "@/components/shared/PageLayout";
import { Button } from "@/components/ui/button";
import { usePreferences } from "@/features/preferences/hooks/use-preferences";

import { useOfflinePackageManagement } from "../hooks/use-offline-package-management";
import { summarizeOfflinePackages } from "../utils";
import { OfflinePackageDetailSheet } from "./OfflinePackageDetailSheet";
import { OfflinePackageTable } from "./OfflinePackageTable";

export function OfflinePackageOverview() {
  const { t, locale } = usePreferences();
  const management = useOfflinePackageManagement();
  const summary = summarizeOfflinePackages(management.data.packages);

  return (
    <PageLayout>
      <PageLayoutHeader
        title="Offline Packages"
        description="Monitor automatically generated offline packages by region and language."
      >
        <Button
          type="button"
          variant="outline"
          onClick={management.refresh}
          disabled={management.isLoading}
        >
          <RefreshCw aria-hidden="true" className="size-4" />
          {t("Refresh")}
        </Button>
      </PageLayoutHeader>

      <PageLayoutOverview aria-label={t("Offline packages overview")}>
        <PageLayoutStat
          label="Total packages"
          value={summary.total.toLocaleString(locale)}
          description="Automatically generated packages"
          icon={<Boxes />}
        />
        <PageLayoutStat
          label="Published packages"
          value={summary.published.toLocaleString(locale)}
          description="Available to Mobile"
          icon={<FolderCheck />}
          iconClassName="bg-success/10 text-success"
        />
        <PageLayoutStat
          label="Building packages"
          value={summary.building.toLocaleString(locale)}
          description="Packages currently being built"
          icon={<Layers3 />}
        />
        <PageLayoutStat
          label="Included POI Categories"
          value={summary.categories.toLocaleString(locale)}
          description="Distinct categories in package items"
          icon={<Tags />}
        />
      </PageLayoutOverview>

      <div className="rounded-xl border border-border bg-card px-4 py-3 text-xs leading-relaxed text-muted-foreground">
        {t("Packages are automatically built, updated, and published by the Backend based on eligible POIs and narration content.")}
      </div>

      {management.isLoading && (
        <p role="status" className="text-sm text-muted-foreground">
          {t("Loading offline packages...")}
        </p>
      )}
      {management.loadError && (
        <div role="alert" className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
          {t(management.loadError)}
        </div>
      )}

      {!management.isLoading && management.loadError === null && (
        <PageLayoutContent>
          <OfflinePackageTable
            packages={management.data.packages}
            regions={management.data.regions}
            languages={management.data.languages}
            categories={management.data.categories}
            selectedPackageId={management.selectedPackage?.id ?? null}
            onSelectPackage={management.openPackageDetails}
          />
        </PageLayoutContent>
      )}

      <OfflinePackageDetailSheet
        open={management.isDetailOpen}
        packageRecord={management.selectedPackage}
        items={management.items}
        isLoadingItems={management.isLoadingItems}
        itemsError={management.itemsError}
        regions={management.data.regions}
        languages={management.data.languages}
        categories={management.data.categories}
        onOpenChange={management.changeDetailsOpen}
      />
    </PageLayout>
  );
}
