import type { Metadata } from "next";
import Link from "next/link";
import { Church, Compass, HandHeart, Mail, MapPin, Phone } from "lucide-react";
import { YoutubeIcon } from "@/components/ui/SocialIcons";
import { PageHero, MapEmbed, MottoDivider } from "@/components/ui/shared";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/contact/ContactForm";
import { BRANCHES, HEADQUARTERS, directionsUrl } from "@/data/branches";
import { MINISTRY } from "@/data/ministry";

export const metadata: Metadata = { title: "Contact & Visit Us", description: "Contact The Living Prophetic Ministries headquarters at Nakome, Mwibale, Bungoma County. General, prayer and partnership enquiries. Official phone and email awaiting confirmation." };

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact Us" title="WE WOULD LOVE TO HEAR FROM YOU" lead="Visit us at Nakome Headquarters, find your nearest church, or send an enquiry — general, prayer or partnership. Official contact details will be published here once confirmed." scripture={`${MINISTRY.scriptureText} — ${MINISTRY.scriptureRef}`}
        image="https://images.unsplash.com/photo-1438232992991-995b7058bbb3?q=80&w=2000&auto=format&fit=crop" imageAlt="Church interior in sunlight" />
      <div className="py-6"><MottoDivider /></div>
      <section className="mx-auto max-w-7xl px-5 sm:px-8 pb-16 sm:pb-24">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <Reveal>
              <div className="card p-7">
                <h2 className="font-display text-xl font-bold text-navy flex items-center gap-2"><MapPin className="h-5 w-5 text-gold-dark" /> Headquarters</h2>
                <p className="mt-3 text-slate-600 leading-relaxed">{HEADQUARTERS.name}<br />{HEADQUARTERS.location}, Kenya</p>
                <div className="mt-5"><MapEmbed query={HEADQUARTERS.mapQuery} title="Map — Nakome Mission Church, Mwibale, Bungoma" heightClass="h-64" /></div>
                <a href={directionsUrl(HEADQUARTERS.directionsQuery)} target="_blank" rel="noreferrer" className="btn btn-royal mt-5 !py-2.5 text-sm w-full"><Compass className="h-4 w-4" /> Get Directions to Nakome</a>
              </div>
            </Reveal>
            <Reveal delay={0.06}>
              <div className="card p-7 space-y-4 text-sm">
                <p className="flex gap-3"><Phone className="h-5 w-5 text-gold-dark shrink-0" /><span><strong className="text-navy">Telephone:</strong><br /><span className="text-slate-600">Awaiting official confirmation</span></span></p>
                <p className="flex gap-3"><Mail className="h-5 w-5 text-gold-dark shrink-0" /><span><strong className="text-navy">Email:</strong><br /><span className="text-slate-600">Awaiting official confirmation</span></span></p>
                <p className="flex gap-3"><YoutubeIcon className="h-5 w-5 text-gold-dark shrink-0" /><span><strong className="text-navy">Nakome TV:</strong><br /><a href={MINISTRY.youtube} target="_blank" rel="noreferrer" className="text-royal font-semibold hover:underline">{MINISTRY.youtubeHandle} on YouTube</a></span></p>
                <p className="flex gap-3"><HandHeart className="h-5 w-5 text-gold-dark shrink-0" /><span><strong className="text-navy">Prayer requests:</strong><br /><Link href="/bible" className="text-royal font-semibold hover:underline">Bible & Prayer Centre</Link> <span className="text-slate-500">(frontend preview — see note)</span></span></p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="card p-7">
                <h2 className="font-display text-xl font-bold text-navy flex items-center gap-2"><Church className="h-5 w-5 text-gold-dark" /> Our Churches</h2>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {BRANCHES.map((b) => (
                    <li key={b.slug} className="flex justify-between gap-3 border-b border-slate-100 pb-2.5 last:border-0">
                      <Link href={`/churches/${b.slug}`} className="font-semibold text-royal hover:underline">{b.name}</Link>
                      <span className="text-slate-500 text-right">{b.ward}, {b.county.replace(" County", "")}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/churches" className="btn btn-outline !py-2.5 text-sm mt-4">Open Church Directory</Link>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="card p-7 sm:p-9 lg:sticky lg:top-40">
              <SectionHeading align="left" eyebrow="Send a Message" title="GET IN TOUCH" lead="General enquiries, prayer enquiries, partnership enquiries — or plan your visit to Nakome Headquarters or your nearest church." />
              <div className="mt-7"><ContactForm /></div>
              <div className="mt-8 rounded-2xl bg-sky-light p-5">
                <h3 className="font-display font-bold text-navy">Plan your visit</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">We encourage you to worship with us. Service schedules for each branch are awaiting official confirmation and will be published on each church page. Directions from Nakome Headquarters are available on every church page.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
