import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarDays, Clock, MapPin, Sparkles, Users } from "lucide-react";
import { Breadcrumb } from "@/components/ui/shared";
import { Reveal } from "@/components/ui/Reveal";
import { EVENTS_2027, getEvent } from "@/data/events";
import { MINISTRY } from "@/data/ministry";

export function generateStaticParams() { return EVENTS_2027.map((e) => ({ slug: e.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const e = getEvent(slug);
  if (!e) return { title: "Events" };
  return { title: e.title, description: `${e.title} — ${e.dateLabel} | ${e.venue}. From the LPM 2027 Mission Council calendar. Venue and programme to be confirmed.` };
}

export default async function EventPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const event = getEvent(slug);
  if (!event) notFound();
  const related = EVENTS_2027.filter((e) => e.category === event.category && e.slug !== event.slug).slice(0, 3);
  const next = EVENTS_2027.filter((e) => e.startDate > event.startDate).slice(0, 3);

  return (
    <div className="bg-cream min-h-screen">
      <section className={event.anniversary ? "bg-navy-deep text-white relative overflow-hidden" : "bg-navy text-white relative overflow-hidden"}>
        <div className="absolute inset-0 pattern-dots opacity-40" />
        <div className="relative mx-auto max-w-5xl px-5 sm:px-8 pt-10 pb-14 text-center">
          <div className="flex justify-center"><Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Events", href: "/events" }, { label: event.title }]} /></div>
          {event.anniversary && <Sparkles className="mx-auto mt-8 h-9 w-9 text-gold" aria-hidden />}
          <p className="mt-6 text-[11px] font-bold tracking-[0.3em] uppercase text-gold">{event.dateLabel} • 2027 Mission Council Calendar</p>
          <h1 className="font-display mt-3 text-3xl sm:text-5xl font-bold leading-tight">{event.title}</h1>
          <p className="mt-4 inline-block rounded-full border border-gold/50 bg-white/10 px-4 py-1.5 text-sm italic text-gold-light">{MINISTRY.scriptureRef} — {MINISTRY.motto}</p>
          <Link href="/events" className="mt-7 inline-flex items-center gap-1.5 text-sm font-bold text-gold hover:underline"><ArrowLeft className="h-4 w-4" /> All Events</Link>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 sm:px-8 py-10 sm:py-14">
        <Reveal>
          <div className="card p-7 sm:p-9">
            <div className="grid gap-6 sm:grid-cols-3">
              <div className="flex gap-3"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-sky-light text-royal"><CalendarDays className="h-5 w-5" /></span><div><p className="text-xs font-bold tracking-widest uppercase text-slate-400">Date</p><p className="font-bold text-navy mt-0.5">{event.dateLabel}</p></div></div>
              <div className="flex gap-3"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-sky-light text-royal"><MapPin className="h-5 w-5" /></span><div><p className="text-xs font-bold tracking-widest uppercase text-slate-400">Venue</p><p className="font-bold text-navy mt-0.5">{event.venue}</p></div></div>
              <div className="flex gap-3"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-sky-light text-royal"><Users className="h-5 w-5" /></span><div><p className="text-xs font-bold tracking-widest uppercase text-slate-400">Who</p><p className="font-bold text-navy mt-0.5">{event.audience}</p></div></div>
            </div>
            <span className="gold-rule block mt-8 mb-6" />
            <p className="leading-relaxed text-slate-600">{event.description}</p>
            <p className="mt-4 text-sm text-slate-500 flex items-center gap-2"><Clock className="h-4 w-4 text-gold-dark shrink-0" /> Category: <strong className="text-navy">{event.category}</strong> • Event photography and the full programme will be published here once supplied by LPM leadership.</p>
            <p className="mt-6 rounded-xl border border-gold/60 bg-gold-light px-4 py-3 text-sm text-amber-900">Date as printed on the supplied 2027 Mission Council calendar — to be confirmed by the ministry before publication. Venue{event.venue.includes("Confirmed") || ["Nakome Headquarters", "Individual Churches"].includes(event.venue) ? "" : " and programme are"} {["Nakome Headquarters", "Individual Churches"].includes(event.venue) ? "as stated on the calendar." : "to be confirmed by LPM leadership."}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/calendar" className="btn btn-royal !py-2.5 text-sm">View Full Calendar</Link>
              <Link href="/contact" className="btn btn-outline !py-2.5 text-sm">Ask About This Event</Link>
            </div>
          </div>
        </Reveal>

        {(next.length > 0 || related.length > 0) && (
          <div className="mt-12">
            <h2 className="font-display text-2xl font-bold text-navy">{next.length > 0 ? "Coming next in 2027" : "Related events"}</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-3">
              {(next.length ? next : related).map((e, i) => (
                <Reveal key={e.slug} delay={i * 0.06}>
                  <Link href={`/events/${e.slug}`} className="card card-hover block p-5 h-full">
                    <span className="text-[11px] font-bold tracking-widest uppercase text-gold-dark">{e.dateLabel}</span>
                    <span className="font-display mt-1.5 block font-bold text-navy leading-snug">{e.title}</span>
                    <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-royal">Details <ArrowRight className="h-3.5 w-3.5" /></span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
