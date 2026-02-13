export function buildSubmissionEmailTemplate(input: {
  customerName: string;
  aircraft: string;
  pilots: string[];
  effectiveDate: string;
  expirationDate: string;
}) {
  const subject = `Submission Request: ${input.customerName} - ${input.aircraft}`;
  const body = `Hello Underwriting Team,\n\nPlease review this aviation insurance submission for ${input.customerName}.\n\nAircraft: ${input.aircraft}\nPilots: ${input.pilots.join(', ')}\nPolicy Term: ${input.effectiveDate} to ${input.expirationDate}\n\nWe are collecting indications/options only. We are not generating quotes.\n\nThank you.`;
  return { subject, body };
}
