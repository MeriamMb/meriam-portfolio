import Container from "./Container";
import { Github, Linkedin, ArrowUp } from "lucide-react";

type Props = {
  githubUrl: string;
  linkedinUrl: string;
};

export default function Footer({ githubUrl, linkedinUrl }: Props) {
  const year = new Date().getFullYear();

  const iconBtn =
    "inline-flex h-9 w-9 items-center justify-center rounded-xl " +
    "border border-neutral-800/60 bg-neutral-900/30 backdrop-blur-xl " +
    "text-neutral-200 transition-all duration-200 ease-out " +
    "hover:-translate-y-0.5 hover:bg-neutral-900/55 hover:border-violet-500/30 " +
    "hover:text-violet-200 hover:ring-1 hover:ring-violet-500/15 " +
    "focus:outline-none focus:ring-2 focus:ring-violet-500/30";

  return (
    <footer className="mt-20 border-t border-neutral-800/60 bg-neutral-950/70 backdrop-blur-xl">
      <Container>
        <div className="flex flex-col gap-8 py-12 md:flex-row md:items-center md:justify-between">
          {/* Left */}
          <div className="text-sm text-neutral-400">
            <div className="font-semibold tracking-tight text-neutral-100">
              Meriam Mabrouk
            </div>
            <div className="mt-2 text-neutral-500">
              © {year} — Built with Next.js & Tailwind
            </div>
          </div>

          {/* Right */}
          <div className="flex items-center gap-4">
            <a href="#top" aria-label="Back to top" className={iconBtn}>
              <ArrowUp className="h-4 w-4" />
            </a>

            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className={iconBtn}
            >
              <Github className="h-4 w-4" />
            </a>

            <a
              href={linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className={iconBtn}
            >
              <Linkedin className="h-4 w-4" />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
