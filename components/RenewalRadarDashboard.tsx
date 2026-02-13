import type { TaskStatus } from '@/lib/types';

type ExpiringPolicy = { id: string; customer: string; expiresInDays: number; expirationDate: string };
type RenewalTask = { id: string; dueDate: string; status: TaskStatus; policyId: string };

export default function RenewalRadarDashboard({ policies, tasks }: { policies: ExpiringPolicy[]; tasks: RenewalTask[] }) {
  const buckets = [
    { label: '0-14', min: 0, max: 14 },
    { label: '15-30', min: 15, max: 30 },
    { label: '31-60', min: 31, max: 60 },
    { label: '61-90', min: 61, max: 90 },
    { label: '91-120', min: 91, max: 120 }
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Renewal Radar (next 120 days)</h2>
      <div className="grid gap-3 md:grid-cols-5">
        {buckets.map((b) => {
          const items = policies.filter((p) => p.expiresInDays >= b.min && p.expiresInDays <= b.max);
          return (
            <div key={b.label} className="rounded border bg-white p-3">
              <h3 className="font-semibold">{b.label} days</h3>
              {items.map((i) => (
                <p key={i.id} className="text-sm">{i.customer} ({i.expirationDate})</p>
              ))}
              {items.length === 0 && <p className="text-sm text-slate-500">None</p>}
            </div>
          );
        })}
      </div>
      <section className="rounded border bg-white p-3">
        <h3 className="font-semibold">Upcoming Renewal Tasks</h3>
        {tasks.map((t) => <p key={t.id} className="text-sm">{t.policyId} - {t.dueDate} - {t.status}</p>)}
      </section>
    </div>
  );
}
