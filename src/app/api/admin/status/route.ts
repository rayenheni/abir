import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { appointments } from "@/db/schema";
import { ADMIN_COOKIE, isAdminToken } from "@/lib/admin";

export const dynamic = "force-dynamic";

const STATUSES = ["new", "confirmed", "done", "cancelled"] as const;

export async function PATCH(req: NextRequest) {
  const store = await cookies();
  if (!isAdminToken(store.get(ADMIN_COOKIE)?.value)) {
    return NextResponse.json({ ok: false, error: "غير مصرّح." }, { status: 401 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const id = Number(body.id);
  const status = String(body.status ?? "");
  if (!Number.isInteger(id) || !(STATUSES as readonly string[]).includes(status)) {
    return NextResponse.json({ ok: false, error: "طلب غير صالح." }, { status: 400 });
  }

  try {
    await db
      .update(appointments)
      .set({ status })
      .where(eq(appointments.id, id));
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}