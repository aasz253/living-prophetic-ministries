import Link from "next/link";
import { Mail, MapPin, PlayCircle } from "lucide-react";
import { YoutubeIcon, FacebookIcon, InstagramIcon } from "@/components/ui/SocialIcons";
import { Logo } from "@/components/ui/Logo";
import { MINISTRY } from "@/data/ministry";
import { BRANCHES } from "@/data/branches";

const QUICK = [
  ["Home", "/"], ["About LPM", "/about"], ["Our History", "/history"], ["Leadership", "/leadership"],
  ["Our Churches", "/churches"], ["Ministries", "/ministries"], ["Events & Calendar", "/events"],
  ["2027 Calendar", "/calendar"], ["Media Centre", "/media"], ["Bible & Prayer", "/bible"],
];

export function Footer() {
  return (
    <footer className="bg-navy-deep text-white">
      <div className="h-1.5 bg-gradient-to-r from-royal via-gold to-royal" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-14 pb-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" aria-label="LPM Home"><Logo dark /></Link>
            <p className="mt-5 text-sm leading-relaxed text-sky-100/85">
              The Living Prophetic Ministries — a Christian family united through worship, prayer,
              biblical teaching, evangelism and service across our churches in Bungoma and beyond.
            </p>
            <p className="mt-4 font-display text-lg font-bold tracking-[0.14em] text-gold">FAITH • UNITY • LOVE • PROGRESS</p>
            <p className="mt-2 text-sm italic text-sky-100/75">“{MINISTRY.scriptureText}”<br /><span className="not-italic font-semibold text-gold">— {MINISTRY.scriptureRef}</span></p>
            <div className="mt-5 flex gap-2.5">
              <a href={MINISTRY.youtube} target="_blank" rel="noreferrer" aria-label="LPM on YouTube — Nakome TV" className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-gold hover:text-navy transition-colors"><YoutubeIcon className="h-5 w-5" /></a>
              <a href="#" aria-label="LPM on Facebook (link to be confirmed)" className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-gold hover:text-navy transition-colors"><FacebookIcon className="h-5 w-5" /></a>
              <a href="#" aria-label="LPM on Instagram (link to be confirmed)" className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-gold hover:text-navy transition-colors"><InstagramIcon className="h-5 w-5" /></a>
              <Link href="/contact" aria-label="Contact LPM by email form" className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-gold hover:text-navy transition-colors"><Mail className="h-5 w-5" /></Link>
            </div>
          </div>

          <nav className="lg:col-span-2" aria-label="Quick links">
            <h3 className="text-sm font-bold tracking-[0.18em] uppercase text-gold">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK.map(([label, href]) => (
                <li key={href + label}><Link href={href} className="text-sky-100/85 hover:text-gold">{label}</Link></li>
              ))}
            </ul>
          </nav>

          <nav className="lg:col-span-3" aria-label="Our churches">
            <h3 className="text-sm font-bold tracking-[0.18em] uppercase text-gold">Our Churches</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {BRANCHES.map((b) => (
                <li key={b.slug}><Link href={`/churches/${b.slug}`} className="text-sky-100/85 hover:text-gold">{b.name}{b.isHeadquarters ? " — Headquarters" : ""}</Link></li>
              ))}
              <li><Link href="/churches" className="font-semibold text-gold hover:underline">View &amp; search all churches →</Link></li>
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold tracking-[0.18em] uppercase text-gold">Headquarters</h3>
            <p className="mt-4 flex gap-2 text-sm leading-relaxed text-sky-100/85">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
              <span>{MINISTRY.headquarters.name}<br />{MINISTRY.headquarters.address}</span>
            </p>
            <p className="mt-4 text-sm text-sky-100/75">
              Telephone &amp; email: <span className="text-gold-light font-medium">awaiting official confirmation</span>.
              Please use the <Link href="/contact" className="underline hover:text-gold">contact page</Link> for enquiries.
            </p>
            <Link href="/contact" className="btn btn-gold mt-5 !py-2.5 text-sm w-full sm:w-auto"><PlayCircle className="h-4 w-4 sr-only" /> Plan Your Visit</Link>
          </div>
        </div>

        <div className="divider-motto mt-12" aria-hidden><span className="text-[11px] font-bold tracking-[0.3em] uppercase text-gold">May God Bless Our Ministry</span></div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-sky-100/70">
          <p>© {new Date().getFullYear()} The Living Prophetic Ministries. All rights reserved.</p>
          <p className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-gold">Privacy Policy</Link>
            <span aria-hidden>•</span>
            <span>Temporary emblem placeholder — official logo to be supplied (PNG/SVG).</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
