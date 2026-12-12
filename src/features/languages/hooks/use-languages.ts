"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { FeatureFormMode } from "@/types/shared/feature-form.types";
import { LANGUAGE_STATUS } from "../constants/language.constants";
import { createLanguageAction, loadLanguages, updateLanguageAction } from "../actions";
import type { Language, LanguageStatus } from "../types/language.types";
import {
  createLanguagesOverviewSummary,
  getLanguageFormValue,
  hasDuplicateLanguage,
  isValidLanguageCode,
  normalizeLanguageCode,
  parseLanguageStatus,
} from "../utils/language.utils";

/** Điều phối dữ liệu API và các luồng thêm, xem, sửa, đổi trạng thái ngôn ngữ. */
export function useLanguages() {
  const [languages, setLanguages] = useState<Language[]>([]);
  const [isLoading, setLoading] = useState(true);
  const [isSaving, setSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [reloadVersion, setReloadVersion] = useState(0);
  const saving = useRef(false);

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

  function replaceLanguage(record: Language) {
    setLanguages(function replace(records) {
      return records.map(function update(candidate) {
        if (candidate.id === record.id) return record;
        return candidate;
      });
    });
  }
  const [sheetMode, setSheetMode] = useState<FeatureFormMode>("create");
  const [selectedLanguageId, setSelectedLanguageId] = useState<string | null>(
    null,
  );
  const [isSheetOpen, setSheetOpen] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const selectedLanguage =
    languages.find(function findSelectedLanguage(language) {
      return language.id === selectedLanguageId;
    }) ?? null;
  const overviewSummary = useMemo(function getOverviewSummary() {
    return createLanguagesOverviewSummary(languages);
  }, [languages]);

  function openCreateSheet() {
    if (saving.current) return;
    setSelectedLanguageId(null);
    setSheetMode("create");
    setSheetOpen(true);
    setFormError(null);
    setFeedback(null);
  }

  function openViewSheet(language: Language) {
    if (saving.current) return;
    setSelectedLanguageId(language.id);
    setSheetMode("view");
    setSheetOpen(true);
    setFormError(null);
  }

  function openEditSheet(language: Language) {
    if (saving.current) return;
    setSelectedLanguageId(language.id);
    setSheetMode("edit");
    setSheetOpen(true);
    setFormError(null);
    setFeedback(null);
  }

  function editSelectedLanguage() {
    if (saving.current || !selectedLanguage) {
      return;
    }
    setSheetMode("edit");
  }

  function handleSheetOpenChange(open: boolean) {
    if (saving.current) return;
    setSheetOpen(open);
    if (!open) {
      setSelectedLanguageId(null);
      setFormError(null);
    }
  }

  async function handleToggleStatus(language: Language) {
    if (saving.current || isLoading) return;
    let nextStatus: LanguageStatus = LANGUAGE_STATUS.SUPPORTED;
    let nextFeedback = "Language support enabled for new content.";
    if (language.language_status === LANGUAGE_STATUS.SUPPORTED) {
      nextStatus = LANGUAGE_STATUS.UNSUPPORTED;
      nextFeedback = "Language support paused; historical data was preserved.";
    }

    saving.current = true;
    setSaving(true);
    setFeedback(null);
    setErrorMessage(null);
    try {
      const result = await updateLanguageAction(language.id, { language_status: nextStatus });
      if (result.data === null) {
        setErrorMessage(result.error);
        return;
      }
      replaceLanguage(result.data);
      setFeedback(nextFeedback);
    } catch {
      setErrorMessage("Unable to update language.");
    } finally {
      saving.current = false;
      setSaving(false);
    }
  }

  async function handleSubmit(formData: FormData) {
    if (saving.current || isLoading || sheetMode === "view") return;
    const languageName = getLanguageFormValue(formData, "language_name");
    let languageCode = normalizeLanguageCode(getLanguageFormValue(formData, "language_code"));
    if (sheetMode === "edit" && selectedLanguage) {
      languageCode = selectedLanguage.language_code;
    }
    const languageStatus = parseLanguageStatus(
      getLanguageFormValue(formData, "language_status"),
    );

    if (!languageName || !languageCode) {
      setFormError("Complete all required language fields.");
      return;
    }
    if (!isValidLanguageCode(languageCode)) {
      setFormError("Language code must use 2 or 3 lowercase letters.");
      return;
    }
    if (
      hasDuplicateLanguage(
        languages,
        selectedLanguage?.id ?? null,
        languageCode,
        languageName,
      )
    ) {
      setFormError("Language code and name must be unique.");
      return;
    }

    saving.current = true;
    setSaving(true);
    setFormError(null);
    setFeedback(null);
    try {
      if (sheetMode === "create") {
        const result = await createLanguageAction({
          language_code: languageCode,
          language_name: languageName,
          language_status: languageStatus,
        });
        if (result.data === null) {
          setFormError(result.error);
          return;
        }
        const record = result.data;
        setLanguages(function add(records) {
          return [...records, record].sort(function byId(left, right) {
            return left.id.localeCompare(right.id);
          });
        });
        setFeedback("Language created successfully.");
      } else {
        if (!selectedLanguage) return;
        const result = await updateLanguageAction(selectedLanguage.id, {
          language_name: languageName,
          language_status: languageStatus,
        });
        if (result.data === null) {
          setFormError(result.error);
          return;
        }
        replaceLanguage(result.data);
        setFeedback("Language updated successfully.");
      }
      setSheetOpen(false);
      setSelectedLanguageId(null);
    } catch {
      setFormError("Unable to save language.");
    } finally {
      saving.current = false;
      setSaving(false);
    }
  }

  return {
    isLoading,
    isSaving,
    errorMessage,
    reload,
    languages,
    overviewSummary,
    selectedLanguage,
    sheetMode,
    isSheetOpen,
    formError,
    feedback,
    openCreateSheet,
    openViewSheet,
    openEditSheet,
    editSelectedLanguage,
    handleSheetOpenChange,
    handleToggleStatus,
    handleSubmit,
  };
}
