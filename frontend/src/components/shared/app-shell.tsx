import Link from "next/link";
import { ReactNode } from "react";

type NavItem = { href: string; label: string };

const navItems: NavItem[] = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/reviews", label: "Reviews" },
  { href: "/analytics", label: "Analytics" },
  { href: "/settings", label: "Settings" }
];

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto flex min-h-screen max-w-7xl gap-6 p-6">
      <aside className="w-60 shrink-0 rounded-2xl border border-slate-200 bg-white/90 p-4 shadow-sm">
        <h1 className="mb-6 text-lg font-semibold">ReviewPilot</h1>
        <nav className="space-y-2 text-sm">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block rounded-lg px-3 py-2 text-slate-700 transition hover:bg-brand-50 hover:text-brand-900"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <main className="flex-1 rounded-2xl border border-slate-200 bg-white/95 p-6 shadow-sm">{children}</main>
    </div>
  );
}

