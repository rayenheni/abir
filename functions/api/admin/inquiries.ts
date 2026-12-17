import { isAdminRequest } from "../../_shared/auth";
import {
  databaseUnavailable,
  json,
  readJsonObject,
  sameOriginRequest,
} from "../../_shared/http";
import type { PagesFunction } from "../../_shared/types";

export const onRequestDelete: PagesFunction = async ({ request, env }) => {
  if (!sameOriginRequest(request)) return json({ ok: false }, 403);
  if (!(await isAdminRequest(request, env))) {
    return json({ ok: false, error: "غير مصرّح." }, 401);
  }
  if (!env.DB) return databaseUnavailable();

  const body = await readJsonObject(request, 4_000);
  const queryId = new URL(request.url).searchParams.get("id");
  const id = Number(body?.id ?? queryId);
  if (!Number.isSafeInteger(id) || id < 1) {
    return json({ ok: false, error: "معرّف الرسالة غير صالح." }, 400);
  }

  try {
    const result = await env.DB.prepare("DELETE FROM inquiries WHERE id = ?")
      .bind(id)
      .run();
    if (!result.meta?.changes) {
      return json({ ok: false, error: "الرسالة غير موجودة." }, 404);
    }
    return json({ ok: true });
  } catch (error) {
    console.error("[pages-api] failed to delete inquiry", error);
    return json({ ok: false, error: "تعذّر حذف الرسالة." }, 500);
  }
};
