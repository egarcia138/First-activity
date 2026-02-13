async function getMetrics() {
  const res = await fetch('http://localhost:3000/api/metrics', { cache: 'no-store' }).catch(() => null);
  if (!res) {
    return {
      avgLeadToSubmissionHours: 'N/A',
      onTimeRenewalRate: 'N/A',
      overdueTasksCount: 'N/A',
      partnerResponseRate: 'N/A'
    };
  }
  return res.json();
}

export default async function MetricsPage() {
  const metrics = await getMetrics();
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {Object.entries(metrics).map(([k, v]) => (
        <div key={k} className="rounded border bg-white p-4">
          <h2 className="text-sm uppercase text-slate-500">{k}</h2>
          <p className="text-2xl font-bold">{String(v)}</p>
        </div>
      ))}
    </div>
  );
}
