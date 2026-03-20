import { Container } from "../../components/Container";
import { Card, SectionHeading } from "../../components/UI";
import { education } from "../../lib/portfolio";

export default function EducationPage() {
  return (
    <div className="relative py-14 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Graduate"
          title="Education"
          subtitle="Degree, relevant coursework, and academic projects."
        />

        <div className="mt-10 space-y-6">
          {education.map((e) => (
            <Card key={`${e.school}-${e.program}`}>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                <div>
                  <div className="text-lg font-semibold text-white">{e.school}</div>
                  <div className="text-sm text-zinc-300">{e.program}</div>
                </div>
                <div className="text-sm text-zinc-400">
                  {e.start} → {e.end}
                </div>
              </div>
              <ul className="mt-4 list-disc space-y-2 pl-6 text-sm text-zinc-300">
                {e.highlights.map((h) => (
                  <li key={`${e.school}-${h}`}>{h}</li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </Container>
    </div>
  );
}

