"use server";

import { isAxiosError } from "axios";
import { getAccessToken } from "@/features/auth/session";
import { getApiErrorMessage } from "@/service/api";
import { createLanguage, getLanguages, updateLanguage } from "./api/languages.api";
import type { LanguageCreatePayload, LanguageUpdatePayload } from "./types/language.types";

async function runLanguageAction<T>(operation: (token: string) => Promise<T>, fallback: string) {
  // Resolve session before the catch so Next.js redirects keep their semantics.
  const token = await getAccessToken();
  if (!token) {
    return { data: null, error: "Your API session has expired. Please sign in again." };
  }
  try {
    return { data: await operation(token), error: null };
  } catch (error) {
    if (isAxiosError(error)) {
      if (error.response?.status === 401) {
        return { data: null, error: "Your API session has expired. Please sign in again." };
      }
      if (error.response?.status === 403) {
        return { data: null, error: "You do not have permission to perform this language action." };
      }
      if (error.response?.status === 422) {
        return { data: null, error: getApiErrorMessage(error, "Invalid language data. Check the name, ISO 639-1/2 code and status.") };
      }
    }
    return { data: null, error: getApiErrorMessage(error, fallback) };
  }
}

export async function loadLanguages() {
  return runLanguageAction(getLanguages, "Unable to load languages.");
}

export async function createLanguageAction(payload: LanguageCreatePayload) {
  return runLanguageAction(function create(token) {
    return createLanguage(token, {
      language_code: payload.language_code.trim().toLowerCase(),
      language_name: payload.language_name.trim(),
      language_status: payload.language_status,
    });
  }, "Unable to create language.");
}

export async function updateLanguageAction(id: string, payload: LanguageUpdatePayload) {
  // Explicitly whitelist PATCH fields; language_code cannot be changed.
  return runLanguageAction(function update(token) {
    const changes: LanguageUpdatePayload = {};
    if (payload.language_name !== undefined) {
      changes.language_name = payload.language_name.trim();
    }
    if (payload.language_status !== undefined) {
      changes.language_status = payload.language_status;
    }
    return updateLanguage(token, id, changes);
  }, "Unable to update language.");
}
