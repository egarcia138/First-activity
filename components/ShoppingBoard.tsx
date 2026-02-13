'use client';

import { useState } from 'react';
import type { SubmissionStatus } from '@/lib/types';

type Submission = {
  id: string;
  partnerName: string;
  status: SubmissionStatus;
  notes: string;
};

const quickStatuses: SubmissionStatus[] = ['SENT', 'NEEDS_INFO', 'DECLINED', 'OFFER_RECEIVED'];

export default function ShoppingBoard({ initial }: { initial: Submission[] }) {
  const [submissions, setSubmissions] = useState(initial);
  const [emailTemplate, setEmailTemplate] = useState('');

  const updateStatus = async (id: string, status: SubmissionStatus) => {
    const res = await fetch(`/api/submissions/${id}/status`, {
      method: 'POST',
      body: JSON.stringify({ status })
    });
    if (res.ok) {
      setSubmissions((prev) => prev.map((s) => (s.id === id ? { ...s, status } : s)));
    }
  };

  const generateEmail = async () => {
    const res = await fetch('/api/email-template', { method: 'POST' });
    const json = await res.json();
    setEmailTemplate(`${json.subject}\n\n${json.body}`);
  };

  return (
    <div className="space-y-4">
      <button className="rounded bg-slate-900 px-3 py-2 text-white" onClick={generateEmail}>Generate Submission Email</button>
      {emailTemplate && <textarea className="h-48 w-full rounded border p-2" value={emailTemplate} readOnly />}
      <div className="grid gap-3 md:grid-cols-4">
        {submissions.map((s) => (
          <div key={s.id} className="rounded border bg-white p-3">
            <h3 className="font-semibold">{s.partnerName}</h3>
            <p className="text-sm">Status: {s.status}</p>
            <div className="mt-2 flex flex-wrap gap-1">
              {quickStatuses.map((st) => (
                <button key={st} onClick={() => updateStatus(s.id, st)} className="rounded border px-2 py-1 text-xs">
                  {st}
                </button>
              ))}
            </div>
            <textarea className="mt-2 w-full rounded border p-2 text-sm" defaultValue={s.notes} placeholder="Response notes" />
            <input className="mt-2 w-full text-sm" type="file" accept=".pdf,.jpg,.png" />
          </div>
        ))}
      </div>
    </div>
  );
}
