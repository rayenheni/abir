import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const locale = /^\/(fr|en)(?:\/|$)/.exec(request.nextUrl.pathname)?.[1] ?? "ar";
  const headers = new Headers(request.headers);
  headers.set("x-site-locale", locale);
  return NextResponse.next({ request: { headers } });
}

export const config = { matcher: ["/((?!api|_next|favicon.ico|.*\\..*).*)"] };
