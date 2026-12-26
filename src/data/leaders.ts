import type { Leader } from "@/types";
import { BRANCHES } from "./branches";

/**
 * LEADERSHIP ACCURACY: No invented names, photos, titles or biographies.
 * Preliminary research references a Chairman ("Mr. Dickson") and a founding
 * elder ("Mzee Richard Jeremiah") — both flagged awaiting confirmation.
 * Replace displayName/biography/photo here once LPM leadership confirms them;
 * profile pages are generated automatically from this data.
 */
export const LEADERS: Leader[] = [
  {
    slug: "chairman",
    name: "Mr. Dickson",
    displayName: "Chairman — name awaiting official confirmation",
    title: "Chairman",
    role: "Central Chairman",
    biography:
      "Biography awaiting official confirmation. Preliminary research references the Chairman as \"Mr. Dickson\"; this must be confirmed by ministry leadership before publication as an official profile.",
    responsibilities: ["Central ministry leadership (details to be confirmed)"],
    photo: null,
    photoAlt: "Official portrait awaiting confirmation",
    yearsOfService: null,
    level: "Central",
    verification: "awaiting-confirmation",
    verificationNote: "Preliminary research only — awaiting confirmation by LPM leadership.",
  },
  {
    slug: "founding-elder",
    name: "Mzee Richard Jeremiah",
    displayName: "Founding Elder — details awaiting official confirmation",
    title: "Founding Elder",
    role: "Founding Elder",
    biography:
      "Biography awaiting official confirmation. Preliminary research references Mzee Richard Jeremiah as a founding elder; his role, biography and portrait must be confirmed by ministry leadership.",
    responsibilities: ["Founding leadership (details to be confirmed)"],
    photo: null,
    photoAlt: "Official portrait awaiting confirmation",
    yearsOfService: null,
    level: "Central",
    verification: "awaiting-confirmation",
    verificationNote: "Preliminary research only — awaiting confirmation by LPM leadership.",
  },
  {
    slug: "central-executive-committee",
    name: "",
    displayName: "Central Executive Committee — members to be confirmed",
    title: "Central Executive Committee",
    role: "Central Executive Committee",
    biography:
      "The membership of the Central Executive Committee will be listed here once confirmed by ministry leadership. Add each member as an individual profile in src/data/leaders.ts.",
    responsibilities: ["Central coordination (details to be confirmed)"],
    photo: null,
    photoAlt: "Committee portrait awaiting confirmation",
    yearsOfService: null,
    level: "Central",
    verification: "awaiting-confirmation",
    verificationNote: "Structure referenced in initial research — membership awaiting confirmation.",
  },
  ...BRANCHES.map<Leader>((b) => ({
    slug: b.pastorSlug ?? `${b.slug}-pastor`,
    name: "",
    displayName: `${b.isHeadquarters ? "Headquarters" : "Branch"} Pastor — to be confirmed`,
    title: b.pastorTitle,
    role: b.pastorTitle,
    branchSlug: b.slug,
    branchName: b.name,
    biography: `The pastor of ${b.name} will be introduced here with a confirmed biography, portrait and welcome message once supplied and approved by ministry leadership. No biography has been written in advance of that confirmation.`,
    responsibilities: [
      "Pastoral leadership of the congregation (details to be confirmed)",
      "Preaching, teaching and pastoral care (details to be confirmed)",
    ],
    photo: null,
    photoAlt: `Official portrait of the pastor of ${b.name} — awaiting confirmation`,
    yearsOfService: null,
    level: "Branch" as const,
    verification: "awaiting-confirmation" as const,
    verificationNote: "Pastor name and portrait awaiting official confirmation.",
  })),
];

export const getLeader = (slug: string) => LEADERS.find((l) => l.slug === slug);
export const centralLeaders = LEADERS.filter((l) => l.level === "Central");
export const branchLeadersFor = (branchSlug: string) =>
  LEADERS.filter((l) => l.branchSlug === branchSlug);
