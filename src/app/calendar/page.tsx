import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Sparkles } from "lucide-react";
import { PageHero, MottoDivider } from "@/components/ui/shared";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { EVENTS_2027, MONTHS_2027 } from "@/data/events";
import { MINISTRY } from "@/data/ministry";

export const metadata: Metadata = { title: "2027 Mission Council Calendar", description: "The Living Prophetic Ministries Mission Council 2027 Calendar — Faith • Unity • Love • Progress, Mark 16:15. 23rd Anniversary Dedication Day 10 July 2027, Annual Convention 25–29 August and all ministry events." };

export default function CalendarPage() {
  const anniversary = EVENTS_2027.find((e) => e.anniversary)!;
  return (
    <>
      <PageHero eyebrow="Mission Council — 2027 Calendar" title="2027 CALENDAR" lead="THE LIVING PROPHETIC MINISTRIES • MISSION COUNCIL — 2027 CALENDAR" scripture={`${MINISTRY.scriptureText} — ${MINISTRY.scriptureRef}`}
        image="https://images.unsplash.com/photo-1475721027785-f74eccf877e2?q=80&w=2000&auto=format&fit=crop" imageAlt="Ministry gathering" />
      <div className="py-6"><MottoDivider /></div>

      <section className="mx-auto max-w-7xl px-5 sm:px-8 pb-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-navy-deep text-white shadow-lift">
            <div className="absolute inset-0 pattern-dots opacity-40" />
            <div className="relative grid md:grid-cols-2">
              <div className="p-8 sm:p-12">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gold text-navy"><Sparkles className="h-6 w-6" /></span>
                <p className="mt-5 text-[11px] font-bold tracking-[0.3em] uppercase text-gold">10 July 2027</p>
                <h2 className="font-display mt-2 text-3xl sm:text-5xl font-bold leading-tight">23RD ANNIVERSARY<br />DEDICATION DAY</h2>
                <p className="mt-4 text-sky-100/90 leading-relaxed text-sm sm:text-base">A day of dedication and thanksgiving for the ministry family. Official event photograph, venue and programme will be published here once confirmed by LPM leadership — nothing has been invented in advance.</p>
                <p className="mt-5 inline-block rounded-full border border-gold/50 bg-white/10 px-4 py-1.5 text-sm italic text-gold-light">{MINISTRY.scriptureRef} • {MINISTRY.motto}</p>
                <div className="mt-7"><Link href={`/events/${anniversary.slug}`} className="btn btn-gold">Anniversary Event Details <ArrowRight className="h-4 w-4" /></Link></div>
              </div>
              <div className="relative min-h-64">
                <Image src="https://images.unsplash.com/photo-1507692049790-de58290a4334?q=80&w=1600&auto=format&fit=crop" alt="Congregation worshipping — illustrative photograph. Official anniversary photograph to be supplied." fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover" />
                <span className="pending-badge absolute top-4 left-4">Official event photo awaited</span>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-10 sm:py-14">
        <SectionHeading eyebrow="Month by Month" title="THE YEAR AT A GLANCE" lead="All dates transcribed from the supplied 2027 Mission Council calendar photograph. Please confirm with the ministry before making arrangements." />
        <div className="mt-12 space-y-10">
          {MONTHS_2027.map((month, mi) => {
            const evs = EVENTS_2027.filter((e) => e.month === month);
            if (!evs.length) return null;
            return (
              <Reveal key={month}>
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy font-display text-lg font-bold text-gold">{String(mi + 1).padStart(2, "0")}</span>
                  <h3 className="font-display text-2xl font-bold text-navy uppercase tracking-wide">{month} 2027</h3>
                  <span className="h-px flex-1 bg-gradient-to-r from-gold to-transparent" />
                </div>
                <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {evs.map((e) => (
                    <Link key={e.slug} href={`/events/${e.slug}`} className={`card card-hover block p-5 ${e.anniversary ? "!bg-navy !border-navy text-white" : ""}`}>
                      <span className="flex items-center justify-between gap-2">
                        <span className={`text-xs font-bold tracking-widest uppercase ${e.anniversary ? "text-gold" : "text-royal"}`}>{e.dateLabel}</span>
                        <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${e.anniversary ? "bg-gold text-navy" : "bg-sky-light text-royal"}`}>{e.category}</span>
                      </span>
                      <span className={`font-display mt-2.5 block font-bold leading-snug ${e.anniversary ? "text-white" : "text-navy"}`}>{e.title}</span>
                      <span className={`mt-1.5 block text-xs ${e.anniversary ? "text-sky-100/85" : "text-slate-500"}`}>{e.venue}</span>
                    </Link>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>
        <Reveal className="mt-14">
          <div className="rounded-3xl bg-cream border border-gold/50 p-7 text-center">
            <CalendarDays className="mx-auto h-8 w-8 text-gold-dark" />
            <h3 className="font-display mt-3 text-xl font-bold text-navy">May God Bless Our Ministry</h3>
            <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600">FAITH • UNITY • LOVE • PROGRESS — “{MINISTRY.scriptureText}” {MINISTRY.scriptureRef}. Dates must be confirmed by the ministry before publication.</p>
          </div>
        </Reveal>
      </section>
    </>
  );
}
