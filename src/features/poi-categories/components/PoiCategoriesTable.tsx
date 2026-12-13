"use client";

import {
  DataTable,
  DataTableContent,
  DataTablePanel,
  DataTablePagination,
  DataTableSearch,
  DataTableToolbar,
} from "@/components/shared/DataTable";
import { MoreMenu } from "@/components/shared/MoreMenu";
import { usePreferences } from "@/features/preferences/hooks/use-preferences";
import { usePermissions } from "@/features/auth/components/PermissionProvider";
import type { DataTableColumn } from "@/types/shared/data-table.types";
import type { PoiCategoriesTableProps, PoiCategory } from "../types/poi-category.types";

/** Searchable master-data directory with explicit view/edit/delete actions. */
export function PoiCategoriesTable({
  categories,
  selectedCategoryId,
  onViewCategory,
  onEditCategory,
  onDeleteCategory,
}: PoiCategoriesTableProps) {
  const { t } = usePreferences();
  const { can } = usePermissions();
  const canUpdate = can("POI Management", "update");
  const canDelete = can("POI Management", "delete");
  const columns: readonly DataTableColumn<PoiCategory>[] = [
    {
      id: "category",
      header: t("POI Category"),
      searchValue: function getSearchValue(category) {
        return `${category.category_name} ${category.category_code} ${category.id}`;
      },
      cell: function renderCategory(category) {
        return (
          <div className="flex min-w-64 flex-col gap-1">
            <span className="font-medium text-foreground">
              {category.category_name}
            </span>
            <span className="font-mono text-xs text-success">{category.id}</span>
          </div>
        );
      },
    },
    {
      id: "category_code",
      header: t("Category code"),
      accessor: "category_code",
      cell: function renderCode(category) {
        return (
          <span className="font-mono text-sm font-semibold text-foreground">
            {category.category_code}
          </span>
        );
      },
    },
    {
      id: "actions",
      header: <span className="sr-only">{t("Actions")}</span>,
      headerClassName: "w-12 text-right",
      className: "w-12 text-right",
      cell: function renderActions(category) {
        let editAction: (() => void) | undefined;
        let deleteAction: (() => void) | undefined;
        if (canUpdate) {
          editAction = function editCategory() { onEditCategory(category); };
        }
        if (canDelete) {
          deleteAction = function deleteCategory() { onDeleteCategory(category); };
        }
        return (
          <MoreMenu
            onView={function viewCategory() { onViewCategory(category); }}
            onEdit={editAction}
            onDelete={deleteAction}
          />
        );
      },
    },
  ];

  return (
    <DataTable
      data={categories}
      columns={columns}
      getRowId={function getId(category) { return category.id; }}
      selectedRowId={selectedCategoryId ?? undefined}
      onRowClick={onViewCategory}
    >
      <DataTablePanel>
        <DataTableToolbar>
          <DataTableSearch placeholder="Search category name, code or ID..." />
        </DataTableToolbar>
        <DataTableContent emptyMessage="No POI categories match your search." />
        <DataTablePagination itemLabel="category records" />
      </DataTablePanel>
    </DataTable>
  );
}
