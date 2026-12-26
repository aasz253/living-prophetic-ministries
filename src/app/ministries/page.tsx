import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Globe, HandHeart, Heart, Megaphone, Music, Shield, Sparkles, Users } from "lucide-react";
import { PageHero, MottoDivider } from "@/components/ui/shared";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { MINISTRIES } from "@/data/ministries";
import { MINISTRY } from "@/data/ministry";

export const metadata: Metadata = { title: "Ministries & Departments", description: "Prayer, evangelism, worship, youth, women's, men's and children's ministries, discipleship, Bible teaching, pastoral care and community outreach at The Living Prophetic Ministries." };

const ICONS: Record<string, typeof Music> = { Hands: HandHeart, Megaphone, Music, Users, Heart, Shield, Sparkles, BookOpen, BookMarked: BookOpen, HandHeart, Globe };

export default function MinistriesPage() {
  return (
    <>
      <PageHero eyebrow="Ministries & Departments" title="GROWING TOGETHER IN CHRIST" lead="Discover how you can belong, grow and serve — in prayer, worship, teaching, youth and women's fellowship, evangelism and care for our communities." scripture={`${MINISTRY.scriptureText} — ${MINISTRY.scriptureRef}`}
        image="https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=2000&auto=format&fit=crop" imageAlt="Ministry family together" />
      <div className="py-6"><MottoDivider /></div>
      <section className="mx-auto max-w-7xl px-5 sm:px-8 pb-16 sm:pb-24">
        <p className="max-w-3xl text-sm text-slate-500 mb-8">The departments below are presented as proposed categories from initial research. LPM leadership will confirm the official department names, coordinators and programmes — each page is ready to receive them.</p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {MINISTRIES.map((m, i) => {
            const Icon = ICONS[m.icon] ?? Users;
            return (
              <Reveal key={m.slug} delay={(i % 3) * 0.06}>
                <Link href={`/ministries/${m.slug}`} className="card card-hover group block overflow-hidden h-full">
                  <span className="relative block h-44">
                    <Image src={m.image} alt={m.imageAlt} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    <span className="absolute inset-0 bg-gradient-to-t from-navy-deep/70 to-transparent" />
                    <span className="absolute bottom-3.5 left-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gold text-navy"><Icon className="h-5 w-5" /></span>
                  </span>
                  <span className="block p-6">
                    <span className="font-display block text-xl font-bold text-navy">{m.name}</span>
                    <span className="mt-1.5 block text-sm text-slate-600 leading-relaxed">{m.tagline}</span>
                    <span className="pending-badge mt-4">Category awaiting confirmation</span>
                    <span className="mt-4 flex items-center gap-1.5 text-sm font-bold text-royal">Explore ministry <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" /></span>
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
        <Reveal className="mt-12">
          <div className="rounded-3xl bg-navy text-white p-8 sm:p-10 text-center relative overflow-hidden">
            <div className="absolute inset-0 pattern-dots opacity-30" />
            <div className="relative">
              <SectionHeading dark eyebrow="Get Involved" title="THERE IS A PLACE FOR YOU TO SERVE" lead="Tell us where your heart leads you — prayer, music, teaching, youth, outreach — and we will help you connect with the right team at your local church." />
              <Link href="/contact" className="btn btn-gold mt-7">Contact the Ministry</Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
