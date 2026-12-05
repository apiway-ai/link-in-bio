import { AtSign, Camera, CirclePlay, Globe, Mail, MessageCircle, Music2, Send } from "lucide-react";

import type { SocialKind } from "@/links.config";

const ICONS = { instagram: Camera, tiktok: Music2, youtube: CirclePlay, x: AtSign, telegram: Send, whatsapp: MessageCircle, email: Mail, website: Globe };
const NAMES = { instagram: "Instagram", tiktok: "TikTok", youtube: "YouTube", x: "X", telegram: "Telegram", whatsapp: "WhatsApp", email: "Email", website: "Website" };

export function SocialIcon({ kind, url, color }: { kind: SocialKind; url: string; color: string }) {
  const Icon = ICONS[kind] ?? Globe;
  return (
    <a href={url} target="_blank" rel="noreferrer" aria-label={NAMES[kind] ?? kind} className="grid size-11 place-items-center rounded-full transition-opacity hover:opacity-70" style={{ color }}>
      <Icon size={22} strokeWidth={1.75} />
    </a>
  );
}
