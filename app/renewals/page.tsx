import RenewalRadarDashboard from '@/components/RenewalRadarDashboard';

const policies = [
  { id: 'pol-1', customer: 'Cascade Charter', expiresInDays: 10, expirationDate: '2026-02-23' },
  { id: 'pol-2', customer: 'Northwest Flight School', expiresInDays: 47, expirationDate: '2026-04-01' },
  { id: 'pol-3', customer: 'Coastal Air Taxi', expiresInDays: 95, expirationDate: '2026-05-19' }
];

const tasks = [
  { id: 'task-1', policyId: 'pol-1', dueDate: '2026-02-16', status: 'OPEN' },
  { id: 'task-2', policyId: 'pol-2', dueDate: '2026-02-15', status: 'OPEN' }
] as const;

export default function RenewalsPage() {
  return <RenewalRadarDashboard policies={policies} tasks={[...tasks]} />;
}
