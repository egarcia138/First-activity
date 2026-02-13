'use client';

import { useState } from 'react';
import { createBrowserClient } from '@/lib/supabaseClient';

export default function LoginPage() {
  const [email, setEmail] = useState('owner@renewalradar.local');
  const [password, setPassword] = useState('password123');
  const [message, setMessage] = useState('');

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = createBrowserClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setMessage(error ? error.message : 'Signed in successfully');
  };

  return (
    <form onSubmit={onSubmit} className="max-w-md space-y-3 rounded border bg-white p-4">
      <h1 className="text-xl font-semibold">Login</h1>
      <input className="w-full rounded border p-2" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input className="w-full rounded border p-2" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button className="rounded bg-slate-900 px-3 py-2 text-white">Sign in</button>
      {message && <p className="text-sm text-slate-700">{message}</p>}
    </form>
  );
}
