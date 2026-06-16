import { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { NgoKey, ngoBadgeClass, ngoMeta } from '../../lib/mockData';

type Tone = 'blue' | 'green' | 'amber' | 'red' | 'pink' | 'purple' | 'teal';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: Tone;
  children: ReactNode;
}

export function Badge({ tone = 'blue', children, className, ...rest }: BadgeProps) {
  return (
    <span className={cn('badge', `badge-${tone}`, className)} {...rest}>
      {children}
    </span>
  );
}

export function NgoBadge({ ngo }: { ngo: NgoKey }) {
  return <span className={cn('badge', ngoBadgeClass(ngo))}>{ngoMeta(ngo).shortName}</span>;
}

interface StatusBadgeProps { status: string }
export function StatusBadge({ status }: StatusBadgeProps) {
  const map: Record<string, { tone: Tone; label: string }> = {
    active: { tone: 'green', label: 'Active' },
    pending: { tone: 'amber', label: 'Pending' },
    rejected: { tone: 'red', label: 'Rejected' },
    suspended: { tone: 'red', label: 'Suspended' },
    submitted: { tone: 'blue', label: 'Submitted' },
    payment_done: { tone: 'amber', label: 'Payment Done' },
    approved: { tone: 'green', label: 'Approved' },
    open: { tone: 'amber', label: 'Open' },
    in_progress: { tone: 'blue', label: 'In Progress' },
    closed: { tone: 'green', label: 'Closed' },
    upcoming: { tone: 'blue', label: 'Upcoming' },
    ongoing: { tone: 'amber', label: 'Ongoing' },
    completed: { tone: 'green', label: 'Completed' },
    sent: { tone: 'green', label: 'Sent' },
    scheduled: { tone: 'amber', label: 'Scheduled' },
    draft: { tone: 'red', label: 'Draft' },
    high: { tone: 'red', label: 'High' },
    medium: { tone: 'amber', label: 'Medium' },
    low: { tone: 'blue', label: 'Low' },
  };
  const meta = map[status] || { tone: 'blue' as Tone, label: status };
  return <Badge tone={meta.tone}>{meta.label}</Badge>;
}
