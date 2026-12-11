import type { Metadata } from "next";
import styles from "./localized.module.css";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { localized, type WesternLocale } from "@/lib/locales";
import { SITE, PRACTICE_AREAS } from "@/lib/content";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import LocalizedForm from "@/components/LocalizedForm";
import OfficeMap from "@/components/OfficeMap";
import LegalIcon from "@/components/LegalIcon";
import portrait from "@/assets/lawyer-portrait.jpg";
import cabinet from "@/assets/hero-cabinet-soft.jpg";

type Props = { params: Promise<{ locale: string; path?: string[] }> };
const paths = ["", "about", "services", "blog", "contact", "booking"];
async function route(params: Props['params']) {
  const p = await params;
  if (!(p.locale === 'fr' || p.locale === 'en') || !paths.includes((p.path ?? []).join('/'))) notFound();
  return { locale: p.locale as WesternLocale, page: (p.path ?? []).join('/') };
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, page } = await route(params); const t = localized[locale];
  const suffix = page ? `/${page}` : '';
  const title = page === 'booking' ? t.booking : t.nav[['','about','services','blog','contact'].indexOf(page)];
  return { title: { absolute: `${title} | ${t.firm}` }, description: t.about, alternates: { canonical: `/${locale}${suffix}`, languages: { ar: suffix || '/', fr: `/fr${suffix}`, en: `/en${suffix}` } }, openGraph: { locale: locale === 'fr' ? 'fr_FR' : 'en_GB', title: `${title} | ${t.firm}`, description: t.about } };
}
export default async function LocalizedPage({ params }: Props) {
  const { locale, page } = await route(params); const t = localized[locale];
  const href = (path = '') => `/${locale}${path ? `/${path}` : ''}`;
  const navPaths = ['', 'about', 'services', 'blog', 'contact'];
  const services = <div className="localized-services-grid">{t.areas.map((name, i) => <article id={PRACTICE_AREAS[i].id} key={name} className="localized-service-card scroll-mt-28 rounded-2xl border border-ink/10 bg-white/70 p-7"><LegalIcon name={PRACTICE_AREAS[i].icon} className="h-7 w-7 text-gold-deep" /><h2 className="mt-5 text-xl font-semibold text-wine">{name}</h2><p className="mt-3 text-sm leading-7 text-ink-soft">{t.descriptions[i]}</p><Link className="mt-5 inline-block text-sm font-semibold text-gold-deep" href={href('booking')}>{t.booking} →</Link></article>)}</div>;
  return <div lang={locale} dir="ltr" className={`${styles.page} western-site`}>
    <a href="#localized-main" className="sr-only focus:not-sr-only">{t.skip}</a>
    <header className="localized-header relative z-50 border-b border-gold/20 bg-wine-deep text-on-wine"><div className="localized-header-inner"><Link className="localized-brand" href={href()}><span className="localized-brand-mark" aria-hidden="true"><LegalIcon name="scales" className="h-7 w-7" /></span><span><strong className="block text-xl">{t.firm}</strong><span className="text-xs text-gold-soft">{t.subtitle}</span></span></Link><nav aria-label={locale === 'fr' ? 'Navigation principale' : 'Main navigation'} className="localized-main-nav">{t.nav.map((name, i) => <Link key={name} href={href(navPaths[i])} aria-current={page === navPaths[i] ? 'page' : undefined} className={page === navPaths[i] ? 'text-gold' : 'hover:text-gold'}>{name}</Link>)}</nav><div className="localized-header-actions"><LanguageSwitcher /><Link href={href('booking')} className="localized-booking-link rounded-sm bg-gold px-5 py-3 text-sm font-semibold text-wine-deep">{t.booking}</Link></div></div></header>
    <main id="localized-main">
      {!page ? <>
        <section className="home-hero on-dark relative overflow-hidden bg-wine-deep"><div className="hero-backdrop absolute inset-0" style={{backgroundImage:`url(${cabinet.src})`}} aria-hidden="true" /><div className="hero-veil absolute inset-0" aria-hidden="true" /><div className="localized-hero-layout"><div className="hero-copy"><p className="text-sm font-medium text-gold-soft">{t.since}</p><h1 className="hero-title mt-6"><span className="hero-headline-line block">{t.headline[0]}</span><span className="hero-headline-line hero-headline-line-second mt-2 block">{t.headline[1]}</span></h1><p className="hero-description mt-6 max-w-xl text-base leading-8">{t.intro} <mark className="hero-copy-highlight">{t.highlight}</mark></p><div className="localized-hero-actions mt-8 flex flex-wrap gap-4"><Link href={href('booking')} className="rounded-sm bg-gold px-6 py-4 text-sm font-semibold text-wine-deep">{t.booking}</Link><Link href={href('services')} className="rounded-sm border border-gold/50 px-6 py-4 text-sm text-on-wine">{t.explore}</Link></div></div><div className="localized-hero-portrait hero-portrait rise relative"><div className="relative overflow-hidden"><Image src={portrait} alt={t.firm} preload sizes="(min-width:1024px) 460px, 90vw" className="aspect-[4/5] w-full object-cover object-top" /><div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-wine-deep to-transparent p-7 pt-20"><p className="text-xl font-bold text-on-wine">{t.firm}</p><p className="mt-2 text-xs text-gold-soft">{t.founder}</p></div></div></div></div></section>
        <section className="localized-intro localized-container"><div><p className="section-eyebrow">{t.priority}</p><h2 className="mt-4 text-3xl leading-snug text-wine">{t.decision}</h2><p className="mt-6 text-sm leading-8 text-ink-soft">{t.about}</p></div><div className="space-y-4">{t.steps.map((step,i) => <article key={step} className="glass-panel flex gap-5 rounded-2xl p-6"><span className="text-2xl text-gold-deep">0{i+1}</span><div><h3 className="font-semibold">{step}</h3><p className="mt-2 text-sm leading-7 text-ink-soft">{t.stepText[i]}</p></div></article>)}</div></section>
        <section className="localized-container localized-services-section"><h2 className="mb-8 text-3xl text-wine">{t.services}</h2>{services}</section>
      </> : <>
        <section className="localized-page-heading on-dark bg-wine-deep px-6 py-16 text-center"><p className="text-sm text-gold-soft">{t.firm}</p><h1 className="mx-auto mt-4 max-w-4xl text-3xl leading-snug text-on-wine sm:text-4xl">{page === 'about' ? t.nav[1] : page === 'services' ? t.services : page === 'blog' ? t.blog : page === 'booking' ? t.booking : t.contact}</h1></section>
        <section className="localized-container localized-page-content">
          {page === 'about' && <div className="localized-about-grid"><Image src={portrait} alt={t.firm} sizes="(min-width:768px) 500px, 90vw" className="mx-auto max-h-[600px] w-full max-w-lg rounded-sm object-cover object-top" /><div><p className="section-eyebrow">{t.since}</p><h2 className="mt-5 text-3xl leading-snug">{t.decision}</h2><p className="mt-6 leading-8 text-ink-soft">{t.about}</p><Link href={href('booking')} className="mt-8 inline-block rounded-sm bg-gold px-6 py-4 font-semibold">{t.booking}</Link></div></div>}
          {page === 'services' && <><p className="mb-10 leading-8 text-ink-soft">{t.servicesIntro}</p>{services}</>}
          {page === 'blog' && <div className="mx-auto max-w-2xl rounded-2xl border border-gold/25 bg-white/70 p-8"><p className="leading-8">{t.blogNote}</p><Link href="/blog" hrefLang="ar" className="mt-6 inline-block text-gold-deep underline">{t.readArabic} →</Link></div>}
          {(page === 'contact' || page === 'booking') && <div className="localized-contact-grid"><div><p className="mb-7 leading-8 text-ink-soft">{t.contactIntro}</p><LocalizedForm locale={locale} booking={page === 'booking'} /></div><aside className="space-y-6"><div className="rounded-2xl bg-wine p-8 text-on-wine"><h2 className="text-xl text-gold-soft">{t.nav[4]}</h2><a className="mt-5 block" href={SITE.phoneHref}>{SITE.phone}</a><a className="mt-4 block break-all" href={`mailto:${SITE.email}`}>{SITE.email}</a><p className="mt-5 text-sm leading-7">{t.hours}</p></div><OfficeMap locale={locale} /></aside></div>}
        </section>
      </>}
    </main>
    <footer className="localized-footer border-t border-gold/20 bg-wine-deep px-6 py-12 text-on-wine"><div className="localized-footer-grid"><div><p className="text-xl font-semibold">{t.firm}</p><p className="mt-3 text-sm leading-7 text-on-wine-faint">{t.subtitle}</p></div><nav className="flex flex-col gap-3 text-sm">{t.nav.map((name,i) => <Link key={name} href={href(navPaths[i])}>{name}</Link>)}</nav><div className="space-y-4 text-sm"><a className="block" href={SITE.phoneHref}>{SITE.phone}</a><a className="block" href={`mailto:${SITE.email}`}>{SITE.email}</a><a className="block text-gold-soft" href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer">{t.directions} ↗</a><LanguageSwitcher /></div></div><p className="mx-auto mt-10 max-w-[1260px] border-t border-gold/15 pt-6 text-xs text-on-wine-faint">© {new Date().getFullYear()} {t.firm}. {t.rights}</p></footer>
  </div>;
}
