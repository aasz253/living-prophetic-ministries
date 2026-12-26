import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Navigation } from "lucide-react";
import type { Branch } from "@/types";
import { directionsUrl } from "@/data/branches";

export function BranchCard({ branch, list = false }: { branch: Branch; list?: boolean }) {
  return (
    <article className={`card card-hover overflow-hidden flex ${list ? "flex-col sm:flex-row" : "flex-col"}`}>
      <div className={`relative shrink-0 ${list ? "h-52 sm:h-auto sm:w-72" : "h-52"}`}>
        <Image src={branch.image} alt={branch.imageAlt} fill sizes="(max-width:768px) 100vw, 400px" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/70 via-transparent to-transparent" />
        {branch.isHeadquarters && <span className="absolute top-3 left-3 rounded-full bg-gold px-3 py-1 text-[11px] font-bold tracking-wide text-navy uppercase">Headquarters</span>}
        {branch.type === "Fellowship" && <span className="absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold tracking-wide text-royal uppercase">Reported Fellowship</span>}
        <span className="sr-only">Photograph awaiting official branch image</span>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-xl font-bold text-navy">{branch.name}</h3>
        <p className="mt-1 text-xs font-semibold tracking-wider uppercase text-royal">{branch.designation}</p>
        <p className="mt-3 flex items-start gap-1.5 text-sm text-slate-600"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden />{branch.location}</p>
        <p className="mt-2 text-sm text-slate-500"><span className="font-semibold text-slate-600">Pastor:</span> {branch.pastorName ?? "To be confirmed"}</p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{branch.introduction}</p>
        <p className="mt-3"><span className="pending-badge">{branch.verification === "verified" ? "Location — verify pin" : branch.verification === "reported-fellowship" ? "Status awaiting confirmation" : "Details awaiting confirmation"}</span></p>
        <div className="mt-5 flex flex-wrap gap-2.5">
          <Link href={`/churches/${branch.slug}`} className="btn btn-royal !py-2.5 !px-4 text-sm">Explore Church <ArrowRight className="h-4 w-4" /></Link>
          <a href={directionsUrl(branch.directionsQuery)} target="_blank" rel="noreferrer" className="btn btn-outline !py-2.5 !px-4 text-sm"><Navigation className="h-4 w-4" /> Directions</a>
        </div>
      </div>
    </article>
  );
}
