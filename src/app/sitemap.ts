import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/utils";
import { BRANCHES } from "@/data/branches";
import { LEADERS } from "@/data/leaders";
import { EVENTS_2027 } from "@/data/events";
import { MINISTRIES } from "@/data/ministries";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = ["", "/about", "/history", "/leadership", "/churches", "/ministries", "/events", "/calendar", "/media", "/bible", "/contact", "/privacy"];
  return [
    ...staticRoutes.map((r) => ({ url: `${SITE_URL}${r}`, lastModified: now, changeFrequency: "weekly" as const, priority: r === "" ? 1 : 0.8 })),
    ...BRANCHES.map((b) => ({ url: `${SITE_URL}/churches/${b.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.9 })),
    ...LEADERS.map((l) => ({ url: `${SITE_URL}/leadership/${l.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.6 })),
    ...EVENTS_2027.map((e) => ({ url: `${SITE_URL}/events/${e.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...MINISTRIES.map((m) => ({ url: `${SITE_URL}/ministries/${m.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
