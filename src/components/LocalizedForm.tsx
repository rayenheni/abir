"use client";
import { useState, type FormEvent } from "react";
import { localized, type WesternLocale } from "@/lib/locales";
export default function LocalizedForm({ locale, booking }: { locale: WesternLocale; booking: boolean }) {
  const t = localized[locale];
  const [status, setStatus] = useState("idle");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const response = await fetch(booking ? "/api/appointments" : "/api/inquiries", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error();
      setStatus("success"); form.reset();
    } catch { setStatus("error"); }
  }
  const field = "mt-2 w-full rounded-xl border border-ink/20 bg-white px-4 py-3 text-ink";
  return <form onSubmit={submit} className="space-y-5 rounded-3xl border border-ink/10 bg-white/70 p-6 sm:p-9">
    {([['name',t.name,'text'],['email',t.email,'email'],['phone',t.phone,'tel']] as const).map(([name,label,type]) => <label key={name} className="block text-sm font-medium">{label}<input className={field} name={name} type={type} required={name !== 'phone' || booking} autoComplete={name === 'name' ? 'name' : name === 'email' ? 'email' : 'tel'} maxLength={200} /></label>)}
    {booking ? <><label className="block text-sm">{t.area}<select className={field} name="caseType" required>{t.areas.map((area) => <option key={area}>{area}</option>)}</select></label><div className="grid gap-4 sm:grid-cols-2"><label className="block text-sm">{t.date}<input name="preferredDate" type="date" required min={`${new Date().getFullYear()}-${String(new Date().getMonth()+1).padStart(2,'0')}-${String(new Date().getDate()).padStart(2,'0')}`} className={field} /></label><label className="block text-sm">{t.time}<select name="preferredTime" required className={field}>{['09:30','10:30','11:30','13:00','14:00','15:00','16:00','17:00'].map((time) => <option key={time}>{time}</option>)}</select></label></div></> : <label className="block text-sm">{t.subject}<input name="subject" maxLength={300} className={field} /></label>}
    <label className="block text-sm">{t.message}<textarea name={booking ? "notes" : "message"} required={!booking} maxLength={4000} rows={5} className={field} /></label>
    <p className="text-xs leading-6 text-ink-soft">{t.privacy}</p>
    <button disabled={status === 'sending'} className="rounded-sm bg-gold px-7 py-3 font-semibold text-wine-deep disabled:opacity-50">{status === 'sending' ? t.sending : t.send}</button>
    <p role="status" aria-live="polite" className="text-sm leading-7">{status === 'success' ? t.success : status === 'error' ? t.error : ''}</p>
  </form>;
}
