'use client';

import { useState } from 'react';

type IntakeData = {
  customerName: string;
  email: string;
  phone: string;
  address: string;
  tailNumber: string;
  make: string;
  model: string;
  year: string;
  hullValue: string;
  usage: string;
  pilotName: string;
  totalHours: string;
  mmHours: string;
  ratings: string;
  effectiveDate: string;
  expirationDate: string;
};

const requiredFields: (keyof IntakeData)[] = [
  'customerName','email','tailNumber','make','model','effectiveDate','expirationDate'
];

export default function IntakeWizard() {
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState<string[]>([]);
  const [data, setData] = useState<IntakeData>({
    customerName: '', email: '', phone: '', address: '', tailNumber: '', make: '', model: '',
    year: '', hullValue: '', usage: '', pilotName: '', totalHours: '', mmHours: '', ratings: '',
    effectiveDate: '', expirationDate: ''
  });

  const update = (key: keyof IntakeData, value: string) => setData((p) => ({ ...p, [key]: value }));

  const validate = () => {
    const missing = requiredFields.filter((k) => !data[k]).map((k) => `${k} is required`);
    setErrors(missing);
    return missing.length === 0;
  };

  const onSubmit = async () => {
    if (!validate()) return;
    await fetch('/api/intake', { method: 'POST', body: JSON.stringify(data) });
    alert('Intake saved');
  };

  return (
    <div className="space-y-3 rounded border bg-white p-4">
      <h2 className="text-lg font-semibold">Customer Intake (Step {step}/3)</h2>
      {errors.length > 0 && <ul className="list-disc pl-5 text-sm text-red-700">{errors.map((e) => <li key={e}>{e}</li>)}</ul>}
      {step === 1 && (
        <div className="grid gap-2 md:grid-cols-2">
          <input className="rounded border p-2" placeholder="Customer name" value={data.customerName} onChange={(e) => update('customerName', e.target.value)} />
          <input className="rounded border p-2" placeholder="Email" value={data.email} onChange={(e) => update('email', e.target.value)} />
          <input className="rounded border p-2" placeholder="Phone" value={data.phone} onChange={(e) => update('phone', e.target.value)} />
          <input className="rounded border p-2" placeholder="Address" value={data.address} onChange={(e) => update('address', e.target.value)} />
        </div>
      )}
      {step === 2 && (
        <div className="grid gap-2 md:grid-cols-2">
          <input className="rounded border p-2" placeholder="Tail #" value={data.tailNumber} onChange={(e) => update('tailNumber', e.target.value)} />
          <input className="rounded border p-2" placeholder="Make" value={data.make} onChange={(e) => update('make', e.target.value)} />
          <input className="rounded border p-2" placeholder="Model" value={data.model} onChange={(e) => update('model', e.target.value)} />
          <input className="rounded border p-2" placeholder="Year" value={data.year} onChange={(e) => update('year', e.target.value)} />
          <input className="rounded border p-2" placeholder="Hull value" value={data.hullValue} onChange={(e) => update('hullValue', e.target.value)} />
          <input className="rounded border p-2" placeholder="Usage" value={data.usage} onChange={(e) => update('usage', e.target.value)} />
        </div>
      )}
      {step === 3 && (
        <div className="grid gap-2 md:grid-cols-2">
          <input className="rounded border p-2" placeholder="Pilot name" value={data.pilotName} onChange={(e) => update('pilotName', e.target.value)} />
          <input className="rounded border p-2" placeholder="Total hours" value={data.totalHours} onChange={(e) => update('totalHours', e.target.value)} />
          <input className="rounded border p-2" placeholder="M/M hours" value={data.mmHours} onChange={(e) => update('mmHours', e.target.value)} />
          <input className="rounded border p-2" placeholder="Ratings" value={data.ratings} onChange={(e) => update('ratings', e.target.value)} />
          <input className="rounded border p-2" type="date" value={data.effectiveDate} onChange={(e) => update('effectiveDate', e.target.value)} />
          <input className="rounded border p-2" type="date" value={data.expirationDate} onChange={(e) => update('expirationDate', e.target.value)} />
          <input className="rounded border p-2 md:col-span-2" type="file" accept=".pdf,.jpg,.png" multiple />
        </div>
      )}
      <div className="flex gap-2">
        <button disabled={step === 1} onClick={() => setStep((s) => s - 1)} className="rounded border px-3 py-2">Back</button>
        {step < 3 ? (
          <button onClick={() => setStep((s) => s + 1)} className="rounded bg-slate-900 px-3 py-2 text-white">Next</button>
        ) : (
          <button onClick={onSubmit} className="rounded bg-slate-900 px-3 py-2 text-white">Save Intake</button>
        )}
      </div>
    </div>
  );
}
