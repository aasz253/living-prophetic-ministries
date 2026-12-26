"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Check, Share2 } from "lucide-react";

export function AnimatedNumber({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let raf = 0; const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 1200);
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);
  return <span ref={ref}>{n}{suffix}</span>;
}

export function ShareVerse({ text, reference }: { text: string; reference: string }) {
  const [copied, setCopied] = useState(false);
  async function share() {
    const payload = { title: "The Living Prophetic Ministries", text: `“${text}” — ${reference}\nFaith • Unity • Love • Progress` };
    try {
      if (navigator.share) { await navigator.share(payload); return; }
      throw new Error("no share");
    } catch {
      try { await navigator.clipboard.writeText(`${payload.text}`); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* noop */ }
    }
  }
  return (
    <button type="button" onClick={share} className="btn btn-gold !py-2.5 text-sm">
      {copied ? <><Check className="h-4 w-4" /> Copied</> : <><Share2 className="h-4 w-4" /> Share Verse</>}
    </button>
  );
}

export function motionFade(delay = 0) {
  return {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" } as const,
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
  };
}
