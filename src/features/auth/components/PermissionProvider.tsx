"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import type { PermissionGrant } from "../types/auth.types";
import { hasPermission } from "../utils/permission.utils";

type PermissionContextValue = {
  permissions: readonly PermissionGrant[];
  can: (functionName: string, actionName: string) => boolean;
};

const PermissionContext = createContext<PermissionContextValue | null>(null);

export function PermissionProvider({
  children,
  permissions,
}: {
  children: ReactNode;
  permissions: readonly PermissionGrant[];
}) {
  const value = useMemo(function createPermissionValue() {
    return {
      permissions,
      can(functionName: string, actionName: string) {
        return hasPermission(permissions, functionName, actionName);
      },
    };
  }, [permissions]);

  return (
    <PermissionContext.Provider value={value}>
      {children}
    </PermissionContext.Provider>
  );
}

export function usePermissions() {
  const context = useContext(PermissionContext);
  if (!context) {
    throw new Error("usePermissions must be used within PermissionProvider");
  }
  return context;
}
