import { cn } from "@/lib/utils";

/**
 * TEMPORARY placeholder emblem. The official LPM emblem (heart, dove, cross,
 * green leaves, circular lettering — as on the 2027 calendar) must be supplied
 * as a transparent PNG/SVG and placed in public/images/branding/logo.png.
 * Until then this clean monogram mark is used consistently — it is NOT
 * presented as the official emblem. See README "Still required from LPM".
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 96" className={className} role="img" aria-label="LPM emblem placeholder">
      <circle cx="48" cy="48" r="46" fill="#082B67" />
      <circle cx="48" cy="48" r="46" fill="none" stroke="#F5C52D" strokeWidth="3" />
      <circle cx="48" cy="48" r="38" fill="none" stroke="#F5C52D" strokeWidth="1" opacity="0.7" />
      {/* cross */}
      <path d="M48 22v18M40 31h16" stroke="#F5C52D" strokeWidth="4" strokeLinecap="round" />
      {/* heart */}
      <path
        d="M48 78C36 68 28 60.5 28 51c0-6.5 4.5-11 10-11 4 0 7.5 2 10 5 2.5-3 6-5 10-5 5.5 0 10 4.5 10 11 0 9.5-8 17-20 27z"
        fill="#C62828" stroke="#fff" strokeWidth="2"
      />
      {/* dove suggestion: white wing arc */}
      <path d="M38 58c4-7 10-10 17-9-3 2-4 4-4 7 4-1 7 0 9 2-6 4-15 4-22 0z" fill="#fff" />
      <text x="48" y="72" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff" letterSpacing="2">LPM</text>
    </svg>
  );
}

export function Logo({ dark = false, compact = false, className }: { dark?: boolean; compact?: boolean; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <LogoMark className="h-11 w-11 shrink-0 sm:h-12 sm:w-12" />
      {!compact && (
        <span className="leading-tight">
          <span className={cn("block font-display text-[15px] font-bold tracking-wide sm:text-base", dark ? "text-white" : "text-navy")}>
            THE LIVING PROPHETIC
          </span>
          <span className={cn("block text-[10px] font-bold tracking-[0.32em] sm:text-[11px]", dark ? "text-gold" : "text-royal")}>
            MINISTRIES
          </span>
          <span className={cn("mt-0.5 hidden text-[9px] font-medium tracking-[0.18em] uppercase sm:block", dark ? "text-sky" : "text-slate-500")}>
            Faith • Unity • Love • Progress
          </span>
        </span>
      )}
    </span>
  );
}
