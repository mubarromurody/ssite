import LoginForm from "./LoginForm";
import { siteConfig } from "@/config/site";

export default function LoginPage() {
  return (
    <main className="mx-auto max-w-sm px-6 py-28">
      <span className="font-heading text-xl text-muted">{siteConfig.name}</span>
      <h1 className="mt-8 text-4xl">Welcome back</h1>
      <p className="mt-3 text-muted">Sign in to your private space.</p>
      <LoginForm />
    </main>
  );
}
