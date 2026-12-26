import type { Metadata } from "next";
import { PageHero, MottoDivider } from "@/components/ui/shared";
import { BibleExplorer } from "@/components/bible/BibleExplorer";
import { dailyVerse } from "@/data/scriptures";
import { MINISTRY } from "@/data/ministry";

export const metadata: Metadata = { title: "Bible & Prayer Centre", description: "Daily Scripture, Bible verses by theme (Faith, Love, Unity, Prayer, Hope), prayer guidance and topics, reading plans and a prayer request preview form from The Living Prophetic Ministries." };

export default function BiblePage() {
  return (
    <>
      <PageHero eyebrow="Bible & Prayer Centre" title="THE WORD & PRAYER" lead="Daily Scripture, verses for every season of life, prayer guidance and reading plans — grow your faith with the LPM family." scripture={`${MINISTRY.scriptureText} — ${MINISTRY.scriptureRef}`}
        image="https://images.unsplash.com/photo-1504052434569-70ad5836ab65?q=80&w=2000&auto=format&fit=crop" imageAlt="Reading and studying the Bible" />
      <div className="py-6"><MottoDivider /></div>
      <section className="mx-auto max-w-7xl px-5 sm:px-8 pb-16 sm:pb-24">
        <BibleExplorer daily={dailyVerse()} />
      </section>
    </>
  );
}
