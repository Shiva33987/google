type Metric = {
  label: string;
  value: string;
  delta: string;
};

const metrics: Metric[] = [
  { label: "Total Reviews", value: "12,483", delta: "+6.3% MoM" },
  { label: "Avg Rating", value: "4.6", delta: "+0.2" },
  { label: "AI Reply Rate", value: "84%", delta: "+12%" },
  { label: "Pending Approval", value: "31", delta: "-9 today" }
];

export function MetricsGrid() {
  return (
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric) => (
        <article key={metric.label} className="rounded-xl border border-slate-200 p-4">
          <p className="text-sm text-slate-500">{metric.label}</p>
          <p className="mt-3 text-2xl font-semibold">{metric.value}</p>
          <p className="mt-1 text-xs text-emerald-700">{metric.delta}</p>
        </article>
      ))}
    </section>
  );
}

