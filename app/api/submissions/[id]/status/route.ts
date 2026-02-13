import { NextResponse } from 'next/server';
import { nextStatusOrThrow } from '@/lib/status';
import { SubmissionStatus } from '@/lib/types';

export async function POST(req: Request) {
  const current = (req.headers.get('x-current-status') || 'NOT_SENT') as SubmissionStatus;
  const { status } = (await req.json()) as { status: SubmissionStatus };

  try {
    const next = nextStatusOrThrow(current, status);
    return NextResponse.json({ status: next, last_contact_at: new Date().toISOString() });
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 400 });
  }
}
