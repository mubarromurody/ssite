import InviteLookup from "@/components/InviteLookup";
import { siteConfig } from "@/config/site";
import Link from "next/link";

export default function InvitePage() {
  return (
    <main className="mx-auto max-w-xl px-6 py-24">
      <Link href="/" className="font-heading text-xl text-muted">{siteConfig.name}</Link>
      <h1 className="mt-10 text-4xl">Open your invitation</h1>
      <p className="mt-4 leading-relaxed text-muted">
        This space is open only to people who have been personally invited. Use the private link you were sent.
      </p>
      <InviteLookup />
    </main>
  );
}
