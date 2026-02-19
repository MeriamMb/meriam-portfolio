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
    en: "Task Manager — Case Study",
    fr: "Task Manager — Étude de cas",
    de: "Task Manager — Fallstudie",
  };

  const descriptions: Record<Locale, string> = {
    en: "Full-stack task manager inspired by Trello, showcasing frontend architecture and backend design.",
    fr: "Gestionnaire de tâches full-stack inspiré de Trello, mettant en avant l’architecture frontend et backend.",
    de: "Full-Stack-Task-Manager nach Trello-Vorbild mit Fokus auf Frontend- und Backend-Architektur.",
  };

  const slug = "projects/task-manager";
  const ogImage = "/og/task-manager.png";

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
          alt: "Task Manager — preview",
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
  const t = await getTranslations({
    locale,
    namespace: "taskManagerCaseStudy",
  });

  return (
    <CaseStudyLayout
      kicker={t("kicker")}
      title={t("title")}
      intro={t("intro")}
      stack={["Next.js", ".NET Core", "PostgreSQL"]}
      githubUrl="https://github.com/MeriamMb"
      backHref={`/${locale}#projects`}
      githubLabel={t("github")}
      backLabel={t("back")}
    >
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

      {/* Architecture */}
      <section className="surface p-6">
        <h2 className="text-lg font-semibold tracking-tight text-neutral-100">
          {t("architectureTitle")}
        </h2>
        <p className="mt-3 text-sm leading-6 text-neutral-300">
          {t("architectureText")}
        </p>

        <ul className="mt-4 space-y-2 text-sm text-neutral-200">
          {["a1", "a2", "a3"].map((k) => (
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
