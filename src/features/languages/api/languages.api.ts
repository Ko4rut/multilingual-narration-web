import { api, bearerAuthorization } from "@/service/api";
import type { Language, LanguageCreatePayload, LanguageUpdatePayload } from "../types/language.types";

export async function getLanguages(token: string): Promise<Language[]> {
  const response = await api.get<Language[]>("/admin/catalog/languages", {
    headers: bearerAuthorization(token),
  });
  return response.data;
}

export async function createLanguage(token: string, payload: LanguageCreatePayload): Promise<Language> {
  const response = await api.post<Language>("/admin/catalog/languages", payload, {
    headers: bearerAuthorization(token),
  });
  return response.data;
}

export async function updateLanguage(token: string, id: string, payload: LanguageUpdatePayload): Promise<Language> {
  const response = await api.patch<Language>(
    "/admin/catalog/languages/" + encodeURIComponent(id),
    payload,
    { headers: bearerAuthorization(token) },
  );
  return response.data;
}
