import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero, AvatarPlaceholder, MottoDivider } from "@/components/ui/shared";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { LEADERS, centralLeaders } from "@/data/leaders";
import { MINISTRY } from "@/data/ministry";

export const metadata: Metadata = { title: "Leadership Directory", description: "Central and branch leadership of The Living Prophetic Ministries. Profiles show confirmed information only — names, portraits and biographies awaiting confirmation are clearly marked." };

function LeaderCard({ slug, displayName, title, subtitle, note }: { slug: string; displayName: string; title: string; subtitle: string; note?: string }) {
  return (
    <article className="card card-hover h-full p-7 text-center">
      <AvatarPlaceholder name={null} label={displayName} />
      <h3 className="font-display mt-5 text-lg font-bold text-navy leading-snug">{title}</h3>
      <p className="text-sm font-semibold text-royal">{subtitle}</p>
      <p className="mt-2.5 text-sm text-slate-600 leading-relaxed line-clamp-3">{displayName}</p>
      {note && <p className="mt-2 text-xs text-slate-500">{note}</p>}
      <span className="pending-badge mt-4">Awaiting confirmation</span>
      <div className="mt-5"><Link href={`/leadership/${slug}`} className="btn btn-royal !py-2.5 text-sm">View Profile <ArrowRight className="h-4 w-4" /></Link></div>
    </article>
  );
}

export default function LeadershipPage() {
  const branchLeaders = LEADERS.filter((l) => l.level === "Branch");
  return (
    <>
      <PageHero eyebrow="Leadership Directory" title="SERVING GOD. LEADING HIS PEOPLE." lead="The servants God has placed over His church — central leadership and the pastors leading each congregation. Official names, portraits and biographies are published here once confirmed by LPM leadership; nothing is invented." scripture={`${MINISTRY.scriptureText} — ${MINISTRY.scriptureRef}`}
        image="https://images.unsplash.com/photo-1475721027785-f74eccf877e2?q=80&w=2000&auto=format&fit=crop" imageAlt="Ministry leaders gathered in a meeting" />
      <div className="py-6"><MottoDivider /></div>

      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-10 sm:py-14">
        <SectionHeading eyebrow="Central Leadership" title="CENTRAL LEADERSHIP" lead="Chairman, founding elders and the Central Executive Committee." />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
          {centralLeaders.map((l, i) => (
            <Reveal key={l.slug} delay={i * 0.07}>
              <LeaderCard slug={l.slug} title={l.title} subtitle={l.role} displayName={l.displayName} note={l.verificationNote} />
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8 max-w-3xl mx-auto">
          <p className="rounded-2xl border border-gold/60 bg-gold-light px-5 py-4 text-sm text-amber-900 text-center">
            <strong>About the names shown:</strong> Preliminary research references a Chairman (“Mr. Dickson”) and a founding elder (Mzee Richard Jeremiah). These references are <strong>not yet confirmed</strong> and must be verified by ministry leadership before publication as official profiles.
          </p>
        </Reveal>
      </section>

      <section className="bg-cream pattern-dots-dark py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading eyebrow="Branch Leadership" title="OUR CHURCH PASTORS" lead="Every LPM congregation has its own pastor and leadership team. Select a church to meet its leaders once confirmed." />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {branchLeaders.map((l, i) => (
              <Reveal key={l.slug} delay={(i % 3) * 0.07}>
                <LeaderCard slug={l.slug} title={l.branchName ?? l.title} subtitle={l.title} displayName={l.displayName} />
              </Reveal>
            ))}
          </div>
          <p className="mt-10 text-center text-sm text-slate-600">Branch leadership committees will be listed on each <Link href="/churches" className="font-bold text-royal hover:underline">church page</Link> once confirmed.</p>
        </div>
      </section>
      <div className="py-8"><MottoDivider /></div>
    </>
  );
}
