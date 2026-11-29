import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AdminNav from "@/components/AdminNav";
import { signOut } from "../login/actions";
import { siteConfig } from "@/config/site";

// Every page inside this folder is checked on the SERVER before anything is shown.
export default async function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const { data: admin } = await supabase.from("admin_users").select("id").eq("id", user.id).maybeSingle();
  if (!admin) redirect("/admin/login");

  return (
    <div className="mx-auto min-h-screen max-w-6xl md:grid md:grid-cols-[14rem_1fr]">
      <aside className="border-b border-beige px-4 py-5 md:border-b-0 md:border-r md:py-10">
        <p className="mb-5 px-4 font-heading text-xl font-semibold">{siteConfig.name}</p>
        <AdminNav />
        <form action={signOut} className="mt-4 px-4 md:mt-10">
          <button className="text-sm text-muted underline-offset-4 hover:text-charcoal hover:underline">Sign out</button>
        </form>
      </aside>
      <main className="px-6 py-10 md:px-10">{children}</main>
    </div>
  );
}
