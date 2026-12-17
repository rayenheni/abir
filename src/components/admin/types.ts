import type { AdminLocale } from "@/components/admin/i18n";

export type AppointmentStatus = "new" | "confirmed" | "done" | "cancelled";

export type Inquiry = {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  subject: string | null;
  message: string;
  createdAt: string;
};

export type Appointment = {
  id: number;
  name: string;
  email: string;
  phone: string;
  caseType: string;
  preferredDate: string;
  preferredTime: string;
  notes: string | null;
  status: AppointmentStatus | string;
  createdAt: string;
};

export type ArticleTranslationFields = {
  title: string;
  excerpt: string;
  category: string;
  content: string;
};

export type AdminPost = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  readMinutes: number;
  published: boolean;
  deleted?: boolean;
  image: string | null;
  content: string;
  publishedAt: string;
  isCurated?: boolean;
  isOverriddenCurated?: boolean;
  translations?: {
    fr: ArticleTranslationFields;
    en: ArticleTranslationFields;
  };
};

export type AnalyticsSummary = {
  totalViews: number;
  totalUniqueVisitors: number;
  todayViews: number;
  todayUniqueVisitors: number;
  last7DaysViews: number;
  last30DaysViews: number;
  totalArticleViews: number;
};

export type DailyStat = {
  day: string;
  views: number;
  uniqueVisitors: number;
};

export type PageStat = {
  path: string;
  locale: string;
  views: number;
};

export type ArticleStat = {
  slug: string;
  totalViews: number;
  arViews: number;
  frViews: number;
  enViews: number;
  lastViewedAt: string;
};

export type AnalyticsData = {
  summary: AnalyticsSummary;
  daily: DailyStat[];
  topPages: PageStat[];
  localeBreakdown: { ar: number; fr: number; en: number };
  articleStats: ArticleStat[];
};

export type DashboardData = {
  inquiries: Inquiry[];
  appointments: Appointment[];
  posts: AdminPost[];
  analytics?: AnalyticsData;
};

export const STATUS_BADGE_CLS: Record<string, string> = {
  new: "bg-sky-100 text-sky-800 border border-sky-200",
  confirmed: "bg-emerald-100 text-emerald-800 border border-emerald-200",
  done: "bg-gold/20 text-gold-deep border border-gold/40",
  cancelled: "bg-red-100 text-red-700 border border-red-200",
};

function intlLocaleFor(locale: AdminLocale): string {
  return locale === "fr" ? "fr-FR" : locale === "en" ? "en-GB" : "ar-u-nu-latn";
}

export function formatAdminDateTime(
  value: string | Date,
  locale: AdminLocale = "ar"
): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat(intlLocaleFor(locale), {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

export function formatAdminDate(
  value: string | Date,
  locale: AdminLocale = "ar"
): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat(intlLocaleFor(locale), {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(date);
}

export function buildWhatsAppHref(phone: string | null | undefined): string | null {
  if (!phone) return null;
  const digits = phone.replace(/[^\d]/g, "");
  if (digits.length < 8) return null;
  return `https://wa.me/${digits}`;
}

export function hasTranslation(
  t: ArticleTranslationFields | undefined
): boolean {
  return Boolean(t?.title?.trim() && t?.content?.trim());
}
