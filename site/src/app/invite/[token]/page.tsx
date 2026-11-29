import { siteConfig } from "@/config/site";

// Stage 3 will validate the token on the server and show the real invitation.
export default async function InviteToken({ params }: { params: Promise<{ token: string }> }) {
  await params;
  return (
    <main className="mx-auto max-w-xl px-6 py-24">
      <span className="font-heading text-xl text-muted">{siteConfig.name}</span>
      <h1 className="mt-10 text-4xl">An invitation to begin a thoughtful conversation.</h1>
      <p className="mt-4 text-muted">This page is being built in the next stage.</p>
    </main>
  );
}
