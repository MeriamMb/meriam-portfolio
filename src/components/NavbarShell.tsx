"use client";

import { useEffect, useState } from "react";

export default function NavbarShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Toujours <header> -> markup identique SSR/CSR
  const cls = [
    "sticky top-0 z-50 transition-all",
    scrolled
      ? "border-b border-neutral-800/60 bg-neutral-950/60 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.35)] ring-1 ring-violet-500/10"
      : "border-b border-transparent bg-neutral-950/25 backdrop-blur-xl",
  ].join(" ");

  return <header className={cls}>{children}</header>;
}
