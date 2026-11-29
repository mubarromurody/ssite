"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function InviteLookup() {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  function go(e: React.FormEvent) {
    e.preventDefault();
    // Accept a full link or just the code at the end of it.
    const token = value.trim().split("/").filter(Boolean).pop() ?? "";
    if (!/^[A-Za-z0-9_-]{20,}$/.test(token)) {
      setError("That does not look like a valid invitation link. Please paste it exactly as you received it.");
      return;
    }
    router.push(`/invite/${token}`);
  }

  return (
    <form onSubmit={go} className="mt-8 space-y-4">
      <label htmlFor="invite" className="block text-sm text-muted">Invitation link</label>
      <input id="invite" className="field" value={value} onChange={(e) => setValue(e.target.value)} placeholder="Paste your invitation link here" autoComplete="off" />
      {error && <p role="alert" className="text-sm text-red-800">{error}</p>}
      <button type="submit" className="btn">Open invitation</button>
    </form>
  );
}
