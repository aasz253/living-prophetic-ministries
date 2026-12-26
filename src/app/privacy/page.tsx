import type { Metadata } from "next";
import { PageHero } from "@/components/ui/shared";
import { Reveal } from "@/components/ui/Reveal";
import { MINISTRY } from "@/data/ministry";

export const metadata: Metadata = { title: "Privacy Policy", description: "How The Living Prophetic Ministries website handles information. Phase One is a frontend only — prayer and contact forms do not transmit or store personal data." };

export default function PrivacyPage() {
  const sections: [string, string[]][] = [
    ["1. Who we are", [`This website is the official frontend for The Living Prophetic Ministries (headquarters: Nakome Mission Church, Mwibale, East Sang'alo Ward, Kanduyi Constituency, Bungoma County, Kenya).`, `Official contact details (email/telephone) will be published here once confirmed by ministry leadership.`]],
    ["2. Forms on this website (Phase One)", ["Contact and prayer-request forms on this site are frontend previews only. They do not send, transmit or store your information — no data leaves your browser when you submit them.", "Do not rely on these preview forms for urgent matters. Please contact headquarters or your branch pastor directly. Once the ministry's official communication system is connected, this policy will be updated before any submission is enabled."]],
    ["3. Maps & external services", ["Church location maps are embedded from Google Maps and load only when you view a church/contact page; Google's own privacy policy applies to that service.", "“Get Directions” and “Visit Nakome TV” links open external Google Maps / YouTube pages in a new tab."]],
    ["4. Cookies & analytics", ["This Phase One website does not set marketing cookies and runs no advertising trackers. Essential hosting/analytics, if enabled later by LPM, will be disclosed here first."]],
    ["5. Information we publish", ["Leader names, photographs and biographies are published only once confirmed by LPM leadership. Unconfirmed details are clearly marked as awaiting confirmation and no personal telephone numbers or private emails are published."]],
    ["6. Your rights & updates", ["You may ask the ministry to correct or remove personal information published about you by contacting headquarters through the contact details above.", "This policy will be updated when backend services (forms delivery, accounts, giving) are introduced in a later phase."]],
  ];
  return (
    <>
      <PageHero eyebrow="Legal" title="PRIVACY POLICY" lead="Transparent handling of information on the official LPM website — Phase One forms are previews and do not transmit data." scripture={`${MINISTRY.scriptureText} — ${MINISTRY.scriptureRef}`} image="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?q=80&w=2000&auto=format&fit=crop" imageAlt="Books and study" />
      <section className="mx-auto max-w-3xl px-5 sm:px-8 py-12 sm:py-16 space-y-8">
        {sections.map(([t, ps], i) => (
          <Reveal key={t} delay={i * 0.03}>
            <article className="card p-7"><h2 className="font-display text-xl font-bold text-navy">{t}</h2>{ps.map((p, j) => <p key={j} className="mt-3 leading-relaxed text-slate-600 text-sm sm:text-base">{p}</p>)}</article>
          </Reveal>
        ))}
        <p className="text-center text-xs text-slate-400">Last updated: at launch (Phase One frontend). Official ministry contact details to be inserted on confirmation.</p>
      </section>
    </>
  );
}
