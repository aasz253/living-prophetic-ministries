import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Camera } from "lucide-react";
import { PageHero, MottoDivider } from "@/components/ui/shared";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { HISTORY, ARCHIVE_IMAGES } from "@/data/history";
import { MINISTRY } from "@/data/ministry";

export const metadata: Metadata = { title: "Our History & Heritage", description: "The history and heritage of The Living Prophetic Ministries — founding, Nakome Mission Centre, church expansion, conventions and a growing photo archive. Dates awaiting official confirmation are clearly marked." };

export default function HistoryPage() {
  return (
    <>
      <PageHero eyebrow="History & Heritage" title="OUR HISTORY" lead="Preserving the story of God's faithfulness to The Living Prophetic Ministries for this and future generations. Where records are still being confirmed, we say so plainly — no dates have been invented." scripture={`${MINISTRY.scriptureText} — ${MINISTRY.scriptureRef}`}
        image="https://images.unsplash.com/photo-1490730141103-6cac27aaab94?q=80&w=2000&auto=format&fit=crop" imageAlt="Sunrise over a landscape of worship and prayer" />
      <div className="py-6"><MottoDivider /></div>

      <section className="mx-auto max-w-5xl px-5 sm:px-8 py-8 sm:py-14">
        <SectionHeading eyebrow="Timeline" title="MILESTONES OF THE MINISTRY" lead="Each entry will grow with confirmed dates, stories and photographs supplied by LPM leadership and founding elders." />
        <ol className="relative mt-14 border-l-2 border-dashed border-royal/40 ml-3 sm:ml-6 space-y-10">
          {HISTORY.map((m, i) => (
            <Reveal key={m.id} delay={0.02 * i}>
              <li className="relative pl-8 sm:pl-12">
                <span className="absolute -left-[13px] top-1 flex h-6 w-6 items-center justify-center rounded-full bg-gold ring-4 ring-gold-light font-display text-[11px] font-bold text-navy">{i + 1}</span>
                <span className="pending-badge">{m.period}</span>
                <h3 className="font-display mt-3 text-2xl font-bold text-navy">{m.title}</h3>
                <p className="mt-2.5 max-w-2xl leading-relaxed text-slate-600">{m.description}</p>
                <p className="mt-3 text-xs font-medium text-slate-500 flex items-center gap-1.5"><Camera className="h-3.5 w-3.5" /> {m.verificationNote}</p>
                {m.image && <div className="relative mt-4 h-64 overflow-hidden rounded-2xl"><Image src={m.image} alt={m.imageAlt} fill className="object-cover" /></div>}
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="relative overflow-hidden bg-navy-deep text-white py-14 sm:py-20">
        <div className="absolute inset-0 pattern-dots opacity-40" />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8 text-center">
          <Reveal>
            <p className="text-[11px] font-bold tracking-[0.3em] uppercase text-gold">10 July 2027 • As printed on the Mission Council calendar</p>
            <h2 className="font-display mt-4 text-3xl sm:text-5xl font-bold">23rd Anniversary Dedication Day</h2>
            <p className="mt-4 text-sky-100/90 leading-relaxed">A milestone celebration for the whole ministry family. Venue and programme are to be confirmed — we will document this day here with photographs for the archive.</p>
            <Link href="/calendar" className="btn btn-gold mt-7">View the 2027 Calendar</Link>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-14 sm:py-20">
        <SectionHeading eyebrow="Photo Archive" title="FROM THE MINISTRY ARCHIVE" lead="Historical photographs are being gathered from leaders, branches and members. Images below are illustrative placeholders until official archive photos are supplied." />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ARCHIVE_IMAGES.map((im, i) => (
            <Reveal key={i} delay={(i % 3) * 0.07}>
              <figure className="card card-hover overflow-hidden">
                <div className="relative h-56"><Image src={im.src} alt={im.caption} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover" /><span className="pending-badge absolute top-3 left-3">Archive photo awaited</span></div>
                <figcaption className="p-4 text-sm text-slate-600">{im.caption}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10">
          <div className="rounded-3xl border-2 border-dashed border-gold bg-gold-light p-7 text-center">
            <Camera className="mx-auto h-8 w-8 text-gold-dark" />
            <h3 className="font-display mt-3 text-xl font-bold text-navy">Help preserve our history</h3>
            <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600">If you hold photographs, programmes or records from the ministry&apos;s past — founding gatherings, Nakome&apos;s establishment, conventions or branch beginnings — please share them with headquarters so they can be preserved here for future generations.</p>
            <Link href="/contact" className="btn btn-royal mt-5 !py-2.5 text-sm">Contact the Ministry</Link>
          </div>
        </Reveal>
      </section>
      <div className="pb-10"><MottoDivider /></div>
    </>
  );
}
