import { AppShell } from "@/components/shared/app-shell";
import { MetricsGrid } from "@/components/dashboard/metrics-grid";

export default function DashboardPage() {
  return (
    <AppShell>
      <header className="mb-6">
        <h2 className="text-2xl font-semibold">Dashboard</h2>
        <p className="text-sm text-slate-600">Monitor review throughput, quality, and automation coverage.</p>
      </header>
      <MetricsGrid />
    </AppShell>
  );
}

