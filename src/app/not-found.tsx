import Link from "next/link";
import { BookOpen, Church } from "lucide-react";
import { MINISTRY } from "@/data/ministry";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-navy-deep text-white">
      <div className="absolute inset-0 pattern-dots opacity-40" />
      <div className="relative mx-auto max-w-3xl px-5 py-24 sm:py-32 text-center">
        <p className="font-display text-7xl sm:text-8xl font-bold text-gold">404</p>
        <h1 className="font-display mt-4 text-3xl sm:text-4xl font-bold">This page could not be found</h1>
        <p className="mx-auto mt-4 max-w-lg text-sky-100/90">The page you are looking for may have moved. Return home, find a church, or explore the 2027 calendar.</p>
        <p className="mt-5 font-display italic text-gold-light">“{MINISTRY.scriptureText}” — {MINISTRY.scriptureRef}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-gold">Go to Homepage</Link>
          <Link href="/churches" className="btn btn-outline-white"><Church className="h-4 w-4" /> Find a Church</Link>
          <Link href="/bible" className="btn bg-white/10 text-white hover:bg-white/20"><BookOpen className="h-4 w-4" /> Bible & Prayer</Link>
        </div>
      </div>
    </section>
  );
}
