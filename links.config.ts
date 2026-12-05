/**
 * The whole page in one file. Change the words and the links, save, publish — nothing else to touch.
 * `photo`: an https address or a file in public/ (e.g. "/me.jpg"). `theme`: the page's colours.
 */
export const profile = {
  name: "Maya Lane",
  handle: "@mayalane",
  bio: "Ceramics, slow mornings and small studio diaries. New pieces every first Sunday.",
  photo: "/avatar.svg",

  links: [
    { title: "Shop the new collection", url: "https://example.com/shop", highlight: true },
    { title: "Book a pottery class", url: "https://example.com/classes" },
    { title: "Watch the studio vlog", url: "https://youtube.com/@example" },
    { title: "Get the monthly letter", url: "https://example.com/newsletter" },
  ],

  /** Round icons under the links. Known: instagram, tiktok, youtube, x, telegram, whatsapp, email, website. */
  socials: [
    { kind: "instagram", url: "https://instagram.com/example" },
    { kind: "tiktok", url: "https://tiktok.com/@example" },
    { kind: "youtube", url: "https://youtube.com/@example" },
    { kind: "email", url: "mailto:hello@example.com" },
  ],

  theme: { background: "#f4efe9", card: "#ffffff", ink: "#1d1a17", muted: "#6f665d", accent: "#1d1a17", accentInk: "#ffffff" },
} as const;

export type SocialKind = "instagram" | "tiktok" | "youtube" | "x" | "telegram" | "whatsapp" | "email" | "website";
