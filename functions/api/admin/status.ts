import { isAdminRequest } from "../../_shared/auth";
import {
  databaseUnavailable,
  json,
  readJsonObject,
  sameOriginRequest,
} from "../../_shared/http";
import type { PagesFunction } from "../../_shared/types";

const STATUSES = new Set(["new", "confirmed", "done", "cancelled"]);

export const onRequestPatch: PagesFunction = async ({ request, env }) => {
  if (!sameOriginRequest(request)) return json({ ok: false }, 403);
  if (!(await isAdminRequest(request, env))) {
    return json({ ok: false, error: "غير مصرّح." }, 401);
  }
  if (!env.DB) return databaseUnavailable();

  const body = await readJsonObject(request, 4_000);
  if (!body) return json({ ok: false }, 400);
  const id = Number(body.id);
  const status = typeof body.status === "string" ? body.status : "";
  if (!Number.isSafeInteger(id) || id < 1 || !STATUSES.has(status)) {
    return json({ ok: false, error: "طلب غير صالح." }, 400);
  }

  try {
    await env.DB.prepare("UPDATE appointments SET status = ? WHERE id = ?")
      .bind(status, id)
      .run();
    return json({ ok: true });
  } catch (error) {
    console.error("[pages-api] failed to update appointment status", error);
    return json({ ok: false }, 500);
  }
};
