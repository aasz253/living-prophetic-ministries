import type { Metadata } from "next";
import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { PageHero, MottoDivider } from "@/components/ui/shared";
import { Reveal } from "@/components/ui/Reveal";
import { EventExplorer } from "@/components/events/EventExplorer";
import { EVENTS_2027 } from "@/data/events";
import { MINISTRY } from "@/data/ministry";

export const metadata: Metadata = { title: "Events 2027", description: "All events in The Living Prophetic Ministries 2027 Mission Council calendar — Annual Convention, 23rd Anniversary Dedication Day (10 July 2027), Youth & Women's Seminars, Mission Evangelism, Choir Competition and more." };

export default function EventsPage() {
  const anniversary = EVENTS_2027.find((e) => e.anniversary)!;
  const convention = EVENTS_2027.find((e) => e.title === "Annual Convention")!;
  return (
    <>
      <PageHero eyebrow="Events 2027" title="MINISTRY EVENTS & GATHERINGS" lead="Every gathering in the 2027 Mission Council calendar — conventions, dedications, seminars, prayer meetings, harvests and celebrations. Dates to be confirmed by LPM leadership." scripture={`${MINISTRY.scriptureText} — ${MINISTRY.scriptureRef}`}
        image="https://images.unsplash.com/photo-1475721027785-f74eccf877e2?q=80&w=2000&auto=format&fit=crop" imageAlt="Ministry gathering of people" />
      <div className="py-6"><MottoDivider /></div>
      <section className="mx-auto max-w-7xl px-5 sm:px-8 pb-16 sm:pb-24">
        <Reveal>
          <div className="grid gap-5 md:grid-cols-2 mb-8">
            {[
              { e: anniversary, label: "23rd Anniversary Dedication Day" },
              { e: convention, label: "Annual Convention" },
            ].map(({ e, label }) => (
              <Link key={e.slug} href={`/events/${e.slug}`} className="relative overflow-hidden rounded-3xl bg-navy-deep text-white p-7 sm:p-8 block shadow-lift group">
                <span className="absolute inset-0 pattern-dots opacity-40" />
                <span className="relative block">
                  <span className="text-[11px] font-bold tracking-[0.28em] uppercase text-gold">{label} • {e.dateLabel}</span>
                  <span className="font-display mt-2.5 block text-2xl sm:text-3xl font-bold">{e.title}</span>
                  <span className="mt-3 block text-sm text-sky-100/85">Venue &amp; programme to be confirmed by LPM leadership.</span>
                  <span className="mt-5 inline-flex items-center gap-1.5 font-bold text-gold group-hover:underline">View details →</span>
                </span>
              </Link>
            ))}
          </div>
        </Reveal>
        <EventExplorer />
        <p className="mt-8 text-center">
          <Link href="/calendar" className="btn btn-outline"><CalendarDays className="h-4 w-4" /> View the Annual 2027 Calendar by Month</Link>
        </p>
        <p className="mt-4 text-center text-xs text-slate-500 max-w-2xl mx-auto">Branch-specific events will appear here and on each church page once branch schedules are confirmed. All 2027 dates are as printed on the supplied Mission Council calendar and must be confirmed by the ministry before publication.</p>
      </section>
    </>
  );
}
