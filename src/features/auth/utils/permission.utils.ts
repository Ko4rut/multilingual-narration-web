import type { PermissionGrant } from "../types/auth.types";

export function hasPermission(
  permissions: readonly PermissionGrant[],
  functionName: string,
  actionName: string,
) {
  return permissions.some(function matchesPermission(permission) {
    return (
      permission.function_name === functionName &&
      permission.action_name === actionName
    );
  });
}
