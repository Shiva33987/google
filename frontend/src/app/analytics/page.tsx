import { AppShell } from "@/components/shared/app-shell";

export default function AnalyticsPage() {
  return (
    <AppShell>
      <header className="mb-6">
        <h2 className="text-2xl font-semibold">Analytics</h2>
        <p className="text-sm text-slate-600">Track sentiment, SLA response times, and location performance.</p>
      </header>
      <div className="rounded-xl border border-slate-200 p-6 text-sm text-slate-600">
        Chart components can be plugged in with Recharts or ECharts.
      </div>
    </AppShell>
  );
}

