import { Container } from "../../components/Container";
import { Card, SectionHeading } from "../../components/UI";
import { profile } from "../../lib/portfolio";
import { ContactForm } from "./ContactForm";

export default function ContactPage() {
  return (
    <div className="relative py-14 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Contact"
          title="Let’s build something"
          subtitle="Send a message about an internship, junior role, or freelance project."
        />

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-12">
          <div className="sm:col-span-5">
            <Card>
              <div className="text-sm font-semibold text-white">Direct</div>
              <div className="mt-3 space-y-2 text-sm text-zinc-300">
                <div>
                  Email:{" "}
                  <a
                    className="font-medium text-white hover:text-sky-300"
                    href={`mailto:${profile.email}`}
                  >
                    {profile.email}
                  </a>
                </div>
                {profile.githubUrl ? (
                  <div>
                    GitHub:{" "}
                    <a
                      className="font-medium text-white hover:text-sky-300"
                      href={profile.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {profile.githubUrl}
                    </a>
                  </div>
                ) : null}
                {profile.linkedinUrl ? (
                  <div>
                    LinkedIn:{" "}
                    <a
                      className="font-medium text-white hover:text-sky-300"
                      href={profile.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {profile.linkedinUrl}
                    </a>
                  </div>
                ) : null}
              </div>
              <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-zinc-300">
                Tip: add your real links in `lib/portfolio.ts`.
              </div>
            </Card>
          </div>

          <div className="sm:col-span-7">
            <Card>
              <div className="text-sm font-semibold text-white">Message</div>
              <p className="mt-2 text-sm text-zinc-300">
                Write a short note. The form sends your message to your inbox through the site backend.
              </p>
              <div className="mt-5">
                <ContactForm />
              </div>
            </Card>
          </div>
        </div>
      </Container>
    </div>
  );
}
