import Container from "@/components/Container";
import Button from "@/components/Button";

type Props = {
  kicker: string;
  title: string;
  intro: string;
  stack?: string[];
  githubUrl: string;
  backHref: string;
  githubLabel: string;
  backLabel: string;
  children: React.ReactNode;
};

export default function CaseStudyLayout({
  kicker,
  title,
  intro,
  stack = [],
  githubUrl,
  backHref,
  githubLabel,
  backLabel,
  children,
}: Props) {
  return (
    <main className="py-16">
      <Container>
        <div className="max-w-3xl">
          <div className="badge-kicker">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-300/80" />
            {kicker}
          </div>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-neutral-50">
            {title}
          </h1>

          <p className="mt-5 text-lg leading-7 text-neutral-300">{intro}</p>

          {stack.length ? (
            <div className="mt-6 flex flex-wrap gap-2">
              {stack.map((s) => (
                <span key={s} className="chip">
                  {s}
                </span>
              ))}
            </div>
          ) : null}

          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={githubUrl} target="_blank" rel="noreferrer">
              {githubLabel}
            </Button>
            <Button href={backHref} variant="secondary">
              {backLabel}
            </Button>
          </div>

          <div className="mt-10 space-y-6">{children}</div>
        </div>
      </Container>
    </main>
  );
}
