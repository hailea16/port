import Link from "next/link";
import { profile } from "../lib/portfolio";
import { Container } from "./Container";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 py-10">
      <Container>
        <div className="flex flex-col items-center gap-4 text-center text-sm text-zinc-400">
          <div className="space-y-1">
            <p className="text-zinc-200">
             © {year} {profile.name}.
               
            </p>
            <p>All rights reserved.</p>
            <p>
              {profile.title} | {profile.location}
            </p>
            <p>Built with Next.js, React, and Tailwind CSS.</p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href={`mailto:${profile.email}`}
              className="transition hover:text-white"
            >
              Email
            </Link>
            {profile.githubUrl ? (
              <Link
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-white"
              >
                GitHub
              </Link>
            ) : null}
            {profile.linkedinUrl ? (
              <Link
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-white"
              >
                LinkedIn
              </Link>
            ) : null}
          </div>
        </div>
      </Container>
    </footer>
  );
}
