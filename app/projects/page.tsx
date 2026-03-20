import Link from "next/link";
import { Container } from "../../components/Container";
import { Card, Pill, SectionHeading } from "../../components/UI";
import { projects } from "../../lib/portfolio";

export default function ProjectsPage() {
  return (
    <div className="relative py-14 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Work"
          title="Projects"
          subtitle="Selected projects with clear scope, tech choices, and outcomes."
        />

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {projects.map((p) => (
            <Card key={p.title}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-lg font-semibold text-white">{p.title}</div>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    {p.description}
                  </p>
                </div>
                {p.featured ? (
                  <span className="rounded-full bg-sky-500/15 px-3 py-1 text-xs font-semibold text-sky-200">
                    Featured
                  </span>
                ) : null}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <Pill key={`${p.title}-${t}`}>{t}</Pill>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                {p.repoUrl ? (
                  <a
                    href={p.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white hover:bg-white/10"
                  >
                    Code <span aria-hidden className="text-white/60">↗</span>
                  </a>
                ) : null}
                {p.liveUrl ? (
                  <a
                    href={p.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white hover:bg-white/10"
                  >
                    Live <span aria-hidden className="text-white/60">↗</span>
                  </a>
                ) : null}
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-12">
          <Card>
            <div className="text-sm font-semibold text-white">Want to see more?</div>
            <p className="mt-2 text-sm text-zinc-300">
              I can share additional projects, code samples, and write-ups on request.
            </p>
            <div className="mt-5">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2 text-sm font-semibold text-zinc-950 hover:bg-sky-400"
              >
                Contact me
              </Link>
            </div>
          </Card>
        </div>
      </Container>
    </div>
  );
}

