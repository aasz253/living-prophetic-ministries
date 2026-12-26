import Image from "next/image";
import Link from "next/link";
import { Camera, MapPin } from "lucide-react";
import { Reveal } from "./Reveal";

export function PageHero({ eyebrow, title, lead, scripture, image, imageAlt }: {
  eyebrow: string; title: string; lead?: string; scripture?: string; image: string; imageAlt: string;
}) {
  return (
    <section className="relative overflow-hidden bg-navy-deep text-white">
      <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="object-cover opacity-35" />
      <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/70 via-navy/80 to-navy-deep" />
      <div className="absolute inset-0 pattern-dots opacity-40" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 pt-20 pb-16 sm:pt-28 sm:pb-24 text-center">
        <Reveal>
          <span className="text-[11px] font-bold tracking-[0.3em] uppercase text-gold">{eyebrow}</span>
          <h1 className="font-display mt-4 text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08]">{title}</h1>
          {lead && <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg text-sky-100/90 leading-relaxed">{lead}</p>}
          {scripture && (
            <p className="mx-auto mt-8 max-w-xl rounded-2xl border border-white/20 bg-white/10 backdrop-blur px-6 py-4 font-display italic text-gold-light text-lg">
              “{scripture}”
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}

export function AvatarPlaceholder({ name, label, size = "lg" }: { name?: string | null; label: string; size?: "sm" | "lg" }) {
  const initials = name ? name.split(" ").map((w) => w[0]).slice(0, 2).join("") : null;
  return (
    <div className={`relative flex ${size === "lg" ? "h-44 w-44" : "h-20 w-20"} mx-auto items-center justify-center rounded-full bg-gradient-to-br from-navy to-royal text-white ring-4 ring-gold/70 shadow-lift overflow-hidden`}>
      <div className="absolute inset-0 pattern-dots" />
      {initials ? (
        <span className="relative font-display text-4xl font-bold">{initials}</span>
      ) : (
        <span className="relative text-center px-3">
          <Camera className="mx-auto h-7 w-7 text-gold" aria-hidden />
          <span className="block mt-1 text-[10px] font-bold tracking-widest uppercase text-sky-100">Photo awaiting<br />confirmation</span>
        </span>
      )}
      <span className="sr-only">{label}</span>
    </div>
  );
}

export function PendingNote({ children }: { children: React.ReactNode }) {
  return (
    <p className="rounded-xl border border-gold/60 bg-gold-light px-4 py-3 text-sm text-amber-900 flex gap-2">
      <Camera className="h-4 w-4 mt-0.5 shrink-0" aria-hidden /><span>{children}</span>
    </p>
  );
}

export function MapEmbed({ query, title, heightClass = "h-80" }: { query: string | null; title: string; heightClass?: string }) {
  if (!query) {
    return (
      <div className={`${heightClass} rounded-2xl border-2 border-dashed border-slate-300 bg-sky-light pattern-dots-dark flex flex-col items-center justify-center text-center px-6`}>
        <MapPin className="h-10 w-10 text-royal mb-3" aria-hidden />
        <p className="font-display text-xl font-bold text-navy">Location awaiting official confirmation</p>
        <p className="mt-2 text-sm text-slate-600 max-w-md">No map marker is shown until the exact church location is verified by LPM leadership.</p>
      </div>
    );
  }
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-card">
      <iframe title={title} src={`https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`} className={`w-full ${heightClass}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
    </div>
  );
}

export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-slate-500 flex flex-wrap items-center gap-1.5">
      {items.map((it, i) => (
        <span key={i} className="inline-flex items-center gap-1.5">
          {i > 0 && <span aria-hidden>/</span>}
          {it.href ? <Link href={it.href} className="hover:text-royal font-medium">{it.label}</Link> : <span className="text-navy font-semibold" aria-current="page">{it.label}</span>}
        </span>
      ))}
    </nav>
  );
}

export function MottoDivider({ light = false }: { light?: boolean }) {
  return (
    <div className="divider-motto mx-auto w-full max-w-7xl px-5" aria-hidden>
      <span className={`text-[11px] sm:text-xs font-bold tracking-[0.3em] uppercase ${light ? "text-gold" : "text-royal"}`}>Faith • Unity • Love • Progress</span>
    </div>
  );
}
