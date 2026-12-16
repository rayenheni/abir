import type { PagesEnv } from "./types";

export const ADMIN_COOKIE = "aw_admin";
const SESSION_SECONDS = 60 * 60 * 8;
const encoder = new TextEncoder();

function base64Url(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}

async function sign(value: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(value));
  return base64Url(new Uint8Array(signature));
}

async function hash(value: string): Promise<Uint8Array> {
  return new Uint8Array(await crypto.subtle.digest("SHA-256", encoder.encode(value)));
}

async function constantTimeEqual(left: string, right: string): Promise<boolean> {
  const [a, b] = await Promise.all([hash(left), hash(right)]);
  let difference = 0;
  for (let index = 0; index < a.length; index += 1) {
    difference |= a[index] ^ b[index];
  }
  return difference === 0;
}

function sessionSecret(env: PagesEnv): string | null {
  return env.ADMIN_SESSION_SECRET || env.ADMIN_PASSWORD || null;
}

export async function passwordMatches(
  submitted: string,
  env: PagesEnv
): Promise<boolean> {
  const configured = env.ADMIN_PASSWORD;
  if (!configured || configured.length < 12) return false;
  return constantTimeEqual(submitted, configured);
}

export async function createSessionCookie(
  request: Request,
  env: PagesEnv
): Promise<string | null> {
  const secret = sessionSecret(env);
  if (!secret) return null;
  const expiresAt = Math.floor(Date.now() / 1000) + SESSION_SECONDS;
  const payload = expiresAt.toString(36);
  const signature = await sign(`aw_admin:${payload}`, secret);
  const secure = new URL(request.url).protocol === "https:" ? "; Secure" : "";
  return `${ADMIN_COOKIE}=${payload}.${signature}; Path=/; Max-Age=${SESSION_SECONDS}; HttpOnly; SameSite=Lax${secure}`;
}

function cookieValue(request: Request, name: string): string | null {
  const cookieHeader = request.headers.get("Cookie") ?? "";
  for (const pair of cookieHeader.split(";")) {
    const separator = pair.indexOf("=");
    if (separator < 0) continue;
    if (pair.slice(0, separator).trim() === name) {
      return pair.slice(separator + 1).trim();
    }
  }
  return null;
}

export async function isAdminRequest(
  request: Request,
  env: PagesEnv
): Promise<boolean> {
  const secret = sessionSecret(env);
  if (!secret) return false;
  const value = cookieValue(request, ADMIN_COOKIE);
  if (!value) return false;
  const separator = value.indexOf(".");
  if (separator < 1) return false;
  const payload = value.slice(0, separator);
  const suppliedSignature = value.slice(separator + 1);
  const expiresAt = Number.parseInt(payload, 36);
  if (!Number.isFinite(expiresAt) || expiresAt <= Math.floor(Date.now() / 1000)) {
    return false;
  }
  const expectedSignature = await sign(`aw_admin:${payload}`, secret);
  return constantTimeEqual(suppliedSignature, expectedSignature);
}

export function clearSessionCookie(request: Request): string {
  const secure = new URL(request.url).protocol === "https:" ? "; Secure" : "";
  return `${ADMIN_COOKIE}=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax${secure}`;
}
