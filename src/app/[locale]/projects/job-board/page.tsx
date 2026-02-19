import type { Locale } from "@/i18n/routing";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import type { Metadata } from "next";
import CaseStudyLayout from "@/components/CaseStudyLayout";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;

  const titles: Record<Locale, string> = {
    en: "Job Board — Case Study",
    fr: "Job Board — Étude de cas",
    de: "Job Board — Fallstudie",
  };

  const descriptions: Record<Locale, string> = {
    en: "Modern Job Board built with Next.js and Tailwind CSS. Search, filters and dynamic job pages.",
    fr: "Job Board moderne avec Next.js et Tailwind CSS : recherche, filtres et pages de détails dynamiques.",
    de: "Modernes Job Board mit Next.js und Tailwind CSS: Suche, Filter und dynamische Detailseiten.",
  };
  const slug = "projects/job-board";
  const ogImage = "/og/job-board.png";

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
          alt: "Job Board — preview",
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
  const t = await getTranslations({ locale, namespace: "jobBoard" });

  return (
    <CaseStudyLayout
      kicker={t("kicker")}
      title={t("title")}
      intro={t("intro")}
      stack={["Next.js", "TypeScript", "Tailwind CSS"]}
      githubUrl="https://github.com/MeriamMb/job-board-nextjs"
      backHref={`/${locale}#projects`}
      githubLabel={t("github")}
      backLabel={t("back")}
    >
      {/* Screenshot */}
      <section className="surface p-0 overflow-hidden">
        <div className="relative aspect-video w-full">
          <Image
            src="/images/job-board.png"
            alt="Job Board screenshot"
            fill
            className="object-cover"
            priority
          />
          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/35 via-transparent to-transparent" />
        </div>
      </section>

      {/* Professional Section */}
      <section className="grid gap-6 md:grid-cols-3">
        <div className="surface surface-hover p-6">
          <h3 className="text-base font-semibold text-neutral-100">
            {t("roleTitle")}
          </h3>
          <p className="mt-3 text-sm leading-6 text-neutral-300">
            {t("roleText")}
          </p>
        </div>

        <div className="surface surface-hover p-6">
          <h3 className="text-base font-semibold text-neutral-100">
            {t("builtTitle")}
          </h3>
          <p className="mt-3 text-sm leading-6 text-neutral-300">
            {t("builtText")}
          </p>
        </div>

        <div className="surface surface-hover p-6">
          <h3 className="text-base font-semibold text-neutral-100">
            {t("decisionsTitle")}
          </h3>
          <p className="mt-3 text-sm leading-6 text-neutral-300">
            {t("decisionsText")}
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className="surface p-6">
        <h2 className="text-lg font-semibold tracking-tight text-neutral-100">
          {t("overviewTitle")}
        </h2>
        <p className="mt-3 text-sm leading-6 text-neutral-300">
          {t("overviewText")}
        </p>
      </section>

      {/* Features */}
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

      {/* Tech */}
      <section className="surface p-6">
        <h2 className="text-lg font-semibold tracking-tight text-neutral-100">
          {t("techTitle")}
        </h2>
        <p className="mt-3 text-sm leading-6 text-neutral-300">
          {t("techText")}
        </p>
      </section>

      {/* Improvements */}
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
