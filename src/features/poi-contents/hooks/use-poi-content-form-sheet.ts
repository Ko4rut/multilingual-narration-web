"use client";

import { useMemo } from "react";
import { usePreferences } from "@/features/preferences/hooks/use-preferences";
import type { FeatureFormMode, FormComboboxOption } from "@/types/shared/feature-form.types";
import { LANGUAGE_STATUS } from "../constants/language.constants";
import type { Language } from "../types/language.types";

export function usePoiContentFormSheet(mode: FeatureFormMode, languages: readonly Language[]) {
  const { t } = usePreferences();
  const languageOptions = useMemo<FormComboboxOption[]>(
    function createLanguageOptions() {
      return languages.flatMap(function createLanguageOption(language) {
        if (language.language_status !== LANGUAGE_STATUS.SUPPORTED) {
          return [];
        }
        return [{ value: language.id, label: t(language.language_name) }];
      });
    },
    [languages, t],
  );
  let description = t("Create a draft narration version for a POI and language.");
  if (mode === "view") {
    description = t("Review narration content and workflow metadata.");
  }
  if (mode === "edit") {
    description = t("Update editable narration fields for this content version.");
  }

  return { t, languageOptions, description };
}
