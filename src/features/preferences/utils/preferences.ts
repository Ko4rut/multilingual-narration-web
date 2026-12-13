import type { Locale } from "@/i18n/types";
import type { Theme } from "../types/preferences.types";

export function parseLocale(value?: string): Locale | undefined {
  if (value === "vi" || value === "en") {
    return value;
  }
  return undefined;
}

export function parseTheme(value?: string): Theme | undefined {
  if (value === "dark" || value === "light") {
    return value;
  }
  return undefined;
}

export function savePreference(
  name: "locale" | "theme",
  value: Locale | Theme,
) {
  document.cookie = `${name}=${value};path=/;max-age=31536000;SameSite=Lax`;
}
