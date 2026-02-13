export default function HomePage() {
  return (
    <div className="space-y-3">
      <h1 className="text-3xl font-bold">RenewalRadar</h1>
      <p className="text-slate-700">
        Aviation insurance workflow app for intake, partner shopping, and annual renewals.
      </p>
      <ul className="list-disc pl-6 text-sm text-slate-700">
        <li>No quote generation: collect risk info and track carrier responses.</li>
        <li>Role-based workflows for Owner and Staff.</li>
        <li>Automated renewal follow-up tasks and KPI reporting.</li>
      </ul>
    </div>
  );
}
