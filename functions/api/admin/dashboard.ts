import { isAdminRequest } from "../../_shared/auth";
import { databaseUnavailable, json } from "../../_shared/http";
import { serializePost, type DatabasePost } from "../../_shared/posts";
import type { PagesFunction } from "../../_shared/types";

interface DatabaseInquiry {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  subject: string | null;
  message: string;
  created_at: string;
}

interface DatabaseAppointment {
  id: number;
  name: string;
  email: string;
  phone: string;
  case_type: string;
  preferred_date: string;
  preferred_time: string;
  notes: string | null;
  status: string;
  created_at: string;
}

export const onRequestGet: PagesFunction = async ({ request, env }) => {
  if (!(await isAdminRequest(request, env))) {
    return json({ ok: false, error: "غير مصرّح." }, 401);
  }
  if (!env.DB) return databaseUnavailable();

  try {
    const [inquiries, appointments, posts] = await Promise.all([
      env.DB.prepare(
        `SELECT id, name, email, phone, subject, message, created_at
         FROM inquiries ORDER BY created_at DESC LIMIT 100`
      ).all<DatabaseInquiry>(),
      env.DB.prepare(
        `SELECT id, name, email, phone, case_type, preferred_date, preferred_time,
                notes, status, created_at
         FROM appointments ORDER BY created_at DESC LIMIT 100`
      ).all<DatabaseAppointment>(),
      env.DB.prepare(
        `SELECT id, slug, title, excerpt, category, author, read_minutes,
                published, image, content, published_at
         FROM blog_posts ORDER BY published_at DESC LIMIT 200`
      ).all<DatabasePost>(),
    ]);

    return json({
      inquiries: (inquiries.results ?? []).map((row) => ({
        id: row.id,
        name: row.name,
        email: row.email,
        phone: row.phone,
        subject: row.subject,
        message: row.message,
        createdAt: row.created_at,
      })),
      appointments: (appointments.results ?? []).map((row) => ({
        id: row.id,
        name: row.name,
        email: row.email,
        phone: row.phone,
        caseType: row.case_type,
        preferredDate: row.preferred_date,
        preferredTime: row.preferred_time,
        notes: row.notes,
        status: row.status,
        createdAt: row.created_at,
      })),
      posts: (posts.results ?? []).map((row) => serializePost(row, "ar")),
    });
  } catch (error) {
    console.error("[pages-api] failed to load admin dashboard", error);
    return json({ ok: false, error: "تعذّر تحميل بيانات لوحة الإدارة." }, 500);
  }
};
