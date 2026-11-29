"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, FileText, Mail, Heart, ListChecks, Settings } from "lucide-react";

const items = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/applications", label: "Applications", icon: FileText },
  { href: "/admin/invitations", label: "Invitations", icon: Mail },
  { href: "/admin/expectations", label: "My Expectations", icon: Heart },
  { href: "/admin/questions", label: "Questions", icon: ListChecks },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export default function AdminNav() {
  const path = usePathname();
  return (
    <nav className="flex gap-1 overflow-x-auto md:flex-col" aria-label="Admin">
      {items.map(({ href, label, icon: Icon }) => {
        const active = path.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`flex items-center gap-3 whitespace-nowrap border-l px-4 py-2.5 text-sm transition-colors ${
              active ? "border-gold bg-white text-charcoal" : "border-transparent text-muted hover:text-charcoal"
            }`}
          >
            <Icon size={16} strokeWidth={1.5} aria-hidden /> {label}
          </Link>
        );
      })}
    </nav>
  );
}
