"use client";
import { useMemo, useState } from "react";
import { LayoutGrid, List, Map as MapIcon, Search } from "lucide-react";
import { BRANCHES } from "@/data/branches";
import { BranchCard } from "./BranchCard";
import { MapEmbed } from "@/components/ui/shared";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

type View = "grid" | "list" | "map";

export function ChurchDirectory() {
  const [q, setQ] = useState("");
  const [county, setCounty] = useState("All");
  const [ward, setWard] = useState("All");
  const [type, setType] = useState("All");
  const [view, setView] = useState<View>("grid");

  const counties = ["All", ...Array.from(new Set(BRANCHES.map((b) => b.county)))];
  const wards = ["All", ...Array.from(new Set(BRANCHES.map((b) => b.ward)))];

  const results = useMemo(() => BRANCHES.filter((b) => {
    const hay = `${b.name} ${b.pastorName ?? ""} ${b.ward} ${b.county} ${b.location}`.toLowerCase();
    return (!q || hay.includes(q.toLowerCase()))
      && (county === "All" || b.county === county)
      && (ward === "All" || b.ward === ward)
      && (type === "All" || b.type === type);
  }), [q, county, ward, type]);

  const sel = "field !py-2.5 text-sm";

  return (
    <div>
      <div className="card p-4 sm:p-5">
        <div className="grid gap-3 md:grid-cols-12">
          <label className="md:col-span-4 relative">
            <span className="sr-only">Search churches by name or pastor</span>
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-400" aria-hidden />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by church name, pastor, ward…" className="field !pl-10" aria-label="Search churches" />
          </label>
          <label className="md:col-span-2"><span className="sr-only">Filter by county</span><select value={county} onChange={(e) => setCounty(e.target.value)} className={sel} aria-label="Filter by county">{counties.map((c) => <option key={c}>{c}</option>)}</select></label>
          <label className="md:col-span-3"><span className="sr-only">Filter by ward</span><select value={ward} onChange={(e) => setWard(e.target.value)} className={sel} aria-label="Filter by ward">{wards.map((w) => <option key={w}>{w}</option>)}</select></label>
          <label className="md:col-span-2"><span className="sr-only">Filter by branch type</span><select value={type} onChange={(e) => setType(e.target.value)} className={sel} aria-label="Filter by branch type">{["All", "Headquarters", "Church", "Fellowship"].map((t) => <option key={t}>{t}</option>)}</select></label>
          <div className="md:col-span-1 flex md:justify-end" role="group" aria-label="View mode">
            {([["grid", LayoutGrid, "Grid view"], ["list", List, "List view"], ["map", MapIcon, "Map view"]] as const).map(([v, Icon, label]) => (
              <button key={v} type="button" onClick={() => setView(v)} aria-label={label} aria-pressed={view === v}
                className={cn("inline-flex h-11 w-11 items-center justify-center border", view === v ? "bg-navy text-gold border-navy" : "bg-white text-slate-500 border-slate-200 hover:bg-sky-light", v === "grid" && "rounded-l-xl", v === "map" && "rounded-r-xl")}>
                <Icon className="h-5 w-5" />
              </button>
            ))}
          </div>
        </div>
        <p className="mt-3 text-xs text-slate-500" role="status">{results.length} of {BRANCHES.length} listed congregations — initial directory. The official branch register is awaiting confirmation; more churches can be added at any time.</p>
      </div>

      {results.length === 0 ? (
        <div className="card mt-6 p-10 text-center">
          <p className="font-display text-xl font-bold text-navy">No churches match your search</p>
          <p className="mt-2 text-sm text-slate-600">Try a different name, ward or county — or clear the filters below.</p>
          <button type="button" onClick={() => { setQ(""); setCounty("All"); setWard("All"); setType("All"); }} className="btn btn-gold mt-5 !py-2.5 text-sm">Clear filters</button>
        </div>
      ) : view === "map" ? (
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {results.map((b, i) => (
            <Reveal key={b.slug} delay={(i % 2) * 0.06}>
              <div className="card p-5 h-full">
                <h3 className="font-display text-lg font-bold text-navy">{b.name}</h3>
                <p className="text-xs font-semibold text-royal uppercase tracking-wide mt-0.5">{b.location}</p>
                <div className="mt-4"><MapEmbed query={b.mapQuery} title={`Map — ${b.name}, ${b.location}`} heightClass="h-56" /></div>
                <p className="mt-3 text-xs text-slate-500">{b.mapQuery ? "General area shown — exact church pin awaiting official confirmation." : "Location awaiting official confirmation."}</p>
              </div>
            </Reveal>
          ))}
        </div>
      ) : (
        <div className={view === "grid" ? "mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3" : "mt-8 space-y-5"}>
          {results.map((b, i) => (
            <Reveal key={b.slug} delay={(i % 3) * 0.06}><BranchCard branch={b} list={view === "list"} /></Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
