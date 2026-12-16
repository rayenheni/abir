import { databaseUnavailable, json } from "../_shared/http";
import type { PagesFunction } from "../_shared/types";

export const onRequestGet: PagesFunction = async ({ env }) => {
  if (!env.DB) return databaseUnavailable();
  try {
    await env.DB.prepare("SELECT 1 AS ok").first();
    return json({ ok: true });
  } catch (error) {
    console.error("[pages-api] health check failed", error);
    return json({ ok: false }, 500);
  }
};
