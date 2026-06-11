import { cookies } from "next/headers";

export const ADMIN_COOKIE = "easymenu_admin";

export function getAdminToken(): string {
  return process.env.ADMIN_TOKEN ?? "dev-admin-token-change-me";
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  return cookieStore.get(ADMIN_COOKIE)?.value === getAdminToken();
}

export async function requireAdmin(): Promise<void> {
  if (!(await isAdminAuthenticated())) {
    throw new Error("Unauthorized");
  }
}
