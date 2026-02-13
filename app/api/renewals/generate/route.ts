import { NextResponse } from 'next/server';
import { missingRenewalTasks } from '@/lib/taskGeneration';

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const policyId = body.policyId || 'pol-1';
  const expirationDate = body.expirationDate || '2026-06-30';
  const existing = body.existing || [];
  const tasks = missingRenewalTasks(policyId, expirationDate, existing);
  return NextResponse.json({ generated: tasks.length, tasks });
}
