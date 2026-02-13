export type UserRole = 'OWNER' | 'STAFF';

export type SubmissionStatus =
  | 'NOT_SENT'
  | 'SENT'
  | 'NEEDS_INFO'
  | 'DECLINED'
  | 'OFFER_RECEIVED';

export type TaskType = 'INTAKE' | 'SHOPPING' | 'RENEWAL';
export type TaskStatus = 'OPEN' | 'DONE';

export type RenewalChangeCheck = {
  pilots: string;
  hours: string;
  aircraft: string;
  usage: string;
  claims: string;
  training: string;
  hangarLocation: string;
};
