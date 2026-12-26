import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, CalendarDays, Church, Clock, Compass, HandHeart, Heart, MapPin, Music, Navigation, PlayCircle, Sparkles, Users } from "lucide-react";
import { YoutubeIcon } from "@/components/ui/SocialIcons";
import { LogoMark } from "@/components/ui/Logo";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { AvatarPlaceholder, MapEmbed, MottoDivider } from "@/components/ui/shared";
import { BranchCard } from "@/components/branches/BranchCard";
import { AnimatedNumber, ShareVerse } from "@/components/home/HomeBits";
import { BRANCHES, HEADQUARTERS, directionsUrl } from "@/data/branches";
import { EVENTS_2027 } from "@/data/events";
import { MINISTRIES } from "@/data/ministries";
import { MINISTRY } from "@/data/ministry";
import { dailyVerse } from "@/data/scriptures";
import { MEDIA_ITEMS } from "@/data/media";

export const metadata: Metadata = {
  title: "The Living Prophetic Ministries — Faith • Unity • Love • Progress",
  description: "Welcome to The Living Prophetic Ministries, Nakome Mission Church, Mwibale, Bungoma County, Kenya. Find a church, explore ministries, see the 2027 calendar and watch Nakome TV.",
};

const HERO_IMG = "https://images.unsplash.com/photo-1507692049790-de58290a4334?q=80&w=2400&auto=format&fit=crop";
const WELCOME_IMG = "https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=1600&auto=format&fit=crop";
const US_IMG = "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?q=80&w=1600&auto=format&fit=crop";

const featuredEvents = EVENTS_2027.filter((e) => e.featured).slice(0, 7);
const verse = dailyVerse();

