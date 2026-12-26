import type { MinistryEvent, EventCategory } from "@/types";

/**
 * Transcribed from the LPM 2027 Mission Council calendar photograph supplied.
 * All dates must be confirmed by the ministry before publication.
 * Venue is "to be confirmed" unless the calendar states otherwise (HQs / Individual Churches).
 */
type Raw = [string, string, string, EventCategory, string, string?]; // title, dateLabel, startISO, category, venue/audience note, venue override

const RAW: Raw[] = [
  ["New Year Service", "1 January 2027", "2027-01-01", "Worship", "Individual Churches", "Individual Churches"],
  ["Special Prayers", "3 January 2027", "2027-01-03", "Prayer", "Headquarters (Nakome)", "Nakome Headquarters"],
  ["Executive Committee Meeting", "16 January 2027", "2027-01-16", "Leadership", "Central leadership"],
  ["Mission Council Meeting", "6 February 2027", "2027-02-06", "Leadership", "Mission Council"],
  ["Prophets' / Evangelists' Meeting", "20 February 2027", "2027-02-20", "Ministry", "Prophets & Evangelists"],
  ["Pastors' Meeting", "6 March 2027", "2027-03-06", "Leadership", "Pastors"],
  ["Women's Leaders' Meeting", "20 March 2027", "2027-03-20", "Women", "Women's leaders"],
  ["Youth Leaders' Meeting", "3 April 2027", "2027-04-03", "Youth", "Youth leaders"],
  ["Easter Promotion", "4 April 2027", "2027-04-04", "Celebration", "Ministry-wide"],
  ["Mission Evangelism", "15 – 18 April 2027", "2027-04-15", "Evangelism", "Ministry-wide"],
  ["Baptism", "25 April 2027", "2027-04-25", "Celebration", "Ministry-wide"],
  ["Executive Committee Meeting", "15 May 2027", "2027-05-15", "Leadership", "Central leadership"],
  ["Special Prayers", "29 May 2027", "2027-05-29", "Prayer", "Headquarters (Nakome)", "Nakome Headquarters"],
  ["Prophets' / Evangelists' Meeting", "12 June 2027", "2027-06-12", "Ministry", "Prophets & Evangelists"],
  ["Pastors' Seminary", "23 – 27 June 2027", "2027-06-23", "Leadership", "Pastors"],
  ["Dedication Day — 23rd Anniversary", "10 July 2027", "2027-07-10", "Celebration", "Ministry-wide"],
  ["Mission Council Meeting", "24 July 2027", "2027-07-24", "Leadership", "Mission Council"],
  ["Annual Convention", "25 – 29 August 2027", "2027-08-25", "Convention", "Ministry-wide"],
  ["Day of Harvest — Central, Northern, Southern & Lake Victoria Regions", "4 September 2027", "2027-09-04", "Celebration", "Central, Northern, Southern & Lake Victoria Regions"],
  ["Youth Leaders' Meeting", "11 September 2027", "2027-09-11", "Youth", "Youth leaders"],
  ["Women's Leaders' Meeting", "25 September 2027", "2027-09-25", "Women", "Women's leaders"],
  ["Thanksgiving Day", "3 October 2027", "2027-10-03", "Celebration", "Ministry-wide"],
  ["Harvest Day — Lower & Upper Eastern Regions", "16 October 2027", "2027-10-16", "Celebration", "Lower & Upper Eastern Regions"],
  ["Women's Seminar", "10 – 14 November 2027", "2027-11-10", "Women", "Women"],
  ["Youth Seminar", "1 – 5 December 2027", "2027-12-01", "Youth", "Youth"],
  ["Christmas Promotion", "19 December 2027", "2027-12-19", "Celebration", "Ministry-wide"],
  ["Choir Competition", "30 December 2027", "2027-12-30", "Worship", "Choirs — ministry-wide"],
];

const monthOf = (iso: string) =>
  new Date(iso + "T00:00:00").toLocaleString("en-GB", { month: "long" });
const slugify = (s: string, iso: string) =>
  `${s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60)}-${iso}`;

export const EVENTS_2027: MinistryEvent[] = RAW.map(([title, dateLabel, startDate, category, audience, venue]) => ({
  slug: slugify(title, startDate),
  title,
  dateLabel,
  startDate,
  month: monthOf(startDate),
  category,
  venue: venue ?? "Venue to be confirmed by LPM leadership",
  audience,
  description: `${title} — as published in the LPM 2027 Mission Council calendar (Faith • Unity • Love • Progress; Mark 16:15). Programme and venue details are to be confirmed by the ministry.`,
  featured: ["Annual Convention", "Dedication Day — 23rd Anniversary", "Youth Seminar", "Women's Seminar", "Mission Evangelism", "Choir Competition", "Special Prayers"].includes(title),
  anniversary: title.startsWith("Dedication Day"),
}));

export const getEvent = (slug: string) => EVENTS_2027.find((e) => e.slug === slug);
export const EVENT_CATEGORIES: EventCategory[] = [
  "Prayer", "Leadership", "Evangelism", "Youth", "Women", "Men", "Convention", "Celebration", "Worship", "Ministry",
];
export const MONTHS_2027 = [
  "January","February","March","April","May","June","July","August","September","October","November","December",
];
