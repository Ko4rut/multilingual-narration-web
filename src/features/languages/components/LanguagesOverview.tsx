"use client";

import {
  CircleCheck,
  CircleOff,
  Globe2,
  Languages,
} from "lucide-react";
import {
  PageLayout,
  PageLayoutContent,
  PageLayoutHeader,
  PageLayoutOverview,
  PageLayoutStat,
} from "@/components/shared/PageLayout";
import { Button } from "@/components/ui/button";
import { usePreferences } from "@/features/settings/hooks/use-preferences";
import { useLanguages } from "../hooks/use-languages";
import { LanguageFormSheet } from "./LanguageFormSheet";
import { LanguagesTable } from "./LanguagesTable";

/** Trang tổng quan và quản lý danh mục ngôn ngữ của hệ thống. */
export function LanguageOverview() {
  const { t, locale } = usePreferences();
  const {
    isLoading,
    errorMessage,
    reload,
    languages,
    overviewSummary,
    selectedLanguage,
    isSheetOpen,
    openViewSheet,
    handleSheetOpenChange,
  } = useLanguages();
  let sheetKey = "create";
  if (selectedLanguage) {
    sheetKey = selectedLanguage.id;
  }

  return (
    <PageLayout>
      <PageLayoutHeader
        title="Language Management"
        description="Manage supported languages for narration content"
      >
      </PageLayoutHeader>

      <PageLayoutOverview aria-label={t("Language overview")}>
        <PageLayoutStat
          label="Total Languages"
          value={overviewSummary.totalLanguages.toLocaleString(locale)}
          description="Catalog entries"
          icon={<Languages />}
        />
        <PageLayoutStat
          label="Supported Languages"
          value={overviewSummary.supportedLanguages.toLocaleString(locale)}
          description="Available for new content"
          icon={<CircleCheck />}
          iconClassName="bg-success/10 text-success"
        />
        <PageLayoutStat
          label="Unsupported Languages"
          value={overviewSummary.unsupportedLanguages.toLocaleString(locale)}
          description="Distribution paused"
          icon={<CircleOff />}
          iconClassName="bg-warning/10 text-warning"
        />
        <PageLayoutStat
          label="ISO Standards"
          value={overviewSummary.isoCodeLengths.toLocaleString(locale)}
          description="2- or 3-letter codes"
          icon={<Globe2 />}
        />
      </PageLayoutOverview>

      <PageLayoutContent>
        {isLoading && <p role="status">{t("Loading languages...")}</p>}
        {errorMessage && (
          <div role="alert">
            <p>{t(errorMessage)}</p>
            <Button type="button" variant="outline" onClick={reload} disabled={isLoading}>
              {t("Retry")}
            </Button>
          </div>
        )}
        {!isLoading && <LanguagesTable
          languages={languages}
          onViewLanguage={openViewSheet}
        />}
      </PageLayoutContent>

      <LanguageFormSheet
        key={sheetKey}
        open={isSheetOpen}
        mode="view"
        language={selectedLanguage}
        errorMessage={null}
        onOpenChange={handleSheetOpenChange}
      />
    </PageLayout>
  );
}
