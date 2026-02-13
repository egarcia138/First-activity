import ShoppingBoard from '@/components/ShoppingBoard';

const sample = [
  { id: 'sub-1', partnerName: 'Skyward Underwriters', status: 'NOT_SENT', notes: '' },
  { id: 'sub-2', partnerName: 'Aero Risk Group', status: 'SENT', notes: 'Waiting on docs' },
  { id: 'sub-3', partnerName: 'PropSure', status: 'NEEDS_INFO', notes: 'Need updated pilot hours' }
] as const;

export default function ShoppingPage() {
  return <ShoppingBoard initial={[...sample]} />;
}
