import type { HistoricalMilestone } from "@/types";

/**
 * No historical dates are invented. Unknown dates stay as clear placeholders.
 * The only dated reference is the 2027 calendar's own description of the
 * 10 July 2027 Dedication Day as the "23rd Anniversary" — we do not infer a
 * founding year from it without LPM confirmation.
 */
export const HISTORY: HistoricalMilestone[] = [
  {
    id: "founding",
    period: "Founding date awaiting confirmation",
    title: "The Founding of the Ministry",
    description:
      "The Living Prophetic Ministries began with faithful men and women who gathered to worship, pray and proclaim the Gospel. The founding date, place and full founding story are awaiting official confirmation from ministry leadership and founding elders.",
    image: null,
    imageAlt: "Historical photograph to be supplied by LPM archives",
    verification: "awaiting-confirmation",
    verificationNote: "Date and details awaiting LPM confirmation.",
  },
  {
    id: "founding-elders",
    period: "Founding elders — details awaiting confirmation",
    title: "Founding Elders & Early Leaders",
    description:
      "Preliminary research references Mzee Richard Jeremiah as a founding elder. The recognised founding leaders, their stories and photographs will be preserved here once confirmed.",
    image: null,
    imageAlt: "Founding leader photograph awaiting confirmation",
    verification: "awaiting-confirmation",
    verificationNote: "Preliminary research only.",
  },
  {
    id: "early-gatherings",
    period: "Early gatherings",
    title: "Early Gatherings & Fellowship",
    description:
      "In its early seasons the ministry met for worship, prayer and Bible teaching, laying the spiritual foundation of faith, unity, love and progress that still defines LPM today.",
    image: null,
    imageAlt: "Early gathering photograph to be supplied",
    verification: "awaiting-confirmation",
    verificationNote: "Details and photographs awaiting confirmation.",
  },
  {
    id: "nakome-centre",
    period: "Nakome Mission Centre",
    title: "Establishment of Nakome — The Ministry Centre",
    description:
      "Nakome Mission Church at Mwibale, East Sang'alo Ward, became The Living Prophetic Ministries Centre — the headquarters from which the ministry's churches are served. The history of the Centre will be documented here from official records and photographs.",
    image: null,
    imageAlt: "Nakome Mission Church historical photograph to be supplied",
    verification: "initial-research",
    verificationNote: "Headquarters location from initial research; establishment date awaiting confirmation.",
  },
  {
    id: "expansion",
    period: "Expansion of churches",
    title: "Churches Established Across Communities",
    description:
      "Congregations were established in communities including Kandai, Kajomba, Khabondi and Mahanga, with fellowship reported as far as Nairobi (Kangemi). Each branch's founding history will appear on its own church page once confirmed.",
    image: null,
    imageAlt: "Branch church historical photograph to be supplied",
    verification: "initial-research",
    verificationNote: "Branch list is an initial research record, not a verified register.",
  },
  {
    id: "conventions",
    period: "Conventions & anniversaries",
    title: "Conventions, Dedications & Celebrations",
    description:
      "Annual conventions, dedication days, harvest celebrations and special prayer meetings have marked the ministry's life together. Photographs and records of these gatherings will form the LPM photo archive on this page.",
    image: null,
    imageAlt: "Convention photograph to be supplied",
    verification: "awaiting-confirmation",
    verificationNote: "Historical records awaiting supply.",
  },
  {
    id: "anniversary-2027",
    period: "10 July 2027",
    title: "23rd Anniversary Dedication Day — 2027",
    description:
      "The LPM 2027 Mission Council calendar dedicates 10 July 2027 as the Dedication Day and 23rd Anniversary. Venue and programme are to be confirmed by the ministry. This milestone will be documented with photographs after the celebration.",
    image: null,
    imageAlt: "23rd Anniversary Dedication Day photograph placeholder",
    verification: "initial-research",
    verificationNote: "Event as printed on the supplied 2027 calendar; venue/programme to be confirmed.",
  },
];

export const ARCHIVE_IMAGES = [
  { src: "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?q=80&w=1200&auto=format&fit=crop", caption: "Church interior — illustrative. Official archive photograph to be supplied." },
  { src: "https://images.unsplash.com/photo-1507692049790-de58290a4334?q=80&w=1200&auto=format&fit=crop", caption: "Worship gathering — illustrative. Official archive photograph to be supplied." },
  { src: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=1200&auto=format&fit=crop", caption: "Fellowship — illustrative. Official archive photograph to be supplied." },
  { src: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?q=80&w=1200&auto=format&fit=crop", caption: "Prayer at sunrise — illustrative. Official archive photograph to be supplied." },
  { src: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?q=80&w=1200&auto=format&fit=crop", caption: "Ministry gathering — illustrative. Official archive photograph to be supplied." },
  { src: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1200&auto=format&fit=crop", caption: "Women's fellowship — illustrative. Official archive photograph to be supplied." },
];
