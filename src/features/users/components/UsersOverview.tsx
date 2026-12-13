"use client";

import { Clock3, ShieldCheck, UserCheck, UsersRound } from "lucide-react";
import {
  PageLayout,
  PageLayoutContent,
  PageLayoutHeader,
  PageLayoutOverview,
  PageLayoutStat,
} from "@/components/shared/PageLayout";
import { Button } from "@/components/ui/button";
import { usePreferences } from "@/features/preferences/hooks/use-preferences";
import { usePermissions } from "@/features/auth/components/PermissionProvider";
import { useUsers } from "../hooks/use-users";
import { UserFormSheet } from "./UserFormSheet";
import { UsersTable } from "./UsersTable";

export function UsersOverview() {
  const { t, locale } = usePreferences();
  const { can } = usePermissions();
  const canCreate = can("User Management", "create");
  const canUpdate = can("User Management", "update");
  const {
    users,
    roles,
    overviewSummary,
    selectedUser,
    sheetMode,
    isSheetOpen,
    formError,
    loadError,
    isLoading,
    openCreateSheet,
    openViewSheet,
    openEditSheet,
    editSelectedUser,
    handleSheetOpenChange,
    handleSubmit,
  } = useUsers();

  let sheetKey = "create";
  if (selectedUser) {
    sheetKey = `${sheetMode}-${selectedUser.id}`;
  }

  return (
    <PageLayout>
      {/* --- PageHeader --- */}
      <PageLayoutHeader title={t("User Management")} description={t("Manage administrator accounts, roles and access status.")}>
        {canCreate && (
          <Button
            type="button"
            onClick={openCreateSheet}
            disabled={isLoading || roles.length === 0}
          >
            {t("Add User")}
          </Button>
        )}
      </PageLayoutHeader>

      {/* --- PageOverview --- */}
      <PageLayoutOverview aria-label={t("User overview")}>
        <PageLayoutStat
          label="Total Users"
          value={overviewSummary.totalUsers.toLocaleString(locale)}
          description="Administrator accounts"
          icon={<UsersRound />}
          iconClassName="bg-info/10 text-info"
        />
        <PageLayoutStat
          label="Active"
          value={overviewSummary.activeUsers.toLocaleString(locale)}
          description={`${overviewSummary.activeRate}% ${t("of all users")}`}
          icon={<UserCheck />}
          iconClassName="bg-success/10 text-success"
        />
        <PageLayoutStat
          label="Roles Assigned"
          value={overviewSummary.assignedRoles.toLocaleString(locale)}
          description="RBAC coverage"
          icon={<ShieldCheck />}
        />
        <PageLayoutStat
          label="Online Today"
          value={overviewSummary.onlineToday.toLocaleString(locale)}
          description="Last 24 hours"
          icon={<Clock3 />}
          iconClassName="bg-info/10 text-info"
        />
      </PageLayoutOverview>

      {/* --- PageContent --- */}
      <PageLayoutContent>
        {isLoading && <p className="text-sm text-muted-foreground">{t("Loading users...")}</p>}
        {loadError && <p role="alert" className="text-sm text-destructive">{t(loadError)}</p>}
        <UsersTable
          users={users}
          roles={roles}
          onViewUser={openViewSheet}
          onEditUser={openEditSheet}
          canUpdate={canUpdate}
        />
      </PageLayoutContent>

      {/* --- Sheet --- */}
      <UserFormSheet
        key={sheetKey}
        open={isSheetOpen}
        mode={sheetMode}
        user={selectedUser}
        errorMessage={formError}
        roles={roles}
        onOpenChange={handleSheetOpenChange}
        onSubmit={handleSubmit}
        onEdit={editSelectedUser}
        canUpdate={canUpdate}
      />
    </PageLayout>
  );
}
