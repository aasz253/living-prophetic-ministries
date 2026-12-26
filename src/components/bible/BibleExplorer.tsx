"use client";
import { useMemo, useState } from "react";
import { BookOpen, Heart, Info, Send } from "lucide-react";
import { VERSES, VERSE_CATEGORIES, PRAYER_TOPICS } from "@/data/scriptures";
import { ShareVerse } from "@/components/home/HomeBits";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function BibleExplorer({ daily }: { daily: typeof VERSES[number] }) {
  const [cat, setCat] = useState("All");
  const [sent, setSent] = useState(false);
  const verses = useMemo(() => VERSES.filter((v) => cat === "All" || v.category === cat), [cat]);

  return (
    <div className="space-y-14">
      {/* Daily scripture */}
      <Reveal>
        <article className="relative overflow-hidden rounded-3xl bg-navy text-white p-8 sm:p-12 text-center shadow-lift">
          <div className="absolute inset-0 pattern-dots opacity-40" />
          <div className="relative">
            <BookOpen className="mx-auto h-9 w-9 text-gold" />
            <p className="mt-4 text-[11px] font-bold tracking-[0.3em] uppercase text-gold">Scripture of the Day</p>
            <blockquote className="font-display mx-auto mt-5 max-w-2xl text-2xl sm:text-4xl font-semibold leading-snug">“{daily.text}”</blockquote>
            <p className="mt-4 font-bold text-gold">{daily.reference}</p>
            <p className="mx-auto mt-4 max-w-xl text-sky-100/90 leading-relaxed">{daily.reflection}</p>
            <div className="mt-7 flex justify-center"><ShareVerse text={daily.text} reference={daily.reference} /></div>
          </div>
        </article>
      </Reveal>

      {/* Verse categories */}
      <section>
        <Reveal className="text-center max-w-2xl mx-auto">
          <h2 className="font-display text-3xl font-bold text-navy">Bible Verses for Every Season</h2>
          <span className="gold-rule gold-rule-center block mt-4 mb-4" />
          <p className="text-slate-600">Accurate Scripture (KJV) with a short reflection — filter by theme.</p>
        </Reveal>
        <div className="mt-8 flex flex-wrap justify-center gap-2" role="group" aria-label="Verse categories">
          {["All", ...VERSE_CATEGORIES].map((c) => (
            <button key={c} type="button" onClick={() => setCat(c)} aria-pressed={cat === c}
              className={cn("rounded-full px-4 py-2 text-sm font-bold transition-colors", cat === c ? "bg-navy text-gold" : "bg-sky-light text-royal hover:bg-royal hover:text-white")}>{c}</button>
          ))}
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {verses.map((v, i) => (
            <Reveal key={v.reference + i} delay={(i % 2) * 0.06}>
              <article className="card card-hover p-6 sm:p-7 h-full">
                <span className="rounded-full bg-sky-light px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-royal">{v.category}</span>
                <blockquote className="font-display mt-4 text-lg leading-relaxed text-navy">“{v.text}”</blockquote>
                <p className="mt-2 text-sm font-bold text-gold-dark">{v.reference}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600"><Heart className="inline h-4 w-4 text-lpm-red mr-1 -mt-0.5" aria-hidden />{v.reflection}</p>
                <div className="mt-5"><ShareVerse text={v.text} reference={v.reference} /></div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Prayer resources + form */}
      <section className="grid gap-8 lg:grid-cols-2">
        <Reveal>
          <div className="card p-7 sm:p-8 h-full">
            <h2 className="font-display text-2xl font-bold text-navy">Prayer Guidance & Topics</h2>
            <span className="gold-rule block mt-3 mb-5" />
            <p className="text-sm leading-relaxed text-slate-600">Prayer is the heartbeat of this ministry. Pray honestly, pray Scripture back to God, pray with fellow believers, and persevere — “Pray without ceasing” (1 Thessalonians 5:17 KJV).</p>
            <h3 className="mt-6 font-bold text-navy text-sm tracking-wide uppercase">We pray about</h3>
            <ul className="mt-3 grid sm:grid-cols-2 gap-2.5">
              {PRAYER_TOPICS.map((t) => <li key={t} className="flex gap-2 text-sm text-slate-600"><span className="mt-1.5 h-2 w-2 rounded-full bg-gold shrink-0" />{t}</li>)}
            </ul>
            <p className="mt-6 text-sm text-slate-600"><strong className="text-navy">Intercession & meetings:</strong> Special Prayers are held at Nakome Headquarters during the year (e.g. 3 January & 29 May 2027) and prayer meetings continue in every local church. Schedules per branch are awaiting confirmation.</p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="rounded-3xl bg-navy text-white p-7 sm:p-8 h-full shadow-lift relative overflow-hidden">
            <div className="absolute inset-0 pattern-dots opacity-30" />
            <div className="relative">
              <h2 className="font-display text-2xl font-bold">Request Prayer</h2>
              <p className="mt-2 text-sm text-sky-100/90">Share a prayer request with the ministry intercession team.</p>
              <div className="mt-4 flex gap-2 rounded-xl border border-gold/60 bg-gold/15 px-4 py-3 text-xs text-gold-light">
                <Info className="h-4 w-4 shrink-0 mt-0.5" aria-hidden />
                <span><strong>Frontend preview:</strong> this form is not yet connected to LPM&apos;s communication system, so requests are <strong>not sent or stored</strong>. It will become available once connected. For urgent prayer, please contact your branch pastor or headquarters.</span>
              </div>
              {sent ? (
                <p className="mt-6 rounded-2xl bg-white/10 border border-white/20 p-5 text-center font-display text-lg" role="status">Thank you. This preview form did not transmit your request — please contact the ministry directly until the prayer system is connected. We are standing with you in prayer.</p>
              ) : (
                <form className="mt-6 space-y-4" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div><label htmlFor="p-name" className="label !text-white">Name (optional)</label><input id="p-name" className="field" placeholder="Your name" autoComplete="name" /></div>
                    <div><label htmlFor="p-contact" className="label !text-white">Email or phone (optional)</label><input id="p-contact" className="field" placeholder="So we can reply" autoComplete="email" /></div>
                  </div>
                  <div><label htmlFor="p-cat" className="label !text-white">Prayer topic</label><select id="p-cat" className="field"><option>Family & home</option><option>Healing</option><option>Thanksgiving</option><option>Guidance</option><option>Church & leaders</option><option>Other</option></select></div>
                  <div><label htmlFor="p-req" className="label !text-white">Your prayer request *</label><textarea id="p-req" required rows={4} className="field resize-none" placeholder="Write your request here…" /></div>
                  <label className="flex items-start gap-2.5 text-xs text-sky-100/90"><input type="checkbox" required className="mt-0.5 h-4 w-4 accent-[#F5C52D]" /> I understand this preview form does not send my request, and I agree my details would only be used to respond to this prayer request once the system is connected.</label>
                  <button type="submit" className="btn btn-gold w-full"><Send className="h-4 w-4" /> Submit Prayer Request (Preview)</button>
                </form>
              )}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Reading plans */}
      <section>
        <h2 className="font-display text-center text-3xl font-bold text-navy">Bible Reading Plans</h2>
        <span className="gold-rule gold-rule-center block mt-4 mb-8" />
        <div className="grid gap-5 md:grid-cols-3">
          {[
            ["7 Days — Faith", "One verse a day on trusting God, with reflection and prayer.", ["Day 1: Hebrews 11:1", "Day 2: Philippians 4:13", "Day 3: Mark 11:22–24", "Day 4: James 1:5–6", "Day 5: Romans 10:17", "+2 days"]],
            ["7 Days — Mark 16 & the Great Commission", "Journey through the ministry's 2027 scripture.", ["Day 1: Mark 16:15", "Day 2: Matthew 28:18–20", "Day 3: Acts 1:8", "Day 4: Romans 1:16", "Day 5: 2 Timothy 4:2", "+2 days"]],
            ["30 Days — Gospels Journey", "A month through Matthew, Mark, Luke & John highlights (sample).", ["Week 1: Matthew", "Week 2: Mark", "Week 3: Luke", "Week 4: John", "Daily: 1 chapter + reflection", "Complete plan to be published"]],
          ].map(([t, d, days], i) => (
            <Reveal key={t as string} delay={i * 0.06}>
              <article className="card card-hover p-6 h-full">
                <h3 className="font-display text-lg font-bold text-navy">{t}</h3><p className="mt-1.5 text-sm text-slate-600">{d}</p>
                <ul className="mt-4 space-y-1.5 text-sm text-slate-500">{(days as string[]).map((x) => <li key={x} className="flex gap-2"><BookOpen className="h-3.5 w-3.5 mt-0.5 text-royal shrink-0" />{x}</li>)}</ul>
                <span className="pending-badge mt-5">Full plan to be published by LPM</span>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
