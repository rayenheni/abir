"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { SITE } from "@/lib/content";
import { getPublishedArticles } from "@/lib/articles";
import AdminGate from "@/components/AdminGate";
import StatusButtons from "@/components/StatusButtons";
import AdminBlogComposer from "@/components/AdminBlogComposer";

type Inquiry = {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  subject: string | null;
  message: string;
  createdAt: string;
};

type Appointment = {
  id: number;
  name: string;
  email: string;
  phone: string;
  caseType: string;
  preferredDate: string;
  preferredTime: string;
  notes: string | null;
  status: string;
  createdAt: string;
};

type Post = {
  id: number;
  slug: string;
  title: string;
  category: string;
  author: string;
  published: boolean;
  publishedAt: string;
};

type Dashboard = {
  inquiries: Inquiry[];
  appointments: Appointment[];
  posts: Post[];
};

const dateFmt = new Intl.DateTimeFormat("ar-u-nu-latn", {
  dateStyle: "medium",
  timeStyle: "short",
});

const STATUS_LABEL: Record<string, string> = {
  new: "جديد",
  confirmed: "مؤكد",
  done: "منجز",
  cancelled: "ملغي",
};

type AuthState = "checking" | "unauthenticated" | "ready" | "error";

export default function AdminPage() {
  const [dashboard, setDashboard] = useState<Dashboard | null>(null);
  const [authState, setAuthState] = useState<AuthState>("checking");
  const [loadError, setLoadError] = useState("");

  const loadDashboard = useCallback(async () => {
    setLoadError("");
    try {
      const response = await fetch("/api/admin/dashboard", {
        cache: "no-store",
        credentials: "same-origin",
      });
      if (response.status === 401) {
        setAuthState("unauthenticated");
        setDashboard(null);
        return;
      }
      if (!response.ok) throw new Error("تعذّر تحميل بيانات لوحة الإدارة.");
      const data = (await response.json()) as Dashboard;
      setDashboard(data);
      setAuthState("ready");
    } catch (error) {
      setLoadError(
        error instanceof Error ? error.message : "تعذّر الاتصال بالخادم."
      );
      setAuthState("error");
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => void loadDashboard(), 0);
    return () => window.clearTimeout(timer);
  }, [loadDashboard]);

  if (authState === "checking") {
    return (
      <section className="on-dark flex min-h-screen items-center justify-center bg-wine-deep px-6 text-sm text-on-wine-faint">
        جارٍ التحقق من صلاحية الدخول…
      </section>
    );
  }
  if (authState === "unauthenticated") return <AdminGate />;
  if (authState === "error" || !dashboard) {
    return (
      <section className="on-dark flex min-h-screen flex-col items-center justify-center gap-5 bg-wine-deep px-6 text-center">
        <p className="max-w-md text-sm leading-7 text-red-200">
          {loadError || "تعذّر تحميل لوحة الإدارة."}
        </p>
        <button
          type="button"
          onClick={() => void loadDashboard()}
          className="rounded-full bg-gold px-6 py-3 text-sm font-bold text-wine-deep"
        >
          إعادة المحاولة
        </button>
      </section>
    );
  }

  const allInquiries = dashboard.inquiries;
  const allAppointments = dashboard.appointments;
  const allPosts: Post[] = [
    ...getPublishedArticles("ar").map((post) => ({
      id: -post.id,
      slug: post.slug,
      title: post.title,
      category: post.category,
      author: post.author,
      published: true,
      publishedAt: String(post.publishedAt),
    })),
    ...dashboard.posts,
  ];
  const pending = allAppointments.filter(
    (appointment) =>
      appointment.status === "new" || appointment.status === "confirmed"
  ).length;

  return (
    <div className="min-h-screen bg-cream">
      {/* top bar */}
      <header className="sticky top-0 z-40 border-b border-ink/10 bg-wine-deep text-on-wine">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-4 px-[clamp(18px,4.2vw,56px)] py-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 font-display text-xs font-bold text-gold">
              ع.و
            </span>
            <div>
              <p className="text-sm font-bold">لوحة إدارة المكتب</p>
              <p className="text-[10px] text-on-wine-faint">
                {SITE.firmNameAr}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/blog"
              className="rounded-full border border-gold/35 px-4 py-2 text-xs font-semibold text-gold-soft transition-colors hover:border-gold hover:text-gold"
            >
              معاينة المدوّنة
            </Link>
            <Link
              href="/"
              className="rounded-full border border-on-wine/25 px-5 py-2 text-xs font-semibold text-on-wine transition-colors hover:border-gold hover:text-gold"
            >
              ← العودة للموقع
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1360px] px-[clamp(18px,4.2vw,56px)] py-10">
        {/* stats */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "رسائل واستفسارات واردة", value: allInquiries.length },
            { label: "إجمالي طلبات الحجز", value: allAppointments.length },
            { label: "مواعيد قيد المتابعة", value: pending },
            {
              label: "قراءات قانونية منشورة",
              value: allPosts.filter((p) => p.published).length,
            },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border border-ink/10 bg-white/80 p-6 shadow-[var(--shadow-card)]"
            >
              <p className="numeral font-display text-3xl font-bold text-gold-deep">
                {s.value}
              </p>
              <p className="mt-2 text-xs font-semibold text-ink-soft">
                {s.label}
              </p>
            </div>
          ))}
        </div>

        {/* appointments */}
        <section className="mt-12">
          <h2 className="mb-5 text-lg font-bold text-wine">
            طلبات حجز المواعيد
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-ink/10 bg-white/80 shadow-[var(--shadow-card)]">
            <table className="w-full min-w-[860px] text-right text-sm">
              <thead>
                <tr className="border-b border-ink/10 bg-beige/70 text-[11px] font-bold text-ink-soft">
                  <th className="px-5 py-4">الموكل</th>
                  <th className="px-5 py-4">مجال الاختصاص</th>
                  <th className="px-5 py-4">الموعد المفضل</th>
                  <th className="px-5 py-4">ملاحظات</th>
                  <th className="px-5 py-4">الحالة</th>
                  <th className="px-5 py-4">تحديث الحالة</th>
                </tr>
              </thead>
              <tbody>
                {allAppointments.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-5 py-10 text-center text-ink-faint"
                    >
                      لا توجد طلبات حجز بعد.
                    </td>
                  </tr>
                )}
                {allAppointments.map((a) => (
                  <tr
                    key={a.id}
                    className="border-b border-ink/5 align-top last:border-0"
                  >
                    <td className="px-5 py-4">
                      <p className="font-bold text-wine">{a.name}</p>
                      <p
                        dir="ltr"
                        className="numeral text-right text-[11px] text-ink-faint"
                      >
                        {a.phone}
                      </p>
                      <p dir="ltr" className="text-right text-[11px] text-ink-faint">
                        {a.email}
                      </p>
                    </td>
                    <td className="px-5 py-4 text-xs font-medium text-ink-soft">
                      {a.caseType}
                    </td>
                    <td className="numeral px-5 py-4 text-xs text-ink-soft">
                      {a.preferredDate} — {a.preferredTime}
                    </td>
                    <td className="max-w-[240px] px-5 py-4 text-xs leading-6 text-ink-soft">
                      {a.notes ?? "—"}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-[10px] font-bold ${
                          a.status === "new"
                            ? "bg-sky-100 text-sky-700"
                            : a.status === "confirmed"
                              ? "bg-emerald-100 text-emerald-700"
                              : a.status === "done"
                                ? "bg-gold/20 text-gold-deep"
                                : "bg-red-100 text-red-600"
                        }`}
                      >
                        {STATUS_LABEL[a.status] ?? a.status}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <StatusButtons id={a.id} current={a.status} onUpdated={loadDashboard} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* inquiries */}
        <section className="mt-12">
          <h2 className="mb-5 text-lg font-bold text-wine">
            رسائل واستفسارات التواصل
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-ink/10 bg-white/80 shadow-[var(--shadow-card)]">
            <table className="w-full min-w-[760px] text-right text-sm">
              <thead>
                <tr className="border-b border-ink/10 bg-beige/70 text-[11px] font-bold text-ink-soft">
                  <th className="px-5 py-4">المرسل</th>
                  <th className="px-5 py-4">الموضوع</th>
                  <th className="px-5 py-4">التفاصيل</th>
                  <th className="px-5 py-4">التاريخ</th>
                </tr>
              </thead>
              <tbody>
                {allInquiries.length === 0 && (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-5 py-10 text-center text-ink-faint"
                    >
                      لا توجد رسائل بعد.
                    </td>
                  </tr>
                )}
                {allInquiries.map((q) => (
                  <tr
                    key={q.id}
                    className="border-b border-ink/5 align-top last:border-0"
                  >
                    <td className="px-5 py-4">
                      <p className="font-bold text-wine">{q.name}</p>
                      <p dir="ltr" className="text-right text-[11px] text-ink-faint">
                        {q.email}
                      </p>
                      {q.phone && (
                        <p
                          dir="ltr"
                          className="numeral text-right text-[11px] text-ink-faint"
                        >
                          {q.phone}
                        </p>
                      )}
                    </td>
                    <td className="px-5 py-4 text-xs font-medium text-ink-soft">
                      {q.subject ?? "—"}
                    </td>
                    <td className="max-w-[380px] px-5 py-4 text-xs leading-6 text-ink-soft">
                      {q.message.length > 300
                        ? `${q.message.slice(0, 300)}…`
                        : q.message}
                    </td>
                    <td className="numeral whitespace-nowrap px-5 py-4 text-[11px] text-ink-faint">
                      {dateFmt.format(new Date(q.createdAt))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* blog overview + composer */}
        <section className="mt-12 pb-16">
          <AdminBlogComposer onCreated={loadDashboard} />
          <div className="overflow-x-auto rounded-2xl border border-ink/10 bg-white/80 shadow-[var(--shadow-card)]">
            <table className="w-full min-w-[680px] text-right text-sm">
              <thead>
                <tr className="border-b border-ink/10 bg-beige/70 text-[11px] font-bold text-ink-soft">
                  <th className="px-5 py-4">العنوان</th>
                  <th className="px-5 py-4">التصنيف</th>
                  <th className="px-5 py-4">الكاتبة</th>
                  <th className="px-5 py-4">الحالة</th>
                  <th className="px-5 py-4">تاريخ النشر</th>
                </tr>
              </thead>
              <tbody>
                {allPosts.map((p) => (
                  <tr
                    key={p.id}
                    className="border-b border-ink/5 last:border-0"
                  >
                    <td className="px-5 py-4 text-xs font-semibold text-wine">
                      <Link
                        href={`/blog/read?slug=${encodeURIComponent(p.slug)}`}
                        className="hover:text-gold-deep hover:underline"
                      >
                        {p.title}
                      </Link>
                    </td>
                    <td className="px-5 py-4 text-xs text-ink-soft">
                      {p.category}
                    </td>
                    <td className="px-5 py-4 text-xs text-ink-soft">
                      {p.author}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-[10px] font-bold ${
                          p.published
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-ink/10 text-ink-soft"
                        }`}
                      >
                        {p.published ? "منشور" : "مسودة"}
                      </span>
                    </td>
                    <td className="numeral whitespace-nowrap px-5 py-4 text-[11px] text-ink-faint">
                      {dateFmt.format(new Date(p.publishedAt))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
