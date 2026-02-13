import { SubmissionStatus } from './types';

const transitions: Record<SubmissionStatus, SubmissionStatus[]> = {
  NOT_SENT: ['SENT'],
  SENT: ['NEEDS_INFO', 'DECLINED', 'OFFER_RECEIVED'],
  NEEDS_INFO: ['SENT', 'DECLINED', 'OFFER_RECEIVED'],
  DECLINED: [],
  OFFER_RECEIVED: []
};

export function canTransition(from: SubmissionStatus, to: SubmissionStatus): boolean {
  return transitions[from].includes(to);
}

export function nextStatusOrThrow(from: SubmissionStatus, to: SubmissionStatus): SubmissionStatus {
  if (!canTransition(from, to)) {
    throw new Error(`Invalid transition from ${from} to ${to}`);
  }
  return to;
}
