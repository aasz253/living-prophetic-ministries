import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Camera, Clock, Compass, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { AvatarPlaceholder, Breadcrumb, MapEmbed, PendingNote } from "@/components/ui/shared";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { BRANCHES, directionsUrl, getBranch, mapsSearchUrl, HEADQUARTERS } from "@/data/branches";
import { branchLeadersFor } from "@/data/leaders";
import { MINISTRY } from "@/data/ministry";

export function generateStaticParams() { return BRANCHES.map((b) => ({ slug: b.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const b = getBranch(slug);
  if (!b) return { title: "Our Churches" };
  return { title: `${b.name} — ${b.isHeadquarters ? "Headquarters" : "LPM Church"}`, description: `${b.name} (${b.designation}) — ${b.location}. Pastor, service times and exact location shown once confirmed by LPM leadership.`, openGraph: { title: `${b.name} | The Living Prophetic Ministries`, description: b.introduction, images: [b.image] } };
}

const GALLERY = [
  ["photo-1438232992991-995b7058bbb3", "Church building and interior"],
  ["photo-1507692049790-de58290a4334", "Worship service"],
  ["photo-1511632765486-a01980e01a18", "Congregation fellowship"],
  ["photo-1490730141103-6cac27aaab94", "Prayer gathering"],
  ["photo-1470229722913-7c0e2dbbafd3", "Choir and praise"],
  ["photo-1529156069898-49953e39b3ac", "Community gathering"],
] as const;

export default async function BranchPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const branch = getBranch(slug);
  if (!branch) notFound();
  const leaders = branchLeadersFor(branch.slug);
  const pastor = leaders[0];
  const others = BRANCHES.filter((b) => b.slug !== branch.slug).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-deep text-white">
        <Image src={branch.image} alt={branch.imageAlt} fill priority sizes="100vw" className="object-cover opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/70 via-navy/75 to-navy-deep" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 pt-10 pb-16 sm:pt-14 sm:pb-24">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Our Churches", href: "/churches" }, { label: branch.name }]} />
          <div className="mt-8 max-w-3xl">
            {branch.isHeadquarters && <span className="rounded-full bg-gold px-4 py-1.5 text-[11px] font-bold tracking-wide text-navy uppercase">Main Headquarters</span>}
            {branch.type === "Fellowship" && <span className="rounded-full bg-white px-4 py-1.5 text-[11px] font-bold tracking-wide text-royal uppercase">Reported Fellowship</span>}
            <h1 className="font-display mt-4 text-4xl sm:text-6xl font-bold leading-[1.06] uppercase">{branch.name}</h1>
            <p className="mt-3 text-base sm:text-lg text-gold font-semibold tracking-wide">{branch.designation}</p>
            <p className="mt-4 flex items-start gap-2 text-sky-100/95"><MapPin className="mt-1 h-5 w-5 shrink-0 text-gold" /> {branch.location}</p>
            <p className="mt-2 text-sky-100/85"><span className="font-semibold text-white">Pastor:</span> {branch.pastorName ?? "To be confirmed"}</p>
            <p className="mt-1 flex items-center gap-2 text-sky-100/85"><Clock className="h-4 w-4 text-gold" /> Service schedule: {branch.serviceTimes ?? "Awaiting official confirmation"}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={mapsSearchUrl(branch.directionsQuery)} target="_blank" rel="noreferrer" className="btn btn-gold"><Compass className="h-4 w-4" /> Visit Church</a>
              <a href={directionsUrl(branch.directionsQuery)} target="_blank" rel="noreferrer" className="btn btn-outline-white"><Navigation className="h-4 w-4" /> Get Directions</a>
              <Link href="/churches" className="btn bg-white/10 text-white hover:bg-white/20"><ArrowLeft className="h-4 w-4" /> All Churches</Link>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-12 sm:py-16 space-y-16">
        {/* About */}
        <section className="grid gap-10 lg:grid-cols-2 items-start">
          <Reveal>
            <SectionHeading align="left" eyebrow="About This Church" title={`WELCOME TO ${branch.shortName.toUpperCase()}`} />
            <p className="mt-5 leading-relaxed text-slate-600">{branch.description}</p>
            <p className="mt-4 leading-relaxed text-slate-600">
              {branch.name} worships as part of The Living Prophetic Ministries family — connected to Nakome Headquarters,
              sharing in the ministry&apos;s conventions, special prayers and celebrations through the year. Branch history,
              community story and photographs will be added here once confirmed.
            </p>
            <div className="mt-6 space-y-3"><PendingNote>{branch.verificationNote}</PendingNote></div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="relative h-72 sm:h-80 overflow-hidden rounded-3xl shadow-lift">
              <Image src={branch.image} alt={branch.imageAlt} fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
              <span className="pending-badge absolute top-3 left-3">Official branch photo awaited</span>
            </div>
          </Reveal>
        </section>

        {/* Pastor */}
        <section>
          <SectionHeading eyebrow="Branch Pastor" title="MEET YOUR PASTOR" />
          <Reveal className="mt-10 max-w-4xl mx-auto">
            <article className="card p-7 sm:p-9 grid sm:grid-cols-[auto,1fr] gap-7 items-center">
              <AvatarPlaceholder label={`Pastor portrait — ${branch.name} awaiting confirmation`} />
              <div>
                <h3 className="font-display text-2xl font-bold text-navy">{pastor ? pastor.displayName : branch.pastorTitle}</h3>
                <p className="font-semibold text-royal mt-1">{branch.pastorTitle} • {branch.name}</p>
                <p className="mt-4 text-slate-600 leading-relaxed italic">“A warm welcome message from the pastor will be published here once approved.”</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{pastor?.biography}</p>
                {pastor && <Link href={`/leadership/${pastor.slug}`} className="btn btn-outline mt-5 !py-2.5 text-sm">View Pastor Profile <ArrowRight className="h-4 w-4" /></Link>}
              </div>
            </article>
          </Reveal>
        </section>

        {/* Leadership */}
        <section>
          <SectionHeading eyebrow="Branch Leadership" title="OUR LEADERSHIP TEAM" lead="Confirmed leaders of this church will be listed here individually. Add them in the leadership data and they appear automatically." />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
            {leaders.map((l, i) => (
              <Reveal key={l.slug} delay={i * 0.06}>
                <article className="card card-hover p-6 text-center h-full">
                  <AvatarPlaceholder label={l.photoAlt} size="sm" />
                  <h3 className="font-display mt-4 font-bold text-navy">{l.title}</h3>
                  <p className="text-xs font-semibold text-royal mt-1">{l.displayName}</p>
                  <span className="pending-badge mt-3">Awaiting confirmation</span>
                  <div className="mt-4"><Link href={`/leadership/${l.slug}`} className="text-sm font-bold text-royal hover:underline inline-flex items-center gap-1">View Profile <ArrowRight className="h-3.5 w-3.5" /></Link></div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Location & directions */}
        <section>
          <SectionHeading eyebrow="Location & Directions" title="FIND US" lead={branch.mapQuery ? "Map shows the general area. The exact church pin will be shown once verified." : "Exact location awaiting official confirmation."} />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="card p-6 h-full">
                <h3 className="font-display text-xl font-bold text-navy flex items-center gap-2"><MapPin className="h-5 w-5 text-gold-dark" /> Church Location</h3>
                <p className="mt-2 text-sm font-semibold text-slate-700">{branch.location}</p>
                <div className="mt-4"><MapEmbed query={branch.mapQuery} title={`Map — ${branch.name} (${branch.location})`} heightClass="h-72" /></div>
                <p className="mt-3 text-xs text-slate-500">Nearby landmarks: to be added once verified.</p>
                <a href={mapsSearchUrl(branch.directionsQuery)} target="_blank" rel="noreferrer" className="btn btn-outline !py-2.5 text-sm mt-4"><Compass className="h-4 w-4" /> Open in Google Maps</a>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="rounded-3xl bg-navy text-white p-7 h-full flex flex-col shadow-lift relative overflow-hidden">
                <div className="absolute inset-0 pattern-dots opacity-30" />
                <div className="relative">
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-gold">HOW TO GET HERE FROM NAKOME HEADQUARTERS</h3>
                  <div className="mt-5 space-y-4 text-sm">
                    <p className="flex gap-3"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold text-navy font-bold text-xs">A</span><span><strong>Origin:</strong><br />{HEADQUARTERS.name}, {HEADQUARTERS.location}, Kenya</span></p>
                    <span className="block h-6 w-px bg-gold/60 ml-3.5" aria-hidden />
                    <p className="flex gap-3"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-royal font-bold text-xs">B</span><span><strong>Destination:</strong><br />{branch.name}, {branch.location}</span></p>
                  </div>
                  <p className="mt-5 rounded-xl bg-white/10 px-4 py-3 text-xs text-sky-100/90">Distance and estimated travel time are shown by Google Maps for your route and departure time — they are not estimated here, so they stay accurate.</p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a href={directionsUrl(branch.directionsQuery)} target="_blank" rel="noreferrer" className="btn btn-gold !py-2.5 text-sm"><Navigation className="h-4 w-4" /> Open Route in Google Maps</a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Activities */}
        <section>
          <SectionHeading eyebrow="Church Life" title="ACTIVITIES AT THIS CHURCH" lead="Only verified schedules are published. The activities below are the branch's general ministry life — service times await confirmation." />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {branch.activities.map((a, i) => (
              <Reveal key={a} delay={(i % 3) * 0.06}>
                <div className="card card-hover p-5 flex items-center gap-3 h-full">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-light text-royal"><Clock className="h-5 w-5" /></span>
                  <div><p className="font-bold text-navy text-sm">{a}</p><p className="text-xs text-slate-500">Schedule awaiting confirmation</p></div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Gallery */}
        <section>
          <SectionHeading eyebrow="Gallery" title="MOMENTS AT THIS CHURCH" lead="Official photographs of this congregation — building, worship, pastor, leadership, choir and events — will replace the illustrative images below once supplied." />
          <div className="mt-10 grid gap-4 grid-cols-2 lg:grid-cols-3">
            {GALLERY.map(([id, label], i) => (
              <Reveal key={id} delay={(i % 3) * 0.06}>
                <figure className="relative h-44 sm:h-56 overflow-hidden rounded-2xl group">
                  <Image src={`https://images.unsplash.com/${id}?q=80&w=1000&auto=format&fit=crop`} alt={`${label} at ${branch.name} — illustrative photograph`} fill sizes="(max-width:768px) 50vw, 33vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-deep/85 to-transparent text-white text-xs font-semibold px-4 pt-8 pb-3 flex items-center gap-1.5"><Camera className="h-3.5 w-3.5 text-gold shrink-0" />{label} — illustrative</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section>
          <Reveal>
            <div className="card p-7 sm:p-8 grid gap-6 md:grid-cols-3">
              <div><h3 className="font-display text-lg font-bold text-navy flex items-center gap-2"><Phone className="h-5 w-5 text-gold-dark" /> Telephone</h3><p className="mt-2 text-sm text-slate-600">{branch.phone ?? "Awaiting official confirmation"}</p></div>
              <div><h3 className="font-display text-lg font-bold text-navy flex items-center gap-2"><Mail className="h-5 w-5 text-gold-dark" /> Email</h3><p className="mt-2 text-sm text-slate-600">{branch.email ?? "Awaiting official confirmation"}</p></div>
              <div><h3 className="font-display text-lg font-bold text-navy flex items-center gap-2"><Clock className="h-5 w-5 text-gold-dark" /> Service Times</h3><p className="mt-2 text-sm text-slate-600">{branch.serviceTimes ?? "Awaiting official confirmation"}</p></div>
            </div>
            <p className="mt-5 text-center">
              <Link href="/contact" className="btn btn-gold">Contact This Church via LPM</Link>
              <span className="block mt-3 text-xs text-slate-500 font-display italic">“{MINISTRY.scriptureText}” — {MINISTRY.scriptureRef} • Faith • Unity • Love • Progress</span>
            </p>
          </Reveal>
        </section>

        {/* Other churches */}
        <section>
          <SectionHeading eyebrow="Continue Exploring" title="OTHER CHURCHES IN THE FAMILY" />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {others.map((b, i) => (
              <Reveal key={b.slug} delay={i * 0.06}>
                <Link href={`/churches/${b.slug}`} className="card card-hover group block overflow-hidden h-full">
                  <span className="relative block h-40"><Image src={b.image} alt={b.imageAlt} fill sizes="33vw" className="object-cover group-hover:scale-105 transition-transform duration-500" /></span>
                  <span className="block p-5"><span className="font-display block font-bold text-navy">{b.name}</span><span className="mt-1 flex items-center gap-1 text-xs text-slate-500"><MapPin className="h-3.5 w-3.5 text-gold-dark" />{b.location}</span></span>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
