const reminderDays = [90, 60, 45, 30, 14, 7] as const;

export type ExistingRenewalTask = { policyId: string; dueDate: string };

export function generateRenewalTaskDates(expirationDate: string): string[] {
  const exp = new Date(expirationDate);
  return reminderDays.map((days) => {
    const due = new Date(exp);
    due.setDate(exp.getDate() - days);
    return due.toISOString().slice(0, 10);
  });
}

export function missingRenewalTasks(policyId: string, expirationDate: string, existing: ExistingRenewalTask[]) {
  const existingSet = new Set(
    existing.filter((t) => t.policyId === policyId).map((t) => `${t.policyId}|${t.dueDate}`)
  );

  return generateRenewalTaskDates(expirationDate)
    .filter((dueDate) => !existingSet.has(`${policyId}|${dueDate}`))
    .map((dueDate) => ({ policyId, dueDate, type: 'RENEWAL' as const, status: 'OPEN' as const }));
}
