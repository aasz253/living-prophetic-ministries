import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Briefcase, CalendarRange, Church, Clock } from "lucide-react";
import { AvatarPlaceholder, Breadcrumb, PendingNote } from "@/components/ui/shared";
import { Reveal } from "@/components/ui/Reveal";
import { LEADERS, getLeader } from "@/data/leaders";
import { MINISTRY } from "@/data/ministry";

export function generateStaticParams() { return LEADERS.map((l) => ({ slug: l.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const l = getLeader(slug);
  if (!l) return { title: "Leadership" };
  return { title: `${l.title} — Leadership`, description: `${l.displayName}. ${l.branchName ? `Serving at ${l.branchName}. ` : ""}Profile details awaiting official confirmation by LPM leadership where marked.` };
}

export default async function LeaderPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const leader = getLeader(slug);
  if (!leader) notFound();
  const gallery = [
    "https://images.unsplash.com/photo-1507692049790-de58290a4334?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?q=80&w=1000&auto=format&fit=crop",
  ];
  return (
    <div className="bg-cream min-h-screen">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-8">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Leadership", href: "/leadership" }, { label: leader.title }]} />
        <Link href="/leadership" className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-royal hover:underline"><ArrowLeft className="h-4 w-4" /> Back to Leadership</Link>
      </div>

      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-8 sm:py-12">
        <div className="grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <div className="card p-8 text-center lg:sticky lg:top-40">
              {leader.photo ? (
                <div className="relative mx-auto h-56 w-56 overflow-hidden rounded-full ring-4 ring-gold"><Image src={leader.photo} alt={leader.photoAlt} fill className="object-cover" /></div>
              ) : <AvatarPlaceholder label={leader.photoAlt} />}
              <h1 className="font-display mt-6 text-2xl font-bold text-navy leading-tight">{leader.displayName}</h1>
              <p className="mt-1.5 font-bold text-royal">{leader.title}</p>
              <span className="pending-badge mt-4">Awaiting official confirmation</span>
              <dl className="mt-7 space-y-3.5 text-left text-sm border-t border-slate-100 pt-6">
                <div className="flex gap-2.5"><Briefcase className="h-4 w-4 mt-0.5 text-gold-dark shrink-0" /><span><dt className="font-bold text-navy inline">Role: </dt><dd className="inline text-slate-600">{leader.role}</dd></span></div>
                {leader.branchName && <div className="flex gap-2.5"><Church className="h-4 w-4 mt-0.5 text-gold-dark shrink-0" /><span><dt className="font-bold text-navy inline">Church: </dt><dd className="inline"><Link href={`/churches/${leader.branchSlug}`} className="text-royal font-semibold hover:underline">{leader.branchName}</Link></dd></span></div>}
                <div className="flex gap-2.5"><Clock className="h-4 w-4 mt-0.5 text-gold-dark shrink-0" /><span><dt className="font-bold text-navy inline">Years of service: </dt><dd className="inline text-slate-600">{leader.yearsOfService ?? "Awaiting confirmation"}</dd></span></div>
                <div className="flex gap-2.5"><CalendarRange className="h-4 w-4 mt-0.5 text-gold-dark shrink-0" /><span><dt className="font-bold text-navy inline">Level: </dt><dd className="inline text-slate-600">{leader.level} leadership</dd></span></div>
              </dl>
              {leader.branchSlug && <Link href={`/churches/${leader.branchSlug}`} className="btn btn-royal w-full mt-7 !py-3">Visit {leader.branchName} <ArrowRight className="h-4 w-4" /></Link>}
            </div>
          </Reveal>

          <div className="lg:col-span-8 space-y-6">
            <Reveal>
              <article className="card p-7 sm:p-9">
                <h2 className="font-display text-2xl font-bold text-navy">Biography</h2>
                <span className="gold-rule block mt-3 mb-5" />
                <p className="leading-relaxed text-slate-600">{leader.biography}</p>
                <div className="mt-6"><PendingNote>This profile is a placeholder. The official name, portrait, biography and title will be published once supplied and approved by LPM leadership.</PendingNote></div>
              </article>
            </Reveal>
            <Reveal delay={0.06}>
              <article className="card p-7 sm:p-9">
                <h2 className="font-display text-2xl font-bold text-navy">Ministry Responsibilities</h2>
                <span className="gold-rule block mt-3 mb-5" />
                <ul className="space-y-3">
                  {leader.responsibilities.map((r) => <li key={r} className="flex gap-2.5 text-slate-600"><span className="mt-1.5 h-2 w-2 rounded-full bg-gold shrink-0" />{r}</li>)}
                </ul>
              </article>
            </Reveal>
            <Reveal delay={0.1}>
              <article className="card p-7 sm:p-9">
                <h2 className="font-display text-2xl font-bold text-navy">Ministry Activities</h2>
                <span className="gold-rule block mt-3 mb-5" />
                <p className="text-slate-600 leading-relaxed">Confirmed ministry activities, preaching engagements and photographs will appear here once supplied. In the meantime, explore worship and events across the ministry:</p>
                <div className="grid grid-cols-3 gap-3 mt-5">
                  {gallery.map((g, i) => (
                    <div key={i} className="relative h-28 sm:h-36 overflow-hidden rounded-2xl"><Image src={g} alt="Illustrative ministry activity photograph" fill sizes="33vw" className="object-cover" /></div>
                  ))}
                </div>
                <p className="mt-3 text-xs text-slate-500">Illustrative photographs — official photos of this leader are awaiting confirmation.</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link href="/events" className="btn btn-outline !py-2.5 text-sm">Ministry Events</Link>
                  <Link href="/media" className="btn btn-outline !py-2.5 text-sm">Watch on Nakome TV</Link>
                </div>
              </article>
            </Reveal>
            <p className="font-display italic text-center text-slate-500 py-2">“{MINISTRY.scriptureText}” — {MINISTRY.scriptureRef}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
