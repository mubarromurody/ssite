import Link from "next/link";
import { Lock } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function Home() {
  return (
    <div className="mx-auto flex min-h-screen max-w-5xl flex-col px-6">
      <header className="flex items-center justify-between border-b border-beige py-6">
        <span className="font-heading text-2xl font-semibold">{siteConfig.name}</span>
        <span className="flex items-center gap-2 text-sm text-muted">
          <Lock size={14} strokeWidth={1.5} aria-hidden /> Private, by invitation only
        </span>
      </header>

      <main className="flex-1">
        <section className="py-24 md:py-32">
          <h1 className="max-w-3xl text-5xl leading-[1.05] md:text-7xl">
            Before a lifelong commitment, begin with understanding.
          </h1>
          <div className="my-8 h-px w-16 bg-gold" />
          <p className="max-w-xl text-lg leading-relaxed text-muted">{siteConfig.description}</p>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Link href="/invite" className="btn">Continue with Invitation</Link>
            <span className="text-sm text-muted">{siteConfig.tagline}</span>
          </div>
        </section>

        <section className="grid gap-12 border-t border-beige py-16 md:grid-cols-2">
          <div>
            <h2 className="text-3xl">Honest conversation comes first</h2>
            <p className="mt-4 leading-relaxed text-muted">
              This application is not a test. It is an invitation to say plainly who you are, what you
              value, and what you hope for. Thoughtful, truthful answers make mutual understanding possible.
            </p>
          </div>
          <div>
            <h2 className="text-3xl">How your information is handled</h2>
            <p className="mt-4 leading-relaxed text-muted">
              Your answers are visible only to the person who invited you. They are never shown publicly,
              never shared with other applicants, and never used for advertising. You can ask for them to be deleted.
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-beige py-6 text-sm text-muted">
        {siteConfig.name} is a private space. Access is by personal invitation only.
      </footer>
    </div>
  );
}
