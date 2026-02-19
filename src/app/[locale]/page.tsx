import Container from "@/components/Container";
import Button from "@/components/Button";
import { FeaturedProject, ProjectCard } from "@/components/ProjectCard";
import type { Locale } from "@/i18n/routing";
import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import Reveal from "@/components/Reveal";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;

  const titles: Record<Locale, string> = {
    en: "Meriam Mabrouk — Software Engineer",
    fr: "Meriam Mabrouk — Ingénieure logicielle",
    de: "Meriam Mabrouk — Softwareentwicklerin",
  };

  const descriptions: Record<Locale, string> = {
    en: "Portfolio of Meriam Mabrouk, Software Engineer specialized in frontend, mobile and full-stack development.",
    fr: "Portfolio de Meriam Mabrouk, ingénieure logicielle spécialisée en frontend, mobile et full-stack.",
    de: "Portfolio von Meriam Mabrouk, Softwareentwicklerin mit Fokus auf Frontend, Mobile und Full-Stack.",
  };

  return {
    title: titles[locale],
    description: descriptions[locale],
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });

  const featured = {
    title: t("projects.jobBoard.title"),
    tag: t("projects.jobBoard.tag"),
    description: t("projects.jobBoard.description"),
    highlights: [
      t("projects.jobBoard.h1"),
      t("projects.jobBoard.h2"),
      t("projects.jobBoard.h3"),
    ],
    githubUrl: "https://github.com/MeriamMb/job-board-nextjs",
    caseStudyUrl: `/${locale}/projects/job-board`,
    imageSrc: "/images/job-board.png",
    imageAlt: "Job Board preview",
    stack: ["Next.js", "TypeScript", "Tailwind"],
  };

  const projects = [
    {
      title: t("projects.cityEvents.title"),
      tag: t("projects.cityEvents.tag"),
      description: t("projects.cityEvents.description"),
      highlights: [
        t("projects.cityEvents.h1"),
        t("projects.cityEvents.h2"),
        t("projects.cityEvents.h3"),
      ],
      githubUrl: "https://github.com/MeriamMb",
      caseStudyUrl: `/${locale}/projects/city-events`,
      /* imageSrc: "/images/city-events.png", */
      imageAlt: "City Events App preview",
      stack: ["React Native", "TypeScript"],
    },
    {
      title: t("projects.taskManager.title"),
      tag: t("projects.taskManager.tag"),
      description: t("projects.taskManager.description"),
      highlights: [
        t("projects.taskManager.h1"),
        t("projects.taskManager.h2"),
        t("projects.taskManager.h3"),
      ],
      githubUrl: "https://github.com/MeriamMb",
      caseStudyUrl: `/${locale}/projects/task-manager`,
      stack: ["Next.js", "Node.js", "PostgreSQL"],
    },
  ];

  return (
    <main>
      <section className="py-16">
        <Container>
          <div className="relative">
            {/* Local hero glows (subtle, lilas) */}
            <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-violet-500/10 blur-3xl" />
            <div className="pointer-events-none absolute -top-10 left-[20%] h-56 w-56 rounded-full bg-indigo-500/10 blur-3xl" />

            <div className="grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-center">
              {/* Left */}
              <Reveal key={locale} immediate>
                <div className="max-w-2xl">
                  {/* Kicker badge */}
                  <div className="badge-kicker">
                    <span className="h-1.5 w-1.5 rounded-full bg-violet-300/80" />
                    {t("kicker")}
                  </div>

                  {/* Title */}
                  <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
                    <span className="bg-linear-to-b from-white to-neutral-300 bg-clip-text text-transparent">
                      {t("heroTitle")}
                    </span>{" "}
                    <span className="relative inline-block">
                      <span className="absolute -inset-x-2 -inset-y-1 -z-10 rounded-2xl bg-violet-500/10 blur-sm" />
                      <span className="text-white">•</span>
                    </span>
                  </h1>

                  {/* Subtitle */}
                  <p className="mt-5 text-lg leading-7 text-neutral-300">
                    {t("heroSubtitle")}
                  </p>

                  {/* CTA */}
                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <Button href="#projects">{t("ctaProjects")}</Button>
                    <Button href="#contact" variant="secondary">
                      {t("ctaContact")}
                    </Button>
                  </div>

                  {/* Mini stats row */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    <span className="chip">{t("heroChips.stackWeb")}</span>
                    <span className="chip">{t("heroChips.stackMobile")}</span>
                    <span className="chip">{t("heroChips.available")}</span>
                  </div>
                </div>
              </Reveal>

              {/* Right (Preview card) */}
              <Reveal delay={0.08}>
                <div className="hidden md:block">
                  <div className="surface surface-hover p-4">
                    <div className="flex items-center justify-between">
                      <div className="text-sm font-medium text-neutral-100">
                        {t("heroPreview.title")}
                      </div>
                      <div className="text-xs text-neutral-400">
                        {t("heroPreview.badge")}
                      </div>
                    </div>

                    <div className="mt-4 grid gap-3">
                      <div className="preview-item">
                        <div className="text-sm font-semibold text-neutral-100">
                          Job Board
                        </div>
                        <div className="mt-1 text-xs text-neutral-300">
                          {t("heroPreview.jobBoardDesc")}
                        </div>
                        <div className="mt-3 h-2 w-full rounded-full bg-neutral-800/70">
                          <div className="h-2 w-[68%] rounded-full bg-violet-300/60" />
                        </div>
                      </div>

                      <div className="preview-item">
                        <div className="text-sm font-semibold text-neutral-100">
                          City Events App
                        </div>
                        <div className="mt-1 text-xs text-neutral-300">
                          {t("heroPreview.cityEventsDesc")}
                        </div>
                        <div className="mt-3 h-2 w-full rounded-full bg-neutral-800/70">
                          <div className="h-2 w-[52%] rounded-full bg-violet-300/60" />
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 text-xs text-neutral-400">
                      {t("heroPreview.footer")}
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      <section id="projects" className="py-12 scroll-mt-24">
        <Container>
          <Reveal immediate>
            <>
              <h2 className="text-2xl font-semibold tracking-tight text-neutral-100">
                {t("projectsTitle")}
              </h2>
              <p className="mt-2 text-sm text-neutral-300">
                {t("projectsSubtitle")}
              </p>
            </>
          </Reveal>

          <div className="mt-8">
            <Reveal delay={0.05}>
              <FeaturedProject project={featured} />
            </Reveal>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {projects.map((p, idx) => (
              <Reveal key={p.title} delay={0.08 * idx}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section id="skills" className="py-12 scroll-mt-40">
        <Container>
          <Reveal>
            <h2 className="text-2xl font-semibold tracking-tight text-neutral-100">
              {t("skillsTitle")}
            </h2>
          </Reveal>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <Reveal delay={0.05}>
              <div className="surface surface-hover p-6">
                <h3 className="font-semibold text-neutral-100">
                  {t("skillsFrontendTitle")}
                </h3>
                <p className="mt-2 text-sm text-neutral-300">
                  {t("skillsFrontendText")}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="surface surface-hover p-6">
                <h3 className="font-semibold text-neutral-100">
                  {t("skillsMobileBackendTitle")}
                </h3>
                <p className="mt-2 text-sm text-neutral-300">
                  {t("skillsMobileBackendText")}
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section id="about" className="py-12 scroll-mt-32">
        <Container>
          <Reveal>
            <>
              <h2 className="text-2xl font-semibold tracking-tight text-neutral-100">
                {t("aboutTitle")}
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-neutral-300">
                {t("aboutText")}
              </p>
            </>
          </Reveal>
        </Container>
      </section>

      <section id="experience" className="py-12 scroll-mt-40">
        <Container>
          <Reveal>
            <h2 className="text-2xl font-semibold tracking-tight text-neutral-100">
              {t("experienceTitle")}
            </h2>
          </Reveal>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <Reveal delay={0.05}>
              <div className="surface surface-hover p-6">
                <h3 className="font-semibold text-neutral-100">
                  {t("exp1Title")}
                </h3>
                <p className="mt-2 text-sm leading-6 text-neutral-300">
                  {t("exp1Text")}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="surface surface-hover p-6">
                <h3 className="font-semibold text-neutral-100">
                  {t("eduTitle")}
                </h3>
                <p className="mt-2 text-sm leading-6 text-neutral-300">
                  {t("eduText")}
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section id="contact" className="py-16 scroll-mt-24">
        <Container>
          <Reveal>
            <div className="surface surface-hover p-6">
              <h2 className="text-2xl font-semibold tracking-tight text-neutral-100">
                {t("contactTitle")}
              </h2>
              <p className="mt-2 text-sm text-neutral-300">
                {t("contactText")}
              </p>

              <div className="mt-6 flex gap-3">
                <Button
                  href="mailto:meriam.mabrouk94@hotmail.com"
                  variant="primary"
                >
                  {t("emailMe")}
                </Button>
                <Button href="#top" variant="secondary">
                  {t("backToTop")}
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </main>
  );
}
