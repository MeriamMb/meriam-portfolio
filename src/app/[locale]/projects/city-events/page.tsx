import type { Locale } from "@/i18n/routing";
import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import CaseStudyLayout from "@/components/CaseStudyLayout";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;

  const titles: Record<Locale, string> = {
    en: "City Events App — Case Study",
    fr: "City Events App — Étude de cas",
    de: "City Events App — Fallstudie",
  };

  const descriptions: Record<Locale, string> = {
    en: "React Native mobile app to discover city events with categories, favorites and map view.",
    fr: "Application mobile React Native pour découvrir des événements par ville avec catégories, favoris et carte.",
    de: "React-Native-App zum Entdecken von Events nach Stadt mit Kategorien, Favoriten und Kartenansicht.",
  };

  const slug = "projects/city-events";
  const ogImage = "/og/city-events.png";

  const title = titles[locale];
  const description = descriptions[locale];

  return {
    title,
    description,

    alternates: {
      canonical: `/${locale}/${slug}`,
      languages: {
        en: `/en/${slug}`,
        fr: `/fr/${slug}`,
        de: `/de/${slug}`,
      },
    },

    robots: {
      index: true,
      follow: true,
    },

    openGraph: {
      type: "article",
      locale,
      url: `/${locale}/${slug}`,
      title,
      description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: "City Events App — preview",
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "cityEventsCaseStudy" });

  return (
    <CaseStudyLayout
      kicker={t("kicker")}
      title={t("title")}
      intro={t("intro")}
      stack={["React Native", "TypeScript", "Expo"]}
      githubUrl="https://github.com/MeriamMb"
      backHref={`/${locale}#projects`}
      githubLabel={t("github")}
      backLabel={t("back")}
    >
      <section className="surface p-6">
        <h2 className="text-lg font-semibold tracking-tight text-neutral-100">
          {t("overviewTitle")}
        </h2>
        <p className="mt-3 text-sm leading-6 text-neutral-300">
          {t("overviewText")}
        </p>
      </section>

      <section className="surface p-6">
        <h2 className="text-lg font-semibold tracking-tight text-neutral-100">
          {t("featuresTitle")}
        </h2>
        <ul className="mt-4 space-y-2 text-sm text-neutral-200">
          {["f1", "f2", "f3", "f4", "f5"].map((k) => (
            <li key={k} className="flex gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-300/80" />
              <span>{t(k as any)}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="surface p-6">
        <h2 className="text-lg font-semibold tracking-tight text-neutral-100">
          {t("techTitle")}
        </h2>
        <p className="mt-3 text-sm leading-6 text-neutral-300">
          {t("techText")}
        </p>
      </section>

      <section className="surface p-6">
        <h2 className="text-lg font-semibold tracking-tight text-neutral-100">
          {t("improvementsTitle")}
        </h2>
        <ul className="mt-4 space-y-2 text-sm text-neutral-200">
          {["i1", "i2", "i3"].map((k) => (
            <li key={k} className="flex gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-300/80" />
              <span>{t(k as any)}</span>
            </li>
          ))}
        </ul>
      </section>
    </CaseStudyLayout>
  );
}
