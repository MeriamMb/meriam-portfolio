import Link from "next/link";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  target?: string;
  rel?: string;
};

export default function Button({
  href,
  children,
  variant = "primary",
  target,
  rel,
}: Props) {
  const base =
    "inline-flex h-11 items-center justify-center rounded-2xl px-5 text-sm font-medium transition-all duration-200 ease-out will-change-transform focus:outline-none focus:ring-2 focus:ring-violet-500/40";

  const primary =
    "bg-violet-600 text-white shadow-[0_6px_20px_rgba(124,58,237,0.35)] " +
    "hover:bg-violet-500 hover:shadow-[0_8px_30px_rgba(124,58,237,0.45)] " +
    "hover:-translate-y-0.5 active:translate-y-0";

  const secondary =
    "border border-neutral-800/60 bg-neutral-900/40 backdrop-blur-xl text-neutral-200 " +
    "shadow-[0_10px_30px_rgba(0,0,0,0.35)] " +
    "hover:border-violet-500/30 hover:bg-neutral-900/60 " +
    "hover:-translate-y-0.5 active:translate-y-0";

  const className = `${base} ${variant === "primary" ? primary : secondary}`;

  const isExternal = href.startsWith("http");

  if (isExternal) {
    return (
      <a className={className} href={href} target={target} rel={rel}>
        {children}
      </a>
    );
  }

  return (
    <Link className={className} href={href}>
      {children}
    </Link>
  );
}
