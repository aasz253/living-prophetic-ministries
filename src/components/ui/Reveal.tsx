"use client";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({ eyebrow, title, lead, align = "center", dark = false }: {
  eyebrow: string; title: string; lead?: string; align?: "center" | "left"; dark?: boolean;
}) {
  return (
    <Reveal className={align === "center" ? "text-center mx-auto max-w-3xl" : "max-w-3xl"}>
      <span className="text-[11px] font-bold tracking-[0.28em] uppercase text-royal">{eyebrow}</span>
      <span className="gold-rule block mt-3 mb-4" style={align === "center" ? { marginInline: "auto" } : undefined} />
      <h2 className={`font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.12] ${dark ? "text-white" : "text-navy"}`}>{title}</h2>
      {lead && <p className={`mt-4 text-base sm:text-lg leading-relaxed ${dark ? "text-sky-100/85" : "text-slate-600"}`}>{lead}</p>}
    </Reveal>
  );
}
