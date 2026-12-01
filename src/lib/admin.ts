import { createHash } from "crypto";

export const ADMIN_COOKIE = "aw_admin";

export function adminPassword(): string {
  return process.env.ADMIN_PASSWORD ?? "abirwaer2026";
}

export function adminToken(password: string): string {
  return createHash("sha256").update(`${password}::abir-waer-salt`).digest("hex");
}

export function isAdminToken(value: string | undefined | null): boolean {
  if (!value) return false;
  return value === adminToken(adminPassword());
}