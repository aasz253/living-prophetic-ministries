import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowRight, BookOpen, Church, Compass, Heart, Users } from "lucide-react";
import { PageHero, MottoDivider } from "@/components/ui/shared";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { MINISTRY } from "@/data/ministry";
import { BRANCHES } from "@/data/branches";

export const metadata: Metadata = { title: "About LPM", description: "Who we are — The Living Prophetic Ministries, Nakome Mission Church, Bungoma: our foundation, mission, vision, beliefs, values and leadership structure." };

const STRUCTURE = [
  ["Central Headquarters", "Nakome Mission Church — The Living Prophetic Ministries Centre, Mwibale"],
  ["Chairman & Central Leadership", "Central oversight of the ministry (names to be confirmed)"],
  ["Central Executive Committee", "Central coordination (members to be confirmed)"],
  ["Branch Pastors", "Pastoral leadership of each local church"],
  ["Branch Leadership Committees", "Local church leadership teams"],
  ["Ministry Departments", "Prayer, worship, youth, women, evangelism and more"],
  ["The Congregation", "Every member a part of the LPM family"],
] as const;

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About LPM" title="WHO WE ARE" lead="The Living Prophetic Ministries is a Christian ministry headquartered at Nakome, Mwibale — East Sang'alo Ward, Kanduyi Constituency, Bungoma County, Kenya." scripture={`${MINISTRY.scriptureText} — ${MINISTRY.scriptureRef}`}
        image="https://images.unsplash.com/photo-1438232992991-995b7058bbb3?q=80&w=2000&auto=format&fit=crop" imageAlt="Church interior in warm light" />
      <div className="py-6"><MottoDivider /></div>

      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-10 sm:py-16 grid gap-10 lg:grid-cols-2 items-center">
        <Reveal>
          <SectionHeading align="left" eyebrow="Who We Are" title="A CHRISTIAN FAMILY UNITED IN CHRIST" />
          <div className="mt-5 space-y-4 text-slate-600 leading-relaxed">
            <p>The Living Prophetic Ministries (LPM) is a church ministry with its headquarters at <strong className="text-navy">Nakome Mission Church, Mwibale</strong>, and a network of local congregations and fellowships. Our life together centres on worship, prayer and intercession, biblical teaching, evangelism and missions, and pastoral leadership.</p>
            <p>Across our churches you will find prayer meetings, Bible teaching, youth and women&apos;s fellowship, men&apos;s fellowship, choir activities, conventions, harvest celebrations and community gatherings — one family serving God and people.</p>
            <p>Our identity is summed up in four words:</p>
          </div>
          <p className="font-display mt-4 text-2xl font-bold tracking-[0.14em] text-navy">FAITH <span className="text-gold-dark">•</span> UNITY <span className="text-gold-dark">•</span> LOVE <span className="text-gold-dark">•</span> PROGRESS</p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="relative h-80 sm:h-96 overflow-hidden rounded-3xl shadow-lift">
            <Image src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=1600&auto=format&fit=crop" alt="Church family holding hands together in fellowship" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
            <span className="absolute bottom-3 right-3 rounded-full bg-navy/80 text-white text-[11px] px-3 py-1">Illustrative photograph</span>
          </div>
        </Reveal>
      </section>

      <section className="bg-cream pattern-dots-dark py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading eyebrow="Our Foundation" title="OUR SPIRITUAL FOUNDATION" lead="Our life is built on the Word of God, prayer, fellowship and the Great Commission." />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { icon: BookOpen, t: "The Word of God", d: "Scripture is our foundation for faith and practice — preached, taught and lived in every congregation." },
              { icon: Heart, t: "Prayer & Worship", d: "Corporate prayer, intercession and heartfelt worship are at the centre of ministry life at Nakome and in every branch." },
              { icon: Compass, t: "The Great Commission", d: `“${MINISTRY.scriptureText}” — ${MINISTRY.scriptureRef}. Evangelism and missions carry the Gospel beyond our walls.` },
            ].map((c, i) => (
              <Reveal key={c.t} delay={i * 0.08}><article className="card card-hover h-full p-7"><span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-gold"><c.icon className="h-6 w-6" /></span><h3 className="font-display mt-5 text-xl font-bold text-navy">{c.t}</h3><p className="mt-3 text-sm leading-relaxed text-slate-600">{c.d}</p></article></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-14 sm:py-20">
        <div className="grid gap-6 md:grid-cols-2">
          <Reveal><article className="card h-full border-t-4 !border-t-royal p-8"><span className="pending-badge">Draft — pending official approval</span><h3 className="font-display mt-4 text-2xl font-bold text-navy">Our Mission</h3><p className="mt-4 text-lg font-display italic leading-relaxed text-slate-700">“{MINISTRY.missionDraft}”</p></article></Reveal>
          <Reveal delay={0.08}><article className="h-full rounded-3xl bg-navy text-white p-8 shadow-lift border-t-4 border-gold"><span className="pending-badge">Draft — pending official approval</span><h3 className="font-display mt-4 text-2xl font-bold">Our Vision</h3><p className="mt-4 text-lg font-display italic leading-relaxed text-sky-100">“{MINISTRY.visionDraft}”</p></article></Reveal>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-2">
          <Reveal>
            <h3 className="font-display text-2xl font-bold text-navy">What We Believe</h3>
            <p className="mt-2 text-sm text-slate-500">Summary presented for ministry review — the official statement of faith will be published once confirmed by LPM leadership.</p>
            <ul className="mt-6 space-y-4">
              {[
                ["Faith in Jesus Christ", "Belief in God revealed in Jesus Christ, and in salvation by grace through faith."],
                ["The Bible", "Scripture as the inspired Word of God and the foundation for teaching and life."],
                ["Prayer & the Holy Spirit", "A life of prayer and openness to the work of the Holy Spirit in the church."],
                ["Fellowship & Unity", "Believers united in love, worshipping and serving together as one family."],
                ["Evangelism & Service", "Sharing the Gospel and serving our communities in Christ's love."],
              ].map(([t, d]) => (
                <li key={t} className="flex gap-3"><span className="mt-1 h-2.5 w-2.5 rounded-full bg-gold ring-4 ring-gold-light shrink-0" /><span><strong className="text-navy">{t}.</strong> <span className="text-slate-600">{d}</span></span></li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08}>
            <h3 className="font-display text-2xl font-bold text-navy">Our Values</h3>
            <div className="mt-6 grid grid-cols-2 gap-4">
              {MINISTRY.mottoParts.map((v, i) => (
                <div key={v} className="rounded-2xl bg-navy text-white p-6 text-center">
                  <p className="font-display text-xl font-bold tracking-widest text-gold">{v.toUpperCase()}</p>
                  <p className="mt-2 text-xs text-sky-100/85">{["Trusting God and His Word", "One family, one faith", "Love for God and neighbour", "Growing together, moving forward"][i]}</p>
                </div>
              ))}
            </div>
            <p className="mt-5 text-slate-600 leading-relaxed text-sm">Beyond the motto, values such as faithfulness in prayer, integrity in leadership, hospitality to visitors and service to community shape daily life in our churches.</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-sky-light py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading eyebrow="How We Are Organised" title="OUR LEADERSHIP STRUCTURE" lead="A proposed visual summary of how headquarters, central leadership, branch pastors and congregations relate. Final governance details are to be confirmed by LPM leadership." />
          <div className="mx-auto mt-12 max-w-2xl">
            {STRUCTURE.map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.05}>
                <div className="flex flex-col items-center">
                  <div className={`w-full rounded-2xl border px-6 py-4 text-center shadow-card ${i === 0 ? "bg-navy text-white border-navy" : i === 1 ? "bg-royal text-white border-royal" : "bg-white border-slate-200"}`}>
                    <p className={`font-display font-bold ${i === 0 ? "text-gold" : "text-navy"}`}>{t}</p>
                    <p className={`text-xs mt-1 ${i <= 1 ? "text-white/85" : "text-slate-500"}`}>{d}</p>
                  </div>
                  {i < STRUCTURE.length - 1 && <ArrowDown className="my-1.5 h-5 w-5 text-gold-dark" aria-hidden />}
                </div>
              </Reveal>
            ))}
            <p className="mt-6 text-center text-xs text-slate-500">Proposed organisational visualisation — not a verified constitution. Governance details to be confirmed.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-14 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-2 items-center">
          <Reveal>
            <SectionHeading align="left" eyebrow="Our Churches & Community" title="SERVING COMMUNITIES TOGETHER" lead="From Nakome Headquarters, our congregations worship, teach, pray and serve in their communities — through services, fellowships, conventions, harvests and outreach." />
            <p className="mt-5 text-slate-600 leading-relaxed">Our community activities include worship services, prayer and intercession, Bible teaching, youth and women&apos;s fellowship, men&apos;s fellowship, choir activities, conventions, annual dedication events, harvest celebrations and special prayer meetings.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/churches" className="btn btn-royal"><Church className="h-4 w-4" /> Find a Church</Link>
              <Link href="/history" className="btn btn-outline">Explore Our History <ArrowRight className="h-4 w-4" /></Link>
            </div>
            <p className="mt-6 text-sm text-slate-500 flex items-center gap-2"><Users className="h-4 w-4 text-royal" /> {BRANCHES.length} congregations are listed in the initial directory — the full official register is awaiting confirmation.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative h-80 overflow-hidden rounded-3xl shadow-lift">
              <Image src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1600&auto=format&fit=crop" alt="Women in fellowship smiling together" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
            </div>
          </Reveal>
        </div>
      </section>
      <div className="pb-10"><MottoDivider /></div>
    </>
  );
}
