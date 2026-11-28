import { Badge } from '@/components/ui/badge';

// One map for every app, so "Pending review" looks the same in the Hub, CPQ and job tracker.
export const STATUS = {
  approved: ['success', 'Approved'], in_stock: ['success', 'In stock'], active: ['success', 'Active'], synced: ['info', 'Synced'], complete: ['success', 'Complete'],
  pending: ['warning', 'Pending review'], low_stock: ['warning', 'Low stock'], in_progress: ['info', 'In progress'], scheduled: ['info', 'Scheduled'],
  draft: ['info', 'Draft'], quoted: ['brand', 'Quoted'],
  rejected: ['danger', 'Rejected'], failed: ['danger', 'Sync failed'], out_of_stock: ['danger', 'Out of stock'], overdue: ['danger', 'Overdue'],
  archived: ['neutral', 'Archived'], inactive: ['neutral', 'Inactive'],
};

export function StatusBadge({ status, label, className }) {
  const [variant, text] = STATUS[status] ?? ['neutral', status];
  return <Badge variant={variant} className={className}>{label ?? text}</Badge>;
}
