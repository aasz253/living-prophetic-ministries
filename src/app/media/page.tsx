import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Image as ImageIcon, PlayCircle } from "lucide-react";
import { YoutubeIcon } from "@/components/ui/SocialIcons";
import { PageHero, MottoDivider } from "@/components/ui/shared";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { MEDIA_ITEMS } from "@/data/media";
import { MINISTRY } from "@/data/ministry";
import { ARCHIVE_IMAGES } from "@/data/history";

export const metadata: Metadata = { title: "Media Centre — Nakome TV", description: "Sermons, Sunday services, choir performances, prayer meetings, youth events and special ministry events from The Living Prophetic Ministries on Nakome TV." };

export default function MediaPage() {
  const featured = MEDIA_ITEMS[0];
  return (
    <>
      <PageHero eyebrow="Media Centre" title="NAKOME TV" lead="Sermons, worship, prayer and ministry gatherings from our official YouTube channel. Video catalogue links will be embedded here as LPM confirms them — no video content has been fabricated." scripture={`${MINISTRY.scriptureText} — ${MINISTRY.scriptureRef}`}
        image="https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?q=80&w=2000&auto=format&fit=crop" imageAlt="Worship performance with lights" />
      <div className="py-6"><MottoDivider /></div>
      <section className="mx-auto max-w-7xl px-5 sm:px-8 pb-16 sm:pb-24 space-y-16">
        <Reveal>
          <a href={MINISTRY.youtube} target="_blank" rel="noreferrer" className="group grid overflow-hidden rounded-3xl bg-navy-deep text-white shadow-lift md:grid-cols-2">
            <span className="relative block h-64 md:h-auto min-h-64">
              <Image src={featured.thumbnail} alt={featured.thumbnailAlt} fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover group-hover:scale-105 transition-transform duration-700" />
              <span className="absolute inset-0 bg-navy-deep/30 flex items-center justify-center"><span className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-gold text-navy shadow-lift group-hover:scale-110 transition-transform"><PlayCircle className="h-10 w-10" /></span></span>
            </span>
            <span className="block p-8 sm:p-12">
              <span className="text-[11px] font-bold tracking-[0.28em] uppercase text-gold">Featured on Nakome TV</span>
              <span className="font-display mt-3 block text-3xl font-bold">{featured.title}</span>
              <span className="mt-3 block text-sky-100/90 leading-relaxed">{featured.description} Open the official channel to watch services, sermons and events.</span>
              <span className="btn btn-gold mt-7 pointer-events-none"><YoutubeIcon className="h-4 w-4" /> Watch on YouTube</span>
              <span className="mt-2 block text-xs text-sky-100/70">{MINISTRY.youtubeHandle}</span>
            </span>
          </a>
        </Reveal>

        <div>
          <SectionHeading eyebrow="Browse by Category" title="SERMONS, WORSHIP & EVENTS" lead="Sunday services • Featured sermons • Praise & worship • Choir performances • Prayer meetings • Youth events • Crusades & conventions • Historical videos" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {MEDIA_ITEMS.map((m, i) => (
              <Reveal key={m.id} delay={(i % 3) * 0.06}>
                <a href={MINISTRY.youtube} target="_blank" rel="noreferrer" className="card card-hover group block overflow-hidden h-full">
                  <span className="relative block h-48">
                    <Image src={m.thumbnail} alt={m.thumbnailAlt} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    <span className="absolute inset-0 bg-navy-deep/35 flex items-center justify-center"><span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-gold text-navy group-hover:scale-110 transition-transform"><PlayCircle className="h-7 w-7" /></span></span>
                    <span className="absolute top-3 left-3 rounded-full bg-navy/85 px-3 py-1 text-[11px] font-bold text-white uppercase tracking-wide">{m.category}</span>
                  </span>
                  <span className="block p-5">
                    <span className="font-display block text-lg font-bold text-navy">{m.title}</span>
                    <span className="mt-1.5 block text-sm text-slate-600">{m.description}</span>
                    <span className="mt-3 text-xs text-slate-400">{m.dateLabel ?? "Publication date to be confirmed with video catalogue"}</span>
                    <span className="mt-3 flex items-center gap-1.5 text-sm font-bold text-royal">Watch on Nakome TV <ArrowRight className="h-4 w-4" /></span>
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>

        <div>
          <SectionHeading eyebrow="Photo Galleries" title="MOMENTS FROM THE MINISTRY" lead="Official ministry photographs will fill these galleries. Images below are illustrative placeholders." />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ARCHIVE_IMAGES.map((im, i) => (
              <Reveal key={i} delay={(i % 3) * 0.06}>
                <figure className="card card-hover overflow-hidden"><span className="relative block h-52"><Image src={im.src} alt={im.caption} fill sizes="33vw" className="object-cover" /><span className="pending-badge absolute top-3 left-3"><ImageIcon className="h-3 w-3" /> Official photo awaited</span></span><figcaption className="p-4 text-sm text-slate-600">{im.caption}</figcaption></figure>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 text-center"><Link href="/history" className="btn btn-outline">Visit the History Photo Archive</Link></p>
        </div>
      </section>
    </>
  );
}
