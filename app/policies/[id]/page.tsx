'use client';

import { useState } from 'react';

export default function RenewalChangeCheckPage() {
  const [form, setForm] = useState({
    pilots: '', hours: '', aircraft: '', usage: '', claims: '', training: '', hangarLocation: ''
  });

  const save = async () => {
    await fetch('/api/renewals/generate', { method: 'POST', body: JSON.stringify(form) });
    alert('Renewal change check saved');
  };

  return (
    <div className="space-y-3 rounded border bg-white p-4">
      <h1 className="text-xl font-semibold">Renewal Change Check</h1>
      {Object.entries(form).map(([k, v]) => (
        <input key={k} className="w-full rounded border p-2" value={v} onChange={(e) => setForm((p) => ({ ...p, [k]: e.target.value }))} placeholder={k} />
      ))}
      <button className="rounded bg-slate-900 px-3 py-2 text-white" onClick={save}>Save</button>
    </div>
  );
}
