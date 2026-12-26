"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import { EVENTS_2027, EVENT_CATEGORIES, MONTHS_2027 } from "@/data/events";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function EventExplorer() {
  const [cat, setCat] = useState("All");
  const [month, setMonth] = useState("All");
  const filtered = useMemo(() => EVENTS_2027.filter((e) => (cat === "All" || e.category === cat) && (month === "All" || e.month === month)), [cat, month]);

  return (
    <div>
      <div className="card p-4 sm:p-5 flex flex-col gap-4 lg:flex-row lg:items-center">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {["All", ...EVENT_CATEGORIES].map((c) => (
            <button key={c} type="button" onClick={() => setCat(c)} aria-pressed={cat === c}
              className={cn("rounded-full px-3.5 py-2 text-xs font-bold transition-colors", cat === c ? "bg-navy text-gold" : "bg-sky-light text-royal hover:bg-navy hover:text-white")}>{c}</button>
          ))}
        </div>
        <label className="lg:ml-auto shrink-0">
          <span className="sr-only">Filter by month</span>
          <select value={month} onChange={(e) => setMonth(e.target.value)} className="field !py-2.5 !w-auto text-sm" aria-label="Filter by month">
            <option>All</option>
            {MONTHS_2027.map((m) => <option key={m}>{m}</option>)}
          </select>
        </label>
      </div>
      <p className="mt-4 text-xs text-slate-500" role="status">Showing {filtered.length} of {EVENTS_2027.length} events in the 2027 Mission Council calendar.</p>

      {filtered.length === 0 ? (
        <div className="card mt-6 p-10 text-center"><p className="font-display text-xl font-bold text-navy">No events match</p><p className="mt-2 text-sm text-slate-600">Try another category or month.</p></div>
      ) : (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((e, i) => (
            <Reveal key={e.slug} delay={(i % 3) * 0.05}>
              <Link href={`/events/${e.slug}`} className={cn("card card-hover block p-6 h-full", e.anniversary && "!bg-navy text-white border-navy")}>
                <span className={cn("inline-block rounded-full px-3 py-1 text-[11px] font-bold tracking-wide uppercase", e.anniversary ? "bg-gold text-navy" : "bg-sky-light text-royal")}>{e.category}</span>
                <span className={`font-display mt-3.5 block text-lg font-bold leading-snug ${e.anniversary ? "text-white" : "text-navy"}`}>{e.title}</span>
                <span className={`mt-3 flex items-center gap-1.5 text-sm ${e.anniversary ? "text-sky-100/90" : "text-slate-600"}`}><Clock className="h-4 w-4 text-gold-dark shrink-0" />{e.dateLabel}</span>
                <span className={`mt-1.5 flex items-center gap-1.5 text-sm ${e.anniversary ? "text-sky-100/90" : "text-slate-600"}`}><MapPin className="h-4 w-4 text-gold-dark shrink-0" />{e.venue}</span>
                <span className={cn("mt-4 inline-flex items-center gap-1.5 text-sm font-bold", e.anniversary ? "text-gold" : "text-royal")}>Event details <ArrowRight className="h-4 w-4" /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
