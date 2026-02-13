import { NextResponse } from 'next/server';
import { z } from 'zod';

const intakeSchema = z.object({
  customerName: z.string().min(1),
  email: z.string().email(),
  tailNumber: z.string().min(1),
  make: z.string().min(1),
  model: z.string().min(1),
  effectiveDate: z.string().min(1),
  expirationDate: z.string().min(1)
}).passthrough();

export async function POST(req: Request) {
  const body = await req.json();
  const parsed = intakeSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }
  return NextResponse.json({ ok: true });
}
