import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import "../globals.css";
import Navbar from "@/components/Navbar";
import type { Locale } from "@/i18n/routing";
import { routing } from "@/i18n/routing";
import NavbarShell from "@/components/NavbarShell";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Meriam — Software Engineer",
  description: "Portfolio of Meriam — Software Engineer",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as Locale)) {
    notFound();
  }

  const safeLocale = locale as Locale;
  const messages = await getMessages();

  return (
    <html lang={locale} className="dark" data-scroll-behavior="smooth">
      <body className="relative min-h-screen bg-neutral-950 text-neutral-100 antialiased">
        {/* Background gradients */}
        <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          {/* Center/top glow */}
          <div
            className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full
            bg-linear-to-br from-violet-700/25 via-indigo-700/15 to-fuchsia-700/10
            blur-3xl animate-[floatSlow_14s_ease-in-out_infinite]"
          />

          {/* Bottom/right glow */}
          <div
            className="absolute -bottom-[120px] -right-[120px] h-[520px] w-[520px] rounded-full
            bg-linear-to-tr from-indigo-700/18 via-violet-700/10 to-fuchsia-700/8
            blur-3xl animate-[driftSlow_18s_ease-in-out_infinite]"
          />

          {/* Soft vignette for depth */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_0%,rgba(0,0,0,0.35)_65%,rgba(0,0,0,0.7)_100%)]" />

          <div className="noise" />
        </div>

        <NextIntlClientProvider messages={messages}>
          <div id="top" />
          <NavbarShell>
            <Navbar locale={safeLocale} />
          </NavbarShell>

          {children}

          <Footer
            githubUrl="https://github.com/MeriamMb"
            linkedinUrl="https://www.linkedin.com/in/meriam-mabrouk-312502171"
          />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
