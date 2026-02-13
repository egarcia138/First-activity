import { describe, expect, it } from 'vitest';
import { generateRenewalTaskDates, missingRenewalTasks } from '../lib/taskGeneration';

describe('renewal task generation', () => {
  it('creates 6 reminder dates', () => {
    expect(generateRenewalTaskDates('2026-12-31')).toHaveLength(6);
  });

  it('only returns missing tasks', () => {
    const missing = missingRenewalTasks('p1', '2026-12-31', [{ policyId: 'p1', dueDate: '2026-10-02' }]);
    expect(missing.length).toBe(5);
    expect(missing.every((t) => t.type === 'RENEWAL')).toBe(true);
  });
});
