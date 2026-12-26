import type { MediaItem } from "@/types";
import { MINISTRY } from "./ministry";

/**
 * No video IDs are fabricated. Each item links to the official Nakome TV
 * channel until LPM supplies confirmed video IDs for embedding.
 */
const img = (id: string) => `https://images.unsplash.com/${id}?q=80&w=1200&auto=format&fit=crop`;

export const MEDIA_ITEMS: MediaItem[] = [
  { id: "featured-services", title: "Sunday Services & Worship", description: "Watch worship, preaching and services from the ministry on Nakome TV.", category: "Sunday Services", youtubeId: null, thumbnail: img("photo-1507692049790-de58290a4334"), thumbnailAlt: "Congregation worshipping", dateLabel: null },
  { id: "sermons", title: "Sermons & Bible Teaching", description: "Biblical teaching and preaching shared through the ministry's media.", category: "Featured Sermons", youtubeId: null, thumbnail: img("photo-1504052434569-70ad5836ab65"), thumbnailAlt: "Studying the Bible", dateLabel: null },
  { id: "choir", title: "Choir & Praise Performances", description: "Praise and worship performances by ministry choirs.", category: "Choir Performances", youtubeId: null, thumbnail: img("photo-1470229722913-7c0e2dbbafd3"), thumbnailAlt: "Worship performance on stage", dateLabel: null },
  { id: "prayer", title: "Prayer Meetings", description: "Special prayers and intercession gatherings at Nakome Headquarters.", category: "Prayer Meetings", youtubeId: null, thumbnail: img("photo-1490730141103-6cac27aaab94"), thumbnailAlt: "Hands raised in prayer", dateLabel: null },
  { id: "youth-events", title: "Youth Events & Seminars", description: "Youth gatherings and seminars from the ministry calendar.", category: "Youth Events", youtubeId: null, thumbnail: img("photo-1523240795612-9a054b0db644"), thumbnailAlt: "Youth gathered together", dateLabel: null },
  { id: "conventions", title: "Conventions & Crusades", description: "Annual Convention, Mission Evangelism and special ministry events.", category: "Special Ministry Events", youtubeId: null, thumbnail: img("photo-1475721027785-f74eccf877e2"), thumbnailAlt: "Large ministry gathering", dateLabel: null },
];

export const channelUrl = MINISTRY.youtube;
