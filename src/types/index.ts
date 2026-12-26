export type VerificationStatus = "verified" | "initial-research" | "awaiting-confirmation" | "draft" | "reported-fellowship";

export interface Branch {
  slug: string;
  name: string;
  shortName: string;
  designation: string;
  type: "Headquarters" | "Church" | "Fellowship";
  isHeadquarters?: boolean;
  location: string;
  ward: string;
  county: string;
  constituency?: string;
  /** Google Maps search query for general area only. null = no map shown. */
  mapQuery: string | null;
  directionsQuery: string;
  pastorName: string | null;
  pastorSlug: string | null;
  pastorTitle: string;
  introduction: string;
  description: string;
  activities: string[];
  serviceTimes: string | null;
  phone: string | null;
  email: string | null;
  image: string;
  imageAlt: string;
  verification: VerificationStatus;
  verificationNote: string;
  featured?: boolean;
}

export interface Leader {
  slug: string;
  name: string;
  /** Display name when name is not yet confirmed */
  displayName: string;
  title: string;
  role: string;
  branchSlug?: string;
  branchName?: string;
  ministry?: string;
  biography: string;
  responsibilities: string[];
  photo: string | null;
  photoAlt: string;
  yearsOfService: string | null;
  level: "Central" | "Branch";
  verification: VerificationStatus;
  verificationNote: string;
}

export type EventCategory =
  | "Prayer" | "Leadership" | "Evangelism" | "Youth" | "Women"
  | "Men" | "Convention" | "Celebration" | "Worship" | "Ministry";

export interface MinistryEvent {
  slug: string;
  title: string;
  dateLabel: string;
  /** ISO start date yyyy-mm-dd */
  startDate: string;
  month: string;
  category: EventCategory;
  venue: string;
  audience: string;
  description: string;
  featured?: boolean;
  anniversary?: boolean;
}

export interface MinistryDept {
  slug: string;
  name: string;
  icon: string;
  tagline: string;
  introduction: string;
  objectives: string[];
  activities: string[];
  coordinator: string | null;
  image: string;
  imageAlt: string;
  status: "Proposed category — awaiting LPM confirmation";
}

export interface Scripture {
  reference: string;
  text: string;
  category: string;
  reflection: string;
}

export interface HistoricalMilestone {
  id: string;
  period: string;
  title: string;
  description: string;
  image: string | null;
  imageAlt: string;
  verification: VerificationStatus;
  verificationNote: string;
}

export interface MediaItem {
  id: string;
  title: string;
  description: string;
  category: string;
  /** YouTube video ID when confirmed by LPM; null = link to channel */
  youtubeId: string | null;
  thumbnail: string;
  thumbnailAlt: string;
  dateLabel: string | null;
}