export default function HomePage() {
  return (
    <>
      {/* 1 HERO */}
      <section className="relative flex min-h-[92svh] items-center overflow-hidden bg-navy-deep text-white">
        <Image src={HERO_IMG} alt="African Christian congregation worshipping with raised hands" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/80 via-navy/75 to-navy-deep/95" />
        <div className="absolute inset-0 pattern-dots opacity-30" />
        <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 py-20 text-center">
          <div>
            <div className="animate-float inline-block"><LogoMark className="h-24 w-24 sm:h-32 sm:w-32 drop-shadow-2xl" /></div>
          </div>
          <p className="mt-6 text-[11px] sm:text-xs font-bold tracking-[0.34em] uppercase text-gold">Established in Faith • Nakome, Bungoma — Kenya</p>
          <h1 className="font-display mx-auto mt-4 max-w-4xl text-4xl sm:text-6xl lg:text-7xl font-bold leading-[1.05]">
            THE LIVING PROPHETIC MINISTRIES
          </h1>
          <p className="mt-5 font-display text-lg sm:text-2xl tracking-[0.22em] text-gold">FAITH&nbsp;&nbsp;•&nbsp;&nbsp;UNITY&nbsp;&nbsp;•&nbsp;&nbsp;LOVE&nbsp;&nbsp;•&nbsp;&nbsp;PROGRESS</p>
          <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg text-sky-100/90 leading-relaxed">
            United in Christ, growing in faith, spreading the Gospel and serving communities.
          </p>
          <p className="mx-auto mt-6 inline-block rounded-full border border-gold/50 bg-white/10 backdrop-blur px-5 py-2 text-sm">
            <span className="font-bold text-gold">{MINISTRY.scriptureRef}</span> <span className="italic text-gold-light">“{MINISTRY.scriptureText}”</span>
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link href="/about" className="btn btn-gold"><Compass className="h-4 w-4" /> Discover Our Ministry</Link>
            <Link href="/churches" className="btn btn-outline-white"><Church className="h-4 w-4" /> Find a Church</Link>
            <a href={MINISTRY.youtube} target="_blank" rel="noreferrer" className="btn btn-white"><PlayCircle className="h-4 w-4 text-royal" /> Watch Our Services</a>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-b from-transparent to-white" aria-hidden />
      </section>

      <div className="py-6 bg-white"><MottoDivider /></div>

      {/* 2 WELCOME */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 pb-16 sm:pb-24">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionHeading align="left" eyebrow="Welcome to LPM" title="WELCOME TO OUR MINISTRY" lead="We are a Christian family united through worship, prayer, biblical teaching, evangelism and service — growing together in faith, unity, love and progress." />
            <p className="mt-5 leading-relaxed text-slate-600">
              Whether you are worshipping with us at Nakome Headquarters or in one of our local churches, you belong here.
              Explore our story, meet our leaders, find a church near you, and discover how you can grow and serve with us.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/about" className="btn btn-royal">Read More About Us <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/history" className="btn btn-outline">Our History</Link>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="card overflow-hidden">
              <div className="relative h-64 sm:h-72 bg-gradient-to-br from-navy to-royal">
                <Image src={WELCOME_IMG} alt="Ministry family holding hands in fellowship — illustrative photograph" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 to-transparent" />
                <span className="pending-badge absolute top-4 left-4">Official leader photo awaited</span>
                <p className="absolute bottom-4 left-5 right-5 text-white/90 text-xs">Illustrative fellowship photograph. Official leadership portrait to be supplied by LPM.</p>
              </div>
              <div className="flex items-center gap-4 p-5 sm:p-6">
                <AvatarPlaceholder label="Leader portrait awaiting confirmation" size="sm" />
                <div>
                  <p className="font-display text-lg font-bold text-navy">A word from our leadership</p>
                  <p className="text-sm text-slate-500">Official leader&apos;s name &amp; title — awaiting confirmation</p>
                  <p className="mt-1 text-sm italic text-slate-600">Welcome message to be published once approved by ministry leadership.</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3 OVERVIEW editorial */}
      <section className="bg-cream pattern-dots-dark py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading eyebrow="Who We Are" title="A MINISTRY UNITED IN FAITH" lead="Rooted in the Gospel of Jesus Christ, The Living Prophetic Ministries brings congregations together for worship, prayer, teaching and service." />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { icon: BookOpen, title: "Our Spiritual Foundation", text: "Built on Scripture, prayer and the proclamation of the Gospel — with Mark 16:15 as our mission charge for 2027." },
              { icon: Heart, title: "Our Mission Heart", text: "To spread the Gospel, strengthen faith and serve communities — drafts of our mission and vision are presented on the About page pending official approval." },
              { icon: Users, title: "Our Fellowship", text: "One ministry, many churches, one family — congregations fellowshipping together across Bungoma and beyond." },
            ].map((c, i) => (
              <Reveal key={c.title} delay={i * 0.1}>
                <article className="card card-hover h-full p-7">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-gold"><c.icon className="h-6 w-6" /></span>
                  <h3 className="font-display mt-5 text-xl font-bold text-navy">{c.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{c.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}>
            <div className="relative mt-8 overflow-hidden rounded-3xl shadow-lift h-72 sm:h-96">
              <Image src={US_IMG} alt="Church interior with light streaming in — illustrative photograph awaiting official Nakome interior" fill sizes="100vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/85 via-navy/40 to-transparent flex items-end sm:items-center">
                <div className="p-7 sm:p-10 max-w-xl text-white">
                  <p className="text-[11px] font-bold tracking-[0.28em] uppercase text-gold">Nakome Mission Church</p>
                  <p className="font-display mt-2 text-2xl sm:text-3xl font-bold">The Living Prophetic Ministries Centre</p>
                  <p className="mt-2 text-sm sm:text-base text-sky-100/90 flex items-center gap-1.5"><MapPin className="h-4 w-4 text-gold shrink-0" /> Mwibale, East Sang&apos;alo Ward, Kanduyi Constituency, Bungoma County</p>
                  <Link href="/churches/nakome" className="btn btn-gold mt-5 !py-2.5 text-sm">Visit Headquarters Page</Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4 STATS */}
      <section className="bg-navy text-white py-14 sm:py-16 relative overflow-hidden">
        <div className="absolute inset-0 pattern-dots opacity-40" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="text-center">
            <h2 className="font-display text-2xl sm:text-3xl font-bold">Our Ministry at a Glance</h2>
            <p className="mt-2 text-sm text-sky-100/80">Figures below reflect this website&apos;s initial directory and calendar. Official ministry statistics are awaiting confirmation.</p>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              { value: BRANCHES.length, label: "Churches in initial directory", note: "Initial research — not official total" },
              { value: MINISTRIES.length, label: "Ministry areas presented", note: "Proposed categories" },
              { value: EVENTS_2027.length, suffix: "+", label: "2027 calendar events", note: "Mission Council calendar" },
              { value: null, label: "Members & leaders", note: "Awaiting official confirmation" },
            ].map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <div className="rounded-2xl border border-white/15 bg-white/5 backdrop-blur p-6 text-center h-full">
                  <p className="font-display text-4xl sm:text-5xl font-bold text-gold">
                    {s.value !== null ? <AnimatedNumber value={s.value} suffix={(s as { suffix?: string }).suffix ?? ""} /> : "—"}
                  </p>
                  <p className="mt-2 text-sm font-semibold">{s.label}</p>
                  <p className="mt-1 text-xs text-sky-100/75">{s.note}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-sky-100/70">Total branches, members, years of ministry and serving leaders will be published here once confirmed by LPM leadership.</p>
        </div>
      </section>

      {/* 5 MISSION & VISION */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-16 sm:py-24">
        <SectionHeading eyebrow="Mission & Vision" title="CALLED TO SPREAD THE GOSPEL" lead="Draft statements below are presented for the ministry's review and will be replaced with officially approved wording." />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Reveal>
            <article className="card h-full border-t-4 !border-t-royal p-8">
              <span className="pending-badge">Draft — pending official approval</span>
              <h3 className="font-display mt-4 text-2xl font-bold text-navy">Our Mission</h3>
              <p className="mt-4 text-lg leading-relaxed text-slate-700 font-display italic">“{MINISTRY.missionDraft}”</p>
            </article>
          </Reveal>
          <Reveal delay={0.1}>
            <article className="h-full rounded-3xl bg-navy text-white p-8 shadow-lift border-t-4 border-gold">
              <span className="pending-badge">Draft — pending official approval</span>
              <h3 className="font-display mt-4 text-2xl font-bold">Our Vision</h3>
              <p className="mt-4 text-lg leading-relaxed text-sky-100 font-display italic">“{MINISTRY.visionDraft}”</p>
            </article>
          </Reveal>
        </div>
      </section>

      {/* 6 CHURCHES */}
      <section className="bg-sky-light py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading eyebrow="Our Churches" title="ONE MINISTRY. MANY CHURCHES. ONE FAMILY." lead="Find your place of worship among our congregations. Each church has its own page with leadership, location, directions and gallery." />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {BRANCHES.filter((b) => b.featured).slice(0, 3).map((b, i) => (
              <Reveal key={b.slug} delay={i * 0.08}><BranchCard branch={b} /></Reveal>
            ))}
          </div>
          <Reveal className="mt-10">
            <div className="grid gap-6 lg:grid-cols-5">
              <div className="lg:col-span-3 card p-6 sm:p-7">
                <h3 className="font-display text-xl font-bold text-navy flex items-center gap-2"><MapPin className="h-5 w-5 text-gold-dark" /> Church locations — map preview</h3>
                <p className="mt-2 text-sm text-slate-600">General area of Nakome Headquarters. Other branches show their general area only until exact pins are verified.</p>
                <div className="mt-4"><MapEmbed query={HEADQUARTERS.mapQuery} title="Map of Nakome Mission Church area, Mwibale, Bungoma" heightClass="h-64" /></div>
              </div>
              <div className="lg:col-span-2 rounded-3xl bg-navy text-white p-7 flex flex-col">
                <Church className="h-9 w-9 text-gold" />
                <h3 className="font-display mt-4 text-2xl font-bold">Search all our churches</h3>
                <p className="mt-3 text-sm text-sky-100/90 leading-relaxed flex-1">Search by church name, ward or county, filter by branch type, and open directions from Nakome Headquarters to any congregation.</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href="/churches" className="btn btn-gold !py-2.5 text-sm">View All Churches</Link>
                  <a href={directionsUrl(HEADQUARTERS.directionsQuery)} target="_blank" rel="noreferrer" className="btn btn-outline-white !py-2.5 text-sm"><Navigation className="h-4 w-4" /> To Headquarters</a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7 LEADERSHIP */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-16 sm:py-24">
        <SectionHeading eyebrow="Leadership" title="SERVING GOD. LEADING HIS PEOPLE." lead="Meet the servants God has placed over His church. Official names, titles and portraits will be published here once confirmed by ministry leadership." />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
          {[
            { slug: "chairman", title: "Chairman", note: "Preliminary research references “Mr. Dickson” — awaiting confirmation." },
            { slug: "founding-elder", title: "Founding Elder", note: "Preliminary research references Mzee Richard Jeremiah — awaiting confirmation." },
            { slug: "central-executive-committee", title: "Central Executive Committee", note: "Members to be confirmed and listed individually." },
          ].map((l, i) => (
            <Reveal key={l.slug} delay={i * 0.08}>
              <article className="card card-hover h-full p-7 text-center">
                <AvatarPlaceholder label={`${l.title} portrait awaiting confirmation`} />
                <h3 className="font-display mt-5 text-lg font-bold text-navy">{l.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{l.note}</p>
                <span className="pending-badge mt-4">Awaiting confirmation</span>
                <div className="mt-5"><Link href={`/leadership/${l.slug}`} className="btn btn-outline !py-2.5 text-sm">View Profile</Link></div>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-center"><Link href="/leadership" className="font-bold text-royal hover:underline inline-flex items-center gap-1.5">Explore the full leadership directory <ArrowRight className="h-4 w-4" /></Link></p>
      </section>

      {/* 8 MINISTRIES */}
      <section className="bg-cream pattern-dots-dark py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading eyebrow="Ministries & Departments" title="GROWING TOGETHER IN CHRIST" lead="From prayer and worship to youth, women, evangelism and pastoral care — discover how you can belong, grow and serve." />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {MINISTRIES.slice(0, 8).map((m, i) => (
              <Reveal key={m.slug} delay={(i % 4) * 0.07}>
                <Link href={`/ministries/${m.slug}`} className="card card-hover group block overflow-hidden h-full">
                  <div className="relative h-36"><Image src={m.image} alt={m.imageAlt} fill sizes="(max-width:768px) 100vw, 25vw" className="object-cover group-hover:scale-105 transition-transform duration-500" /><div className="absolute inset-0 bg-gradient-to-t from-navy-deep/60 to-transparent" /></div>
                  <div className="p-5"><h3 className="font-display font-bold text-navy">{m.name}</h3><p className="mt-1.5 text-sm text-slate-600 line-clamp-2">{m.tagline}</p></div>
                </Link>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 text-center"><Link href="/ministries" className="btn btn-royal">Explore All Ministries <ArrowRight className="h-4 w-4" /></Link></p>
        </div>
      </section>

      {/* 9 CALENDAR HIGHLIGHTS */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-16 sm:py-24">
        <SectionHeading eyebrow="2027 Mission Council Calendar" title="OUR 2027 MISSION COUNCIL CALENDAR" lead="Faith • Unity • Love • Progress — all the year's conventions, meetings, seminars and celebrations in one place. Dates as printed on the official calendar, to be confirmed by LPM." />
        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <article className="relative overflow-hidden rounded-3xl bg-navy-deep text-white p-8 sm:p-10 h-full shadow-lift">
              <div className="absolute inset-0 pattern-dots" />
              <div className="relative">
                <Sparkles className="h-8 w-8 text-gold" />
                <p className="mt-4 text-[11px] font-bold tracking-[0.28em] uppercase text-gold">10 July 2027</p>
                <h3 className="font-display mt-2 text-3xl sm:text-4xl font-bold leading-tight">23rd Anniversary<br />Dedication Day</h3>
                <p className="mt-4 text-sky-100/90 text-sm leading-relaxed">A special day of dedication and thanksgiving for the ministry. Venue and programme to be confirmed by LPM leadership.</p>
                <p className="mt-5 inline-block rounded-full border border-gold/50 bg-white/10 px-4 py-1.5 text-sm italic text-gold-light">{MINISTRY.scriptureRef} — ministry scripture for 2027</p>
                <div className="mt-7"><Link href="/events/dedication-day-23rd-anniversary-2027-07-10" className="btn btn-gold !py-2.5 text-sm">View Anniversary Details</Link></div>
              </div>
            </article>
          </Reveal>
          <div className="lg:col-span-7 space-y-3">
            {featuredEvents.filter((e) => !e.anniversary).slice(0, 6).map((e, i) => (
              <Reveal key={e.slug} delay={i * 0.05}>
                <Link href={`/events/${e.slug}`} className="card card-hover flex items-center gap-4 p-4 sm:p-5">
                  <span className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-2xl bg-navy text-white">
                    <span className="font-display text-lg font-bold leading-none">{e.dateLabel.match(/\d+/)?.[0]}</span>
                    <span className="text-[10px] font-bold tracking-widest text-gold uppercase">{e.month.slice(0, 3)}</span>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display font-bold text-navy truncate">{e.title}</span>
                    <span className="mt-0.5 flex items-center gap-1 text-xs text-slate-500"><Clock className="h-3.5 w-3.5" /> {e.dateLabel} • {e.category}</span>
                  </span>
                  <ArrowRight className="h-5 w-5 text-royal shrink-0" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
        <p className="mt-8 text-center"><Link href="/calendar" className="btn btn-outline"><CalendarDays className="h-4 w-4" /> View Full 2027 Calendar</Link></p>
      </section>

      {/* 10 SCRIPTURE OF THE DAY */}
      <section className="relative overflow-hidden bg-navy py-16 sm:py-24 text-white">
        <Image src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?q=80&w=2400&auto=format&fit=crop" alt="" fill sizes="100vw" className="object-cover opacity-20" aria-hidden />
        <div className="absolute inset-0 bg-gradient-to-b from-navy via-navy/85 to-navy-deep" />
        <div className="relative mx-auto max-w-3xl px-5 sm:px-8 text-center">
          <Reveal>
            <BookOpen className="mx-auto h-9 w-9 text-gold" />
            <p className="mt-4 text-[11px] font-bold tracking-[0.3em] uppercase text-gold">Scripture of the Day</p>
            <blockquote className="font-display mt-5 text-2xl sm:text-4xl leading-snug font-semibold">“{verse.text}”</blockquote>
            <p className="mt-4 text-gold font-bold tracking-wide">{verse.reference}</p>
            <p className="mx-auto mt-5 max-w-xl text-sky-100/90 leading-relaxed">{verse.reflection}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <ShareVerse text={verse.text} reference={verse.reference} />
              <Link href="/bible" className="btn btn-outline-white !py-2.5 text-sm">Bible & Prayer Centre</Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 11 NAKOME TV */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-16 sm:py-24">
        <SectionHeading eyebrow="Nakome TV — Media Centre" title="EXPERIENCE THE MINISTRY" lead="Sermons, worship, choir performances, prayer sessions and church events on our official YouTube channel." />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {MEDIA_ITEMS.slice(0, 3).map((m, i) => (
            <Reveal key={m.id} delay={i * 0.08}>
              <a href={MINISTRY.youtube} target="_blank" rel="noreferrer" className="card card-hover group block overflow-hidden h-full">
                <span className="relative block h-48">
                  <Image src={m.thumbnail} alt={m.thumbnailAlt} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  <span className="absolute inset-0 bg-navy-deep/35 flex items-center justify-center"><span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-gold text-navy shadow-lift group-hover:scale-110 transition-transform"><PlayCircle className="h-7 w-7" /></span></span>
                  <span className="absolute top-3 left-3 rounded-full bg-navy/85 px-3 py-1 text-[11px] font-bold text-white uppercase tracking-wide">{m.category}</span>
                </span>
                <span className="block p-5"><span className="font-display block font-bold text-navy">{m.title}</span><span className="mt-1.5 block text-sm text-slate-600">{m.description}</span><span className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-royal">Watch on Nakome TV <YoutubeIcon className="h-4 w-4" /></span></span>
              </a>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-center"><a href={MINISTRY.youtube} target="_blank" rel="noreferrer" className="btn btn-royal"><YoutubeIcon className="h-4 w-4" /> Visit Nakome TV — {MINISTRY.youtubeHandle}</a></p>
        <p className="mt-3 text-center text-xs text-slate-500">Videos open on the official Nakome TV YouTube channel. Featured sermons will be embedded here once LPM confirms video links.</p>
      </section>

      {/* 12 WELCOME VISITORS */}
      <section className="relative overflow-hidden bg-navy-deep text-white">
        <div className="absolute inset-0 pattern-dots opacity-50" />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8 py-16 sm:py-24 text-center">
          <Reveal>
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-gold/15 ring-2 ring-gold/50"><HandHeart className="h-7 w-7 text-gold" /></span>
            <h2 className="font-display mt-6 text-3xl sm:text-5xl font-bold">THERE IS A PLACE FOR YOU HERE</h2>
            <p className="mx-auto mt-5 max-w-2xl text-sky-100/90 leading-relaxed text-base sm:text-lg">
              Whether you are looking for a church to worship in, seeking spiritual guidance, or wanting to learn more about the ministry, we welcome you.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Link href="/churches" className="btn btn-gold"><Church className="h-4 w-4" /> Find Your Church</Link>
              <Link href="/contact" className="btn btn-outline-white">Plan Your Visit</Link>
              <Link href="/contact" className="btn btn-white">Contact Us</Link>
            </div>
            <p className="mt-10 font-display italic text-gold-light">“{MINISTRY.scriptureText}” — {MINISTRY.scriptureRef}</p>
          </Reveal>
        </div>
      </section>

      {/* 13 FOOTER is in layout */}
      <div className="bg-cream"><div className="py-6"><MottoDivider /></div></div>
      <section className="bg-cream pb-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid gap-3 sm:grid-cols-3 text-sm text-slate-600">
          {[Music, Users, BookOpen].map((Icon, i) => (
            <div key={i} className="flex items-center gap-2.5 rounded-2xl bg-white border border-slate-200 px-5 py-4">
              <Icon className="h-5 w-5 text-royal shrink-0" />
              <span>{["Worship & choir life across our churches", "Fellowship for youth, women, men & families", "Bible teaching and prayer at the centre"][i]}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
