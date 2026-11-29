import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

const statusLabel: Record<string, string> = {
  new: "New",
  under_review: "Under Review",
  need_conversation: "Need Another Conversation",
  interested: "Interested in Proceeding",
  not_interested: "Not Interested",
};

export default async function Dashboard() {
  const supabase = await createClient();
  const submitted = () => supabase.from("applicants").select("id", { count: "exact", head: true }).neq("app_state", "in_progress");

  const [total, fresh, review, reviewed, list] = await Promise.all([
    submitted(),
    submitted().eq("status", "new"),
    submitted().eq("status", "under_review"),
    submitted().in("status", ["need_conversation", "interested", "not_interested"]),
    supabase
      .from("applicants")
      .select("id, reference_number, full_name, submitted_at, status, completion_pct")
      .neq("app_state", "in_progress")
      .order("submitted_at", { ascending: false })
      .limit(20),
  ]);

  const stats = [
    { label: "Total applications", value: total.count ?? 0 },
    { label: "New applications", value: fresh.count ?? 0 },
    { label: "Under review", value: review.count ?? 0 },
    { label: "Reviewed", value: reviewed.count ?? 0 },
  ];

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl md:text-5xl">My Private Space</h1>
          <p className="mt-2 text-muted">Marriage assessment and applicant management.</p>
        </div>
        <Link href="/admin/invitations" className="btn">Create Invitation</Link>
      </div>

      <dl className="mt-10 grid grid-cols-2 gap-px border border-beige bg-beige lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-ivory p-5">
            <dd className="font-heading text-4xl">{s.value}</dd>
            <dt className="mt-1 text-sm text-muted">{s.label}</dt>
          </div>
        ))}
      </dl>

      <h2 className="mt-14 text-2xl">Applications</h2>
      {list.data && list.data.length > 0 ? (
        <div className="mt-4 overflow-x-auto border border-beige bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-beige text-muted">
              <tr>
                <th className="p-3 font-normal">Reference</th>
                <th className="p-3 font-normal">Name</th>
                <th className="p-3 font-normal">Submitted</th>
                <th className="p-3 font-normal">Status</th>
                <th className="p-3 font-normal">Completion</th>
              </tr>
            </thead>
            <tbody>
              {list.data.map((a) => (
                <tr key={a.id} className="border-b border-beige/60 last:border-0">
                  <td className="p-3"><Link className="underline underline-offset-4" href={`/admin/applications/${a.id}`}>{a.reference_number}</Link></td>
                  <td className="p-3">{a.full_name ?? "—"}</td>
                  <td className="p-3">{a.submitted_at ? new Date(a.submitted_at).toLocaleDateString() : "—"}</td>
                  <td className="p-3">{statusLabel[a.status] ?? a.status}</td>
                  <td className="p-3">{a.completion_pct}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="mt-4 border border-dashed border-beige p-8 text-muted">
          No applications yet. Create an invitation to get started.
        </p>
      )}
    </div>
  );
}
