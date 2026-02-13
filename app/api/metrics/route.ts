import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    avgLeadToSubmissionHours: 42,
    onTimeRenewalRate: 0.81,
    overdueTasksCount: 3,
    partnerResponseRate: 0.67
  });
}
