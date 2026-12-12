"use client";

import { useEffect, useMemo, useState } from "react";
import { loadLanguages } from "../actions";
import type { Language } from "../types/language.types";
import { createLanguagesOverviewSummary } from "../utils/language.utils";

/** Điều phối dữ liệu API và các luồng xem ngôn ngữ. */
export function useLanguages() {
  const [languages, setLanguages] = useState<Language[]>([]);
  const [isLoading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [reloadVersion, setReloadVersion] = useState(0);

  useEffect(function loadLanguageRecords() {
    let active = true;
    void loadLanguages()
      .then(function receive(result) {
        if (!active) return;
        if (result.data === null) {
          setErrorMessage(result.error);
          return;
        }
        setLanguages(result.data);
        setErrorMessage(null);
      })
      .catch(function failed() {
        if (active) setErrorMessage("Unable to load languages.");
      })
      .finally(function finished() {
        if (active) setLoading(false);
      });
    return function cancel() { active = false; };
  }, [reloadVersion]);

  function reload() {
    setLoading(true);
    setErrorMessage(null);
    setReloadVersion(function increment(value) { return value + 1; });
  }

  const [selectedLanguageId, setSelectedLanguageId] = useState<string | null>(
    null,
  );
  const [isSheetOpen, setSheetOpen] = useState(false);
  const selectedLanguage =
    languages.find(function findSelectedLanguage(language) {
      return language.id === selectedLanguageId;
    }) ?? null;
  const overviewSummary = useMemo(function getOverviewSummary() {
    return createLanguagesOverviewSummary(languages);
  }, [languages]);

  function openViewSheet(language: Language) {
    setSelectedLanguageId(language.id);
    setSheetOpen(true);
  }

  function handleSheetOpenChange(open: boolean) {
    setSheetOpen(open);
    if (!open) {
      setSelectedLanguageId(null);
    }
  }

  return {
    isLoading,
    errorMessage,
    reload,
    languages,
    overviewSummary,
    selectedLanguage,
    isSheetOpen,
    openViewSheet,
    handleSheetOpenChange,
  };
}
