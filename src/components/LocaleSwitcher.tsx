"use client";

import { usePathname, useRouter } from "next/navigation";

const LOCALES = ["en", "fr", "de"] as const;

export default function LocaleSwitcher() {
  const pathname = usePathname();
  const router = useRouter();

  const segments = pathname.split("/");
  const currentLocale = (segments[1] || "en") as (typeof LOCALES)[number];

  function changeLocale(nextLocale: (typeof LOCALES)[number]) {
    const nextSegments = [...segments];
    nextSegments[1] = nextLocale;
    router.push(nextSegments.join("/") || `/${nextLocale}`);
  }

  return (
    <select
      value={currentLocale}
      onChange={(e) => changeLocale(e.target.value as any)}
      className="h-9 rounded-xl px-2 text-sm font-medium
      border border-neutral-800/60 bg-neutral-900/30 backdrop-blur-xl text-neutral-200
      shadow-[0_10px_30px_rgba(0,0,0,0.35)]
      transition hover:border-violet-500/30 hover:bg-neutral-900/55 hover:ring-1 hover:ring-violet-500/15
      focus:outline-none focus:ring-2 focus:ring-violet-500/40"
      aria-label="Select language"
    >
      {LOCALES.map((l) => (
        <option key={l} value={l} className="bg-neutral-950 text-neutral-100">
          {l.toUpperCase()}
        </option>
      ))}
    </select>
  );
}
