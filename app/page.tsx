import Link from "next/link";
import { Container } from "../components/Container";
import { Card, Pill, SectionHeading } from "../components/UI";
import { profile, projects, skills } from "../lib/portfolio";

export default function Home() {
  const featured = projects.filter((p) => p.featured);

  return (
    <div className="relative py-16 sm:py-24">
      <Container>
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-12 sm:items-center">
          <div className="sm:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-white/80">
              {profile.title} • {profile.location}
            </div>

            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-white sm:text-6xl">
              {profile.name}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              {profile.summary}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {profile.githubUrl ? (
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white hover:bg-white/10"
                >
                  GitHub <span aria-hidden className="text-white/60">↗</span>
                </a>
              ) : null}
              {profile.linkedinUrl ? (
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white hover:bg-white/10"
                >
                  LinkedIn <span aria-hidden className="text-white/60">↗</span>
                </a>
              ) : null}
              {profile.resumeUrl ? (
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white hover:bg-white/10"
                >
                  Resume <span aria-hidden className="text-white/60">↗</span>
                </a>
              ) : null}
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2 text-sm font-semibold text-zinc-950 hover:bg-sky-400"
              >
                Contact
              </Link>
            </div>
          </div>

          <div className="sm:col-span-5">
            <Card>
              <div className="text-sm font-semibold text-white">Quick links</div>
              <div className="mt-4 grid grid-cols-1 gap-3">
                <Link
                  href="/projects"
                  className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-200 hover:bg-white/10"
                >
                  View projects →
                </Link>
                <Link
                  href="/about"
                  className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-200 hover:bg-white/10"
                >
                  About me →
                </Link>
                <Link
                  href="/education"
                  className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-200 hover:bg-white/10"
                >
                  Education →
                </Link>
              </div>
            </Card>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-12">
          <div className="sm:col-span-6">
            <SectionHeading
              eyebrow="Featured"
              title="Projects"
              subtitle="A few things I’ve built recently."
            />
            <div className="mt-8 space-y-6">
              {featured.map((p) => (
                <Card key={p.title}>
                  <div className="text-lg font-semibold text-white">{p.title}</div>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    {p.description}
                  </p>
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
                    <Link
                      href="/projects"
                      className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-zinc-950 hover:bg-zinc-200"
                    >
                      All projects
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <div className="sm:col-span-6">
            <SectionHeading
              eyebrow="Toolkit"
              title="Skills"
              subtitle="Technologies I’m comfortable with."
            />
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {Object.entries(skills).map(([category, items]) => (
                <Card key={category}>
                  <div className="text-sm font-semibold text-white">{category}</div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {items.slice(0, 8).map((s) => (
                      <Pill key={`${category}-${s}`}>{s}</Pill>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
