import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { AvatarPlaceholder, Breadcrumb, PendingNote } from "@/components/ui/shared";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { MINISTRIES, getMinistry } from "@/data/ministries";
import { EVENTS_2027 } from "@/data/events";
import { MINISTRY } from "@/data/ministry";

export function generateStaticParams() { return MINISTRIES.map((m) => ({ slug: m.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const m = getMinistry(slug);
  if (!m) return { title: "Ministries" };
  return { title: `${m.name} Ministry`, description: `${m.name} at The Living Prophetic Ministries — ${m.tagline}` };
}

export default async function MinistryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const ministry = getMinistry(slug);
  if (!ministry) notFound();
  const related = EVENTS_2027.filter((e) => ministry.activities.some((a) => e.title.toLowerCase().includes(a.split("(")[0].trim().toLowerCase().slice(0, 12)))).slice(0, 3);
  const others = MINISTRIES.filter((m) => m.slug !== ministry.slug).slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden bg-navy-deep text-white">
        <Image src={ministry.image} alt={ministry.imageAlt} fill priority sizes="100vw" className="object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/70 via-navy/80 to-navy-deep" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 pt-10 pb-16">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Ministries", href: "/ministries" }, { label: ministry.name }]} />
          <Link href="/ministries" className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-gold hover:underline"><ArrowLeft className="h-4 w-4" /> All Ministries</Link>
          <h1 className="font-display mt-6 text-4xl sm:text-5xl font-bold max-w-3xl">{ministry.name}</h1>
          <p className="mt-3 text-lg text-gold-light font-display italic max-w-2xl">{ministry.tagline}</p>
          <span className="pending-badge mt-5">Proposed category — awaiting LPM confirmation</span>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-12 sm:py-16 space-y-14">
        <section className="grid gap-10 lg:grid-cols-2">
          <Reveal>
            <SectionHeading align="left" eyebrow="Introduction" title={`ABOUT ${ministry.name.toUpperCase()}`} />
            <p className="mt-5 leading-relaxed text-slate-600">{ministry.introduction}</p>
            <h3 className="font-display mt-8 text-xl font-bold text-navy">Objectives</h3>
            <ul className="mt-4 space-y-3">{ministry.objectives.map((o) => <li key={o} className="flex gap-2.5 text-slate-600"><CheckCircle2 className="h-5 w-5 text-lpm-green shrink-0" />{o}</li>)}</ul>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="relative h-80 overflow-hidden rounded-3xl shadow-lift">
              <Image src={ministry.image} alt={ministry.imageAlt} fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
            </div>
            <div className="card mt-6 p-6 flex items-center gap-5">
              <AvatarPlaceholder size="sm" label={`${ministry.name} coordinator portrait awaiting confirmation`} />
              <div>
                <p className="font-display font-bold text-navy">Ministry Coordinator</p>
                <p className="text-sm text-slate-600">{ministry.coordinator ?? "Name awaiting official confirmation"}</p>
                <span className="pending-badge mt-2">To be confirmed</span>
              </div>
            </div>
          </Reveal>
        </section>

        <section>
          <SectionHeading eyebrow="What We Do" title="ACTIVITIES" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ministry.activities.map((a, i) => (
              <Reveal key={a} delay={(i % 3) * 0.06}><div className="card card-hover p-6 h-full"><span className="font-display text-3xl font-bold text-gold">{String(i + 1).padStart(2, "0")}</span><p className="mt-3 font-semibold text-navy">{a}</p></div></Reveal>
            ))}
          </div>
        </section>

        {related.length > 0 && (
          <section>
            <SectionHeading eyebrow="From the 2027 Calendar" title="RELATED EVENTS" />
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((e, i) => (
                <Reveal key={e.slug} delay={i * 0.06}><Link href={`/events/${e.slug}`} className="card card-hover block p-6 h-full"><p className="text-xs font-bold tracking-widest uppercase text-royal">{e.dateLabel}</p><h3 className="font-display mt-2 text-lg font-bold text-navy">{e.title}</h3><p className="mt-2 text-sm text-slate-500 flex items-center gap-1 font-semibold">View event <ArrowRight className="h-3.5 w-3.5" /></p></Link></Reveal>
              ))}
            </div>
          </section>
        )}

        <section>
          <Reveal>
            <div className="rounded-3xl bg-sky-light border border-sky/30 p-7 sm:p-8">
              <h3 className="font-display text-xl font-bold text-navy">Get involved</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">If God is leading you to serve in {ministry.name.toLowerCase()}, talk to your branch pastor or reach out through the contact page. Coordinator details and meeting schedules will be published here once confirmed.</p>
              <div className="mt-5"><PendingNote>Coordinator name, contact details and meeting schedule are awaiting official confirmation by LPM leadership.</PendingNote></div>
              <Link href="/contact" className="btn btn-royal mt-6 !py-2.5 text-sm">Contact the Ministry</Link>
            </div>
          </Reveal>
        </section>

        <section>
          <SectionHeading eyebrow="Continue Exploring" title="OTHER MINISTRIES" />
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {others.map((m, i) => (
              <Reveal key={m.slug} delay={i * 0.06}><Link href={`/ministries/${m.slug}`} className="card card-hover block overflow-hidden h-full group"><span className="relative block h-36"><Image src={m.image} alt={m.imageAlt} fill sizes="33vw" className="object-cover group-hover:scale-105 transition-transform duration-500" /></span><span className="block p-5 font-display font-bold text-navy">{m.name}</span></Link></Reveal>
            ))}
          </div>
        </section>
        <p className="font-display italic text-center text-slate-500">“{MINISTRY.scriptureText}” — {MINISTRY.scriptureRef}</p>
      </div>
    </>
  );
}
