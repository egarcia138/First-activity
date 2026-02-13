import { NextResponse } from 'next/server';
import { buildSubmissionEmailTemplate } from '@/lib/emailTemplate';

export async function POST() {
  const template = buildSubmissionEmailTemplate({
    customerName: 'Cascade Charter',
    aircraft: 'N123CC - Cessna 208B',
    pilots: ['A. Baker (3200TT)', 'M. Lee (1400TT)'],
    effectiveDate: '2026-03-01',
    expirationDate: '2027-03-01'
  });
  return NextResponse.json(template);
}
