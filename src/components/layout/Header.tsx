"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, CalendarDays, ChevronDown, Church, Menu, PlayCircle, X } from "lucide-react";
import { YoutubeIcon } from "@/components/ui/SocialIcons";
import { Logo } from "@/components/ui/Logo";
import { MINISTRY } from "@/data/ministry";
import { cn } from "@/lib/utils";

type NavItem = { label: string; href: string; children?: { label: string; href: string; desc: string }[] };

const NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about", children: [
    { label: "About LPM", href: "/about", desc: "Who we are, our beliefs & structure" },
    { label: "Our History", href: "/history", desc: "Heritage timeline & photo archive" },
    { label: "Leadership", href: "/leadership", desc: "Central & branch leadership directory" },
  ]},
  { label: "Our Churches", href: "/churches" },
  { label: "Ministries", href: "/ministries" },
  { label: "Events & Calendar", href: "/events", children: [
    { label: "Events", href: "/events", desc: "All 2027 ministry events" },
    { label: "2027 Calendar", href: "/calendar", desc: "Mission Council annual calendar" },
  ]},
  { label: "Media Centre", href: "/media" },
  { label: "Bible & Prayer", href: "/bible" },
  { label: "Contact", href: "/contact" },
];

const isActive = (path: string, href: string) => href === "/" ? path === "/" : path === href || path.startsWith(href + "/");

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDrop, setOpenDrop] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => { setOpen(false); setOpenDrop(null); }, [pathname]);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [open]);

  return (
    <header className="sticky top-0 z-50">
      {/* Top strip */}
      <div className="bg-navy-deep text-white text-[12px]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 sm:px-8 py-1.5">
          <p className="truncate tracking-wide"><span className="text-gold font-bold">{MINISTRY.scriptureRef}</span> <span className="text-sky-100/90 hidden sm:inline">— “{MINISTRY.scriptureText}”</span></p>
          <a href={MINISTRY.youtube} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 font-semibold hover:text-gold shrink-0"><YoutubeIcon className="h-4 w-4 text-gold" /> Nakome TV</a>
        </div>
      </div>

      <div className={cn("bg-white/97 backdrop-blur border-b border-slate-200 transition-shadow", scrolled && "shadow-[0_8px_30px_rgba(8,43,103,0.12)]")}>
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 sm:px-8 py-3">
          <Link href="/" aria-label="The Living Prophetic Ministries — Home" className="shrink-0"><Logo /></Link>

          {/* Desktop nav */}
          <nav aria-label="Primary" className="hidden xl:flex items-center gap-0.5">
            {NAV.map((item) => {
              const active = isActive(pathname, item.href) || item.children?.some((c) => isActive(pathname, c.href));
              return (
                <span key={item.label} className="relative"
                  onMouseEnter={() => item.children && setOpenDrop(item.label)}
                  onMouseLeave={() => setOpenDrop(null)}>
                  <Link href={item.href} aria-current={isActive(pathname, item.href) ? "page" : undefined}
                    className={cn("relative inline-flex items-center gap-1 rounded-lg px-3 py-2.5 text-[13.5px] font-semibold transition-colors",
                      active ? "text-royal" : "text-navy hover:text-royal hover:bg-sky-light")}>
                    {item.label}
                    {item.children && <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", openDrop === item.label && "rotate-180")} />}
                    {active && <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded bg-gold" />}
                  </Link>
                  <AnimatePresence>
                    {item.children && openDrop === item.label && (
                      <motion.span initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }} transition={{ duration: 0.18 }}
                        className="absolute left-0 top-full z-50 block w-72 pt-2">
                        <span className="block overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-lift">
                          {item.children.map((c) => (
                            <Link key={c.href + c.label} href={c.href} className="block rounded-xl px-4 py-3 hover:bg-sky-light">
                              <span className="block text-sm font-bold text-navy">{c.label}</span>
                              <span className="block text-xs text-slate-500 mt-0.5">{c.desc}</span>
                            </Link>
                          ))}
                        </span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </span>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <Link href="/churches" className="btn btn-royal !py-2.5 !px-4 text-sm"><Church className="h-4 w-4" /> Find a Church</Link>
            <Link href="/contact" className="btn btn-gold !py-2.5 !px-4 text-sm"><PlayCircle className="h-4 w-4 sr-only" /> Join Us</Link>
          </div>

          <button type="button" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open}
            className="xl:hidden inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-300 text-navy hover:bg-sky-light">
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.button aria-label="Close menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] bg-navy-deep/60 backdrop-blur-sm xl:hidden" onClick={() => setOpen(false)} />
            <motion.aside initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed inset-y-0 right-0 z-[70] flex w-[88%] max-w-sm flex-col bg-navy text-white shadow-lift xl:hidden" role="dialog" aria-label="Menu">
              <div className="flex items-center justify-between border-b border-white/15 px-5 py-4">
                <Logo dark />
                <button onClick={() => setOpen(false)} aria-label="Close menu" className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 hover:bg-white/20"><X className="h-6 w-6" /></button>
              </div>
              <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
                {NAV.flatMap<{ label: string; href: string }>((item) => item.children ? item.children.map((c) => ({ label: c.label, href: c.href })) : [{ label: item.label, href: item.href }]).map((item) => (
                  <Link key={item.label + item.href} href={item.href}
                    className={cn("flex items-center justify-between rounded-xl px-4 py-3.5 text-[15px] font-semibold",
                      isActive(pathname, item.href) ? "bg-gold text-navy" : "hover:bg-white/10 text-white")}>
                    {item.label}
                  </Link>
                ))}
                <div className="pt-3 pb-1 px-1 text-[11px] font-bold tracking-[0.25em] uppercase text-gold">Faith • Unity • Love • Progress</div>
                <p className="px-4 text-sm text-sky-100/80 italic font-display">“{MINISTRY.scriptureText}” — {MINISTRY.scriptureRef}</p>
              </nav>
              <div className="space-y-2.5 border-t border-white/15 p-5">
                <Link href="/churches" className="btn btn-gold w-full"><Church className="h-4 w-4" /> Find a Church</Link>
                <Link href="/contact" className="btn btn-outline-white w-full">Join Us / Plan Your Visit</Link>
                <Link href="/bible" className="btn w-full bg-white/10 text-white hover:bg-white/20"><BookOpen className="h-4 w-4" /> Bible & Prayer</Link>
                <Link href="/calendar" className="btn w-full bg-white/10 text-white hover:bg-white/20"><CalendarDays className="h-4 w-4" /> 2027 Calendar</Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
