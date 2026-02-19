"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Props = {
  labels: {
    projects: string;
    skills: string;
    about: string;
    contact: string;
  };
};

const ITEMS = [
  { id: "projects", href: "#projects", key: "projects" as const },
  { id: "skills", href: "#skills", key: "skills" as const },
  { id: "about", href: "#about", key: "about" as const },
  { id: "contact", href: "#contact", key: "contact" as const },
];

export default function NavbarNav({ labels }: Props) {
  const [activeId, setActiveId] = useState<string>("projects");
  const lockUntilRef = useRef(0);

  const computeActive = useCallback(() => {
    if (Date.now() < lockUntilRef.current) return;

    const nearBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 8;

    if (nearBottom) {
      setActiveId("contact");
      return;
    }

    const offset = 140;
    let current = ITEMS[0].id;

    for (const item of ITEMS) {
      const el = document.getElementById(item.id);
      if (!el) continue;

      const top = el.getBoundingClientRect().top;
      if (top <= offset) current = item.id;
    }

    setActiveId(current);
  }, []);

  useEffect(() => {
    computeActive();

    const onScroll = () => requestAnimationFrame(computeActive);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", computeActive);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", computeActive);
    };
  }, [computeActive]);

  return (
    <nav className="hidden items-center gap-6 text-sm md:flex">
      {ITEMS.map((item) => {
        const isActive = activeId === item.id;

        return (
          <a
            key={item.id}
            href={item.href}
            onClick={() => {
              setActiveId(item.id);
              lockUntilRef.current = Date.now() + 900;
              setTimeout(() => computeActive(), 950);
            }}
            className={[
              "relative transition",
              isActive
                ? "text-neutral-50 font-medium"
                : "text-neutral-300 hover:text-violet-200",
            ].join(" ")}
          >
            {labels[item.key]}

            {/* underline */}
            <span
              className={[
                "absolute -bottom-1 left-0 h-0.5 w-full transition-opacity",
                isActive ? "opacity-100" : "opacity-0",
              ].join(" ")}
            >
              <span className="block h-full w-full rounded-full bg-linear-to-r from-violet-400/70 via-violet-300/50 to-transparent" />
            </span>

            {/* subtle glow under active */}
            {isActive ? (
              <span className="pointer-events-none absolute -bottom-2 left-0 h-4 w-full blur-lg bg-violet-500/15" />
            ) : null}
          </a>
        );
      })}
    </nav>
  );
}
