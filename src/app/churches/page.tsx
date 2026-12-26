import type { Metadata } from "next";
import { ChurchDirectory } from "@/components/branches/ChurchDirectory";
import { BranchCard } from "@/components/branches/BranchCard";
import { PageHero, MottoDivider } from "@/components/ui/shared";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { BRANCHES, HEADQUARTERS } from "@/data/branches";
import { MINISTRY } from "@/data/ministry";

export const metadata: Metadata = { title: "Our Churches — Find a Church", description: "Find your place of worship: Nakome Mission Church (Headquarters, Mwibale), Kandai, Kajomba, Khabondi, Mahanga and the Nairobi/Kangemi fellowship of The Living Prophetic Ministries, Bungoma." };

export default function ChurchesPage() {
  return (
    <>
      <PageHero eyebrow="Our Churches" title="FIND YOUR PLACE OF WORSHIP" lead="One ministry, many churches, one family. Search our congregations, open a church's own page, and get directions from Nakome Headquarters." scripture={`${MINISTRY.scriptureText} — ${MINISTRY.scriptureRef}`}
        image="https://images.unsplash.com/photo-1438232992991-995b7058bbb3?q=80&w=2000&auto=format&fit=crop" imageAlt="Sunlit church interior" />
      <div className="py-6"><MottoDivider /></div>
      <section className="mx-auto max-w-7xl px-5 sm:px-8 pb-16 sm:pb-20">
        <Reveal>
          <div className="max-w-3xl">
            <BranchCard branch={HEADQUARTERS} list />
          </div>
          <p className="mt-3 text-xs text-slate-500">↑ Our headquarters — begin here, then explore every congregation below. This directory begins with initial research records and grows as LPM confirms each church.</p>
        </Reveal>
        <div className="mt-10"><ChurchDirectory /></div>
        <Reveal className="mt-12">
          <div className="card p-7 text-center">
            <SectionHeading eyebrow="Growing Together" title="MORE CHURCHES JOINING THE FAMILY" lead="This directory is built to grow. As new congregations are confirmed and established, each will receive its own page with leadership, map, directions and gallery — no need to rebuild the website." />
            <p className="mt-5 text-sm text-slate-500">Directory currently lists {BRANCHES.length} congregations from initial research — this is not claimed to be the ministry's total number of churches.</p>
          </div>
        </Reveal>
      </section>
    </>
  );
}
