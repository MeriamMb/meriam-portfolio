import Container from "./Container";
import LocaleSwitcher from "./LocaleSwitcher";
import type { Locale } from "@/i18n/routing";
import { getTranslations } from "next-intl/server";
import NavbarNav from "./NavbarNav";
import MobileMenu from "./MobileMenu";
import { Github, Linkedin } from "lucide-react";

const cvByLocale: Record<Locale, string> = {
  en: "/lebenslauf/Lebenslauf_Mabrouk_EN.pdf",
  fr: "/lebenslauf/Lebenslauf_Mabrouk_FR.pdf",
  de: "/lebenslauf/Lebenslauf_Mabrouk_DE.pdf",
};

export default async function Navbar({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "nav" });
  const cvLink = cvByLocale[locale];

  return (
    <Container>
      <div className="flex h-16 items-center justify-between">
        {/* Brand */}
        <a
          href="#top"
          className="font-semibold tracking-tight text-neutral-50 transition hover:text-violet-200"
        >
          Meriam's Portfolio
        </a>

        <NavbarNav
          labels={{
            projects: t("projects"),
            skills: t("skills"),
            about: t("about"),
            contact: t("contact"),
          }}
        />

        <div className="flex items-center gap-3">
          {/* Desktop social icons */}
          <a
            className="hidden md:inline-flex h-9 w-9 items-center justify-center rounded-xl
              border border-neutral-800/60 bg-neutral-900/30 backdrop-blur-xl
              text-neutral-200 transition
              hover:border-violet-500/30 hover:bg-neutral-900/55 hover:text-violet-200
              hover:ring-1 hover:ring-violet-500/15"
            href="https://github.com/MeriamMb"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            title="GitHub"
          >
            <Github className="h-5 w-5" />
          </a>

          <a
            className="hidden md:inline-flex h-9 w-9 items-center justify-center rounded-xl
              border border-neutral-800/60 bg-neutral-900/30 backdrop-blur-xl
              text-neutral-200 transition
              hover:border-violet-500/30 hover:bg-neutral-900/55 hover:text-violet-200
              hover:ring-1 hover:ring-violet-500/15"
            href="https://www.linkedin.com/in/meriam-mabrouk-312502171"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            <Linkedin className="h-5 w-5" />
          </a>

          {/* Mobile menu */}
          <div className="md:hidden">
            <MobileMenu
              labels={{
                projects: t("projects"),
                skills: t("skills"),
                about: t("about"),
                contact: t("contact"),
              }}
              githubUrl="https://github.com/MeriamMb"
              linkedinUrl="https://www.linkedin.com/in/meriam-mabrouk-312502171"
              cvLink={cvLink}
              downloadCvLabel={t("downloadCv")}
            />
          </div>

          <LocaleSwitcher />

          {/* Desktop CV button */}
          <a
            href={cvLink}
            target="_blank"
            rel="noreferrer"
            className="hidden h-9 items-center rounded-xl px-3 text-sm font-medium md:inline-flex
              bg-violet-600 text-white ring-1 ring-violet-400/30 transition
              hover:bg-violet-500 hover:ring-violet-300/40"
          >
            {t("downloadCv")}
          </a>
        </div>
      </div>
    </Container>
  );
}
