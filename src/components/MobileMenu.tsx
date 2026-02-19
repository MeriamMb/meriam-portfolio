"use client";

import { useEffect, useState } from "react";

type Props = {
  labels: {
    projects: string;
    skills: string;
    about: string;
    contact: string;
  };
  githubUrl: string;
  linkedinUrl: string;
  cvLink: string;
  downloadCvLabel: string;
};

const ITEMS = [
  { href: "#projects", key: "projects" as const },
  { href: "#skills", key: "skills" as const },
  { href: "#about", key: "about" as const },
  { href: "#contact", key: "contact" as const },
];

export default function MobileMenu({
  labels,
  githubUrl,
  linkedinUrl,
  cvLink,
  downloadCvLabel,
}: Props) {
  const [open, setOpen] = useState(false);

  // Close on ESC
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // Lock body scroll when open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <>
      {/* Hamburger button */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        className="inline-flex h-9 w-9 items-center justify-center rounded-xl
        border border-neutral-800/60 bg-neutral-900/30 backdrop-blur-xl text-neutral-200
        transition hover:border-violet-500/30 hover:bg-neutral-900/55 hover:text-violet-200
        hover:ring-1 hover:ring-violet-500/15
        focus:outline-none focus:ring-2 focus:ring-violet-500/40 md:hidden"
      >
        <span className="text-lg leading-none">☰</span>
      </button>

      {/* Overlay */}
      {open && (
        <div className="fixed inset-0 z-60 md:hidden">
          {/* Backdrop */}
          <button
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          />

          {/* Panel */}
          <div
            className="absolute right-4 top-4 w-[min(92vw,360px)] rounded-3xl
            border border-neutral-800/60 bg-neutral-950/60 backdrop-blur-2xl
            shadow-[0_20px_60px_rgba(0,0,0,0.55)] ring-1 ring-violet-500/10 p-4"
            role="dialog"
            aria-modal="true"
          >
            <div className="flex items-center justify-between">
              <div className="font-semibold tracking-tight text-neutral-50">
                Menu
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl
                border border-neutral-800/60 bg-neutral-900/30 backdrop-blur-xl text-neutral-200
                transition hover:border-violet-500/30 hover:bg-neutral-900/55 hover:text-violet-200
                hover:ring-1 hover:ring-violet-500/15"
              >
                ✕
              </button>
            </div>

            {/* Nav items */}
            <div className="mt-3 grid gap-1">
              {ITEMS.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-2xl px-3 py-2 text-sm font-medium text-neutral-200 transition
                  hover:bg-violet-500/10 hover:text-violet-200"
                >
                  {labels[item.key]}
                </a>
              ))}
            </div>

            <div className="mt-4 h-px bg-neutral-800/60" />

            {/* Links */}
            <div className="mt-4 grid gap-2">
              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-2xl px-3 py-2 text-sm font-medium text-neutral-200 transition
                hover:bg-violet-500/10 hover:text-violet-200"
              >
                GitHub
              </a>

              <a
                href={linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-2xl px-3 py-2 text-sm font-medium text-neutral-200 transition
                hover:bg-violet-500/10 hover:text-violet-200"
              >
                LinkedIn
              </a>

              {/* CV button */}
              <a
                href={cvLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center justify-center rounded-2xl px-4 text-sm font-medium
                bg-violet-600 text-white ring-1 ring-violet-400/30 transition
                hover:bg-violet-500 hover:ring-violet-300/40"
              >
                {downloadCvLabel}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
