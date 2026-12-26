import type { Scripture } from "@/types";

export const VERSES: Scripture[] = [
  { reference: "Mark 16:15 (KJV)", text: "Go ye into all the world, and preach the gospel to every creature.", category: "Evangelism",
    reflection: "The ministry's banner scripture for 2027 — God's heart is that the Gospel reaches every place and every person." },
  { reference: "Hebrews 11:1 (KJV)", text: "Now faith is the substance of things hoped for, the evidence of things not seen.", category: "Faith",
    reflection: "Faith sees God's promises before they come to pass, and trusts Him through every season." },
  { reference: "John 3:16 (KJV)", text: "For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.", category: "Love",
    reflection: "Love is at the very heart of God — and it is also at the heart of this ministry." },
  { reference: "Psalm 133:1 (KJV)", text: "Behold, how good and how pleasant it is for brethren to dwell together in unity!", category: "Unity",
    reflection: "True unity in Christ is beautiful — one family, one faith, one Lord." },
  { reference: "1 Thessalonians 5:17 (KJV)", text: "Pray without ceasing.", category: "Prayer",
    reflection: "Prayer is not an event in the life of the church — it is its atmosphere." },
  { reference: "Jeremiah 29:11 (KJV)", text: "For I know the thoughts that I think toward you, saith the LORD, thoughts of peace, and not of evil, to give you an expected end.", category: "Hope",
    reflection: "God's plans for His people are plans of peace and hope." },
  { reference: "Matthew 6:14 (KJV)", text: "For if ye forgive men their trespasses, your heavenly Father will also forgive you.", category: "Forgiveness",
    reflection: "Forgiveness frees our hearts and restores fellowship with God and one another." },
  { reference: "2 Timothy 3:16 (KJV)", text: "All scripture is given by inspiration of God, and is profitable for doctrine, for reproof, for correction, for instruction in righteousness.", category: "Spiritual Growth",
    reflection: "Scripture equips us for every good work as we grow in Christlikeness." },
  { reference: "Philippians 4:13 (KJV)", text: "I can do all things through Christ which strengtheneth me.", category: "Faith",
    reflection: "Our strength for every calling comes from Christ alone." },
  { reference: "Isaiah 40:31 (KJV)", text: "But they that wait upon the LORD shall renew their strength; they shall mount up with wings as eagles.", category: "Hope",
    reflection: "Waiting on the Lord renews strength for the journey ahead." },
];

export const VERSE_CATEGORIES = ["Faith", "Love", "Unity", "Prayer", "Hope", "Forgiveness", "Spiritual Growth", "Evangelism"];

export const PRAYER_TOPICS = [
  "Thanksgiving and praise to God",
  "Prayer for our churches and branches",
  "Prayer for pastors and leaders",
  "Prayer for families and children",
  "Prayer for evangelism and missions",
  "Prayer for healing and comfort",
  "Prayer for youth and women",
  "Prayer for Kenya and our communities",
];

export function dailyVerse(date = new Date()): Scripture {
  const day = Math.floor(date.getTime() / 86400000);
  return VERSES[Math.abs(day) % VERSES.length];
}
