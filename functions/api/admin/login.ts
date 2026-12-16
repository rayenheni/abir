import {
  clearSessionCookie,
  createSessionCookie,
  passwordMatches,
} from "../../_shared/auth";
import { json, readJsonObject, sameOriginRequest } from "../../_shared/http";
import type { PagesFunction } from "../../_shared/types";

export const onRequestPost: PagesFunction = async ({ request, env }) => {
  if (!sameOriginRequest(request)) {
    return json({ ok: false, error: "طلب غير صالح." }, 403);
  }
  if (!env.ADMIN_PASSWORD || env.ADMIN_PASSWORD.length < 12) {
    return json(
      {
        ok: false,
        error: "لم تُضبط كلمة مرور الإدارة. أضف ADMIN_PASSWORD (12 حرفًا على الأقل) في إعدادات Pages.",
      },
      503
    );
  }

  const body = await readJsonObject(request, 4_000);
  if (!body) return json({ ok: false }, 400);

  const password = typeof body.password === "string" ? body.password : "";
  if (!(await passwordMatches(password, env))) {
    return json({ ok: false, error: "كلمة المرور غير صحيحة." }, 401);
  }

  const cookie = await createSessionCookie(request, env);
  if (!cookie) return json({ ok: false }, 503);
  return json({ ok: true }, 200, { "Set-Cookie": cookie });
};

export const onRequestDelete: PagesFunction = async ({ request }) => {
  return json({ ok: true }, 200, { "Set-Cookie": clearSessionCookie(request) });
};
