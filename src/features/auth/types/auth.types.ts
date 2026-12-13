export type AuthFormProps = {
  defaultEmail?: string;
  defaultPassword?: string;
};

export type AuthFormValues = {
  email: string;
  password: string;
};

export type AuthCopy = {
  title: string;
  subtitle: string;
  action: string;
};

export type LoginState = {
  error: string;
};

export type AuthNotification = {
  message: string;
  tone: "error" | "info";
};

export type AuthenticatedUser = {
  id: string;
  role_id: string;
  email: string;
  full_name: string;
  user_status: "ACTIVE" | "INACTIVE";
  created_at: string;
  last_updated_at: string;
  last_login_at: string | null;
  permissions: PermissionGrant[];
};

export type PermissionGrant = {
  function_name: string;
  action_name: string;
};
