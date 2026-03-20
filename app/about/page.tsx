import { Container } from "../../components/Container";
import { Card, Pill, SectionHeading } from "../../components/UI";
import { experience, profile, skills } from "../../lib/portfolio";

export default function AboutPage() {
  return (
    <div className="relative py-14 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="About"
          title="Who I am"
          subtitle="A short story, the way I work, and what I’m looking for next."
        />

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-12">
          <div className="sm:col-span-7">
            <Card>
              <div className="text-sm font-semibold text-white">Summary</div>
              <p className="mt-3 text-base leading-relaxed text-zinc-300">
                {profile.summary}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <div className="text-xs text-zinc-400">Location</div>
                  <div className="mt-1 text-sm font-medium text-white">
                    {profile.location}
                  </div>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <div className="text-xs text-zinc-400">Email</div>
                  <a
                    href={`mailto:${profile.email}`}
                    className="mt-1 block text-sm font-medium text-white hover:text-sky-300"
                  >
                    {profile.email}
                  </a>
                </div>
              </div>
            </Card>
          </div>

          <div className="sm:col-span-5">
            <Card>
              <div className="text-sm font-semibold text-white">Skills</div>
              <div className="mt-4 space-y-4">
                {Object.entries(skills).map(([category, items]) => (
                  <div key={category}>
                    <div className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      {category}
                    </div>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {items.map((s) => (
                        <Pill key={`${category}-${s}`}>{s}</Pill>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>

        <div className="mt-12">
          <SectionHeading
            eyebrow="Experience"
            title="Work & internships"
            subtitle="Highlights from roles and real-world projects."
          />
          <div className="mt-8 space-y-6">
            {experience.map((x) => (
              <Card key={`${x.company}-${x.role}`}>
                <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                  <div>
                    <div className="text-lg font-semibold text-white">
                      {x.role} · {x.company}
                    </div>
                    <div className="text-sm text-zinc-400">
                      {x.start} → {x.end}
                    </div>
                  </div>
                </div>
                <ul className="mt-4 list-disc space-y-2 pl-6 text-sm text-zinc-300">
                  {x.highlights.map((h) => (
                    <li key={`${x.company}-${h}`}>{h}</li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}

