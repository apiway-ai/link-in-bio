import type { Metadata } from "next";

import { SocialIcon } from "@/components/SocialIcon";
import { profile } from "@/links.config";

export const metadata: Metadata = {
  title: `${profile.name} (${profile.handle})`,
  description: profile.bio,
  openGraph: { title: profile.name, description: profile.bio, images: [profile.photo] },
};

/** The link in bio page. Everything on it comes from links.config.ts. */
export default function LinkPage() {
  const t = profile.theme;
  return (
    <main className="min-h-screen px-5 py-12" style={{ background: t.background, color: t.ink }}>
      <div className="mx-auto flex max-w-[480px] flex-col items-center text-center">
        {/* eslint-disable-next-line @next/next/no-img-element -- any https address or a file in public/ */}
        <img src={profile.photo} alt={profile.name} width={96} height={96} className="size-24 rounded-full object-cover" />
        <h1 className="mt-4 text-xl font-semibold">{profile.name}</h1>
        <p className="text-[14px]" style={{ color: t.muted }}>{profile.handle}</p>
        <p className="mt-3 text-pretty text-[15px] leading-6">{profile.bio}</p>

        <nav className="mt-8 flex w-full flex-col gap-3">
          {profile.links.map((l) => {
            const strong = "highlight" in l && l.highlight;
            return (
              <a
                key={l.url}
                href={l.url}
                target="_blank"
                rel="noreferrer"
                className="block rounded-2xl px-5 py-4 text-[15px] font-medium shadow-sm transition-transform hover:-translate-y-0.5"
                style={strong ? { background: t.accent, color: t.accentInk } : { background: t.card, color: t.ink }}
              >
                {l.title}
              </a>
            );
          })}
        </nav>

        <div className="mt-8 flex flex-wrap justify-center gap-1">
          {profile.socials.map((s) => (
            <SocialIcon key={s.url} kind={s.kind} url={s.url} color={t.ink} />
          ))}
        </div>
      </div>
    </main>
  );
}
