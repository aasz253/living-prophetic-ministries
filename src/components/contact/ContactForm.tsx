"use client";
import { useState } from "react";
import { CheckCircle2, Info, Send } from "lucide-react";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  if (sent) return (
    <div className="rounded-2xl border border-lpm-green/40 bg-green-50 p-6 text-center" role="status">
      <CheckCircle2 className="mx-auto h-10 w-10 text-lpm-green" />
      <p className="font-display mt-3 text-xl font-bold text-navy">Thank you for writing</p>
      <p className="mt-2 text-sm text-slate-600">This preview form is not yet connected to the ministry&apos;s inbox, so your message was <strong>not transmitted</strong>. Please contact headquarters or your branch pastor directly until official contact details are published here.</p>
      <button type="button" onClick={() => setSent(false)} className="btn btn-outline mt-5 !py-2.5 text-sm">Write another message</button>
    </div>
  );
  return (
    <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-4">
      <div className="flex gap-2 rounded-xl border border-gold/60 bg-gold-light px-4 py-3 text-xs text-amber-900">
        <Info className="h-4 w-4 shrink-0 mt-0.5" aria-hidden />
        <span><strong>Frontend preview:</strong> messages are not sent or stored yet. Official email/phone will appear here once confirmed by LPM.</span>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div><label htmlFor="c-name" className="label">Full name *</label><input id="c-name" required className="field" placeholder="Your full name" autoComplete="name" /></div>
        <div><label htmlFor="c-contact" className="label">Email or phone *</label><input id="c-contact" required className="field" placeholder="How can we reach you?" autoComplete="email" /></div>
      </div>
      <div><label htmlFor="c-type" className="label">Enquiry type</label>
        <select id="c-type" className="field"><option>General enquiry</option><option>Prayer enquiry</option><option>Partnership enquiry</option><option>Plan a visit</option><option>Church / branch information</option><option>Media & Nakome TV</option><option>Other</option></select></div>
      <div><label htmlFor="c-church" className="label">Nearest LPM church (optional)</label><input id="c-church" className="field" placeholder="e.g. Nakome, Kandai, Kajomba…" /></div>
      <div><label htmlFor="c-msg" className="label">Message *</label><textarea id="c-msg" required rows={5} className="field resize-none" placeholder="How can we help you?" /></div>
      <button type="submit" className="btn btn-gold w-full sm:w-auto"><Send className="h-4 w-4" /> Send Message (Preview)</button>
    </form>
  );
}
