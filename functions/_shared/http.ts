export function json(
  data: unknown,
  status = 200,
  headers: Record<string, string> = {}
): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...headers,
    },
  });
}

export async function readJsonObject(
  request: Request,
  maxBytes = 64_000
): Promise<Record<string, unknown> | null> {
  const contentLength = Number(request.headers.get("Content-Length") ?? 0);
  if (contentLength > maxBytes) return null;
  const body = await request.text();
  if (new TextEncoder().encode(body).byteLength > maxBytes) return null;
  try {
    const value: unknown = JSON.parse(body);
    if (!value || typeof value !== "object" || Array.isArray(value)) return null;
    return value as Record<string, unknown>;
  } catch {
    return null;
  }
}

export function sameOriginRequest(request: Request): boolean {
  const origin = request.headers.get("Origin");
  return !origin || origin === new URL(request.url).origin;
}

export function databaseUnavailable(): Response {
  return json(
    {
      ok: false,
      error: "قاعدة البيانات غير مهيأة بعد. أضف ربط D1 باسم DB إلى مشروع Cloudflare Pages.",
    },
    503
  );
}
