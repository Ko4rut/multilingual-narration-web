import type { FeatureFormMode } from "@/types/shared/feature-form.types";
import type { LANGUAGE_STATUS } from "../constants/language.constants";

/** Trạng thái hỗ trợ ngôn ngữ được định nghĩa trong thiết kế cơ sở dữ liệu. */
export type LanguageStatus =
  (typeof LANGUAGE_STATUS)[keyof typeof LANGUAGE_STATUS];

/** Bản ghi ngôn ngữ dùng chung cho nội dung và gói dữ liệu ngoại tuyến. */
export interface Language {
  id: string;
  language_code: string;
  language_name: string;
  language_status: LanguageStatus;
}

export type LanguageCreatePayload = Omit<Language, "id">;
export type LanguageUpdatePayload = Partial<Pick<Language, "language_name" | "language_status">>;

/** Các chỉ số tổng hợp hiển thị ở đầu trang quản lý ngôn ngữ. */
export interface LanguagesOverviewSummary {
  totalLanguages: number;
  supportedLanguages: number;
  unsupportedLanguages: number;
  isoCodeLengths: number;
}

/** Thuộc tính bảng ngôn ngữ và các hành động trên từng bản ghi. */
export interface LanguagesTableProps {
  isBusy: boolean;
  languages: readonly Language[];
  onViewLanguage: (language: Language) => void;
  onEditLanguage: (language: Language) => void;
  onToggleStatus: (language: Language) => void;
  canUpdate: boolean;
}

/** Thuộc tính Badge thể hiện trạng thái hỗ trợ ngôn ngữ. */
export interface LanguageStatusBadgeProps {
  status: LanguageStatus;
}

/** Thuộc tính Sheet dùng để thêm, xem và chỉnh sửa ngôn ngữ. */
export interface LanguageFormSheetProps {
  isSaving: boolean;
  open: boolean;
  mode: FeatureFormMode;
  language: Language | null;
  errorMessage: string | null;
  onOpenChange: (open: boolean) => void;
  onSubmit: (formData: FormData) => void;
  onEdit: () => void;
  canUpdate: boolean;
}
