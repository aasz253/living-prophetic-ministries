export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.livingpropheticministries.org";
