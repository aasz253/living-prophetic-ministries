# The Living Prophetic Ministries — Official Website (Phase One Frontend)

A complete, mobile-responsive, multi-page frontend for **The Living Prophetic Ministries (LPM)**,
headquartered at Nakome Mission Church, Mwibale, East Sang'alo Ward, Kanduyi Constituency,
Bungoma County, Kenya.

**Motto:** Faith • Unity • Love • Progress &nbsp;|&nbsp; **Scripture:** Mark 16:15 — “Go ye into all the world, and preach the gospel.”

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

## Deploy on Vercel

This is a standard Next.js app — no configuration needed:

1. Push this folder to a GitHub repository.
2. In [vercel.com](https://vercel.com) → Add New Project → import the repo.
3. Framework preset: **Next.js** (auto-detected). Build command `npm run build`, output handled by Next.js.
4. Deploy. Optionally set env `NEXT_PUBLIC_SITE_URL=https://your-domain` for correct sitemap/OG URLs.

## Stack

Next.js 16 (App Router) • React 19 • TypeScript • Tailwind CSS v4 • Framer Motion • Lucide icons • Next Image (Unsplash remote images).

Design tokens: Navy `#082B67`, Royal `#075DB5`, Sky `#48A9DE`, Gold `#F5C52D`, Green `#278343`, Red `#C62828`.

## Routes

| Route | Page |
|---|---|
| `/` | Homepage (hero, welcome, overview, stats, mission/vision, churches, leadership, ministries, 2027 highlights, scripture of the day, Nakome TV, visit) |
| `/about` | About LPM — foundation, mission/vision (draft), beliefs, values, proposed structure, community |
| `/history` | History timeline (no invented dates) + photo archive |
| `/leadership` + `/leadership/[slug]` | Central & branch leadership directory + individual profiles |
| `/churches` + `/churches/[slug]` | Searchable/filterable directory (grid/list/map) + full mini-site per branch |
| `/ministries` + `/ministries/[slug]` | 11 ministry departments |
| `/events` + `/events/[slug]` | Filterable 2027 events + detail pages |
| `/calendar` | 2027 Mission Council calendar by month + 23rd Anniversary feature |
| `/media` | Media Centre linked to Nakome TV YouTube |
| `/bible` | Daily verse, verses by theme, prayer guidance/topics, reading plans, prayer-request **preview** form |
| `/contact` | HQ info/map, branch directory, contact **preview** form |
| `/privacy` | Privacy policy |
| `/sitemap.xml`, `/robots.txt` | SEO (generated from data) |

## Content architecture (Phase One = local data, backend-ready)

All content lives in `src/data/` with TypeScript types in `src/types/index.ts` — components never hardcode copy:

- `branches.ts` — add a branch object → its page, directory card, sitemap entry and HQ-directions route appear automatically.
- `leaders.ts` — add/replace a leader → profile page generated from `slug`.
- `events.ts` — the full transcribed 2027 Mission Council calendar (27 events).
- `ministries.ts`, `scriptures.ts`, `history.ts`, `media.ts`, `ministry.ts`.

Branch pages: `src/app/churches/[slug]/page.tsx`, leader pages: `src/app/leadership/[slug]/page.tsx`
(both use `generateStaticParams`). Maps use Google Maps embed/search URLs keyed off each
branch's verified-area query — branches without a verified location show
“Location awaiting official confirmation” and **no marker is invented**. Directions are
built from Nakome Headquarters (`directionsUrl()`); distance/ETA are left to Google Maps
so they stay accurate.

### Forms honesty note

The prayer-request and contact forms are **frontend previews**: they do not transmit or
store data, and say so on-screen. Connect them to the ministry's email/CRM in Phase Two.

## ⚠️ Still required from LPM (nothing below was invented)

1. **Official emblem** — transparent PNG/SVG of the heart+dove+cross logo from the 2027
   calendar. Current mark (`src/components/ui/Logo.tsx`) is a clearly labelled temporary
   placeholder — replace `LogoMark` with the real file (suggested: `public/images/branding/logo.png`).
2. **Leadership confirmation** — Chairman (preliminary research: “Mr. Dickson”), founding
   elder (Mzee Richard Jeremiah), Central Executive Committee members, and every branch
   pastor/committee: official names, titles, portraits, biographies, years of service.
3. **Branch register** — confirm the 6 initial records (Nakome HQ, Kandai, Kajomba,
   Khabondi, Mahanga, Nairobi/Kangemi fellowship), add any others, and supply for each:
   exact location pin/landmarks, service times, phone/email, pastor, leadership team,
   building/congregation/choir photographs.
4. **History records** — founding date/leaders, early gatherings, Nakome establishment
   date, milestones, convention/anniversary photographs and documents for the archive.
5. **Official statements** — approved Mission & Vision wording, statement of faith,
   constitution/governance details (currently labelled drafts/proposed).
6. **2027 calendar confirmation** — verify all transcribed dates; supply venues &
   programmes (esp. 23rd Anniversary, 10 July 2027, and Annual Convention, 25–29 Aug 2027),
   plus event photographs.
7. **Media catalogue** — confirmed YouTube video IDs/links to embed featured sermons,
   choir and event videos on `/media` and the homepage.
8. **Contact details** — official HQ/branch phone & email, social media URLs
   (Facebook/Instagram links are placeholders), official domain for `NEXT_PUBLIC_SITE_URL`.
9. **Statistics** — total branches, members, years of ministry, serving leaders
   (stats section currently shows only directory/calendar-derived counts, labelled as such).

## Phase Two (not implemented — architecture ready)

Admin dashboard, branch/pastor/member management, attendance & monthly reports,
digital giving / M-Pesa STK Push, harambee fundraising, receipts & financial reporting,
media management, role-based access. No payment buttons or Paybill/Till numbers are
published in Phase One.

---
*May God Bless Our Ministry.*
